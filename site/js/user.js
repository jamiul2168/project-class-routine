/* Personal roll number (optional).
   - First visit: asks for the class roll (the user can skip).
   - With a roll saved: greets the student by name all over the site.
   - "Remove Roll" button (Coming soon section) clears the saved roll (cache).
   The roll is saved in this browser (the admin panel only sees add/remove events). localStorage "cr_me" = {g, roll, name}; "cr_me_skip" = "1" when skipped. */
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
  var tc = function (x) { return String(x || "").replace(/[A-Za-z]+/g, function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }); };
  var firstName = function (full) {
    var t = String(full || "").trim().split(/\s+/).filter(Boolean);
    if (!t.length) return "";
    var i = 0;
    while (i < t.length - 1 && HON[t[i].toLowerCase().replace(/[.:ঃ]+$/, "")]) i++;
    return tc(t[i]);
  };
  /* tell the server (for the admin panel) that a roll was added / removed; failures are ignored */
  var logRoll = function (act, g, roll) {
    try {
      if (typeof CR_API !== "string") return;
      fetch(CR_API + "/api/rolllog", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ act: act, g: g, roll: roll }), keepalive: true }).catch(function () {});
    } catch (e) {}
  };
  var curGroup = function () { var g = document.querySelector(".grp .g.on"); return g ? g.dataset.g : "A1"; };

  /* the saved person (name is looked up again from the student list, so admin edits show up) */
  var me = function () {
    var raw = lsGet(KEY), o;
    if (!raw) return null;
    try { o = JSON.parse(raw); } catch (e) { return null; }
    if (!o || !o.roll) return null;
    var s = find(o.g, o.roll), full = (s && s.name) || o.name || "", n = firstName(full);
    return n ? { g: o.g, roll: en(o.roll), full: tc(full), name: n } : null;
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
    else { t.textContent = "Add Roll"; s.textContent = "আমাকে নাম ধরে ডাকো"; b.classList.remove("rm"); if (u) u.setAttribute("href", "#i-user"); }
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

  /* ---------- ask-for-roll dialog (chat-style) ---------- */
  var asking = false, sel = "A1", ov, tok = 0, tmr, kbound = false;
  var release = function () { window.__meAsking = false; };
  var later = function (f, ms) { var t = tok; setTimeout(function () { if (t === tok && asking) f(); }, ms); };

  function build() {
    if (ov) ov.remove();
    ov = document.createElement("div");
    ov.className = "overlay"; ov.id = "meov";
    ov.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="met">' +
      '<div class="head"><button class="close" id="mex" type="button" aria-label="বন্ধ করুন"><svg class="i"><use href="#i-x"/></svg></button>' +
      '<h2 id="met">হ্যালো, বন্ধু! <span class="mewave">👋</span></h2><span class="date">একটু পরিচিত হই? (ঐচ্ছিক)</span></div>' +
      '<div class="body" id="meb"><div class="fbf">' +
      '<div class="mebot"><div class="meav"><img src="logo.png" alt="" onerror="this.style.display=\'none\'"><i></i></div><div class="mechat" id="mechat" aria-live="polite"></div></div>' +
      '<label>আপনার গ্রুপ কোনটা?</label><div class="fbg" id="meg"></div>' +
      '<label for="mer">আপনার ক্লাস রোল নম্বর কত?</label>' +
      '<input id="mer" inputmode="numeric" autocomplete="off" placeholder="যেমন: 2685xxx" maxlength="12">' +
      '<div class="fbn" id="men"></div>' +
      '<p class="fbp" style="margin-top:2px">🔒 আপনার রোলটা এই ফোনে সেভ থাকবে। অ্যাডমিন শুধু জানতে পারবে কোন রোল যোগ বা মুছেছে। চাইলে যেকোনো সময় নিচের Coming soon অংশের বাটন থেকে মুছে দিতে পারবেন। আর না বললে? কোনো সমস্যা নেই, তবে সাইট খুললে আমি আবার জিজ্ঞেস করব 😉</p>' +
      '</div></div>' +
      '<div class="foot"><button id="mes" class="sv" type="button" disabled><svg class="i"><use href="#i-user"/></svg>আমাকে চিনে নাও!</button><button id="mek" type="button">এখন না</button></div>' +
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
    if (!kbound) { kbound = true; document.addEventListener("keydown", function (e) { if (e.key === "Escape" && asking) close(true); }); }
  }

  /* the helper "types" its lines one after another */
  function botSay(lines) {
    var box = $("mechat"); if (!box) return;
    var i = 0, t = tok;
    (function next() {
      if (t !== tok || !asking || i >= lines.length) return;
      var typing = document.createElement("div"); typing.className = "mebub mety"; typing.innerHTML = "<span></span><span></span><span></span>";
      box.appendChild(typing);
      setTimeout(function () {
        if (t !== tok || !asking) return;
        typing.className = "mebub"; typing.textContent = lines[i++];
        setTimeout(next, 350);
      }, 650);
    })();
  }

  function chips() { $("meg").querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.g === sel); }); }
  function upd() {
    var r = en($("mer").value), s = r ? find(sel, r) : null, n = $("men"), auto = false;
    /* a roll like 2685xxx belongs to one student: if it is not in the chosen group, find its group by itself */
    if (r && !s) {
      var all = STU().filter(function (x) { return sameRoll(x.roll, r) && GROUPS.indexOf(x.g) > -1; });
      if (all.length === 1) { s = all[0]; sel = s.g; chips(); auto = true; }
    }
    $("mes").disabled = !s;
    clearTimeout(tmr);
    if (!r) { n.className = "fbn"; n.textContent = ""; return s; }
    if (s) {
      n.className = "fbn ok";
      n.textContent = "ওহ, আপনিই তো " + firstName(s.name) + "! 🎉 (" + tc(s.name) + ", গ্রুপ " + s.g + ") আপনাকে পেয়ে ভালো লাগছে।";
    } else {
      n.className = "fbn"; n.textContent = "🔍 খুঁজছি…";
      tmr = setTimeout(function () {
        if (en($("mer").value) === r && !find(sel, r)) { n.className = "fbn no"; n.textContent = "হুম… " + sel + " গ্রুপে " + bn(r) + " নম্বর রোলে কাউকে পেলাম না 🤔 গ্রুপ বা রোলটা আরেকবার দেখবেন?"; }
      }, 500);
    }
    return s;
  }
  function openAsk() {
    build(); tok++;
    asking = true; sel = curGroup(); chips();
    $("mer").value = ""; upd();
    ov.classList.add("show"); /* no body lock: the page behind stays usable */
    var h = hr(), hi = h < 4 ? "এত রাতেও জেগে আছেন?" : h < 12 ? "শুভ সকাল!" : h < 17 ? "শুভ দুপুর!" : h < 20 ? "শুভ সন্ধ্যা!" : "শুভ রাত্রি!";
    botSay([hi + " আমি আপনার ক্লাস রুটিনের সাথী 🤖", "আপনার রোল নম্বরটা বলবেন? তাহলে আপনাকে নাম ধরে ডাকতে পারব, আর রোজ খোঁজখবরও নেব 😊"]);
  }
  function close(skip) {
    if (!ov) return;
    asking = false; tok++; clearTimeout(tmr);
    ov.classList.remove("show"); release();
    if (skip) toast("ঠিক আছে! পরের বার আবার জিজ্ঞেস করব 😄");
  }
  /* full-screen canvas confetti: two cannons + a centre burst (skipped for reduced-motion) */
  function confetti(host) {
    try { if (navigator.vibrate) navigator.vibrate([20, 40, 20]); } catch (e) {}
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cv = document.createElement("canvas"), cx = cv.getContext && cv.getContext("2d");
    if (!cx) return;
    cv.className = "mecv";
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = window.innerWidth, H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cx.scale(dpr, dpr);
    document.body.appendChild(cv);
    var C = ["#6366f1", "#06b6d4", "#22c55e", "#facc15", "#f43f5e", "#a855f7", "#fb923c"], P = [], R = Math.random;
    function shoot(ox, oy, n, ang, spread, sp) {
      for (var i = 0; i < n; i++) {
        var a = (ang + (R() - .5) * spread) * Math.PI / 180, v = sp * (.45 + R() * .75);
        P.push({ x: ox, y: oy, vx: Math.cos(a) * v, vy: -Math.sin(a) * v, w: 6 + R() * 6, h: 4 + R() * 6, rot: R() * 6.28, vr: (R() - .5) * 12, tl: R() * 6.28, vt: 6 + R() * 8, c: C[(R() * C.length) | 0], s: i % 5 === 0 ? 1 : (i % 7 === 0 ? 2 : 0), age: 0, life: 2.4 + R() * 1.2 });
      }
    }
    var r = host && host.getBoundingClientRect ? host.getBoundingClientRect() : { left: 0, width: W, top: H * .4, height: 0 };
    var mx = r.left + r.width / 2, my = r.top + Math.min(r.height * .3, 140);
    shoot(0, H, 34, 62, 28, 1500); shoot(W, H, 34, 118, 28, 1500);
    setTimeout(function () { shoot(mx, my, 46, 90, 360, 780); }, 350);
    setTimeout(function () { shoot(0, H, 22, 65, 26, 1300); shoot(W, H, 22, 115, 26, 1300); }, 700);
    var last = performance.now(), start = last;
    function done() { if (cv.parentNode) cv.parentNode.removeChild(cv); }
    function frame(now) {
      var dt = Math.min((now - last) / 1000, .05), alive = 0, i, k; last = now;
      cx.clearRect(0, 0, W, H);
      for (i = 0; i < P.length; i++) {
        var p = P[i]; p.age += dt;
        if (p.age > p.life || p.y > H + 40) continue;
        alive++;
        var d = Math.exp(-2.2 * dt);
        p.vx *= d; p.vy = p.vy * d + 900 * dt;
        p.x += p.vx * dt + Math.sin(p.tl) * 20 * dt; p.y += p.vy * dt;
        p.rot += p.vr * dt; p.tl += p.vt * dt;
        cx.save();
        cx.globalAlpha = p.age > p.life - .6 ? Math.max(0, (p.life - p.age) / .6) : 1;
        cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.c;
        if (p.s === 1) { cx.beginPath(); cx.arc(0, 0, p.w / 2.2, 0, 6.283); cx.fill(); }
        else if (p.s === 2) {
          cx.beginPath();
          for (k = 0; k < 10; k++) { var rr = k % 2 ? p.w * .22 : p.w * .55, aa = k * Math.PI / 5; cx.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); }
          cx.closePath(); cx.fill();
        } else { cx.scale(1, Math.cos(p.tl)); cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
        cx.restore();
      }
      if ((alive || now - start < 1200) && now - start < 6000) requestAnimationFrame(frame); else done();
    }
    requestAnimationFrame(frame);
  }
  function save() {
    var s = upd(); if (!s) return;
    lsSet(KEY, JSON.stringify({ g: sel, roll: en($("mer").value), name: s.name }));
    lsDel(SKIP);
    logRoll("add", sel, en($("mer").value));
    var n = firstName(s.name), md = ov.querySelector(".modal");
    tok++; clearTimeout(tmr);
    $("meb").innerHTML = '<div class="mewin"><div class="mewb"><span>🎉</span></div><h3>স্বাগতম, <b>' + esc(n) + '</b>!</h3><p>আজ থেকে আমি আপনার খোঁজখবর রাখব। ক্লাসের আগে মনে করিয়ে দেব, আর মাঝে মাঝে জিজ্ঞেসও করব — কেমন আছেন? 💙</p></div>';
    ov.querySelector(".foot").style.display = "none";
    var hd = ov.querySelector(".head h2"); if (hd) hd.innerHTML = "দারুণ! ✨";
    confetti(md);
    if (curGroup() !== sel) { var gb = document.querySelector('.grp .g[data-g="' + sel + '"]'); if (gb) gb.click(); }
    applyAll();
    setTimeout(function () { asking = false; ov.classList.remove("show"); release(); applyAll(); }, 3600);
  }
  function removeRoll() {
    var m = me();
    if (m) logRoll("rm", m.g, m.roll);
    lsDel(KEY); lsDel(SKIP);
    applyAll();
    toast(m ? "ঠিক আছে " + m.name + ", রোল মুছে দিলাম। আবার দেখা হবে! 👋" : "রোল নম্বর ক্যাশ মুছে ফেলা হয়েছে");
  }

  /* ---------- first visit: ask once (after the welcome popup is gone) ---------- */
  function tryAsk(n) {
    if (me()) { release(); return; }
    var other = document.querySelector(".overlay.show:not(#meov)");
    if (!STU().length || other || !$("wb") || $("wb").hidden) {
      if (n < 40) setTimeout(function () { tryAsk(n + 1); }, 250);
      else release(); /* nothing to ask with (no student list): let the install popup go on */
      return;
    }
    setTimeout(function () { if (!me()) openAsk(); else release(); }, 500);
  }

  /* ---------- wiring ---------- */
  var watch = function (id, opt) {
    var e = $(id); if (!e || !window.MutationObserver) return;
    new MutationObserver(function () { applyAll(); }).observe(e, opt);
  };
  function wire() {
    var bt = $("mebt");
    if (bt) bt.onclick = function () { me() ? removeRoll() : openAsk(); };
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
  if (!me()) window.__meAsking = true; /* app.js holds its install popup back until we are done */
  wire();
  applyAll();
  boot(0);
})();
