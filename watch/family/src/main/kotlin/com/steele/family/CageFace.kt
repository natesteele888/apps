package com.steele.family

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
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
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.wear.compose.material.Text
import com.steele.family.core.CageCore
import com.steele.family.core.CageCore.Radar
import com.steele.family.core.CageCore.View
import com.steele.family.core.WatchLog
import kotlin.math.cos
import kotlin.math.min
import kotlin.math.sin

/** Cage Night's own colors, the same as on the phone */
internal object CageColors {
    val Navy = Color(0xFF0A1628)
    val Blue = Color(0xFF2563EB)
    val Good = Color(0xFF34D399)
    val Gold = Color(0xFFF5A623)
    val Red = Color(0xFFEF4444)
    val Pale = Color(0xFFC3D3EA)

    /** a speed as a color: blue at 40 mph and under, then green, gold, and red from 80 */
    fun heat(mph: Double): Color {
        val stops = listOf(40.0 to Color(0xFF3B82F6), 54.0 to Color(0xFF22D3EE), 62.0 to Good, 70.0 to Gold, 80.0 to Red)
        if (mph <= stops.first().first) return stops.first().second
        for ((a, b) in stops.zipWithNext()) if (mph <= b.first) return lerp(a.second, b.second, ((mph - a.first) / (b.first - a.first)).toFloat())
        return stops.last().second
    }
}

private const val RING_FROM = 135f
private const val RING_SWEEP = 270f

/**
 * The newest hit, to be read in a glance at arm's length: the speed fills the middle in its own color, a ring round
 * the edge fills with it, and the ball flies off at its launch angle behind the numbers. A hitter's best turns the
 * whole face gold. [grow] runs 0 to 1 as a hit lands. Sized from [side], so it fits a small round watch and a big one.
 */
@Composable
internal fun CageFace(n: CageCore.Night, light: Radar, lightText: String, side: Dp, grow: Float, modifier: Modifier) {
    val k = side.value / 195f // the Huawei Watch 2's face is 195 dp across
    val h = n.newest
    if (h == null) { Waiting(n, light, lightText, k, modifier); return }
    val heat = CageColors.heat(h.mph)
    val ink = if (h.best) CageColors.Navy else Color.White
    Box(modifier.background(if (h.best) Brush.verticalGradient(listOf(Color(0xFFFFD166), CageColors.Gold, Color(0xFFF97316)))
        else Brush.verticalGradient(listOf(CageColors.Navy, lerp(CageColors.Navy, heat, 0.62f)))), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) {
            flight(h.up, k, grow, if (h.best) Color.White else heat)
            ring(CageCore.heat(h.mph) * grow, k, if (h.best) CageColors.Navy else heat, if (h.best) CageColors.Navy.copy(alpha = 0.18f) else Color.White.copy(alpha = 0.14f))
        }
        Column(Modifier.padding(horizontal = (20 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Light(light, lightText, k, onGold = h.best)
            Line(h.who, 19 * k, ink, FontWeight.Bold, Modifier.padding(top = (3 * k).dp))
            Row(Modifier.offset(y = (-2 * k).dp), verticalAlignment = Alignment.Bottom) {
                Line(CageCore.mph(h.mph), 62 * k, if (h.bestMph || h.best) ink else heat, FontWeight.Bold)
                Line(" mph", 13 * k, ink.copy(alpha = 0.8f), FontWeight.Bold, Modifier.padding(bottom = (12 * k).dp))
            }
            Row(Modifier.offset(y = (-6 * k).dp), horizontalArrangement = Arrangement.spacedBy((14 * k).dp)) {
                Number(CageCore.angle(h.up), CageCore.kind(h.up).ifBlank { "Angle" }, ink, k)
                Number(CageCore.feet(h.ft), "Distance", ink, k)
            }
            val up = if (n.view == View.Coach && n.up != h.who) n.up.orEmpty() else ""
            // one line either way, so the numbers don't jump
            when {
                h.best -> Text("★ " + CageCore.bestText(h), style = type(12 * k, CageColors.Gold, FontWeight.Bold), maxLines = 1,
                    modifier = Modifier.offset(y = (-5 * k).dp).clip(RoundedCornerShape(50)).background(CageColors.Navy).padding(horizontal = (9 * k).dp, vertical = (2 * k).dp))
                else -> Line(if (up.isBlank()) " " else "Up: $up", 14 * k, Color.White, FontWeight.Bold, Modifier.offset(y = (-3 * k).dp).padding(vertical = (2 * k).dp))
            }
        }
    }
}

/** before the first hit: who's up, on a face that goes green when the R10 is ready */
@Composable
private fun Waiting(n: CageCore.Night, light: Radar, lightText: String, k: Float, modifier: Modifier) {
    val glow = lightColor(light)
    Box(modifier.background(Brush.verticalGradient(listOf(CageColors.Navy, lerp(CageColors.Navy, glow, if (light == Radar.READY) 0.75f else 0.3f)))), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) { ring(1f, k, glow, glow) }
        Column(Modifier.padding(horizontal = (20 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Light(light, lightText, k, onGold = false)
            Line(n.up ?: "Cage Night", 32 * k, Color.White, FontWeight.Bold, Modifier.padding(top = (8 * k).dp))
            Line(if (n.up == null) "Hits show here" else "is up", 15 * k, CageColors.Pale, FontWeight.Bold)
        }
    }
}

/** the letters to type on the phone, once */
@Composable
internal fun CagePairing(code: String?, offline: Boolean, more: @Composable () -> Unit) {
    Column(Modifier.fillMaxSize().background(Brush.verticalGradient(listOf(CageColors.Navy, CageColors.Blue))).padding(horizontal = 8.dp), verticalArrangement = Arrangement.Center, horizontalAlignment = Alignment.CenterHorizontally) {
        Line("Cage Night", 14f, CageColors.Pale, FontWeight.Bold)
        // every letter has to show, and M and W are half again as wide as the rest
        Line(code?.let { WatchLog.showCode(it) } ?: "…", if (code.orEmpty().count { it in "mw" } > 2) 24f else 31f, CageColors.Gold, FontWeight.Bold)
        if (offline) { Line("No connection", 15f, Color.White, FontWeight.Bold); Line("Keep your phone close", 13f, CageColors.Pale, FontWeight.Medium) }
        else { Line("On your phone: Setup", 13f, Color.White, FontWeight.Medium); Line("Hits on a watch", 15f, Color.White, FontWeight.Bold); Line("Add a watch", 15f, Color.White, FontWeight.Bold) }
        more()
    }
}

/** nothing to show right now, said calmly */
@Composable
internal fun CageQuiet(title: String, line: String, side: Dp, modifier: Modifier, more: @Composable () -> Unit) {
    val k = side.value / 195f
    Box(modifier.background(Brush.verticalGradient(listOf(CageColors.Navy, CageColors.Blue))), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) { ring(1f, k, CageColors.Blue, CageColors.Blue) }
        Column(Modifier.padding(horizontal = (24 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Line("Cage Night", 14 * k, CageColors.Gold, FontWeight.Bold)
            Line(title, 17 * k, Color.White, FontWeight.Bold, Modifier.padding(vertical = (4 * k).dp))
            Text(line, style = type(14 * k, CageColors.Pale, FontWeight.Medium).copy(textAlign = TextAlign.Center), maxLines = 3)
            more()
        }
    }
}

/** an earlier hit tonight, gold all over when it was a best */
@Composable
internal fun CageRow(h: CageCore.Hit) {
    HitBar(h.who, CageCore.angle(h.up) + "  " + CageCore.feet(h.ft), h.mph, h.best)
}

/** a bar in the color of its speed, with the speed big at the end; [gold] and a star for the one to look at first */
@Composable
internal fun HitBar(title: String, line: String, mph: Double, gold: Boolean) {
    val heat = CageColors.heat(mph)
    val ink = if (gold) CageColors.Navy else Color.White
    Row(Modifier.fillMaxWidth(0.84f).padding(top = 6.dp).clip(RoundedCornerShape(16.dp))
        .background(if (gold) Brush.horizontalGradient(listOf(Color(0xFFFFD166), CageColors.Gold)) else Brush.horizontalGradient(listOf(lerp(CageColors.Navy, heat, 0.18f), lerp(CageColors.Navy, heat, 0.6f))))
        .padding(horizontal = 12.dp, vertical = 5.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Line((if (gold) "★ " else "") + title, 14f, ink, FontWeight.Bold)
            Line(line, 12f, ink.copy(alpha = 0.85f), FontWeight.Medium)
        }
        Line(CageCore.mph(mph), 25f, ink, FontWeight.Bold)
    }
}

/** the R10's light as a colored pill: green means swing away */
@Composable
private fun Light(r: Radar, text: String, k: Float, onGold: Boolean) {
    val c = lightColor(r)
    Row(Modifier.clip(RoundedCornerShape(50)).background(if (onGold) CageColors.Navy else if (r == Radar.READY) c else lerp(CageColors.Navy, c, 0.35f)).padding(horizontal = (8 * k).dp, vertical = (1.5f * k).dp),
        verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy((4 * k).dp)) {
        val solid = r == Radar.READY && !onGold
        Box(Modifier.size((8 * k).dp).clip(CircleShape).background(if (solid) CageColors.Navy else c))
        Text(text, style = type(11 * k, if (solid) CageColors.Navy else Color.White, FontWeight.Bold), maxLines = 1)
    }
}
private fun lightColor(r: Radar): Color = when (r) { Radar.READY -> CageColors.Good; Radar.BUSY -> CageColors.Gold; Radar.TROUBLE -> CageColors.Red; Radar.OFF -> Color(0xFF94A3B8) }

@Composable
internal fun Number(v: String, label: String, ink: Color, k: Float) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Line(v, 23 * k, ink, FontWeight.Bold)
        Line(label, 11 * k, ink.copy(alpha = 0.85f), FontWeight.Medium, Modifier.offset(y = (-2 * k).dp))
    }
}

internal fun type(size: Float, color: Color, weight: FontWeight) =
    TextStyle(color = color, fontSize = size.sp, lineHeight = (size * 1.08f).sp, fontWeight = weight, fontFamily = cageType(weight >= FontWeight.Bold))
@Composable
internal fun Line(s: String, size: Float, color: Color, weight: FontWeight, modifier: Modifier = Modifier) =
    Text(s, style = type(size, color, weight), maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = modifier)

internal fun DrawScope.ring(part: Float, k: Float, color: Color, track: Color) {
    val w = 9.dp.toPx() * k; val pad = w / 2 + 2.dp.toPx() * k
    val d = min(size.width, size.height) - pad * 2
    val at = Offset((size.width - d) / 2, (size.height - d) / 2)
    drawArc(track, RING_FROM, RING_SWEEP, false, at, Size(d, d), style = Stroke(w, cap = StrokeCap.Round))
    if (part > 0f) drawArc(color, RING_FROM, RING_SWEEP * part, false, at, Size(d, d), style = Stroke(w, cap = StrokeCap.Round))
}

/** the ball's path across the face at its launch angle, faint enough to read over; nothing when the R10 read no angle */
private fun DrawScope.flight(up: Double?, k: Float, grow: Float, color: Color) {
    if (up == null) return
    val a = Math.toRadians(up.coerceIn(-10.0, 75.0))
    val x0 = size.width * 0.14f; val y0 = size.height * 0.635f; val span = size.width * 0.74f
    // the real shape of a throw, from just under the speed, scaled so it ends inside the face; a grounder just rolls
    val drop = if (up < 5) 0f else (sin(a) / cos(a)).toFloat() * span
    val tall = min(drop / 4f, size.height * 0.5f)
    val p = Path().apply { moveTo(x0, y0) }
    var x = x0; var y = y0
    val steps = 40
    for (i in 1..(steps * grow).toInt()) {
        val t = i / steps.toFloat() * 0.8f // stops on the way down, with the ball still in the air
        x = x0 + span * t / 0.8f * 0.98f; y = y0 - 4 * tall * t * (1 - t)
        p.lineTo(x, y)
    }
    drawPath(p, color.copy(alpha = 0.38f), style = Stroke(3.dp.toPx() * k, cap = StrokeCap.Round, pathEffect = PathEffect.dashPathEffect(floatArrayOf(1.dp.toPx() * k, 7.dp.toPx() * k))))
    drawCircle(Color.White.copy(alpha = 0.55f), 5.dp.toPx() * k, Offset(x, y))
}
