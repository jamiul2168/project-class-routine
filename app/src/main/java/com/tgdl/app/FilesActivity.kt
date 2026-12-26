package com.tgdl.app

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Color
import android.graphics.Typeface
import android.net.Uri
import android.os.Bundle
import android.provider.MediaStore
import android.util.LruCache
import android.util.Size
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.BaseAdapter
import android.widget.FrameLayout
import android.widget.HorizontalScrollView
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ListView
import android.widget.ScrollView
import android.widget.TextView
import org.drinkless.tdlib.TdApi
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.concurrent.Executors

/** One finished file inside the "MovieDen Download" folder (read from the phone's MediaStore). */
class FileEntry(
    val uri: Uri, val name: String, val size: Long, val dateSec: Long, val mime: String?, val kind: FKind
) {
    /** Name + size: the identity used for "Watched" marks and folders. */
    val key: String = Library.key(name, size)
}

/**
 * Two pages behind the bottom bar:
 *  - Downloads: live progress of everything that is downloading now (progress bar, speed, time left, pause / cancel)
 *  - My Files: every finished download (play with any player, share, delete)
 */
/** A frame that is as high as it is wide (thumbnail tiles of the grid view). */
private class GridSquare(c: android.content.Context) : FrameLayout(c) {
    override fun onMeasure(w: Int, h: Int) {
        val side = MeasureSpec.makeMeasureSpec(MeasureSpec.getSize(w), MeasureSpec.EXACTLY)
        super.onMeasure(side, side)
    }
}

class FilesActivity : Activity() {
    companion object {
        fun intent(ctx: Context, tab: Int): Intent =
            Intent(ctx, FilesActivity::class.java).putExtra("tab", tab)
    }

    private var tab = 0
    private var builtDark = ""
    private lateinit var content: FrameLayout
    private lateinit var titleTv: TextView
    private lateinit var navHost: FrameLayout

    // ----- downloads page -----
    private var dlRoot: ScrollView? = null
    private var dlBox: LinearLayout? = null
    private var summaryBox: LinearLayout? = null
    private var emptyBox: View? = null
    private var whereBar: StorageBar? = null
    private var filesBar: StorageBar? = null
    private var stopWrap: LinearLayout? = null
    private var stopList: LinearLayout? = null
    private var stopTitle: TextView? = null
    private var stopKeys: Set<String> = emptySet()
    // finished downloads shown under the active ones
    private var doneWrap: LinearLayout? = null
    private var doneList: LinearLayout? = null
    private var doneTitle: TextView? = null
    private var doneKeys: List<String> = emptyList()
    private val rows = LinkedHashMap<Int, DlRow>()
    private var sumPct: TextView? = null
    private var sumTitle: TextView? = null
    private var sumSub: TextView? = null
    private var sumBar: DlProgress? = null
    private var sumPause: PillButton? = null

    // ----- files page -----
    private var filesRoot: LinearLayout? = null
    private var entries: List<FileEntry> = emptyList()
    private var shown: List<FileEntry> = emptyList()
    private var filter: FKind? = null
    private var adapter: FilesAdapter? = null
    private var summaryTv: TextView? = null
    private var chipsBox: LinearLayout? = null
    private var watchSum: TextView? = null
    private var blinkKey = ""          // video to scroll to and blink (Library key)
    private var blinkOn = false        // blinking right now
    private var blinkKeyShown = ""     // the video that blinks
    private var filesEmpty: View? = null
    private var filesShimmer: View? = null
    private var filesLoadedOnce = false
    private var listView: ListView? = null
    private var loading = false

    private val pool = Executors.newFixedThreadPool(2)
    private val thumbs = object : LruCache<String, Bitmap>(
        (Runtime.getRuntime().maxMemory() / 10).toInt().coerceAtMost(32 * 1024 * 1024)
    ) {
        override fun sizeOf(key: String, value: Bitmap): Int = value.byteCount
    }

    private var queued = false
    private var lastScrollAt = 0L
    /** True while the Downloads list is being scrolled: live updates wait, because changing texts mid-scroll forces layouts. */
    private fun scrolling() = android.os.SystemClock.uptimeMillis() - lastScrollAt < 250
    private var urlList: UrlDownloads? = null
    private var lastDlCount = -1
    private val fileListener: (TdApi.File) -> Unit = { schedule() }
    private val connListener: () -> Unit = { schedule() }

    private fun schedule() {
        Tg.main.post {
            if (!queued) {
                queued = true
                Tg.main.postDelayed({ queued = false; if (scrolling()) schedule() else tick() }, 300)
            }
        }
    }

    private fun tick() {
        if (isFinishing || isDestroyed) return
        val n = Tg.dl.size
        // something finished -> it is in the folder now
        if (lastDlCount > n) loadFiles()
        lastDlCount = n
        if (tab == 0) updateDownloads()
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        Fb.autoUpdate(applicationContext)
        builtDark = styleWindow()
        window.navigationBarColor = C.CARD
        if (Tg.isBanned() || Tg.authState !is TdApi.AuthorizationStateReady) {
            startActivity(Intent(this, StartActivity::class.java))
            finish()
            return
        }
        tab = intent.getIntExtra("tab", 0).coerceIn(0, 1)
        blinkKey = intent.getStringExtra("hl_key").orEmpty() // from "Watch progress": scroll to this video and make it blink

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            background = screenBg()
        }
        val bar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(20), dp(18), dp(16), dp(10))
        }
        titleTv = label("", 24f, true)
        bar.addView(titleTv, linear(0, WRAP, weight = 1f))
        bar.addView(languageButton(), linear(dp(40), dp(40), r = 8))
        bar.addView(themeButton(), linear(dp(40), dp(40)))
        root.addView(bar, linear(MATCH, WRAP))

        content = FrameLayout(this)
        root.addView(content, linear(MATCH, 0, weight = 1f))

        navHost = FrameLayout(this)
        root.addView(navHost, linear(MATCH, WRAP))
        setContentView(root)
        showTab(tab)
        Tg.loadQueue()
        lastDlCount = Tg.dl.size
        loadFiles()
    }

    fun showTab(t: Int) {
        selectMode = false
        selected.clear()
        tab = t
        navHost.removeAllViews()
        navHost.addView(BottomNav(this, if (t == 0) 1 else 3) { goTab(it) })
        content.removeAllViews()
        if (t == 0) {
            titleTv.text = tr("Downloads")
            content.addView(buildDownloads(), FrameLayout.LayoutParams(MATCH, MATCH))
            updateDownloads()
        } else {
            titleTv.text = tr("My Files")
            content.addView(buildFiles(), FrameLayout.LayoutParams(MATCH, MATCH))
            renderFiles()
        }
    }

    override fun onResume() {
        super.onResume()
        if (themeStale(builtDark)) { recreate(); return }
        Tg.fileListeners.add(fileListener)
        Tg.connListeners.add(connListener)
        Tg.main.removeCallbacks(liveTick)
        Tg.main.post(liveTick)
        lastDlCount = Tg.dl.size
        loadMarks()
        stopKeys = emptySet() // rebuild the stopped list, so its marks are fresh
        loadFiles()
        filesBar?.refresh()
        if (tab == 0) updateDownloads()
    }

    override fun onPause() {
        super.onPause()
        Tg.fileListeners.remove(fileListener)
        Tg.connListeners.remove(connListener)
        Tg.main.removeCallbacks(liveTick)
    }

    // ---- live speed + plain-words diagnosis (3 speeds, refreshed every second): see SpeedCard ----
    private var speedCard: SpeedCard? = null
    private var linkDone = -1
    private var liveOpen = -1
    private val liveTick = object : Runnable {
        override fun run() {
            // a link / YouTube download just finished: show the new file in My Files right away
            val done = UrlEngine.items.count { it.saved.isNotEmpty() }
            if (linkDone in 0 until done) loadFiles()
            linkDone = done
            if (!scrolling()) {
                // a download ended (finished, failed, removed): redraw the Downloads page at once, so the summary card
                // with its progress bar does not stay after the "Download complete" notification
                val open = Tg.dl.size + UrlEngine.items.count { it.saved.isEmpty() && !it.stopped }
                if (open != liveOpen) {
                    if (liveOpen > open) loadFiles()
                    liveOpen = open
                    if (tab == 0) updateDownloads()
                }
                speedCard?.update()
                if (tab == 0 && urlList?.refresh() == true) emptyBox?.visibility = View.GONE
            }
            Tg.main.postDelayed(this, if (scrolling()) 300L else 1000L)
        }
    }

    private fun liveCard(): View {
        val sc = SpeedCard(this)
        speedCard = sc
        return sc.view
    }

    override fun onDestroy() {
        super.onDestroy()
        pool.shutdown()
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (selectMode) { exitSelect(); return }
        goTab(0)
    }

    /** True when no link download is running (all of them paused or failed). */
    private fun urlsAllPaused(): Boolean =
        UrlEngine.items.filter { it.saved.isEmpty() && !it.stopped }.all { it.paused || it.error.isNotEmpty() }

    private fun svc(action: String, id: Int) {
        val i = Intent(this, DownloadService::class.java).setAction(action).putExtra("id", id)
        try {
            if (action == DownloadService.RESUME) startForegroundService(i) else startService(i)
        } catch (_: Throwable) {
        }
        Tg.main.postDelayed({ updateDownloads() }, 300)
        Tg.main.postDelayed({ updateDownloads() }, 1200)
    }

    // =====================================================================================
    //  DOWNLOADS PAGE
    // =====================================================================================
    private class DlRow(
        val root: LinearLayout, val name: TextView, val status: TextView, val pct: TextView,
        val bar: DlProgress, val toggle: IconTextButton
    ) { var watch: View? = null; var up: View? = null; var down: View? = null }

    /** The three link buttons (YouTube, FB / TikTok / IG, Play link): at the top of the Downloads tab. */
    private fun quickButtons(): View {
        // three separate buttons side by side: icon on top, short name below
        val quick = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        fun action(title: String, vararg icons: android.widget.ImageView, onClick: () -> Unit) {
            val t = card(pad = 10, radius = 16).apply {
                orientation = LinearLayout.VERTICAL
                gravity = Gravity.CENTER_HORIZONTAL
                isClickable = true
                isFocusable = true
                setOnClickListener { onClick() }
                setPadding(dp(4), dp(10), dp(4), dp(10))
            }
            val marks = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER }
            val size = if (icons.size > 1) 16 else 20
            icons.forEachIndexed { n, v -> marks.addView(v, linear(dp(size), dp(size), l = if (n == 0) 0 else 3)) }
            t.addView(marks, linear(MATCH, dp(20)))
            t.addView(label(tr(title), 12f, true).apply { gravity = Gravity.CENTER; setSingleLine(); ellipsize = android.text.TextUtils.TruncateAt.END }, linear(MATCH, WRAP, t = 6))
            quick.addView(t, linear(0, WRAP, weight = 1f, l = if (quick.childCount == 0) 0 else 8))
        }
        // brand logos keep their own colours (TikTok's one-colour mark follows the theme)
        fun brand(res: Int) = icon(res, C.TEXT, 20).apply { clearColorFilter() }
        action("YouTube", brand(R.drawable.ic_brand_youtube)) { youtubeLinkDialog() }
        action("FB / TikTok / IG", brand(R.drawable.ic_brand_facebook), icon(R.drawable.ic_brand_tiktok, C.TEXT, 16), brand(R.drawable.ic_brand_instagram)) { socialLinkDialog() }
        action("Play link", icon(R.drawable.ic_md_link, C.ACCENT, 20)) { playLinkDialog() }
        return quick
    }

    private fun buildDownloads(): View {
        rows.clear()
        val sv = ScrollView(this).apply {
            isVerticalScrollBarEnabled = false
            setOnScrollChangeListener { _, _, _, _, _ -> lastScrollAt = android.os.SystemClock.uptimeMillis() }
        }
        val col = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(16), dp(4), dp(16), dp(20))
        }
        sv.addView(col)
        dlRoot = sv

        col.addView(quickButtons(), linear(MATCH, WRAP, b = 12))
        val where = StorageBar(this)
        whereBar = where
        col.addView(where, linear(MATCH, WRAP, b = 12))
        col.addView(optionsCard(), linear(MATCH, WRAP, b = 12))
        col.addView(liveCard(), linear(MATCH, WRAP, b = 12))

        // overall summary card
        val sum = card(pad = 16)
        val top = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        val tcol = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        val st = label("", 16f, true)
        val ss = label("", 12f, false, C.SUB)
        tcol.addView(st)
        tcol.addView(ss, linear(WRAP, WRAP, t = 2))
        top.addView(tcol, linear(0, WRAP, weight = 1f))
        val sp = label("0%", 22f, true, C.ACCENT_TEXT).apply {
            background = rounded(C.ACCENT_SOFT, 14)
            setPadding(dp(14), dp(6), dp(14), dp(6))
        }
        top.addView(sp)
        sum.addView(top, linear(MATCH, WRAP))
        val bar = DlProgress(this, 10)
        sum.addView(bar, linear(MATCH, WRAP, t = 14))
        val btns = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        // these three buttons act on EVERYTHING: Telegram files and link downloads together
        val pauseAll = pill("Pause all", Btn.TONAL, true, auto = false) {
            if (Tg.dl.values.all { it.paused } && urlsAllPaused()) {
                if (Tg.dl.isNotEmpty()) svc(DownloadService.RESUME, -1)
                UrlEngine.resumeAll(this@FilesActivity)
            } else {
                if (Tg.dl.isNotEmpty()) svc(DownloadService.PAUSE, -1)
                UrlEngine.pauseAll(this@FilesActivity)
            }
            Tg.main.postDelayed({ updateDownloads() }, 300)
        }
        btns.addView(pauseAll, linear(0, WRAP, weight = 1f, r = 6))
        btns.addView(
            pill("Cancel all", Btn.DANGER, true, auto = false) {
                confirmDialog(
                    R.drawable.ic_trash, "Cancel all downloads?",
                    "Every download will be stopped. What is already downloaded is kept: start the file again later and it continues from where it stopped.",
                    "Cancel all", danger = true, cancelText = "Keep"
                ) {
                    if (Tg.dl.isNotEmpty()) svc(DownloadService.CANCEL, -1)
                    UrlEngine.cancelAll(this@FilesActivity)
                    Tg.main.postDelayed({ updateDownloads() }, 300)
                }
            },
            linear(0, WRAP, weight = 1f, l = 6)
        )
        sum.addView(btns, linear(MATCH, WRAP, t = 14))
        col.addView(sum, linear(MATCH, WRAP, b = 14))
        summaryBox = sum
        sumTitle = st; sumSub = ss; sumPct = sp; sumBar = bar; sumPause = pauseAll

        val list = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        col.addView(list, linear(MATCH, WRAP))
        dlBox = list

        // link downloads (dl=1)
        val urls = UrlDownloads(this) { updateDownloads() }
        col.addView(urls, linear(MATCH, WRAP))
        urlList = urls

        // stopped (cancelled / interrupted) downloads: resume one by one or all together
        val sw = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; visibility = View.GONE }
        val sh = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        val stt = label("Stopped", 16f, true)
        sh.addView(stt, linear(0, WRAP, weight = 1f))
        sh.addView(pill("Resume all", Btn.PRIMARY, true, auto = false) {
            Tg.stopped.values.filter { !Tg.isSavedDl(it) }.forEach { resumeStopped(it) }
            UrlEngine.resumeStopped(this@FilesActivity)
            Tg.main.postDelayed({ updateDownloads() }, 300)
        }, linear(WRAP, WRAP, r = 6))
        sh.addView(pill("Clear all", Btn.DANGER, true, auto = false) {
            confirmDialog(
                R.drawable.ic_trash, "Clear stopped downloads?",
                "The partly downloaded data of every stopped file is deleted.", "Clear all", danger = true, cancelText = "Keep"
            ) { svc(DownloadService.DISCARD, -1); UrlEngine.discardStopped(this@FilesActivity); Tg.main.postDelayed({ updateDownloads() }, 300) }
        }, linear(WRAP, WRAP))
        sw.addView(sh, linear(MATCH, WRAP, b = 10))
        val sl = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        sw.addView(sl, linear(MATCH, WRAP))
        col.addView(sw, linear(MATCH, WRAP, t = 10))
        stopWrap = sw; stopList = sl; stopTitle = stt; stopKeys = emptySet()

        // completed downloads (the same files as in My Files, newest first)
        val dw = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; visibility = View.GONE }
        val dh = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        val dt = label("Completed", 16f, true)
        dh.addView(dt, linear(0, WRAP, weight = 1f))
        dh.addView(pill("See all", Btn.GHOST, true, auto = false) { goTab(1) }, linear(WRAP, WRAP))
        dw.addView(dh, linear(MATCH, WRAP, b = 10))
        val dl2 = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        dw.addView(dl2, linear(MATCH, WRAP))
        col.addView(dw, linear(MATCH, WRAP, t = 14))
        doneWrap = dw; doneList = dl2; doneTitle = dt; doneKeys = emptyList()

        // empty state
        val empty = emptyState(
            R.drawable.ic_download, "No active downloads",
            "Open the website, choose a movie and tap \"Download in App\".\nProgress shows up here.",
            "Visit site"
        ) { openSite() }
        col.addView(empty, linear(MATCH, WRAP, t = 40))
        emptyBox = empty
        return sv
    }

    /** Folded card with the download options: parallel count, Wi-Fi only, battery, schedule, duplicates, auto retry, sound. */
    /** One big tile button: round icon badge, title, small status line. */
    private fun tile(iconRes: Int, title: String, sub: String, onClick: () -> Unit): Pair<LinearLayout, TextView> {
        val t = card(pad = 12, radius = 18).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            isClickable = true
            isFocusable = true
            setOnClickListener { onClick() }
        }
        val badge = FrameLayout(this).apply {
            background = android.graphics.drawable.GradientDrawable().apply { shape = android.graphics.drawable.GradientDrawable.OVAL; setColor(C.ACCENT_SOFT) }
        }
        badge.addView(icon(iconRes, C.ACCENT, 20), FrameLayout.LayoutParams(dp(20), dp(20), Gravity.CENTER))
        t.addView(badge, linear(dp(40), dp(40), r = 10))
        val tx = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        tx.addView(label(title, 14f, true).apply { setSingleLine(); ellipsize = android.text.TextUtils.TruncateAt.END })
        val subTv = label(sub, 11.5f, false, C.SUB).apply { setSingleLine(); ellipsize = android.text.TextUtils.TruncateAt.END }
        tx.addView(subTv, linear(WRAP, WRAP, t = 1))
        t.addView(tx, linear(0, WRAP, weight = 1f))
        t.addView(icon(R.drawable.ic_chevron, C.SUB, 16), linear(dp(16), dp(16), l = 4))
        return Pair(t, subTv)
    }

    /** One tile button "Download options" that opens the pop-up with all the options. */
    private fun optionsCard(): View =
        tile(R.drawable.ic_settings, "Download options", "Speed, Wi-Fi, schedule...") { optionsDialog() }.first

    /** Pop-up with every download option. */
    private fun optionsDialog() {
        val body = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }

        var target = body // where row() and limit() put things: a tab page, later the body again
        fun row(title: String, sub: String, on: Boolean, set: (Boolean) -> Unit) {
            target.addView(switchRow(title, sub, on, set).first, linear(MATCH, WRAP, t = 10))
        }
        // how many downloads at the same time (1..5)
        fun limit(start: Int, unlimited: Boolean = false, save: (Int) -> Unit) {
            val tv = label("", 12f, false, C.SUB)
            val box = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
            box.addView(label("Most downloads at the same time", 14f, true))
            box.addView(tv, linear(WRAP, WRAP, t = 1))
            val sb = android.widget.SeekBar(this).apply {
                max = if (unlimited) 5 else 4 // the extra last step = unlimited
                progress = start - 1
                // the app's accent instead of the system colour
                progressTintList = android.content.res.ColorStateList.valueOf(C.ACCENT)
                thumbTintList = android.content.res.ColorStateList.valueOf(C.ACCENT)
                progressBackgroundTintList = android.content.res.ColorStateList.valueOf(C.TRACK)
            }
            fun txt(n: Int) { tv.text = if (n > 5) tr("Unlimited: all downloads start together") else if (n == 1) tr("1 file at a time, in list order") else trf("{0} files at the same time, the rest wait in line", n) }
            txt(start)
            sb.setOnSeekBarChangeListener(object : android.widget.SeekBar.OnSeekBarChangeListener {
                override fun onProgressChanged(s: android.widget.SeekBar?, p: Int, fromUser: Boolean) { txt(p + 1) }
                override fun onStartTrackingTouch(s: android.widget.SeekBar?) {}
                override fun onStopTrackingTouch(s: android.widget.SeekBar?) { save((s?.progress ?: 2) + 1) }
            })
            box.addView(sb, linear(MATCH, WRAP, t = 6))
            box.background = ripple(C.FIELD, 14)
            box.setPadding(dp(14), dp(12), dp(14), dp(10))
            target.addView(box, linear(MATCH, WRAP, t = 10))
        }
        val wifiSub = "On mobile data downloads wait and continue on Wi-Fi"

        // --- tabs: Telegram | YouTube | Link ---
        val pages = List(3) { LinearLayout(this).apply { orientation = LinearLayout.VERTICAL } }
        val bar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            background = rounded(C.FIELD, 14)
            setPadding(dp(4), dp(4), dp(4), dp(4))
        }
        val tabs = listOf("Telegram", "YouTube", "Link").map { name ->
            label(tr(name), 13.5f, true).apply { gravity = Gravity.CENTER; setPadding(0, dp(9), 0, dp(9)); isClickable = true }
        }
        fun show(n: Int) {
            for (k in 0..2) {
                pages[k].visibility = if (k == n) View.VISIBLE else View.GONE
                tabs[k].background = if (k == n) rounded(C.CARD, 11) else null
                tabs[k].setTextColor(if (k == n) C.ACCENT_TEXT else C.SUB)
            }
        }
        tabs.forEachIndexed { n, t -> t.setOnClickListener { show(n) }; bar.addView(t, linear(0, WRAP, weight = 1f)) }
        body.addView(bar, linear(MATCH, WRAP, t = 6))
        pages.forEach { body.addView(it, linear(MATCH, WRAP)) }
        show(0)

        target = pages[0]
        row("Smart speed", "Starts with 1 download, the rest wait. More start only while the total speed grows.", Opts.smart(this)) { Opts.setSmart(this, it) }
        limit(Opts.maxActive(this)) { Opts.setMaxActive(this, it); if (Tg.dl.isNotEmpty()) svc(DownloadService.PUMP, -1) }
        row("Wi-Fi only", wifiSub, Opts.wifiOnly(this)) {
            // keep the other two as they are: until first changed they follow this one
            for (k in listOf("yt", "link")) Opts.setWifiFor(this, k, Opts.wifiFor(this, k))
            Opts.setWifiOnly(this, it)
        }
        for ((n, kind) in listOf("yt", "link").withIndex()) {
            target = pages[n + 1]
            row("Auto (by internet speed)", "The number goes up or down with your speed. The slider below is the most it may use.", Opts.autoFor(this, kind)) { Opts.setAutoFor(this, kind, it) }
            limit(Opts.maxFor(this, kind), unlimited = true) { Opts.setMaxFor(this, kind, it) }
            row("Wi-Fi only", wifiSub, Opts.wifiFor(this, kind)) { Opts.setWifiFor(this, kind, it); UrlEngine.kick(this) }
        }
        target = body // the options below are outside the tabs
        body.addView(label(tr("Other options"), 13f, true, C.ACCENT_TEXT), linear(MATCH, WRAP, t = 16))
        row("Pause when battery is low", "Pauses at 15% or less, continues when charging", Opts.lowBattery(this)) { Opts.setLowBattery(this, it) }
        // --- time window ---
        run {
            val sub = label("", 12f, false, C.SUB)
            fun upd() {
                val on = Opts.schedOn(this)
                sub.text = if (on) trf("Only between {0}:00 and {1}:00  (tap to change)",
                    Opts.schedStart(this).toString().padStart(2, '0'), Opts.schedEnd(this).toString().padStart(2, '0'))
                else tr("Download at any time")
            }
            val r = LinearLayout(this).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                background = ripple(C.FIELD, 14)
                setPadding(dp(14), dp(12), dp(14), dp(12))
                isClickable = true
            }
            val tx = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; isClickable = true }
            tx.addView(label("Download only at night / set time", 14f, true))
            tx.addView(sub, linear(WRAP, WRAP, t = 1))
            r.addView(tx, linear(0, WRAP, weight = 1f, r = 8))
            fun pickHours() {
                android.app.TimePickerDialog(this, { _, h1, _ ->
                    android.app.TimePickerDialog(this, { _, h2, _ ->
                        Opts.setSched(this, h1, h2); upd()
                    }, Opts.schedEnd(this), 0, true).apply { setTitle(tr("End time")) }.show()
                }, Opts.schedStart(this), 0, true).apply { setTitle(tr("Start time")) }.show()
            }
            val sw = AppSwitch(this).apply {
                isChecked = Opts.schedOn(this@FilesActivity)
                setOnCheckedChangeListener { _, v -> Opts.setSchedOn(this@FilesActivity, v); upd(); if (v) pickHours() }
                isClickable = false // the row takes the tap
                isFocusable = false
            }
            // tap the text: change the hours when it is ON, otherwise switch it ON; tap elsewhere on the row: flip it
            tx.setOnClickListener { if (sw.isChecked) pickHours() else sw.toggle() }
            r.setOnClickListener { sw.toggle() }
            r.addView(sw, linear(WRAP, WRAP))
            upd()
            body.addView(r, linear(MATCH, WRAP, t = 10))
        }
        // --- duplicate files ---
        run {
            val modes = arrayOf("Ask me", "Skip them", "Download again")
            val sub = label("", 12f, false, C.SUB)
            fun upd() { sub.text = trf("Files already in My Files: {0}  (tap to change)", tr(modes[Opts.dupMode(this)])) }
            val tx = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; isClickable = true }
            tx.addView(label("Duplicate files", 14f, true))
            tx.addView(sub, linear(WRAP, WRAP, t = 1))
            tx.setOnClickListener {
                val list = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
                lateinit var pick: android.app.Dialog
                modes.forEachIndexed { i, m ->
                    val on = i == Opts.dupMode(this)
                    val r = LinearLayout(this).apply {
                        orientation = LinearLayout.HORIZONTAL
                        gravity = Gravity.CENTER_VERTICAL
                        background = if (on) android.graphics.drawable.GradientDrawable().apply {
                            setColor(C.ACCENT_SOFT); cornerRadius = dp(14).toFloat(); setStroke(dp(2), C.ACCENT)
                        } else outlined(C.CARD, 14)
                        setPadding(dp(14), dp(14), dp(14), dp(14))
                        isClickable = true
                        isFocusable = true
                        setOnClickListener { Opts.setDupMode(this@FilesActivity, i); upd(); pick.dismiss() }
                    }
                    r.addView(label(m, 15f, true), linear(0, WRAP, weight = 1f))
                    if (on) r.addView(icon(R.drawable.ic_check, C.ACCENT, 18), linear(dp(18), dp(18)))
                    list.addView(r, linear(MATCH, WRAP, b = 8))
                }
                pick = appDialog("Duplicate files", "What to do with files that are already in My Files", list,
                    pill("Close", Btn.TONAL, auto = false) { pick.dismiss() })
                pick.show()
            }
            upd()
            body.addView(tx, linear(MATCH, WRAP, t = 12))
        }
        // --- connections per file (like a download manager) ---
        run {
            val steps = listOf(1, 4, 8, 16)
            fun nameOf(n: Int) = when (n) { 1 -> tr("1 connection (off)"); 16 -> trf("{0} connections (fastest)", n); else -> trf("{0} connections", n) }
            val sub = label("", 12f, false, C.SUB)
            fun upd() { sub.text = trf("Links and YouTube: {0}  (tap to change)", nameOf(Opts.connections(this))) }
            val tx = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; isClickable = true }
            tx.addView(label("Full speed", 14f, true))
            tx.addView(sub, linear(WRAP, WRAP, t = 1))
            tx.setOnClickListener {
                val list = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
                lateinit var pick: android.app.Dialog
                steps.forEach { n ->
                    val on = n == Opts.connections(this)
                    val r = LinearLayout(this).apply {
                        orientation = LinearLayout.HORIZONTAL
                        gravity = Gravity.CENTER_VERTICAL
                        background = if (on) android.graphics.drawable.GradientDrawable().apply {
                            setColor(C.ACCENT_SOFT); cornerRadius = dp(14).toFloat(); setStroke(dp(2), C.ACCENT)
                        } else outlined(C.CARD, 14)
                        setPadding(dp(14), dp(14), dp(14), dp(14))
                        isClickable = true
                        isFocusable = true
                        setOnClickListener { Opts.setConnections(this@FilesActivity, n); upd(); pick.dismiss() }
                    }
                    r.addView(label(nameOf(n), 15f, true), linear(0, WRAP, weight = 1f))
                    if (on) r.addView(icon(R.drawable.ic_check, C.ACCENT, 18), linear(dp(18), dp(18)))
                    list.addView(r, linear(MATCH, WRAP, b = 8))
                }
                pick = appDialog("Full speed", "One file is downloaded with several connections at once, so your whole internet speed is used. If a site is slow or refuses, choose fewer.", list,
                    pill("Close", Btn.TONAL, auto = false) { pick.dismiss() })
                pick.show()
            }
            upd()
            body.addView(tx, linear(MATCH, WRAP, t = 12))
        }
        // --- file name template (files saved from links) ---
        run {
            fun example(t: String) = t.replace("{site}", "Facebook").replace("{date}", "2026-12-22").replace("{title}", tr("Title"))
            val sub = label("", 12f, false, C.SUB)
            fun upd() { sub.text = trf("Link files: {0}  (tap to change)", example(Naming.get(this))) }
            val tx = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; isClickable = true }
            tx.addView(label("File name", 14f, true))
            tx.addView(sub, linear(WRAP, WRAP, t = 1))
            tx.setOnClickListener {
                val list = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
                lateinit var pick: android.app.Dialog
                Naming.presets.forEach { t ->
                    val on = t == Naming.get(this)
                    val r = LinearLayout(this).apply {
                        orientation = LinearLayout.HORIZONTAL
                        gravity = Gravity.CENTER_VERTICAL
                        background = if (on) android.graphics.drawable.GradientDrawable().apply {
                            setColor(C.ACCENT_SOFT); cornerRadius = dp(14).toFloat(); setStroke(dp(2), C.ACCENT)
                        } else outlined(C.CARD, 14)
                        setPadding(dp(14), dp(14), dp(14), dp(14))
                        isClickable = true
                        isFocusable = true
                        setOnClickListener { Naming.set(this@FilesActivity, t); upd(); pick.dismiss() }
                    }
                    r.addView(label(example(t), 15f, true), linear(0, WRAP, weight = 1f))
                    if (on) r.addView(icon(R.drawable.ic_check, C.ACCENT, 18), linear(dp(18), dp(18)))
                    list.addView(r, linear(MATCH, WRAP, b = 8))
                }
                pick = appDialog("File name", "How files saved from links are named: YouTube, Facebook, TikTok, Instagram and direct links", list,
                    pill("Close", Btn.TONAL, auto = false) { pick.dismiss() })
                pick.show()
            }
            upd()
            body.addView(tx, linear(MATCH, WRAP, t = 12))
        }
        row("One notification per batch", "A single \"done\" notification when all files are finished", Opts.singleNotif(this)) { Opts.setSingleNotif(this, it) }
        row("Retry when network returns", "Failed downloads start again by themselves", Opts.autoRetry(this)) { Opts.setAutoRetry(this, it) }
        row("Sound when finished", "Play the notification sound for a finished file", Opts.soundDone(this)) { Opts.setSoundDone(this, it) }
        lateinit var dlg: android.app.Dialog
        dlg = appDialog("Download options", null, body, pill("Close", Btn.TONAL, auto = false) { dlg.dismiss() })
        dlg.show()
    }

    /** The app's own pop-up (rounded card, title, scrolling content) - same look as the language picker and confirm dialogs. */
    private fun appDialog(title: String, subtitle: String?, content: View, buttons: View?): android.app.Dialog {
        val d = android.app.Dialog(this)
        d.requestWindowFeature(android.view.Window.FEATURE_NO_TITLE)
        val box = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            background = rounded(C.CARD, 24)
            setPadding(dp(20), dp(22), dp(20), dp(16))
        }
        box.addView(label(title, 18f, true))
        if (subtitle != null) box.addView(label(subtitle, 12f, false, C.SUB), linear(WRAP, WRAP, t = 2))
        val sv = android.widget.ScrollView(this).apply { isVerticalScrollBarEnabled = false; addView(content) }
        box.addView(sv, linear(MATCH, 0, t = 14, weight = 1f))
        if (buttons != null) box.addView(buttons, linear(MATCH, WRAP, t = 14))
        d.setContentView(box)
        d.popIn(box)
        d.window?.apply {
            setBackgroundDrawable(android.graphics.drawable.ColorDrawable(Color.TRANSPARENT))
            val m = resources.displayMetrics
            setLayout((m.widthPixels * 0.9f).toInt(), (m.heightPixels * 0.85f).toInt().coerceAtMost(dp(640)))
        }
        return d
    }

    private fun emptyState(res: Int, title: String, msg: String, action: String?, onAction: () -> Unit): View {
        val box = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; gravity = Gravity.CENTER_HORIZONTAL }
        box.addView(EmptyArt(this, res), linear(dp(132), dp(132)))
        box.addView(label(title, 18f, true), linear(WRAP, WRAP, t = 18))
        box.addView(label(msg, 13f, false, C.SUB).apply { gravity = Gravity.CENTER; setLineSpacing(0f, 1.15f) }, linear(WRAP, WRAP, t = 6))
        if (action != null) box.addView(pill(action, Btn.PRIMARY, true) { onAction() }, linear(WRAP, WRAP, t = 18))
        return box
    }

    private fun makeRow(d: Dl): DlRow {
        val r = card(pad = 14, radius = 16)
        val head = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        val kind = kindOf(null, d.name)
        val tile = FrameLayout(this).apply { background = rounded(C.ACCENT_SOFT, 12) }
        tile.addView(icon(kind.icon, C.ACCENT, 22), FrameLayout.LayoutParams(dp(22), dp(22), Gravity.CENTER))
        head.addView(tile, linear(dp(44), dp(44), r = 12))
        val col = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        val nm = label(d.name, 14f, true).apply {
            maxLines = 2
            ellipsize = android.text.TextUtils.TruncateAt.MIDDLE
        }
        col.addView(nm)
        val stt = label("", 12f, false, C.SUB)
        col.addView(stt, linear(WRAP, WRAP, t = 2))
        head.addView(col, linear(0, WRAP, weight = 1f))
        val pc = label("", 14f, true, C.ACCENT_TEXT)
        head.addView(pc, linear(WRAP, WRAP, l = 8))
        r.addView(head, linear(MATCH, WRAP))
        val bar = DlProgress(this, 8)
        r.addView(bar, linear(MATCH, WRAP, t = 12))
        val acts = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.END }
        val toggle = iconTextButton(R.drawable.ic_pause, "Pause", C.ACCENT, C.ACCENT_SOFT) {
            val cur = Tg.dl[d.fileId] ?: return@iconTextButton
            svc(if (cur.paused) DownloadService.RESUME else DownloadService.PAUSE, d.fileId)
        }
        val cancel = iconTextButton(R.drawable.ic_close, "Cancel", C.DANGER, C.DANGER_SOFT) {
            confirmDialog(
                R.drawable.ic_trash, "Cancel download?", d.name + "\n\nProgress is kept. Find it in Downloads > Stopped and resume any time.", "Cancel download", danger = true, cancelText = "Keep"
            ) { svc(DownloadService.CANCEL, d.fileId) }
        }
        var watchBtn: View? = null
        // Watch now: plays the part that is already downloaded inside the app
        if (kind == FKind.VIDEO || kind == FKind.AUDIO) {
            val watch = iconTextButton(R.drawable.ic_play, if (kind == FKind.VIDEO) "Watch Now" else "Listen", C.ON_ACCENT, C.ACCENT, primary = true) {
                val cur = Tg.dl[d.fileId] ?: return@iconTextButton
                // paused: Watch continues the download by itself, otherwise the player waits forever for missing parts
                if (cur.paused) svc(DownloadService.RESUME, cur.fileId)
                // the other running downloads of the same kind (episodes of a series) are the playlist: Next / Previous / list
                val live = Tg.dl.values.filter { x -> kindOf(mimeFor(x.name), x.name) == kind }.sortedWith(compareBy(NaturalOrder) { x -> x.name })
                if (live.size > 1 && live.any { x -> x.fileId == cur.fileId }) {
                    PlayerActivity.start(this@FilesActivity, cur.fileId, cur.name, live.map { x -> x.fileId }.toIntArray(), live.map { x -> x.name }.toTypedArray())
                } else {
                    PlayerActivity.start(this@FilesActivity, cur.fileId, cur.name)
                }
            }
            acts.addView(watch, linear(0, dp(44), weight = 1f, r = 8))
            watchBtn = watch
        }
        acts.addView(toggle, linear(0, dp(44), weight = 1f, r = 8))
        acts.addView(cancel, linear(0, dp(44), weight = 1f))
        r.addView(acts, linear(MATCH, WRAP, t = 12))
        // list order = download order: arrows move the file up / down (long press = first / last)
        val ord = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.END }
        val up = iconButton(R.drawable.ic_chevron, C.SUB, C.FIELD, 38) { Tg.moveDl(d.fileId, -1); updateDownloads() }
        up.rotation = -90f
        up.setOnLongClickListener { Tg.moveDl(d.fileId, -2); updateDownloads(); true }
        val down = iconButton(R.drawable.ic_chevron, C.SUB, C.FIELD, 38) { Tg.moveDl(d.fileId, 1); updateDownloads() }
        down.rotation = 90f
        down.setOnLongClickListener { Tg.moveDl(d.fileId, 2); updateDownloads(); true }
        ord.addView(up, linear(dp(38), dp(38), t = 8, r = 6))
        ord.addView(down, linear(dp(38), dp(38), t = 8))
        r.addView(ord, linear(MATCH, WRAP))
        return DlRow(r, nm, stt, pc, bar, toggle).also { it.watch = watchBtn; it.up = up; it.down = down }
    }

    private fun resumeStopped(d: Dl) {
        val i = Intent(this, DownloadService::class.java).setAction(DownloadService.ADD)
            .putExtra("id", d.fileId).putExtra("name", d.name).putExtra("size", d.size)
            .putExtra("rid", d.rid).putExtra("uid", d.uid).putExtra("chat", d.chat).putExtra("msg", d.msg)
        try { startForegroundService(i) } catch (_: Throwable) { }
        Tg.main.postDelayed({ updateDownloads() }, 300)
        Tg.main.postDelayed({ updateDownloads() }, 1200)
    }

    /** Finished downloads (latest 30) under the active ones; tap = play / open. */
    private fun updateCompleted(): Boolean {
        val dw = doneWrap ?: return false
        val dl = doneList ?: return false
        val list = entries.sortedByDescending { it.dateSec }.take(30)
        dw.visibility = if (list.isEmpty()) View.GONE else View.VISIBLE
        doneTitle?.text = trf("Completed  •  {0}", entries.size)
        val keys = list.map { it.uri.toString() + "|" + markOf(it.name, it.size) }
        if (keys != doneKeys) {
            doneKeys = keys
            dl.removeAllViews()
            list.forEach { e ->
                val r = card(pad = 12, radius = 16)
                val head = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
                val tile = FrameLayout(this).apply { background = rounded(C.FIELD, 12) }
                tile.clipToOutline = true
                val pic = ImageView(this).apply { scaleType = ImageView.ScaleType.CENTER_CROP }
                val kindIc = icon(e.kind.icon, C.ACCENT, 20)
                tile.addView(pic, FrameLayout.LayoutParams(MATCH, MATCH))
                tile.addView(kindIc, FrameLayout.LayoutParams(dp(20), dp(20), Gravity.CENTER))
                head.addView(tile, linear(dp(72), dp(40), r = 12))
                if (e.kind == FKind.VIDEO || e.kind == FKind.IMAGE || e.kind == FKind.AUDIO) DlThumbs.bind(this, e.uri, pic, kindIc)
                val col = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
                col.addView(label(e.name, 14f, true).apply { maxLines = 2; ellipsize = android.text.TextUtils.TruncateAt.MIDDLE })
                col.addView(label(tr("Completed") + "  •  " + fmtSize(e.size), 12f, false, C.SUB), linear(WRAP, WRAP, t = 2))
                val mark = markOf(e.name, e.size)
                if (mark.isNotEmpty()) col.addView(label(mark, 12f, true, if (e.key == lastKey) C.ACCENT_TEXT else C.OK), linear(WRAP, WRAP, t = 2))
                head.addView(col, linear(0, WRAP, weight = 1f))
                head.addView(icon(R.drawable.ic_play, C.SUB, 18), linear(dp(18), dp(18), l = 8))
                r.addView(head, linear(MATCH, WRAP))
                r.isClickable = true
                r.setOnClickListener { openCompleted(e, list) }
                dl.addView(r, linear(MATCH, WRAP, b = 10))
            }
        }
        return list.isNotEmpty()
    }

    private fun openCompleted(e: FileEntry, list: List<FileEntry>) {
        if (e.kind == FKind.VIDEO || e.kind == FKind.AUDIO) {
            val pl = list.filter { it.kind == FKind.VIDEO || it.kind == FKind.AUDIO }
            val idx = pl.indexOfFirst { it.uri == e.uri }
            if (idx >= 0) {
                PlayerActivity.startLocal(
                    this, pl.map { it.uri.toString() }.toTypedArray(), pl.map { it.name }.toTypedArray(),
                    pl.map { it.size }.toLongArray(), idx
                )
                return
            }
        }
        openWith(e.uri, e.name)
    }

    private fun updateStopped(): Boolean {
        val sw = stopWrap ?: return false
        val sl = stopList ?: return false
        val st = Tg.stopped.values.filter { !Tg.isSavedDl(it) && !Tg.dl.containsKey(it.fileId) }.sortedBy { it.name }
        UrlEngine.load(this)
        val su = UrlEngine.items.filter { it.saved.isEmpty() && it.stopped }.sortedBy { it.name } // stopped link downloads
        val anyStopped = st.isNotEmpty() || su.isNotEmpty()
        sw.visibility = if (anyStopped) View.VISIBLE else View.GONE
        stopTitle?.text = trf("Stopped  •  {0}", st.size + su.size)
        val keys = st.map { "t" + it.fileId }.toSet() + su.map { "u" + it.id }
        if (keys != stopKeys) {
            stopKeys = keys
            sl.removeAllViews()
            st.forEach { d ->
                val p = if (d.size > 0) (d.done * 100 / d.size).toInt().coerceIn(0, 99) else 0
                val r = card(pad = 12, radius = 16)
                val head = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
                val tile = FrameLayout(this).apply { background = rounded(C.WARN_SOFT, 12) }
                tile.addView(icon(kindOf(null, d.name).icon, C.WARN, 20), FrameLayout.LayoutParams(dp(20), dp(20), Gravity.CENTER))
                head.addView(tile, linear(dp(40), dp(40), r = 12))
                val col = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
                col.addView(label(d.name, 14f, true).apply { maxLines = 2; ellipsize = android.text.TextUtils.TruncateAt.MIDDLE })
                col.addView(label(trf("Stopped  •  {0}%  •  {1} / {2}", p, fmtSize(d.done), fmtSize(d.size)), 12f, false, C.SUB), linear(WRAP, WRAP, t = 2))
                val mark = markOf(d.name, d.size)
                if (mark.isNotEmpty()) col.addView(label(mark, 12f, true, C.OK), linear(WRAP, WRAP, t = 2))
                head.addView(col, linear(0, WRAP, weight = 1f))
                head.addView(iconTextButton(R.drawable.ic_play, "Resume", C.ON_ACCENT, C.ACCENT, primary = true, heightDp = 40) { resumeStopped(d) }, linear(WRAP, dp(40), l = 8))
                head.addView(iconButton(R.drawable.ic_trash, C.DANGER, C.DANGER_SOFT, 44) {
                    confirmDialog(R.drawable.ic_trash, "Delete partial download?", d.name, "Delete", danger = true) {
                        svc(DownloadService.DISCARD, d.fileId)
                    }
                }, linear(dp(44), dp(44), l = 6))
                r.addView(head, linear(MATCH, WRAP))
                val b = DlProgress(this, 6)
                b.set(p / 100f, false)
                r.addView(b, linear(MATCH, WRAP, t = 10))
                sl.addView(r, linear(MATCH, WRAP, b = 10))
            }
            su.forEach { d ->
                val p = if (d.size > 0) (d.done * 100 / d.size).toInt().coerceIn(0, 99) else 0
                val r = card(pad = 12, radius = 16)
                val head = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
                val tile = FrameLayout(this).apply { background = rounded(C.WARN_SOFT, 12) }
                tile.addView(icon(kindOf(null, d.name).icon, C.WARN, 20), FrameLayout.LayoutParams(dp(20), dp(20), Gravity.CENTER))
                head.addView(tile, linear(dp(40), dp(40), r = 12))
                val col = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
                col.addView(label(d.name, 14f, true).apply { maxLines = 2; ellipsize = android.text.TextUtils.TruncateAt.MIDDLE })
                col.addView(label(trf("Stopped  •  {0}%  •  {1} / {2}", p, fmtSize(d.done), fmtSize(d.size)), 12f, false, C.SUB), linear(WRAP, WRAP, t = 2))
                head.addView(col, linear(0, WRAP, weight = 1f))
                head.addView(iconTextButton(R.drawable.ic_play, "Resume", C.ON_ACCENT, C.ACCENT, primary = true, heightDp = 40) {
                    UrlEngine.resume(this, d); updateDownloads()
                }, linear(WRAP, dp(40), l = 8))
                head.addView(iconButton(R.drawable.ic_trash, C.DANGER, C.DANGER_SOFT, 44) {
                    confirmDialog(R.drawable.ic_trash, "Delete partial download?", d.name, "Delete", danger = true) {
                        UrlEngine.remove(this, d); updateDownloads()
                    }
                }, linear(dp(44), dp(44), l = 6))
                r.addView(head, linear(MATCH, WRAP))
                val b = DlProgress(this, 6)
                b.set(p / 100f, false)
                r.addView(b, linear(MATCH, WRAP, t = 10))
                sl.addView(r, linear(MATCH, WRAP, b = 10))
            }
        }
        return anyStopped
    }

    private fun updateDownloads() {
        val box = dlBox ?: return
        val list = Tg.dl.values.sortedBy { it.order } // list order = download order
        val has = list.isNotEmpty()
        UrlEngine.load(this)
        val urlOpen = UrlEngine.items.filter { it.saved.isEmpty() && !it.stopped } // link downloads that are not stopped
        val hasAny = has || urlOpen.isNotEmpty()
        whereBar?.refresh()
        val hasStopped = updateStopped()
        val hasDone = updateCompleted()
        val hasUrl = urlList?.refresh() == true
        summaryBox?.visibility = if (hasAny) View.VISIBLE else View.GONE
        emptyBox?.visibility = if (hasAny || hasStopped || hasDone || hasUrl) View.GONE else View.VISIBLE

        // rebuild only when the set of downloads changed; otherwise update in place (no flicker)
        if (rows.keys.toList() != list.map { it.fileId }) {
            box.removeAllViews()
            rows.clear()
            list.forEach { d ->
                val r = makeRow(d)
                rows[d.fileId] = r
                box.addView(r.root, linear(MATCH, WRAP, b = 10))
            }
        }
        if (!hasAny) return

        // one summary for everything: Telegram files and link downloads together
        val urlRunning = urlOpen.any { it.running }
        val count = list.size + urlOpen.size
        val total = list.sumOf { it.size } + urlOpen.sumOf { it.size }
        val done = list.sumOf { it.done } + urlOpen.sumOf { it.done }
        val speed = list.sumOf { it.speed } + urlOpen.sumOf { it.speed }
        val allPaused = list.all { it.paused } && urlOpen.all { it.paused || it.error.isNotEmpty() }
        val p = if (total > 0) (done * 100 / total).toInt().coerceIn(0, 100) else 0
        sumTitle?.text = trf(if (allPaused) "Paused  •  {0} file(s)" else "Downloading {0} file(s)", count)
        // everything is downloaded and only video + sound are being joined: show that progress, not "100%"
        val merging = !has && urlOpen.isNotEmpty() && urlOpen.all { it.running && it.merge >= 0 }
        val eta = if (!allPaused && speed > 0 && total > done) fmtEta((total - done) / speed) else ""
        sumSub?.text = when {
            allPaused -> fmtSize(done) + " / " + fmtSize(total)
            Tg.conn.isNotEmpty() && has && !urlRunning -> Tg.conn
            else -> fmtSize(done) + " / " + fmtSize(total) +
                (if (speed > 0) "  •  " + fmtSize(speed) + "/s" else "") + (if (eta.isNotEmpty()) "  •  $eta left" else "")
        }
        sumPct?.text = if (total > 0) "$p%" else "…"
        sumBar?.apply {
            set(p / 100f, true)
            indeterminate = total <= 0 && !allPaused
            active = !allPaused && (Tg.conn.isEmpty() || urlRunning)
        }
        sumPause?.text = if (allPaused) "Resume all" else "Pause all"
        if (merging) {
            val m = urlOpen.sumOf { it.merge } / urlOpen.size
            sumTitle?.text = tr("✨ Converting your video...")
            sumPct?.text = "$m%"
            sumBar?.set(m / 100f, true)
        }

        list.forEachIndexed { idx, d ->
            val r = rows[d.fileId] ?: return@forEachIndexed
            r.name.text = if (list.size > 1) (idx + 1).toString() + ".  " + d.name else d.name
            r.up?.visibility = if (list.size > 1) View.VISIBLE else View.GONE
            r.down?.visibility = if (list.size > 1) View.VISIBLE else View.GONE
            r.up?.alpha = if (idx == 0) 0.35f else 1f
            r.down?.alpha = if (idx == list.size - 1) 0.35f else 1f
            val dp0 = if (d.size > 0) (d.done * 100 / d.size).toInt().coerceIn(0, 100) else 0
            r.pct.text = if (d.size > 0) "$dp0%" else ""
            val e = if (!d.paused && d.speed > 0 && d.size > d.done) fmtEta((d.size - d.done) / d.speed) else ""
            r.status.text = when {
                d.paused && d.failed -> "Failed  •  " + fmtSize(d.done) + " / " + fmtSize(d.size) + (if (Opts.autoRetry(this)) "  •  retrying automatically (try " + (d.retries + 1) + ")" else "  •  tap Resume to retry")
                d.paused -> "Paused  •  " + fmtSize(d.done) + " / " + fmtSize(d.size)
                d.queued -> if (Tg.gateMsg.isNotEmpty()) tr(Tg.gateMsg) else "Waiting in line  •  #" + (idx + 1)
                Tg.conn.isNotEmpty() -> Tg.conn
                else -> fmtSize(d.done) + " / " + fmtSize(d.size) +
                    (if (d.speed > 0) "  •  " + fmtSize(d.speed) + "/s" else "") + (if (e.isNotEmpty()) "  •  $e" else "")
            }
            val mark = markOf(d.name, d.size)
            if (mark.isNotEmpty()) r.status.text = r.status.text.toString() + "\n" + mark
            r.watch?.alpha = 1f // Watch is always ready: the player opens at once and shows buffering itself
            r.bar.set(dp0 / 100f, true)
            r.bar.indeterminate = d.size <= 0 && !d.paused
            r.bar.tone = when { d.paused && d.failed -> Tone.FAILED; d.paused -> Tone.PAUSED; d.queued -> Tone.QUEUED; else -> Tone.RUN }
            r.bar.active = !d.paused && Tg.conn.isEmpty()
            if (d.paused) r.toggle.set(R.drawable.ic_play, "Resume") else r.toggle.set(R.drawable.ic_pause, "Pause")
        }
    }

    // =====================================================================================
    //  MY FILES PAGE
    // =====================================================================================
    private var query = ""
    private var folderFilter: String? = null
    private var onlyUnwatched = false
    private var selectMode = false
    private val selected = LinkedHashSet<String>()
    private var watchedSet: Set<String> = emptySet()
    private var playedMap: Map<String, Library.Play> = emptyMap()
    private var lastKey: String? = null // the video of this list that was played last
    private var folderMap: Map<String, String> = emptyMap()
    private var folderChipsScroll: View? = null
    private var folderChipsBox: LinearLayout? = null
    private var sortBtn: PillButton? = null
    private var selBar: LinearLayout? = null
    private var selInfo: TextView? = null
    private var selWatchedBtn: PillButton? = null

    private fun buildFiles(): View {
        val root = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        filesRoot = root

        val sumTv = label("", 13f, false, C.SUB)
        summaryTv = sumTv
        val sumRow = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        sumRow.addView(sumTv, linear(0, WRAP, weight = 1f))
        val seg = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; background = rounded(C.CARD, 10); setPadding(dp(2), dp(2), dp(2), dp(2)) }
        val tList = TextView(this); val tGrid = TextView(this)
        fun paintSeg() {
            val g = Opts.filesGrid(this)
            tList.setTextColor(if (!g) C.ON_ACCENT else C.SUB); tList.background = if (!g) rounded(C.ACCENT, 8) else null
            tGrid.setTextColor(if (g) C.ON_ACCENT else C.SUB); tGrid.background = if (g) rounded(C.ACCENT, 8) else null
        }
        fun segOf(t: TextView, sym: String, grid: Boolean) = t.apply {
            text = sym; textSize = 15f; gravity = Gravity.CENTER; includeFontPadding = false; isClickable = true
            setOnClickListener {
                if (Opts.filesGrid(this@FilesActivity) != grid) {
                    Opts.setFilesGrid(this@FilesActivity, grid); paintSeg()
                    listView?.setSelection(0); adapter?.notifyDataSetChanged()
                }
            }
        }
        seg.addView(segOf(tList, "\u2630", false), linear(dp(34), dp(28)))
        seg.addView(segOf(tGrid, "\u25A6", true), linear(dp(34), dp(28)))
        paintSeg()
        val priv = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            // MovieDen Private (locked files, own PIN / fingerprint / face): small pill beside the list / grid switch
            background = android.graphics.drawable.GradientDrawable().apply {
                setColor(C.CARD)
                cornerRadius = dp(100).toFloat()
                setStroke(dp(1), 0x6622D3A6)
            }
            setPadding(dp(4), dp(3), dp(12), dp(3))
            isClickable = true
            isFocusable = true
            setOnClickListener { startActivity(Intent(this@FilesActivity, VaultActivity::class.java)) }
        }
        priv.addView(View(this).apply { background = WelcomeTile(context, WelcomeTile.PRIVATE) }, linear(dp(26), dp(26), r = 8))
        priv.addView(label("Private", 12.5f, true))
        sumRow.addView(priv, linear(WRAP, WRAP, l = 8))
        sumRow.addView(seg, linear(WRAP, WRAP, l = 8))
        root.addView(sumRow, linear(MATCH, WRAP, l = 20, r = 20, b = 6))
        val saveTo = StorageBar(this)
        filesBar = saveTo
        root.addView(saveTo, linear(MATCH, WRAP, l = 16, r = 16, b = 10))

        // search + sort
        val sRow = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        val et = input("Search files").apply {
            setText(query)
            imeOptions = android.view.inputmethod.EditorInfo.IME_ACTION_SEARCH
            addTextChangedListener(object : android.text.TextWatcher {
                override fun beforeTextChanged(s: CharSequence?, st: Int, c: Int, a: Int) {}
                override fun onTextChanged(s: CharSequence?, st: Int, b: Int, c: Int) {}
                override fun afterTextChanged(s: android.text.Editable?) {
                    query = s?.toString().orEmpty()
                    renderFiles()
                }
            })
        }
        sRow.addView(et, linear(0, WRAP, weight = 1f))
        val sb = pill(sortLabel(), Btn.TONAL, true, auto = false) { pickSort() }
        sortBtn = sb
        sRow.addView(sb, linear(WRAP, WRAP, l = 8))
        if (Trash.available) sRow.addView(
            iconButton(R.drawable.ic_trash, C.TEXT, C.CARD, 40) { Trash.show(this) { loadFiles() } },
            linear(dp(40), dp(40), l = 8)
        )
        root.addView(sRow, linear(MATCH, WRAP, l = 16, r = 16, b = 8))

        val hs = HorizontalScrollView(this).apply { isHorizontalScrollBarEnabled = false }
        val chips = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; setPadding(dp(16), 0, dp(16), 0) }
        hs.addView(chips)
        chipsBox = chips
        root.addView(hs, linear(MATCH, WRAP, b = 8))

        // "5 of 12 videos completed": how many videos were watched to the end
        val ws = label("", 12f, true, C.SUB).apply { visibility = View.GONE }
        watchSum = ws
        root.addView(ws, linear(MATCH, WRAP, l = 18, r = 16, b = 8))

        // folders (only shown when the person made some)
        val hs2 = HorizontalScrollView(this).apply { isHorizontalScrollBarEnabled = false; visibility = View.GONE }
        val fchips = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; setPadding(dp(16), 0, dp(16), 0) }
        hs2.addView(fchips)
        folderChipsBox = fchips
        folderChipsScroll = hs2
        root.addView(hs2, linear(MATCH, WRAP, b = 8))

        val frame = FrameLayout(this)
        val lv = ListView(this).apply {
            divider = null
            dividerHeight = 0
            isVerticalScrollBarEnabled = false
            selector = android.graphics.drawable.ColorDrawable(Color.TRANSPARENT)
            clipToPadding = false
            isScrollingCacheEnabled = false
            setPadding(dp(16), dp(4), dp(16), dp(16))
        }
        val ad = FilesAdapter()
        adapter = ad
        lv.adapter = ad
        listView = lv
        frame.addView(lv, FrameLayout.LayoutParams(MATCH, MATCH))
        val empty = emptyState(
            R.drawable.ic_folder, "No files yet",
            "Finished downloads are saved here.\nTap a video to play it in the app.", null
        ) {}
        filesEmpty = empty
        frame.addView(empty, FrameLayout.LayoutParams(WRAP, WRAP, Gravity.CENTER))
        // shimmer cards until the first scan of the saved files is done (no flash of "No files yet")
        val sh = ShimmerView(this).apply { visibility = if (filesLoadedOnce) View.GONE else View.VISIBLE }
        filesShimmer = sh
        frame.addView(sh, FrameLayout.LayoutParams(MATCH, MATCH))
        root.addView(frame, linear(MATCH, 0, weight = 1f))

        // select mode bar
        val bar = card(pad = 12, radius = 18).apply { visibility = View.GONE }
        val top = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        val info = label("", 14f, true)
        selInfo = info
        top.addView(info, linear(0, WRAP, weight = 1f))
        top.addView(pill("Select all", Btn.TONAL, true, auto = false) { selectAllShown() }, linear(WRAP, WRAP, r = 6))
        top.addView(pill("Cancel", Btn.GHOST, true, auto = false) { exitSelect() }, linear(WRAP, WRAP))
        bar.addView(top, linear(MATCH, WRAP, b = 10))
        val acts = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        acts.addView(pill("Share", Btn.TONAL, true, auto = false) { shareSelected() }, linear(0, WRAP, weight = 1f, r = 6))
        acts.addView(pill("Folder", Btn.TONAL, true, auto = false) { folderDialog() }, linear(0, WRAP, weight = 1f, r = 6))
        val wb = pill("Watched", Btn.TONAL, true, auto = false) { toggleWatchedSelected() }
        selWatchedBtn = wb
        acts.addView(wb, linear(0, WRAP, weight = 1f, r = 6))
        acts.addView(pill("Delete", Btn.DANGER, true, auto = false) { deleteSelected() }, linear(0, WRAP, weight = 1f))
        bar.addView(acts, linear(MATCH, WRAP))
        bar.addView(pill("Move to MovieDen Private", Btn.TONAL, true, auto = false) { lockSelected() }, linear(MATCH, WRAP, t = 6))
        selBar = bar
        root.addView(bar, linear(MATCH, WRAP, l = 12, r = 12, t = 4, b = 8))
        return root
    }

    private fun sortLabel(): String = "Sort: " + SortBy.values()[Opts.sort(this)].label.substringBefore(':')

    private fun pickSort() {
        choiceDialog("Sort files by", SortBy.values().map { it.label }, Opts.sort(this)) { i ->
            Opts.setSort(this, i)
            sortBtn?.text = sortLabel()
            renderFiles()
        }
    }

    private fun loadFiles() {
        if (loading || isDestroyed) return
        loading = true
        pool.execute {
            val out = ArrayList<FileEntry>()
            val cols = listOf(
                MediaStore.Video.Media.EXTERNAL_CONTENT_URI, MediaStore.Images.Media.EXTERNAL_CONTENT_URI,
                MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, MediaStore.Downloads.EXTERNAL_CONTENT_URI
            )
            for (c in cols) {
                try {
                    contentResolver.query(
                        c,
                        arrayOf(
                            MediaStore.MediaColumns._ID, MediaStore.MediaColumns.DISPLAY_NAME, MediaStore.MediaColumns.SIZE,
                            MediaStore.MediaColumns.DATE_ADDED, MediaStore.MediaColumns.MIME_TYPE
                        ),
                        MediaStore.MediaColumns.RELATIVE_PATH + " LIKE ?", arrayOf("%MovieDen Download%"),
                        MediaStore.MediaColumns.DATE_ADDED + " DESC"
                    )?.use { cur ->
                        while (cur.moveToNext()) {
                            val name = cur.getString(1) ?: continue
                            val mime = cur.getString(4)
                            out.add(
                                FileEntry(
                                    android.content.ContentUris.withAppendedId(c, cur.getLong(0)),
                                    name, cur.getLong(2), cur.getLong(3), mime, kindOf(mime, name)
                                )
                            )
                        }
                    }
                } catch (_: Throwable) {
                }
            }
            out.sortByDescending { it.dateSec }
            if (out.isNotEmpty()) Library.cleanup(applicationContext, out.map { it.key }.toSet() + Trash.keys(applicationContext) + Vault.keys(applicationContext))
            Tg.main.post {
                loading = false
                if (isFinishing || isDestroyed) return@post
                entries = out
                filesLoadedOnce = true
                filesShimmer?.visibility = View.GONE
                if (tab == 1) renderFiles() else updateDownloads()
            }
        }
    }

    private fun chip(text: String, on: Boolean, iconRes: Int = R.drawable.ic_folder, onClick: () -> Unit): LinearLayout {
        val fg = if (on) C.ON_ACCENT else C.TEXT
        return LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            background = if (on) rounded(C.ACCENT, 100) else outlined(C.CARD, 100)
            setPadding(dp(12), dp(8), dp(16), dp(8))
            isClickable = true
            addView(icon(iconRes, fg, 16), linear(dp(16), dp(16), r = 6))
            addView(label(text, 13f, true, fg))
            setOnClickListener { onClick() }
        }
    }

    private fun chipIcon(k: FKind?): Int = k?.icon ?: R.drawable.ic_folder

    /** "Watched" / "% watched" / "Last watched" data, shared by My Files and the Downloads tab. */
    private fun loadMarks() {
        watchedSet = Library.watchedSet(this)
        playedMap = Library.playedMap(this)
        lastKey = entries.filter { it.key in playedMap }.maxByOrNull { playedMap[it.key]!!.at }?.key
    }

    /** The mark of one video, "" for other files or a video that was never played. */
    private fun markOf(name: String, size: Long): String {
        val k = Library.key(name, size)
        return Library.markText(k in watchedSet, playedMap[k], k == lastKey)
    }

    private fun renderFiles() {
        val chips = chipsBox ?: return
        val ad = adapter ?: return
        loadMarks()
        folderMap = Library.folderMap(this)
        val total = entries.sumOf { it.size }

        // type chips: All / Videos / Photos / Audio / Other / Unwatched
        chips.removeAllViews()
        val opts = listOf<FKind?>(null) + FKind.values().filter { k -> entries.any { it.kind == k } }
        if (filter != null && filter !in opts) filter = null
        opts.forEach { k ->
            val n = if (k == null) entries.size else entries.count { it.kind == k }
            chips.addView(chip((k?.label ?: "All") + "  " + n, filter == k, chipIcon(k)) { filter = k; renderFiles() }, linear(WRAP, WRAP, r = 8))
        }
        val unw = entries.count { it.kind == FKind.VIDEO && it.key !in watchedSet }
        watchSum?.let { tv ->
            val vids = entries.count { it.kind == FKind.VIDEO }
            val doneN = vids - unw
            val inProg = entries.count { it.kind == FKind.VIDEO && it.key !in watchedSet && (playedMap[it.key]?.pct ?: 0) > 0 }
            if (vids == 0) tv.visibility = View.GONE else {
                tv.visibility = View.VISIBLE
                tv.text = trf("{0} of {1} videos completed", doneN, vids) + (if (inProg > 0) "  \u2022  " + trf("{0} in progress", inProg) else "")
                tv.setTextColor(if (doneN == vids) C.OK else C.SUB)
            }
        }
        if (unw > 0 || onlyUnwatched) {
            chips.addView(chip("Unwatched  $unw", onlyUnwatched, R.drawable.ic_eye) { onlyUnwatched = !onlyUnwatched; renderFiles() }, linear(WRAP, WRAP, r = 8))
        }

        // folder chips
        val names = folderMap.values.toSet().sortedWith(NaturalOrder)
        if (folderFilter != null && folderFilter !in names) folderFilter = null
        val fb = folderChipsBox
        folderChipsScroll?.visibility = if (names.isEmpty()) View.GONE else View.VISIBLE
        if (fb != null) {
            fb.removeAllViews()
            if (names.isNotEmpty()) {
                fb.addView(chip("All folders", folderFilter == null) { folderFilter = null; renderFiles() }, linear(WRAP, WRAP, r = 8))
                names.forEach { nm ->
                    val n = entries.count { folderMap[it.key] == nm }
                    fb.addView(chip("$nm  $n", folderFilter == nm) { folderFilter = nm; renderFiles() }, linear(WRAP, WRAP, r = 8))
                }
            }
        }

        // filter, search, sort
        val words = query.trim().lowercase().split(' ').filter { it.isNotEmpty() }
        var list = entries.filter { e ->
            (filter == null || e.kind == filter) &&
                (folderFilter == null || folderMap[e.key] == folderFilter) &&
                (!onlyUnwatched || (e.kind == FKind.VIDEO && e.key !in watchedSet)) &&
                (words.isEmpty() || words.all { w -> e.name.lowercase().contains(w) })
        }
        list = when (SortBy.values()[Opts.sort(this)]) {
            SortBy.NEWEST -> list.sortedByDescending { it.dateSec }
            SortBy.OLDEST -> list.sortedBy { it.dateSec }
            SortBy.NAME_AZ -> list.sortedWith { a, b -> NaturalOrder.compare(a.name, b.name) }
            SortBy.NAME_ZA -> list.sortedWith { a, b -> NaturalOrder.compare(b.name, a.name) }
            SortBy.SIZE_BIG -> list.sortedByDescending { it.size }
            SortBy.SIZE_SMALL -> list.sortedBy { it.size }
        }
        shown = list

        val filtered = shown.size != entries.size
        summaryTv?.text = if (filtered) trf("{0} of {1} file(s)  •  {2}  •  MovieDen Download", shown.size, entries.size, fmtSize(total))
            else trf("{0} file(s)  •  {1}  •  MovieDen Download", entries.size, fmtSize(total))
        selected.retainAll(entries.map { it.uri.toString() }.toSet())
        if (selectMode && selected.isEmpty()) { selectMode = false }
        updateSelectBar()
        if (blinkKey.isNotEmpty() && filesLoadedOnce) {
            val bp = shown.indexOfFirst { it.key == blinkKey }
            if (bp >= 0) {
                blinkOn = true
                val lv = listView
                val rowAt = if (Opts.filesGrid(this)) bp / 3 else bp
                lv?.post { lv.setSelectionFromTop(rowAt, dp(90)) }
                Tg.toast("Your video is highlighted")
                Tg.main.postDelayed({ blinkOn = false; adapter?.notifyDataSetChanged() }, 9000L)
            }
            blinkKey = if (bp >= 0) "" else blinkKey
            if (bp >= 0) blinkKeyShown = shown[bp].key
        }
        ad.notifyDataSetChanged()
        filesEmpty?.visibility = if (shown.isEmpty() && filesLoadedOnce) View.VISIBLE else View.GONE
        listView?.visibility = if (shown.isEmpty()) View.GONE else View.VISIBLE
    }

    private val dateFmt = SimpleDateFormat("d MMM yyyy, HH:mm", Locale.getDefault())

    // ---------- select mode ----------
    private fun enterSelect(e: FileEntry) {
        selectMode = true
        selected.clear()
        selected.add(e.uri.toString())
        updateSelectBar()
        adapter?.notifyDataSetChanged()
    }

    private fun toggleSelect(e: FileEntry) {
        val k = e.uri.toString()
        if (!selected.remove(k)) selected.add(k)
        if (selected.isEmpty()) selectMode = false
        updateSelectBar()
        adapter?.notifyDataSetChanged()
    }

    private fun exitSelect() {
        selectMode = false
        selected.clear()
        updateSelectBar()
        adapter?.notifyDataSetChanged()
    }

    private fun selectAllShown() {
        shown.forEach { selected.add(it.uri.toString()) }
        updateSelectBar()
        adapter?.notifyDataSetChanged()
    }

    private fun selectedEntries(): List<FileEntry> = entries.filter { it.uri.toString() in selected }

    private fun updateSelectBar() {
        val bar = selBar ?: return
        bar.visibility = if (selectMode) View.VISIBLE else View.GONE
        if (!selectMode) return
        val sel = selectedEntries()
        selInfo?.text = trf("{0} selected  •  {1}", sel.size, fmtSize(sel.sumOf { it.size }))
        val allWatched = sel.isNotEmpty() && sel.all { it.key in watchedSet }
        selWatchedBtn?.text = if (allWatched) "Unwatch" else "Watched"
    }

    private fun shareSelected() {
        val sel = selectedEntries()
        if (sel.isEmpty()) return
        val uris = ArrayList<Uri>(sel.map { it.uri })
        val i = Intent(Intent.ACTION_SEND_MULTIPLE).setType("*/*")
            .putParcelableArrayListExtra(Intent.EXTRA_STREAM, uris)
            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        try {
            startActivity(Intent.createChooser(i, "Share"))
        } catch (_: Throwable) {
            SideToast.makeText(this, tr("Cannot share these files"), SideToast.LENGTH_SHORT).show()
        }
    }

    private fun toggleWatchedSelected() {
        val sel = selectedEntries()
        if (sel.isEmpty()) return
        val allWatched = sel.all { it.key in watchedSet }
        Library.setWatched(this, sel.map { it.key }, !allWatched)
        SideToast.makeText(this, tr(if (allWatched) "Marked as not watched" else "Marked as watched"), SideToast.LENGTH_SHORT).show()
        exitSelect()
        renderFiles()
    }

    /** Moves the selected files out of the Gallery / file manager into a folder of the app's locked area (see [Vault]). */
    private fun lockSelected() {
        val sel = selectedEntries()
        if (sel.isEmpty()) return
        if (!Vault.canProtect(this)) {
            confirmDialog(
                R.drawable.ic_lock, "Set a lock first",
                "MovieDen Private has its own lock: a PIN, or your fingerprint / face. Set it now, then move your files there. If you forget a PIN, only the admin can reset it.",
                "Set lock"
            ) { VaultLock.open(this) { if (VaultLock.enabled(this)) lockSelected() } }
            return
        }
        chooseVaultFolder("Move to MovieDen Private: which folder?") { folder ->
            confirmDialog(
                R.drawable.ic_lock, "Move " + sel.size + " file(s) to MovieDen Private?",
                fmtSize(sel.sumOf { it.size }) + " will be hidden from your Gallery and file manager and moved to MovieDen Private, folder: " + folder + ". Open them with the MovieDen Private button here (your lock is needed). You can restore them any time. Locked files are removed if you uninstall the app, so restore anything you want to keep first.",
                "Move"
            ) {
                val pp = ProgressPopup(this, "Moving to MovieDen Private", sel.size)
                val app = applicationContext
                pool.execute {
                    var ok = 0
                    try {
                        sel.forEachIndexed { i, e ->
                            pp.update(i, e.name)
                            if (Vault.lock(app, e, folder)) ok++
                        }
                    } catch (_: Throwable) {}
                    Tg.main.post {
                        pp.close()
                        if (isFinishing || isDestroyed) return@post
                        SideToast.makeText(this, "Locked $ok of " + sel.size, SideToast.LENGTH_SHORT).show()
                        exitSelect()
                        loadFiles()
                    }
                }
            }
        }
    }

    private fun deleteSelected() {
        val sel = selectedEntries()
        if (sel.isEmpty()) return
        val toTrash = Trash.available
        confirmDialog(
            if (toTrash) R.drawable.ic_trash else R.drawable.ic_trash,
            if (toTrash) "Move " + sel.size + " file(s) to Trash?" else "Delete " + sel.size + " file(s)?",
            if (toTrash) fmtSize(sel.sumOf { it.size }) + " will go to the Trash. You can restore them from the Trash for 30 days."
            else fmtSize(sel.sumOf { it.size }) + " will be removed from your phone.",
            if (toTrash) "Move to Trash" else "Delete", danger = !toTrash
        ) {
            val pp = ProgressPopup(this, if (toTrash) "Moving to Trash" else "Deleting", sel.size)
            val app = applicationContext
            pool.execute {
                var ok = 0
                try {
                    sel.forEachIndexed { i, e ->
                        pp.update(i, e.name)
                        if (toTrash) { if (Trash.move(app, e.uri)) ok++ }
                        else try { if (app.contentResolver.delete(e.uri, null, null) > 0) ok++ } catch (_: Throwable) {}
                    }
                } catch (_: Throwable) {}
                Tg.main.post {
                    pp.close()
                    if (isFinishing || isDestroyed) return@post
                    SideToast.makeText(this, if (toTrash) "Moved $ok of " + sel.size + " to Trash" else "Deleted $ok of " + sel.size, SideToast.LENGTH_SHORT).show()
                    exitSelect()
                    loadFiles()
                }
            }
        }
    }

    private fun folderDialog() {
        val sel = selectedEntries()
        if (sel.isEmpty()) return
        val names = Library.folderNames(this)
        val labels = ArrayList<String>()
        labels.add("New folder...")
        labels.addAll(names)
        if (sel.any { folderMap[it.key] != null }) labels.add("Remove from folder")
        choiceDialog("Move " + sel.size + " file(s) to", labels, -1) { i ->
            val l = labels[i]
            when {
                i == 0 -> askText("New folder", "Folder name (for example: Series)") { name ->
                    Library.setFolder(this, sel.map { it.key }, name)
                    exitSelect(); renderFiles()
                }
                l == "Remove from folder" -> {
                    Library.setFolder(this, sel.map { it.key }, null)
                    exitSelect(); renderFiles()
                }
                else -> {
                    Library.setFolder(this, sel.map { it.key }, l)
                    exitSelect(); renderFiles()
                }
            }
        }
    }

    // ---------- small dialogs ----------
    private fun choiceDialog(title: String, options: List<String>, selectedIdx: Int, onPick: (Int) -> Unit) {
        if (isFinishing) return
        val d = android.app.Dialog(this)
        d.requestWindowFeature(android.view.Window.FEATURE_NO_TITLE)
        val box = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            background = rounded(C.CARD, 24)
            setPadding(dp(20), dp(22), dp(20), dp(16))
        }
        box.addView(label(title, 18f, true), linear(MATCH, WRAP, b = 12))
        val sv = ScrollView(this).apply { isVerticalScrollBarEnabled = false }
        val col = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        options.forEachIndexed { i, o ->
            val on = i == selectedIdx
            val row = LinearLayout(this).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                background = if (on) android.graphics.drawable.GradientDrawable().apply {
                    setColor(C.ACCENT_SOFT); cornerRadius = dp(14).toFloat(); setStroke(dp(2), C.ACCENT)
                } else outlined(C.CARD, 14)
                setPadding(dp(14), dp(13), dp(14), dp(13))
                isClickable = true
                isFocusable = true
                setOnClickListener { d.dismiss(); onPick(i) }
            }
            row.addView(label(o, 15f, on), linear(0, WRAP, weight = 1f))
            if (on) row.addView(icon(R.drawable.ic_check, C.ACCENT, 18), linear(dp(18), dp(18)))
            col.addView(row, linear(MATCH, WRAP, b = 8))
        }
        sv.addView(col)
        box.addView(sv, linear(MATCH, WRAP))
        box.addView(pill("Cancel", Btn.TONAL, auto = false) { d.dismiss() }, linear(MATCH, WRAP, t = 6))
        d.setContentView(box)
        d.popIn(box)
        d.window?.apply {
            setBackgroundDrawable(android.graphics.drawable.ColorDrawable(Color.TRANSPARENT))
            setLayout((resources.displayMetrics.widthPixels * 0.9f).toInt(), WRAP)
        }
        d.show()
    }

    private fun askText(title: String, hint: String, onDone: (String) -> Unit) {
        if (isFinishing) return
        val d = android.app.Dialog(this)
        d.requestWindowFeature(android.view.Window.FEATURE_NO_TITLE)
        val box = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            background = rounded(C.CARD, 24)
            setPadding(dp(20), dp(22), dp(20), dp(16))
        }
        box.addView(label(title, 18f, true), linear(MATCH, WRAP, b = 12))
        val et = input(hint)
        box.addView(et, linear(MATCH, WRAP, b = 14))
        val row = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        row.addView(pill("Cancel", Btn.TONAL, auto = false) { d.dismiss() }, linear(0, WRAP, weight = 1f, r = 6))
        row.addView(pill("Save", Btn.PRIMARY, auto = false) {
            val t = et.text.toString().trim()
            if (t.isEmpty()) {
                SideToast.makeText(this@FilesActivity, tr("Type a name first"), SideToast.LENGTH_SHORT).show()
            } else {
                d.dismiss()
                onDone(t.take(40))
            }
        }, linear(0, WRAP, weight = 1f, l = 6))
        box.addView(row, linear(MATCH, WRAP))
        d.setContentView(box)
        d.popIn(box)
        d.window?.apply {
            setBackgroundDrawable(android.graphics.drawable.ColorDrawable(Color.TRANSPARENT))
            setLayout((resources.displayMetrics.widthPixels * 0.9f).toInt(), WRAP)
            setSoftInputMode(android.view.WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE)
        }
        d.show()
    }

    // ---------- open / delete one file ----------
    private fun openEntry(e: FileEntry) {
        if (e.kind == FKind.VIDEO || e.kind == FKind.AUDIO) {
            // play inside the app; the other videos / songs of this list become the playlist (auto-play next)
            val list = shown.filter { it.kind == FKind.VIDEO || it.kind == FKind.AUDIO }
            val idx = list.indexOfFirst { it.uri == e.uri }
            if (idx >= 0) {
                PlayerActivity.startLocal(
                    this, list.map { it.uri.toString() }.toTypedArray(), list.map { it.name }.toTypedArray(),
                    list.map { it.size }.toLongArray(), idx
                )
                return
            }
        }
        openWith(e.uri, e.name)
    }

    private fun deleteEntry(e: FileEntry) {
        val toTrash = Trash.available
        confirmDialog(
            R.drawable.ic_trash,
            if (toTrash) "Move to Trash?" else "Delete file?",
            if (toTrash) e.name + "\n\nYou can restore it from the Trash for 30 days." else e.name + "\n\nThis removes the file from your phone.",
            if (toTrash) "Move to Trash" else "Delete", danger = !toTrash
        ) {
            val ok = if (toTrash) Trash.move(this, e.uri) else try { contentResolver.delete(e.uri, null, null); true } catch (_: Throwable) { false }
            SideToast.makeText(
                this,
                tr(if (ok) (if (toTrash) "Moved to Trash" else "Deleted") else "Could not delete this file"),
                SideToast.LENGTH_SHORT
            ).show()
            loadFiles()
        }
    }

    private inner class FilesAdapter : BaseAdapter() {
        private val cols = 3
        private fun grid() = Opts.filesGrid(this@FilesActivity)
        override fun getCount() = if (grid()) (shown.size + cols - 1) / cols else shown.size
        override fun getItem(position: Int) = shown[if (grid()) (position * cols).coerceAtMost(shown.size - 1) else position]
        override fun getItemId(position: Int) = position.toLong()
        override fun getViewTypeCount() = 2
        override fun getItemViewType(position: Int) = if (grid()) 1 else 0

        // ---- grid view: three square thumbnail tiles per row ----
        private inner class T(
            val box: GridSquare, val thumb: ImageView, val kindIc: ImageView, val play: View, val mark: FrameLayout,
            val name: TextView, val bar: WatchBar
        ) { var key: String = "" }

        private fun makeTile(): T {
            val a = this@FilesActivity
            val box = GridSquare(a).apply { background = rounded(C.ACCENT_SOFT, 14); clipToOutline = true; isClickable = true }
            val th = ImageView(a).apply { scaleType = ImageView.ScaleType.CENTER_CROP }
            val ki = icon(R.drawable.ic_file, C.ACCENT, 26)
            val pl = FrameLayout(a).apply {
                background = rounded(Color.argb(140, 0, 0, 0), 12)
                addView(icon(R.drawable.ic_play, Color.WHITE, 12), FrameLayout.LayoutParams(dp(12), dp(12), Gravity.CENTER))
            }
            val mk = FrameLayout(a).apply { visibility = View.GONE }
            val nm = label("", 10.5f, true, Color.WHITE).apply {
                maxLines = 1; ellipsize = android.text.TextUtils.TruncateAt.MIDDLE
                setPadding(dp(6), dp(10), dp(6), dp(5))
                background = android.graphics.drawable.GradientDrawable(
                    android.graphics.drawable.GradientDrawable.Orientation.TOP_BOTTOM, intArrayOf(Color.TRANSPARENT, Color.argb(170, 0, 0, 0))
                )
            }
            val wb = WatchBar(a).apply { visibility = View.GONE }
            box.addView(th, FrameLayout.LayoutParams(MATCH, MATCH))
            box.addView(ki, FrameLayout.LayoutParams(dp(26), dp(26), Gravity.CENTER))
            box.addView(nm, FrameLayout.LayoutParams(MATCH, WRAP, Gravity.BOTTOM))
            box.addView(wb, FrameLayout.LayoutParams(MATCH, dp(4), Gravity.BOTTOM).apply { setMargins(dp(5), 0, dp(5), dp(2)) })
            box.addView(pl, FrameLayout.LayoutParams(dp(24), dp(24), Gravity.TOP or Gravity.END).apply { setMargins(0, dp(6), dp(6), 0) })
            box.addView(mk, FrameLayout.LayoutParams(dp(24), dp(24), Gravity.TOP or Gravity.START).apply { setMargins(dp(6), dp(6), 0, 0) })
            return T(box, th, ki, pl, mk, nm, wb).also { box.tag = it }
        }

        private fun gridRow(position: Int, convertView: View?): View {
            val a = this@FilesActivity
            val row: LinearLayout = (convertView as? LinearLayout) ?: LinearLayout(a).apply {
                orientation = LinearLayout.HORIZONTAL
                setPadding(0, 0, 0, dp(6))
                for (i in 0 until cols) addView(makeTile().box, linear(0, WRAP, weight = 1f, l = if (i > 0) 3 else 0, r = if (i < cols - 1) 3 else 0))
            }
            for (i in 0 until cols) {
                val box = row.getChildAt(i) as GridSquare
                val t = box.tag as T
                val idx = position * cols + i
                if (idx >= shown.size) { box.visibility = View.INVISIBLE; box.setOnClickListener(null); box.setOnLongClickListener(null); t.key = ""; continue }
                box.visibility = View.VISIBLE
                val e = shown[idx]
                val watched = e.key in watchedSet
                val last = e.key == lastKey
                val pl = playedMap[e.key]
                t.name.text = e.name
                t.kindIc.setImageResource(e.kind.icon)
                t.play.visibility = if (e.kind == FKind.VIDEO && !selectMode) View.VISIBLE else View.GONE
                if (e.kind == FKind.VIDEO && (watched || (pl != null && pl.pct > 0))) { t.bar.visibility = View.VISIBLE; t.bar.set(pl?.pct ?: 100, watched) } else t.bar.visibility = View.GONE
                val picked = e.uri.toString() in selected
                t.mark.visibility = if (selectMode) View.VISIBLE else View.GONE
                t.mark.removeAllViews()
                t.mark.background = android.graphics.drawable.GradientDrawable().apply {
                    shape = android.graphics.drawable.GradientDrawable.OVAL
                    if (picked) setColor(C.ACCENT) else setColor(Color.parseColor("#66000000"))
                    setStroke(dp(2), Color.WHITE)
                }
                if (picked) t.mark.addView(icon(R.drawable.ic_check, Color.WHITE, 14), FrameLayout.LayoutParams(dp(14), dp(14), Gravity.CENTER))
                box.alpha = if (watched && !last && !selectMode) 0.78f else 1f
                box.foreground = if (picked) android.graphics.drawable.GradientDrawable().apply {
                    setColor(Color.TRANSPARENT); cornerRadius = dp(14).toFloat(); setStroke(dp(3), C.ACCENT)
                } else null
                box.setOnClickListener { if (selectMode) toggleSelect(e) else openEntry(e) }
                box.setOnLongClickListener { if (!selectMode) enterSelect(e) else toggleSelect(e); true }
                bindTileThumb(t, e)
            }
            return row
        }

        private fun bindTileThumb(t: T, e: FileEntry) {
            val key = e.uri.toString()
            t.key = key
            if (e.kind != FKind.VIDEO && e.kind != FKind.IMAGE) { t.thumb.setImageDrawable(null); t.kindIc.visibility = View.VISIBLE; return }
            val c = thumbs.get(key)
            if (c != null) { t.thumb.setImageBitmap(c); t.kindIc.visibility = View.GONE; return }
            t.thumb.setImageDrawable(null)
            t.kindIc.visibility = View.VISIBLE
            pool.execute {
                if (t.key != key) return@execute
                val b = DlThumbs.load(applicationContext, e.uri)
                if (b != null) thumbs.put(key, b)
                Tg.main.post { if (t.key == key && b != null) { t.thumb.setImageBitmap(b); t.kindIc.visibility = View.GONE } }
            }
        }

        private inner class H(
            val root: LinearLayout, val thumb: ImageView, val kindIc: ImageView, val play: View,
            val name: TextView, val meta: TextView, val tag: TextView, val mark: FrameLayout,
            val share: View, val del: View, val bar: WatchBar
        ) { var key: String = "" }

        override fun getView(position: Int, convertView: View?, parent: ViewGroup?): View {
            if (grid()) return gridRow(position, convertView)
            val h: H
            val v: View
            if (convertView == null) {
                val row = LinearLayout(this@FilesActivity).apply {
                    orientation = LinearLayout.HORIZONTAL
                    gravity = Gravity.CENTER_VERTICAL
                    background = outlined(C.CARD, 16)
                    setPadding(dp(10), dp(10), dp(8), dp(10))
                    isClickable = true
                }
                val tw = FrameLayout(this@FilesActivity).apply {
                    background = rounded(C.ACCENT_SOFT, 12)
                    clipToOutline = true
                }
                val th = ImageView(this@FilesActivity).apply { scaleType = ImageView.ScaleType.CENTER_CROP }
                val ki = icon(R.drawable.ic_file, C.ACCENT, 24)
                val pl = FrameLayout(this@FilesActivity).apply {
                    background = android.graphics.drawable.GradientDrawable(
                        android.graphics.drawable.GradientDrawable.Orientation.TL_BR,
                        intArrayOf(C.ACCENT, Color.parseColor(if (C.dark) "#2F6FC9" else "#1D4ED8"))
                    ).apply {
                        shape = android.graphics.drawable.GradientDrawable.OVAL
                        setStroke(dp(2), Color.WHITE)
                    }
                    addView(icon(R.drawable.ic_play, Color.WHITE, 16), FrameLayout.LayoutParams(dp(16), dp(16), Gravity.CENTER))
                }
                // select-mode check circle in the corner of the picture
                val mk = FrameLayout(this@FilesActivity).apply { visibility = View.GONE }
                tw.addView(th, FrameLayout.LayoutParams(MATCH, MATCH))
                tw.addView(ki, FrameLayout.LayoutParams(dp(24), dp(24), Gravity.CENTER))
                tw.addView(pl, FrameLayout.LayoutParams(dp(34), dp(34), Gravity.CENTER))
                tw.addView(mk, FrameLayout.LayoutParams(dp(24), dp(24), Gravity.TOP or Gravity.START).apply { setMargins(dp(4), dp(4), 0, 0) })
                val wb = WatchBar(this@FilesActivity).apply { visibility = View.GONE }
                tw.addView(wb, FrameLayout.LayoutParams(MATCH, dp(4), Gravity.BOTTOM).apply { setMargins(dp(5), 0, dp(5), dp(5)) })
                row.addView(tw, linear(dp(48), dp(48), r = 12)) // list view: small icon, no picture (pictures are in the grid view)
                val col = LinearLayout(this@FilesActivity).apply { orientation = LinearLayout.VERTICAL }
                val nm = label("", 14f, true).apply {
                    maxLines = 2
                    ellipsize = android.text.TextUtils.TruncateAt.MIDDLE
                }
                val mt = label("", 12f, false, C.SUB)
                val tg = label("", 11f, true, C.OK)
                col.addView(nm)
                col.addView(mt, linear(WRAP, WRAP, t = 4))
                col.addView(tg, linear(WRAP, WRAP, t = 2))
                row.addView(col, linear(0, WRAP, weight = 1f))
                val share = iconButton(R.drawable.ic_share, C.SUB, Color.TRANSPARENT, 38) {}
                val del = iconButton(R.drawable.ic_trash, C.DANGER, Color.TRANSPARENT, 38) {}
                row.addView(share, linear(dp(38), dp(38)))
                row.addView(del, linear(dp(38), dp(38)))
                h = H(row, th, ki, pl, nm, mt, tg, mk, share, del, wb)
                row.tag = h
                v = FrameLayout(this@FilesActivity).apply {
                    addView(row, FrameLayout.LayoutParams(MATCH, WRAP))
                    setPadding(0, 0, 0, dp(10))
                }
                v.tag = h
            } else {
                v = convertView
                h = v.tag as H
            }
            val e = shown[position]
            val watched = e.key in watchedSet
            val folder = folderMap[e.key]
            h.name.text = e.name
            h.meta.text = fmtSize(e.size) + "  •  " + dateFmt.format(Date(e.dateSec * 1000L)) + (if (folder != null) "  •  $folder" else "")
            val last = e.key == lastKey
            val mark = Library.markText(watched, playedMap[e.key], last)
            h.tag.visibility = if (mark.isEmpty()) View.GONE else View.VISIBLE
            h.tag.text = mark
            h.tag.setTextColor(if (last) C.ACCENT_TEXT else C.OK)
            val pl = playedMap[e.key]
            if (e.kind == FKind.VIDEO && (watched || (pl != null && pl.pct > 0))) {
                h.bar.visibility = View.VISIBLE
                h.bar.set(pl?.pct ?: 100, watched)
            } else h.bar.visibility = View.GONE
            h.root.alpha = if (watched && !last && !selectMode) 0.78f else 1f
            h.play.visibility = View.GONE
            h.kindIc.setImageResource(e.kind.icon)

            // select mode: round check mark on the picture, share / delete buttons hidden
            val picked = e.uri.toString() in selected
            h.mark.visibility = if (selectMode) View.VISIBLE else View.GONE
            h.mark.removeAllViews()
            h.mark.background = android.graphics.drawable.GradientDrawable().apply {
                shape = android.graphics.drawable.GradientDrawable.OVAL
                if (picked) setColor(C.ACCENT) else setColor(Color.parseColor("#66000000"))
                setStroke(dp(2), Color.WHITE)
            }
            if (picked) h.mark.addView(icon(R.drawable.ic_check, Color.WHITE, 14), FrameLayout.LayoutParams(dp(14), dp(14), Gravity.CENTER))
            h.share.visibility = if (selectMode) View.GONE else View.VISIBLE
            h.del.visibility = if (selectMode) View.GONE else View.VISIBLE
            h.root.background = if (picked) android.graphics.drawable.GradientDrawable().apply {
                setColor(C.ACCENT_SOFT); cornerRadius = dp(16).toFloat(); setStroke(dp(2), C.ACCENT)
            } else outlined(C.CARD, 16)

            h.root.setOnClickListener { if (selectMode) toggleSelect(e) else openEntry(e) }
            h.root.setOnLongClickListener { if (!selectMode) enterSelect(e) else toggleSelect(e); true }
            h.share.setOnClickListener { shareFile(e.uri, e.name) }
            h.del.setOnClickListener { deleteEntry(e) }
            // from "Watch progress": the video the person came for blinks with an accent frame for a few seconds
            if (blinkOn && e.key == blinkKeyShown) {
                h.root.background = android.graphics.drawable.GradientDrawable().apply {
                    setColor(C.ACCENT_SOFT); cornerRadius = dp(16).toFloat(); setStroke(dp(3), C.ACCENT)
                }
                h.root.startAnimation(android.view.animation.AlphaAnimation(1f, 0.35f).apply {
                    duration = 500; repeatCount = 17; repeatMode = android.view.animation.Animation.REVERSE
                })
            } else h.root.clearAnimation()
            h.key = e.uri.toString()
            bindThumb(h, e)
            return v
        }

        private fun bindThumb(h: H, e: FileEntry) {
            val key = e.uri.toString()
            h.key = key
            if (e.kind != FKind.VIDEO && e.kind != FKind.IMAGE) {
                h.thumb.setImageDrawable(null); h.kindIc.visibility = View.VISIBLE
                return
            }
            val c = thumbs.get(key)
            if (c != null) {
                h.thumb.setImageBitmap(c); h.kindIc.visibility = View.GONE
                return
            }
            h.thumb.setImageDrawable(null)
            h.kindIc.visibility = View.VISIBLE
            pool.execute {
                if (h.key != key) return@execute // the row was recycled while waiting in line: skip, scrolling stays light
                val b = DlThumbs.load(applicationContext, e.uri)
                if (b != null) thumbs.put(key, b)
                Tg.main.post {
                    if (h.key == key && b != null) { h.thumb.setImageBitmap(b); h.kindIc.visibility = View.GONE }
                }
            }
        }
    }
}
