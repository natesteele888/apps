package com.steele.dugout

import dadb.Dadb
import dadb.InstallResult
import dadb.SyncResult
import okio.Buffer
import okio.ForwardingSource
import okio.source
import java.io.File

/**
 * The part of the watch install that talks to the watch. Nothing here is Android's own, so the same code is tested
 * from a computer against watch emulators as old as Android 7 (OldWatchInstallTest).
 *
 * There are two ways to send an app over, and a watch can turn down either one, so when the first gets no clear answer
 * the other is tried:
 *  - **stream**: the app goes straight into the watch's installer ("cmd package install -S"). It's what newer watches like.
 *  - **copy**: the app is copied to the watch first, installed from there ("pm install"), and the copy is deleted. Watches
 *    before Android 9, like the Huawei Watch 2, get this one first: streaming to one got no answer at all.
 * Nothing is ever uninstalled from the watch.
 */
object WatchPush {
    /** what the watch says about itself, for a message someone can read out */
    data class About(val model: String, val android: String, val sdk: Int, val free: String) {
        val line: String get() = listOf(model, if (android.isEmpty()) "" else "Android $android", if (free.isEmpty()) "" else "$free free").filter { it.isNotEmpty() }.joinToString(", ")
    }
    /** one try: which way, and the watch's whole answer (null when it said yes) */
    data class Try(val way: String, val answer: String?)

    private const val COPY = "/data/local/tmp/dugout-install.apk"
    private const val NEW_ENOUGH_TO_STREAM = 28

    fun about(d: Dadb): About {
        fun ask(cmd: String) = try { d.shell(cmd).output.trim() } catch (e: Exception) { "" }
        return About(ask("getprop ro.product.model").take(40), ask("getprop ro.build.version.release").take(12), ask("getprop ro.build.version.sdk").toIntOrNull() ?: 0, free(ask("df -k /data")))
    }

    /** the free space in what `df -k` prints: the number under "Available" */
    fun free(df: String): String {
        val rows = df.lines().map { it.trim().split(Regex("\\s+")) }
        val at = rows.firstOrNull()?.indexOfFirst { it.startsWith("Avail") || it == "Free" } ?: -1
        val kb = rows.getOrNull(1)?.getOrNull(at)?.toLongOrNull() ?: return ""
        return if (kb >= 1024 * 1024) String.format(java.util.Locale.US, "%.1f GB", kb / 1024.0 / 1024) else "${kb / 1024} MB"
    }

    /** an app's version on the watch, or 0 when it isn't there */
    fun version(d: Dadb, pkg: String): Long =
        Regex("versionCode=(\\d+)").find(d.shell("dumpsys package $pkg").allOutput)?.groupValues?.get(1)?.toLongOrNull() ?: 0L

    /** sends the app over. The tries come back in order; it worked when the last one has no answer to explain. */
    fun install(d: Dadb, apk: File, pkg: String, version: Long, sdk: Int, sent: (Int) -> Unit = {}): List<Try> {
        val ways = listOf("stream" to { stream(d, apk, sent) }, "copy" to { copy(d, apk, sent) }).let { if (sdk < NEW_ENOUGH_TO_STREAM) it.reversed() else it }
        val tries = mutableListOf<Try>()
        for ((name, go) in ways) {
            val said = try { go() } catch (e: Exception) { "the connection stopped (${e.message ?: e.javaClass.simpleName})" }
            // a watch that says nothing may still have done it, so look before believing a no
            val there = said == null || try { version(d, pkg) == version } catch (e: Exception) { false }
            tries += Try(name, if (there) null else said!!.trim().ifEmpty { "no answer" })
            // a clear reason from the watch's installer would be the same the other way
            if (there || said!!.contains("INSTALL_")) break
        }
        return tries
    }

    private fun stream(d: Dadb, apk: File, sent: (Int) -> Unit): String? =
        when (val r = counted(apk, sent).use { d.install(it, apk.length(), "-r") }) { is InstallResult.Failure -> r.reason; InstallResult.Success -> null }

    private fun copy(d: Dadb, apk: File, sent: (Int) -> Unit): String? {
        try {
            val pushed = counted(apk, sent).use { d.push(it, COPY, FILE_MODE, System.currentTimeMillis()) }
            if (pushed is SyncResult.Failure) return "couldn't copy the app over: " + pushed.reason.ifBlank { "no reason given" }
            val r = d.shell("pm install -r $COPY")
            // older watches print the file's path first, then the result on a line of its own
            return if (r.allOutput.lines().any { it.trim() == "Success" }) null else r.allOutput.trim().ifEmpty { "no answer, code ${r.exitCode}" }
        } finally {
            try { d.shell("rm -f $COPY") } catch (e: Exception) { }
        }
    }

    /** the app's bytes, telling [sent] how far along they are in percent */
    private fun counted(apk: File, sent: (Int) -> Unit) = object : ForwardingSource(apk.source()) {
        private val all = apk.length().coerceAtLeast(1)
        private var gone = 0L
        private var shown = -1
        override fun read(sink: Buffer, byteCount: Long): Long {
            val n = super.read(sink, byteCount)
            if (n > 0) { gone += n; val pct = (gone * 100 / all).toInt(); if (pct != shown) { shown = pct; sent(pct) } }
            return n
        }
    }

    /** why it didn't go on, in plain words first, then everything the watch said. Never empty. */
    fun explain(label: String, about: About, tries: List<Try>): String {
        val all = tries.joinToString(" ") { it.answer.orEmpty() }
        val why = when {
            "UPDATE_INCOMPATIBLE" in all || "SHARED_USER_INCOMPATIBLE" in all || "signatures do not match" in all ->
                "The watch has an older $label that was made with a different key, so the new one can't go over it. Nothing was removed. To switch, uninstall $label on the watch yourself, then try again here."
            "INSUFFICIENT_STORAGE" in all || "No space left" in all || "not enough space" in all -> "The watch is out of space. Remove an app or some music on the watch, then try again."
            "OLDER_SDK" in all -> "This watch's Android is too old for $label."
            "VERSION_DOWNGRADE" in all -> "The watch already has a newer $label."
            "INSTALL_FAILED_USER_RESTRICTED" in all || "VERIFICATION" in all || "INSTALL_FAILED_ABORTED" in all -> "The watch blocked the install. Look at the watch for a question to answer, then try again."
            "the connection stopped" in all -> "The watch stopped answering partway. Put it on its charger with the screen on, close to the Wi-Fi, then try again."
            else -> "The watch didn't take $label."
        }
        val said = tries.mapIndexed { i, t -> "${i + 1}. ${if (t.way == "copy") "Copied, then installed" else "Sent straight in"}: ${t.answer ?: "worked"}" }
        return "$why\n\nWatch: ${about.line.ifEmpty { "it didn't say what it is" }}\n\nWhat the watch said:\n${said.joinToString("\n").ifEmpty { "nothing" }}".take(1500)
    }

    /** a plain file that everyone may read (0644), as adb writes it */
    private const val FILE_MODE = 33188
}
