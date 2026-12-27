package com.steele.family.core

import org.json.JSONObject
import java.net.URLEncoder

/**
 * This watch's line to the phone by the R10: signing in, pairing, and reading live/<this watch> (tonight) and
 * past/<this watch> (earlier nights, see CageSaved) in Cage Night's storage.
 *
 * Pairing, once: the watch signs in without a name (its sign-in id is the watch's own document), shows 8 letters and
 * leaves them at wcode/<letters>. The phone, where the letters are typed, writes the watch's document. From then on the
 * watch only reads its own two documents. "Refused" is never an error to show: before pairing it means not yet, and after it
 * means no session right now.
 */
class CageLink(private val store: Store, private val http: Http, private val newCode: () -> String = ::plainCode) {
    /** a few words kept on the watch */
    interface Store { operator fun get(k: String): String?; operator fun set(k: String, v: String?) }
    /** one web request: the answer's status and text. No connection is an exception. */
    fun interface Http { fun call(method: String, url: String, body: String?, type: String?, token: String?): Pair<Int, String> }

    val paired: Boolean get() = store["paired"] == "1"
    /** the letters to type on the phone, or null before the first try */
    val code: String? get() = store["code"]

    private var token: String? = null
    private var tokenUntil = 0L
    private var leaveAt = 0L

    /** one round of pairing; call it every [CageCore.OPEN_MS] while the letters show. True once the phone has let this watch in. */
    fun pair(now: Long): Boolean {
        if (paired) return true
        val made = store["codeAt"]?.toLongOrNull() ?: 0L
        if (code == null || now - made !in 0 until CODE_LIFE) { store["code"] = newCode(); store["codeAt"] = now.toString(); store["left"] = null; leaveAt = 0 }
        val t = token(now) ?: return false
        if (store["left"] != "1" && now >= leaveAt) {
            leaveAt = now + LEAVE_MS
            when (val s = http.call("POST", "$DB:commit", leave(code!!, store["uid"]!!), null, t).first) {
                200, 409 -> store["left"] = "1"
                401 -> token = null
                403 -> {} // the phone hasn't tapped Add a watch yet
                else -> throw IllegalStateException("HTTP $s")
            }
        }
        val (s, body) = look(now) ?: return false
        val was = store["before"]
        if (s != 200) { store["before"] = null; return false }
        // pairing again while the old pairing still answers: wait for the phone to say something new
        if (was != null && was == whoFor(body)) return false
        store["paired"] = "1"
        listOf("code", "codeAt", "left", "before").forEach { store[it] = null }
        return true
    }

    /** the phone's document, or null when there's no session for this watch */
    fun read(now: Long): CageCore.Feed? = look(now)?.takeIf { it.first == 200 }?.let { CageCore.parse(it.second) }

    /** the hits from earlier nights, as the phone wrote them; null when the phone keeps none for this watch. No connection is an exception. */
    fun past(now: Long): String? {
        val (s, body) = look(now, "past") ?: return null
        if (s != 200) return null
        val f = JSONObject(body).getJSONObject("fields")
        return if (f.optJSONObject("on")?.optBoolean("booleanValue") == true) f.optJSONObject("j")?.optString("stringValue")?.ifBlank { null } else null
    }

    /** shows new letters, for a phone that forgot this watch or to change who it's for */
    fun again(now: Long) {
        val was = try { look(now)?.takeIf { it.first == 200 }?.second?.let { whoFor(it) } } catch (e: Exception) { null }
        listOf("paired", "code", "codeAt", "left").forEach { store[it] = null }
        store["before"] = was
    }

    /** who the document is for and which session: adding a watch on the phone always starts a new one, even for the same hitters as before */
    private fun whoFor(body: String): String = try { JSONObject(body).getJSONObject("fields").let { f -> listOf("for", "sid").joinToString("|") { f.getJSONObject(it).getString("stringValue") } } } catch (e: Exception) { "" }

    private fun look(now: Long, what: String = "live"): Pair<Int, String>? {
        repeat(2) {
            val t = token(now) ?: return null
            val a = http.call("GET", "$DB/$what/${store["uid"]}", null, null, t)
            when (a.first) {
                200, 403, 404 -> return a
                401 -> token = null // the sign-in ran out early: once more with a fresh one
                else -> throw IllegalStateException("HTTP ${a.first}")
            }
        }
        return null
    }

    /** this watch's sign-in, made once and kept; its pass lasts an hour */
    private fun token(now: Long): String? {
        token?.let { if (now < tokenUntil) return it }
        val keep = store["refresh"]
        val (s, body) = if (keep != null) http.call("POST", "https://securetoken.googleapis.com/v1/token?key=$KEY", "grant_type=refresh_token&refresh_token=" + URLEncoder.encode(keep, "UTF-8"), "application/x-www-form-urlencoded", null)
            else http.call("POST", "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=$KEY", "{\"returnSecureToken\":true}", null, null)
        if (s != 200) {
            // the sign-in itself is gone (not a busy moment): start over as a new watch
            if (keep != null && s == 400 && GONE.any { it in body }) { listOf("refresh", "uid", "paired", "code", "codeAt", "left", "before").forEach { store[it] = null }; return null }
            throw IllegalStateException("HTTP $s")
        }
        val o = JSONObject(body)
        fun either(a: String, b: String) = o.optString(a).ifBlank { o.optString(b) }
        val id = either("idToken", "id_token"); val uid = either("localId", "user_id"); val refresh = either("refreshToken", "refresh_token")
        if (id.isBlank() || uid.isBlank()) throw IllegalStateException("no sign-in")
        store["uid"] = uid
        if (refresh.isNotBlank()) store["refresh"] = refresh
        token = id
        tokenUntil = now + ((either("expiresIn", "expires_in").toLongOrNull() ?: 3600L) - 60) * 1000
        return id
    }

    companion object {
        /** Cage Night's storage, the one the kids' pages use. The key is the same public one as in cagecards/src/kid.js, not a secret. */
        private const val PROJECT = "cagenight-cards"
        private const val KEY = "AIzaSyBUW4xdrFvCfzQE5Zh2CjoR2KzpWVo2bdc"
        private const val PATH = "projects/$PROJECT/databases/(default)/documents"
        const val DB = "https://firestore.googleapis.com/v1/$PATH"
        const val CODE_LIFE = 10 * 60_000L
        const val LEAVE_MS = 5_000L
        private val GONE = listOf("TOKEN_EXPIRED", "USER_NOT_FOUND", "USER_DISABLED", "INVALID_REFRESH_TOKEN")

        /** 8 letters and numbers with no I, L or O in them: on the watch's face those look like a 1 and a 0, which a code never has */
        fun plainCode(): String = generateSequence { WatchLog.newCode() }.first { c -> c.none { it in "ilo" } }

        /** leaves the letters for the phone: exactly who the watch is and when, and only if nobody has left the same ones */
        fun leave(code: String, uid: String): String =
            """{"writes":[{"update":{"name":"$PATH/wcode/$code","fields":{"u":{"stringValue":"$uid"}}},"updateTransforms":[{"fieldPath":"at","setToServerValue":"REQUEST_TIME"}],"currentDocument":{"exists":false}}]}"""
    }
}
