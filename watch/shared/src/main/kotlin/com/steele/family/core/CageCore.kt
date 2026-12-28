package com.steele.family.core

import org.json.JSONObject
import java.time.Instant
import java.util.Locale
import kotlin.math.sin

/**
 * Cage Night on the watch: hits from the R10 as they come in. Everything here is plain logic with tests; the screen is
 * family/Cage.kt and CageFace.kt, and the loop that keeps reading (screen on or off) is family/CageService.kt.
 *
 * The phone by the R10 writes one small document per watch, with only the latest hit in it:
 *   { on, until, at, for, sid, state, wall, base, up, n, hit: { n, t, who, mph, deg, ft, dir, bat, best }, game }
 * [parse] reads it, [Session] keeps the watch's own list of hits as they arrive, and [forWatch] is what may be shown.
 * The phone decides what a best is, because it has every hit a player ever took; the watch only shows the mark.
 * In a game it also sends what happened on the play: see [CageGame].
 */
object CageCore {
    /** the launch monitor, as the phone sees it: "off", "wait", "ready" and "trouble" in the document */
    enum class Radar { OFF, BUSY, READY, TROUBLE }

    /** one hit. [who] is the hitter's name, [up] the launch angle and [ft] the distance; the R10 doesn't always read an angle, so both can be missing.
     * [dir] is where it went, in degrees from center: minus is left field, plus is right. Missing when the R10 read none, or the phone is too old to say. */
    data class Hit(
        val id: String, val n: Int, val at: Long, val who: String, val mph: Double, val up: Double? = null, val ft: Int? = null,
        val bestMph: Boolean = false, val bestFt: Boolean = false, val dir: Double? = null,
    ) {
        val best: Boolean get() = bestMph || bestFt
    }

    /** who this watch is for. The document has to say which: there's no default, so a kid's watch can't end up with everyone's hits by accident. */
    sealed interface View {
        data object Coach : View
        data class Own(val who: String) : View
    }

    /** the phone's document: [at] is when the phone last wrote, [until] when it stops counting, [hit] the latest hit and [n] its number (0 with no hits) */
    data class Feed(val on: Boolean, val until: Long, val at: Long, val view: View, val sid: String, val radar: Radar, val up: String?, val n: Int, val hit: Hit?, val park: CageField.Park? = null, val game: CageGame.Play? = null) {
        fun open(now: Long) = on && now < until
    }

    /** what the watch shows: the light, who's up, and the hits it has seen this session, newest first */
    data class Night(val at: Long, val radar: Radar, val up: String?, val hits: List<Hit>, val view: View, val park: CageField.Park? = null, val game: CageGame.Play? = null) {
        val newest: Hit? get() = hits.firstOrNull()
    }

    /** reads the document as Firestore sends it. Null when it doesn't say who it's for, has no session, or isn't one at all. */
    fun parse(json: String?): Feed? = try {
        val f = JSONObject(json ?: "").getJSONObject("fields")
        val sid = f.text("sid")
        val view = when (val w = f.text("for")) { null -> null; "all" -> View.Coach; else -> View.Own(w) }
        if (sid == null || view == null) null else Feed(
            on = f.optJSONObject("on")?.optBoolean("booleanValue", false) == true,
            until = f.time("until") ?: 0L, at = f.time("at") ?: 0L, view = view, sid = sid,
            radar = when (f.text("state")) { "ready" -> Radar.READY; "wait" -> Radar.BUSY; "trouble" -> Radar.TROUBLE; else -> Radar.OFF },
            up = f.text("up"), n = f.number("n")?.toInt() ?: Int.MAX_VALUE,
            hit = f.optJSONObject("hit")?.optJSONObject("mapValue")?.optJSONObject("fields")?.let { hit(sid, it) },
            park = CageField.park(f.optJSONObject("wall")?.optJSONObject("arrayValue")?.optJSONArray("values").let { a -> (0 until (a?.length() ?: 0)).map { a!!.optJSONObject(it)?.let { v -> num(v) } } }, f.number("base")),
            game = CageGame.parse(f.optJSONObject("game")),
        )
    } catch (e: Exception) { null }

    private fun hit(sid: String, h: JSONObject): Hit? {
        val n = h.number("n")?.toInt() ?: return null
        val mph = h.number("mph")?.takeIf { it > 0 && it < 200 } ?: return null
        val best = h.text("best")
        return Hit("$sid-$n", n, h.time("t") ?: 0L, h.text("who") ?: "Hitter", mph, h.number("deg"), h.number("ft")?.let { Math.round(it).toInt() },
            bestMph = best == "mph" || best == "both", bestFt = best == "ft" || best == "both", dir = h.number("dir")?.takeIf { it in -180.0..180.0 })
    }

    private fun JSONObject.text(k: String): String? = optJSONObject(k)?.optString("stringValue")?.trim()?.take(40)?.ifBlank { null }
    private fun JSONObject.number(k: String): Double? = optJSONObject(k)?.let { num(it) }
    private fun num(v: JSONObject): Double? = listOf("integerValue", "doubleValue").firstOrNull { v.has(it) }?.let { v.optDouble(it) }?.takeIf { it.isFinite() }
    /** milliseconds, or one of Firestore's own times */
    private fun JSONObject.time(k: String): Long? = number(k)?.toLong() ?: optJSONObject(k)?.optString("timestampValue")?.ifBlank { null }?.let { Instant.parse(it).toEpochMilli() }

    /**
     * The watch's own list. The phone sends only the latest hit, so the list grows as hits arrive; ones from while the
     * watch was away never show. A new session starts a new list.
     */
    class Session {
        private var sid: String? = null
        private var hits = listOf<Hit>()

        fun take(f: Feed): Night {
            if (f.sid != sid) { sid = f.sid; hits = emptyList() }
            // a smaller number than before: the later hits were deleted on the phone
            hits = hits.filter { it.n <= f.n }
            // the same hit again was given to the right hitter, or its best mark changed: the new word wins
            f.hit?.let { h -> hits = (hits.filter { it.n < h.n } + h).sortedByDescending { it.n }.take(MAX) }
            return Night(f.at, f.radar, f.up, hits, f.view, f.park, f.game)
        }
    }

    /** what this watch may show: on a player's own watch, nothing about anyone else */
    fun forWatch(n: Night): Night = when (val v = n.view) {
        View.Coach -> n
        is View.Own -> n.copy(hits = n.hits.filter { it.who == v.who }, up = n.up?.takeIf { it == v.who }, game = null)
    }

    const val MAX = 60
    const val STALE_MS = 90_000L
    const val CLEAR_MS = 3 * 3600_000L
    /** the light to show: a phone that has gone quiet can't vouch for a green one */
    fun radar(n: Night, now: Long): Radar = if (now - n.at > STALE_MS) Radar.OFF else n.radar
    /** the hits stay up after a session ends, until three hours after the last one */
    fun over(n: Night, now: Long): Boolean = n.newest?.let { now - it.at > CLEAR_MS } ?: true

    const val LIVE_MS = 1_000L
    const val OPEN_MS = 3_000L
    const val CLOSED_MS = 30_000L
    /** how long to wait before reading again: every second while a hit can come, slower while the R10 is off, and slow with no session ([n] is null) */
    fun wait(n: Night?, now: Long): Long = when {
        n == null -> CLOSED_MS
        radar(n, now).let { it == Radar.READY || it == Radar.BUSY } -> LIVE_MS
        else -> OPEN_MS
    }

    fun radarText(r: Radar): String = when (r) {
        Radar.READY -> "Ready"
        Radar.BUSY -> "Wait"
        Radar.TROUBLE -> "Check the R10"
        Radar.OFF -> "R10 off"
    }

    /** "Best exit velo", "Best distance", "Best of both", or "" */
    fun bestText(h: Hit): String = when {
        h.bestMph && h.bestFt -> "Best of both"
        h.bestMph -> "Best exit velo"
        h.bestFt -> "Best distance"
        else -> ""
    }

    /** the same words and limits as the phone: under 10° a grounder, under 25° a line drive, under 50° a fly ball */
    fun kind(up: Double?): String = when {
        up == null -> ""
        up < 10 -> "Grounder"
        up < 25 -> "Line drive"
        up < 50 -> "Fly ball"
        else -> "Pop-up"
    }

    /** where it went, in the phone's words and with its limits */
    fun where(dir: Double): String = when {
        dir < -45 -> "Foul, left"
        dir > 45 -> "Foul, right"
        dir < -27 -> "Left field"
        dir < -9 -> "Left center"
        dir <= 9 -> "Middle"
        dir <= 27 -> "Right center"
        else -> "Right field"
    }

    /** how far round the ring a speed goes, 0 to 1: 30 mph is empty and 90 is full */
    fun heat(mph: Double): Float = ((mph - 30) / 60).coerceIn(0.0, 1.0).toFloat()

    fun mph(v: Double): String = String.format(Locale.US, "%.1f", v)
    fun angle(v: Double?): String = if (v == null) "--" else "${Math.round(v)}°"
    fun feet(v: Int?): String = if (v == null) "--" else "$v ft"

    /** which hits are new since the last look, so each buzzes once. The first look never buzzes for hits already there, and neither does an old hit, or a changed one. */
    class Arrivals {
        private var seen: Set<String>? = null
        fun take(n: Night?, now: Long): List<Hit> {
            val hits = n?.hits.orEmpty()
            val had = seen
            seen = had.orEmpty() + hits.map { key(it) }
            // the first hit of a session may be from before the watch was looking
            return if (had == null) emptyList() else hits.filter { key(it) !in had && now - it.at < if (hits.size == 1) FIRST_MS else FRESH_MS }
        }
        // a deleted hit's number is used again by the next swing, so the time counts too
        private fun key(h: Hit) = "${h.id}@${h.at}"
        private companion object { const val FIRST_MS = 30_000L; const val FRESH_MS = 120_000L }
    }
}

/** where the watch gets its hits. [read] may block (it's called off the main thread); null means there's no session for this watch, an exception means no connection. */
fun interface CageFeed {
    fun read(now: Long): CageCore.Feed?
}

/** Made-up hitters taking made-up swings, one every nine seconds, to try the watch without an R10. The same swings every time. */
class DemoFeed(private val start: Long, private val view: CageCore.View = CageCore.View.Coach, private val bucket: Boolean = false) : CageFeed {
    private val hits: List<CageCore.Hit> = buildList {
        val rnd = java.util.Random(7)
        repeat(SWINGS) { i ->
            val who = NAMES[(i / TURN) % NAMES.size]
            val mph = Math.round((52 + rnd.nextInt(20) + rnd.nextDouble()) * 10) / 10.0
            // now and then the R10 gets a speed and nothing else
            val up = if (i % 11 == 10) null else (rnd.nextInt(46) - 6).toDouble()
            val ft = up?.let { a -> val v = mph * 1.467; maxOf(12, (v * v / 32.2 * sin(Math.toRadians(2 * a)) * 0.65).toInt()) }
            val dir = if (i % 7 == 5) null else Math.round(rnd.nextGaussian() * 22).toDouble().coerceIn(-70.0, 70.0)
            val before = filter { it.who == who }
            add(CageCore.Hit("demo-${i + 1}", i + 1, start + i * CYCLE + READY_FOR, who, mph, up, ft,
                bestMph = before.isNotEmpty() && mph > before.maxOf { it.mph },
                bestFt = ft != null && before.any { it.ft != null } && ft > before.maxOf { it.ft ?: 0 }, dir = dir))
        }
    }
    /** the pretend hits are a pretend game, so there are plays to see; not in a [bucket] round */
    private val game = CageGame.pretend(hits)
    fun over(now: Long) = now - start > SWINGS * CYCLE

    override fun read(now: Long): CageCore.Feed {
        val i = ((now - start) / CYCLE).coerceIn(0, SWINGS - 1L).toInt()
        val ready = (now - start) % CYCLE < READY_FOR
        return CageCore.Feed(!over(now), Long.MAX_VALUE, now, view, "demo", if (ready) CageCore.Radar.READY else CageCore.Radar.BUSY,
            hits[i].who, hits.count { it.at <= now }, hits.lastOrNull { it.at <= now }, CageField.Park(listOf(195, 199, 203, 205, 203, 199, 195), 60),
            if (view == CageCore.View.Coach && !bucket) game.lastOrNull { it.n <= hits.count { h -> h.at <= now } } else null)
    }

    companion object {
        const val SWINGS = 40
        const val TURN = 4
        const val CYCLE = 9_000L
        const val READY_FOR = 5_000L
        const val PLAY = 3_000L
        val NAMES = listOf("Rocket", "Lefty", "Moonshot", "Slugger")
    }
}
