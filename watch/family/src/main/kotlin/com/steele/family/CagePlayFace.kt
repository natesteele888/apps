package com.steele.family

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.steele.family.core.CageGame
import com.steele.family.core.CageGame.Kind

private val SideColors = listOf(Color(0xFF5B9BFF), Color(0xFFFF6B62)) // Blue and Red, light enough to read on a dark face

private fun tint(k: Kind): Color = when (k) {
    Kind.HIT, Kind.WALK -> CageColors.Good
    Kind.HR, Kind.ASK, Kind.ERROR, Kind.FC -> CageColors.Gold
    Kind.OUT, Kind.K -> CageColors.Red
    else -> CageColors.Blue
}

/**
 * After the play, in a game: what happened, big; the bases with whoever is on lit up; the score on either side of them;
 * with what just came in, and a lamp for each out. Anything the phone didn't send isn't drawn. [who] hit it (null after a tap on the phone), [up]
 * is at the plate now. [offline]: the watch can't reach the phone's words, so this may be an old play.
 */
@Composable
internal fun PlayFace(p: CageGame.Play, who: String?, up: String?, offline: Boolean, side: Dp, modifier: Modifier) {
    val k = side.value / 195f
    val color = tint(p.kind); val back = art(if (p.kind == Kind.HR) Art.FIRE else Art.PARK)
    val name = who ?: if (p.kind == Kind.NONE) "Up now".takeIf { p.what.isBlank() && up != null } else up?.takeIf { p.kind == Kind.BALL || p.kind == Kind.STRIKE || p.kind == Kind.FOUL }
    val headline = CageGame.headline(p, up); val line = CageGame.line(p); val runs = CageGame.runs(p); val score = p.score
    Box(modifier.background(CageColors.Night), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) { cover(back); drawRect(CageColors.Night.copy(alpha = 0.5f)); wash(color, 0.55f) }
        Column(Modifier.padding(bottom = (7 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            // the inning when there is one, and whose at bat it was
            if (offline) Row(Modifier.clip(CircleShape).background(CageColors.Red).padding(horizontal = (8 * k).dp, vertical = (1 * k).dp)) { Small("No connection", 10.5f * k, Color.White) }
            else Row(horizontalArrangement = Arrangement.spacedBy((5 * k).dp), verticalAlignment = Alignment.CenterVertically) {
                if (p.inn != null) Big("Inn ${p.inn}", 14 * k, CageColors.Sun)
                if (name != null) Big(name, fit(name, 14f, if (p.inn != null) 58f else 84f) * k, CageColors.Pale, Modifier.widthIn(max = ((if (p.inn != null) 60 else 90) * k).dp))
                if (p.inn == null && name == null) Big(" ", 14 * k, CageColors.Pale)
            }
            Big(headline, fit(headline, 38f, 146f) * k, Color.White, Modifier.widthIn(max = (152 * k).dp).padding(top = (4 * k).dp), glow = color)
            Box(Modifier.padding(top = (3 * k).dp).widthIn(max = (156 * k).dp), contentAlignment = Alignment.Center) {
                val next = CageGame.next(p)
                Small(line.ifBlank { " " }, (if (line.length > 48) 10f else 11.5f) * k, if (next != null) SideColors[CageGame.SIDES.indexOf(next)] else Color.White, lines = 2)
            }
            Box(Modifier.padding(top = (5 * k).dp), contentAlignment = Alignment.Center) {
                val wide = if (score != null) 86 else 96
                if (p.on != null) Bases(p.on!!, p.kind, k, Modifier.size((wide * k).dp, (wide * 0.76f * k).dp))
                if (score != null) for (i in 0..1) Score(CageGame.SIDES[i], score[i], SideColors[i], batting = p.side == i, p.runs?.takeIf { p.side == i } ?: 0, k,
                    Modifier.offset(x = ((if (p.on != null) 66 else 34) * k * (if (i == 0) -1 else 1)).dp))
                if (p.on == null && score == null) Big(CageGame.count(p).ifBlank { " " }, 20 * k, CageColors.Sun)
            }
            if (p.outs != null) Row(Modifier.padding(top = ((if (score != null) 1 else 5) * k).dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy((4 * k).dp)) {
                Lamps(p.outs!!, k)
                Big(CageGame.outs(p), 17 * k, if (p.outs == 3) CageColors.Sun else Color.White, Modifier.padding(start = (3 * k).dp))
            }
            else if (runs.isNotEmpty()) Badge(runs, k, Modifier.padding(top = (6 * k).dp))
        }
    }
}

/** runs that came in on this play */
@Composable
private fun Badge(s: String, k: Float, modifier: Modifier = Modifier) =
    Box(modifier.clip(CircleShape).background(Brush.horizontalGradient(listOf(CageColors.Sun, CageColors.Gold))).padding(horizontal = (7 * k).dp, vertical = (1.5f * k).dp)) { Big(s, 14 * k, CageColors.Navy, flat = true) }

/** a side's runs, big and in its color, with a line under the one that's batting, or what it just scored in gold */
@Composable
private fun Score(name: String, runs: Int, color: Color, batting: Boolean, scored: Int, k: Float, modifier: Modifier) {
    Column(modifier, horizontalAlignment = Alignment.CenterHorizontally) {
        Small(name, 10.5f * k, color)
        Big("$runs", (if (runs > 9) 28f else 36f) * k, Color.White, glow = color)
        if (scored > 0) Box(Modifier.height((17 * k).dp), contentAlignment = Alignment.BottomCenter) { Badge("+$scored", k) }
        else Box(Modifier.padding(top = (2 * k).dp, bottom = (12 * k).dp).size((20 * k).dp, (3 * k).dp).clip(CircleShape).background(if (batting) color else Color.Transparent))
    }
}

/** a light for each out, lit in red */
@Composable
private fun Lamps(outs: Int, k: Float) = Canvas(Modifier.size((44 * k).dp, (13 * k).dp)) {
    val r = 4.8.dp.toPx() * k
    for (i in 0 until 3) {
        val at = Offset(size.width * (i * 2 + 1) / 6, center.y)
        if (i < outs) { drawCircle(CageColors.Red.copy(alpha = 0.35f), r * 1.5f, at); drawCircle(CageColors.Red, r, at); drawCircle(Color.White.copy(alpha = 0.75f), r * 0.32f, at - Offset(r * 0.28f, r * 0.28f)) }
        else { drawCircle(CageColors.Night.copy(alpha = 0.6f), r, at); drawCircle(Color.White.copy(alpha = 0.45f), r, at, style = Stroke(1.2.dp.toPx() * k)) }
    }
}

/** the infield from above, home plate at the bottom: a base lights up with somebody on it. A new play makes them pop once. */
@Composable
private fun Bases(on: List<Boolean>, kind: Kind, k: Float, modifier: Modifier) {
    val pop = remember { Animatable(1f) }
    LaunchedEffect(on, kind) { pop.snapTo(0.4f); pop.animateTo(1f, tween(450)) }
    Canvas(modifier) {
        val b = 17.dp.toPx() * k; val dx = size.width / 2 - b * 0.75f; val dy = size.height / 2 - b * 0.75f
        val home = Offset(center.x, center.y + dy); val first = Offset(center.x + dx, center.y); val second = Offset(center.x, center.y - dy); val third = Offset(center.x - dx, center.y)
        val path = Path().apply { moveTo(home.x, home.y); lineTo(first.x, first.y); lineTo(second.x, second.y); lineTo(third.x, third.y); close() }
        drawPath(path, Color(0xFF2F8F57).copy(alpha = 0.75f))
        drawPath(path, Color(0xFFB9814F), style = Stroke(5.dp.toPx() * k))
        drawPath(path, Color.White.copy(alpha = 0.7f), style = Stroke(1.4.dp.toPx() * k))
        fun plate(at: Offset, lit: Boolean) {
            val s = if (lit) b * (0.7f + 0.3f * pop.value) else b * 0.82f
            rotate(45f, at) {
                fun square(d: Float, c: Color, a: Float = 1f) = drawRoundRect(c.copy(alpha = a), at - Offset(d / 2, d / 2), Size(d, d), CornerRadius(d * 0.16f))
                if (lit) { square(s * 1.7f, CageColors.Gold, 0.22f); square(s * 1.35f, CageColors.Gold, 0.4f); square(s, CageColors.Sun); square(s * 0.62f, Color.White, 0.55f) }
                else { square(s, CageColors.Night, 0.85f); square(s * 0.8f, Color(0xFF7C8CA6), 0.8f); square(s * 0.56f, CageColors.Night, 0.9f) }
            }
        }
        plate(second, on[1]); plate(third, on[2]); plate(first, on[0])
        val h = b * 0.42f // home plate, point down
        drawPath(Path().apply { moveTo(home.x - h, home.y - h); lineTo(home.x + h, home.y - h); lineTo(home.x + h, home.y); lineTo(home.x, home.y + h * 0.9f); lineTo(home.x - h, home.y); close() }, Color.White)
    }
}
