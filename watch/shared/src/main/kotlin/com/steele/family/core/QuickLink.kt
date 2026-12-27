package com.steele.family.core

import org.json.JSONObject
import java.net.URLEncoder

/**
 * This watch's line to the league's numbers. The watch signs in without a name, shows 8 letters and leaves them for the
 * phone; Nathan types them on the phone's Quick Look page (On your watch), and the Dashboard's rules then let this one
 * watch read one document, the totals. It can read nothing else, and Remove on the phone shuts it out at once.
 */
class QuickLink(private val store: CageLink.Store, private val http: CageLink.Http, private val newCode: () -> String = { CageLink.plainCode() }) {
    /** Letters: type them on the phone. Waiting: let in, and no numbers saved yet. Ready: [numbers] is the newest copy. */
    enum class State { Letters, Waiting, Ready }

    val code: String? get() = store["code"]
    /** the last copy this watch saw, for opening with no signal; null until it's let in */
    val numbers: QuickCore.Numbers? get() = if (store["in"] == "1") QuickCore.parse(store["last"]) else null
    val state: State get() = if (store["in"] != "1") State.Letters else if (numbers == null) State.Waiting else State.Ready

    private var token: String? = null
    private var tokenUntil = 0L
    private var leaveAt = 0L

    /** one round: call it every few seconds while the letters show, every minute after. No connection is an exception. */
    fun round(now: Long): State {
        if (store["in"] != "1") leaveLetters(now)
        val (status, body) = get(now) ?: return state
        when (status) {
            200 -> { letIn(); store["last"] = words(body) ?: store["last"] }
            404 -> letIn()
            // taken off on the phone: the league's numbers go, and new letters come up
            403 -> if (store["in"] == "1") { forget(); leaveLetters(now) }
        }
        return state
    }

    private fun letIn() { store["in"] = "1"; listOf("code", "codeAt", "left").forEach { store[it] = null } }
    private fun forget() { listOf("in", "last", "code", "codeAt", "left").forEach { store[it] = null }; leaveAt = 0 }

    private fun leaveLetters(now: Long) {
        val made = store["codeAt"]?.toLongOrNull() ?: 0L
        if (code == null || now - made !in 0 until CODE_LIFE) { store["code"] = newCode(); store["codeAt"] = now.toString(); store["left"] = null; leaveAt = 0 }
        val t = token(now) ?: return
        if (store["left"] == "1" || now < leaveAt) return
        leaveAt = now + LEAVE_MS
        when (val s = http.call("POST", "$DB:commit", leave(code!!, store["uid"]!!), null, t).first) {
            200 -> store["left"] = "1"
            409 -> { store["code"] = null; leaveAt = 0 } // somebody else's letters, one in a trillion: new ones next round
            401 -> token = null
            403 -> {} // Add a watch hasn't been tapped on the phone yet
            else -> throw IllegalStateException("HTTP $s")
        }
    }

    private fun get(now: Long): Pair<Int, String>? {
        repeat(2) {
            val t = token(now) ?: return null
            val a = http.call("GET", "$DB/lybs_crossbar_live/watch", null, null, t)
            when (a.first) { 200, 403, 404 -> return a; 401 -> token = null; else -> throw IllegalStateException("HTTP ${a.first}") }
        }
        return null
    }
    private fun words(body: String): String? =
        try { JSONObject(body).getJSONObject("fields").getJSONObject("json").getString("stringValue").takeIf { QuickCore.parse(it) != null } } catch (e: Exception) { null }

    /** this watch's sign-in, made once and kept; its pass lasts an hour */
    private fun token(now: Long): String? {
        token?.let { if (now < tokenUntil) return it }
        val keep = store["refresh"]
        val (s, body) = if (keep != null) http.call("POST", "https://securetoken.googleapis.com/v1/token?key=$KEY", "grant_type=refresh_token&refresh_token=" + URLEncoder.encode(keep, "UTF-8"), "application/x-www-form-urlencoded", null)
            else http.call("POST", "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=$KEY", "{\"returnSecureToken\":true}", null, null)
        if (s != 200) {
            // the sign-in itself is gone (not a busy moment): start over as a new watch
            if (keep != null && s == 400 && GONE.any { it in body }) { forget(); store["refresh"] = null; store["uid"] = null; return null }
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
        /** the LYBS Dashboard's storage. The key is the public one in the Dashboard's own page (shared/firebase-init.js), not a secret. */
        private const val PROJECT = "lybs-dashboard"
        private const val KEY = "AIzaSyAnFzm4QNqrEtre71SbTjG45w0SlLQ-8QA"
        private const val PATH = "projects/$PROJECT/databases/(default)/documents"
        const val DB = "https://firestore.googleapis.com/v1/$PATH"
        const val CODE_LIFE = 10 * 60_000L
        const val LEAVE_MS = 4_000L
        private val GONE = listOf("TOKEN_EXPIRED", "USER_NOT_FOUND", "USER_DISABLED", "INVALID_REFRESH_TOKEN")

        /** who this watch is and when, and only if nobody has left the same letters */
        fun leave(code: String, uid: String): String =
            """{"writes":[{"update":{"name":"$PATH/lybs_watch_codes/$code","fields":{"u":{"stringValue":"$uid"}}},"updateTransforms":[{"fieldPath":"at","setToServerValue":"REQUEST_TIME"}],"currentDocument":{"exists":false}}]}"""
    }
}
