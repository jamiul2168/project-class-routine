package com.tgdl.app

import android.Manifest
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.pm.ServiceInfo
import android.os.Build
import android.net.Uri
import android.os.Environment
import android.os.IBinder
import android.os.PowerManager
import android.os.SystemClock
import android.provider.MediaStore
import android.webkit.CookieManager
import android.webkit.URLUtil
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.CopyOnWriteArrayList

/** One link download. The part already received is the file [UrlEngine.part]. */
class UrlDl(val id: Long, val key: String) {
    @Volatile var url = ""
    @Volatile var name = ""
    @Volatile var mime = ""
    @Volatile var size = 0L
    @Volatile var done = 0L
    @Volatile var speed = 0L
    @Volatile var paused = false
    /** Cancelled by the user but the downloaded part is kept: shown as "Stopped", can be resumed or removed. */
    @Volatile var stopped = false
    @Volatile var error = ""
    /** Address of the saved file in Downloads; not empty = finished. */
    @Volatile var saved = ""
    @Volatile var running = false
    /** 0..99 while video and sound are being joined, -1 otherwise. */
    @Volatile var merge = -1
    /** Why the last try failed, shown while retrying. */
    @Volatile var why = ""
    /** YouTube download: the video page address and the chosen quality label (the stream addresses are read again on every start, they expire). Empty = normal link. */
    @Volatile var yt = ""
    @Volatile var ytLabel = ""
    /** Facebook / TikTok quality: "v:best", "v:720", "a:m4a", "a:192" (MP3 kbps). */
    @Volatile var q = ""
    /** Changes on every start / pause / cancel, so an old thread knows it must stop. */
    @Volatile var run = 0
    var retries = 0
    var retryAt = 0L
    var lastBytes = -1L
}

private class Stop(msg: String) : Exception(msg)

/** The app's own downloader for links: queue, pause / resume, order, auto retry. */
object UrlEngine {
    val items = CopyOnWriteArrayList<UrlDl>()
    private var loaded = false

    private fun prefs(c: Context) = c.getSharedPreferences("urldl", Context.MODE_PRIVATE)
    fun part(c: Context, i: UrlDl) = File(c.getExternalFilesDir(null) ?: c.filesDir, "url_" + i.id + ".part")
    /** YouTube downloads keep the sound in a second part file. */
    fun audioPart(c: Context, i: UrlDl) = File(part(c, i).path + ".audio")
    private fun have(c: Context, i: UrlDl) = part(c, i).length() + (if (i.yt.isNotEmpty()) audioPart(c, i).length() else 0L)

    @Synchronized
    fun load(c: Context) {
        if (loaded) return
        loaded = true
        try {
            val arr = JSONArray(prefs(c).getString("list", "[]"))
            for (n in 0 until arr.length()) {
                val j = arr.getJSONObject(n)
                items.add(UrlDl(j.getLong("id"), j.getString("key")).apply {
                    url = j.getString("url"); name = j.getString("name"); mime = j.optString("mime")
                    size = j.optLong("size"); paused = j.optBoolean("paused"); stopped = j.optBoolean("stopped"); error = j.optString("error")
                    saved = j.optString("saved")
                    yt = j.optString("yt"); ytLabel = j.optString("ytl"); q = j.optString("q")
                    done = if (saved.isEmpty()) have(c, this) else size
                })
            }
        } catch (_: Throwable) { }
    }

    @Synchronized
    fun save(c: Context) {
        val arr = JSONArray()
        items.forEach {
            arr.put(
                JSONObject().put("id", it.id).put("key", it.key).put("url", it.url).put("name", it.name)
                    .put("mime", it.mime).put("size", it.size).put("paused", it.paused).put("stopped", it.stopped).put("error", it.error)
                    .put("saved", it.saved).put("yt", it.yt).put("ytl", it.ytLabel).put("q", it.q)
            )
        }
        prefs(c).edit().putString("list", arr.toString()).apply()
    }

    /** The same file from a fresh link (new expiry / mac) has the same key, so it goes on from where it stopped. */
    private fun keyOf(url: String): String = try {
        val u = Uri.parse(url)
        u.host.orEmpty() + u.path.orEmpty() + u.queryParameterNames.filter { it != "expiry" && it != "mac" && it != "dl" }
            .sorted().joinToString("&", "?") { it + "=" + u.getQueryParameter(it) }
    } catch (_: Throwable) {
        url
    }

    /**
     * Without the notification permission / with notifications switched off the progress notification never shows.
     * Android 13+: ask again (once more than the first-run ask, the system shows the dialog unless it was refused twice);
     * otherwise tell the user where to turn it on.
     */
    private fun ensureNotifications(context: Context) {
        val a = context as? android.app.Activity ?: return
        val nm = a.getSystemService(NotificationManager::class.java)
        val granted = Build.VERSION.SDK_INT < 33 ||
            a.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED
        if (granted && nm.areNotificationsEnabled()) return
        val p = prefs(a)
        if (!granted && !p.getBoolean("asked_post", false)) {
            p.edit().putBoolean("asked_post", true).apply()
            try { a.requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), 3) } catch (_: Throwable) { }
            return
        }
        Tg.toast("Notifications are off, so download progress is hidden. Turn them on in phone Settings > Apps > MovieDen > Notifications.")
    }

    /** Google Drive / Dropbox "share" addresses are web pages; turn them into the address that sends the file itself. */
    fun directUrl(raw: String): String = try {
        val u = Uri.parse(raw)
        val host = u.host.orEmpty().lowercase()
        val path = u.path.orEmpty()
        if (host == "drive.google.com" && !path.startsWith("/drive/folders")) {
            val id = Regex("/file/d/([A-Za-z0-9_-]{10,})").find(path)?.groupValues?.get(1) ?: u.getQueryParameter("id")
            if (id != null) "https://drive.usercontent.google.com/download?id=$id&export=download&confirm=t" else raw
        } else if ((host == "dropbox.com" || host.endsWith(".dropbox.com")) && path.length > 1) {
            val b = u.buildUpon().clearQuery()
            u.queryParameterNames.filter { it != "dl" }.forEach { k -> b.appendQueryParameter(k, u.getQueryParameter(k)) }
            b.appendQueryParameter("dl", "1").build().toString()
        } else raw
    } catch (_: Throwable) {
        raw
    }

    fun add(context: Context, rawUrl: String, name: String, mime: String?, q: String = "") {
        val c = context.applicationContext
        val url = directUrl(rawUrl)
        ensureNotifications(context)
        load(c)
        History.addLink(c, url, name) // shows in the History tab; tap = download again
        val key = keyOf(url) + if (q.isEmpty()) "" else "#$q" // each quality is its own download
        val old = items.firstOrNull { it.key == key && it.saved.isEmpty() }
        if (old != null) {
            old.url = url
            resume(c, old)
            Tg.toast("This download is already in the list.")
            return
        } else {
            items.filter { it.key == key }.forEach { items.remove(it) }
            items.add(UrlDl(System.currentTimeMillis(), key).also { it.url = url; it.name = name; it.mime = mime.orEmpty(); it.q = q })
            save(c)
            kick(c)
        }
        Tg.toast("Download started. See it in the Downloads tab.")
    }

    /** A YouTube video in the chosen quality: shows in the Downloads tab with notification, pause / resume. */
    fun addYoutube(context: Context, pageUrl: String, title: String, o: Yt.Opt) {
        val c = context.applicationContext
        ensureNotifications(context)
        load(c)
        val key = "yt:" + pageUrl + "#" + o.label
        val old = items.firstOrNull { it.key == key && it.saved.isEmpty() }
        if (old != null) {
            resume(c, old)
            Tg.toast("This download is already in the list.")
            return
        } else {
            items.filter { it.key == key }.forEach { items.remove(it) }
            items.add(UrlDl(System.currentTimeMillis(), key).also {
                it.url = pageUrl; it.yt = pageUrl; it.ytLabel = o.label
                it.name = YtJob.fileName(title, o); it.mime = o.mime; it.size = maxOf(o.size, 0L)
            })
            save(c)
            kick(c)
        }
        Tg.toast("Download started. See it in the Downloads tab.")
    }

    /** A playlist: every video is queued with the same wish ("best", "max:720", "audio"); the quality is chosen per video when it starts. */
    fun addYoutubeMany(context: Context, videos: List<Pair<String, String>>, want: String) {
        val c = context.applicationContext
        ensureNotifications(context)
        load(c)
        var added = 0
        for ((page, title) in videos) {
            val key = "yt:" + page + "#" + want
            if (items.any { it.key == key && it.saved.isEmpty() }) continue
            items.filter { it.key == key }.forEach { items.remove(it) }
            items.add(UrlDl(System.currentTimeMillis() + added, key).also {
                it.url = page; it.yt = page; it.ytLabel = want
                it.name = title.replace(Regex("[\\\\/:*?\"<>|\\p{Cntrl}]"), "_").trim().take(100).ifEmpty { "YouTube" }
            })
            added++
        }
        save(c)
        kick(c)
        Tg.toast(if (added > 0) "$added videos added. See them in the Downloads tab." else "These videos are already in the list.")
    }

    private fun halt(i: UrlDl) {
        if (i.running && i.yt.isEmpty() && Social.isLink(i.url)) Fb.cancel("fb${i.id}-${i.run}")
    }

    fun pause(c: Context, i: UrlDl) {
        halt(i)
        synchronized(i) { i.paused = true; i.run++; i.running = false; i.speed = 0 }
        save(c)
    }

    fun resume(c: Context, i: UrlDl) {
        if (i.running) return
        i.paused = false; i.stopped = false; i.error = ""; i.retries = 0; i.retryAt = 0
        save(c)
        kick(c)
    }

    /** Cancel: stops the download but KEEPS the downloaded part (like Telegram's "Stopped" list). Resume continues from there. */
    fun stop(c: Context, i: UrlDl) {
        halt(i)
        synchronized(i) { i.stopped = true; i.paused = false; i.error = ""; i.run++; i.running = false; i.speed = 0 }
        save(c)
    }

    /** Removes it from the list. A finished file stays in Downloads; a partial one is deleted. */
    fun remove(c: Context, i: UrlDl) {
        halt(i)
        synchronized(i) { i.run++; i.running = false; part(c, i).delete(); audioPart(c, i).delete(); fbDir(c, i).deleteRecursively()
            part(c, i).let { f -> f.parentFile?.listFiles()?.filter { it.name.startsWith(f.name + ".out") }?.forEach { it.delete() } } }
        items.remove(i)
        save(c)
    }

    /** Notification buttons: act on every unfinished link download. */
    fun pauseAll(c: Context) = items.filter { it.saved.isEmpty() && !it.stopped && !it.paused && it.error.isEmpty() }.forEach { pause(c, it) }
    fun resumeAll(c: Context) = items.filter { it.saved.isEmpty() && !it.stopped && (it.paused || it.error.isNotEmpty()) }.forEach { resume(c, it) }
    /** Stopped (cancelled) links: resume them all, or delete their partial files. */
    fun resumeStopped(c: Context) = items.filter { it.saved.isEmpty() && it.stopped }.forEach { resume(c, it) }
    fun discardStopped(c: Context) = items.filter { it.saved.isEmpty() && it.stopped }.forEach { remove(c, it) }
    fun cancelAll(c: Context) = items.filter { it.saved.isEmpty() && !it.stopped }.forEach { stop(c, it) }

    fun move(c: Context, i: UrlDl, by: Int) {
        val at = items.indexOf(i)
        val to = at + by
        if (at < 0 || to < 0 || to >= items.size) return
        items.removeAt(at)
        items.add(to, i)
        save(c)
    }

    fun pending() = items.any { it.saved.isEmpty() && !it.paused && !it.stopped && it.error.isEmpty() }

    /** Starts the service when something has to be downloaded. */
    fun kick(c: Context) {
        load(c)
        if (!pending()) return
        try { c.startForegroundService(Intent(c, UrlDownloadService::class.java)) } catch (_: Throwable) { }
    }

    private fun kindOf(i: UrlDl) = if (i.yt.isNotEmpty()) "yt" else "link"

    /** True while this download may only run on Wi-Fi and the phone is on a metered network. */
    fun waitsForWifi(c: Context, i: UrlDl): Boolean = Opts.wifiFor(c, kindOf(i)) &&
        c.getSystemService(android.net.ConnectivityManager::class.java).isActiveNetworkMetered

    /** Auto mode: starts with 1, tries one more, and keeps it only if the total speed grows. */
    private class Auto {
        var target = 1
        var base = 0L
        var sum = 0L
        var n = 0
        var wait = 0
        var probing = false

        fun next(speed: Long, running: Int, cap: Int): Int {
            target = target.coerceIn(1, cap)
            if (running == 0) { sum = 0; n = 0; probing = false; return target }
            sum += speed
            if (++n < 8) return target // judge about every 8 seconds
            val avg = sum / n
            sum = 0; n = 0
            if (probing) {
                probing = false
                if (avg < base + base / 7) { target = (target - 1).coerceAtLeast(1); wait = 3 } else base = avg
            } else if (avg < base * 6 / 10 && target > 1) { // the net got slower
                target--; base = avg; wait = 3
            } else {
                base = avg
                if (wait > 0) wait-- else if (target < cap && running >= target && avg > 0) { target++; probing = true }
            }
            return target
        }
    }
    private val autos = HashMap<String, Auto>()

    /** Fills the free slots in list order; YouTube and links have their own limit and Wi-Fi rule. */
    fun pump(c: Context) {
        ParallelFetch.connections = Opts.connections(c)
        val now = SystemClock.elapsedRealtime()
        for (kind in listOf("yt", "link")) {
            val mine = items.filter { kindOf(it) == kind }
            val first = mine.firstOrNull() ?: continue
            if (waitsForWifi(c, first)) { // running ones wait too; the downloaded part is kept
                mine.filter { it.running && it.merge < 0 }.forEach { halt(it); synchronized(it) { it.run++; it.running = false; it.speed = 0 } }
                continue
            }
            val max = Opts.maxFor(c, kind)
            val running = mine.count { it.running }
            val limit = if (Opts.autoFor(c, kind)) autos.getOrPut(kind) { Auto() }
                .next(mine.filter { it.running }.sumOf { it.speed }, running, if (max > 5) 8 else max)
            else if (max > 5) Int.MAX_VALUE else max
            var free = limit - running
            for (i in mine) {
                if (free <= 0) break
                if (i.running || i.paused || i.stopped || i.saved.isNotEmpty() || i.error.isNotEmpty() || i.retryAt > now) continue
                val my = synchronized(i) { i.running = true; ++i.run }
                free--
                Thread { download(c, i, my) }.start()
            }
        }
    }

    private fun download(c: Context, i: UrlDl, my: Int) {
        var con: HttpURLConnection? = null
        try {
            if (i.yt.isNotEmpty()) { downloadYoutube(c, i, my); return }
            if (Social.isLink(i.url)) { downloadFacebook(c, i, my); return } // Facebook + TikTok (yt-dlp)
            val file = part(c, i)
            val have = file.length()
            val h = URL(i.url).openConnection() as HttpURLConnection
            con = h
            h.connectTimeout = 15_000
            h.readTimeout = 30_000
            h.setRequestProperty("User-Agent", System.getProperty("http.agent") ?: "Android")
            h.setRequestProperty("Accept-Encoding", "identity")
            try { CookieManager.getInstance().getCookie(i.url)?.let { h.setRequestProperty("Cookie", it) } } catch (_: Throwable) { }
            if (have > 0) h.setRequestProperty("Range", "bytes=$have-")
            val code = h.responseCode
            if (code == 401 || code == 403) throw Stop("Link expired. Open a new download link to continue.")
            if (code == 404) throw Stop("File not found")
            if (code == 416 && i.size > 0 && have == i.size) {
                finish(c, i, my, file)
                return
            }
            if (code == 416) file.delete() // the file changed on the server: start over on the next try
            if (code != 200 && code != 206) throw java.io.IOException("HTTP $code")
            if (h.contentType.orEmpty().startsWith("text/html")) throw Stop("This link is a web page, not a file")
            val range = h.getHeaderField("Content-Range").orEmpty()
            val append = code == 206
            if (append && !range.startsWith("bytes $have-")) throw java.io.IOException("Wrong range")
            val total = if (append) range.substringAfter('/').toLongOrNull() ?: 0L else h.contentLengthLong
            synchronized(i) {
                if (i.run != my) return
                i.size = total.coerceAtLeast(0)
                i.done = if (append) have else 0
                nameFrom(i, h)
            }
            save(c)
            // big file and the server accepts ranges: several connections at once = the full internet speed
            if (ParallelFetch.connections > 1 && total >= 8L * 1024 * 1024 && i.id !in noPar && (append || h.getHeaderField("Accept-Ranges").orEmpty().contains("bytes", true))) {
                h.disconnect()
                con = null
                val from = if (append) have else 0L
                val bump = { n: Long -> synchronized(i) { if (i.run == my) { i.done += n; i.retries = 0 } }; Unit }
                val pos = FileOutputStream(file, from > 0).use { out ->
                    ParallelFetch.run(from, total, out, { i.run != my }, bump) { s, e, chunkBuf, got -> readRange(i, s, e, chunkBuf, got) }
                }
                if (i.run != my) return
                if (pos < total) { noPar.add(i.id); throw java.io.IOException("Several connections did not work, trying one") }
                finish(c, i, my, file)
                return
            }
            h.inputStream.use { ins ->
                FileOutputStream(file, append).use { out ->
                    val buf = ByteArray(256 * 1024)
                    while (true) {
                        val n = ins.read(buf)
                        if (n < 0) break
                        synchronized(i) {
                            if (i.run != my) return
                            out.write(buf, 0, n)
                            i.done += n
                            i.retries = 0
                        }
                    }
                }
            }
            if (i.size > 0 && i.done < i.size) throw java.io.IOException("Connection closed")
            finish(c, i, my, file)
        } catch (e: Throwable) {
            synchronized(i) {
                if (i.run != my) return
                android.util.Log.w("UrlEngine", "download failed: ${i.yt.ifEmpty { i.url }}", e)
                i.why = Msg.reason(e)
                if (e is Stop) {
                    i.error = e.message.orEmpty()
                } else if (!Opts.autoRetry(c) || i.retries >= 30) {
                    i.error = "Download failed. Check the internet and free space."
                } else {
                    i.retries++
                    i.retryAt = SystemClock.elapsedRealtime() + // YouTube often works on the next try: the first 5 come quickly
                        if (i.yt.isNotEmpty() && i.retries <= 5) 2_000L else (i.retries * 3_000L).coerceAtMost(60_000L)
                }
            }
        } finally {
            synchronized(i) { if (i.run == my) { i.running = false; i.speed = 0; i.merge = -1 } }
            save(c)
            con?.disconnect()
        }
    }

    /** Links where several connections did not work: they download with one connection. */
    private val noPar: MutableSet<Long> = java.util.Collections.synchronizedSet(HashSet<Long>())

    /** Fetches bytes s..e of a link into [buf] (one of the connections of a fast download). */
    private fun readRange(i: UrlDl, s: Long, e: Long, buf: ByteArray, got: (Int) -> Unit) {
        val h = URL(i.url).openConnection() as HttpURLConnection
        var complete = false
        try {
            h.connectTimeout = 15_000
            h.readTimeout = 30_000
            h.setRequestProperty("User-Agent", System.getProperty("http.agent") ?: "Android")
            h.setRequestProperty("Accept-Encoding", "identity")
            try { CookieManager.getInstance().getCookie(i.url)?.let { h.setRequestProperty("Cookie", it) } } catch (_: Throwable) { }
            h.setRequestProperty("Range", "bytes=$s-$e")
            val code = h.responseCode
            if (code != 206) { noPar.add(i.id); throw java.io.IOException("HTTP $code") } // the server does not do ranges: one connection then
            h.inputStream.use { ins ->
                var off = 0
                while (off < buf.size) {
                    val n = ins.read(buf, off, minOf(64 * 1024, buf.size - off))
                    if (n < 0) break
                    off += n
                    got(n)
                }
                if (off < buf.size) throw java.io.IOException("Short piece")
                complete = true
            }
        } finally {
            // a fully read piece keeps its connection open for the next one (no new handshake); only a broken one is closed
            if (!complete) h.disconnect()
        }
    }

    private fun fbDir(c: Context, i: UrlDl) = File(part(c, i).path + ".fb")

    private fun downloadFacebook(c: Context, i: UrlDl, my: Int) {
        val files = try {
            Fb.download(c, i.url, fbDir(c, i), i.mime.startsWith("audio"), "fb${i.id}-$my", { i.run != my }, i.q) { percent, total ->
                synchronized(i) { if (i.run == my && percent >= 0) { i.size = total; i.done = (total * percent / 100).toLong(); i.retries = 0 } }
            }
        } catch (e: Throwable) {
            val m = e.message.orEmpty().lowercase()
            if (Social.isInstagram(i.url) && ("login" in m || "log in" in m || "rate-limit" in m || "cookies" in m)) throw Stop("Instagram asked for a login, so this video cannot be downloaded right now. Try again later.")
            if ("log in" in m || "login" in m || "private" in m || "cookies" in m) throw Stop("This video is not public, so it cannot be downloaded.")
            if (listOf("unsupported url", "video unavailable", "http error 404", "requested format is not available", "there is no video").any { it in m })
                throw Stop("This video could not be downloaded. The link may be wrong or removed.")
            throw e
        } ?: return
        for ((n, file) in files.withIndex()) { // the largest last: it is the one the Downloads tab opens
            synchronized(i) {
                if (i.run != my) return
                i.name = file.name
            }
            finish(c, i, my, file, last = n == files.lastIndex)
        }
        fbDir(c, i).deleteRecursively()
    }

    /** YouTube: read the stream addresses again (they expire), download video + sound (each can resume), join, save to Downloads. */
    private fun downloadYoutube(c: Context, i: UrlDl, my: Int) {
        val loaded = Yt.load(i.yt)
        val opt = Yt.choose(loaded.opts, i.ytLabel) ?: throw Stop("This quality is not available any more. Remove it and choose again.")
        synchronized(i) {
            if (i.run != my) return
            i.ytLabel = opt.label // from now on exactly this quality (a resume must not switch to another stream)
            i.name = YtJob.fileName(loaded.title, opt)
            i.mime = opt.mime
        }
        val stop = { i.run != my }
        val vFile = part(c, i)
        val aFile = audioPart(c, i)
        val video = opt.video
        val vUrl = video?.content
        val aUrl = opt.audio.content
        val vSize = if (vUrl != null) Yt.clen(vUrl) else 0L
        val aSize = Yt.clen(aUrl)
        synchronized(i) {
            if (i.run != my) return
            i.size = if (aSize > 0 && (vUrl == null || vSize > 0)) vSize.coerceAtLeast(0) + aSize else 0L
        }
        fun resumeAt(f: File, size: Long): Long {
            val n = f.length()
            if (size <= 0 || n > size) { f.delete(); return 0L } // size unknown: no resume
            return n
        }
        var vHave = if (vUrl != null) resumeAt(vFile, vSize) else 0L
        var aHave = resumeAt(aFile, aSize)
        synchronized(i) { i.done = vHave + aHave }
        val bump: (Long) -> Unit = { n -> synchronized(i) { if (i.run == my) { i.done += n; i.retries = 0 } } }
        try {
            if (vUrl != null && vHave < vSize.coerceAtLeast(1)) FileOutputStream(vFile, vHave > 0).use { YtJob.fetch(vUrl, vSize, it, vHave, stop, bump) }
            if (aHave < aSize.coerceAtLeast(1)) FileOutputStream(aFile, aHave > 0).use { YtJob.fetch(aUrl, aSize, it, aHave, stop, bump) }
        } catch (_: YtCancelled) {
            return // paused / stopped / removed
        }
        if (i.run != my) return
        // join and save into Downloads
        val cr = c.contentResolver
        // Same place as the Telegram downloads: Movies (video) / Music (audio) > "MovieDen Download", so the file shows in the app's Files tab and in the Gallery.
        val vol = MediaStore.VOLUME_EXTERNAL_PRIMARY
        val (collection, dir) = if (video == null) Pair(MediaStore.Audio.Media.getContentUri(vol), Environment.DIRECTORY_MUSIC)
            else Pair(MediaStore.Video.Media.getContentUri(vol), Environment.DIRECTORY_MOVIES)
        val values = ContentValues().apply {
            put(MediaStore.MediaColumns.DISPLAY_NAME, i.name)
            put(MediaStore.MediaColumns.MIME_TYPE, i.mime.ifEmpty { "application/octet-stream" })
            put(MediaStore.MediaColumns.RELATIVE_PATH, "$dir/MovieDen Download")
            put(MediaStore.MediaColumns.IS_PENDING, 1)
        }
        val uri = cr.insert(collection, values) ?: throw java.io.IOException("No space")
        var bytes = 0L
        try {
            if (video == null) {
                cr.openOutputStream(uri)!!.use { out -> aFile.inputStream().use { it.copyTo(out, 256 * 1024) } }
                bytes = aFile.length()
            } else {
                i.merge = 0
                // FFmpeg works on a temporary file in the app's folder; the result is then copied into the gallery file
                val tmp = File(vFile.path + ".out" + my)
                try {
                    if (Ff.join(c, vFile, aFile, tmp, opt.webm, stop) { p -> if (i.run == my) i.merge = p * 9 / 10 }) {
                        val total = tmp.length()
                        cr.openOutputStream(uri)!!.use { out ->
                            tmp.inputStream().use { ins ->
                                val buf = ByteArray(1024 * 1024)
                                var copied = 0L
                                while (true) {
                                    if (stop()) throw YtCancelled()
                                    val n = ins.read(buf)
                                    if (n < 0) break
                                    out.write(buf, 0, n)
                                    copied += n
                                    if (i.run == my) i.merge = 90 + (copied * 9 / total).toInt()
                                }
                            }
                        }
                    } else {
                        tmp.delete() // free its space before the second way
                        cr.openFileDescriptor(uri, "rw")!!.use {
                            YtJob.mux(vFile, aFile, it.fileDescriptor, opt.webm, stop) { p -> if (i.run == my) i.merge = p }
                        }
                    }
                } finally {
                    tmp.delete()
                }
                bytes = try { cr.openFileDescriptor(uri, "r")?.use { it.statSize } ?: 0L } catch (_: Throwable) { 0L }
            }
            cr.update(uri, ContentValues().apply { put(MediaStore.MediaColumns.IS_PENDING, 0) }, null, null)
        } catch (e: Throwable) {
            cr.delete(uri, null, null)
            if (e is YtCancelled) return
            // a file that cannot be joined will not get better on a retry: tell the person
            if (e is java.io.IOException && video != null) throw Stop("Could not convert the video. Choose another quality.")
            throw e
        }
        DlThumbs.onSaved(c, i, uri)
        synchronized(i) {
            if (i.run != my) { cr.delete(uri, null, null); return }
            i.saved = uri.toString()
            i.size = if (bytes > 0) bytes else i.done
            i.done = i.size
        }
        LinkDupes.mark(c, i.yt, video == null, uri.toString())
        vFile.delete()
        aFile.delete()
    }

    private fun nameFrom(i: UrlDl, h: HttpURLConnection) {
        val disposition = h.getHeaderField("Content-Disposition")
        val mime = h.contentType?.substringBefore(';')?.trim().orEmpty()
        val utf = Regex("filename\\*=UTF-8''([^;]+)", RegexOption.IGNORE_CASE).find(disposition.orEmpty())?.groupValues?.get(1)
        var n = (utf?.let { Uri.decode(it.trim()) } ?: URLUtil.guessFileName(i.url, disposition, mime))
            .replace(Regex("[\\\\/:*?\"<>|\\p{Cntrl}]"), "_").trim().takeLast(150)
        if (n.endsWith(".bin") && mime.startsWith("video/")) n = n.dropLast(4) + ".mp4"
        if (n.isNotEmpty()) i.name = n
        if (mime.isNotEmpty()) i.mime = mime
    }

    /** Moves the finished file to the phone's Downloads folder. */
    private fun finish(c: Context, i: UrlDl, my: Int, file: File, last: Boolean = true) {
        // the file-name template from the download options (default: the name stays as it is)
        synchronized(i) { i.name = Naming.apply(c, if (i.yt.isNotEmpty()) "https://youtube.com/" else i.url, i.name) }
        // Same folders as the Telegram downloads (".../MovieDen Download"), so the file shows in My Files.
        val ext = i.name.substringAfterLast('.', "").lowercase()
        val mime = android.webkit.MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext)
            ?: i.mime.ifEmpty { "application/octet-stream" }
        val vol = MediaStore.VOLUME_EXTERNAL_PRIMARY
        val (collection, dir) = when {
            mime.startsWith("video/") -> Pair(MediaStore.Video.Media.getContentUri(vol), Environment.DIRECTORY_MOVIES)
            mime.startsWith("image/") -> Pair(MediaStore.Images.Media.getContentUri(vol), Environment.DIRECTORY_PICTURES)
            mime.startsWith("audio/") -> Pair(MediaStore.Audio.Media.getContentUri(vol), Environment.DIRECTORY_MUSIC)
            else -> Pair(MediaStore.Downloads.getContentUri(vol), Environment.DIRECTORY_DOWNLOADS)
        }
        val values = ContentValues().apply {
            put(MediaStore.MediaColumns.DISPLAY_NAME, i.name)
            put(MediaStore.MediaColumns.MIME_TYPE, mime)
            put(MediaStore.MediaColumns.RELATIVE_PATH, "$dir/MovieDen Download")
            put(MediaStore.MediaColumns.IS_PENDING, 1)
        }
        val cr = c.contentResolver
        val uri = cr.insert(collection, values) ?: throw java.io.IOException("No space")
        try {
            cr.openOutputStream(uri)!!.use { out -> file.inputStream().use { it.copyTo(out, 256 * 1024) } }
            cr.update(uri, ContentValues().apply { put(MediaStore.MediaColumns.IS_PENDING, 0) }, null, null)
        } catch (e: Throwable) {
            cr.delete(uri, null, null)
            throw e
        }
        DlThumbs.onSaved(c, i, uri)
        synchronized(i) {
            if (i.run != my) { cr.delete(uri, null, null); return }
            if (last) { // "saved" makes the service remove the item, so it must wait for the last file
                i.saved = uri.toString()
                i.size = file.length()
                i.done = i.size
                LinkDupes.mark(c, i.url, Social.isLink(i.url) && i.q.startsWith("a:"), uri.toString())
            }
        }
        file.delete()
        if (i.yt.isEmpty()) History.addLink(c, i.url, i.name) // the real file name is known now
    }
}

/** Keeps the process alive while links download and shows the progress notification. */
class UrlDownloadService : Service() {
    private var wake: PowerManager.WakeLock? = null
    private var wifi: android.net.wifi.WifiManager.WifiLock? = null
    private var ticking = false
    /** Ids of the downloads that were unfinished when last looked at: when one ends, a notification says so. */
    private val watching = HashSet<Long>()
    private val tick = object : Runnable {
        override fun run() {
            UrlEngine.pump(applicationContext)
            UrlEngine.items.forEach {
                if (it.running && it.lastBytes >= 0) it.speed = (it.done - it.lastBytes).coerceAtLeast(0)
                it.lastBytes = it.done
            }
            checkEnded()
            if (!UrlEngine.pending() && UrlEngine.items.none { it.running }) {
                ticking = false
                stopForeground(STOP_FOREGROUND_REMOVE)
                if (Tg.dl.isEmpty()) nm().cancel(DlNotif.NID) // make sure no progress card is left behind
                stopSelf()
                return
            }
            nm().notify(DlNotif.NID, DlNotif.build(this@UrlDownloadService))
            Tg.main.postDelayed(this, 1000)
        }
    }

    override fun onBind(intent: Intent?): IBinder? = null

    private fun nm() = getSystemService(NotificationManager::class.java)

    /** A watched download finished or failed: show "Download complete" / "Download failed". */
    private fun checkEnded() {
        for (i in UrlEngine.items) {
            if (i.saved.isEmpty() && i.error.isEmpty()) {
                if (!i.paused && !i.stopped) watching.add(i.id) else watching.remove(i.id)
            } else if (watching.remove(i.id)) {
                if (i.saved.isNotEmpty()) DlNotif.fileDone(i.size)
                notifyEnded(i, i.saved.isNotEmpty())
            }
        }
        // finished ones leave the Downloads list by themselves (the file stays on the phone)
        UrlEngine.items.filter { it.saved.isNotEmpty() }.forEach { UrlEngine.remove(applicationContext, it) }
    }

    private fun notifyEnded(i: UrlDl, ok: Boolean) {
        if (!NotifPrefs.on(this, if (ok) NotifPrefs.DONE else NotifPrefs.FAILED)) return // switched off in Settings > Notifications
        val loud = Opts.soundDone(this)
        val ch = if (loud) NotifSound.channel(this, CH_DONE, "Link download complete (sound)", NotificationManager.IMPORTANCE_HIGH, NotifSound.DONE, false) // the sound the person chose
        else CH_DONE_QUIET.also {
            nm().createNotificationChannel(NotificationChannel(it, "Link download complete (silent)", NotificationManager.IMPORTANCE_LOW))
        }
        val tab = if (ok) 1 else 0 // My Files when saved, Downloads when it failed
        val n = Notification.Builder(this, ch)
            .setSmallIcon(R.drawable.ic_stat_logo)
            .setContentTitle(if (ok) "Download complete" else "Download failed")
            .setContentText(i.name)
            .setContentIntent(PendingIntent.getActivity(this, 20 + tab, FilesActivity.intent(this, tab), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT))
            .setAutoCancel(true)
            .build()
        nm().notify(1_000_000 + (i.id % 100_000).toInt(), n)
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        UrlEngine.load(applicationContext)
        DlNotif.ensureChannel(this)
        if (!ticking && Tg.dl.isEmpty()) DlNotif.reset() // a fresh start: the "done" counter begins again
        try {
            startForeground(DlNotif.NID, DlNotif.build(this), ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC)
        } catch (_: Throwable) {
            Tg.toast("Could not start the download service. Open the app and try again.")
            stopSelf()
            return START_NOT_STICKY
        }
        if (intent?.getBooleanExtra(DlNotif.ALL, false) == true) {
            when (intent?.action) {
                DownloadService.PAUSE -> UrlEngine.pauseAll(applicationContext)
                DownloadService.RESUME -> UrlEngine.resumeAll(applicationContext)
                DownloadService.CANCEL -> UrlEngine.cancelAll(applicationContext)
            }
        }
        if (wake == null) {
            wake = getSystemService(PowerManager::class.java)
                .newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "tgdl:url").apply { setReferenceCounted(false); acquire() }
        }
        if (wifi == null) { // keep Wi-Fi out of power saving while links download
            try {
                @Suppress("DEPRECATION")
                wifi = (applicationContext.getSystemService(WIFI_SERVICE) as android.net.wifi.WifiManager)
                    .createWifiLock(android.net.wifi.WifiManager.WIFI_MODE_FULL_HIGH_PERF, "tgdl:urlwifi")
                    .apply { setReferenceCounted(false); acquire() }
            } catch (_: Throwable) { }
        }
        if (!ticking) {
            ticking = true
            Tg.main.post(tick)
        }
        return START_STICKY
    }

    override fun onDestroy() {
        Tg.main.removeCallbacks(tick)
        ticking = false
        try { wake?.release() } catch (_: Throwable) { }
        try { wifi?.release() } catch (_: Throwable) { }
        super.onDestroy()
    }

    private companion object {
        const val CH_DONE = "url_done"
        const val CH_DONE_QUIET = "url_done_quiet"
    }
}
