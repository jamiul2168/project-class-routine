package com.tgdl.app

import android.app.Activity
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.media.MediaMetadataRetriever
import android.net.Uri
import android.util.LruCache
import android.util.Size
import android.view.Gravity
import android.view.View
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView

/** The Downloads tab's cards for link downloads ([UrlEngine]). */
class UrlDownloads(private val a: Activity, private val onChange: () -> Unit) : LinearLayout(a) {
    private class Row(
        val root: View, val name: TextView, val info: TextView, val bar: DlProgress,
        val toggle: ImageView?, val finished: Boolean, val stopped: Boolean,
        val thumb: ImageView, val kindIc: View, val up: View?, val down: View?
    )

    /** Cards whose up / down arrows are open (long press), kept while the list is rebuilt. */
    private val openOrder = HashSet<Long>()

    private val rows = LinkedHashMap<Long, Row>()
    private val head = LinearLayout(a).apply { orientation = HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
    private val list = LinearLayout(a).apply { orientation = VERTICAL }
    private val all: TextView
    private val cancelAll: TextView

    init {
        orientation = VERTICAL
        head.addView(a.label("Link downloads", 16f, true), a.linear(0, WRAP, weight = 1f))
        val pauseAll = a.pill("Pause all", Btn.TONAL, true, auto = false) {
            val open = UrlEngine.items.filter { it.saved.isEmpty() && !it.stopped }
            when {
                open.isEmpty() -> UrlEngine.resumeStopped(a) // only stopped ones are left: bring them back
                open.all { it.paused || it.error.isNotEmpty() } -> UrlEngine.resumeAll(a)
                else -> UrlEngine.pauseAll(a)
            }
            changed()
        }
        all = pauseAll
        val cancel = a.pill("Cancel all", Btn.DANGER, true, auto = false) {
            a.confirmDialog(
                R.drawable.ic_trash, "Cancel all downloads?",
                "Every link download will be stopped. What is already downloaded is kept: resume it later from the Stopped cards.",
                "Cancel all", danger = true, cancelText = "Keep"
            ) { UrlEngine.cancelAll(a); changed() }
        }
        cancelAll = cancel
        head.addView(pauseAll, a.linear(WRAP, WRAP, r = 6))
        head.addView(cancel, a.linear(WRAP, WRAP))
        head.visibility = View.GONE // one common header/summary lives in the Downloads tab
        addView(head, a.linear(MATCH, WRAP, b = 10))
        addView(list, a.linear(MATCH, WRAP))
        UrlEngine.kick(a) // goes on with downloads the system stopped
    }

    private fun changed() { refresh(); onChange() }

    /** Returns true when there is something to show. */
    fun refresh(): Boolean {
        UrlEngine.load(a)
        val items = UrlEngine.items.filter { !it.stopped } // stopped ones are shown in the common Stopped list
        visibility = if (items.isEmpty()) View.GONE else View.VISIBLE
        val same = rows.keys.toList() == items.map { it.id } &&
            items.all { rows[it.id]?.finished == it.saved.isNotEmpty() && rows[it.id]?.stopped == it.stopped }
        if (!same) {
            list.removeAllViews()
            rows.clear()
            items.forEach { val r = makeRow(it); rows[it.id] = r; list.addView(r.root, a.linear(MATCH, WRAP, b = 10)) }
        }
        val open = items.filter { it.saved.isEmpty() && !it.stopped }
        val stoppedLeft = items.any { it.saved.isEmpty() && it.stopped }
        all.visibility = if (open.isEmpty() && !stoppedLeft) View.GONE else View.VISIBLE
        cancelAll.visibility = if (open.isEmpty()) View.GONE else View.VISIBLE
        all.text = tr(if (open.all { it.paused || it.error.isNotEmpty() }) "Resume all" else "Pause all")
        items.forEach { i ->
            val r = rows[i.id] ?: return@forEach
            val at = open.indexOf(i)
            val showArrows = open.size > 1 && at >= 0
            r.up?.visibility = if (showArrows) View.VISIBLE else View.GONE
            r.down?.visibility = if (showArrows) View.VISIBLE else View.GONE
            r.up?.alpha = if (at == 0) 0.35f else 1f
            r.down?.alpha = if (at == open.size - 1) 0.35f else 1f
            bindThumb(i, r.thumb, r.kindIc)
            r.name.text = i.name
            val p = if (i.size > 0) (i.done * 100 / i.size).toInt().coerceIn(0, 100) else 0
            val bytes = fmtSize(i.done) + (if (i.size > 0) " / " + fmtSize(i.size) else "")
            r.info.text = when {
                r.finished -> tr("Completed") + "  •  " + fmtSize(i.size)
                i.stopped -> tr("Stopped") + "  •  " + bytes
                i.error.isNotEmpty() -> tr(i.error) + "  •  " + bytes
                i.paused -> tr("Paused") + "  •  " + bytes
                !i.running && UrlEngine.waitsForWifi(a, i) -> tr("Waiting for Wi-Fi") + "  •  " + bytes
                !i.running -> tr(if (i.retries > 0) "Retrying" else "Waiting in line") + "  •  " + bytes +
                    (if (i.retries > 0 && i.why.isNotEmpty()) "\n" + i.why else "")
                else -> "$p%  •  $bytes" + (if (i.speed > 0) "  •  " + fmtSize(i.speed) + "/s" else "")
            }
            r.bar.set(p / 100f, true)
            r.bar.indeterminate = i.running && i.size <= 0
            r.bar.active = i.running
            if (i.running && i.merge >= 0) { // the download is complete; now video and sound are joined
                r.info.text = tr("✨ Converting your video...") + "  " + i.merge + "%"
                r.bar.set(i.merge / 100f, true)
                r.bar.indeterminate = false
            }
            r.bar.tone = when {
                i.error.isNotEmpty() -> Tone.FAILED
                i.paused || i.stopped -> Tone.PAUSED
                !i.running -> Tone.QUEUED
                else -> Tone.RUN
            }
            val resume = i.stopped || i.paused || i.error.isNotEmpty()
            r.toggle?.setImageResource(if (resume) R.drawable.ic_play else R.drawable.ic_pause)
            r.toggle?.contentDescription = tr(if (resume) "Resume" else "Pause")
        }
        return items.isNotEmpty()
    }

    private fun makeRow(i: UrlDl): Row {
        val finished = i.saved.isNotEmpty()
        val stopped = !finished && i.stopped
        val card = a.card(pad = 10, radius = 14)
        val kind = kindOf(null, i.name)
        val media = kind == FKind.VIDEO || kind == FKind.AUDIO
        val head = LinearLayout(a).apply { orientation = HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }

        // thumbnail; a tap on it plays the video
        val tile = FrameLayout(a).apply { background = a.rounded(C.ACCENT_SOFT, 8); clipToOutline = true }
        val thumb = ImageView(a).apply { scaleType = ImageView.ScaleType.CENTER_CROP }
        val kindIc = a.icon(kind.icon, C.ACCENT, 22)
        tile.addView(thumb, FrameLayout.LayoutParams(MATCH, MATCH))
        tile.addView(kindIc, FrameLayout.LayoutParams(a.dp(22), a.dp(22), Gravity.CENTER))
        // plays from the link itself (without dl=1), so it uses its own data
        val canWatch = !finished && media && !stopped && i.yt.isEmpty()
        if (canWatch) {
            tile.addView(a.icon(R.drawable.ic_play, android.graphics.Color.WHITE, 18).apply {
                background = a.rounded(android.graphics.Color.parseColor("#80000000"), 14)
                setPadding(a.dp(6), a.dp(6), a.dp(6), a.dp(6))
            }, FrameLayout.LayoutParams(a.dp(28), a.dp(28), Gravity.CENTER))
            tile.contentDescription = tr("Watch Now")
            tile.setOnClickListener {
                val url = i.url.replace(Regex("([?&])dl=1(&|$)"), "$1").trimEnd('?', '&')
                PlayerActivity.startLocal(a, arrayOf(url), arrayOf(i.name), longArrayOf(0L), 0)
            }
        }
        head.addView(tile, a.linear(a.dp(72), a.dp(40), r = 10))

        // name, progress line, state
        val col = LinearLayout(a).apply { orientation = VERTICAL }
        val name = a.label(i.name, 13f, true).apply { maxLines = 1; ellipsize = android.text.TextUtils.TruncateAt.MIDDLE }
        col.addView(name)
        val bar = DlProgress(a, 4)
        col.addView(bar, a.linear(MATCH, WRAP, t = 5))
        val info = a.label("", 11f, false, C.SUB).apply { maxLines = 2; ellipsize = android.text.TextUtils.TruncateAt.END }
        col.addView(info, a.linear(WRAP, WRAP, t = 4))
        head.addView(col, a.linear(0, WRAP, weight = 1f))

        var toggle: ImageView? = null
        if (finished) {
            bar.visibility = View.GONE
            card.isClickable = true
            card.setOnClickListener {
                val uri = Uri.parse(i.saved)
                if (media) PlayerActivity.startLocal(a, arrayOf(i.saved), arrayOf(i.name), longArrayOf(i.size), 0)
                else a.openWith(uri, i.name)
            }
        } else {
            val t = a.iconButton(R.drawable.ic_pause, C.ACCENT, C.ACCENT_SOFT, 44) {
                if (i.stopped || i.paused || i.error.isNotEmpty()) UrlEngine.resume(a, i) else UrlEngine.pause(a, i)
                changed()
            }
            toggle = t
            head.addView(t, a.linear(a.dp(44), a.dp(44), l = 8))
        }
        val close = a.iconButton(R.drawable.ic_close, C.DANGER, C.DANGER_SOFT, 44) {
            if (finished) { UrlEngine.remove(a, i); changed() }
            else if (stopped) a.confirmDialog(R.drawable.ic_trash, "Remove download?", i.name + "\n\nThe part that is already downloaded will be deleted.", "Remove", danger = true, cancelText = "Keep") {
                UrlEngine.remove(a, i)
                changed()
            }
            else a.confirmDialog(R.drawable.ic_trash, "Cancel download?", i.name + "\n\nProgress is kept. Find it here as Stopped and resume any time.", "Cancel download", danger = true, cancelText = "Keep") {
                UrlEngine.stop(a, i)
                changed()
            }
        }
        close.contentDescription = tr(if (finished || stopped) "Remove" else "Cancel")
        head.addView(close, a.linear(a.dp(44), a.dp(44), l = 6))
        card.addView(head, a.linear(MATCH, WRAP))

        // order arrows: hidden until the card is long pressed
        var upBtn: View? = null
        var downBtn: View? = null
        if (!finished && !stopped) {
            val ord = LinearLayout(a).apply { orientation = HORIZONTAL; gravity = Gravity.END }
            val up = a.iconButton(R.drawable.ic_chevron, C.SUB, C.FIELD, 38) { UrlEngine.move(a, i, -1); changed() }
            up.rotation = -90f
            val down = a.iconButton(R.drawable.ic_chevron, C.SUB, C.FIELD, 38) { UrlEngine.move(a, i, 1); changed() }
            down.rotation = 90f
            upBtn = up; downBtn = down
            ord.addView(up, a.linear(a.dp(38), a.dp(38), t = 8, r = 6))
            ord.addView(down, a.linear(a.dp(38), a.dp(38), t = 8))
            ord.visibility = if (i.id in openOrder) View.VISIBLE else View.GONE
            card.addView(ord, a.linear(MATCH, WRAP))
            card.setOnLongClickListener {
                if (!openOrder.remove(i.id)) openOrder.add(i.id)
                ord.visibility = if (i.id in openOrder) View.VISIBLE else View.GONE
                true
            }
        }
        return Row(card, name, info, bar, toggle, finished, stopped, thumb, kindIc, upBtn, downBtn)
    }

    // ---------- thumbnails ----------

    /** Shows the picture if it is ready, otherwise asks for it (a few tries, 15 s apart). */
    private fun bindThumb(i: UrlDl, view: ImageView, kindIc: View) {
        val key = i.id.toString() + ":" + i.url.hashCode()
        val cached = thumbs.get(key)
        if (cached != null) {
            view.setImageBitmap(cached)
            kindIc.visibility = View.GONE
            return
        }
        val turn = key + ":" + i.saved.isNotEmpty()
        val now = System.currentTimeMillis()
        val (count, last) = tries[turn] ?: Pair(0, 0L)
        if (count >= 5 || now - last < 15_000L) return
        tries[turn] = Pair(count + 1, now)
        val app = a.applicationContext
        pool.execute {
            val b = loadThumb(app, i) ?: return@execute
            thumbs.put(key, b)
            Tg.main.post { view.setImageBitmap(b); kindIc.visibility = View.GONE }
        }
    }

    private fun loadThumb(c: android.content.Context, i: UrlDl): Bitmap? {
        DlThumbs.original(c, i)?.let { return it }
        // 2) no original: a picture from the finished file
        if (i.saved.isNotEmpty()) {
            try { return c.contentResolver.loadThumbnail(Uri.parse(i.saved), Size(256, 192), null) } catch (_: Throwable) {}
        }
        // 3) a frame from the part that is already downloaded
        val part = UrlEngine.part(c, i)
        if (part.length() <= 0L) return null
        val m = MediaMetadataRetriever()
        return try {
            m.setDataSource(part.path)
            m.getScaledFrameAtTime(1_000_000L, MediaMetadataRetriever.OPTION_CLOSEST_SYNC, 256, 192)
        } catch (_: Throwable) {
            null
        } finally {
            try { m.release() } catch (_: Throwable) {}
        }
    }

    private companion object {
        val thumbs = object : LruCache<String, Bitmap>(6 * 1024 * 1024) {
            override fun sizeOf(key: String, value: Bitmap): Int = value.byteCount
        }
        val tries = HashMap<String, Pair<Int, Long>>()
        val pool: java.util.concurrent.ExecutorService = java.util.concurrent.Executors.newFixedThreadPool(2)
    }
}

/** Original pictures of link downloads: taken from the site, and kept for the saved file too. */
object DlThumbs {
    private val cache = object : LruCache<String, Bitmap>(6 * 1024 * 1024) {
        override fun sizeOf(key: String, value: Bitmap): Int = value.byteCount
    }
    private val pool = java.util.concurrent.Executors.newFixedThreadPool(2)

    /** The MediaStore id is the same whichever collection address points at the file. */
    private fun savedFile(c: android.content.Context, uri: Uri) =
        java.io.File(java.io.File(c.filesDir, "dlthumbs").apply { mkdirs() }, uri.lastPathSegment.orEmpty() + ".jpg")

    /** The picture the site offers for this download. Uses the network: never call on the main thread. */
    fun original(c: android.content.Context, i: UrlDl): Bitmap? {
        val kept = java.io.File(c.cacheDir, "dlthumb_" + i.id + "_" + i.url.hashCode() + ".jpg")
        if (kept.exists()) BitmapFactory.decodeFile(kept.path)?.let { return it }
        try {
            if (i.yt.isNotEmpty()) {
                val id = Regex("(?:[?&]v=|youtu\\.be/|/shorts/|/live/|/embed/)([A-Za-z0-9_-]{11})").find(i.yt)?.groupValues?.get(1)
                if (id != null) picture("https://i.ytimg.com/vi/$id/mqdefault.jpg")?.let { return keep(kept, it) }
            } else if (Social.isLink(i.url)) {
                val html = open(i.url).inputStream.use { it.readBytes().toString(Charsets.UTF_8) }
                val link = Regex("property=\"og:image\"\\s+content=\"([^\"]+)\"").find(html)?.groupValues?.get(1)
                if (link != null) picture(link.replace("&amp;", "&"))?.let { return keep(kept, it) }
            }
        } catch (_: Throwable) {
        }
        return null
    }

    /** Called by the download thread when a file is saved: remembers its original picture. */
    fun onSaved(c: android.content.Context, i: UrlDl, uri: Uri) {
        try { original(c, i)?.let { keep(savedFile(c, uri), it) } } catch (_: Throwable) {}
    }

    /** Original picture if one was kept, otherwise the phone's own thumbnail of the file. */
    fun load(c: android.content.Context, uri: Uri): Bitmap? = try {
        val f = savedFile(c, uri)
        (if (f.exists()) BitmapFactory.decodeFile(f.path) else null) ?: c.contentResolver.loadThumbnail(uri, Size(256, 256), null)
    } catch (_: Throwable) {
        null
    }

    fun bind(c: android.content.Context, uri: Uri, view: ImageView, kindIc: View) {
        val key = uri.toString()
        fun show(b: Bitmap) { view.setImageBitmap(b); kindIc.visibility = View.GONE }
        cache.get(key)?.let { show(it); return }
        val app = c.applicationContext
        pool.execute {
            val b = load(app, uri) ?: return@execute
            cache.put(key, b)
            Tg.main.post { show(b) }
        }
    }

    private fun keep(f: java.io.File, b: Bitmap): Bitmap {
        try { f.outputStream().use { b.compress(Bitmap.CompressFormat.JPEG, 85, it) } } catch (_: Throwable) {}
        return b
    }

    private fun open(u: String) = (java.net.URL(u).openConnection() as java.net.HttpURLConnection).apply {
        connectTimeout = 10_000
        readTimeout = 15_000
        setRequestProperty("User-Agent", "facebookexternalhit/1.1")
    }

    private fun picture(u: String): Bitmap? = try {
        val bytes = open(u).inputStream.use { it.readBytes() }
        val o = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeByteArray(bytes, 0, bytes.size, o)
        var s = 1
        while (o.outWidth / (s * 2) >= 256) s *= 2
        BitmapFactory.decodeByteArray(bytes, 0, bytes.size, BitmapFactory.Options().apply { inSampleSize = s })
    } catch (_: Throwable) {
        null
    }
}
