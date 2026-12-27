package com.steele.family

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.steele.family.core.QuickCore
import com.steele.family.core.QuickCore.Program
import com.steele.family.core.WatchLog
import kotlin.math.min

/** the LYBS Dashboard's colors, bright enough for a small dark face */
internal object QuickColors {
    val Night = Color(0xFF060D1C)
    val Navy = Color(0xFF16294F)
    val Royal = Color(0xFF2E52E8)
    val Sky = Color(0xFF7C9BFF)
    val Gold = Color(0xFFF2B544)
    val Green = Color(0xFF5BD49A)
    val Soft = Color(0xFFC3CEE6)

    /** one color for each program, the same on the ring, in the counts and on the bars */
    fun program(name: String): Color = when (name) { "T-Ball" -> Gold; "Baseball" -> Sky; "Softball" -> Green; else -> Color.White }
}

/** the three faces, in the order they swipe */
internal enum class QuickPage { SignUps, Clinics, Sponsors }

/** one colored [part] of the ring; they follow each other from the lower left */
private data class Arc(val part: Float, val color: Color)
private data class Stat(val value: String, val label: String, val color: Color)

/**
 * One number to read at a glance: it fills the middle, the ring round the edge says what it's made of, and three small
 * counts sit under it in the ring's own colors. A tap has the rest. [grow] runs 0 to 1 as the numbers arrive. Sized from
 * [side], so it fits a small round watch and a big one.
 */
@Composable
internal fun QuickFace(page: QuickPage, n: QuickCore.Numbers, fresh: String, behind: Boolean, side: Dp, grow: () -> Float, modifier: Modifier) = when (page) {
    QuickPage.SignUps -> Dial(
        "Sign-ups", "${n.total}", "+${n.today} today", if (n.today > 0) QuickColors.Green else QuickColors.Soft, "+${n.week} this week",
        n.programs.map { Arc(it.total.toFloat() / maxOf(n.total, 1), QuickColors.program(it.name)) },
        n.programs.take(3).map { Stat("${it.total}", it.name, QuickColors.program(it.name)) }, QuickColors.Royal, fresh, behind, side, grow, Art.BATTER, modifier)
    QuickPage.Clinics -> n.clinic.let { c ->
        if (c == null) QuickMessage("Winter clinics", "No clinic passes counted yet.", side, modifier)
        else Dial("Clinic passes", "${c.total}", "${c.pct}% of eligible kids", QuickColors.Gold, null,
            listOf(Arc(c.pct / 100f, QuickColors.Gold)),
            listOf(Stat("${c.pass}", "Bought", Color.White), Stat("${c.addon}", "Added on", Color.White)), Color(0xFF7A5410), fresh, behind, side, grow, Art.SWING, modifier)
    }
    QuickPage.Sponsors -> n.sponsors.let { s ->
        if (s == null) QuickMessage("Sponsor money", "The sponsor sheet hasn't been read yet.", side, modifier)
        else Dial("Sponsor money", QuickCore.money(s.committed), if (s.goal > 0) "${s.pct}% of ${QuickCore.money(s.goal)}" else "Committed", QuickColors.Soft, null,
            listOf(Arc(s.paidPart, QuickColors.Green), Arc(s.committedPart - s.paidPart, QuickColors.Sky)),
            listOf(Stat(QuickCore.money(s.paid), "Paid", QuickColors.Green), Stat(QuickCore.money(s.unpaid), "Not yet", QuickColors.Sky)), Color(0xFF14654A), fresh, behind, side, grow, Art.PARK, modifier)
    }
}

@Composable
private fun Dial(title: String, big: String, line: String, lineColor: Color, second: String?, arcs: List<Arc>, stats: List<Stat>, glow: Color,
    fresh: String, behind: Boolean, side: Dp, grow: () -> Float, picture: Art, modifier: Modifier) {
    val k = side.value / 195f // the Huawei Watch 2's face is 195 dp across
    val back = art(picture)
    Box(modifier.background(QuickColors.Night), contentAlignment = Alignment.Center) {
        // the picture stays a picture round the edge and goes dark behind the numbers
        Canvas(Modifier.fillMaxSize()) { cover(back); drawRect(QuickColors.Night.copy(alpha = 0.3f)); wash(glow, 0.7f) }
        Canvas(Modifier.fillMaxSize()) { arcs(arcs, k, grow()) }
        Column(Modifier.padding(horizontal = (18 * k).dp).padding(bottom = (9 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Small(fresh, 10.5f * k, if (behind) QuickColors.Gold else QuickColors.Soft)
            Big(title, 20 * k, Color.White, Modifier.padding(top = (1 * k).dp, bottom = (3 * k).dp))
            // the same height for a long number and a short one, so the faces line up as they swipe
            Box(Modifier.height((55 * k).dp), contentAlignment = Alignment.Center) { Big(big, fit(big, 68f, 142f) * k, Color.White, glow = lerp(glow, Color.White, 0.25f)) }
            Row(Modifier.padding(top = (3 * k).dp), horizontalArrangement = Arrangement.spacedBy((8 * k).dp), verticalAlignment = Alignment.CenterVertically) {
                Small(line, 12.5f * k, lineColor)
                if (second != null) Small(second, 12.5f * k, Color.White)
            }
            Row(Modifier.padding(top = (5 * k).dp), horizontalArrangement = Arrangement.spacedBy((if (stats.size > 2) 11 * k else 18 * k).dp)) {
                stats.forEach { Column(horizontalAlignment = Alignment.CenterHorizontally) { Big(it.value, 23 * k, it.color); Small(it.label, 10 * k, Color.White) } }
            }
        }
    }
}

/** what a tap on a face opens: every division or level, as a colored bar */
@Composable
internal fun QuickDetails(page: QuickPage, n: QuickCore.Numbers, side: Dp) {
    val k = side.value / 195f
    Column(Modifier.fillMaxWidth().padding(horizontal = (18 * k).dp).padding(top = (24 * k).dp, bottom = (46 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
        when (page) {
            QuickPage.SignUps -> {
                Heading("Sign-ups", "${n.total} players" + (n.year?.let { " for $it" } ?: ""), k)
                if (n.returning != null && n.newKids != null) Split(n.returning ?: 0, "Returning", QuickColors.Sky, n.newKids ?: 0, "New", QuickColors.Green, k)
                Programs(n.programs, k)
            }
            QuickPage.Clinics -> n.clinic?.let { c ->
                Heading("Clinic passes", "${c.withPass} of ${c.eligible} eligible kids", k)
                Split(c.pass, "Bought", QuickColors.Gold, c.addon, "Added on", QuickColors.Sky, k)
                Programs(c.programs, k)
                if (c.both > 0) Small("${c.both} did both, counted once", 11 * k, QuickColors.Soft, Modifier.padding(top = (8 * k).dp))
            }
            QuickPage.Sponsors -> n.sponsors?.let { s ->
                Heading("Sponsors", "${s.count} sponsors" + if (s.inKind > 0) ", ${s.inKind} in kind" else "", k)
                Split(s.paidCount, "Paid", QuickColors.Green, s.unpaidCount, "Not yet", QuickColors.Sky, k)
                if (s.goal > s.committed) Small("${QuickCore.money(s.goal - s.committed)} to go", 13 * k, QuickColors.Gold, Modifier.padding(top = (8 * k).dp))
                val most = s.levels.maxOfOrNull { it.n } ?: 1
                Card(k) { s.levels.forEach { Bar(it.name, it.n, most, QuickColors.Gold, k) } }
            }
        }
    }
}

@Composable
private fun Heading(title: String, line: String, k: Float) {
    Big(title, 26 * k, Color.White)
    Small(line, 12 * k, QuickColors.Soft, Modifier.padding(top = (2 * k).dp))
}

/** two counts and the bar they share */
@Composable
private fun Split(a: Int, aName: String, aColor: Color, b: Int, bName: String, bColor: Color, k: Float) {
    Row(Modifier.fillMaxWidth(0.86f).padding(top = (8 * k).dp), horizontalArrangement = Arrangement.SpaceBetween) {
        Column { Big("$a", 28 * k, aColor); Small(aName, 11 * k, Color.White) }
        Column(horizontalAlignment = Alignment.End) { Big("$b", 28 * k, bColor); Small(bName, 11 * k, Color.White) }
    }
    if (a + b > 0) Row(Modifier.fillMaxWidth(0.86f).padding(top = (4 * k).dp).height((8 * k).dp).clip(CircleShape), horizontalArrangement = Arrangement.spacedBy((2 * k).dp)) {
        if (a > 0) Box(Modifier.weight(a.toFloat()).fillMaxSize().background(aColor))
        if (b > 0) Box(Modifier.weight(b.toFloat()).fillMaxSize().background(bColor))
    }
}

@Composable
private fun Programs(list: List<Program>, k: Float) {
    val most = list.maxOfOrNull { p -> p.divisions.maxOfOrNull { it.n } ?: 0 } ?: 1
    list.forEach { p ->
        val color = QuickColors.program(p.name)
        Card(k) {
            // one division under its own name says it once
            if (p.divisions.size != 1 || p.divisions[0].name != p.name) Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) { Big(p.name.ifBlank { "Pass only" }, 20 * k, color); Big("${p.total}", 20 * k, color) }
            if (p.name.isBlank()) Small("No spring sign-up yet", 11 * k, Color.White, Modifier.padding(top = (2 * k).dp))
            else p.divisions.forEach { Bar(QuickCore.short(p.name, it.name), it.n, most, color, k) }
        }
    }
}

@Composable
private fun Card(k: Float, content: @Composable () -> Unit) =
    Column(Modifier.fillMaxWidth().padding(top = (8 * k).dp).clip(RoundedCornerShape((16 * k).dp)).background(Brush.verticalGradient(listOf(QuickColors.Navy, Color(0xFF0E1B38)))).padding(horizontal = (12 * k).dp, vertical = (9 * k).dp)) { content() }

@Composable
private fun Bar(name: String, n: Int, most: Int, color: Color, k: Float) {
    Column(Modifier.fillMaxWidth().padding(top = (4 * k).dp)) {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.Bottom) {
            Small(name, 12.5f * k, Color.White, Modifier.weight(1f, fill = false)); Big("$n", 19 * k, Color.White, Modifier.padding(start = (6 * k).dp), flat = true)
        }
        Box(Modifier.fillMaxWidth().padding(top = (2 * k).dp).height((7 * k).dp).clip(CircleShape).background(Color.White.copy(alpha = 0.12f))) {
            Box(Modifier.fillMaxWidth((n.toFloat() / maxOf(most, 1)).coerceIn(0.03f, 1f)).fillMaxSize().clip(CircleShape).background(Brush.horizontalGradient(listOf(lerp(color, QuickColors.Night, 0.35f), color))))
        }
    }
}

/** the letters to type on the phone, once */
@Composable
internal fun QuickPairing(code: String?, offline: Boolean, side: Dp, more: @Composable () -> Unit) {
    val k = side.value / 195f; val back = art(Art.BUCKET)
    Box(Modifier.fillMaxSize().background(QuickColors.Night), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) { cover(back); drawRect(QuickColors.Night.copy(alpha = 0.55f)); wash(QuickColors.Royal, 0.4f); arcs(listOf(Arc(1f, QuickColors.Royal)), k, 1f) }
        Column(Modifier.padding(horizontal = (14 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Big("LYBS Quick Look", 19 * k, Color.White, Modifier.padding(bottom = (4 * k).dp))
            Big(code?.let { WatchLog.showCode(it) } ?: "...", (if (code.orEmpty().count { it in "mw" } > 2) 34f else 40f) * k, QuickColors.Gold)
            if (offline) { Small("No connection", 14 * k, Color.White, Modifier.padding(top = (4 * k).dp)); Small("Keep your phone close", 12 * k, QuickColors.Soft) }
            else { Small("Type it on your phone", 11.5f * k, QuickColors.Soft, Modifier.padding(top = (3 * k).dp)); Small("Quick Look, On your watch,", 12 * k, Color.White); Small("Add a watch", 12 * k, Color.White) }
            more()
        }
    }
}

/** nothing to show yet, said calmly */
@Composable
internal fun QuickMessage(title: String, line: String, side: Dp, modifier: Modifier = Modifier.fillMaxSize()) {
    val k = side.value / 195f; val back = art(Art.BUCKET)
    Box(modifier.background(QuickColors.Night), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) { cover(back); drawRect(QuickColors.Night.copy(alpha = 0.55f)); wash(QuickColors.Royal, 0.4f); arcs(listOf(Arc(1f, QuickColors.Royal)), k, 1f) }
        Column(Modifier.widthIn(max = (150 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Big(title, fit(title, 28f, 145f) * k, Color.White)
            Small(line, 13 * k, QuickColors.Soft, Modifier.padding(top = (5 * k).dp), lines = 3)
        }
    }
}

// open wider at the bottom than Cage Night's ring, to leave room for the three counts
private const val FROM = 152f
private const val SWEEP = 236f

/** the ring: each part in its color with a small gap between, over a pale track. A sliver still shows for a small part. */
private fun DrawScope.arcs(arcs: List<Arc>, k: Float, grow: Float) {
    val w = 9.dp.toPx() * k; val pad = w / 2 + 2.dp.toPx() * k
    val d = min(size.width, size.height) - pad * 2
    val at = Offset((size.width - d) / 2, (size.height - d) / 2); val s = Size(d, d)
    drawArc(Color.White.copy(alpha = 0.14f), FROM, SWEEP, false, at, s, style = Stroke(w, cap = StrokeCap.Round))
    val shown = arcs.filter { it.part > 0.001f }
    val gap = 7f // degrees, so the round ends of two parts don't touch
    var from = FROM
    shown.forEachIndexed { i, a ->
        val whole = SWEEP * a.part.coerceAtMost(1f) * grow
        val sweep = (whole - if (i < shown.lastIndex) gap else 0f).coerceAtLeast(0.5f)
        drawArc(a.color.copy(alpha = 0.22f), from, sweep, false, at, s, style = Stroke(w * 1.7f, cap = StrokeCap.Round))
        drawArc(a.color, from, sweep, false, at, s, style = Stroke(w, cap = StrokeCap.Round))
        drawArc(Color.White.copy(alpha = 0.4f), from, sweep, false, at, s, style = Stroke(w * 0.2f, cap = StrokeCap.Round))
        from += whole
    }
}
