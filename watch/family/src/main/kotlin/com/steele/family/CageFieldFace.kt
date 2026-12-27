package com.steele.family

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithCache
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.steele.family.core.CageCore
import com.steele.family.core.CageField
import com.steele.family.core.CageSaved

private val Grass = Color(0xFF2F8F57)
private val Mown = Color(0xFF277A4A)
private val Dirt = Color(0xFFB9814F)

/** the field itself: the park picked on the phone, or plain grass with a ring at every 100 feet when the phone didn't say */
private fun Modifier.field(park: CageField.Park?, far: Double, k: Float, dim: Boolean) = drawWithCache {
    val w = size.width; fun at(d: Double, f: Double) = CageField.spot(d, f, far).let { (x, y) -> Offset((x * w).toFloat(), (y * w).toFloat() + (size.height - w) / 2) }
    val home = at(0.0, 0.0); val px = (CageField.LONG * w / far).toFloat() // pixels to a foot
    val fence = (-45..45 step 3).map { at(it.toDouble(), park?.fence(it.toDouble()) ?: far) }
    val field = Path().apply { moveTo(home.x, home.y); fence.forEach { lineTo(it.x, it.y) }; close() }
    val wall = Path().apply { fence.forEachIndexed { i, p -> if (i == 0) moveTo(p.x, p.y) else lineTo(p.x, p.y) } }
    val base = (park?.base ?: 60).toDouble()
    val skin = Path().apply { addOval(Rect(at(0.0, base * 0.7), (base * 1.02 * px).toFloat())) }
    val infield = Path().apply { listOf(at(0.0, base * 0.12), at(41.0, base * 0.92), at(0.0, base * 1.3), at(-41.0, base * 0.92)).forEachIndexed { i, p -> if (i == 0) moveTo(p.x, p.y) else lineTo(p.x, p.y) }; close() }
    val around = Brush.radialGradient(listOf(Color(0xFF1B5E43), Color(0xFF0C2B33), CageColors.Night), Offset(w / 2, home.y - w * 0.25f), w * 0.62f)
    onDrawBehind {
        drawRect(around)
        clipPath(field) {
            drawRect(Mown)
            val step = 25f
            for (i in 0..(far / step).toInt() step 2) drawCircle(Grass, (i + 0.5f) * step * px, home, style = Stroke(step * px))
            drawPath(skin, Dirt); drawPath(infield, Grass)
            drawCircle(Dirt, (base / 12).toFloat() * px, at(0.0, base * 0.72))
            if (park == null) for (f in 100 until far.toInt() step 100) drawCircle(Color.White.copy(alpha = 0.55f), f * px, home, style = Stroke(1.2.dp.toPx() * k))
        }
        for (p in listOf(fence.first(), fence.last())) drawLine(Color.White, home, p, 1.8.dp.toPx() * k, StrokeCap.Round)
        if (park != null) { drawPath(wall, CageColors.Night, style = Stroke(5.5.dp.toPx() * k, cap = StrokeCap.Round)); drawPath(wall, CageColors.Sun, style = Stroke(3.dp.toPx() * k, cap = StrokeCap.Round)) }
        for (p in listOf(home, at(45.0, base), at(0.0, base * 1.414), at(-45.0, base))) drawCircle(Color.White, 2.3.dp.toPx() * k, p)
        if (dim) drawRect(CageColors.Night.copy(alpha = 0.5f))
    }
}

/**
 * Where the newest hit went, on a small field seen from above: the ball flies out from home plate and leaves a dot where
 * it came down. [t] runs 0 to 1 as it flies, and is only read while drawing, so an old watch redraws just the ball.
 */
@Composable
internal fun FieldFace(h: CageCore.Hit?, park: CageField.Park?, side: Dp, t: () -> Float, modifier: Modifier) {
    val k = side.value / 195f
    val dir = h?.dir; val ft = h?.ft
    val far = CageField.far(if (dir == null) emptyList() else listOf(dir to ft), park)
    val heat = h?.let { if (it.best) CageColors.Gold else CageColors.heat(it.mph) } ?: CageColors.Blue
    val ball = art(Art.BALL)
    Box(modifier.background(CageColors.Night)) {
        Box(Modifier.fillMaxSize().field(park, far, k, dim = h != null && dir == null))
        if (h != null && dir != null) Canvas(Modifier.fillMaxSize()) {
            val w = size.width; val top = (size.height - w) / 2; val go = t()
            val px = (CageField.LONG * w / far).toFloat()
            fun at(f: Double) = CageField.spot(dir, f, far).let { (x, y) -> Offset((x * w).toFloat(), (y * w).toFloat() + top) }
            if (ft == null) { // a direction with no distance: a line that fades out, and no dot
                if (go > 0f) drawLine(Brush.linearGradient(listOf(heat, heat.copy(alpha = 0.05f)), at(0.0), at(far)), at(0.0), at(far * go), 5.dp.toPx() * k, StrokeCap.Round)
                return@Canvas
            }
            val spot = at(ft.toDouble())
            fun up(p: Float) = (CageField.up(h.up, ft, p.toDouble()) * px * 0.8).toFloat()
            fun air(p: Float) = at(ft * p.toDouble()).let { Offset(it.x, it.y - up(p)) }
            if (go < 1f) {
                if (go > 0f) drawLine(Color.Black.copy(alpha = 0.3f), at(0.0), at(ft * go.toDouble()), 3.dp.toPx() * k, StrokeCap.Round) // its shadow on the grass
                streak(go, 4.5.dp.toPx() * k, heat, ball, (11 + 9 * (up(go) / (w * 0.12f)).coerceIn(0f, 1f)).dp.toPx() * k) { p -> air(p) }
            } else {
                val steps = ((spot - at(0.0)).getDistance() / (6.dp.toPx() * k)).toInt().coerceAtLeast(2) // the path stays, dotted, so the eye finds the dot from home plate
                for (i in 1 until steps) drawCircle(Color.White.copy(alpha = 0.8f), 1.3.dp.toPx() * k, air(i / steps.toFloat()))
                dot(spot, heat, 5.5.dp.toPx() * k)
            }
        }
        val over = CageField.over(dir, ft, park)
        Column(Modifier.align(Alignment.TopCenter).padding(top = (11 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Big(h?.who ?: "The field", fit(h?.who ?: "", 16f, 84f) * k, CageColors.Pale, Modifier.widthIn(max = (92 * k).dp))
            Big(if (over) "Over the wall!" else if (dir != null) CageCore.where(dir) else " ", 24 * k, if (over) CageColors.Sun else Color.White, Modifier.padding(top = (2 * k).dp))
        }
        if (dir == null) Box(Modifier.align(Alignment.Center).background(CageColors.Night.copy(alpha = 0.85f), CircleShape).border(1.dp, CageColors.Pale.copy(alpha = 0.4f), CircleShape).padding(horizontal = (12 * k).dp, vertical = (5 * k).dp)) {
            Small(if (h == null) "Hits land here" else "No direction on this one", 11.5f * k, Color.White)
        }
        if (h != null) Row(Modifier.align(Alignment.BottomCenter).padding(bottom = (12 * k).dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy((7 * k).dp)) {
            Big(CageCore.mph(h.mph), 21 * k, lerp(heat, Color.White, 0.25f))
            Big(if (ft == null) "-- ft" else CageCore.feet(ft), 21 * k, Color.White)
        }
    }
}

/** where a hit came down: its speed's color in a white ring, with a glow */
private fun DrawScope.dot(at: Offset, heat: Color, r: Float) {
    for ((m, a) in listOf(2.9f to 0.22f, 2.0f to 0.35f)) drawCircle(heat.copy(alpha = a), r * m, at)
    drawCircle(Color.White, r * 1.35f, at); drawCircle(heat, r, at)
}

/** one hitter's saved night on the field: a dot for every hit with a direction and a distance, the hardest one on top */
@Composable
internal fun SprayFace(swings: List<CageSaved.Swing>, side: Dp, modifier: Modifier) {
    val k = side.value / 195f
    val on = swings.filter { it.dir != null && it.ft != null }.sortedBy { it.mph }
    val far = CageField.far(on.map { it.dir!! to it.ft }, null)
    Box(modifier.background(CageColors.Night)) {
        Box(Modifier.fillMaxSize().field(null, far, k, dim = false))
        Canvas(Modifier.fillMaxSize()) {
            val w = size.width
            on.forEachIndexed { i, s ->
                val at = CageField.spot(s.dir!!, s.ft!!.toDouble(), far).let { (x, y) -> Offset((x * w).toFloat(), (y * w).toFloat() + (size.height - w) / 2) }
                val heat = CageColors.heat(s.mph)
                if (i == on.lastIndex) dot(at, heat, 5.dp.toPx() * k) else { drawCircle(CageColors.Night.copy(alpha = 0.6f), 4.6.dp.toPx() * k, at); drawCircle(lerp(heat, Color.White, 0.15f), 3.6.dp.toPx() * k, at) }
            }
        }
        Big("Where they went", 21 * k, Color.White, Modifier.align(Alignment.TopCenter).padding(top = (15 * k).dp))
        Small("Rings are 100 ft apart", 11 * k, CageColors.Soft, Modifier.align(Alignment.BottomCenter).padding(bottom = (17 * k).dp))
    }
}
