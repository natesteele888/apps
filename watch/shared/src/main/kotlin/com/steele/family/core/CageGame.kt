package com.steele.family.core

import org.json.JSONObject
import kotlin.math.abs

/**
 * The game on Cage Night's watch: what happened on the last play, who's on base after it, the outs, the inning and the
 * score. The phone works all of it out and sends it as one map, `game`, in the same document as the hit:
 *   { n, wait, kind, what, text, on: [first, second, third], outs, runs, b, s, side, inn, score: [Blue, Red], over }
 * Each new one replaces the last one whole; the watch never adds up runs or outs itself. No map means no game (a bucket,
 * a derby, a player's own watch, or a phone too old to send it), and then the watch has no play screen at all.
 */
object CageGame {
    /** what kind of play, for its color. [NONE] is a new hitter with nothing done yet, and any word this watch doesn't know. */
    enum class Kind { NONE, HIT, HR, OUT, FC, ERROR, WALK, K, BALL, STRIKE, FOUL, ASK }

    /**
     * [n] is the number of the hit it belongs to, 0 for a tap on the phone. [wait] is how long the play still runs on the
     * TV. Whatever the phone leaves out is null here and isn't drawn: [on] with runners switched off, and [outs], [side],
     * [inn] and [score] in a game with no sides.
     */
    data class Play(
        val n: Int = 0, val wait: Long = 0, val kind: Kind = Kind.NONE, val what: String = "", val text: String = "", val on: List<Boolean>? = null,
        val outs: Int? = null, val runs: Int? = null, val balls: Int? = null, val strikes: Int? = null, val side: Int? = null, val inn: Int? = null,
        val score: List<Int>? = null, val over: Boolean = false,
    )

    val SIDES = listOf("Blue", "Red")
    /** a new hit always gets this long on its own screen, also when the TV has no play to wait for */
    const val HIT_MS = 3_000L
    private const val LONGEST = 30_000L // no play runs longer than this, whatever a document says

    /** reads the map as Firestore sends it. A piece that makes no sense is left out, and nothing in here can spoil the hit next to it. */
    fun parse(game: JSONObject?): Play? = try {
        val f = game?.optJSONObject("mapValue")?.optJSONObject("fields")
        if (f == null || f.length() == 0) null else Play(
            n = f.whole("n", 0..1_000_000) ?: 0, wait = (f.number("wait") ?: 0.0).toLong().coerceIn(0, LONGEST),
            kind = kind(f.words("kind", 20)), what = f.words("what", 24), text = f.words("text", 90),
            on = f.list("on")?.map { it?.opt("booleanValue") as? Boolean }?.takeIf { it.size == 3 && null !in it }?.map { it == true },
            outs = f.whole("outs", 0..3), runs = f.whole("runs", 0..99), balls = f.whole("b", 0..4), strikes = f.whole("s", 0..3),
            side = f.whole("side", 0..1), inn = f.whole("inn", 1..99),
            score = f.list("score")?.map { v -> v?.let { num(it) }?.toInt()?.takeIf { it in 0..999 } }?.takeIf { it.size == 2 && null !in it }?.map { it!! },
            over = f.optJSONObject("over")?.opt("booleanValue") == true,
        )
    } catch (e: Exception) { null }

    private fun kind(s: String): Kind = Kind.entries.firstOrNull { it.name.equals(s, ignoreCase = true) } ?: Kind.NONE
    private fun num(v: JSONObject): Double? = listOf("integerValue", "doubleValue").firstOrNull { v.has(it) }?.let { v.optDouble(it) }?.takeIf { it.isFinite() }
    private fun JSONObject.number(k: String): Double? = optJSONObject(k)?.let { num(it) }
    private fun JSONObject.whole(k: String, ok: IntRange): Int? = number(k)?.toInt()?.takeIf { it in ok }
    private fun JSONObject.words(k: String, most: Int): String = (optJSONObject(k)?.opt("stringValue") as? String).orEmpty().trim().take(most)
    private fun JSONObject.list(k: String): List<JSONObject?>? = optJSONObject(k)?.optJSONObject("arrayValue")?.optJSONArray("values")?.let { a -> List(a.length()) { a.optJSONObject(it) } }

    /**
     * When the play screen comes up by itself. [key] is new each time there's something to do: the hit screen first (when
     * [hit]), and the play screen at [at] (when [play]).
     */
    data class Cue(val key: Long, val at: Long, val hit: Boolean, val play: Boolean)

    /** Follows the phone's plays and says when to bring one up. The wait runs from when the watch first saw the hit, never by the phone's clock. */
    class Cues {
        private var cue: Cue? = null
        private var last: Play? = null
        private var key = 0L

        /** [newest] is the latest hit, and [fresh] that it's new, the one that buzzes */
        fun take(game: Play?, newest: CageCore.Hit?, fresh: Boolean, now: Long): Cue? {
            val was = last
            last = game
            if (game == null) { cue = null; return null }
            val same = was?.copy(wait = 0) == game.copy(wait = 0)
            val c = cue
            when {
                // a new hit: its own screen at once, and the play once it's over on the TV
                fresh && newest != null && game.n == newest.n -> next(now + maxOf(game.wait, HIT_MS), now, hit = true, play = true)
                // a new hit the phone needs a call on, or has no play for yet: its own screen first too. The wait isn't this hit's
                fresh && (game.kind == Kind.ASK || !same) -> next(now + HIT_MS, now, hit = true, play = game.kind != Kind.NONE)
                // a new hit with no play of its own (the side was already out)
                fresh -> next(now, now, hit = true, play = false)
                same -> {}
                // still waiting for this hit's play, and the call on it changed: the newer one shows when the time is up
                c != null && c.play && now < c.at && was?.n == game.n && game.n != 0 -> {}
                // a tap on the phone, a changed call, or a hit from before this watch was looking
                game.kind != Kind.NONE || (c != null && now < c.at) -> next(now, now, hit = false, play = true)
                // the next hitter is up: whatever screen is showing stays, with the bases and the score as they are
                else -> {}
            }
            return cue
        }
        private fun next(at: Long, now: Long, hit: Boolean, play: Boolean) { key = maxOf(key + 1, now); cue = Cue(key, at, hit, play) }
    }

    // ---- the words on the screen ----

    /** the big word */
    fun headline(p: Play, up: String?): String = p.what.ifBlank { if (p.kind == Kind.NONE) up ?: "Next hitter" else p.kind.name.lowercase().replaceFirstChar { it.uppercase() } }

    /** the line under it: what the TV says, or the count */
    fun line(p: Play): String = when {
        p.over -> next(p)?.let { "$it's up next" } ?: p.text.ifBlank { "The side is out" }
        p.kind == Kind.ASK -> p.text.ifBlank { "Tap hit or out on your phone" }
        p.kind in COUNTED -> count(p).ifBlank { p.text }
        // the TV often opens with the big word again
        else -> p.text.takeUnless { it.equals(p.what, ignoreCase = true) }.orEmpty()
    }
    private val COUNTED = setOf(Kind.NONE, Kind.BALL, Kind.STRIKE, Kind.FOUL)
    /** the side that bats after the third out */
    fun next(p: Play): String? = if (p.over && p.side != null) SIDES[1 - p.side] else null
    fun count(p: Play): String = if (p.balls == null || p.strikes == null) "" else plural(p.balls, "ball") + ", " + plural(p.strikes, "strike")
    fun outs(p: Play): String = p.outs?.let { if (it == 0) "No outs" else plural(it, "out") }.orEmpty()
    fun runs(p: Play): String = p.runs?.takeIf { it > 0 }?.let { if (it == 1) "1 run in" else "$it runs in" }.orEmpty()
    private fun plural(n: Int, s: String) = if (n == 1) "1 $s" else "$n ${s}s"

    /** a made-up game to go with the pretend hits: two sides, three outs each, runners moving up with the hitter */
    fun pretend(hits: List<CageCore.Hit>): List<Play> {
        var on = listOf(false, false, false); var outs = 0; var side = 0; val score = mutableListOf(0, 0); var turns = 0
        return listOf(Play(on = on, outs = 0, runs = 0, balls = 0, strikes = 1, side = 0, inn = 1, score = listOf(0, 0))) + hits.map { h ->
            if (outs == 3) { outs = 0; on = List(3) { false }; side = 1 - side; turns++ }
            val ft = h.ft ?: 0; val dir = h.dir
            val where = dir?.let { CageCore.where(it).lowercase() }?.replace("middle", "center")
            val foul = dir != null && abs(dir) > 45
            val (kind, what, text, bases) = when {
                foul -> Said(Kind.FOUL, "Foul ball", "", 0)
                dir == null || h.up == null -> Said(Kind.OUT, "Out", "Grounded out to short", 0)
                ft > 195 -> Said(Kind.HR, "Home run", "Over the fence by ${ft - 195} ft!", 4)
                ft > 160 -> Said(Kind.HIT, "Double", "Into the gap in $where", 2)
                ft in 95..135 -> Said(Kind.HIT, "Single", "Dropped in to $where", 1)
                ft > 60 -> Said(Kind.OUT, "Out", "Caught in $where", 0)
                h.mph > 64 -> Said(Kind.HIT, "Single", "Through the infield", 1)
                else -> Said(Kind.OUT, "Out", "Grounded out to second", 0)
            }
            var runs = 0
            if (bases > 0) { val c = MutableList(3) { false }; on.forEachIndexed { i, r -> if (r) { if (i + bases > 2) runs++ else c[i + bases] = true } }; if (bases == 4) runs++ else c[bases - 1] = true; on = c } else if (!foul) outs++
            score[side] += runs
            Play(h.n, DemoFeed.PLAY, kind, what, text, if (outs == 3) List(3) { false } else on, outs, runs, 0, if (foul) 2 else 1, side, turns / 2 + 1, score.toList(), over = outs == 3)
        }
    }
    private data class Said(val kind: Kind, val what: String, val text: String, val bases: Int)
}
