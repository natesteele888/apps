package com.steele.family

import android.content.Context
import android.os.Bundle
import androidx.activity.compose.BackHandler
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.PagerState
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.min
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import androidx.wear.compose.material.MaterialTheme
import com.steele.family.core.CageLink
import com.steele.family.core.QuickCore
import com.steele.family.core.QuickLink
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/**
 * LYBS Quick Look on the watch: sign-ups, clinic passes and sponsor money, one face each. Swipe for the next, tap for
 * the divisions or levels behind it. It asks for the numbers only while it's on screen; the league's script makes new
 * ones every 15 minutes. See QuickLink for how a watch is let in.
 */
class QuickLookActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        LeagueFeed.load(this)
        setContent { MaterialTheme { QuickLookApp() } }
        lifecycleScope.launch {
            repeatOnLifecycle(Lifecycle.State.STARTED) {
                while (true) { LeagueFeed.round(); delay(if (LeagueFeed.state.value.step == QuickLink.State.Letters) 3_000 else 60_000) }
            }
        }
    }
}

/** the league's numbers as this watch has them, kept for opening with no signal */
object LeagueFeed {
    data class State(val step: QuickLink.State = QuickLink.State.Letters, val code: String? = null, val numbers: QuickCore.Numbers? = null, val offline: Boolean = false)
    private val flow = MutableStateFlow(State())
    val state: StateFlow<State> = flow
    private var link: QuickLink? = null

    fun load(ctx: Context) {
        if (link != null) return
        val prefs = ctx.applicationContext.getSharedPreferences("quicklook", Context.MODE_PRIVATE)
        link = QuickLink(object : CageLink.Store {
            override fun get(k: String): String? = prefs.getString(k, null)
            override fun set(k: String, v: String?) { prefs.edit().putString(k, v).apply() }
        }, { method, url, body, type, token -> Link.http(method, url, body, type, token) })
        tell(false)
    }
    private fun tell(offline: Boolean) { link?.let { flow.value = State(it.state, it.code, it.numbers, offline) } }

    /** asks once; only the screen calls it, one at a time */
    suspend fun round() = withContext(Dispatchers.IO) {
        val l = link ?: return@withContext
        try { l.round(System.currentTimeMillis()); tell(false) } catch (e: CancellationException) { throw e } catch (e: Exception) { tell(true) }
    }
}

@Composable
fun QuickLookApp() {
    val s by LeagueFeed.state.collectAsState()
    var sample by remember { mutableStateOf(false) }
    var open by remember { mutableStateOf<QuickPage?>(null) }
    val made = remember { QuickCore.parse(QuickCore.SAMPLE)!! }
    // let in while looking at the made-up numbers: the real ones take over
    LaunchedEffect(s.numbers != null) { if (s.numbers != null) sample = false }
    val n = if (sample) made else s.numbers
    val pages = rememberPagerState { QuickPage.entries.size }

    BoxWithConstraints(Modifier.fillMaxSize().background(QuickColors.Night)) {
        val side = min(maxWidth, maxHeight)
        val page = open
        when {
            n != null && page != null -> BackScreen({ open = null }) { Box(Modifier.fillMaxSize().background(QuickColors.Night).verticalScroll(rememberScrollState())) { QuickDetails(page, n, side) } }
            n != null -> Faces(n, pages, if (sample) "Made-up numbers" else null, s.offline, side, onOpen = { open = it }, onLeave = if (sample) ({ sample = false }) else null)
            s.step == QuickLink.State.Waiting -> QuickMessage("You're in", if (s.offline) "No connection. Keep your phone close." else "The first numbers arrive within 15 minutes.", side)
            else -> { KeepScreenOn(true); QuickPairing(s.code, s.offline, side) { CageButton("Try made-up numbers") { sample = true } } }
        }
    }
}

/** the three faces side by side; [onLeave] is only for the made-up numbers, back to the letters */
@Composable
private fun Faces(n: QuickCore.Numbers, pages: PagerState, label: String?, offline: Boolean, side: Dp, onOpen: (QuickPage) -> Unit, onLeave: (() -> Unit)?) {
    val t = now(30_000)
    if (onLeave != null) BackHandler { onLeave() }
    val behind = label == null && (offline || QuickCore.behind(n.at, t))
    val fresh = label ?: if (offline) "Offline, " + QuickCore.age(n.at, t) else QuickCore.age(n.at, t)
    HorizontalPager(state = pages, modifier = Modifier.fillMaxSize(), beyondViewportPageCount = 1) { i ->
        val grow = remember { Animatable(0f) }
        val here = pages.currentPage == i
        LaunchedEffect(here) { if (here) grow.animateTo(1f, tween(700, easing = FastOutSlowInEasing)) else grow.snapTo(0f) }
        QuickFace(QuickPage.entries[i], n, fresh, behind, side, { grow.value },
            Modifier.fillMaxSize().clickable(remember { MutableInteractionSource() }, null) { onOpen(QuickPage.entries[i]) })
    }
    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.BottomCenter) {
        Row(Modifier.padding(bottom = 4.dp), horizontalArrangement = Arrangement.spacedBy(4.dp)) {
            QuickPage.entries.forEach { Box(Modifier.size(5.dp).background(if (pages.currentPage == it.ordinal) Color.White else Color.White.copy(alpha = 0.35f), CircleShape)) }
        }
    }
}
