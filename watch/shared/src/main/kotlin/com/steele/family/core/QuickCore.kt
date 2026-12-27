package com.steele.family.core

import org.json.JSONArray
import org.json.JSONObject

/**
 * LYBS Quick Look on the watch: the league's numbers and how they read on a small face. The numbers are the totals-only
 * copy the league's own script saves every 15 minutes (lybs_crossbar_live/watch, apps-script/quick-look.gs in the
 * Dashboard's repo): no sponsor's name, no kid, no age or grade. Divisions arrive folded and in league order.
 */
object QuickCore {
    data class Division(val name: String, val n: Int)
    data class Program(val name: String, val total: Int, val divisions: List<Division>)
    /** kids with a pass; [eligible] is spring sign-ups outside T-Ball, and [withPass] how many of those have one */
    data class Clinic(val total: Int, val pass: Int, val addon: Int, val both: Int, val eligible: Int, val withPass: Int, val programs: List<Program>) {
        val pct: Int get() = share(withPass, eligible)
    }
    /** dollars; in-kind sponsors are counted in [count] but never in the dollars */
    data class Sponsors(val count: Int, val committed: Int, val paidCount: Int, val paid: Int, val unpaidCount: Int, val unpaid: Int, val inKind: Int, val goal: Int, val levels: List<Division>) {
        val pct: Int get() = if (goal > 0) Math.round(committed * 100f / goal) else 0
        /** how far round the ring: paid, then paid and promised together */
        val paidPart: Float get() = part(paid)
        val committedPart: Float get() = part(committed)
        private fun part(n: Int) = (n.toFloat() / maxOf(goal, committed, 1)).coerceIn(0f, 1f)
    }
    data class Numbers(val at: Long, val year: Int?, val total: Int, val today: Int, val week: Int, val returning: Int?, val newKids: Int?,
        val programs: List<Program>, val clinic: Clinic?, val sponsors: Sponsors?)

    fun share(n: Int, of: Int): Int = if (of > 0) Math.round(n * 100f / of).coerceIn(0, 100) else 0

    /** the script's own words, or null when they aren't numbers this app knows */
    fun parse(text: String?): Numbers? = try {
        val o = JSONObject(text ?: "")
        if (o.optInt("v") < 1) null
        else Numbers(
            at = try { java.time.Instant.parse(o.optString("updatedAt")).toEpochMilli() } catch (e: Exception) { 0L },
            year = o.optInt("year").takeIf { it > 0 }, total = o.optInt("total"), today = o.optInt("newToday"), week = o.optInt("newWeek"),
            returning = o.int("returning"), newKids = o.int("newKids"),
            programs = o.optJSONArray("programs").each { p -> Program(p.optString("name"), p.optInt("total"), p.optJSONArray("divisions").divisions()) }.filter { it.total > 0 },
            clinic = o.optJSONObject("clinic")?.let { c ->
                // the pass by division comes as one list, each line with its program; no program means no spring sign-up yet
                val rows = c.optJSONArray("divisions").each { it.optString("program") to Division(it.optString("name"), it.optInt("n")) }
                Clinic(c.optInt("total"), c.optInt("pass"), c.optInt("addon"), c.optInt("both"), c.optInt("eligible"), c.optInt("withPass"),
                    rows.groupBy({ it.first }, { it.second }).map { (name, ds) -> Program(name, ds.sumOf { it.n }, ds) })
            },
            sponsors = o.optJSONObject("sponsors")?.let { s ->
                Sponsors(s.optInt("count"), s.optInt("committed"), s.optInt("paidCount"), s.optInt("paid"), s.optInt("unpaidCount"), s.optInt("unpaid"), s.optInt("inKind"), s.optInt("goal"),
                    s.optJSONArray("levels").divisions())
            },
        )
    } catch (e: Exception) { null }

    private fun JSONObject.int(k: String): Int? = if (isNull(k)) null else optInt(k)
    private fun <T> JSONArray?.each(f: (JSONObject) -> T): List<T> = if (this == null) emptyList() else (0 until length()).mapNotNull { optJSONObject(it) }.map(f)
    private fun JSONArray?.divisions() = each { Division(it.optString("name"), it.optInt("n")) }

    /** "$11,300" */
    fun money(n: Int): String = "$" + "%,d".format(java.util.Locale.US, n)

    /** under a program's own heading "Minors Softball (10U)" only needs "Minors (10U)" */
    fun short(program: String, division: String): String =
        if (program == "Softball") division.replace(Regex("\\s*softball\\s*", RegexOption.IGNORE_CASE), " ").trim().ifBlank { division } else division

    /** how old the numbers are. The script runs every 15 minutes, so past 45 they're behind. */
    fun age(at: Long, now: Long): String {
        if (at <= 0) return ""
        val m = (now - at).coerceAtLeast(0) / 60_000
        return when { m < 1 -> "Just now"; m < 60 -> "$m min ago"; m < 48 * 60 -> "${m / 60} hr ago"; else -> "${m / (24 * 60)} days ago" }
    }
    fun behind(at: Long, now: Long): Boolean = now - at > 45 * 60_000

    /** the same made-up numbers as the phone page's sample. Nobody real. */
    const val SAMPLE = """{"v":1,"year":2027,"total":96,"newToday":3,"newWeek":14,"returning":71,"newKids":25,"programs":[
        {"name":"T-Ball","total":19,"divisions":[{"name":"T-Ball","n":19}]},
        {"name":"Baseball","total":52,"divisions":[{"name":"Rookies","n":14},{"name":"Minors","n":18},{"name":"Majors","n":20}]},
        {"name":"Softball","total":25,"divisions":[{"name":"8U","n":7},{"name":"10U","n":8},{"name":"12U","n":6},{"name":"16U","n":4}]}],
        "clinic":{"total":31,"pass":19,"addon":12,"both":2,"eligible":77,"withPass":27,"divisions":[{"program":"Baseball","name":"Rookies","n":5},{"program":"Baseball","name":"Minors","n":8},
        {"program":"Baseball","name":"Majors","n":7},{"program":"Softball","name":"10U","n":4},{"program":"Softball","name":"12U","n":3},{"program":"","name":"No spring sign-up yet","n":4}]},
        "sponsors":{"count":25,"committed":11300,"paidCount":13,"paid":6500,"unpaidCount":11,"unpaid":4800,"inKind":1,"goal":20000,
        "levels":[{"name":"Championship","n":6},{"name":"MVP","n":6},{"name":"All-Star","n":9},{"name":"Gameday","n":4}]}}"""
}
