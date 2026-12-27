package com.steele.dugout

import dadb.AdbKeyPair
import dadb.Dadb
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Assume.assumeTrue
import org.junit.Test
import java.io.File

/**
 * Puts the real Steele Family watch app on a real (emulated) old watch, both ways, with the code the phone uses. Only
 * runs where .github/workflows/dugout-screen.yml has started one: WATCH_APK is the app and WATCH_VERSION its version.
 */
class OldWatchInstallTest {
    private val apk = System.getenv("WATCH_APK")?.let { File(it) }
    private val version = System.getenv("WATCH_VERSION")?.toLongOrNull() ?: 0L
    private val pkg = "com.steele.family"
    private val wire = WatchWire("127.0.0.1", 5555)
    private fun watch() = wire.dadb(AdbKeyPair.readDefault(), 8 * 60_000)
    @After fun hangUp() = wire.close()

    /** the way it was, for the record: what the watch does with dadb straight on */
    @Test fun straightOn() {
        assumeTrue(apk?.exists() == true)
        val said = try { Dadb.create("127.0.0.1", 5555, AdbKeyPair.readDefault(), 8_000, 60_000).use { it.install(apk!!, "-r").toString() } } catch (e: Exception) { e.toString() }
        println("OLDWATCH without the wire: $said")
    }

    @Test fun installsBothWays() {
        assumeTrue(apk?.exists() == true)
        watch().use { d ->
            val about = WatchPush.about(d)
            println("OLDWATCH ${about.line} (sdk ${about.sdk})")
            assertTrue(about.sdk > 0 && about.free.isNotEmpty())
            // what this watch would really get, then the other way round
            for (sdk in listOf(about.sdk, if (about.sdk < 28) 34 else 26)) {
                d.shell("pm uninstall $pkg")
                assertEquals(0L, WatchPush.version(d, pkg))
                val t0 = System.currentTimeMillis()
                val tries = WatchPush.install(d, apk!!, pkg, version, sdk)
                println("OLDWATCH tries=$tries in ${System.currentTimeMillis() - t0} ms")
                assertNull(WatchPush.explain("Steele Family", about, tries), tries.last().answer)
                assertEquals(version, WatchPush.version(d, pkg))
            }
            // over the top of itself, as an update does
            assertNull(WatchPush.install(d, apk!!, pkg, version, about.sdk).last().answer)
            assertEquals("the copy is cleaned up", "", d.shell("ls /data/local/tmp | grep dugout").output.trim())
        }
    }

    @Test fun aBadFileSaysWhy() {
        assumeTrue(apk?.exists() == true)
        val junk = File.createTempFile("junk", ".apk").apply { writeBytes(ByteArray(4096) { (it * 31).toByte() }); deleteOnExit() }
        watch().use { d ->
            for (sdk in listOf(26, 34)) {
                val tries = WatchPush.install(d, junk, "com.steele.nothere", 1, sdk)
                println("OLDWATCH junk: $tries")
                assertTrue(tries.last().answer!!.isNotBlank())
            }
        }
    }
}
