package com.steele.family.core

import java.util.Locale
import kotlin.math.sin

/**
 * Cage Night on the watch: hits from the R10 as they come in. Everything here is plain logic with tests; the screen is
 * family/Cage.kt and the loop that keeps reading (screen on or off) is family/CageService.kt.
 *
 * Where hits come from is behind [CageFeed]: pretend hits today ([DemoFeed]), the phone's own feed later. The phone
 * decides what a best is, because it has every hit a player ever took; the watch only shows the mark.
 */
object CageCore {
    /** the launch monitor, as the phone sees it */
    enum class Radar { OFF, BUSY, READY, TROUBLE }

    /** one hit. [up] is the launch angle and [ft] the distance; the R10 doesn't always read an angle, so both can be missing */
    data class Hit(
        val id: String, val at: Long, val who: String, val mph: Double, val up: Double? = null, val ft: Int? = null,
        val bestMph: Boolean = false, val bestFt: Boolean = false,
    ) {
        val best: Boolean get() = bestMph || bestFt
    }

    /** who this watch is for. A feed has to say which: there's no default, so a kid's watch can't end up with everyone's hits by accident. */
    sealed interface View {
        data object Coach : View
        data class Own(val who: String) : View
    }

    /**
     * Tonight as the phone last told it. [at] is when the phone last wrote (it should write at least every half minute,
     * see [STALE_MS]), [up] is who's up, [names] is id to name, [hits] can come in any order.
     */
    data class Night(val at: Long, val radar: Radar, val up: String?, val names: Map<String, String>, val hits: List<Hit>, val view: View) {
        fun name(who: String?): String = who?.let { names[it] }.orEmpty()
        val newest: Hit? get() = hits.firstOrNull()
    }

    /** what this watch may show: newest hit first, each hit once, and on a player's own watch nothing about anyone else */
    fun forWatch(n: Night): Night {
        val hits = n.hits.distinctBy { it.id }.sortedByDescending { it.at }
        return when (val v = n.view) {
            View.Coach -> n.copy(hits = hits)
            is View.Own -> n.copy(hits = hits.filter { it.who == v.who }, up = n.up?.takeIf { it == v.who }, names = n.names.filterKeys { it == v.who })
        }
    }

    const val STALE_MS = 90_000L
    /** the light to show: a phone that has gone quiet can't vouch for a green one */
    fun radar(n: Night, now: Long): Radar = if (now - n.at > STALE_MS) Radar.OFF else n.radar

    fun radarText(r: Radar): String = when (r) {
        Radar.READY -> "Ready"
        Radar.BUSY -> "Wait"
        Radar.TROUBLE -> "Check the R10"
        Radar.OFF -> "R10 off"
    }

    /** "Best exit velo", "Best distance", "Best of both", or "" */
    fun bestText(h: Hit): String = when {
        h.bestMph && h.bestFt -> "Best velo + distance"
        h.bestMph -> "Best exit velo"
        h.bestFt -> "Best distance"
        else -> ""
    }

    fun mph(v: Double): String = String.format(Locale.US, "%.1f", v)
    fun angle(v: Double?): String = if (v == null) "--" else "${Math.round(v)}°"
    fun feet(v: Int?): String = if (v == null) "--" else "$v ft"

    /** which hits are new since the last look, so each buzzes once. The first look never buzzes for hits already there. */
    class Arrivals {
        private var seen: Set<String>? = null
        fun take(n: Night?): List<Hit> {
            val hits = n?.hits.orEmpty()
            val had = seen
            seen = had.orEmpty() + hits.map { it.id }
            return if (had == null) emptyList() else hits.filter { it.id !in had }
        }
    }
}

/** where the watch gets its hits. [read] may block (it's called off the main thread); null means the phone hasn't sent anything yet, an exception means no connection. */
interface CageFeed {
    val everyMs: Long
    fun read(now: Long): CageCore.Night?
}

/** Made-up hitters taking made-up swings, one every nine seconds, to try the watch without an R10. The same swings every time. */
class DemoFeed(private val start: Long, private val view: CageCore.View = CageCore.View.Coach) : CageFeed {
    override val everyMs = 1_000L

    private val hits: List<CageCore.Hit> = buildList {
        val rnd = java.util.Random(7)
        val ids = NAMES.keys.toList()
        repeat(SWINGS) { i ->
            val who = ids[(i / TURN) % ids.size]
            val mph = Math.round((52 + rnd.nextInt(20) + rnd.nextDouble()) * 10) / 10.0
            // now and then the R10 gets a speed and nothing else
            val up = if (i % 11 == 10) null else (rnd.nextInt(46) - 6).toDouble()
            val ft = up?.let { a -> val v = mph * 1.467; maxOf(12, (v * v / 32.2 * sin(Math.toRadians(2 * a)) * 0.65).toInt()) }
            val before = filter { it.who == who }
            add(CageCore.Hit("demo$i", start + i * CYCLE + READY_FOR, who, mph, up, ft,
                bestMph = before.isNotEmpty() && mph > before.maxOf { it.mph },
                bestFt = ft != null && before.any { it.ft != null } && ft > before.maxOf { it.ft ?: 0 }))
        }
    }
    fun over(now: Long) = now - start > SWINGS * CYCLE

    override fun read(now: Long): CageCore.Night {
        val i = ((now - start) / CYCLE).coerceIn(0, SWINGS - 1L).toInt()
        val ready = !over(now) && (now - start) % CYCLE < READY_FOR
        return CageCore.Night(now, if (over(now)) CageCore.Radar.OFF else if (ready) CageCore.Radar.READY else CageCore.Radar.BUSY,
            hits[i].who, NAMES, hits.filter { it.at <= now }, view)
    }

    companion object {
        const val SWINGS = 40
        const val TURN = 4
        const val CYCLE = 9_000L
        const val READY_FOR = 5_000L
        val NAMES = linkedMapOf("a" to "Rocket", "b" to "Lefty", "c" to "Moonshot", "d" to "Slugger")
    }
}
