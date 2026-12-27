package com.steele.dugout

import dadb.Dadb
import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.ByteArrayOutputStream
import java.io.DataInputStream
import java.io.File
import java.net.InetAddress
import java.net.ServerSocket
import java.nio.ByteBuffer
import java.nio.ByteOrder
import kotlin.concurrent.thread

/** a pretend watch as strict as Android 8's: a wrong checksum, or a piece sent out of turn, and it hangs up */
class WatchWireTest {
    private class StrictWatch : AutoCloseable {
        val server = ServerSocket(0, 4, InetAddress.getByName("127.0.0.1"))
        var complaint: String? = null
        val files = mutableMapOf<String, ByteArray>()
        var version = 0L
        init { thread(isDaemon = true) { try { while (true) { val s = server.accept(); thread(isDaemon = true) { try { s.use { talk(DataInputStream(it.getInputStream().buffered()), it.getOutputStream()) } } catch (e: Exception) { } } } } catch (e: Exception) { } } }
        override fun close() = server.close()
        private fun talk(from: DataInputStream, to: java.io.OutputStream) {
            fun say(cmd: String, a: Int, b: Int, body: ByteArray = ByteArray(0)) {
                val c = ByteBuffer.wrap(cmd.toByteArray()).order(ByteOrder.LITTLE_ENDIAN).getInt()
                to.write(ByteBuffer.allocate(24).order(ByteOrder.LITTLE_ENDIAN).putInt(c).putInt(a).putInt(b).putInt(body.size).putInt(body.sumOf { it.toInt() and 0xFF }).putInt(c.inv()).array() + body); to.flush()
            }
            val syncs = mutableMapOf<Int, ByteArrayOutputStream>()
            while (true) {
                val h = ByteArray(24).also { from.readFully(it) }.let { ByteBuffer.wrap(it).order(ByteOrder.LITTLE_ENDIAN) }
                val cmd = String(h.array(), 0, 4); val id = h.getInt(4)
                val body = ByteArray(h.getInt(12)).also { from.readFully(it) }
                if (h.getInt(16) != body.sumOf { it.toInt() and 0xFF }) { complaint = "wrong checksum on $cmd"; return }
                when (cmd) {
                    "CNXN" -> say("CNXN", 0x01000000, 256 * 1024, "device::ro.product.model=OLD;features=cmd,shell_v2".toByteArray())
                    "OPEN" -> {
                        val what = String(body).trimEnd('\u0000')
                        say("OKAY", id, id)
                        if (what == "sync:") { syncs[id] = ByteArrayOutputStream(); continue }
                        val out = when {
                            what.contains("pm install") -> { version = 9; "\tpkg: x\nSuccess\n" }
                            what.contains("dumpsys") -> if (version > 0) "versionCode=$version" else "none"
                            what.contains("rm -f ") -> { files["was"] = files.remove(what.substringAfter("rm -f ")) ?: ByteArray(0); "" }
                            else -> ""
                        }.toByteArray()
                        say("WRTE", id, id, ByteBuffer.allocate(out.size + 11).order(ByteOrder.LITTLE_ENDIAN).put(1).putInt(out.size).put(out).put(3).putInt(1).put(0).array())
                        say("CLSE", id, id)
                    }
                    "WRTE" -> {
                        // a slow old watch: the next piece may only come once it has said it took this one
                        Thread.sleep(1)
                        if (from.available() >= 24) { from.mark(24); val next = ByteArray(24).also { from.readFully(it) }; from.reset(); if (String(next, 0, 4) == "WRTE") { complaint = "didn't wait its turn"; return } }
                        val got = syncs.getValue(id).apply { write(body) }.toByteArray()
                        say("OKAY", id, id)
                        file(got)?.let { (path, data) -> files[path] = data; syncs[id] = ByteArrayOutputStream(); say("WRTE", id, id, "OKAY".toByteArray() + ByteArray(4)) }
                    }
                }
            }
        }
        /** the whole file once DONE has arrived */
        private fun file(b: ByteArray): Pair<String, ByteArray>? {
            val r = ByteBuffer.wrap(b).order(ByteOrder.LITTLE_ENDIAN); val data = ByteArrayOutputStream(); var path = ""
            while (r.remaining() >= 8) {
                val id = String(ByteArray(4).also { r.get(it) }); val n = r.getInt()
                if (id == "DONE") return path to data.toByteArray()
                if (id == "QUIT" || r.remaining() < n) return null
                val part = ByteArray(n).also { r.get(it) }
                if (id == "SEND") path = String(part).substringBefore(",") else data.write(part)
            }
            return null
        }
    }

    private val bytes = ByteArray(700_001) { (it * 31 + it / 257).toByte() }
    private val apk = File.createTempFile("app", ".apk").apply { writeBytes(bytes); deleteOnExit() }

    @Test fun withoutTheWireAnOldWatchHangsUp() {
        StrictWatch().use { w ->
            val said = Dadb.create("127.0.0.1", w.server.localPort, null, 2_000, 5_000).use { WatchPush.install(it, apk, "com.example.app", 9, 26) }
            assertNotNull(said.last().answer); assertNotNull(w.complaint)
        }
    }

    @Test fun withItTheAppGoesOverWhole() {
        StrictWatch().use { w ->
            WatchWire("127.0.0.1", w.server.localPort).use { wire ->
                val sent = mutableListOf<Long>(); var most = 0L
                wire.onSent = { sent += it; most = maxOf(most, it) }
                wire.dadb(null, 20_000).use { d ->
                    assertEquals(listOf(WatchPush.Try("copy", null)), WatchPush.install(d, apk, "com.example.app", 9, 26))
                    assertEquals(9L, WatchPush.version(d, "com.example.app"))
                }
                assertNull(w.complaint); assertArrayEquals(bytes, w.files["was"])
                assertTrue("$most", most >= bytes.size); assertTrue(sent.size > 10)
            }
        }
    }

    @Test fun noWatchThere() {
        val gone = ServerSocket(0).let { val p = it.localPort; it.close(); p }
        val t0 = System.currentTimeMillis()
        WatchWire("127.0.0.1", gone).use { wire ->
            try { wire.dadb(null, 5_000).use { it.shell("ls") }; throw AssertionError("no watch, no error") } catch (e: java.io.IOException) { }
        }
        assertTrue(System.currentTimeMillis() - t0 < 4_000)
    }
}
