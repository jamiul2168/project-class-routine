/* Android APK: install button-e APK download, ar app-er vitore update notice.
   Admin > Settings > Android app theke apkUrl, apkVer, apkNote ashe. */
(() => {
  const get = (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } };
  const set = (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch {} };

  // APK khulle startUrl thake /?app=1&v=<version code>
  const q = new URLSearchParams(location.search);
  if (q.get("app") === "1") set("cr_apk", q.get("v") || "0");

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
    let box = document.getElementById("apkup");
    if (!need) { box?.remove(); return; }
    if (box) return;
    box = document.createElement("div");
    box.id = "apkup";
    box.setAttribute("role", "dialog");
    box.style.cssText = "position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2147483000;background:#fff;color:#111;border:2px solid #1d6fe8;border-radius:16px;padding:16px;box-shadow:0 10px 30px rgba(0,0,0,.3);max-width:420px;margin:auto";
    const h = document.createElement("b"), p = document.createElement("p"), row = document.createElement("div");
    h.textContent = "অ্যাপের নতুন আপডেট এসেছে";
    p.textContent = c.note || "Download করে ইনস্টল করুন।";
    p.style.cssText = "margin:8px 0 12px;white-space:pre-line";
    row.style.cssText = "display:flex;gap:8px;justify-content:flex-end";
    const btn = (label: string, main: boolean, fn: () => void) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = label; b.onclick = fn;
      b.style.cssText = "padding:9px 16px;border-radius:10px;border:1px solid #1d6fe8;font:inherit;" + (main ? "background:#1d6fe8;color:#fff" : "background:#fff;color:#1d6fe8");
      row.appendChild(b);
    };
    btn("পরে", false, () => { set("cr_apk_later", String(c.ver)); box!.remove(); });
    btn("আপডেট করুন", true, () => download(cfg().url));
    box.append(h, p, row);
    document.body.appendChild(box);
  };
  addEventListener("load", () => { setTimeout(check, 1500); setInterval(check, 5000); });
})();
