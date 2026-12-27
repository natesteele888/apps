package com.steele.family

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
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
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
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
        Link.load(this)
        setContent { MaterialTheme { CageApp(bright = ::bright) } }
        lifecycleScope.launch {
            repeatOnLifecycle(Lifecycle.State.STARTED) {
                while (!Link.state.value.linked) { Link.sync(); if (!Link.state.value.linked) delay(3_000) }
                CageLive.start(this@CageActivity)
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
    val link by Link.state.collectAsState()
    val n = s.night
    var touches by remember { mutableIntStateOf(0) }

    KeepScreenOn(s.running)
    LaunchedEffect(s.running, n?.newest?.id, touches) {
        bright(true)
        if (s.running) { delay(20_000); bright(false) }
    }
    DisposableEffect(Unit) { onDispose { bright(true) } }

    Box(Modifier.fillMaxSize().pointerInput(Unit) {
        awaitPointerEventScope { while (true) { val e = awaitPointerEvent(PointerEventPass.Initial); if (e.changes.any { it.pressed && !it.previousPressed }) touches++ } }
    }) {
        when {
            n != null -> Night(n, s, onStop = { CageLive.stop(ctx) })
            // the code to link with; Cage Night has no Watch card of its own yet, and any app's card links them all
            !link.linked && !s.demo -> LinkGate("Cage Night", "Get Ready › More › Watch", extra = { Pretend { CageLive.demo(ctx) } }) {}
            else -> Waiting(s, onDemo = { CageLive.demo(ctx) }, onStop = { CageLive.stop(ctx) })
        }
    }
}

@Composable
private fun Pretend(onClick: () -> Unit) {
    Chip(onClick = onClick, label = { Text("Try pretend hits", maxLines = 1, fontSize = 13.sp) }, colors = ChipDefaults.secondaryChipColors(), modifier = Modifier.padding(top = 6.dp).height(34.dp))
}

@Composable
private fun Waiting(s: CageLive.State, onDemo: () -> Unit, onStop: () -> Unit) {
    Column(Modifier.fillMaxSize().background(Brush.verticalGradient(listOf(CageColors.Navy, CageColors.Blue))).padding(horizontal = 24.dp), verticalArrangement = Arrangement.Center, horizontalAlignment = Alignment.CenterHorizontally) {
        val quiet = !s.offline && (PhoneFeed.LIVE || s.demo)
        Text(if (quiet) "No session right now" else "Cage Night", fontSize = 19.sp, fontWeight = FontWeight.Bold, textAlign = TextAlign.Center)
        Text(
            when {
                s.offline -> "No connection. Keep your phone close."
                quiet -> "Hits show here as soon as Cage Night is on."
                else -> "The phone doesn't send hits to the watch yet."
            },
            fontSize = 13.sp, color = CageColors.Pale, textAlign = TextAlign.Center, modifier = Modifier.padding(top = 4.dp),
        )
        if (s.running) Chip(onClick = onStop, label = { Text("Stop", maxLines = 1, fontSize = 13.sp) }, colors = ChipDefaults.secondaryChipColors(), modifier = Modifier.padding(top = 6.dp).height(34.dp))
        else if (!PhoneFeed.LIVE) Pretend(onDemo)
    }
}

/** the newest hit fills the screen; scroll down for the ones before it */
@Composable
private fun Night(n: CageCore.Night, s: CageLive.State, onStop: () -> Unit) {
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
        s.running && !s.open -> "No session right now"
        else -> CageCore.radarText(light)
    }
    BoxWithConstraints(Modifier.fillMaxSize().background(CageColors.Navy)) {
        val tall = maxHeight
        val side = min(maxWidth, tall)
        Column(Modifier.fillMaxSize().verticalScroll(scroll), horizontalAlignment = Alignment.CenterHorizontally) {
            CageFace(n, light, lightText, side, grow.value, Modifier.fillMaxWidth().height(tall))
            n.hits.drop(1).take(30).forEach { CageRow(it) }
            Chip(onClick = onStop, label = { Text(if (s.demo) "Stop pretending" else "Stop", maxLines = 1) }, colors = ChipDefaults.secondaryChipColors(),
                modifier = Modifier.padding(top = 10.dp, bottom = 44.dp))
        }
    }
}
