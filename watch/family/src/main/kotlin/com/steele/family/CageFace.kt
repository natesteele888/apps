package com.steele.family

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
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
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.layout.layout
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.wear.compose.material.Text
import com.steele.family.core.CageCore
import com.steele.family.core.CageCore.Radar
import com.steele.family.core.CageCore.View
import com.steele.family.core.WatchLog
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt
import kotlin.math.sin

/** Cage Night's own colors, the same as on the phone */
internal object CageColors {
    val Night = Color(0xFF050B18)
    val Navy = Color(0xFF0A1628)
    val Blue = Color(0xFF2563EB)
    val Good = Color(0xFF34D399)
    val Gold = Color(0xFFF5A623)
    val Sun = Color(0xFFFFD166)
    val Red = Color(0xFFEF4444)
    val Pale = Color(0xFF93C5FD)
    val Soft = Color(0xFFD5E2F5)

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
 * the edge fills with it, and the ball flies off through the cage at its launch angle. A hitter's best brings out the
 * fireworks. [grow] runs 0 to 1 as a hit lands. Sized from [side], so it fits a small round watch and a big one.
 */
@Composable
internal fun CageFace(n: CageCore.Night, light: Radar, lightText: String, side: Dp, grow: () -> Float, modifier: Modifier) {
    val k = side.value / 195f // the Huawei Watch 2's face is 195 dp across
    val h = n.newest
    if (h == null) { Waiting(n, light, lightText, k, modifier); return }
    val heat = if (h.best) CageColors.Gold else CageColors.heat(h.mph)
    val back = art(if (h.best) Art.FIRE else Art.NET); val ball = art(Art.BALL)
    Box(modifier.background(CageColors.Night), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) { cover(back); wash(heat, if (h.best) 0.5f else 0.62f) }
        Canvas(Modifier.fillMaxSize()) {
            ring(CageCore.heat(h.mph) * grow(), k, heat, Color.White.copy(alpha = 0.13f))
            flight(h.up, k, grow(), heat, ball)
        }
        Column(Modifier.padding(horizontal = (16 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Light(light, lightText, k)
            Big(h.who, fit(h.who, 23f, 128f) * k, Color.White, Modifier.widthIn(max = (138 * k).dp).padding(top = (5 * k).dp, bottom = (4 * k).dp))
            Speed(h.mph, "mph", heat, k)
            Row(Modifier.padding(top = (5 * k).dp), horizontalArrangement = Arrangement.spacedBy((16 * k).dp)) {
                Number(CageCore.angle(h.up), CageCore.kind(h.up).ifBlank { "Angle" }, k)
                Number(CageCore.feet(h.ft), "Distance", k)
            }
            val up = if (n.view == View.Coach && n.up != h.who) n.up.orEmpty() else ""
            // one line either way, so the numbers don't jump
            Box(Modifier.padding(top = (2 * k).dp), contentAlignment = Alignment.Center) {
                Big(if (h.best || up.isBlank()) " " else "Up: $up", fit("Up: $up", 16f, 96f) * k, CageColors.Sun, Modifier.widthIn(max = (98 * k).dp).padding(vertical = (1.5f * k).dp))
                if (h.best) Row(Modifier.clip(CircleShape).background(Brush.horizontalGradient(listOf(CageColors.Sun, CageColors.Gold))).padding(horizontal = (9 * k).dp, vertical = (1.5f * k).dp),
                    verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy((4 * k).dp)) {
                    Star(9 * k, CageColors.Navy); Big(CageCore.bestText(h), 15 * k, CageColors.Navy, flat = true)
                }
            }
        }
    }
}

/** the big number, with its glow; smaller when it runs to three digits, so it never meets the ring */
@Composable
internal fun Speed(mph: Double, unit: String, heat: Color, k: Float) {
    val s = CageCore.mph(mph)
    val size = (if (s.length > 4) 63f else 72f) * k
    Row {
        Big(s, size, lerp(heat, Color.White, 0.22f), glow = heat)
        Big(" $unit", 15 * k, Color.White, Modifier.padding(top = (5 * k).dp))
    }
}

/** before the first hit: who's up, under the lights, with a ring that goes green when the R10 is ready */
@Composable
private fun Waiting(n: CageCore.Night, light: Radar, lightText: String, k: Float, modifier: Modifier) {
    val glow = lightColor(light); val back = art(Art.BATTER)
    val name = n.up ?: "Cage Night"
    Box(modifier.background(CageColors.Night), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) { cover(back); fade(0.3f, 0.72f); ring(1f, k, glow, glow) }
        Column(Modifier.fillMaxSize().padding(horizontal = (16 * k).dp, vertical = (22 * k).dp), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Bottom) {
            Big(name, fit(name, 44f, 132f) * k, Color.White)
            Small(if (n.up == null) "Hits show here" else "is up", 14 * k, CageColors.Sun, Modifier.padding(top = (2 * k).dp))
            Box(Modifier.padding(top = (6 * k).dp)) { Light(light, lightText, k) }
        }
    }
}

/** the letters to type on the phone, once */
@Composable
internal fun CagePairing(code: String?, offline: Boolean, side: Dp, more: @Composable () -> Unit) {
    val k = side.value / 195f; val back = art(Art.SWING)
    Box(Modifier.fillMaxSize().background(CageColors.Night), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) { cover(back); drawRect(CageColors.Night.copy(alpha = 0.38f)); fade(0.02f, 0.4f, 0.8f); ring(1f, k, CageColors.Blue, CageColors.Blue) }
        Column(Modifier.padding(horizontal = (14 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Big("Cage Night", 18 * k, Color.White, Modifier.padding(bottom = (4 * k).dp))
            // every letter has to show, and M and W are half again as wide as the rest
            Big(code?.let { WatchLog.showCode(it) } ?: "...", (if (code.orEmpty().count { it in "mw" } > 2) 34f else 40f) * k, CageColors.Sun)
            if (offline) { Small("No connection", 14 * k, Color.White, Modifier.padding(top = (4 * k).dp)); Small("Keep your phone close", 12 * k, CageColors.Soft) }
            else { Small("Type it on your phone", 11.5f * k, CageColors.Soft, Modifier.padding(top = (3 * k).dp)); Small("Setup, Hits on a watch,", 12.5f * k, Color.White); Small("Add a watch", 12.5f * k, Color.White) }
            more()
        }
    }
}

/** nothing to show right now, said calmly over one of the phone's pictures */
@Composable
internal fun CageQuiet(title: String, line: String, side: Dp, modifier: Modifier, picture: Art = Art.SWING, more: @Composable () -> Unit) {
    val k = side.value / 195f; val back = art(picture)
    Box(modifier.background(CageColors.Night)) {
        Canvas(Modifier.fillMaxSize()) { cover(back, lift = if (picture == Art.SWING) 0.17f else 0.1f); fade(0.28f, 0.6f, 0.96f); ring(1f, k, CageColors.Blue, CageColors.Blue) }
        Column(Modifier.fillMaxSize().padding(horizontal = (22 * k).dp).padding(bottom = (17 * k).dp), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Bottom) {
            Big(title, fit(title, 27f, 150f) * k, Color.White)
            Small(line, 12.5f * k, CageColors.Soft, Modifier.padding(top = (4 * k).dp, bottom = (4 * k).dp), lines = 2)
            more()
        }
    }
}

/** the phone's own kind of button: blue for the one to press, see-through for the rest */
@Composable
internal fun CageButton(label: String, main: Boolean = false, onClick: () -> Unit) {
    Box(Modifier.padding(top = 7.dp).clip(CircleShape)
        .background(if (main) Brush.verticalGradient(listOf(Color(0xFF3B7BFF), CageColors.Blue)) else Brush.verticalGradient(listOf(Color(0xFF1B2F52), Color(0xFF13233F))))
        .border(1.dp, if (main) Color(0xFF8DB4FF) else CageColors.Pale.copy(alpha = 0.35f), CircleShape)
        .clickable(onClick = onClick).padding(horizontal = 17.dp, vertical = 9.dp), contentAlignment = Alignment.Center) { Big(label, 18f, Color.White, flat = true) }
}

/** an earlier hit tonight, with a star when it was a best */
@Composable
internal fun CageRow(h: CageCore.Hit) =
    HitBar(h.who, details(h.up, h.ft, h.dir), h.mph, h.best)

/** what's known besides the speed, in one small line: where it went, or else its angle */
internal fun details(up: Double?, ft: Int?, dir: Double?): String =
    listOfNotNull(ft?.let { CageCore.feet(it) }, dir?.let { CageCore.where(it) } ?: up?.let { CageCore.angle(it) }).joinToString("  ").ifBlank { "Speed only" }

/** what a card is made of: its speed's color coming in from the top right, with a lit edge */
internal fun Modifier.lit(heat: Color, corner: Dp): Modifier = RoundedCornerShape(corner).let { shape ->
    clip(shape).background(Brush.linearGradient(listOf(lerp(CageColors.Navy, heat, 0.85f), lerp(CageColors.Navy, heat, 0.16f)), Offset(Float.POSITIVE_INFINITY, 0f), Offset(0f, Float.POSITIVE_INFINITY)))
        .border(1.dp, lerp(heat, Color.White, 0.3f).copy(alpha = 0.45f), shape)
}

/** one hit as a small card in its speed's color; [gold] and a star for the one to look at first */
@Composable
internal fun HitBar(title: String, line: String, mph: Double, gold: Boolean) {
    Row(Modifier.fillMaxWidth(0.86f).padding(top = 6.dp).lit(if (gold) CageColors.Gold else CageColors.heat(mph), 16.dp)
        .padding(start = 12.dp, end = 12.dp, top = 7.dp, bottom = 6.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) { if (gold) Star(11f, CageColors.Sun); Big(title, fit(title, 18f, 84f), Color.White) }
            Small(line, 11f, Color.White.copy(alpha = 0.9f), Modifier.padding(top = 2.dp))
        }
        Big(CageCore.mph(mph), 31f, Color.White, Modifier.padding(start = 6.dp))
    }
}

/** the R10's light as a colored pill: green means swing away */
@Composable
private fun Light(r: Radar, text: String, k: Float) {
    val c = lightColor(r); val solid = r == Radar.READY
    Row(Modifier.clip(CircleShape).background(if (solid) c else CageColors.Night.copy(alpha = 0.8f)).border(1.dp, c.copy(alpha = if (solid) 1f else 0.7f), CircleShape).padding(horizontal = (8 * k).dp, vertical = (1.5f * k).dp),
        verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy((4 * k).dp)) {
        Box(Modifier.size((7 * k).dp).clip(CircleShape).background(if (solid) CageColors.Navy else c))
        Small(text, 10.5f * k, if (solid) CageColors.Navy else Color.White)
    }
}
private fun lightColor(r: Radar): Color = when (r) { Radar.READY -> CageColors.Good; Radar.BUSY -> CageColors.Gold; Radar.TROUBLE -> CageColors.Red; Radar.OFF -> Color(0xFF94A3B8) }

@Composable
internal fun Number(v: String, label: String, k: Float) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Big(v, 25 * k, Color.White)
        Small(label, 10.5f * k, CageColors.Soft, Modifier.padding(top = (1 * k).dp))
    }
}

/** drawn, not typed: the lettering has no star of its own */
@Composable
internal fun Star(size: Float, color: Color) = Canvas(Modifier.size(size.dp)) {
    val r = this.size.minDimension / 2; val p = Path()
    for (i in 0 until 10) { val a = Math.PI * i / 5 - Math.PI / 2; val d = if (i % 2 == 0) r else r * 0.45f; val x = (r + d * cos(a)).toFloat(); val y = (r + d * sin(a)).toFloat(); if (i == 0) p.moveTo(x, y) else p.lineTo(x, y) }
    p.close(); drawPath(p, color)
}

/** a name's size, so it fits [wide]: the biggest it may be, less for a long one, and never too small to read */
internal fun fit(s: String, most: Float, wide: Float): Float = min(most, wide / (0.41f * max(1, s.length))).coerceAtLeast(min(most, 14f))

/** a set size on the glass: every face is laid out to fit, so the watch's own text-size setting can't push words off it */
@Composable
private fun fixed(size: Float) = with(LocalDensity.current) { size.dp.toSp() }

/** Bebas Neue is all capitals, 0.7 of its size tall, with the font's own gap above and below. This keeps only the capitals and a sliver, so lines sit close on any watch. */
private fun Modifier.capitals(size: Float) = layout { m, c ->
    val p = m.measure(c.copy(minHeight = 0, maxHeight = Constraints.Infinity)); val h = (size * 0.8f).dp.roundToPx()
    layout(p.width, h) { p.place(0, (h - p.height) / 2 + (size * 0.05f).dp.roundToPx()) }
}
/** [flat]: no shadow, for words on a plain button or badge. [glow]: the number lights up in this color instead. */
@Composable
internal fun Big(s: String, size: Float, color: Color, modifier: Modifier = Modifier, flat: Boolean = false, glow: Color? = null) =
    Text(s, maxLines = 1, overflow = if (glow == null) TextOverflow.Ellipsis else TextOverflow.Visible, softWrap = false, modifier = modifier.capitals(size),
        style = TextStyle(color = color, fontSize = fixed(size), fontFamily = CageBig, letterSpacing = 0.012.em,
            shadow = if (glow != null) Shadow(glow.copy(alpha = 0.75f), Offset.Zero, size * 0.4f) else if (flat) null else Shadow(CageColors.Night, Offset(0f, 2f), 8f)))
@Composable
internal fun Small(s: String, size: Float, color: Color, modifier: Modifier = Modifier, lines: Int = 1) =
    Text(s, maxLines = lines, overflow = TextOverflow.Ellipsis, modifier = modifier,
        style = TextStyle(color = color, fontSize = fixed(size), lineHeight = 1.2.em, fontFamily = CageSmall, fontWeight = FontWeight.Bold, textAlign = TextAlign.Center))

/** the picture over the whole face, cut to fit; [lift] moves it up, to keep the player clear of the words */
internal fun DrawScope.cover(i: ImageBitmap, lift: Float = 0f) {
    val s = max(size.width / i.width, size.height / i.height); val w = i.width * s; val h = i.height * s
    drawImage(i, dstOffset = IntOffset(((size.width - w) / 2).roundToInt(), ((size.height - h) / 2 - size.height * lift).roundToInt()), dstSize = IntSize(w.roundToInt(), h.roundToInt()))
}
/** the picture across the top of a page, fading into it */
internal fun DrawScope.crown(i: ImageBitmap) {
    val s = size.width / i.width; val h = (size.height / s).roundToInt().coerceAtMost(i.height)
    drawImage(i, srcSize = IntSize(i.width, h), dstSize = IntSize(size.width.roundToInt(), (h * s).roundToInt()))
    drawRect(Brush.verticalGradient(0f to Color.Transparent, 0.45f to CageColors.Navy.copy(alpha = 0.35f), 1f to CageColors.Navy))
}
/** dark toward the bottom, for the words */
internal fun DrawScope.fade(from: Float, to: Float, end: Float = 0.9f) =
    drawRect(Brush.verticalGradient(from to Color.Transparent, to to CageColors.Night.copy(alpha = end * 0.8f), 1f to CageColors.Night.copy(alpha = end)))
/** the hit's color coming up from below, and a dark middle so the numbers stand out */
internal fun DrawScope.wash(heat: Color, much: Float) {
    drawRect(Brush.radialGradient(listOf(CageColors.Night.copy(alpha = 0.78f), CageColors.Night.copy(alpha = 0.25f)), center, size.minDimension * 0.52f))
    drawRect(Brush.verticalGradient(0.25f to Color.Transparent, 1f to heat.copy(alpha = much)))
}

internal fun DrawScope.ring(part: Float, k: Float, color: Color, track: Color) {
    val w = 8.dp.toPx() * k; val pad = w / 2 + 2.dp.toPx() * k
    val d = min(size.width, size.height) - pad * 2
    val at = Offset((size.width - d) / 2, (size.height - d) / 2)
    drawArc(track, RING_FROM, RING_SWEEP, false, at, Size(d, d), style = Stroke(w, cap = StrokeCap.Round))
    if (part <= 0f) return
    for ((wide, a) in listOf(2.4f to 0.14f, 1.6f to 0.22f)) drawArc(color.copy(alpha = a), RING_FROM, RING_SWEEP * part, false, at, Size(d, d), style = Stroke(w * wide, cap = StrokeCap.Round))
    drawArc(color, RING_FROM, RING_SWEEP * part, false, at, Size(d, d), style = Stroke(w, cap = StrokeCap.Round))
    drawArc(Color.White.copy(alpha = 0.45f), RING_FROM, RING_SWEEP * part, false, at, Size(d, d), style = Stroke(w * 0.22f, cap = StrokeCap.Round))
}

/** the ball with fire behind it, along [at] from 0 to [t]; brighter and wider toward the ball, like the phone's pictures */
internal fun DrawScope.streak(t: Float, wide: Float, color: Color, ball: ImageBitmap, ballSize: Float, much: Float = 1f, at: (Float) -> Offset) {
    val steps = 26
    var a = at(0f)
    for (i in 1..steps) {
        val p = i / steps.toFloat(); val b = at(t * p)
        drawLine(color.copy(alpha = 0.32f * p * much), a, b, wide * (0.5f + 1.5f * p), StrokeCap.Round)
        drawLine(lerp(color, Color.White, 0.55f * p).copy(alpha = 0.85f * p * much), a, b, wide * (0.2f + 0.55f * p), StrokeCap.Round)
        a = b
    }
    val s = ballSize.roundToInt()
    drawImage(ball, dstOffset = IntOffset((a.x - ballSize / 2).roundToInt(), (a.y - ballSize / 2).roundToInt()), dstSize = IntSize(s, s))
}

/** the ball's path across the face at its launch angle, behind the numbers; nothing when the R10 read no angle */
private fun DrawScope.flight(up: Double?, k: Float, grow: Float, color: Color, ball: ImageBitmap) {
    if (up == null || grow <= 0f) return
    val a = Math.toRadians(up.coerceIn(-10.0, 75.0))
    val x0 = size.width * 0.1f; val y0 = size.height * 0.62f; val span = size.width * 0.78f
    // the real shape of a throw, stopped on the way down with the ball still in the air; a grounder just rolls
    val drop = if (up < 5) 0f else (sin(a) / cos(a)).toFloat() * span
    val tall = min(drop / 4f, size.height * 0.42f)
    streak(grow, 5.dp.toPx() * k, color, ball, 17.dp.toPx() * k, much = 0.55f) { p -> val t = p * 0.8f; Offset(x0 + span * p, y0 - 4 * tall * t * (1 - t)) }
}
