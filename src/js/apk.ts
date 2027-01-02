/* Android APK: install button-e APK download, ar app-er vitore update notice.
   Admin > Settings > Android app theke apkUrl, apkVer, apkNote ashe. */
(() => {
  const get = (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } };
  const set = (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch {} };

  // APK khulle startUrl thake /?app=1&v=<version code>
  const q = new URLSearchParams(location.search);
  if (q.get("app") === "1") set("cr_apk", q.get("v") || "0");

  // app user list (Admin > Overview): login thakle naam/roll, na thakle guest
  const report = () => {
    const v = get("cr_apk");
    if (v === null) return;
    try {
      let id = localStorage.getItem("cr_appid");
      if (!id) { id = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12); localStorage.setItem("cr_appid", id); }
      const u = JSON.parse(localStorage.getItem("cr_acc") || "null")?.user || {};
      // daily routine notification: app ke group janano
      const g = String(u.g || localStorage.getItem("cr_defgrp") || "");
      const app = (window as any).CRNative;
      if (g && app?.setGroup && get("cr_grp_sub") !== g) { app.setGroup(g); set("cr_grp_sub", g); }
      const note = (window as any).CRNative?.notifyEnabled ? ((window as any).CRNative.notifyEnabled() ? 1 : 0) : -1;
      const body = JSON.stringify({ id, v, n: note, name: u.name || "", roll: u.roll || "", g: u.g || "" });
      const [last, at] = (localStorage.getItem("cr_appsent") || "|0").split("\n");
      if (last === body && Date.now() - Number(at) < 18e5) return;
      fetch("/api/appuser", { method: "POST", headers: { "Content-Type": "application/json" }, body })
        .then(r => { if (r.ok) localStorage.setItem("cr_appsent", body + "\n" + Date.now()); }).catch(() => {});
    } catch {}
  };
  setTimeout(report, 3000);
  setInterval(report, 60000);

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
#apkup{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:22px;background:rgba(15,23,42,.6);animation:apkf .25s}
#apkup .c{width:100%;max-width:340px;max-height:100%;overflow:auto;background:#fff;color:#0f172a;border-radius:28px;padding:0 20px 14px;text-align:center;box-shadow:0 30px 60px -15px rgba(15,23,42,.5);animation:apks .35s cubic-bezier(.2,.9,.3,1.2)}
#apkup .h{margin:0 -20px;height:132px;background:linear-gradient(160deg,#e0e7ff,#ede9fe 55%,#cffafe)}
#apkup .h svg{width:100%;height:100%;display:block}
#apkup .i{position:relative;width:58px;height:58px;margin:-29px auto 12px;border-radius:50%;display:grid;place-items:center;background:#4f46e5;color:#fff;font-size:28px;border:5px solid #fff}
#apkup h3{margin:0 0 8px;font-size:20px;line-height:1.4}
#apkup p{margin:0 0 16px;color:#475569;font-size:14.5px;white-space:pre-line;max-height:24vh;overflow:auto;line-height:1.65}
#apkup .b{height:8px;border-radius:9px;background:#eef0ff;overflow:hidden}
#apkup .b i{display:block;height:100%;width:0;background:#4f46e5;transition:width .3s}
#apkup .s{margin:8px 0 14px;font-size:13.5px;color:#475569}
#apkup .a{display:flex;gap:10px}
#apkup button{display:block;flex:1;white-space:nowrap;border:0;border-radius:99px;padding:13px;font:inherit;font-weight:700;font-size:15.5px}
#apkup .m{flex:1.7;background:#fff;color:#4f46e5;border:1px solid #dcdcf5;box-shadow:0 8px 20px -12px rgba(30,41,90,.55)}
#apkup .l{background:rgba(255,255,255,.7);color:#475569;border:1px solid #cbd5e1}
#apkup [hidden]{display:none}
@keyframes apkf{from{opacity:0}}@keyframes apks{from{transform:scale(.9);opacity:0}}
</style><div class="c" role="dialog" aria-modal="true"><div class="h" aria-hidden="true"><svg viewBox="0 0 340 132"><g fill="#fff" opacity=".7"><circle cx="56" cy="40" r="20"/><circle cx="292" cy="96" r="30"/></g><rect x="133" y="18" width="74" height="130" rx="15" fill="#312e81"/><rect x="139" y="25" width="62" height="123" rx="9" fill="#fff"/><g fill="#c7d2fe"><rect x="147" y="38" width="46" height="12" rx="4"/><rect x="147" y="56" width="46" height="12" rx="4"/><rect x="147" y="74" width="32" height="12" rx="4"/></g><g fill="#6366f1"><path d="M92 55l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/><path d="M250 24l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></g></svg></div><div class="i">↓</div><h3>নতুন আপডেট এসেছে</h3><p></p><div class="g" hidden><div class="b"><i></i></div><div class="s"></div></div><div class="a"><button type="button" class="l">পরে</button><button type="button" class="m">আপডেট করুন</button></div></div>`;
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
