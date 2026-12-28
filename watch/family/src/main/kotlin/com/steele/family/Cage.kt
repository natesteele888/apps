package com.steele.family

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.LinearOutSlowInEasing
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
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
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.min
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import androidx.wear.compose.material.MaterialTheme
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
        if (savedInstanceState == null && intent.getBooleanExtra("pretend-bucket", false)) CageLive.demo(this, bucket = true) // for phone/old-watch-check.sh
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
    LaunchedEffect(s.running, pairing, n?.newest?.id, s.cue?.key, touches) {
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
            pairing -> BoxWithConstraints { CagePairing(phone.code, phone.offline, min(maxWidth, maxHeight)) { CageButton("Try pretend hits") { CageLive.demo(ctx) } } }
            else -> Quiet(s, onSaved = look, onStart = { CageLive.start(ctx) }, onStop = { CageLive.stop(ctx) }, onDemo = { CageLive.demo(ctx) }, onAgain = again)
        }
    }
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
            ) { if (s.running) CageButton("Saved hits", main = true, onClick = onSaved) else CageButton("Start", main = true, onClick = onStart) }
            if (!s.running) CageButton("Saved hits", onClick = onSaved)
            if (s.running) CageButton("Stop", onClick = onStop)
            CageButton("Try pretend hits", onClick = onDemo)
            CageButton("Pair again", onClick = onAgain)
            Box(Modifier.height(44.dp))
        }
    }
}

/** the newest hit fills the screen; scroll down for the ones before it, and swipe left (or tap) to see
 * where it went on the field. In a game there is one more page after that, and it comes up by itself when the play ends: what happened. */
@Composable
private fun Night(n: CageCore.Night, s: CageLive.State, onSaved: () -> Unit, onStop: () -> Unit, onAgain: () -> Unit) {
    val t = now(1_000)
    val scroll = rememberScrollState()
    val game = n.game
    val pages = rememberPagerState { if (game != null) 3 else 2 }
    val scope = rememberCoroutineScope()
    val newest = n.newest
    // a new hit always comes to the top, wherever the list was; whichever page is up stays up
    LaunchedEffect(newest?.id) { scroll.animateScrollTo(0) }
    val grow = remember { Animatable(1f) }
    var shown by remember { mutableStateOf(newest?.id) }
    LaunchedEffect(newest?.id) {
        if (newest != null && newest.id != shown) { shown = newest.id; grow.snapTo(0f); grow.animateTo(1f, tween(900)) }
    }
    // the ball flies each time the field comes up, and for each new hit while it's up
    val fly = remember { Animatable(0f) }
    val onField = pages.currentPage == 1
    LaunchedEffect(onField, newest?.id, newest?.at, newest?.dir, newest?.ft) {
        fly.snapTo(0f)
        if (onField && newest?.dir != null) { delay(150); fly.animateTo(1f, tween(500 + (newest.ft ?: 100).coerceAtMost(300) * 4, easing = LinearOutSlowInEasing)) }
    }
    // in a game: a new hit takes the play's place at once, and the play comes up when it's over
    LaunchedEffect(s.cue?.key) {
        val c = s.cue ?: return@LaunchedEffect
        if (c.hit && pages.currentPage == PLAY) pages.scrollToPage(0)
        if (c.play) { delay(c.at - System.currentTimeMillis()); pages.animateScrollToPage(PLAY) }
    }
    // the game is over, or this is a bucket now
    LaunchedEffect(game == null) { if (game == null && pages.currentPage >= PLAY) pages.scrollToPage(0) }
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
        HorizontalPager(state = pages, modifier = Modifier.fillMaxSize(), beyondViewportPageCount = 1) { page ->
            if (page == PLAY) { if (game != null) PlayFace(game, newest?.takeIf { it.n == game.n }?.who, n.up, s.offline, side, Modifier.fillMaxSize()) }
            else if (page == 1) FieldFace(newest, n.park, side, { fly.value }, Modifier.fillMaxSize())
            else Column(Modifier.fillMaxSize().verticalScroll(scroll), horizontalAlignment = Alignment.CenterHorizontally) {
                CageFace(n, light, lightText, side, { grow.value }, Modifier.fillMaxWidth().height(tall).clickable(remember { MutableInteractionSource() }, null) { scope.launch { pages.animateScrollToPage(1) } })
                n.hits.drop(1).take(30).forEach { CageRow(it) }
                CageButton("Saved hits", main = true, onClick = onSaved)
                CageButton(if (s.demo) "Stop pretending" else "Stop", onClick = onStop)
                if (!s.demo) CageButton("Pair again", onClick = onAgain)
                Box(Modifier.height(44.dp))
            }
        }
        // a dot for each page, while one of them is what's on screen
        if (pages.currentPage > 0 || scroll.value == 0) Row(Modifier.align(Alignment.BottomCenter).padding(bottom = 3.dp), horizontalArrangement = Arrangement.spacedBy(4.dp)) {
            repeat(pages.pageCount) { Box(Modifier.size(5.dp).background(if (pages.currentPage == it) Color.White else Color.White.copy(alpha = 0.35f), CircleShape)) }
        }
    }
}

/** the play screen's place, after the hit and the field */
private const val PLAY = 2
