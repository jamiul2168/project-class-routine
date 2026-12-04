/* Personal roll number (optional).
   - First visit: asks for the class roll (the user can skip).
   - With a roll saved: greets the student by name all over the site.
   - "Remove Roll" button (Coming soon section) clears the saved roll (cache).
   Saved only in this browser: localStorage "cr_me" = {g, roll, name}; "cr_me_skip" = "1" when skipped. */
(function () {
  "use strict";
  var KEY = "cr_me", SKIP = "cr_me_skip", QK = "cr_me_q";
  var GROUPS = ["A1", "B1", "A2", "B2"];
  var $ = function (i) { return document.getElementById(i); };
  var bn = function (n) { return String(n).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }); };
  var en = function (s) { return String(s == null ? "" : s).replace(/[০-৯]/g, function (d) { return "০১২৩৪৫৬৭৮৯".indexOf(d); }).trim(); };
  var esc = function (x) { return String(x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var lsGet = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var lsDel = function (k) { try { localStorage.removeItem(k); } catch (e) {} };

  /* ---------- student lookup ---------- */
  var STU = function () { return (window.__C && window.__C.STU) || []; };
  var sameRoll = function (a, b) {
    a = en(a); b = en(b);
    if (!a || !b) return false;
    if (a === b) return true;
    return /^\d+$/.test(a) && /^\d+$/.test(b) && +a === +b;
  };
  var find = function (g, r) {
    var L = STU();
    for (var i = 0; i < L.length; i++) if (L[i].g === g && sameRoll(L[i].roll, r)) return L[i];
    return null;
  };
  var HON = { md: 1, mohammad: 1, mohammed: 1, muhammad: 1, mohammod: 1, mst: 1, mosammat: 1, mosa: 1, "মো": 1, "মোহাম্মদ": 1, "মোহাম্মাদ": 1, "মুহাম্মদ": 1, "মুহাম্মাদ": 1, "মোছা": 1, "মোসা": 1, "মোছাম্মৎ": 1, "মোসাম্মৎ": 1 };
  var firstName = function (full) {
    var t = String(full || "").trim().split(/\s+/).filter(Boolean);
    if (!t.length) return "";
    var i = 0;
    while (i < t.length - 1 && HON[t[i].toLowerCase().replace(/[.:ঃ]+$/, "")]) i++;
    return t[i];
  };
  var curGroup = function () { var g = document.querySelector(".grp .g.on"); return g ? g.dataset.g : "A1"; };

  /* the saved person (name is looked up again from the student list, so admin edits show up) */
  var me = function () {
    var raw = lsGet(KEY), o;
    if (!raw) return null;
    try { o = JSON.parse(raw); } catch (e) { return null; }
    if (!o || !o.roll) return null;
    var s = find(o.g, o.roll), full = (s && s.name) || o.name || "", n = firstName(full);
    return n ? { g: o.g, roll: en(o.roll), full: full, name: n } : null;
  };

  var toast = function (m) {
    var e = $("tz"); if (!e) return;
    e.textContent = m; e.classList.remove("bad"); e.classList.add("show");
    clearTimeout(toast.k); toast.k = setTimeout(function () { e.classList.remove("show"); }, 2800);
  };

  /* ---------- greetings ---------- */
  var hr = function () { return new Date().getHours(); };
  var greetEn = function () { var h = hr(); return h < 4 ? "Good night" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : h < 20 ? "Good evening" : "Good night"; };
  var seed = function () {
    var v = null; try { v = sessionStorage.getItem(QK); } catch (e) {}
    if (v == null) { v = String(Math.floor(Math.random() * 1000)); try { sessionStorage.setItem(QK, v); } catch (e) {} }
    return +v || 0;
  };
  var checkin = function (n) {
    var h = hr();
    var meal = h < 4 ? "এত রাতে জেগে আছেন? ঠিকমতো ঘুমিয়ে নেবেন।" : h < 11 ? "সকালের নাশতা করেছেন তো?" : h < 16 ? "দুপুরের খাবার খেয়েছেন তো?" : h < 20 ? "বিকেলের নাশতা করেছেন তো?" : "রাতের খাবার খেয়েছেন তো?";
    var P = [
      n + ", কেমন আছেন? আশা করি ভালো আছেন 😊",
      n + ", আজকের দিনটা কেমন যাচ্ছে?",
      n + ", পড়াশোনা কেমন চলছে? কোনো সমস্যা হলে শিক্ষকদের জানাতে ভুলবেন না।",
      n + ", " + meal,
      n + ", ক্লাসের প্রস্তুতি কেমন? নোটিশ আর হোমওয়ার্ক একবার দেখে নিন।",
      n + ", শরীর-মন ভালো তো? নিজের যত্ন নিন 💙"
    ];
    return P[seed() % P.length];
  };

  /* ---------- banner (top of the page) ---------- */
  function applyBanner(m) {
    var w = $("wb"), h = $("wbh"), s = $("wbs");
    if (!w || !h || w.hidden) return;
    var sp = h.querySelector(".mename"), q = $("wbq");
    if (!m) {
      if (sp) h.textContent = h.dataset.o || "Welcome back!";
      if (q) q.remove();
      return;
    }
    if (!sp) {
      h.dataset.o = h.textContent;
      var back = /back/i.test(h.dataset.o);
      h.innerHTML = (back ? "Welcome back, " : "Welcome, ") + '<span class="mename"></span>!';
      sp = h.querySelector(".mename");
    }
    sp.textContent = m.name;
    if (!q && s) {
      q = document.createElement("div"); q.id = "wbq"; q.className = "wbq";
      s.insertAdjacentElement("afterend", q);
    }
    if (q) q.textContent = checkin(m.name);
  }

  /* ---------- the little "Welcome back" popup ---------- */
  function applyDrop(m) {
    var d = $("wdrop");
    if (!d || !m || d.dataset.me) return;
    var hh = d.querySelector(".wd-h"), ss = d.querySelector(".wd-s");
    if (hh) hh.textContent = "Welcome back, " + m.name + "!";
    if (ss) ss.textContent = greetEn() + ", " + m.name + "! কেমন আছেন? আপনার রুটিন তৈরি, দিনটা সুন্দর কাটুক!";
    d.dataset.me = "1";
  }

  /* ---------- search box ---------- */
  function applySearch(m) {
    var g = $("gq"); if (!g) return;
    if (g.dataset.o == null) g.dataset.o = g.getAttribute("placeholder") || "";
    g.setAttribute("placeholder", m ? m.name + ", " + g.dataset.o : g.dataset.o);
  }

  /* ---------- a friendly line at the top of a modal body ---------- */
  function line(id, fn) {
    var b = $(id); if (!b) return;
    var m = me(), f = b.firstElementChild, txt = m ? fn(m, b) : "";
    if (!txt) { if (f && f.classList.contains("meln")) f.remove(); return; }
    if (f && f.classList.contains("meln")) { if (f.textContent !== txt) f.textContent = txt; return; }
    var d = document.createElement("div"); d.className = "meln"; d.textContent = txt;
    b.insertBefore(d, b.firstChild);
  }
  var routineLine = function (m, b) {
    var n = m.name, t = ($("t") || {}).textContent || "", past = /গতকাল|ছিল/.test(t);
    var tabs = $("rtabs"), exam = !!(tabs && !tabs.hidden && tabs.querySelector("button.on[data-t=e]"));
    if (exam || /পরীক্ষা/.test(t)) return n + ", পরীক্ষার প্রস্তুতি কেমন চলছে? মন দিয়ে পড়ুন, আপনার জন্য শুভকামনা! 💪";
    var c = b.querySelectorAll(".item:not(.exit)").length;
    if (c) return past ? n + ", এই দিনে আপনার " + bn(c) + "টি ক্লাস ছিল। সব ঠিকঠাক গেছে তো?" : n + ", এই দিনে আপনার " + bn(c) + "টি ক্লাস আছে। সময়মতো পৌঁছে যাবেন, শুভ কামনা! 😊";
    return n + ", এই দিনে কোনো ক্লাস নেই। একটু বিশ্রাম নিন, কেমন আছেন?";
  };
  var noticeLine = function (m, b) { return b.querySelector(".nbk") || b.querySelector(".empty") ? "" : m.name + ", নতুন কোনো নোটিশ মিস করেননি তো? 📢"; };
  var hwLine = function (m, b) { return b.querySelector(".nbk") || b.querySelector(".empty") ? "" : m.name + ", হোমওয়ার্ক সময়মতো জমা দিতে ভুলবেন না। আপনি পারবেন! 💪"; };

  /* ---------- student list: highlight the saved student ---------- */
  function applyStu() {
    var b = $("stb"); if (!b) return;
    var m = me(), g = curGroup();
    b.querySelectorAll(".tcr").forEach(function (r) {
      var rl = r.querySelector(".rl"), mine = !!(m && rl && g === m.g && sameRoll(rl.textContent, m.roll));
      r.classList.toggle("me", mine);
      var tag = r.querySelector(".metag");
      if (mine && !tag) { var t = r.querySelector(".tci b"); if (t) t.insertAdjacentHTML("beforeend", '<span class="metag">আপনি</span>'); }
      else if (!mine && tag) tag.remove();
    });
  }

  /* ---------- feedback form: roll + group filled in for you ---------- */
  function applyFeedback() {
    var fo = $("fbov"); if (!fo || !fo.classList.contains("show")) return;
    var m = me(), h = fo.querySelector("h2");
    if (h) { if (h.dataset.o == null) h.dataset.o = h.textContent; h.textContent = m ? m.name + ", মতামত দিন" : h.dataset.o; }
    var r = $("fbr");
    if (m && r && !r.value) {
      var chip = fo.querySelector('#fbg button[data-g="' + m.g + '"]');
      if (chip) chip.click();
      r.value = m.roll;
      r.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }

  /* ---------- the button in the "Coming soon" section ---------- */
  function applyBtn() {
    var m = me(), t = $("mebt1"), s = $("mebt2"), b = $("mebt");
    if (!t || !s || !b) return;
    var u = b.querySelector("use");
    if (m) { t.textContent = "Remove Roll"; s.textContent = "রোল " + bn(m.roll) + " ক্যাশ মুছুন"; b.classList.add("rm"); if (u) u.setAttribute("href", "#i-x"); }
    else { t.textContent = "Add Roll"; s.textContent = "নাম ধরে ডাকবে"; b.classList.remove("rm"); if (u) u.setAttribute("href", "#i-user"); }
  }

  function applyAll() {
    var m = me();
    try { applyBanner(m); } catch (e) {}
    try { applyDrop(m); } catch (e) {}
    try { applySearch(m); } catch (e) {}
    try { line("b", routineLine); line("ntbody", noticeLine); line("hwb", hwLine); } catch (e) {}
    try { applyStu(); } catch (e) {}
    try { applyFeedback(); } catch (e) {}
    try { applyBtn(); } catch (e) {}
  }

  /* ---------- ask-for-roll dialog ---------- */
  var asking = false, auto = false, sel = "A1", ov;
  function build() {
    if (ov) return;
    ov = document.createElement("div");
    ov.className = "overlay"; ov.id = "meov";
    ov.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="met">' +
      '<div class="head"><button class="close" id="mex" type="button" aria-label="বন্ধ করুন"><svg class="i"><use href="#i-x"/></svg></button>' +
      '<h2 id="met">স্বাগতম! <span class="mewave">👋</span></h2><span class="date">ক্লাস রোল নম্বর দিন (ঐচ্ছিক)</span></div>' +
      '<div class="body"><div class="fbf">' +
      '<p class="fbp">😊 রোল নম্বর দিলে সাইট আপনাকে নাম ধরে ডাকবে ও আপনার খোঁজখবর নেবে। না দিলেও কোনো সমস্যা নেই, সবকিছু আগের মতোই কাজ করবে (তবে প্রতিবার সাইট খুললে আবার জিজ্ঞেস করব 😉)।</p>' +
      '<label>গ্রুপ</label><div class="fbg" id="meg"></div>' +
      '<label for="mer">ক্লাস রোল নম্বর</label>' +
      '<input id="mer" inputmode="numeric" autocomplete="off" placeholder="যেমন: 12">' +
      '<div class="fbn" id="men"></div>' +
      '<p class="fbp" style="margin-top:2px">🔒 রোলটি শুধু এই ফোন/ব্রাউজারে সেভ থাকবে। যেকোনো সময় নিচের Coming soon অংশের বাটন থেকে মুছে ফেলতে পারবেন।</p>' +
      '</div></div>' +
      '<div class="foot"><button id="mes" class="sv" type="button" disabled><svg class="i"><use href="#i-user"/></svg>সেভ করুন</button><button id="mek" type="button">এখন না</button></div>' +
      '</div>';
    document.body.appendChild(ov);
    $("meg").innerHTML = GROUPS.map(function (g) { return '<button type="button" data-g="' + g + '">' + g + "</button>"; }).join("");
    $("meg").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; sel = b.dataset.g; chips(); upd(); };
    $("mer").oninput = upd;
    $("mer").onkeydown = function (e) { if (e.key === "Enter" && !$("mes").disabled) save(); };
    $("mes").onclick = save;
    $("mek").onclick = function () { close(true); };
    $("mex").onclick = function () { close(true); };
    ov.onclick = function (e) { if (e.target === ov) close(true); };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && asking) close(true); });
  }
  function chips() { $("meg").querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.g === sel); }); }
  function upd() {
    var r = en($("mer").value), s = r ? find(sel, r) : null, n = $("men");
    n.className = "fbn " + (r ? (s ? "ok" : "no") : "");
    n.textContent = r ? (s ? "✓ " + s.name : "এই গ্রুপে এই রোল পাওয়া যায়নি") : "";
    $("mes").disabled = !s;
    return s;
  }
  function openAsk(isAuto) {
    build();
    asking = true; auto = !!isAuto;
    sel = curGroup(); chips();
    $("mer").value = ""; upd();
    ov.classList.add("show"); document.body.classList.add("lock");
  }
  function close(skip) {
    if (!ov) return;
    asking = false;
    ov.classList.remove("show");
    if (!document.querySelector(".overlay.show")) document.body.classList.remove("lock");
  }
  function save() {
    var s = upd(); if (!s) return;
    lsSet(KEY, JSON.stringify({ g: sel, roll: en($("mer").value), name: s.name }));
    lsDel(SKIP);
    close(false);
    if (curGroup() !== sel) { var gb = document.querySelector('.grp .g[data-g="' + sel + '"]'); if (gb) gb.click(); }
    applyAll();
    toast("স্বাগতম, " + (me() ? me().name : firstName(s.name)) + "! 😊");
  }
  function removeRoll() {
    lsDel(KEY); lsDel(SKIP);
    applyAll();
    toast("রোল নম্বর ক্যাশ মুছে ফেলা হয়েছে");
  }

  /* ---------- first visit: ask once (after the welcome popup is gone) ---------- */
  function tryAsk(n) {
    if (me()) return;
    if (!STU().length || document.querySelector(".overlay.show") || $("wdrop") || document.body.classList.contains("lock") || !$("wb") || $("wb").hidden) {
      if (n < 750) setTimeout(function () { tryAsk(n + 1); }, 800); /* keeps waiting (up to ~10 min) while another popup is open */
      return;
    }
    openAsk(true);
  }

  /* ---------- wiring ---------- */
  var watch = function (id, opt) {
    var e = $(id); if (!e || !window.MutationObserver) return;
    new MutationObserver(function () { applyAll(); }).observe(e, opt);
  };
  function wire() {
    var bt = $("mebt");
    if (bt) bt.onclick = function () { me() ? removeRoll() : openAsk(false); };
    ["b", "ntbody", "hwb", "stb"].forEach(function (id) { watch(id, { childList: true }); });
    watch("fbov", { attributes: true, attributeFilter: ["class"] });
    watch("wb", { attributes: true, attributeFilter: ["hidden"] });
    if (window.MutationObserver) new MutationObserver(function () { if ($("wdrop")) applyDrop(me()); }).observe(document.body, { childList: true });
  }
  function wrapApply() {
    var f = window.__crApply;
    if (typeof f === "function" && !f.__me) {
      var g = function () { var r = f.apply(this, arguments); try { applyAll(); } catch (e) {} return r; };
      g.__me = 1; window.__crApply = g;
    }
  }
  var asked = false;
  function boot(n) {
    wrapApply();
    if (window.__C && $("wb")) { applyAll(); if (!asked) { asked = true; tryAsk(0); } }
    if ((!window.__C || !$("wb") || !(window.__crApply && window.__crApply.__me)) && n < 100) setTimeout(function () { boot(n + 1); }, 150);
  }
  wire();
  applyAll();
  boot(0);
})();
