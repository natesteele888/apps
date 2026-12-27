package com.steele.dugout

import dadb.AdbStream
import dadb.Dadb
import okio.Buffer
import okio.BufferedSink
import okio.BufferedSource
import okio.Sink
import okio.Source
import okio.Timeout
import okio.buffer
import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

/** the install's decisions, against a pretend watch that answers the way it's told to */
class WatchPushTest {
    /** a pretend watch: what it says to a streamed install and to "pm install", and which version it ends up with */
    private class Watch(val stream: String, val pm: String, var version: Long = 0, val after: Long = 9, val df: String = "") : Dadb {
        val asked = mutableListOf<String>()
        val files = mutableMapOf<String, ByteArray>()
        override fun supportsFeature(feature: String) = feature == "cmd"
        override fun close() {}
        override fun open(destination: String): AdbStream {
            asked += destination
            if (destination == "sync:") return sync()
            if (destination.startsWith("exec:cmd package install")) { if (stream.startsWith("Success")) version = after; return stream(Buffer().writeUtf8(stream)) }
            val cmd = destination.removePrefix("shell,v2,raw:")
            val say = when {
                cmd.startsWith("pm install") -> { if ("Success" in pm) version = after; pm }
                cmd.startsWith("rm -f ") -> { files.remove(cmd.removePrefix("rm -f ")); "" }
                cmd.startsWith("dumpsys") -> if (version > 0) "  versionCode=$version minSdk=25\n" else "Unable to find package"
                cmd.endsWith("product.model") -> "OLD-WATCH\n"
                cmd.endsWith("version.release") -> "8.0.0\n"
                cmd.endsWith("version.sdk") -> "26\n"
                cmd.startsWith("df") -> df
                else -> ""
            }
            val b = say.toByteArray()
            return stream(Buffer().writeByte(1).writeIntLe(b.size).write(b).writeByte(3).writeIntLe(1).writeByte(0))
        }
        private fun stream(says: Buffer, hears: Buffer = Buffer()) = object : AdbStream {
            override val source: BufferedSource = says
            override val sink: BufferedSink = hears
            override fun close() {}
        }
        /** adb's file copy: SEND path,mode, then DATA blocks, then DONE, answered with OKAY */
        private fun sync(): AdbStream {
            val heard = Buffer()
            val answer = object : Source {
                var told = false
                override fun read(sink: Buffer, byteCount: Long): Long {
                    if (told) return -1
                    told = true
                    val b = heard.clone(); check(b.readUtf8(4) == "SEND")
                    val path = b.readUtf8(b.readIntLe().toLong()).substringBefore(","); val data = Buffer()
                    while (b.readUtf8(4) == "DATA") data.write(b, b.readIntLe().toLong())
                    files[path] = data.readByteArray()
                    sink.writeUtf8("OKAY").writeIntLe(0); return 8
                }
                override fun timeout() = Timeout.NONE
                override fun close() {}
            }
            val into = object : Sink {
                override fun write(source: Buffer, byteCount: Long) = heard.write(source, byteCount)
                override fun flush() {}
                override fun timeout() = Timeout.NONE
                override fun close() {}
            }
            return object : AdbStream { override val source = answer.buffer(); override val sink = into.buffer(); override fun close() {} }
        }
    }

    private val bytes = ByteArray(150_000) { (it * 7).toByte() }
    private val apk = File.createTempFile("app", ".apk").apply { writeBytes(bytes); deleteOnExit() }
    private fun go(w: Watch, sdk: Int, sent: (Int) -> Unit = {}) = WatchPush.install(w, apk, "com.example.app", 9, sdk, sent)

    @Test fun anOldWatchGetsACopyFirst() {
        val w = Watch(stream = "", pm = "\tpkg: /data/local/tmp/dugout-install.apk\nSuccess\n")
        val pcts = mutableListOf<Int>()
        val tries = go(w, 26) { pcts += it }
        assertEquals(listOf(WatchPush.Try("copy", null)), tries)
        assertFalse("never streamed", w.asked.any { it.startsWith("exec:") })
        assertTrue("the copy is cleaned up", w.files.isEmpty())
        assertEquals(100, pcts.last()); assertEquals(pcts.sorted(), pcts)
        assertFalse(w.asked.any { "uninstall" in it })
    }

    @Test fun theCopyIsTheWholeApp() {
        val w = Watch(stream = "", pm = "")
        w.push(okio.Buffer().write(bytes), "/data/local/tmp/x.apk", 33188, 0)
        assertArrayEquals(bytes, w.files["/data/local/tmp/x.apk"])
    }

    @Test fun aBlankAnswerTriesTheOtherWay() {
        assertEquals(listOf(WatchPush.Try("stream", "no answer"), WatchPush.Try("copy", null)), go(Watch(stream = "", pm = "Success\n"), 34))
        assertEquals(listOf(WatchPush.Try("copy", "no answer, code 0"), WatchPush.Try("stream", null)), go(Watch(stream = "Success\n", pm = ""), 26))
    }

    @Test fun aBlankAnswerThatWorkedCounts() {
        assertEquals(listOf(WatchPush.Try("copy", null)), go(Watch(stream = "", pm = "", version = 9), 26))
    }

    @Test fun aClearNoIsNotAskedTwice() {
        val tries = go(Watch(stream = "Success\n", pm = "Failure [INSTALL_FAILED_UPDATE_INCOMPATIBLE: Package com.example.app signatures do not match]\n"), 26)
        assertEquals(1, tries.size)
        val m = WatchPush.explain("Steele Family", WatchPush.about(Watch("", "")), tries)
        assertTrue(m, "different key" in m && "Nothing was removed" in m && "INSTALL_FAILED_UPDATE_INCOMPATIBLE" in m)
    }

    @Test fun theMessageIsNeverBlank() {
        val w = Watch(stream = "", pm = "", df = "Filesystem     1K-blocks    Used Available Use% Mounted on\n/dev/block/dm-0  2300000 1900000    400000  83% /data\n")
        val m = WatchPush.explain("Steele Family", WatchPush.about(w), go(w, 26))
        assertEquals("""The watch didn't take Steele Family.

Watch: OLD-WATCH, Android 8.0.0, 390 MB free

What the watch said:
1. Copied, then installed: no answer, code 0
2. Sent straight in: no answer""", m)
        val none = WatchPush.explain("Steele Family", WatchPush.About("", "", 0, ""), emptyList())
        assertTrue(none, "didn't say what it is" in none && "nothing" in none)
        val full = WatchPush.explain("Steele Family", WatchPush.about(w), listOf(WatchPush.Try("copy", "couldn't copy the app over: write failed: No space left on device")))
        assertTrue(full, full.startsWith("The watch is out of space"))
    }

    @Test fun freeSpace() {
        assertEquals("1.5 GB", WatchPush.free("Filesystem 1K-blocks Used Available Use% Mounted on\n/dev/x 4000000 100 1572864 5% /data"))
        assertEquals("", WatchPush.free("")); assertEquals("", WatchPush.free("df: /data: Permission denied"))
    }
}
