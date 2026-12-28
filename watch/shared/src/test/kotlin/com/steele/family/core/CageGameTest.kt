package com.steele.family.core

import com.steele.family.core.CageGame.Kind
import org.json.JSONArray
import org.json.JSONObject
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue

/** the plays the phone sends, in the shape the phone side wrote down; every hitter is made up */
class CageGameTest {
    /** plain values as Firestore spells them */
    private fun fs(v: Any?): JSONObject = when (v) {
        null -> JSONObject().put("nullValue", JSONObject.NULL)
        is Boolean -> JSONObject().put("booleanValue", v)
        is Int, is Long -> JSONObject().put("integerValue", "$v")
        is Double -> JSONObject().put("doubleValue", v)
        is List<*> -> JSONObject().put("arrayValue", JSONObject().apply { if (v.isNotEmpty()) put("values", JSONArray(v.map { fs(it) })) })
        is Map<*, *> -> JSONObject().put("mapValue", JSONObject().put("fields", fields(v)))
        else -> JSONObject().put("stringValue", "$v")
    }
    private fun fields(m: Map<*, *>) = JSONObject().apply { m.forEach { (k, v) -> put("$k", fs(v)) } }

    private val double = mapOf("n" to 4, "wait" to 6900, "kind" to "hit", "what" to "Double", "text" to "Double off the wall in left center", "on" to listOf(false, true, false),
        "outs" to 1, "runs" to 1, "b" to 0, "s" to 1, "side" to 1, "inn" to 2, "score" to listOf(3, 5), "over" to false)
    private fun hit(n: Int, t: Long = 100_000) = mapOf("n" to n, "t" to t, "who" to "Rocket", "mph" to 64.9, "deg" to 22, "ft" to 171, "dir" to -18.5, "bat" to "USA", "best" to null)
    private val none = Any()
    private fun doc(game: Any? = none, n: Int = 4, t: Long = 100_000, forWho: String = "all") = JSONObject().put("fields", fields(
        mapOf("on" to true, "until" to 9_000_000, "at" to t, "for" to forWho, "sid" to "s1", "state" to "ready", "wall" to null, "base" to null, "up" to "Rocket", "n" to n, "hit" to if (n > 0) hit(n, t) else null)
            + if (game === none) emptyMap() else mapOf("game" to game))).toString()
    private fun game(g: Any?) = CageCore.parse(doc(g))!!.also { assertEquals(4, it.hit!!.n) }.game

    @Test fun reads_the_phones_play() {
        assertEquals(CageGame.Play(4, 6900, Kind.HIT, "Double", "Double off the wall in left center", listOf(false, true, false), 1, 1, 0, 1, 1, 2, listOf(3, 5), false), game(double))
        val f = CageCore.parse(doc(double))!!
        assertEquals("Double", CageCore.forWatch(CageCore.Session().take(f)).game!!.what)
        assertEquals(listOf(Kind.HR, Kind.OUT, Kind.FC, Kind.ERROR, Kind.WALK, Kind.K, Kind.BALL, Kind.STRIKE, Kind.FOUL, Kind.ASK, Kind.NONE, Kind.NONE),
            listOf("hr", "out", "fc", "error", "walk", "k", "ball", "strike", "foul", "ask", "none", "balk").map { game(double + ("kind" to it))!!.kind })
        assertEquals("Balk", CageGame.headline(game(double + mapOf("kind" to "balk", "what" to "Balk"))!!, "Rocket"))
    }

    @Test fun no_game_no_play_screen() {
        assertNull(game(none)); assertNull(game(null)); assertNull(game("odd")); assertNull(game(7)); assertNull(game(emptyMap<String, Any>()))
        // a player's own watch never shows it, whatever is in the document
        assertNull(CageCore.forWatch(CageCore.Session().take(CageCore.parse(doc(double, forWho = "Rocket"))!!)).game)
    }

    @Test fun runners_off_and_no_sides() {
        val g = game(double + mapOf("on" to null, "runs" to null, "outs" to null, "side" to null, "inn" to null, "score" to null))!!
        assertNull(g.on); assertNull(g.runs); assertNull(g.outs); assertNull(g.side); assertNull(g.inn); assertNull(g.score)
        assertEquals("", CageGame.runs(g)); assertEquals("", CageGame.outs(g)); assertNull(CageGame.next(g))
    }

    @Test fun odd_pieces_are_left_out_and_the_hit_survives() {
        val g = game(double + mapOf("on" to listOf(true, "x", false), "outs" to 9, "runs" to -1, "side" to 4, "inn" to 0, "score" to listOf(3), "wait" to 999_999, "text" to 12, "over" to "yes", "n" to null))!!
        assertEquals(CageGame.Play(0, 30_000, Kind.HIT, "Double", "", null, null, null, 0, 1, null, null, null, false), g)
        assertEquals(CageGame.Play(), game(mapOf("n" to 0))); assertNull(game(double + ("on" to listOf(true)))!!.on); assertNull(game(double + ("score" to listOf(1, 2, 3)))!!.score); assertNull(game(double + ("on" to emptyList<Any>()))!!.on)
        for (k in double.keys) for (bad in listOf<Any?>(null, "?", -5, 1.5, true, emptyList<Any>(), listOf(null, null, null), mapOf("a" to 1))) assertNotNull(game(double + (k to bad)), "$k $bad")
        // every piece missing in turn
        for (k in double.keys) assertNotNull(game(double - k))
    }

    /** the watch as it runs: reads, keeps its list, notices what's new, and says what to show */
    private inner class Watch {
        val s = CageCore.Session(); val a = CageCore.Arrivals(); val c = CageGame.Cues(); var cue: CageGame.Cue? = null
        init { look(0, doc(double + mapOf("n" to 0, "kind" to "none", "what" to "", "text" to ""), n = 3, t = 0)) }
        fun look(now: Long, json: String): CageGame.Cue? { val n = CageCore.forWatch(s.take(CageCore.parse(json)!!)); cue = c.take(n.game, n.newest, a.take(n, now).isNotEmpty(), now); return cue }
        fun after(now: Long, json: String): CageGame.Cue? { val was = cue; return look(now, json).takeIf { it !== was } }
    }

    @Test fun the_play_waits_for_the_tv() {
        val w = Watch(); assertNull(w.cue) // the first hitter is up: his name stays on the first screen
        val c = assertNotNull(w.after(101_000, doc(double)))
        assertTrue(c.hit && c.play); assertEquals(107_900, c.at)
        // the same words again, a second later, and with the wait gone at the next beat
        assertNull(w.after(102_000, doc(double))); assertNull(w.after(103_000, doc(double + ("wait" to 0))))
        // the call changes while it waits: same time, newer words
        assertNull(w.after(104_000, doc(double + mapOf("kind" to "error", "what" to "Error"))))
        // and after it: at once
        w.after(110_000, doc(double + mapOf("kind" to "out", "what" to "Out", "outs" to 2)))!!.let { assertFalse(it.hit); assertTrue(it.play); assertEquals(110_000, it.at); assertTrue(it.key > c.key) }
    }

    @Test fun a_hit_always_gets_its_moment() {
        val c = Watch().after(101_000, doc(double + ("wait" to 0)))!!
        assertTrue(c.hit); assertEquals(101_000 + CageGame.HIT_MS, c.at)
    }

    /** the R10 missed the angle, so the phone asks. It sends the number and the wait of the hit before, and the new hit still gets its own screen */
    @Test fun a_hit_that_needs_a_call_shows_first() {
        val ask = double + mapOf("n" to 4, "wait" to 6900, "kind" to "ask", "what" to "Your call", "text" to "Tap Hit or Out on the phone", "runs" to 0)
        val w = Watch(); w.look(101_000, doc(double))
        for (n in 5..6) w.after(n * 20_000L, doc(ask, n = n))!!.let { assertTrue(it.hit && it.play); assertEquals(n * 20_000 + CageGame.HIT_MS, it.at) } // and twice in a row
        // he taps Hit on the phone
        w.after(125_000, doc(double + mapOf("n" to 6, "wait" to 0, "what" to "Single"), n = 6))!!.let { assertFalse(it.hit); assertTrue(it.play); assertEquals(125_000, it.at) }
    }

    @Test fun taps_show_at_once() {
        val w = Watch(); w.look(101_000, doc(double))
        // a tap while it waits: a different play, so now
        w.after(102_000, doc(double + mapOf("n" to 0, "kind" to "ball", "what" to "Ball", "b" to 1)))!!.let { assertFalse(it.hit); assertEquals(102_000, it.at) }
        assertNotNull(w.after(103_000, doc(double + mapOf("n" to 0, "kind" to "strike", "what" to "Strike", "b" to 1, "s" to 2))))
        // a foul the R10 couldn't track: no new hit
        assertNotNull(w.after(104_000, doc(double + mapOf("n" to 0, "kind" to "foul", "what" to "Foul ball", "b" to 1, "s" to 2))))
        // the next hitter: whatever is up stays up
        assertNull(w.after(105_000, doc(double + mapOf("n" to 0, "kind" to "none", "what" to "", "text" to ""))))
        // the game ends, or it's a bucket now
        assertNull(w.look(106_000, doc(null))); assertNull(w.look(107_000, doc()))
        // the next game's first play still counts as new
        assertTrue(w.after(130_000, doc(double + ("n" to 5), n = 5, t = 129_000))!!.key > 107_000)
    }

    @Test fun a_hit_with_no_play_of_its_own() {
        val w = Watch(); w.look(101_000, doc(double)) // then the side is out, and somebody hits one more
        w.after(120_000, doc(double, n = 5, t = 119_000))!!.let { assertTrue(it.hit); assertFalse(it.play) }
        // a bucket: never anything to bring up
        val b = Watch(); assertNull(b.look(1_000, doc(null))); assertNull(b.look(120_000, doc(null, n = 5, t = 119_000)))
    }

    @Test fun catching_up_after_no_signal() {
        val w = Watch(); w.look(101_000, doc(double))
        // two hits and a tap went by; the phone only ever sends where things stand now
        val c = w.after(160_000, doc(double + mapOf("n" to 7, "outs" to 2, "wait" to 0), n = 7, t = 150_000))!!
        assertTrue(c.hit && c.play)
        // back after longer than two minutes: no buzz for an old hit, and the play is there at once
        w.after(500_000, doc(double + mapOf("n" to 9, "outs" to 0, "wait" to 0), n = 9, t = 300_000))!!.let { assertFalse(it.hit); assertTrue(it.play); assertEquals(500_000, it.at) }
        // opened in the middle of a game
        val m = CageGame.Cues().take(game(double), CageCore.parse(doc(double))!!.hit, false, 7)!!; assertEquals(7, m.at); assertTrue(m.play)
    }

    @Test fun the_words() {
        val g = game(double)!!
        assertEquals("Double", CageGame.headline(g, null)); assertEquals("Double off the wall in left center", CageGame.line(g)); assertEquals("1 out", CageGame.outs(g)); assertEquals("1 run in", CageGame.runs(g))
        assertEquals("No outs", CageGame.outs(g.copy(outs = 0))); assertEquals("3 runs in", CageGame.runs(g.copy(runs = 3))); assertEquals("", CageGame.runs(g.copy(runs = 0)))
        val third = g.copy(kind = Kind.OUT, what = "Out", outs = 3, over = true)
        assertEquals("Blue's up next", CageGame.line(third)); assertEquals("Red", CageGame.next(third.copy(side = 0))); assertEquals("3 outs", CageGame.outs(third))
        assertEquals("Lefty", CageGame.headline(CageGame.Play(), "Lefty")); assertEquals("Next hitter", CageGame.headline(CageGame.Play(), null)); assertEquals("Strike", CageGame.headline(CageGame.Play(kind = Kind.STRIKE), null))
        assertEquals("2 balls, 1 strike", CageGame.line(g.copy(kind = Kind.BALL, what = "Ball", balls = 2, strikes = 1))); assertEquals("", CageGame.line(g.copy(what = "Single", text = "Single")))
        assertEquals("Tap hit or out on your phone", CageGame.line(CageGame.Play(kind = Kind.ASK, what = "Your call")))
    }

    @Test fun the_pretend_game() {
        val d = DemoFeed(1_000_000); val plays = (0 until DemoFeed.SWINGS).map { d.read(1_000_000 + it * DemoFeed.CYCLE + DemoFeed.READY_FOR).game!! }
        assertEquals((1..DemoFeed.SWINGS).toList(), plays.map { it.n }); assertEquals(Kind.NONE, d.read(1_000_000).game!!.kind)
        assertTrue(plays.any { it.over } && plays.any { it.kind == Kind.HIT } && plays.any { (it.runs ?: 0) > 0 } && plays.map { it.side }.toSet().size == 2)
        plays.zipWithNext { a, b -> assertEquals(a.score!!.sum() + b.runs!!, b.score!!.sum()); if (a.over) assertTrue(b.side != a.side) }
        assertNull(DemoFeed(1_000_000, CageCore.View.Own("Rocket")).read(1_100_000).game)
        assertNull(DemoFeed(1_000_000, bucket = true).read(1_100_000).game)
    }
}
