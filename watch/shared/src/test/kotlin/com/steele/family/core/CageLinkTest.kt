package com.steele.family.core

import org.json.JSONObject
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue

/** the pairing exchange and the reading, against made-up answers in the shape the phone side wrote down */
class CageLinkTest {
    private class Store : CageLink.Store {
        val m = mutableMapOf<String, String>()
        override fun get(k: String) = m[k]
        override fun set(k: String, v: String?) { if (v == null) m.remove(k) else m[k] = v }
    }
    /** a pretend Cage Night storage */
    private class Cloud : CageLink.Http {
        var door = 403; var live: Pair<Int, String> = 403 to "{}"; var signIn = 200; var good = "t1"; var down = false
        val calls = mutableListOf<String>(); val bodies = mutableListOf<String>()
        override fun call(method: String, url: String, body: String?, type: String?, token: String?): Pair<Int, String> {
            if (down) throw java.io.IOException("no signal")
            val what = when { ":signUp" in url -> "signUp"; "/token?" in url -> "refresh"; url.endsWith(":commit") -> "leave"; else -> url.substringAfter("/documents/") }
            calls += what; body?.let { bodies += it }
            return when (what) {
                "signUp" -> signIn to """{"idToken":"$good","localId":"watch1","refreshToken":"keep1","expiresIn":"3600"}"""
                "refresh" -> { check(type == "application/x-www-form-urlencoded" && "refresh_token=keep1" in body!!); signIn to if (signIn == 200) """{"id_token":"$good","user_id":"watch1","refresh_token":"keep1","expires_in":"3600"}""" else """{"error":{"message":"USER_NOT_FOUND"}}""" }
                "leave" -> (if (token == good) door else 401) to "{}"
                else -> { check(what == "live/watch1"); if (token == good) live else 401 to "{}" }
            }
        }
    }
    private fun doc(who: String = "all", sid: String = "s1") = """{"fields":{"on":{"booleanValue":true},"until":{"timestampValue":"2030-01-01T00:00:00.123Z"},"at":{"timestampValue":"2026-01-01T00:00:00Z"},
        "for":{"stringValue":"$who"},"sid":{"stringValue":"$sid"},"state":{"stringValue":"ready"},"up":{"nullValue":null},"n":{"integerValue":"1"},
        "hit":{"mapValue":{"fields":{"n":{"integerValue":"1"},"t":{"integerValue":"1767225600000"},"who":{"stringValue":"Rocket"},"mph":{"integerValue":"64"},"deg":{"doubleValue":12.5},"ft":{"integerValue":"120"},"bat":{"nullValue":null},"best":{"stringValue":"ft"}}}}}}"""
    private var made = 0
    private fun link(s: Store, c: Cloud) = CageLink(s, c) { "abcd234" + "abcdefgh"[made++] }

    @Test fun pairs_the_way_the_phone_expects() {
        val s = Store(); val c = Cloud(); val l = link(s, c); val t = 1_000_000L
        // before the phone taps Add a watch: refused, and that's fine
        assertFalse(l.pair(t)); assertEquals("abcd234a", l.code); assertFalse(l.paired)
        assertEquals(listOf("signUp", "leave", "live/watch1"), c.calls)
        c.calls.clear(); assertFalse(l.pair(t + 3_000)); assertEquals(listOf("live/watch1"), c.calls)   // the letters go every 5 seconds
        c.calls.clear(); c.door = 200; assertFalse(l.pair(t + 6_000)); assertEquals(listOf("leave", "live/watch1"), c.calls)
        c.calls.clear(); assertFalse(l.pair(t + 12_000)); assertEquals(listOf("live/watch1"), c.calls)  // left once, not again
        // the letters are typed on the phone
        c.live = 200 to doc(); assertTrue(l.pair(t + 15_000)); assertTrue(l.paired); assertNull(l.code)
        val f = assertNotNull(l.read(t + 18_000))
        assertEquals(CageCore.View.Coach, f.view); assertEquals(64.0, f.hit!!.mph); assertTrue(f.hit!!.bestFt); assertTrue(f.open(1_800_000_000_000)); assertNull(f.up)
        // the session ends
        c.live = 403 to "{}"; assertNull(l.read(t + 60_000)); assertTrue(l.paired)
        // the watch restarts: still paired, same sign-in
        c.calls.clear(); c.live = 200 to doc(); assertNotNull(link(s, c).read(t + 90_000)); assertEquals(listOf("refresh", "live/watch1"), c.calls)
    }

    @Test fun letters_nobody_can_mistake() = repeat(200) { assertTrue(Regex("[a-hjkmnp-z2-7]{8}").matches(CageLink.plainCode())) }

    @Test fun leaves_exactly_the_two_fields() {
        val w = JSONObject(CageLink.leave("abcd2345", "watch1")).getJSONArray("writes").getJSONObject(0)
        assertEquals("projects/cagenight-cards/databases/(default)/documents/wcode/abcd2345", w.getJSONObject("update").getString("name"))
        assertEquals(setOf("u"), w.getJSONObject("update").getJSONObject("fields").keySet())
        assertEquals("""{"fieldPath":"at","setToServerValue":"REQUEST_TIME"}""", w.getJSONArray("updateTransforms").getJSONObject(0).let { """{"fieldPath":"${it["fieldPath"]}","setToServerValue":"${it["setToServerValue"]}"}""" })
        assertFalse(w.getJSONObject("currentDocument").getBoolean("exists"))
    }

    @Test fun letters_last_ten_minutes() {
        val s = Store(); val c = Cloud().apply { door = 409 }; val l = link(s, c)
        l.pair(1_000); assertEquals("1", s["left"])
        l.pair(CageLink.CODE_LIFE); assertEquals("abcd234a", l.code)
        l.pair(1_000 + CageLink.CODE_LIFE); assertEquals("abcd234b", l.code)
        assertEquals(2, c.calls.count { it == "leave" })
    }

    @Test fun pairing_again() {
        val s = Store(); val c = Cloud().apply { live = 200 to doc() }; val l = link(s, c)
        assertTrue(l.pair(1_000))
        // the old pairing still answers, so the watch waits for the phone to change it
        l.again(2_000); assertFalse(l.paired); assertFalse(l.pair(3_000)); assertFalse(l.pair(6_000)); assertNotNull(l.code)
        c.live = 200 to doc("Rocket"); assertTrue(l.pair(9_000)); assertEquals(CageCore.View.Own("Rocket"), l.read(9_100)!!.view)
        // added again for the same hitter, with the session still going
        l.again(9_200); assertFalse(l.pair(9_300)); c.live = 200 to doc("Rocket", "s2"); assertTrue(l.pair(9_600))
        // removed on the phone: only refused, until it's added again
        c.live = 403 to "{}"; l.again(10_000); assertFalse(l.pair(11_000)); c.live = 200 to doc("Rocket"); assertTrue(l.pair(14_000))
    }

    @Test fun trouble() {
        val s = Store(); val c = Cloud().apply { live = 200 to doc() }; val l = link(s, c)
        assertTrue(l.pair(1_000))
        c.good = "t2"; c.calls.clear(); assertNotNull(l.read(2_000)); assertEquals(listOf("live/watch1", "refresh", "live/watch1"), c.calls) // a pass that ran out early
        c.live = 503 to ""; assertFailsWith<IllegalStateException> { l.read(3_000) }
        c.down = true; assertFailsWith<java.io.IOException> { l.read(4_000) }; assertTrue(l.paired); c.down = false
        // the sign-in was erased: the watch starts over and shows letters again
        c.signIn = 400; assertNull(l.read(4_000_000)); assertFalse(l.paired); c.signIn = 200; c.live = 403 to "{}"; assertFalse(l.pair(4_003_000)); assertNotNull(l.code)
        // a busy moment doesn't throw the pairing away
        val s2 = Store(); val c2 = Cloud().apply { live = 200 to doc() }; val l2 = link(s2, c2); l2.pair(1); c2.signIn = 500
        assertFailsWith<IllegalStateException> { l2.read(4_000_000) }; assertTrue(l2.paired)
    }
}
