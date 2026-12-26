package com.steele.family.core

import com.steele.family.core.CageCore.Hit
import com.steele.family.core.CageCore.Night
import com.steele.family.core.CageCore.Radar
import com.steele.family.core.CageCore.View
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNull
import kotlin.test.assertTrue

class CageCoreTest {
    // made-up hitters
    private val names = mapOf("a" to "Rocket", "b" to "Lefty")
    private val hits = listOf(
        Hit("1", 100, "a", 61.2, 12.0, 140), Hit("3", 300, "b", 70.04, null, null, bestMph = true),
        Hit("2", 200, "a", 64.9, 21.6, 171, bestMph = true, bestFt = true), Hit("2", 200, "a", 64.9, 21.6, 171),
    )
    private fun night(view: View = View.Coach, up: String? = "b", at: Long = 1_000) = Night(at, Radar.READY, up, names, hits, view)

    @Test fun coach_sees_everyone_newest_first_each_once() {
        val n = CageCore.forWatch(night())
        assertEquals(listOf("3", "2", "1"), n.hits.map { it.id })
        assertEquals("Lefty", n.name(n.newest!!.who))
        assertEquals("Lefty", n.name(n.up))
    }

    @Test fun a_players_own_watch_has_nothing_about_anyone_else() {
        val n = CageCore.forWatch(night(View.Own("a")))
        assertEquals(listOf("2", "1"), n.hits.map { it.id })
        assertNull(n.up)
        assertEquals(setOf("a"), n.names.keys)
        assertFalse(n.toString().contains("Lefty"))
        assertEquals("a", CageCore.forWatch(night(View.Own("a"), up = "a")).up)
        // a player the feed doesn't know sees no hits, not everyone's
        assertTrue(CageCore.forWatch(night(View.Own("zz"))).hits.isEmpty())
    }

    @Test fun green_only_while_the_phone_keeps_writing() {
        val n = night(at = 1_000)
        assertEquals(Radar.READY, CageCore.radar(n, 1_000 + CageCore.STALE_MS))
        assertEquals(Radar.OFF, CageCore.radar(n, 1_001 + CageCore.STALE_MS))
    }

    @Test fun each_hit_buzzes_once() {
        val a = CageCore.Arrivals()
        val n = CageCore.forWatch(night())
        assertTrue(a.take(n.copy(hits = n.hits.drop(1))).isEmpty()) // already there when the watch opened
        assertEquals(listOf("3"), a.take(n).map { it.id })
        assertTrue(a.take(n).isEmpty())
        assertTrue(a.take(n.copy(hits = emptyList())).isEmpty())
        assertTrue(a.take(n).isEmpty()) // back again after a gap: not new
    }

    @Test fun the_first_hit_of_the_night_buzzes() {
        val a = CageCore.Arrivals()
        a.take(null)
        assertEquals(1, a.take(night().copy(hits = hits.take(1))).size)
    }

    @Test fun words() {
        assertEquals("70.0", CageCore.mph(70.04))
        assertEquals("22°", CageCore.angle(21.6))
        assertEquals("--", CageCore.angle(null))
        assertEquals("171 ft", CageCore.feet(171))
        assertEquals("--", CageCore.feet(null))
        assertEquals("Best velo + distance", CageCore.bestText(hits[2]))
        assertEquals("Best exit velo", CageCore.bestText(hits[1]))
        assertEquals("Best distance", CageCore.bestText(hits[0].copy(bestFt = true)))
        assertEquals("", CageCore.bestText(hits[0]))
    }

    @Test fun demo_runs_like_a_cage_night() {
        val d = DemoFeed(1_000_000)
        assertEquals(Radar.READY, d.read(1_000_000).radar)
        assertTrue(d.read(1_000_000).hits.isEmpty())
        assertEquals(1, d.read(1_005_000).hits.size)
        assertEquals(Radar.BUSY, d.read(1_005_000).radar)
        val end = d.read(1_000_000 + DemoFeed.SWINGS * DemoFeed.CYCLE + 1)
        assertEquals(DemoFeed.SWINGS, end.hits.size)
        assertEquals(Radar.OFF, end.radar)
        assertEquals(4, end.hits.map { it.who }.toSet().size)
        assertTrue(end.hits.all { it.mph in 50.0..75.0 && (it.ft ?: 12) in 12..260 })
        assertTrue(end.hits.any { it.up == null } && end.hits.any { it.bestMph } && end.hits.any { it.bestFt })
        // a best really beats that hitter's earlier ones
        end.hits.forEachIndexed { i, h -> if (h.bestMph) assertTrue(end.hits.take(i).filter { it.who == h.who }.all { it.mph < h.mph }) }
        // every hit the watch would see arrives one at a time
        val a = CageCore.Arrivals(); var buzzes = 0
        for (t in 0..(DemoFeed.SWINGS * DemoFeed.CYCLE) step 1_000) { val got = a.take(d.read(1_000_000 + t)); assertTrue(got.size <= 1); buzzes += got.size }
        assertEquals(DemoFeed.SWINGS, buzzes)
    }
}
