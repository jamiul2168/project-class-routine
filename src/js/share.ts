// @ts-nocheck
// notice/homework er sorasori link
(function () {
  var $ = function (id) { return document.getElementById(id); };
  function css(el, s) { el.style.cssText = s; return el; }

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
      btn.type = "button"; btn.className = "shl"; btn.innerHTML = '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.12em" aria-hidden="true"><path d="M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1"/></svg> লিংক শেয়ার';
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
