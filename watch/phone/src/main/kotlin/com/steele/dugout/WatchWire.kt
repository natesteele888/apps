package com.steele.dugout

import dadb.AdbKeyPair
import dadb.Dadb
import java.io.DataInputStream
import java.io.IOException
import java.io.OutputStream
import java.net.InetAddress
import java.net.InetSocketAddress
import java.net.ServerSocket
import java.net.Socket
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.LinkedBlockingQueue
import java.util.concurrent.Semaphore
import kotlin.concurrent.thread

/**
 * Sits between the dadb library and the watch, inside this phone, and puts right two things an old watch needs:
 *
 *  - **The checksum.** Every adb message carries one. dadb (2.0.0) adds up its whole buffer instead of just the part it
 *    sends, so any message shorter than an earlier one has the wrong sum. Android 9 and newer don't look; a watch on
 *    Android 8 or older, like the Huawei Watch 2, drops the connection. That's why sending an app to one always failed.
 *  - **Taking turns.** adb sends the next piece only after the other side says it took the last one. dadb doesn't wait,
 *    which an old watch with little memory can't be relied on to put up with.
 *
 * Nothing leaves the phone but the connection to the watch itself: the inside end only listens on the phone's own address.
 */
class WatchWire(private val host: String, private val port: Int) : AutoCloseable {
    private val inside = ServerSocket(0, 4, InetAddress.getByName("127.0.0.1"))
    private val open = mutableSetOf<Socket>()
    /** how many bytes of what's being sent the watch has taken so far */
    @Volatile var onSent: ((Long) -> Unit)? = null

    init {
        thread(isDaemon = true, name = "watch-wire") {
            try { while (true) { val s = inside.accept(); thread(isDaemon = true) { join(s) } } } catch (e: IOException) { /* closed */ }
        }
    }

    /** the watch, through this wire; [quietMs] is how long it may go without a word */
    fun dadb(key: AdbKeyPair?, quietMs: Int): Dadb = Dadb.create("127.0.0.1", inside.localPort, key, CONNECT_MS + 2_000, quietMs)

    private class Message(val head: ByteBuffer, val body: ByteArray) {
        val command get() = head.getInt(0)
        val from get() = head.getInt(4)
        val to get() = head.getInt(8)
    }
    private fun read(from: DataInputStream): Message {
        val head = ByteArray(24).also { from.readFully(it) }.let { ByteBuffer.wrap(it).order(ByteOrder.LITTLE_ENDIAN) }
        val size = head.getInt(12)
        if (size !in 0..MOST) throw IOException("not an adb message")
        return Message(head, ByteArray(size).also { from.readFully(it) })
    }
    private fun write(to: OutputStream, m: Message) { to.write(m.head.array()); to.write(m.body); to.flush() }

    private fun join(app: Socket) {
        val watch = Socket()
        synchronized(open) { open += app; open += watch }
        val shut = { try { app.close() } catch (e: IOException) { }; try { watch.close() } catch (e: IOException) { } }
        val turns = ConcurrentHashMap<Int, Semaphore>()
        fun turn(stream: Int) = turns.getOrPut(stream) { Semaphore(0) }
        val waiting = LinkedBlockingQueue<Message>()
        val end = Message(ByteBuffer.allocate(24), ByteArray(0))
        try {
            watch.connect(InetSocketAddress(host, port), CONNECT_MS)
            watch.tcpNoDelay = true; app.tcpNoDelay = true
            // from the watch: passed on as it is, noting whose turn it is
            thread(isDaemon = true) {
                try {
                    val from = DataInputStream(watch.getInputStream().buffered()); val to = app.getOutputStream()
                    while (true) {
                        val m = read(from)
                        if (m.command == OKAY) turn(m.to).release() else if (m.command == CLSE) turn(m.to).release(FREE)
                        write(to, m)
                    }
                } catch (e: IOException) { } finally { shut(); turns.values.forEach { it.release(FREE) }; waiting += end }
            }
            // to the watch: one piece at a time, each with the right sum
            thread(isDaemon = true) {
                try {
                    val to = watch.getOutputStream(); var sent = 0L
                    while (true) {
                        val m = waiting.take()
                        if (m === end) break
                        if (m.command == OPEN) sent = 0
                        if (m.command == WRTE && m.body.isEmpty()) continue // dadb sends empty ones too, and the watch has no use for them
                        if (m.command == WRTE) turn(m.from).acquire()
                        m.head.putInt(16, m.body.sumOf { it.toInt() and 0xFF })
                        write(to, m)
                        if (m.command == WRTE) { sent += m.body.size; onSent?.invoke(sent) }
                    }
                } catch (e: IOException) { } finally { shut() }
            }
            // what the app wants to send waits here, so a watch that takes its time never looks stuck to dadb
            val from = DataInputStream(app.getInputStream().buffered())
            while (true) waiting += read(from)
        } catch (e: IOException) { } finally { if (!watch.isConnected) shut(); waiting += end; synchronized(open) { open -= app; open -= watch } }
    }

    override fun close() {
        try { inside.close() } catch (e: IOException) { }
        synchronized(open) { open.toList() }.forEach { try { it.close() } catch (e: IOException) { } }
    }

    private companion object {
        const val CONNECT_MS = 8_000
        const val MOST = 16 * 1024 * 1024
        const val FREE = 1_000_000
        const val OPEN = 0x4e45504f
        const val OKAY = 0x59414b4f
        const val CLSE = 0x45534c43
        const val WRTE = 0x45545257
    }
}
