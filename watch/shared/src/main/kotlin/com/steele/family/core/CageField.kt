package com.steele.family.core

import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.sin
import kotlin.math.tan

/**
 * The small field on the watch, seen from above with home plate at the bottom. Places are parts of the face's width, 0 to 1
 * from its top left. The ball flies straight along its direction, as the phone draws it.
 */
object CageField {
    /** the park picked on the phone: feet to the fence at -45, -30, -15, 0, 15, 30 and 45 degrees, and between the bases */
    data class Park(val wall: List<Int>, val base: Int) {
        fun fence(dir: Double): Double {
            val at = (dir.coerceIn(-45.0, 45.0) + 45) / 15; val i = at.toInt().coerceAtMost(wall.size - 2)
            return wall[i] + (wall[i + 1] - wall[i]) * (at - i)
        }
    }
    fun park(wall: List<Double?>, base: Double?): Park? =
        if (wall.size == 7 && wall.all { it != null && it in 50.0..600.0 }) Park(wall.map { Math.round(it!!).toInt() }, base?.takeIf { it in 20.0..120.0 }?.let { Math.round(it).toInt() } ?: 60) else null

    /** how far down home plate is, and how long the field is drawn */
    const val HOME = 0.8
    const val LONG = 0.5

    /** the feet the field reaches: the whole park, or just the hits when the phone didn't say, and every dot still on the round face */
    fun far(hits: List<Pair<Double, Int?>>, park: Park?): Double {
        var f = park?.let { it.wall.max() * 1.03 } ?: 150.0
        for ((dir, ft) in hits) { if (ft == null) continue; f = maxOf(f, ft * 1.06); while (!onFace(dir, ft, f)) f *= 1.04 }
        return if (park != null) f else Math.ceil(f / 50) * 50
    }
    private fun onFace(dir: Double, ft: Int, far: Double) = spot(dir, ft.toDouble(), far).let { (x, y) -> hypot(x - 0.5, y - 0.5) <= 0.42 && y >= 0.29 } // below the words at the top

    fun spot(dir: Double, ft: Double, far: Double): Pair<Double, Double> {
        val a = Math.toRadians(dir.coerceIn(-90.0, 90.0)); val r = ft / far * LONG
        return 0.5 + sin(a) * r to HOME - cos(a) * r
    }

    fun over(dir: Double?, ft: Int?, park: Park?): Boolean = dir != null && ft != null && park != null && dir in -45.0..45.0 && ft > park.fence(dir)

    /** the ball's height in feet, [t] of the way (0 to 1) along a hit: the plain arc its angle gives; a grounder stays down */
    fun up(angle: Double?, ft: Int, t: Double): Double = if (angle == null || angle < 5) 0.0 else ft * tan(Math.toRadians(angle.coerceAtMost(70.0))) * t * (1 - t)
}
