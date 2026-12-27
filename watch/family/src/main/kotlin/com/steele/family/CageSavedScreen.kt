package com.steele.family

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.min
import com.steele.family.core.CageSaved
import java.time.LocalDate

/** Looking back at earlier cage nights: the nights, then one night's hitters, then one hitter. Swiping right goes back a step. */
@Composable
internal fun SavedHits(pretend: Boolean, onBack: () -> Unit) {
    val today = remember { LocalDate.now() }
    var look by remember { mutableStateOf(if (pretend) CageSaved.Look(CageSaved.pretend(today), false) else null) }
    LaunchedEffect(pretend) { if (!pretend) look = PhoneFeed.saved() }
    var night by remember { mutableStateOf<CageSaved.Night?>(null) }
    var hitter by remember { mutableStateOf<CageSaved.Hitter?>(null) }
    val open: (CageSaved.Night) -> Unit = { n -> night = n; hitter = n.hitters.singleOrNull() } // a player's own watch has nobody to choose from

    val l = look
    val n = night
    val h = hitter
    when {
        n != null && h != null -> Page("${n.day} ${h.who}", { hitter = null; if (n.hitters.size == 1) night = null }) { side, tall -> SavedHitter(n.day, h, today, side, tall) }
        n != null -> Page("${n.day}", { night = null }) { _, _ -> SavedNight(n, today) { hitter = it } }
        l == null || l.nights.isEmpty() -> BackScreen(onBack) {
            BoxWithConstraints(Modifier.fillMaxSize()) {
                CageQuiet(
                    title = if (l == null) "One second" else if (l.offline) "No connection" else "No saved hits yet",
                    line = if (l == null) "Getting your cage nights." else if (l.offline) "Keep your phone close." else "They come over when a session ends.",
                    side = min(maxWidth, maxHeight), modifier = Modifier.fillMaxSize(), picture = Art.BUCKET,
                ) { if (l != null) CageButton("Back", onClick = onBack) }
            }
        }
        else -> Page("nights", onBack) { _, _ -> SavedNights(l, today, pretend, open) }
    }
}

/** a page that scrolls, always from its own top */
@Composable
private fun Page(name: String, onBack: () -> Unit, content: @Composable ColumnScope.(Dp, Dp) -> Unit) {
    key(name) {
        BackScreen(onBack) {
            BoxWithConstraints(Modifier.fillMaxSize().background(CageColors.Navy)) {
                val tall = maxHeight
                val side = min(maxWidth, tall)
                Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), horizontalAlignment = Alignment.CenterHorizontally) {
                    content(side, tall)
                    CageButton("Back", onClick = onBack)
                    Box(Modifier.height(44.dp))
                }
            }
        }
    }
}
