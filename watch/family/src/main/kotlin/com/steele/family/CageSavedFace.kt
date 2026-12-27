package com.steele.family

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.steele.family.core.CageCore
import com.steele.family.core.CageSaved
import java.time.LocalDate

/** the cage nights, newest first: each a card in the color of its hardest hit, with every swing of the night as a bar */
@Composable
internal fun ColumnScope.SavedNights(look: CageSaved.Look, today: LocalDate, pretend: Boolean, open: (CageSaved.Night) -> Unit) {
    Head(Art.BUCKET, "Saved hits", if (pretend) "Pretend nights" else if (look.offline) "No signal, so the last copy" else if (look.nights.size == 1) "1 night" else "${look.nights.size} nights")
    look.nights.forEach { n ->
        Card(CageSaved.day(n.day, today), n.best.who, n.best.top, n.swings, star = true) { open(n) }
    }
}

/** one night: a card for each hitter, the hardest first */
@Composable
internal fun ColumnScope.SavedNight(n: CageSaved.Night, today: LocalDate, open: (CageSaved.Hitter) -> Unit) {
    Head(Art.PARK, CageSaved.day(n.day, today), hits(n.swings.size))
    n.hitters.forEach { h -> Card(h.who, hits(h.swings.size), h.top, h.swings, star = false) { open(h) } }
}

private fun hits(n: Int) = if (n == 1) "1 hit" else "$n hits"

/** one hitter's night: the hardest hit fills the face like a live one; under it every swing as a bar, and the hits themselves */
@Composable
internal fun ColumnScope.SavedHitter(day: LocalDate, h: CageSaved.Hitter, today: LocalDate, side: Dp, tall: Dp) {
    val k = side.value / 195f
    val heat = CageColors.heat(h.top); val back = art(Art.NET)
    Box(Modifier.fillMaxWidth().height(tall).background(CageColors.Night), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) { cover(back); wash(heat, 0.62f); ring(CageCore.heat(h.top), k, heat, Color.White.copy(alpha = 0.13f)) }
        Column(Modifier.padding(horizontal = (16 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Small(CageSaved.day(day, today), 12 * k, CageColors.Pale)
            Big(h.who, fit(h.who, 23f, 128f) * k, Color.White, Modifier.widthIn(max = (138 * k).dp).padding(vertical = (4 * k).dp))
            Speed(h.top, "top", heat, k)
            Row(Modifier.padding(top = (5 * k).dp), horizontalArrangement = Arrangement.spacedBy((14 * k).dp)) {
                Number(CageCore.mph(h.avg), "Average", k)
                Number(CageCore.feet(h.far), "Farthest", k)
            }
            Bars(h.swings, 24, Modifier.padding(top = (4 * k).dp).fillMaxWidth(0.56f).height((16 * k).dp))
        }
    }
    if (h.swings.count { it.dir != null && it.ft != null } > 1) SprayFace(h.swings, side, Modifier.fillMaxWidth().height(tall))
    val rows = h.hardest.take(ROWS)
    Small(if (rows.size < h.swings.size) "Hardest $ROWS of ${h.swings.size}" else hits(rows.size) + ", hardest first", 12f, CageColors.Pale, Modifier.padding(top = 8.dp))
    rows.forEachIndexed { i, s -> HitBar(CageCore.kind(s.up).ifBlank { "Hit" }, details(s.up, s.ft, s.dir), s.mph, gold = i == 0) }
}

private const val ROWS = 30 // an old watch draws every one of them at once

/** a picture from the phone app across the top, with the page's name on it */
@Composable
private fun Head(picture: Art, title: String, line: String) {
    val back = art(picture)
    Box(Modifier.fillMaxWidth().height(96.dp), contentAlignment = Alignment.BottomCenter) {
        Canvas(Modifier.fillMaxSize()) { crown(back) }
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Big(title, 31f, Color.White)
            Small(line, 12f, CageColors.Sun, Modifier.padding(top = 3.dp))
        }
    }
}

@Composable
private fun Card(title: String, line: String, top: Double, swings: List<CageSaved.Swing>, star: Boolean, open: () -> Unit) {
    val heat = CageColors.heat(top); val shape = RoundedCornerShape(20.dp)
    Column(Modifier.fillMaxWidth(0.89f).padding(top = 7.dp).clip(shape)
        .background(Brush.linearGradient(listOf(lerp(CageColors.Navy, heat, 0.85f), lerp(CageColors.Navy, heat, 0.16f)), Offset(Float.POSITIVE_INFINITY, 0f), Offset(0f, Float.POSITIVE_INFINITY)))
        .border(1.dp, lerp(heat, Color.White, 0.3f).copy(alpha = 0.45f), shape).clickable(onClick = open)
        .padding(start = 14.dp, end = 14.dp, top = 8.dp, bottom = 8.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) {
                Big(title, fit(title, 20f, 82f), Color.White)
                Row(Modifier.padding(top = 2.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) { if (star) Star(11f, CageColors.Sun); Small(line, 12f, if (star) CageColors.Sun else CageColors.Soft) }
            }
            Big(CageCore.mph(top), 37f, Color.White, Modifier.padding(start = 6.dp))
        }
        Bars(swings, 30, Modifier.fillMaxWidth().padding(top = 5.dp).height(18.dp))
    }
}

/** the swings in the order they were hit, taller and hotter for a harder one */
@Composable
private fun Bars(swings: List<CageSaved.Swing>, max: Int, modifier: Modifier) {
    val bars = CageSaved.bars(swings, max)
    Canvas(modifier) {
        val slot = size.width / maxOf(bars.size, 10) // a few swings stay slim, in the middle
        val from = (size.width - slot * bars.size) / 2
        val w = slot * 0.68f
        bars.forEachIndexed { i, mph ->
            val tall = size.height * CageCore.heat(mph).coerceAtLeast(0.12f)
            drawRoundRect(lerp(CageColors.heat(mph), Color.White, 0.15f), Offset(from + i * slot + (slot - w) / 2, size.height - tall), Size(w, tall), CornerRadius(w / 2))
        }
    }
}
