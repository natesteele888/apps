package com.steele.family

import android.graphics.Typeface
import androidx.compose.ui.text.font.FontFamily

private val narrow = FontFamily(Typeface.create("sans-serif-condensed", Typeface.NORMAL))
private val narrowBold = FontFamily(Typeface.create("sans-serif-condensed", Typeface.BOLD))

/** the watch's own narrow type, so a big number still fits a small face */
internal fun cageType(bold: Boolean): FontFamily = if (bold) narrowBold else narrow
