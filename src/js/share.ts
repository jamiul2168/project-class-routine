// @ts-nocheck
// 1) AI token baki + reset er shomoy  2) notice/homework er sorasori link
(function () {
  var $ = function (id) { return document.getElementById(id); };
  function css(el, s) { el.style.cssText = s; return el; }

  /* ---- AI token ---- */
  var anchor = document.querySelector(".panel"), box, left = null, day = "";
  function utcDay() { return new Date().toISOString().slice(0, 10); }
  function short(n) { return n >= 1e6 ? (n / 1e6).toFixed(2) + "M" : n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n); }
  function paint() {
    if (left === null) return;
    var now = new Date(), next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
    var m = Math.ceil((next - now) / 60000);
    box.textContent = "🤖 AI টোকেন বাকি ~" + short(left) + " · রিসেট হবে " + Math.floor(m / 60) + " ঘণ্টা " + (m % 60) + " মিনিট পর (সকাল ৬টা)";
    box.hidden = false;
  }
  function load() {
    day = utcDay();
    fetch("/api/ailimit", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      if (typeof j.left === "number") { left = j.left; paint(); }
    }).catch(function () {});
  }
  if (anchor) {
    box = css(document.createElement("div"), "margin:8px 0;text-align:center;font-size:13px;opacity:.8");
    box.hidden = true;
    anchor.parentNode.insertBefore(box, anchor);
    load();
    var n = 0;
    setInterval(function () { if (utcDay() !== day || ++n % 10 === 0) load(); else paint(); }, 30000);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) load(); });
  }

  /* ---- direct link ---- */
  function list(t) { var c = window.__C || {}; return (t === "notice" ? c.NOTICES : c.HW) || []; }
  function key(x) { return String(x.id || (x.date || x.due || "") + "|" + x.title); }
  function share(t, x, btn) {
    var url = location.origin + location.pathname + "#" + t + "=" + encodeURIComponent(key(x));
    if (navigator.share) { navigator.share({ title: x.title || "", url: url }).catch(function () {}); return; }
    navigator.clipboard.writeText(url).then(function () { btn.textContent = "✓ লিংক কপি হয়েছে"; }, function () { prompt("লিংক কপি করুন", url); });
  }
  function watch(id, t) {
    var b = $(id); if (!b) return;
    new MutationObserver(function () {
      var nd = b.querySelector(".nd"), x = list(t)[b.dataset.cur];
      if (!nd || !x || nd.querySelector(".shl")) return;
      var btn = css(document.createElement("button"), "margin:8px 0;padding:8px 14px;border:1px solid currentColor;border-radius:10px;background:none;color:inherit;font:inherit;cursor:pointer");
      btn.type = "button"; btn.className = "shl"; btn.textContent = "🔗 লিংক শেয়ার";
      btn.onclick = function () { share(t, x, btn); };
      nd.insertBefore(btn, nd.querySelector("#nmed,#hmed"));
    }).observe(b, { childList: true });
  }
  watch("ntbody", "notice");
  watch("hwb", "hw");

  var tries = 0;
  function openLink() {
    var m = location.hash.match(/^#(notice|hw)=(.+)$/); if (!m) return;
    var k; try { k = decodeURIComponent(m[2]); } catch (e) { return; }
    var i = list(m[1]).findIndex(function (x) { return key(x) === k; });
    // data ashte deri hote pare
    if (i < 0) { if (++tries < 20) setTimeout(openLink, 500); return; }
    if (m[1] === "notice") window.__openNt(i);
    else window.__openHw(i);
  }
  window.addEventListener("hashchange", function () { tries = 0; openLink(); });
  openLink();
})();
