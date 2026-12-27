package com.steele.family

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.min
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import androidx.wear.compose.material.Chip
import androidx.wear.compose.material.ChipDefaults
import androidx.wear.compose.material.MaterialTheme
import androidx.wear.compose.material.Text
import com.steele.family.core.CageCore
import com.steele.family.core.CageCore.Radar
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

/**
 * Cage Night on the watch: each hit as the R10 reads it, with who hit it and a gold mark when it's their best. A coach's
 * watch shows every hitter; a player's own watch shows only theirs (CageCore.forWatch sees to that). [CageService] does
 * the listening and the buzzing, so both carry on with the screen off.
 */
class CageActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        PhoneFeed.load(this)
        setContent { MaterialTheme { CageApp(bright = ::bright) } }
        lifecycleScope.launch {
            repeatOnLifecycle(Lifecycle.State.STARTED) {
                CageLive.start(this@CageActivity)
                while (true) {
                    if (!PhoneFeed.state.value.paired) { PhoneFeed.pair(); if (PhoneFeed.state.value.paired) CageLive.start(this@CageActivity) }
                    delay(CageCore.OPEN_MS)
                }
            }
        }
    }

    /** the screen stays on for the session: full brightness for a hit or a touch, dim in between to save the battery */
    private fun bright(on: Boolean) {
        window.attributes = window.attributes.apply { screenBrightness = if (on) -1f else 0.12f }
    }
}

@Composable
fun CageApp(bright: (Boolean) -> Unit) {
    val ctx = LocalContext.current
    val s by CageLive.state.collectAsState()
    val phone by PhoneFeed.state.collectAsState()
    val scope = rememberCoroutineScope()
    val again: () -> Unit = { CageLive.stop(ctx); scope.launch { PhoneFeed.again(); PhoneFeed.pair() } }
    val n = s.night
    var touches by remember { mutableIntStateOf(0) }

    var saved by remember { mutableStateOf(false) }
    val look: () -> Unit = { saved = true }
    var touched by remember { mutableLongStateOf(0L) }
    // done looking back: the next hit brings tonight's screen up again
    LaunchedEffect(n?.newest?.id) { if (s.open && n?.newest != null && System.currentTimeMillis() - touched > 15_000) saved = false }

    val pairing = !phone.paired && !s.demo && n == null
    KeepScreenOn(s.running || pairing)
    LaunchedEffect(s.running, pairing, n?.newest?.id, touches) {
        bright(true)
        if (s.running && !pairing) { delay(20_000); bright(false) }
    }
    DisposableEffect(Unit) { onDispose { bright(true) } }

    Box(Modifier.fillMaxSize().pointerInput(Unit) {
        awaitPointerEventScope { while (true) { val e = awaitPointerEvent(PointerEventPass.Initial); if (e.changes.any { it.pressed && !it.previousPressed }) { touches++; touched = System.currentTimeMillis() } } }
    }) {
        when {
            saved -> SavedHits(pretend = s.demo || !phone.paired, onBack = { saved = false })
            n != null -> Night(n, s, onSaved = look, onStop = { val pretend = s.demo; CageLive.stop(ctx); if (pretend) CageLive.start(ctx) }, onAgain = again)
            pairing -> CagePairing(phone.code, phone.offline) { Small("Try pretend hits") { CageLive.demo(ctx) } }
            else -> Quiet(s, onSaved = look, onStart = { CageLive.start(ctx) }, onStop = { CageLive.stop(ctx) }, onDemo = { CageLive.demo(ctx) }, onAgain = again)
        }
    }
}

@Composable
internal fun Small(label: String, onClick: () -> Unit) {
    Chip(onClick = onClick, label = { Text(label, maxLines = 1, fontSize = 13.sp) }, colors = ChipDefaults.secondaryChipColors(), modifier = Modifier.padding(top = 6.dp).height(34.dp))
}

/** paired, and nothing on right now: it starts by itself */
@Composable
private fun Quiet(s: CageLive.State, onSaved: () -> Unit, onStart: () -> Unit, onStop: () -> Unit, onDemo: () -> Unit, onAgain: () -> Unit) {
    BoxWithConstraints(Modifier.fillMaxSize().background(CageColors.Navy)) {
        val tall = maxHeight
        val side = min(maxWidth, tall)
        Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), horizontalAlignment = Alignment.CenterHorizontally) {
            CageQuiet(
                title = if (s.offline) "No connection" else if (s.running) "No session right now" else "Not listening",
                line = if (s.offline) "Keep your phone close." else if (s.running) "Hits show here as soon as Cage Night is on." else "Tap Start to get hits.",
                side = side, modifier = Modifier.fillMaxWidth().height(tall),
            ) { if (s.running) Small("Saved hits", onSaved) else Small("Start", onStart) }
            if (!s.running) Small("Saved hits", onSaved)
            if (s.running) Small("Stop", onStop)
            Small("Try pretend hits", onDemo)
            Small("Pair again", onAgain)
            Box(Modifier.height(44.dp))
        }
    }
}

/** the newest hit fills the screen; scroll down for the ones before it */
@Composable
private fun Night(n: CageCore.Night, s: CageLive.State, onSaved: () -> Unit, onStop: () -> Unit, onAgain: () -> Unit) {
    val t = now(1_000)
    val scroll = rememberScrollState()
    // a new hit always comes to the top, wherever the list was
    LaunchedEffect(n.newest?.id) { scroll.animateScrollTo(0) }
    val grow = remember { Animatable(1f) }
    var shown by remember { mutableStateOf(n.newest?.id) }
    LaunchedEffect(n.newest?.id) {
        if (n.newest != null && n.newest?.id != shown) { shown = n.newest?.id; grow.snapTo(0f); grow.animateTo(1f, tween(900)) }
    }
    val light = if (s.running && s.open && !s.offline) CageCore.radar(n, t) else Radar.OFF
    val lightText = when {
        s.offline -> "No connection"
        s.demo -> if (s.open) CageCore.radarText(light) + " · pretend" else "Pretend hits done"
        s.running && !s.open -> "No session"
        else -> CageCore.radarText(light)
    }
    BoxWithConstraints(Modifier.fillMaxSize().background(CageColors.Navy)) {
        val tall = maxHeight
        val side = min(maxWidth, tall)
        Column(Modifier.fillMaxSize().verticalScroll(scroll), horizontalAlignment = Alignment.CenterHorizontally) {
            CageFace(n, light, lightText, side, grow.value, Modifier.fillMaxWidth().height(tall))
            n.hits.drop(1).take(30).forEach { CageRow(it) }
            Small("Saved hits", onSaved)
            Chip(onClick = onStop, label = { Text(if (s.demo) "Stop pretending" else "Stop", maxLines = 1) }, colors = ChipDefaults.secondaryChipColors(),
                modifier = Modifier.padding(top = 10.dp))
            if (!s.demo) Small("Pair again", onAgain)
            Box(Modifier.height(44.dp))
        }
    }
}
