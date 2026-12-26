package com.steele.family

import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import android.os.PowerManager
import androidx.core.app.NotificationChannelCompat
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.app.ServiceCompat
import androidx.core.content.ContextCompat
import com.steele.family.core.CageCore
import com.steele.family.core.CageFeed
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

/**
 * Cage Night's hits from the phone by the R10. The phone doesn't send them yet, so [LIVE] is false and the watch offers
 * pretend hits. To connect it: make [read] fetch the phone's feed (Link.firestore is there for it), turn it into a
 * CageCore.Night, and set [LIVE] to true. Nothing else on the watch changes.
 */
object PhoneFeed : CageFeed {
    val LIVE = false
    override val everyMs = 2_000L
    override fun read(now: Long): CageCore.Night? = null
}

/** tonight on this watch, kept going by [CageService] and shown by [CageActivity] */
object CageLive {
    data class State(val night: CageCore.Night? = null, val running: Boolean = false, val demo: Boolean = false, val offline: Boolean = false)

    internal val flow = MutableStateFlow(State())
    val state: StateFlow<State> = flow

    /** starts (or carries on) listening, once there is something to listen to. Call it with the app on screen. */
    fun start(ctx: Context) {
        val s = flow.value
        if (s.running || !(s.demo || (PhoneFeed.LIVE && Link.state.value.linked))) return
        ContextCompat.startForegroundService(ctx, Intent(ctx, CageService::class.java))
    }
    fun demo(ctx: Context) { flow.value = State(demo = true); start(ctx) }
    fun stop(ctx: Context) {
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
            wake = (getSystemService(Context.POWER_SERVICE) as PowerManager)
                .newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "steele:cage").apply { setReferenceCounted(false); acquire(MAX_MS) }
            CageLive.flow.value = CageLive.flow.value.copy(running = true)
            scope.launch { listen() }
        }
        return START_NOT_STICKY
    }

    private suspend fun listen() {
        val began = System.currentTimeMillis()
        val demo = if (CageLive.flow.value.demo) DemoFeed(began) else null
        val feed: CageFeed = demo ?: PhoneFeed
        val arrivals = CageCore.Arrivals()
        var last: Any? = null
        var moved = began
        while (scope.isActive) {
            val now = System.currentTimeMillis()
            try {
                val n = feed.read(now)?.let { CageCore.forWatch(it) }
                CageLive.flow.value = CageLive.flow.value.copy(night = n, offline = false)
                val fresh = arrivals.take(n)
                if (fresh.isNotEmpty()) {
                    if (fresh.any { it.best }) Buzz.pattern(this, 120, 80, 120, 80, 350) else Buzz.pattern(this, 220)
                    val h = fresh.first()
                    try { NotificationManagerCompat.from(this).notify(NOTE, note("${n?.name(h.who)} ${CageCore.mph(h.mph)} mph")) } catch (e: SecurityException) { }
                }
                val seen = listOf(n?.radar, n?.up, n?.hits?.size)
                if (seen != last) { last = seen; moved = now }
            } catch (e: Exception) {
                CageLive.flow.value = CageLive.flow.value.copy(offline = true)
            }
            if (demo?.over(now) == true || now - moved > IDLE_MS || now - began > MAX_MS) { stopSelf(); return }
            delay(feed.everyMs)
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
        const val IDLE_MS = 45 * 60_000L
        const val MAX_MS = 5 * 3600_000L
    }
}
