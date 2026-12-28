package com.steele.family

import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import android.os.PowerManager
import android.util.AtomicFile
import androidx.core.app.NotificationChannelCompat
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.app.ServiceCompat
import androidx.core.content.ContextCompat
import com.steele.family.core.CageCore
import com.steele.family.core.CageFeed
import com.steele.family.core.CageGame
import com.steele.family.core.CageLink
import com.steele.family.core.CageSaved
import com.steele.family.core.DemoFeed
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext
import java.io.File
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL

/** Cage Night's line to the phone by the R10 (CageLink has the whole story), kept on this watch */
object PhoneFeed : CageFeed {
    /** [code] is what to type on the phone while this watch isn't paired */
    data class State(val paired: Boolean = false, val code: String? = null, val offline: Boolean = false)
    private val flow = MutableStateFlow(State())
    val state: StateFlow<State> = flow

    private var link: CageLink? = null
    private val lock = Mutex()
    /** the last copy of the earlier nights, a file of its own because it can be long */
    private var shelf: CageSaved.Shelf? = null

    fun load(ctx: Context) {
        if (link != null) return
        val prefs = ctx.applicationContext.getSharedPreferences("cage", Context.MODE_PRIVATE)
        link = CageLink(object : CageLink.Store {
            override fun get(k: String): String? = prefs.getString(k, null)
            override fun set(k: String, v: String?) { prefs.edit().putString(k, v).apply() }
        }, ::http)
        val f = AtomicFile(File(ctx.applicationContext.filesDir, "cage-past.json"))
        shelf = object : CageSaved.Shelf {
            override fun get(): String? = try { f.readFully().toString(Charsets.UTF_8) } catch (e: IOException) { null }
            override fun put(text: String?) {
                if (text == null) { f.delete(); return }
                val out = f.startWrite()
                try { out.write(text.toByteArray()); f.finishWrite(out) } catch (e: IOException) { f.failWrite(out) }
            }
        }
        tell(false)
    }
    private fun tell(offline: Boolean) { link?.let { flow.value = State(it.paired, it.code, offline) } }

    /** one round of pairing, while the letters show */
    suspend fun pair() = round { it.pair(System.currentTimeMillis()) }
    /** back to the letters: for a phone that forgot this watch, or to change who it's for */
    suspend fun again() = round { shelf?.put(null); it.again(System.currentTimeMillis()) } // it may be for someone else next
    private suspend fun round(go: (CageLink) -> Unit) = lock.withLock {
        withContext(Dispatchers.IO) { val l = link ?: return@withContext; try { go(l); tell(false) } catch (e: Exception) { tell(true) } }
    }

    /** the hits from earlier nights, asked for once, each time Saved hits is opened */
    suspend fun saved(): CageSaved.Look = withContext(Dispatchers.IO) {
        val l = link; val s = shelf
        if (l == null || s == null || !l.paired) CageSaved.Look(emptyList(), false)
        else try { CageSaved.look(l, s, System.currentTimeMillis()) } catch (e: IOException) { CageSaved.Look(emptyList(), true) }
    }

    override fun read(now: Long): CageCore.Feed? = link?.let { l -> l.read(now).also { if (!l.paired) tell(false) } }

    /** like Link.http, but it leaves the line open between reads: a new one every second would cost an old watch more than the read itself */
    private fun http(method: String, url: String, body: String?, type: String?, token: String?): Pair<Int, String> {
        val c = URL(url).openConnection() as HttpURLConnection
        c.requestMethod = method
        c.connectTimeout = 10_000
        c.readTimeout = 10_000
        c.useCaches = false
        if (token != null) c.setRequestProperty("Authorization", "Bearer $token")
        if (body != null) {
            c.doOutput = true
            c.setRequestProperty("Content-Type", type ?: "application/json")
            c.outputStream.use { it.write(body.toByteArray()) }
        }
        val code = c.responseCode
        return code to ((if (code in 200..299) c.inputStream else c.errorStream)?.bufferedReader()?.use { it.readText() } ?: "")
    }
}

/** tonight on this watch, kept going by [CageService] and shown by [CageActivity] */
object CageLive {
    /** [open]: the phone has a session on. [night] can outlast it, so the last hits stay on the wrist. [cue]: when the play screen comes up, in a game. */
    data class State(val night: CageCore.Night? = null, val cue: CageGame.Cue? = null, val open: Boolean = false, val running: Boolean = false, val demo: Boolean = false, val offline: Boolean = false, val bucket: Boolean = false)

    internal val flow = MutableStateFlow(State())
    val state: StateFlow<State> = flow
    /** goes up when what's playing changes, so a read still on its way can't bring the old hits back */
    @Volatile internal var turn = 0

    /** starts (or carries on) listening, once there is something to listen to. Call it with the app on screen. */
    fun start(ctx: Context) {
        val s = flow.value
        if (s.running || !(s.demo || PhoneFeed.state.value.paired)) return
        ContextCompat.startForegroundService(ctx, Intent(ctx, CageService::class.java))
    }
    /** pretend hits, in a pretend game; [bucket] is the same without the game */
    fun demo(ctx: Context, bucket: Boolean = false) { stop(ctx); flow.value = State(demo = true, bucket = bucket); start(ctx) }
    fun stop(ctx: Context) {
        turn++
        ctx.stopService(Intent(ctx, CageService::class.java))
        flow.value = State()
    }
}

/**
 * Reads the hits and buzzes for each new one, with the screen on or off, so the watch still taps the coach's wrist away
 * from the phone. Runs only while Cage Night is on: Stop ends it, and so does [IDLE_MS] with nothing new.
 */
class CageService : Service() {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private var wake: PowerManager.WakeLock? = null
    private var going = false

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        ServiceCompat.startForeground(this, NOTE, note("Listening for hits"),
            if (Build.VERSION.SDK_INT >= 34) ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE else 0)
        if (!going) {
            going = true
            PhoneFeed.load(this)
            wake = (getSystemService(Context.POWER_SERVICE) as PowerManager)
                .newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "steele:cage").apply { setReferenceCounted(false); acquire(MAX_MS) }
            CageLive.flow.value = CageLive.flow.value.copy(running = true)
            scope.launch { listen() }
        }
        return START_NOT_STICKY
    }

    private suspend fun listen() {
        val began = System.currentTimeMillis()
        val demo = if (CageLive.flow.value.demo) DemoFeed(began, bucket = CageLive.flow.value.bucket) else null
        val feed: CageFeed = demo ?: PhoneFeed
        val turn = CageLive.turn
        val arrivals = CageCore.Arrivals()
        val cues = CageGame.Cues()
        val session = CageCore.Session()
        var night = CageLive.flow.value.night // hits from before a break in listening
        var last: Any? = null
        var moved = began
        var tonight: CageCore.Night? = null
        while (scope.isActive) {
            val now = System.currentTimeMillis()
            try {
                val f = feed.read(now)?.takeIf { it.open(now) }
                if (turn != CageLive.turn) return
                val n = f?.let { CageCore.forWatch(session.take(it)) }
                tonight = n
                night = n ?: night?.takeIf { !CageCore.over(it, now) }?.copy(game = null) // no session, no game
                val fresh = arrivals.take(n, now)
                CageLive.flow.value = CageLive.flow.value.copy(night = night, cue = cues.take(night?.game, n?.newest, fresh.isNotEmpty(), now), open = n != null, offline = false)
                if (fresh.isNotEmpty()) {
                    if (fresh.any { it.best }) Buzz.pattern(this, 120, 80, 120, 80, 350) else Buzz.pattern(this, 220)
                    val h = fresh.first()
                    try { NotificationManagerCompat.from(this).notify(NOTE, note("${h.who} ${CageCore.mph(h.mph)} mph")) } catch (e: SecurityException) { }
                }
                val seen = listOf(n?.radar, n?.up, n?.newest?.id, n?.game)
                if (seen != last) { last = seen; moved = now }
            } catch (e: Exception) {
                CageLive.flow.value = CageLive.flow.value.copy(offline = true)
            }
            if (demo?.over(now) == true || now - moved > IDLE_MS || now - began > MAX_MS) { stopSelf(); return }
            // unpaired while listening (the sign-in was erased): the letters are back on the screen
            if (demo == null && !PhoneFeed.state.value.paired) { stopSelf(); return }
            val every = if (demo != null) DEMO_MS else CageCore.wait(tonight, now)
            delay((every - (System.currentTimeMillis() - now)).coerceAtLeast(150))
        }
    }

    private fun note(text: String) = run {
        NotificationManagerCompat.from(this).createNotificationChannel(
            NotificationChannelCompat.Builder(CHANNEL, NotificationManagerCompat.IMPORTANCE_LOW).setName(getString(R.string.cage_name)).build())
        NotificationCompat.Builder(this, CHANNEL)
            .setSmallIcon(R.drawable.ic_cage_fg).setContentTitle(getString(R.string.cage_name)).setContentText(text)
            .setOngoing(true).setOnlyAlertOnce(true).setSilent(true)
            .setContentIntent(PendingIntent.getActivity(this, 0, Intent(this, CageActivity::class.java), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT))
            .build()
    }

    override fun onDestroy() {
        scope.cancel()
        wake?.let { if (it.isHeld) it.release() }
        CageLive.flow.value = CageLive.flow.value.copy(running = false)
        super.onDestroy()
    }

    private companion object {
        const val CHANNEL = "cage"
        const val NOTE = 41
        const val DEMO_MS = 1_000L
        const val IDLE_MS = 45 * 60_000L
        const val MAX_MS = 5 * 3600_000L
    }
}
