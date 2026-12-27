package com.steele.family

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.steele.family.core.CageCore
import com.steele.family.core.CageSaved
import java.time.LocalDate

/** the cage nights, newest first: each a card in the color of its hardest hit, with every swing of the night as a bar */
@Composable
internal fun ColumnScope.SavedNights(look: CageSaved.Look, today: LocalDate, pretend: Boolean, open: (CageSaved.Night) -> Unit) {
    Head("Saved hits", if (pretend) "Pretend nights" else if (look.offline) "No signal, so the last copy" else if (look.nights.size == 1) "1 night" else "${look.nights.size} nights")
    look.nights.forEach { n ->
        Card(CageSaved.day(n.day, today), n.best.who, n.best.top, n.swings, star = true) { open(n) }
    }
}

/** one night: a card for each hitter, the hardest first */
@Composable
internal fun ColumnScope.SavedNight(n: CageSaved.Night, today: LocalDate, open: (CageSaved.Hitter) -> Unit) {
    Head(CageSaved.day(n.day, today), hits(n.swings.size))
    n.hitters.forEach { h -> Card(h.who, hits(h.swings.size), h.top, h.swings, star = false) { open(h) } }
}

private fun hits(n: Int) = if (n == 1) "1 hit" else "$n hits"

/** one hitter's night: the hardest hit fills the face like a live one; under it every swing as a bar, and the hits themselves */
@Composable
internal fun ColumnScope.SavedHitter(day: LocalDate, h: CageSaved.Hitter, today: LocalDate, side: Dp, tall: Dp) {
    val k = side.value / 195f
    val heat = CageColors.heat(h.top)
    Box(Modifier.fillMaxWidth().height(tall).background(Brush.verticalGradient(listOf(CageColors.Navy, lerp(CageColors.Navy, heat, 0.62f)))), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) { ring(CageCore.heat(h.top), k, heat, Color.White.copy(alpha = 0.14f)) }
        Column(Modifier.padding(horizontal = (20 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Line(CageSaved.day(day, today), 12 * k, CageColors.Pale, FontWeight.Bold)
            Line(h.who, 19 * k, Color.White, FontWeight.Bold)
            Row(Modifier.offset(y = (-2 * k).dp), verticalAlignment = Alignment.Bottom) {
                Line(CageCore.mph(h.top), 58 * k, heat, FontWeight.Bold)
                Line(" top", 13 * k, Color.White.copy(alpha = 0.8f), FontWeight.Bold, Modifier.padding(bottom = (11 * k).dp))
            }
            Row(Modifier.offset(y = (-6 * k).dp), horizontalArrangement = Arrangement.spacedBy((11 * k).dp)) {
                Number(CageCore.mph(h.avg), "Average", Color.White, k)
                Number(CageCore.feet(h.far), "Farthest", Color.White, k)
            }
            Bars(h.swings, 24, Modifier.fillMaxWidth(0.62f).height((20 * k).dp).offset(y = (-2 * k).dp))
        }
    }
    val rows = h.hardest.take(ROWS)
    Line(if (rows.size < h.swings.size) "Hardest $ROWS of ${h.swings.size}" else hits(rows.size) + ", hardest first", 13f, CageColors.Pale, FontWeight.Bold, Modifier.padding(top = 8.dp))
    rows.forEachIndexed { i, s -> HitBar(CageCore.kind(s.up).ifBlank { "Hit" }, CageCore.angle(s.up) + "  " + CageCore.feet(s.ft), s.mph, gold = i == 0) }
}

private const val ROWS = 30 // an old watch draws every one of them at once

@Composable
private fun Head(title: String, line: String) {
    Line(title, 19f, CageColors.Gold, FontWeight.Bold, Modifier.padding(top = 20.dp))
    Line(line, 13f, CageColors.Pale, FontWeight.Medium)
}

@Composable
private fun Card(title: String, line: String, top: Double, swings: List<CageSaved.Swing>, star: Boolean, open: () -> Unit) {
    val heat = CageColors.heat(top)
    Column(Modifier.fillMaxWidth(0.88f).padding(top = 7.dp).clip(RoundedCornerShape(20.dp))
        .background(Brush.linearGradient(listOf(lerp(CageColors.Navy, heat, 0.85f), lerp(CageColors.Navy, heat, 0.18f)), Offset(Float.POSITIVE_INFINITY, 0f), Offset(0f, Float.POSITIVE_INFINITY))).clickable(onClick = open)
        .padding(start = 14.dp, end = 14.dp, top = 6.dp, bottom = 8.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) {
                Line(title, 16f, Color.White, FontWeight.Bold)
                Line((if (star) "★ " else "") + line, 13f, if (star) CageColors.Gold else CageColors.Pale, FontWeight.Bold)
            }
            Line(CageCore.mph(top), 30f, Color.White, FontWeight.Bold)
        }
        Bars(swings, 30, Modifier.fillMaxWidth().padding(top = 3.dp).height(18.dp))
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
