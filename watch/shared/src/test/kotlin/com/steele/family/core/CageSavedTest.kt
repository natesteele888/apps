package com.steele.family.core

import org.json.JSONObject
import java.time.LocalDate
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue

/** the nights the phone writes for a watch, in the shape the phone side wrote down; every hitter is made up */
class CageSavedTest {
    private val text = """{"v":1,"nights":[{"d":"2026-12-19","hitters":[{"who":"Lefty","n":1,"top":60,"avg":60,"far":null,"hits":[[60,null,null]]}]},
        {"d":"2026-12-26","hitters":[{"who":"Lefty","n":1,"top":58,"avg":58,"far":80,"hits":[[58,12,80]]},{"who":"Rocket","n":2,"top":71.2,"avg":64.1,"far":199,"hits":[[57,null,null],[71.2,18,199,-12.5]]}]}]}"""

    @Test fun reads_the_phones_nights() {
        val n = CageSaved.parse(text)
        assertEquals(listOf(LocalDate.of(2026, 12, 26), LocalDate.of(2026, 12, 19)), n.map { it.day })
        val r = n[0].best
        assertEquals("Rocket", r.who); assertEquals(71.2, r.top); assertEquals(64.1, r.avg, 0.001); assertEquals(199, r.far)
        assertEquals(CageSaved.Swing(57.0, null, null), r.swings[0]); assertEquals(CageSaved.Swing(71.2, 18.0, 199, -12.5), r.hardest[0])
        assertEquals(3, n[0].swings.size); assertNull(n[1].best.far)
    }

    @Test fun leaves_out_what_makes_no_sense() {
        for (bad in listOf(null, "", "no", "[]", "{}", """{"nights":null}""", """{"nights":[{"d":"soon","hitters":[]}]}""", """{"nights":[7,{"d":"2026-12-26"}]}""")) assertTrue(CageSaved.parse(bad).isEmpty(), "$bad")
        val n = CageSaved.parse("""{"nights":[{"d":"2026-12-26","hitters":[{"who":" ","hits":[[60,1,2]]},{"who":"Moonshot","hits":[]},{"who":"Rocket","hits":[[0,1,1],[900,1,1],["x"],null,[61,"?",null]]}]}]}""")
        assertEquals(listOf(CageSaved.Hitter("Rocket", listOf(CageSaved.Swing(61.0, null, null)))), n.single().hitters)
    }

    private class Shelf(var t: String? = null) : CageSaved.Shelf { override fun get() = t; override fun put(text: String?) { t = text } }
    private class Store : CageLink.Store { val m = mutableMapOf<String, String>(); override fun get(k: String) = m[k]; override fun set(k: String, v: String?) { if (v == null) m.remove(k) else m[k] = v } }

    @Test fun keeps_a_copy_and_erases_it_when_refused() {
        var answer: Pair<Int, String>? = 200 to JSONObject(mapOf("fields" to mapOf("on" to mapOf("booleanValue" to true), "j" to mapOf("stringValue" to text)))).toString()
        val asked = mutableListOf<String>()
        val link = CageLink(Store(), { _, url, _, _, _ ->
            if (":signUp" in url) 200 to """{"idToken":"t","localId":"watch1","refreshToken":"k","expiresIn":"3600"}""" else { asked += url.substringAfter("/documents/"); answer ?: throw java.io.IOException("no signal") }
        }) { "abcd2345" }
        val shelf = Shelf()
        CageSaved.look(link, shelf, 1).let { assertEquals(2, it.nights.size); assertEquals(false, it.offline) }
        assertEquals(listOf("past/watch1"), asked); assertEquals(text, shelf.t)
        // no signal, or the storage having a bad moment: the kept copy
        for (a in listOf(null, 503 to "")) { answer = a; CageSaved.look(link, shelf, 2).let { assertEquals(2, it.nights.size); assertTrue(it.offline) } }
        // switched off or removed on the phone: gone from the watch too
        for (a in listOf(403 to "{}", 404 to "{}", 200 to """{"fields":{"on":{"booleanValue":false},"j":{"stringValue":""}}}""")) {
            shelf.t = text; answer = a; assertEquals(CageSaved.Look(emptyList(), false), CageSaved.look(link, shelf, 3)); assertNull(shelf.t)
        }
    }

    @Test fun words_and_bars() {
        val d = LocalDate.of(2026, 12, 27)
        assertEquals(listOf("Today", "Yesterday", "Sat, Dec 19"), listOf(0L, 1L, 8L).map { CageSaved.day(d.minusDays(it), d) })
        val s = (1..50).map { CageSaved.Swing(it.toDouble(), null, null) }
        assertEquals(25, CageSaved.bars(s, 30).size); assertEquals(50.0, CageSaved.bars(s, 30).last()); assertEquals(s.map { it.mph }, CageSaved.bars(s, 50))
        assertTrue(CageSaved.bars(emptyList(), 30).isEmpty())
        val p = CageSaved.pretend(d); assertEquals(3, p.size); assertTrue(p.all { n -> n.hitters.all { it.who in DemoFeed.NAMES } && n.best.top == n.swings.maxOf { it.mph } }); assertEquals(p, CageSaved.pretend(d))
    }
}
