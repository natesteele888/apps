package com.steele.family.core

import org.json.JSONArray
import org.json.JSONObject
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.util.Locale
import kotlin.math.sin

/**
 * Hits from earlier cage nights, looked back at on the watch. The phone writes them in one piece, past/<this watch>, as
 * text: {"v":1,"nights":[{"d":"2026-12-26","hitters":[{"who":"Rocket",…,"hits":[[57,null,null,null],[71.2,18,199,-12.5]]}]}]}.
 * A one-player watch is only ever sent that player. The watch asks when Saved hits is opened, and keeps the last copy
 * for a place with no signal; a refusal erases that copy, because the phone turned this watch off or removed it.
 */
object CageSaved {
    /** one swing: speed, and the launch angle, feet and direction when the R10 read them (a night saved by an older phone app has no direction) */
    data class Swing(val mph: Double, val up: Double?, val ft: Int?, val dir: Double? = null)
    data class Hitter(val who: String, val swings: List<Swing>) {
        val top: Double get() = swings.maxOf { it.mph }
        val avg: Double get() = swings.map { it.mph }.average()
        val far: Int? get() = swings.mapNotNull { it.ft }.maxOrNull()
        val hardest: List<Swing> get() = swings.sortedByDescending { it.mph }
    }
    /** one night with hits in it, its hardest hitter first */
    data class Night(val day: LocalDate, val hitters: List<Hitter>) {
        val best: Hitter get() = hitters.first()
        val swings: List<Swing> get() = hitters.flatMap { it.swings }
    }
    /** [offline]: this is the copy kept on the watch, because the phone's couldn't be reached */
    data class Look(val nights: List<Night>, val offline: Boolean)

    /** where the last copy is kept on this watch */
    interface Shelf { fun get(): String?; fun put(text: String?) }

    /** newest night first. Anything that isn't a real night or a real swing is left out, not guessed at. */
    fun parse(json: String?): List<Night> = try {
        JSONObject(json ?: "").optJSONArray("nights").objects().mapNotNull { n ->
            val day = try { LocalDate.parse(n.optString("d")) } catch (e: Exception) { return@mapNotNull null }
            val hitters = n.optJSONArray("hitters").objects().mapNotNull { h ->
                val who = h.optString("who").trim().take(40)
                val swings = h.optJSONArray("hits").let { a -> (0 until (a?.length() ?: 0)).mapNotNull { swing(a!!.optJSONArray(it)) } }
                if (who.isBlank() || swings.isEmpty()) null else Hitter(who, swings)
            }
            if (hitters.isEmpty()) null else Night(day, hitters.sortedByDescending { it.top })
        }.sortedByDescending { it.day }
    } catch (e: Exception) { emptyList() }

    private fun JSONArray?.objects(): List<JSONObject> = if (this == null) emptyList() else (0 until length()).mapNotNull { optJSONObject(it) }
    private fun swing(a: JSONArray?): Swing? {
        val mph = a?.optDouble(0)?.takeIf { it > 0 && it < 200 } ?: return null
        return Swing(mph, a.optDouble(1).takeIf { it.isFinite() }, a.optDouble(2).takeIf { it.isFinite() }?.let { Math.round(it).toInt() }, a.optDouble(3).takeIf { it in -180.0..180.0 })
    }

    /** asks the phone's storage, and falls back on the kept copy when there's no getting through */
    fun look(link: CageLink, shelf: Shelf, now: Long): Look {
        val text = try { link.past(now) } catch (e: Exception) { return Look(parse(shelf.get()), offline = true) }
        shelf.put(text)
        return Look(parse(text), offline = false)
    }

    fun day(d: LocalDate, today: LocalDate): String = when (d) {
        today -> "Today"
        today.minusDays(1) -> "Yesterday"
        else -> d.format(DateTimeFormatter.ofPattern("EEE, MMM d", Locale.US))
    }

    /** the swings as at most [max] bars, in the order they were hit: each bar is the hardest of the few it stands for */
    fun bars(swings: List<Swing>, max: Int): List<Double> {
        if (swings.isEmpty() || max < 1) return emptyList()
        val each = (swings.size + max - 1) / max
        return swings.chunked(each) { few -> few.maxOf { it.mph } }
    }

    /** made-up nights, to go with the pretend hits */
    fun pretend(today: LocalDate): List<Night> = listOf(1L, 4L, 8L).mapIndexed { i, ago ->
        val rnd = java.util.Random(11L + i)
        Night(today.minusDays(ago), DemoFeed.NAMES.drop(i % 2).mapIndexed { p, who ->
            Hitter(who, List(14 + rnd.nextInt(12)) {
                val mph = Math.round((56 - p * 3 + rnd.nextInt(20) + rnd.nextDouble()) * 10) / 10.0
                val up = if (rnd.nextInt(9) == 0) null else (rnd.nextInt(46) - 6).toDouble()
                Swing(mph, up, up?.let { a -> val v = mph * 1.467; maxOf(12, (v * v / 32.2 * sin(Math.toRadians(2 * a)) * 0.65).toInt()) }, if (rnd.nextInt(8) == 0) null else Math.round(rnd.nextGaussian() * 20).toDouble().coerceIn(-70.0, 70.0))
            })
        }.sortedByDescending { it.top })
    }
}
