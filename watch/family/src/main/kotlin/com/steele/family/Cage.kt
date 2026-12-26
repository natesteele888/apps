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
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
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
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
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
import com.steele.family.core.CageCore.View
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private val Gold = Color(0xFFFBBF24)
private val Ready = Color(0xFF22C55E)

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
            else -> Waiting(s) { CageLive.demo(ctx) }
        }
    }
}

@Composable
private fun Pretend(onClick: () -> Unit) {
    Chip(onClick = onClick, label = { Text("Try pretend hits", maxLines = 1, fontSize = 13.sp) }, colors = ChipDefaults.secondaryChipColors(), modifier = Modifier.padding(top = 6.dp).height(34.dp))
}

@Composable
private fun Waiting(s: CageLive.State, onDemo: () -> Unit) {
    Column(Modifier.fillMaxSize().padding(horizontal = 24.dp), verticalArrangement = Arrangement.Center, horizontalAlignment = Alignment.CenterHorizontally) {
        Text("Cage Night", fontSize = 17.sp, fontWeight = FontWeight.Bold)
        Text(
            when {
                s.offline -> "No connection. Keep your phone close."
                PhoneFeed.LIVE || s.demo -> "Waiting for the phone by the R10."
                else -> "The phone doesn't send hits to the watch yet."
            },
            fontSize = 12.sp, color = Muted, textAlign = TextAlign.Center, modifier = Modifier.padding(top = 4.dp),
        )
        if (!PhoneFeed.LIVE && !s.demo) Pretend(onDemo)
    }
}

/** the newest hit fills the screen; scroll down for the ones before it */
@Composable
private fun Night(n: CageCore.Night, s: CageLive.State, onStop: () -> Unit) {
    val t = now(1_000)
    val scroll = rememberScrollState()
    // a new hit always comes to the top, wherever the list was
    LaunchedEffect(n.newest?.id) { scroll.animateScrollTo(0) }
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val tall = maxHeight
        val side = min(maxWidth, tall)
        Column(Modifier.fillMaxSize().verticalScroll(scroll), horizontalAlignment = Alignment.CenterHorizontally) {
            Newest(n, s, t, side, Modifier.fillMaxWidth().height(tall))
            n.hits.drop(1).take(30).forEach { HitRow(n, it) }
            Chip(onClick = onStop, label = { Text(if (s.demo) "Stop pretending" else "Stop", maxLines = 1) }, colors = ChipDefaults.secondaryChipColors(),
                modifier = Modifier.padding(top = 10.dp, bottom = 44.dp))
        }
    }
}

@Composable
private fun Newest(n: CageCore.Night, s: CageLive.State, t: Long, side: Dp, modifier: Modifier) {
    val h = n.newest
    val k = side.value / 195f // the Huawei Watch 2's face is 195 dp across; bigger ones scale up
    val flash = remember { Animatable(0f) }
    var shown by remember { mutableStateOf(h?.id) }
    LaunchedEffect(h?.id) {
        if (h != null && h.id != shown) { shown = h.id; flash.snapTo(1f); flash.animateTo(0f, tween(1_200)) }
    }
    val glow = if (h?.best == true) Gold else Ready
    Box(modifier.background(glow.copy(alpha = flash.value * 0.35f)), contentAlignment = Alignment.Center) {
        Column(Modifier.padding(horizontal = (18 * k).dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Light(if (s.running) CageCore.radar(n, t) else Radar.OFF, s, k)
            if (h == null) {
                val up = n.name(n.up)
                Text(up.ifBlank { "Cage Night" }, fontSize = (26 * k).sp, fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.padding(top = (8 * k).dp))
                Text(if (up.isBlank()) "Hits show up here." else "is up. First hit shows here.", fontSize = (12 * k).sp, color = Muted, textAlign = TextAlign.Center)
                return@Column
            }
            Text(n.name(h.who).ifBlank { "Hitter" }, fontSize = (18 * k).sp, fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Row(verticalAlignment = Alignment.Bottom) {
                Text(CageCore.mph(h.mph), fontSize = (46 * k).sp, lineHeight = (48 * k).sp, fontWeight = FontWeight.Black, color = if (h.bestMph) Gold else Color.White, maxLines = 1)
                Text(" mph", fontSize = (11 * k).sp, color = Muted, modifier = Modifier.padding(bottom = (8 * k).dp))
            }
            Row(horizontalArrangement = Arrangement.spacedBy((20 * k).dp)) {
                Number(CageCore.angle(h.up), "angle", false, k)
                Number(CageCore.feet(h.ft), "distance", h.bestFt, k)
            }
            val best = CageCore.bestText(h)
            // one line either way, so the numbers don't jump
            if (best.isNotBlank()) {
                Text("★ $best", fontSize = (11 * k).sp, fontWeight = FontWeight.Bold, color = Color.Black, maxLines = 1,
                    modifier = Modifier.padding(top = (3 * k).dp).clip(RoundedCornerShape(50)).background(Gold).padding(horizontal = (8 * k).dp, vertical = 1.dp))
            } else {
                val up = if (n.view == View.Coach && n.up != h.who) n.name(n.up) else ""
                Text(if (up.isBlank()) " " else "Up now: $up", fontSize = (12 * k).sp, color = Color.White.copy(alpha = 0.85f), maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.padding(top = (4 * k).dp))
            }
        }
    }
}

/** the R10's light: green means swing away */
@Composable
private fun Light(r: Radar, s: CageLive.State, k: Float) {
    val color = when (r) { Radar.READY -> Ready; Radar.BUSY -> Yellow; Radar.TROUBLE -> Red; Radar.OFF -> Muted }
    val text = when {
        s.offline -> "No connection"
        s.demo && r == Radar.OFF -> "Pretend hits done"
        else -> CageCore.radarText(r) + if (s.demo) " · pretend" else ""
    }
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy((5 * k).dp)) {
        Box(Modifier.size((11 * k).dp).clip(CircleShape).background(if (s.offline) Muted else color))
        Text(text, fontSize = (11 * k).sp, color = if (r == Radar.READY && !s.offline) Ready else Muted, maxLines = 1)
    }
}

@Composable
private fun Number(v: String, label: String, best: Boolean, k: Float) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(v, fontSize = (19 * k).sp, fontWeight = FontWeight.Bold, color = if (best) Gold else Color.White, maxLines = 1)
        Text(label, fontSize = (9 * k).sp, color = Muted, maxLines = 1)
    }
}

/** an earlier hit: the name and speed, the angle and distance under them, gold where it was a best */
@Composable
private fun HitRow(n: CageCore.Night, h: CageCore.Hit) {
    Row(Modifier.fillMaxWidth(0.82f).padding(top = 5.dp).clip(RoundedCornerShape(14.dp)).background(Card).padding(horizontal = 12.dp, vertical = 5.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text(n.name(h.who).ifBlank { "Hitter" }, fontSize = 13.sp, fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Row {
                Text(CageCore.angle(h.up) + " · ", fontSize = 11.sp, color = Muted, maxLines = 1)
                Text(CageCore.feet(h.ft) + if (h.bestFt) " ★" else "", fontSize = 11.sp, color = if (h.bestFt) Gold else Muted, maxLines = 1)
            }
        }
        Text((if (h.bestMph) "★ " else "") + CageCore.mph(h.mph), fontSize = 18.sp, fontWeight = FontWeight.Bold, color = if (h.bestMph) Gold else Color.White, maxLines = 1)
    }
}
