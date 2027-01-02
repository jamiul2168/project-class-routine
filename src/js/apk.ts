/* Android APK: install button-e APK download, ar app-er vitore update notice.
   Admin > Settings > Android app theke apkUrl, apkVer, apkNote ashe. */
(() => {
  const get = (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } };
  const set = (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch {} };

  // APK khulle startUrl thake /?app=1&v=<version code>
  const q = new URLSearchParams(location.search);
  if (q.get("app") === "1") set("cr_apk", q.get("v") || "0");

  // app-er vitore ba app install thakle install card lukano
  const hideCard = () => {
    const s = document.createElement("style");
    s.textContent = "#app,#ap{display:none!important}";
    (document.head || document.documentElement).appendChild(s);
  };
  if (get("cr_apk") !== null) hideCard();
  else (navigator as any).getInstalledRelatedApps?.()
    .then((list: any[]) => { if (list.some(a => a.id === "site.jhbd.classroutine")) hideCard(); })
    .catch(() => {});

  const cfg = () => {
    try {
      const s = JSON.parse(localStorage.getItem("cr_cfg") || "null")?.settings?.[0] || {};
      const url = String(s.apkUrl || "").trim();
      return { url: /^https:\/\//i.test(url) ? url : "", ver: parseInt(s.apkVer, 10) || 0, note: String(s.apkNote || "").trim() };
    } catch { return { url: "", ver: 0, note: "" }; }
  };
  const android = /android/i.test(navigator.userAgent);
  const download = (url: string) => {
    const a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  };

  // Install button: Android browser-e PWA install-er bodole APK
  document.addEventListener("click", e => {
    const t = (e.target as Element).closest?.("#pwa,#apg");
    const c = cfg();
    if (!t || !android || get("cr_apk") !== null || !c.url) return;
    e.preventDefault(); e.stopImmediatePropagation();
    document.getElementById("ap")?.classList.remove("show");
    document.body.classList.remove("lock");
    download(c.url);
  }, true);

  const check = () => {
    const c = cfg(), mine = get("cr_apk");
    if (mine === null) {
      // age PWA install thakleo APK card dekhabe
      const card = document.getElementById("app");
      if (card && android && c.url && !matchMedia("(display-mode: standalone)").matches) card.style.display = "";
      return;
    }
    const need = !!c.url && c.ver > Number(mine) && get("cr_apk_later") !== String(c.ver);
    const old = document.getElementById("apkup");
    if (!need) { if (old && state === "idle") old.remove(); return; }
    if (!old) popup(c);
  };

  // নতুন APK-তে app নিজেই download করে; পুরনোটায় browser-e link khole
  const native = () => (window as any).CRNative?.downloadApk ? (window as any).CRNative : null;
  let state = "idle";

  const popup = (c: { url: string; ver: number; note: string }) => {
    const box = document.createElement("div");
    box.id = "apkup";
    box.innerHTML = `<style>
#apkup{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;padding:14px;background:rgba(10,18,35,.55);animation:apkf .25s}
#apkup .c{width:100%;max-width:400px;background:#fff;color:#16213a;border-radius:26px;padding:26px 20px 18px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.35);animation:apks .35s cubic-bezier(.2,.9,.3,1.2)}
#apkup .i{width:66px;height:66px;margin:0 auto 14px;border-radius:20px;display:grid;place-items:center;background:linear-gradient(135deg,#1d6fe8,#7b4dff);color:#fff;font-size:32px}
#apkup h3{margin:0 0 6px;font-size:20px}
#apkup p{margin:0 0 16px;color:#5b6780;white-space:pre-line;max-height:28vh;overflow:auto;line-height:1.6}
#apkup .b{height:10px;border-radius:9px;background:#e7ecf6;overflow:hidden}
#apkup .b i{display:block;height:100%;width:0;background:linear-gradient(90deg,#1d6fe8,#7b4dff);transition:width .3s}
#apkup .s{margin:8px 0 14px;font-size:14px;color:#5b6780}
#apkup button{display:block;width:100%;border:0;border-radius:14px;padding:13px;font:inherit;font-weight:700}
#apkup .m{background:linear-gradient(135deg,#1d6fe8,#7b4dff);color:#fff}
#apkup .l{background:none;color:#5b6780;margin-top:4px}
#apkup [hidden]{display:none}
@keyframes apkf{from{opacity:0}}@keyframes apks{from{transform:translateY(60px);opacity:0}}
</style><div class="c" role="dialog" aria-modal="true"><div class="i">⬇</div><h3>নতুন আপডেট এসেছে 🎉</h3><p></p><div class="g" hidden><div class="b"><i></i></div><div class="s"></div></div><button type="button" class="m">আপডেট করুন</button><button type="button" class="l">পরে</button></div>`;
    const $ = (s: string) => box.querySelector(s) as HTMLElement;
    $("p").textContent = c.note || "নতুন version ইনস্টল করে নিন।";
    const main = $(".m") as HTMLButtonElement;

    // app theke: pct (-1 = size jana nei), "run" | "done" | "error"
    (window as any).__apkProgress = (pct: number, s: string) => {
      state = s;
      $(".g").hidden = s === "error";
      $(".l").hidden = s === "run";
      main.hidden = s === "run";
      ($(".b i") as HTMLElement).style.width = (s === "done" ? 100 : Math.max(0, pct)) + "%";
      if (s === "run") $(".s").textContent = pct < 0 ? "Download হচ্ছে…" : "Download হচ্ছে… " + pct + "%";
      if (s === "done") { $(".i").textContent = "✓"; $("h3").textContent = "Download সম্পন্ন"; $(".s").textContent = "১০০%"; main.textContent = "ইনস্টল করুন"; }
      if (s === "error") { $("h3").textContent = "Download হয়নি"; main.textContent = "আবার চেষ্টা করুন"; }
    };
    main.onclick = () => {
      const n = native();
      if (!n) { download(cfg().url); return; }
      if (state === "done") { n.installApk(); return; }
      (window as any).__apkProgress(0, "run");
      n.downloadApk(cfg().url);
    };
    $(".l").onclick = () => { set("cr_apk_later", String(c.ver)); state = "idle"; box.remove(); };
    document.body.appendChild(box);
  };
  addEventListener("load", () => { setTimeout(check, 1500); setInterval(check, 5000); });
})();
