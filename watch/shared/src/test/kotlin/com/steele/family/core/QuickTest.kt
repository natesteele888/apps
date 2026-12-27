package com.steele.family.core

import org.json.JSONObject
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNotEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue

/** LYBS Quick Look on the watch: the numbers, and how a watch is let in. Made-up numbers only. */
class QuickTest {
    @Test fun `the sample reads as the phone's sample does`() {
        val n = QuickCore.parse(QuickCore.SAMPLE)!!
        assertEquals(listOf(96, 3, 14, 71, 25), listOf(n.total, n.today, n.week, n.returning, n.newKids))
        assertEquals(listOf("T-Ball" to 19, "Baseball" to 52, "Softball" to 25), n.programs.map { it.name to it.total })
        assertEquals(n.total, n.programs.sumOf { p -> p.divisions.sumOf { it.n } })
        assertEquals(listOf("Baseball" to 20, "Softball" to 7, "" to 4), n.clinic!!.programs.map { it.name to it.total })
        assertEquals(35, n.clinic!!.pct)
        assertEquals(57, n.sponsors!!.pct); assertEquals(0.325f, n.sponsors!!.paidPart); assertEquals(0.565f, n.sponsors!!.committedPart)
    }
    @Test fun `parts that weren't read stay out, and anything else is no numbers`() {
        val n = QuickCore.parse("""{"v":1,"updatedAt":"2027-01-20T15:00:00.000Z","year":null,"total":0,"returning":null,"newKids":null,"programs":[],"clinic":null,"sponsors":null}""")!!
        assertNull(n.clinic); assertNull(n.sponsors); assertNull(n.returning); assertNull(n.year); assertEquals(1800457200000L, n.at)
        assertNull(QuickCore.parse(null)); assertNull(QuickCore.parse("hello")); assertNull(QuickCore.parse("{}"))
    }
    @Test fun `past the goal the ring is full, not over`() {
        val s = QuickCore.Sponsors(1, 25000, 1, 20000, 0, 5000, 0, 20000, emptyList())
        assertEquals(125, s.pct); assertEquals(1f, s.committedPart); assertEquals(0.8f, s.paidPart)
        assertEquals(0f, QuickCore.Sponsors(0, 0, 0, 0, 0, 0, 0, 0, emptyList()).committedPart)
    }
    @Test fun words() {
        assertEquals("$11,300", QuickCore.money(11300)); assertEquals("Minors (10U)", QuickCore.short("Softball", "Minors Softball (10U)"))
        val t = 1_800_000_000_000L; val m = 60_000L
        assertEquals(listOf("Just now", "12 min ago", "3 hr ago", "2 days ago", ""), listOf(QuickCore.age(t, t), QuickCore.age(t, t + 12 * m), QuickCore.age(t, t + 200 * m), QuickCore.age(t, t + 50 * 60 * m), QuickCore.age(0, t)))
        assertEquals(listOf(false, true), listOf(QuickCore.behind(t, t + 40 * m), QuickCore.behind(t, t + 46 * m)))
    }

    /** the league's storage, as its rules answer */
    private class League {
        var door = false; var letIn = false; var saved: String? = QuickCore.SAMPLE; var down = false; var gone = false; val left = mutableListOf<String>(); var signUps = 0
        val store = mutableMapOf<String, String>()
        var made = 0
        val http = CageLink.Http { method, url, body, _, token ->
            if (down) throw java.io.IOException("no signal")
            when {
                "accounts:signUp" in url -> { signUps++; 200 to """{"idToken":"t$signUps","localId":"watch$signUps","refreshToken":"r","expiresIn":"3600"}""" }
                "securetoken" in url -> if (gone) { gone = false; 400 to """{"error":{"message":"USER_NOT_FOUND"}}""" } else 200 to """{"id_token":"t","user_id":"watch1","refresh_token":"r","expires_in":"3600"}"""
                token == null -> 401 to ""
                url.endsWith(":commit") -> if (!door) 403 to "" else { left += JSONObject(body!!).getJSONArray("writes").getJSONObject(0).getJSONObject("update").getString("name").substringAfterLast('/'); 200 to "{}" }
                method == "GET" && url.endsWith("lybs_crossbar_live/watch") -> if (!letIn) 403 to "" else saved?.let { 200 to JSONObject().put("fields", JSONObject().put("json", JSONObject().put("stringValue", it))).toString() } ?: (404 to "")
                else -> error("asked for $url")
            }
        }
        fun link() = QuickLink(object : CageLink.Store { override fun get(k: String) = store[k]; override fun set(k: String, v: String?) { if (v == null) store.remove(k) else store[k] = v } }, http) { "code${"abcd2345".substring(4)}".take(7) + (2 + made++ % 6) }
    }

    @Test fun `letters first, then the numbers once the phone lets it in`() {
        val g = League(); val l = g.link()
        assertEquals(QuickLink.State.Letters, l.round(0)); val code = l.code!!; assertTrue(g.left.isEmpty())
        g.door = true
        l.round(3_000); assertTrue(g.left.isEmpty(), "not sooner than every 4 seconds")
        l.round(6_000); l.round(12_000); assertEquals(listOf(code), g.left, "left once")
        g.letIn = true
        assertEquals(QuickLink.State.Ready, l.round(15_000)); assertEquals(96, l.numbers!!.total); assertNull(l.code)
        assertEquals(1, g.signUps)
    }
    @Test fun `let in before the first numbers are saved`() {
        val g = League().apply { door = true; letIn = true; saved = null }; val l = g.link()
        assertEquals(QuickLink.State.Waiting, l.round(0)); g.saved = QuickCore.SAMPLE; assertEquals(QuickLink.State.Ready, l.round(60_000))
    }
    @Test fun `no signal keeps the last numbers, also after a restart`() {
        val g = League().apply { letIn = true }; g.link().round(0); g.down = true
        val l = g.link(); assertFailsWith<java.io.IOException> { l.round(60_000) }
        assertEquals(QuickLink.State.Ready, l.state); assertEquals(96, l.numbers!!.total)
    }
    @Test fun `taken off on the phone, the numbers go and new letters show`() {
        val g = League().apply { letIn = true }; val l = g.link(); l.round(0); g.letIn = false
        assertEquals(QuickLink.State.Letters, l.round(60_000)); assertNull(l.numbers); assertTrue(g.store.values.none { "Baseball" in it }); assertEquals(8, l.code!!.length)
    }
    @Test fun `letters change after ten minutes`() {
        val g = League(); val l = g.link(); l.round(0); val a = l.code; l.round(QuickLink.CODE_LIFE - 1); assertEquals(a, l.code); l.round(QuickLink.CODE_LIFE); assertNotEquals(a, l.code)
    }
    @Test fun `a sign-in that's gone starts over as a new watch`() {
        val g = League().apply { letIn = true }; g.link().round(0); g.gone = true; g.letIn = false
        val l = g.link(); l.round(60_000); assertEquals(QuickLink.State.Letters, l.state); l.round(66_000); assertEquals(2, g.signUps); assertEquals("watch2", g.store["uid"])
    }
    @Test fun `the letters go up exactly as the rules want them`() {
        val w = JSONObject(QuickLink.leave("abcd2345", "me")).getJSONArray("writes").getJSONObject(0)
        assertEquals(setOf("u"), w.getJSONObject("update").getJSONObject("fields").keySet()); assertEquals("at", w.getJSONArray("updateTransforms").getJSONObject(0).getString("fieldPath"))
        assertEquals(false, w.getJSONObject("currentDocument").getBoolean("exists"))
    }
}
