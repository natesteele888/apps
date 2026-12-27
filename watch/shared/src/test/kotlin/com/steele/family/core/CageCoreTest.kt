package com.steele.family.core

import com.steele.family.core.CageCore.Feed
import com.steele.family.core.CageCore.Hit
import com.steele.family.core.CageCore.Radar
import com.steele.family.core.CageCore.View
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue

class CageCoreTest {
    // made-up hitters
    private fun doc(forWho: String? = "all", on: Boolean = true, sid: String? = "s1", state: String = "ready", up: String? = "Lefty", hit: String? = hit()) = """{"name":"x","fields":{
        "on":{"booleanValue":$on},"until":{"integerValue":"700000"},"at":{"integerValue":"100000"},"n":{"integerValue":"3"},
        ${if (forWho != null) """"for":{"stringValue":"$forWho"},""" else ""} ${if (sid != null) """"sid":{"stringValue":"$sid"},""" else ""}
        ${if (up != null) """"up":{"stringValue":"$up"},""" else """"up":{"nullValue":null},"""}
        ${if (hit != null) """"hit":{"mapValue":{"fields":$hit}},""" else """"hit":{"nullValue":null},"""}
        "state":{"stringValue":"$state"}},"updateTime":"2026-01-01T00:00:00Z"}"""
    private fun hit(n: Int = 3, t: Long = 99_000, who: String = "Rocket", mph: String = """{"doubleValue":64.9}""", deg: String = """{"doubleValue":21.6}""", ft: String = """{"integerValue":"171"}""", best: String = """{"stringValue":"both"}""") =
        """{"n":{"integerValue":"$n"},"t":{"integerValue":"$t"},"who":{"stringValue":"$who"},"mph":$mph,"deg":$deg,"ft":$ft,"bat":{"stringValue":"USA"},"best":$best}"""

    private fun feed(n: Int, t: Long, who: String = "Rocket", sid: String = "s1", view: View = View.Coach, up: String? = "Lefty") =
        Feed(true, Long.MAX_VALUE, t, view, sid, Radar.READY, up, n, Hit("$sid-$n", n, t, who, 60.0 + n))

    @Test fun reads_the_phones_document() {
        val f = assertNotNull(CageCore.parse(doc()))
        assertEquals(View.Coach, f.view); assertEquals(Radar.READY, f.radar); assertEquals("Lefty", f.up); assertEquals(100_000L, f.at)
        assertEquals(Hit("s1-3", 3, 99_000, "Rocket", 64.9, 21.6, 171, bestMph = true, bestFt = true), f.hit)
        assertTrue(f.open(699_999)); assertFalse(f.open(700_000))
        assertFalse(CageCore.parse(doc(on = false))!!.open(1))
        assertEquals(View.Own("Rocket"), CageCore.parse(doc(forWho = "Rocket"))!!.view)
        assertEquals(listOf(Radar.BUSY, Radar.TROUBLE, Radar.OFF, Radar.OFF), listOf("wait", "trouble", "off", "new word").map { CageCore.parse(doc(state = it))!!.radar })
    }

    @Test fun missing_pieces() {
        val none = """{"nullValue":null}"""
        val f = CageCore.parse(doc(up = null, hit = hit(mph = """{"integerValue":"61"}""", deg = none, ft = none, best = none)))!!
        assertNull(f.up); assertEquals(Hit("s1-3", 3, 99_000, "Rocket", 61.0), f.hit)
        assertNull(CageCore.parse(doc(hit = null))!!.hit); assertEquals(3, f.n)
        assertNull(CageCore.parse(doc(hit = hit(mph = none)))!!.hit)
        val best = { b: String -> CageCore.parse(doc(hit = hit(best = """{"stringValue":"$b"}""")))!!.hit!!.let { it.bestMph to it.bestFt } }
        assertEquals(true to false, best("mph")); assertEquals(false to true, best("ft"))
        // Firestore's own kind of time works too
        val stamped = doc().replace(""""at":{"integerValue":"100000"}""", """"at":{"timestampValue":"1970-01-01T00:01:40Z"}""")
        assertEquals(100_000L, CageCore.parse(stamped)!!.at)
    }

    @Test fun which_way_it_went() {
        val dir = { v: String -> CageCore.parse(doc(hit = hit().dropLast(1) + ""","dir":$v}"""))!!.hit!!.dir }
        assertEquals(-18.5, dir("""{"doubleValue":-18.5}""")); assertEquals(0.0, dir("""{"integerValue":"0"}"""))
        assertNull(dir("""{"nullValue":null}""")); assertNull(dir("""{"stringValue":"left"}""")); assertNull(dir("""{"integerValue":"900"}"""))
        assertNull(CageCore.parse(doc())!!.hit!!.dir) // a phone that doesn't send it yet
        assertEquals(listOf("Foul, left", "Left field", "Left center", "Middle", "Middle", "Right center", "Right field", "Foul, right"),
            listOf(-46.0, -45.0, -27.0, -9.0, 9.0, 27.0, 45.0, 45.1).map { CageCore.where(it) })
    }

    @Test fun the_phones_park() {
        val n = { v: Any? -> if (v == null) """{"nullValue":null}""" else """{"integerValue":"$v"}""" }
        val with = { wall: List<Any?>, base: Any? -> CageCore.parse(doc().replace(""""state":{""", """"wall":{"arrayValue":{"values":[${wall.joinToString { n(it) }}]}},"base":${n(base)},"state":{"""))!!.park }
        val p = assertNotNull(with(listOf(195, 199, 203, 205, 203, 199, 190), 60))
        assertEquals(CageField.Park(listOf(195, 199, 203, 205, 203, 199, 190), 60), p)
        assertEquals(listOf(195.0, 197.0, 205.0, 190.0, 190.0), listOf(-45.0, -37.5, 0.0, 45.0, 80.0).map { p.fence(it) })
        assertTrue(CageField.over(0.0, 206, p)); assertFalse(CageField.over(0.0, 205, p)); assertFalse(CageField.over(60.0, 300, p)); assertFalse(CageField.over(null, 300, p)); assertFalse(CageField.over(0.0, 300, null))
        assertNull(with(listOf(195, 199), 60)); assertNull(with(listOf(195, 199, 203, null, 203, 199, 190), 60)); assertEquals(60, with(List(7) { 200 }, null)!!.base)
        assertNull(CageCore.parse(doc())!!.park); assertNull(CageCore.parse(doc().replace(""""state":{""", """"wall":{"nullValue":null},"base":{"nullValue":null},"state":{"""))!!.park)
        assertEquals(p, CageCore.Session().take(CageCore.parse(doc())!!.copy(park = p)).park)
    }

    @Test fun the_field_fits_the_hit() {
        val p = CageField.Park(List(7) { 200 }, 60)
        assertEquals(206.0, CageField.far(emptyList(), p)); assertEquals(206.0, CageField.far(listOf(0.0 to null, -20.0 to 171), p)); assertEquals(150.0, CageField.far(emptyList(), null)); assertEquals(200.0, CageField.far(listOf(0.0 to 171), null))
        // every dot lands on the round face, foul balls and long ones too
        for (park in listOf(p, null)) for (d in -90..90 step 5) for (ft in 0..460 step 20) CageField.spot(d.toDouble(), ft.toDouble(), CageField.far(listOf(d.toDouble() to ft), park)).let { (x, y) -> assertTrue(Math.hypot(x - 0.5, y - 0.5) <= 0.421, "$d $ft: $x $y") }
        val (x, y) = CageField.spot(-30.0, 100.0, 200.0); assertTrue(x < 0.5 && y < CageField.HOME) // left is left
        assertEquals(0.0, CageField.up(30.0, 200, 0.0)); assertEquals(0.0, CageField.up(30.0, 200, 1.0), 1e-9); assertEquals(200 * Math.tan(Math.toRadians(30.0)) / 4, CageField.up(30.0, 200, 0.5), 0.01); assertEquals(0.0, CageField.up(3.0, 40, 0.5))
    }

    @Test fun a_document_that_doesnt_say_who_its_for_shows_nothing() {
        assertNull(CageCore.parse(doc(forWho = null)))
        assertNull(CageCore.parse(doc(forWho = " ")))
        assertNull(CageCore.parse(doc(sid = null)))
        assertNull(CageCore.parse("""{"error":{"code":403}}""")); assertNull(CageCore.parse("junk")); assertNull(CageCore.parse(null))
    }

    @Test fun the_watch_keeps_its_own_list() {
        val s = CageCore.Session()
        s.take(feed(1, 100)); s.take(feed(1, 100)); s.take(feed(2, 200, "Lefty"))
        assertEquals(listOf(4, 2, 1), s.take(feed(4, 400)).hits.map { it.n })  // hit 3 came while the watch was away
        // deleted on the phone: hit 2 is the latest again
        assertEquals(listOf(2, 1), s.take(feed(2, 200, "Lefty")).hits.map { it.n })
        // the same number again, for a different swing
        assertEquals(listOf(500L, 200L, 100L), s.take(feed(4, 500)).hits.map { it.at })
        // the phone moved the last hit to another hitter
        assertEquals(listOf("Lefty", "Lefty", "Rocket"), s.take(feed(4, 500, "Lefty")).hits.map { it.who })
        // everything deleted
        assertTrue(s.take(feed(4, 500).copy(n = 0, hit = null)).hits.isEmpty())
        // a new session, even with the same hit number
        assertEquals(listOf("s2-4"), s.take(feed(4, 900, sid = "s2")).hits.map { it.id })
        repeat(100) { s.take(feed(5 + it, 1_000L + it, sid = "s2")) }
        assertEquals(CageCore.MAX, s.take(feed(200, 9_000, sid = "s2")).hits.size)
    }

    @Test fun a_players_own_watch_has_nothing_about_anyone_else() {
        val s = CageCore.Session(); val own = View.Own("Rocket")
        s.take(feed(1, 100, view = own)); s.take(feed(2, 200, "Lefty", view = own))
        val n = CageCore.forWatch(s.take(feed(3, 300, view = own)))
        assertEquals(listOf(3, 1), n.hits.map { it.n })
        assertNull(n.up)
        assertFalse(n.toString().contains("Lefty"))
        assertEquals("Rocket", CageCore.forWatch(s.take(feed(3, 300, view = own, up = "Rocket"))).up)
        // a coach's watch has everyone
        assertEquals("Lefty", CageCore.forWatch(CageCore.Session().take(feed(2, 200, "Lefty"))).newest!!.who)
    }

    @Test fun green_only_while_the_phone_keeps_writing() {
        val n = CageCore.Session().take(feed(1, 1_000))
        assertEquals(Radar.READY, CageCore.radar(n, 1_000 + CageCore.STALE_MS))
        assertEquals(Radar.OFF, CageCore.radar(n, 1_001 + CageCore.STALE_MS))
        assertFalse(CageCore.over(n, 1_000 + CageCore.CLEAR_MS))
        assertTrue(CageCore.over(n, 1_001 + CageCore.CLEAR_MS))
        assertTrue(CageCore.over(n.copy(hits = emptyList()), 1_000))
        assertEquals(listOf(1_000L, 1_000L, 3_000L, 3_000L), listOf(Radar.READY, Radar.BUSY, Radar.TROUBLE, Radar.OFF).map { CageCore.wait(n.copy(radar = it), 2_000) })
        assertEquals(3_000, CageCore.wait(n, 200_000)); assertEquals(30_000, CageCore.wait(null, 2_000))
    }

    @Test fun each_hit_buzzes_once() {
        val a = CageCore.Arrivals(); val s = CageCore.Session()
        assertTrue(a.take(s.take(feed(1, 1_000)), 1_100).isEmpty()) // already there when the watch opened
        val two = s.take(feed(2, 2_000))
        assertEquals(listOf(2), a.take(two, 2_100).map { it.n })
        assertTrue(a.take(two, 2_200).isEmpty())
        assertTrue(a.take(null, 2_300).isEmpty())
        assertTrue(a.take(two, 2_400).isEmpty()) // back again after a gap: not new
        assertTrue(a.take(s.take(feed(2, 2_000, "Lefty")), 2_500).isEmpty()) // given to the right hitter: no buzz
        s.take(feed(1, 1_000)); assertEquals(1, a.take(s.take(feed(2, 2_800)), 2_900).size) // hit 2 deleted, then a real new hit 2
        assertEquals(1, a.take(s.take(feed(1, 3_000, sid = "s2")), 3_100).size) // hit 1 of a new session is new
        assertTrue(a.take(s.take(feed(7, 4_000, sid = "s3")), 34_100).isEmpty()) // joined late: the hit is over 30 seconds old
    }

    @Test fun the_first_hit_of_the_night_buzzes_but_an_old_one_doesnt() {
        val a = CageCore.Arrivals()
        a.take(null, 0)
        assertEquals(1, a.take(CageCore.Session().take(feed(1, 1_000)), 2_000).size)
        val b = CageCore.Arrivals(); b.take(null, 0)
        assertTrue(b.take(CageCore.Session().take(feed(1, 1_000)), 1_000_000).isEmpty())
    }

    @Test fun words() {
        assertEquals("70.0", CageCore.mph(70.04))
        assertEquals("22°", CageCore.angle(21.6)); assertEquals("--", CageCore.angle(null))
        assertEquals("171 ft", CageCore.feet(171)); assertEquals("--", CageCore.feet(null))
        val h = Hit("1", 1, 1, "Rocket", 60.0)
        assertEquals(listOf("Best of both", "Best exit velo", "Best distance", ""),
            listOf(h.copy(bestMph = true, bestFt = true), h.copy(bestMph = true), h.copy(bestFt = true), h).map { CageCore.bestText(it) })
        assertEquals(listOf("Grounder", "Line drive", "Fly ball", "Pop-up", ""), listOf(9.9, 10.0, 25.0, 50.0, null).map { CageCore.kind(it) })
        assertEquals(listOf(0f, 0.5f, 1f), listOf(20.0, 60.0, 101.0).map { CageCore.heat(it) })
    }

    @Test fun demo_runs_like_a_cage_night() {
        val start = 1_000_000L; val d = DemoFeed(start); val s = CageCore.Session(); val a = CageCore.Arrivals()
        assertEquals(Radar.READY, d.read(start).radar); assertNull(d.read(start).hit)
        assertEquals(1, d.read(start + 5_000).hit!!.n); assertEquals(Radar.BUSY, d.read(start + 5_000).radar)
        var buzzes = 0; var n = CageCore.forWatch(s.take(d.read(start)))
        for (t in 0..(DemoFeed.SWINGS * DemoFeed.CYCLE) step CageCore.OPEN_MS) {
            val f = d.read(start + t); assertTrue(f.open(start + t))
            n = CageCore.forWatch(s.take(f)); val got = a.take(n, start + t); assertTrue(got.size <= 1); buzzes += got.size
        }
        assertEquals(DemoFeed.SWINGS, buzzes)
        assertFalse(d.read(start + DemoFeed.SWINGS * DemoFeed.CYCLE + 1).open(0))
        assertEquals(4, n.hits.map { it.who }.toSet().size)
        assertTrue(n.hits.all { it.mph in 50.0..75.0 && (it.ft ?: 12) in 12..260 })
        assertTrue(n.hits.any { it.up == null } && n.hits.any { it.bestMph } && n.hits.any { it.bestFt })
        // a best really beats that hitter's earlier ones
        n.hits.forEach { h -> if (h.bestMph) assertTrue(n.hits.filter { it.who == h.who && it.n < h.n }.all { it.mph < h.mph }) }
    }
}
