package com.steele.family

import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.imageResource
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight

/** the phone app's own lettering: Bebas Neue for names and numbers, DM Sans for the small print (licenses in cagenight/fonts-license.txt) */
internal val CageBig = FontFamily(Font(R.font.bebas_neue))
internal val CageSmall = FontFamily(Font(R.font.dm_sans_medium, FontWeight.Medium), Font(R.font.dm_sans_bold, FontWeight.Bold))

/** pieces of the phone app's pictures, cut for a round face */
internal enum class Art(val id: Int) {
    NET(R.drawable.cage_net), SWING(R.drawable.cage_swing), BATTER(R.drawable.cage_batter), BUCKET(R.drawable.cage_bucket), FIRE(R.drawable.cage_fire), PARK(R.drawable.cage_park), BALL(R.drawable.cage_ball)
}
private val drawn = mutableMapOf<Art, ImageBitmap>() // opened once: a hit shouldn't wait for its picture

@Composable
internal fun art(a: Art): ImageBitmap {
    val res = LocalContext.current.resources
    return remember(a) { drawn.getOrPut(a) { ImageBitmap.imageResource(res, a.id) } }
}
