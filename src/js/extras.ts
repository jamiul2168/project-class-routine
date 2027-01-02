// @ts-nocheck
/* Extra features: prayer times (Barishal), GPA / CGPA calculator, class memories gallery.
   Standalone: needs only window.__C (from boot.js) and CR_API. */
(function () {
  "use strict";
  var BN = "০১২৩৪৫৬৭৮৯";
  var bn = function (s) { return String(s).replace(/\d/g, function (d) { return BN[d]; }); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var $ = function (id) { return document.getElementById(id); };
  var ico = function (n) { return '<svg class="i"><use href="#i-' + n + '"/></svg>'; };
  var ls = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var toast = function (m) {
    var t = document.getElementById("tz") || document.querySelector(".toast");
    if (t) { t.textContent = m; t.classList.remove("bad"); t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 2200); return; }
    var d = document.createElement("div"); d.className = "xtoast"; d.textContent = m; document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 2200);
  };

  /* ---------- generic modal (same look as the other popups) ---------- */
  var OPEN = [];
  function makeModal(id, title, subId, extraCls) {
    var o = document.createElement("div");
    o.className = "overlay" + (extraCls ? " " + extraCls : "");
    o.id = id;
    o.innerHTML = '<div class="modal" role="dialog" aria-modal="true"><div class="head"><button class="close" data-x aria-label="বন্ধ করুন">' + ico("x") +
      '</button><h2>' + title + '</h2><span class="date" id="' + subId + '"></span></div><div class="body" id="' + id + 'b"></div>' +
      '<div class="foot"><button data-x type="button">Close</button></div></div>';
    document.body.appendChild(o);
    o.addEventListener("click", function (e) { if (e.target === o || e.target.closest("[data-x]")) tryClose(o); });
    return o;
  }
  function tryClose(o) { if (!o.guard || o.guard()) closeM(o); }
  function openM(o) {
    o.classList.add("show"); document.body.classList.add("lock");
    if (OPEN.indexOf(o) < 0) OPEN.push(o);
    var b = o.querySelector(".body"); if (b) b.scrollTop = 0;
  }
  function closeM(o) {
    o.classList.remove("show");
    var i = OPEN.indexOf(o); if (i >= 0) OPEN.splice(i, 1);
    if (!document.querySelector(".overlay.show")) document.body.classList.remove("lock");
  }

  /* =====================================================================
     1. PRAYER TIMES (Barishal) - calculated on the phone, works offline
        Method: University of Islamic Sciences, Karachi (Fajr 18, Isha 18)
     ===================================================================== */
  var LAT = 22.701, LNG = 90.3535, TZ = 6;
  var R = Math.PI / 180;
  var sin = function (d) { return Math.sin(d * R); }, cos = function (d) { return Math.cos(d * R); }, tan = function (d) { return Math.tan(d * R); };
  var asin = function (x) { return Math.asin(x) / R; }, acos = function (x) { return Math.acos(x) / R; };
  var atan2 = function (y, x) { return Math.atan2(y, x) / R; }, acot = function (x) { return Math.atan(1 / x) / R; };
  var fixN = function (a, b) { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };
  function julian(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }
  function sunPos(jd) {
    var D = jd - 2451545.0, g = fixN(357.529 + 0.98560028 * D, 360), q = fixN(280.459 + 0.98564736 * D, 360),
      L = fixN(q + 1.915 * sin(g) + 0.020 * sin(2 * g), 360), e = 23.439 - 0.00000036 * D,
      RA = fixN(atan2(cos(e) * sin(L), cos(L)) / 15, 24);
    return { decl: asin(sin(e) * sin(L)), eqt: q / 15 - RA };
  }
  function calc(y, m, d, hanafi) {
    var jd = julian(y, m, d) - LNG / (15 * 24);
    var midDay = function (t) { return fixN(12 - sunPos(jd + t).eqt, 24); };
    var angleTime = function (angle, t, ccw) {
      var decl = sunPos(jd + t).decl, noon = midDay(t),
        x = 1 / 15 * acos((-sin(angle) - sin(decl) * sin(LAT)) / (cos(decl) * cos(LAT)));
      return noon + (ccw ? -x : x);
    };
    var asrTime = function (f, t) {
      var decl = sunPos(jd + t).decl;
      return angleTime(-acot(f + tan(Math.abs(LAT - decl))), t, false);
    };
    var t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, sunset: 18, isha: 18 }, o;
    for (var i = 0; i < 2; i++) {
      var p = {}; for (var k in t) p[k] = t[k] / 24;
      o = {
        fajr: angleTime(18, p.fajr, true),
        sunrise: angleTime(0.833, p.sunrise, true),
        dhuhr: midDay(p.dhuhr),
        asr: asrTime(hanafi ? 2 : 1, p.asr),
        sunset: angleTime(0.833, p.sunset, false),
        isha: angleTime(18, p.isha, false)
      };
      t = { fajr: o.fajr, sunrise: o.sunrise, dhuhr: o.dhuhr, asr: o.asr, sunset: o.sunset, isha: o.isha };
    }
    var adj = TZ - LNG / 15, out = {};
    ["fajr", "sunrise", "dhuhr", "asr", "sunset", "isha"].forEach(function (k) {
      var h = o[k] + adj + (k === "dhuhr" ? 1 / 60 : 0); h = Math.floor(h * 60 + 0.5) / 60;
      out[k] = Date.UTC(y, m - 1, d) + h * 3600000 - TZ * 3600000;
    });
    out.maghrib = out.sunset + 60000;
    return out;
  }
  var dhaka = function (ms) { return new Date(ms + TZ * 3600000); };
  var p2 = function (n) { return (n < 10 ? "0" : "") + n; };
  function fmt(ms) {
    var d = dhaka(ms), h = d.getUTCHours(), m = d.getUTCMinutes();
    return bn((h % 12 || 12) + ":" + p2(m)) + " " + (h >= 12 ? "PM" : "AM");
  }
  var WD = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"],
    MO = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
  function dayTimes(offset, hanafi) {
    var d = dhaka(Date.now() + offset * 864e5);
    return calc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), hanafi);
  }
  function waqt(hanafi) {
    var now = Date.now(), T = dayTimes(0, hanafi), Y = dayTimes(-1, hanafi), N = dayTimes(1, hanafi);
    var cur = "", end = 0, late = false;
    if (now >= T.fajr && now < T.sunrise) { cur = "fajr"; end = T.sunrise; }
    else if (now >= T.dhuhr && now < T.asr) { cur = "dhuhr"; end = T.asr; }
    else if (now >= T.asr && now < T.maghrib) { cur = "asr"; end = T.maghrib; }
    else if (now >= T.maghrib && now < T.isha) { cur = "maghrib"; end = T.isha; }
    else if (now >= T.isha) { var mid = (T.sunset + N.fajr) / 2; if (now < mid) { cur = "isha"; end = mid; } else late = true; }
    else if (now < T.fajr) { late = true; }                         /* after the Islamic midnight, before Fajr */
    var order = ["fajr", "dhuhr", "asr", "maghrib", "isha"], nx = null;
    for (var i = 0; i < order.length; i++) if (T[order[i]] > now) { nx = { k: order[i], t: T[order[i]] }; break; }
    if (!nx) nx = { k: "fajr", t: N.fajr };
    return { T: T, N: N, Y: Y, cur: cur, end: end, late: late, next: nx, now: now };
  }
  var NAME = { fajr: "ফজর", sunrise: "সূর্যোদয়", dhuhr: "যোহর", asr: "আসর", maghrib: "মাগরিব", isha: "এশা" };
  var nzName = function (k) { return k === "dhuhr" && dhaka(Date.now()).getUTCDay() === 5 ? "জুমুআ / যোহর" : NAME[k]; };
  var left = function (ms) {
    var m = Math.max(0, Math.round(ms / 60000)), h = Math.floor(m / 60), r = m % 60;
    return h ? bn(h) + " ঘণ্টা" + (r ? " " + bn(r) + " মিনিট" : "") : bn(r) + " মিনিট";
  };
  var hanafi = function () { return ls.get("cr_asr", "h") !== "s"; };
  var nzModal, NZK = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
  var myGet = function () { var v = ls.get("cr_nzmy", null); return v && typeof v === "object" ? v : {}; };
  var nzTab = function () { return ls.get("cr_nztab", "w") === "m" ? "m" : "w"; };
  function myMs(off, k) {
    var m = /^(\d{2}):(\d{2})$/.exec(myGet()[k] || ""); if (!m) return 0;
    var d = dhaka(Date.now() + off * 864e5);
    return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) + (+m[1]) * 36e5 + (+m[2]) * 6e4 - TZ * 36e5;
  }
  function myNext() {
    var now = Date.now();
    for (var off = 0; off < 2; off++) for (var i = 0; i < NZK.length; i++) { var ms = myMs(off, NZK[i]); if (ms && ms > now) return { k: NZK[i], t: ms }; }
    return null;
  }
  var shortName = function (k) { return nzName(k).replace(" / যোহর", ""); };
  function nzTile() {
    var el = $("nzc"); if (!el) return;
    var my = myNext();
    if (my) { el.textContent = "আমার: " + shortName(my.k) + " " + fmt(my.t); return; }
    var w = waqt(hanafi());
    el.textContent = shortName(w.next.k) + " " + fmt(w.next.t);
  }
  function myHeroHtml() {
    var my = myNext();
    if (!my) return '<div class="nzh my"><div class="nzl">আপনার সেট করা সময়</div><div class="nzn">এখনো সেট করা হয়নি</div><div class="nzr">নিচে প্রতিটি নামাজের জন্য আপনি যে সময়ে যাবেন সেটা দিন</div></div>';
    return '<div class="nzh my"><div class="nzl">আপনার পরবর্তী নামাজ</div><div class="nzn">' + esc(nzName(my.k)) + '</div><div class="nzt">' + fmt(my.t) + '</div><div class="nzr">আর ' + left(my.t - Date.now()) + '</div></div>';
  }
  function nzRender() {
    if (!nzModal) return;
    var w = waqt(hanafi()), T = w.T, d = dhaka(w.now), tab = nzTab();
    $("nzs").textContent = "বরিশাল";
    var h = '<div class="gptabs" role="tablist"><button type="button" data-ntab="w" class="' + (tab === "w" ? "on" : "") + '">নামাজের ওয়াক্ত</button><button type="button" data-ntab="m" class="' + (tab === "m" ? "on" : "") + '">আমার সেট করা সময়</button></div>';
    if (tab === "m") {
      var my = myGet(), ends = { fajr: T.sunrise, dhuhr: T.asr, asr: T.maghrib, maghrib: T.isha, isha: (T.sunset + w.N.fajr) / 2 };
      h += '<div id="nzmyh">' + myHeroHtml() + '</div><p class="nzmeta" style="margin:0 2px 10px">মসজিদে বা বাসায় যে সময়ে নামাজ পড়তে যাবেন সেই সময়টা দিন। এখানে দেওয়া সময় এই ফোনেই সেভ থাকবে।</p><div class="nzlist">' +
        NZK.map(function (k) {
          return '<div class="nzrow" data-k="' + k + '"><span class="nzi">' + ico("moon") + '</span><span class="nzw"><b>' + esc(nzName(k)) + '</b><small>ওয়াক্ত ' + fmt(T[k]) + ' – ' + fmt(ends[k]) + '</small><small class="nzwn" hidden></small></span>' +
            '<input class="nzin" type="time" data-my="' + k + '" value="' + esc(my[k] || "") + '" aria-label="' + esc(nzName(k)) + ' এর সময়">' + '<button type="button" class="nzclr" data-myclr="' + k + '" aria-label="মুছুন"' + (my[k] ? "" : " hidden") + '>' + ico("x") + '</button></div>';
        }).join("") + '</div>' + '<p class="nzmeta">সময় ওয়াক্তের বাইরে দিলে নিচে সতর্কতা দেখাবে।</p>';
      $("nzmb").innerHTML = h; nzWarn(); return;
    }
    var rows = [["fajr", T.fajr, T.sunrise], ["sunrise", T.sunrise, 0], ["dhuhr", T.dhuhr, T.asr], ["asr", T.asr, T.maghrib], ["maghrib", T.maghrib, T.isha], ["isha", T.isha, (T.sunset + w.N.fajr) / 2, 1]];
    h += '<div class="nzh"><div class="nzd">' + WD[d.getUTCDay()] + ", " + bn(d.getUTCDate()) + " " + MO[d.getUTCMonth()] + " " + bn(d.getUTCFullYear()) + '</div>' +
      '<div class="nzl">পরবর্তী ওয়াক্ত</div><div class="nzn">' + esc(nzName(w.next.k)) + '</div><div class="nzt">' + fmt(w.next.t) + '</div>' +
      '<div class="nzr">আর ' + left(w.next.t - w.now) + '</div>' +
      (w.cur ? '<div class="nzc">এখন চলছে: <b>' + esc(nzName(w.cur)) + '</b> · শেষ ' + fmt(w.end) + (w.cur === "isha" ? " (রাতের অর্ধেক)" : "") + '</div>' : w.late ? '<div class="nzc late">রাতের অর্ধেক পার হয়েছে। এশা ফজরের আগ পর্যন্ত পড়া যায়, তবে এত দেরি করা মাকরূহ।</div>' : '') + '</div>';
    h += '<div class="nzlist">' + rows.map(function (r) {
      var k = r[0], isC = k === w.cur, past = !isC && r[1] < w.now && k !== "sunrise" ? " past" : "";
      return '<div class="nzrow' + (isC ? " cur" : "") + past + '"><span class="nzi">' + ico(k === "sunrise" ? "sun" : "moon") + '</span><span class="nzw"><b>' + esc(nzName(k)) +
        '</b>' + (r[2] ? '<small>শেষ ' + fmt(r[2]) + (r[3] ? " (রাতের অর্ধেক)" : "") + '</small>' : '<small>নামাজ পড়া নিষিদ্ধ সময় শুরু</small>') + '</span><span class="nzv">' + fmt(r[1]) + '</span>' + (isC ? '<em>চলছে</em>' : '') + '</div>';
    }).join("") + '</div>';
    h += '<div class="nzopt"><span>আসর:</span><button type="button" data-a="h" class="' + (hanafi() ? "on" : "") + '">হানাফি</button><button type="button" data-a="s" class="' + (hanafi() ? "" : "on") + '">শাফেয়ী</button></div>' +
      '<p class="nzmeta">বরিশালের জন্য ইসলামিক ফাউন্ডেশন বাংলাদেশের পদ্ধতিতে (ফজর ও এশা ১৮°, আসর হানাফি) হিসাব করা, ইন্টারনেট লাগে না। মসজিদের জামাতের সময় আলাদা হলে "আমার সেট করা সময়" ট্যাবে নিজের সময় দিন।</p>';
    $("nzmb").innerHTML = h;
  }
  /* warn when a personal time falls outside its waqt */
  function nzWarn() {
    var w = waqt(hanafi()), T = w.T, ends = { fajr: T.sunrise, dhuhr: T.asr, asr: T.maghrib, maghrib: T.isha, isha: (T.sunset + w.N.fajr) / 2 };
    NZK.forEach(function (k) {
      var row = nzModal.querySelector('.nzrow[data-k="' + k + '"]'); if (!row) return;
      var wn = row.querySelector(".nzwn"), ms = myMs(0, k), msg = "";
      if (ms) { if (ms < T[k]) msg = "ওয়াক্ত শুরুর আগে (" + fmt(T[k]) + ")"; else if (ms > ends[k]) msg = "ওয়াক্ত শেষ হওয়ার পরে (" + fmt(ends[k]) + ")"; }
      wn.hidden = !msg; wn.textContent = msg;
    });
  }
  function initNz() {
    ls.set("cr_nzadj", 0);
    nzModal = makeModal("nzm", "নামাজের সময়", "nzs");
    nzModal.addEventListener("click", function (e) {
      var tb = e.target.closest("[data-ntab]");
      if (tb) { ls.set("cr_nztab", tb.dataset.ntab); nzRender(); return; }
      var cl = e.target.closest("[data-myclr]");
      if (cl) { var m = myGet(); delete m[cl.dataset.myclr]; ls.set("cr_nzmy", m); nzRender(); nzTile(); return; }
      var b = e.target.closest("[data-a]"); if (!b) return;
      ls.set("cr_asr", b.dataset.a); nzRender(); nzTile();
    });
    nzModal.addEventListener("change", function (e) {
      var k = e.target.dataset && e.target.dataset.my; if (!k) return;
      var m = myGet(); if (e.target.value) m[k] = e.target.value; else delete m[k];
      ls.set("cr_nzmy", m);
      var row = e.target.closest(".nzrow"), c = row && row.querySelector(".nzclr"); if (c) c.hidden = !m[k];
      var hh = $("nzmyh"); if (hh) hh.innerHTML = myHeroHtml(); nzWarn(); nzTile();
    });
    var o = $("nzo"); if (o) o.onclick = function () { nzRender(); openM(nzModal); };
    nzTile();
    setInterval(function () {
      if (document.visibilityState !== "visible") return;
      nzTile();
      if (!nzModal.classList.contains("show")) return;
      if (nzTab() === "m") { var hh = $("nzmyh"); if (hh) hh.innerHTML = myHeroHtml(); } else nzRender();
    }, 30000);
  }

  /* =====================================================================
     2. GPA / CGPA calculator (4.00 scale used for BTEB diploma)
     ===================================================================== */
  var GR = [["A+", 4.00, 80], ["A", 3.75, 75], ["A-", 3.50, 70], ["B+", 3.25, 65], ["B", 3.00, 60], ["B-", 2.75, 55], ["C+", 2.50, 50], ["C", 2.25, 45], ["D", 2.00, 40], ["F", 0, 0]];
  var gp = function (g) { for (var i = 0; i < GR.length; i++) if (GR[i][0] === g) return GR[i][1]; return null; };
  var m2g = function (m) { for (var i = 0; i < GR.length; i++) if (m >= GR[i][2]) return GR[i][0]; return "F"; };
  var num = function (v) {
    v = String(v == null ? "" : v).replace(/[০-৯]/g, function (c) { return BN.indexOf(c); }).replace(/[^\d.]/g, "");
    var n = parseFloat(v); return isFinite(n) ? n : NaN;
  };
  var G = ls.get("cr_gpa", null) || {};
  G.rows = Array.isArray(G.rows) && G.rows.length ? G.rows : [0, 1, 2, 3, 4, 5].map(function () { return { n: "", c: "", g: "", m: "", t: "100" }; });
  G.rows.forEach(function (r) {
    var s = String(r.m || ""), k = s.indexOf("/");
    if (k > 0) { r.t = s.slice(k + 1).trim(); r.m = s.slice(0, k).trim(); }
    if (r.t == null || r.t === "") r.t = "100";
  });
  G.sem = G.sem && typeof G.sem === "object" ? G.sem : {};
  G.tab = G.tab === "cg" ? "cg" : "gpa";
  var gSave = function () { ls.set("cr_gpa", G); };
  var gModal;
  var f2 = function (x) { return (Math.round(x * 100) / 100).toFixed(2); };
  function gpaCalc() {
    var pts = 0, cr = 0, used = 0, noC = 0, hasF = false;
    G.rows.forEach(function (r) {
      var g = r.g, c = num(r.c);
      if (!g) return;
      if (!(c > 0)) { noC++; return; }
      pts += gp(g) * c; cr += c; used++; if (g === "F") hasF = true;
    });
    return { gpa: cr ? pts / cr : null, cr: cr, used: used, noC: noC, hasF: hasF };
  }
  function remark(x) {
    return x >= 3.75 ? "দারুণ ফল! 🌟" : x >= 3.25 ? "খুব ভালো 👏" : x >= 3.0 ? "ভালো ফল 👍" : x >= 2.0 ? "পাস, আরও একটু চেষ্টা করলে আরও ভালো হবে 💪" : "আরও মনোযোগ দিলে উন্নতি হবে, হাল ছাড়বেন না 🙂";
  }
  function gpaResultHtml() {
    var c = gpaCalc();
    if (c.gpa == null) return '<div class="gpr"><small>আপনার GPA</small><b>—</b><span>বিষয়ের গ্রেড ও ক্রেডিট দিন</span></div>';
    return '<div class="gpr ok"><small>আপনার GPA</small><b>' + bn(f2(c.gpa)) + '</b><i class="gpl2" style="--gc:' + gStyle(gpaLetter(c.gpa).g)[1] + '">গ্রেড ' + gpaLetter(c.gpa).g + '</i><span>মোট ক্রেডিট ' + bn(c.cr % 1 ? c.cr.toFixed(1) : c.cr) + ' · ' + bn(c.used) + 'টি বিষয়</span></div>';
  }
  function gpaWarnHtml() {
    var c = gpaCalc(); if (c.gpa == null) return "";
    return '<div class="gpm">' + remark(c.gpa) + '</div>' +
      (c.noC ? '<div class="gpw">' + bn(c.noC) + 'টি বিষয়ে ক্রেডিট দেওয়া হয়নি, সেগুলো হিসাবে ধরা হয়নি।</div>' : '') +
      (c.hasF ? '<div class="gpw">F থাকলে বোর্ড সাধারণত ওই সেমিস্টার রেফার্ড দেখায়। সঠিক ফলাফলের জন্য বোর্ডের রেজাল্ট দেখুন।</div>' : '');
  }
  function updGpa() { var a = $("gpres"), w = $("gpwn"); if (a) a.innerHTML = gpaResultHtml(); if (w) w.innerHTML = gpaWarnHtml(); }
  var asc = function (v) { return String(v == null ? "" : v).replace(/[০-৯]/g, function (c) { return BN.indexOf(c); }).replace(/\s+/g, ""); };
  var isNum = function (v) { return /^\d+(?:\.\d+)?$/.test(v); };
  function applyMarks(row) {
    var r = G.rows[+row.dataset.i]; if (!r) return;
    var hint = row.querySelector(".gph"), sel = row.querySelector("select"), got = asc(r.m), tot = asc(r.t) || "100";
    hint.hidden = true; row.classList.remove("bad");
    var show = function (msg, bad) { hint.textContent = msg; hint.hidden = false; if (bad) row.classList.add("bad"); };
    if (!got) { r.g = ""; sel.value = ""; }
    else if (!isNum(got)) show("প্রাপ্ত নম্বরে শুধু সংখ্যা লিখুন", 1);
    else if (!isNum(tot) || !(parseFloat(tot) > 0)) show("মোট নম্বরে সঠিক সংখ্যা লিখুন (যেমন ১০০ বা ৫০)", 1);
    else {
      var a = parseFloat(got), b = parseFloat(tot);
      if (a > b) show("প্রাপ্ত নম্বর মোট নম্বর (" + bn(tot) + ") এর বেশি হতে পারে না", 1);
      else {
        var pc = a / b * 100; r.g = m2g(pc); sel.value = r.g;
        show(bn(got) + "/" + bn(tot) + " = " + bn(Math.round(pc * 10) / 10) + "% → " + r.g);
      }
    }
    updGpa(); gSave();
  }
  function gradeSel(v) {
    return '<select data-f="g" aria-label="গ্রেড"><option value="">গ্রেড</option>' + GR.map(function (g) {
      return '<option value="' + g[0] + '"' + (v === g[0] ? " selected" : "") + '>' + g[0] + " (" + bn(g[1].toFixed(2)) + ")</option>";
    }).join("") + "</select>";
  }
  function rowsHtml() {
    return G.rows.map(function (r, i) {
      return '<div class="gprow" data-i="' + i + '"><input class="gpn" data-f="n" type="text" maxlength="40" placeholder="বিষয় ' + bn(i + 1) + ' (ঐচ্ছিক)" value="' + esc(r.n) + '" aria-label="বিষয়ের নাম">' +
        '<button type="button" class="gpx" data-del="' + i + '" aria-label="বিষয়টি মুছুন">' + ico("x") + '</button>' +
        '<label class="gpl"><span>মোট নম্বর</span><input data-f="t" type="text" inputmode="decimal" placeholder="১০০" value="' + esc(r.t) + '"></label>' +
        '<label class="gpl"><span>প্রাপ্ত নম্বর</span><input data-f="m" type="text" inputmode="decimal" placeholder="যা পেয়েছেন" value="' + esc(r.m) + '"></label>' +
        '<label class="gpl"><span>ক্রেডিট</span><input data-f="c" type="text" inputmode="decimal" placeholder="৩" value="' + esc(r.c) + '"></label>' +
        '<label class="gpl gpg"><span>গ্রেড (নিজে বসবে, চাইলে বদলান)</span>' + gradeSel(r.g) + '</label><div class="gph" hidden></div></div>';
    }).join("");
  }
  function semOpts(sel) {
    var s = ""; for (var i = 1; i <= 8; i++) s += '<option value="' + i + '"' + (String(sel) === String(i) ? " selected" : "") + ">" + semLbl(i) + "</option>";
    return s;
  }
  var semLbl = function (i) { return bn(i) + ["", "ম", "য়", "য়", "র্থ", "ম", "ষ্ঠ", "ম", "ম"][i] + " সেমিস্টার"; };
  function cgCalc() {
    var pts = 0, cr = 0, sum = 0, n = 0, noC = 0, any = false;
    for (var i = 1; i <= 8; i++) { var s = G.sem[i]; if (s && num(s.c) > 0) any = true; }
    for (var j = 1; j <= 8; j++) {
      var s2 = G.sem[j], g = s2 ? num(s2.g) : NaN, c = s2 ? num(s2.c) : NaN;
      if (!(g >= 0 && g <= 4)) continue;
      if (any) { if (c > 0) { pts += g * c; cr += c; n++; } else noC++; }
      else { sum += g; n++; }
    }
    if (!n) return { v: null };
    return { v: any ? pts / cr : sum / n, n: n, cr: cr, noC: noC, w: any };
  }
  function cgResultHtml() {
    var c = cgCalc();
    if (c.v == null) return '<div class="gpr"><small>আপনার CGPA</small><b>—</b><span>সেমিস্টারের GPA দিন</span></div>';
    return '<div class="gpr ok"><small>আপনার CGPA</small><b>' + bn(f2(c.v)) + '</b><i class="gpl2" style="--gc:' + gStyle(gpaLetter(c.v).g)[1] + '">গ্রেড ' + gpaLetter(c.v).g + '</i><span>' + bn(c.n) + 'টি সেমিস্টার' + (c.w ? " · মোট ক্রেডিট " + bn(c.cr % 1 ? c.cr.toFixed(1) : c.cr) : " (সাধারণ গড়)") + '</span><em>' + remark(c.v) + '</em>' +
      (c.noC ? '<div class="gpw">' + bn(c.noC) + 'টি সেমিস্টারে ক্রেডিট নেই, সেগুলো হিসাবে ধরা হয়নি।</div>' : '') + '</div>';
  }
  function cgRowsHtml() {
    var h = "";
    for (var i = 1; i <= 8; i++) {
      var s = G.sem[i] || {};
      h += '<div class="cgrow" data-s="' + i + '"><b>' + semLbl(i) + '</b><input data-f="g" type="text" inputmode="decimal" placeholder="GPA" value="' + esc(s.g || "") + '" aria-label="GPA"><input data-f="c" type="text" inputmode="decimal" placeholder="ক্রেডিট" value="' + esc(s.c || "") + '" aria-label="ক্রেডিট"></div>';
    }
    return h;
  }
  function gRender() {
    var b = $("gpmb"); if (!b) return;
    var gt = G.tab === "gpa";
    var h = '<div class="gptabs" role="tablist"><button type="button" data-tab="gpa" class="' + (gt ? "on" : "") + '">সেমিস্টার GPA</button><button type="button" data-tab="cg" class="' + (gt ? "" : "on") + '">CGPA</button></div>';
    if (gt) {
      h += '<div id="gpres">' + gpaResultHtml() + '</div><div id="gpwn">' + gpaWarnHtml() + '</div><p class="nzmeta gpnote">প্রতিটি বিষয়ে <b>মোট নম্বর</b> আর আপনার <b>প্রাপ্ত নম্বর</b> দিন, গ্রেড নিজে বসে যাবে। নম্বর না জানলে সরাসরি গ্রেড বেছে নিন।</p><div class="gprows" id="gprows">' + rowsHtml() + '</div>' +
        '<div class="gpbar"><button type="button" class="gpb" data-act="add">' + ico("plus") + 'বিষয় যোগ করুন</button><button type="button" class="gpb d" data-act="clr">সব মুছুন</button></div>' +
        '' + shareBlock() + '<div class="gpsv"><span>এই GPA সেভ করুন:</span><select id="gpsem">' + semOpts(G.pick || 1) + '</select><button type="button" class="gpb p" data-act="save">CGPA তে যোগ</button></div>' +
        '<details class="gptb"><summary>গ্রেড তালিকা দেখুন</summary><table><tr><th>নম্বর</th><th>গ্রেড</th><th>পয়েন্ট</th></tr>' + GR.map(function (g, i) {
          var hi = i ? GR[i - 1][2] - 1 : 100;
          return "<tr><td>" + (g[0] === "F" ? "০–৩৯" : bn(g[2]) + "–" + bn(hi)) + "</td><td>" + g[0] + "</td><td>" + bn(g[1].toFixed(2)) + "</td></tr>";
        }).join("") + '</table><small>BTEB ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং ৪.০০ স্কেল অনুযায়ী। ক্রেডিট আপনার সিলেবাস/মার্কশিটে দেখুন।</small></details>';
    } else {
      h += '<div id="gpres">' + cgResultHtml() + '</div><div class="cgrows" id="cgrows">' + cgRowsHtml() + '</div>' +
        '<div class="gpbar"><button type="button" class="gpb d" data-act="cclr">সব মুছুন</button></div>' + shareBlock() +
        '<p class="nzmeta">ক্রেডিট দিলে ক্রেডিট অনুযায়ী গড় (weighted) হিসাব হয়, না দিলে সাধারণ গড়। বোর্ডের চূড়ান্ত রেজাল্টই অফিসিয়াল।</p>';
    }
    b.innerHTML = h;
  }
  /* ---------- result card as a PNG (download / share) ---------- */
  function rrect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  /* letter grade of an overall GPA / CGPA, and colours for each grade */
  function gpaLetter(v) {
    var r = Math.round(v * 100) / 100;
    var L = [[4, "A+", "4.00"], [3.75, "A", "3.75 – 3.99"], [3.5, "A-", "3.50 – 3.74"], [3.25, "B+", "3.25 – 3.49"], [3, "B", "3.00 – 3.24"], [2.75, "B-", "2.75 – 2.99"], [2.5, "C+", "2.50 – 2.74"], [2.25, "C", "2.25 – 2.49"], [2, "D", "2.00 – 2.24"]];
    for (var i = 0; i < L.length; i++) if (r >= L[i][0]) return { g: L[i][1], range: L[i][2] };
    return { g: "F", range: "Below 2.00" };
  }
  /* [light, main, dark, text on badge] */
  function gStyle(g) {
    return g === "A+" ? ["#fcd34d", "#f59e0b", "#d97706", "#4a2c00"] : g === "A" ? ["#6ee7b7", "#10b981", "#059669", "#033b28"] : g === "A-" ? ["#67e8f9", "#06b6d4", "#0891b2", "#053541"] :
      g === "B+" || g === "B" ? ["#93c5fd", "#3b82f6", "#2563eb", "#0b2a63"] : g === "B-" || g === "C+" ? ["#c4b5fd", "#8b5cf6", "#7c3aed", "#2e1569"] : g === "F" ? ["#fca5a5", "#ef4444", "#dc2626", "#5b0f0f"] : ["#fdba74", "#f97316", "#ea580c", "#4a2107"];
  }
  var ORD = ["", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];
  var EN = { MO: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] };
  var enNum = function (x) { return x % 1 ? x.toFixed(1) : String(x); };
  function enRemark(v) { var r = Math.round(v * 100) / 100; return r >= 3.75 ? "Excellent result!" : r >= 3.25 ? "Very good" : r >= 3 ? "Good result" : r >= 2 ? "Pass" : "Needs improvement"; }
  function cardData(kind) {
    if (kind === "cg") {
      var cg = cgCalc(); if (cg.v == null) return null;
      var rows = [];
      for (var i = 1; i <= 8; i++) { var s = G.sem[i], g = s ? num(s.g) : NaN; if (g >= 0 && g <= 4) rows.push({ a: ORD[i] + " Semester", b: f2(g), g: gpaLetter(g).g, c: num(s.c) > 0 ? enNum(num(s.c)) : "—", f: g / 4 }); }
      return { title: "CGPA Result", lab: "CGPA", val: cg.v, credit: cg.w ? enNum(cg.cr) : "—", cntL: "Semesters", cnt: String(cg.n), head: ["Semester", "GPA", "Grade Point", "Grade", "Credit"], rows: rows };
    }
    var c = gpaCalc(); if (c.gpa == null) return null;
    var rs = [];
    G.rows.forEach(function (r, i) {
      if (!r.g || !(num(r.c) > 0)) return;
      var got = asc(r.m), tot = asc(r.t) || "100";
      rs.push({ a: r.n && r.n.trim() ? r.n.trim() : "Subject " + (i + 1), b: got ? got + "/" + tot : "—", g: r.g, c: enNum(num(r.c)), f: gp(r.g) / 4 });
    });
    return { title: "Semester GPA Result", lab: "GPA", val: c.gpa, credit: enNum(c.cr), cntL: "Subjects", cnt: String(c.used), head: ["Subject", "Marks", "Grade Point", "Grade", "Credit"], rows: rs };
  }
  async function cardBlob(kind, who) {
    var d = cardData(kind); if (!d) return null;
    try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
    var fam = getComputedStyle(document.body).fontFamily || "sans-serif";
    var W = 1080, P = 56, rowH = 78, n = Math.max(1, d.rows.length), HY = 236, HH = 540, TY = HY + HH + 40, TH = 176 + n * rowH + 34, H = TY + TH + 190;
    var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var c = cv.getContext("2d");
    var T = function (s, x, y, size, wt, col, al) { c.font = wt + " " + size + "px " + fam; c.fillStyle = col; c.textAlign = al || "left"; c.textBaseline = "alphabetic"; c.fillText(s, x, y); };
    var fit = function (s, max, size, wt) { c.font = wt + " " + size + "px " + fam; if (c.measureText(s).width <= max) return s; while (s.length > 1 && c.measureText(s + "…").width > max) s = s.slice(0, -1); return s + "…"; };
    var INK = "#0f172a", MUTE = "#64748b", ACC = "#4f46e5";
    var lt = gpaLetter(d.val), gs = gStyle(lt.g);
    /* ---- soft lavender background, like the site ---- */
    var bg = c.createLinearGradient(0, 0, W * 0.5, H); bg.addColorStop(0, "#f1f0ff"); bg.addColorStop(0.55, "#f8f7ff"); bg.addColorStop(1, "#eef2ff");
    c.fillStyle = bg; c.fillRect(0, 0, W, H);
    [[W * 0.92, 80, 420, "99,102,241", 0.16], [0, HY + 300, 380, "6,182,212", 0.1], [W * 0.8, H - 120, 480, "139,92,246", 0.13]].forEach(function (g) {
      var rg = c.createRadialGradient(g[0], g[1], 0, g[0], g[1], g[2]); rg.addColorStop(0, "rgba(" + g[3] + "," + g[4] + ")"); rg.addColorStop(1, "rgba(" + g[3] + ",0)"); c.fillStyle = rg; c.fillRect(0, 0, W, H);
    });
    /* ---- header ---- */
    var lg = c.createLinearGradient(P, 60, P + 88, 148); lg.addColorStop(0, "#6366f1"); lg.addColorStop(1, "#4f46e5");
    c.save(); c.shadowColor = "rgba(79,70,229,.45)"; c.shadowBlur = 24; c.shadowOffsetY = 10; rrect(c, P, 62, 88, 88, 26); c.fillStyle = lg; c.fill(); c.restore();
    c.font = "400 50px " + fam; c.textAlign = "center"; c.fillStyle = "#fff"; c.fillText("🎓", P + 44, 124);
    T(d.title, P + 112, 100, 30, 700, ACC);
    T(fit(who || "My Result", 620, 58, 800), P + 112, 152, 58, 800, INK);
    var nw = dhaka(Date.now()), dt = nw.getUTCDate() + " " + EN.MO[nw.getUTCMonth()] + " " + nw.getUTCFullYear();
    c.font = "700 27px " + fam; var dw = c.measureText(dt).width + 44; rrect(c, W - P - dw, 78, dw, 56, 28); c.fillStyle = "#fff"; c.fill(); c.strokeStyle = "#e0e7ff"; c.lineWidth = 2; c.stroke();
    T(dt, W - P - dw / 2, 114, 27, 700, ACC, "center");
    /* ---- hero card (white) ---- */
    c.save(); c.shadowColor = "rgba(79,70,229,.22)"; c.shadowBlur = 56; c.shadowOffsetY = 24; rrect(c, P, HY, W - 2 * P, HH, 56); c.fillStyle = "#fff"; c.fill(); c.restore();
    var hg = c.createLinearGradient(0, HY, 0, HY + HH); hg.addColorStop(0, "#faf9ff"); hg.addColorStop(1, "#ffffff");
    rrect(c, P, HY, W - 2 * P, HH, 56); c.fillStyle = hg; c.fill(); c.strokeStyle = "#e0e7ff"; c.lineWidth = 2; c.stroke();
    /* ring chart */
    var rx = P + 40 + 216, ry = HY + HH / 2, rad = 184, sw = 36, a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * Math.max(0.02, Math.min(1, d.val / 4));
    c.lineCap = "round"; c.lineWidth = sw; c.strokeStyle = "#eef2ff"; c.beginPath(); c.arc(rx, ry, rad, 0, Math.PI * 2); c.stroke();
    var rg2 = c.createLinearGradient(rx - rad, ry - rad, rx + rad, ry + rad); rg2.addColorStop(0, gs[1]); rg2.addColorStop(1, gs[2]);
    c.save(); c.shadowColor = gs[1] + "88"; c.shadowBlur = 22; c.strokeStyle = rg2; c.beginPath(); c.arc(rx, ry, rad, a0, a1); c.stroke(); c.restore();
    T("Your " + d.lab, rx, ry - 96, 32, 700, MUTE, "center");
    T(f2(d.val), rx, ry + 40, 130, 800, INK, "center");
    T("out of 4.00", rx, ry + 96, 28, 600, MUTE, "center");
    /* letter-grade badge */
    var bx = 590, by = HY + 100;
    T("Letter Grade", bx, by, 30, 700, MUTE);
    var bgd = c.createLinearGradient(bx, by + 20, bx + 190, by + 150); bgd.addColorStop(0, gs[0]); bgd.addColorStop(1, gs[1]);
    c.save(); c.shadowColor = gs[1] + "99"; c.shadowBlur = 30; c.shadowOffsetY = 12; rrect(c, bx, by + 22, 196, 132, 36); c.fillStyle = bgd; c.fill(); c.restore();
    T(lt.g, bx + 98, by + 120, lt.g.length > 1 ? 92 : 100, 800, gs[3], "center");
    T("GPA range", bx + 224, by + 68, 26, 600, MUTE);
    T(lt.range, bx + 224, by + 114, 34, 800, INK);
    T(enRemark(d.val), bx + 224, by + 154, 28, 700, gs[2]);
    /* stat chips */
    [["Total Credits", d.credit], [d.cntL, d.cnt]].forEach(function (s, k) {
      var sx = bx + k * 208, sy = HY + 320, sw2 = 194;
      rrect(c, sx, sy, sw2, 128, 28); c.fillStyle = "#f5f3ff"; c.fill(); c.strokeStyle = "#e0e7ff"; c.lineWidth = 2; c.stroke();
      T(s[0], sx + sw2 / 2, sy + 44, 25, 600, MUTE, "center");
      T(s[1], sx + sw2 / 2, sy + 98, 46, 800, ACC, "center");
    });
    /* ---- details table ---- */
    c.save(); c.shadowColor = "rgba(79,70,229,.16)"; c.shadowBlur = 46; c.shadowOffsetY = 20; rrect(c, P, TY, W - 2 * P, TH, 48); c.fillStyle = "#fff"; c.fill(); c.restore();
    rrect(c, P, TY, W - 2 * P, TH, 48); c.strokeStyle = "#e0e7ff"; c.lineWidth = 2; c.stroke();
    var tx = P + 28, tw = W - 2 * P - 56, ty = TY + 36;
    var ag = c.createLinearGradient(0, ty, 0, ty + 52); ag.addColorStop(0, "#6366f1"); ag.addColorStop(1, "#06b6d4"); rrect(c, tx + 4, ty + 6, 10, 40, 5); c.fillStyle = ag; c.fill();
    T("Detailed Result", tx + 32, ty + 42, 36, 800, INK);
    var hy = ty + 74; rrect(c, tx, hy, tw, 58, 18); c.fillStyle = "#eef2ff"; c.fill();
    var cxn = tx + 26, cxm = tx + 392, bxs = tx + 468, bxw = 190, cxg = tx + 742, cxc = tx + tw - 56;
    T(d.head[0], cxn, hy + 39, 25, 700, ACC); T(d.head[1], cxm, hy + 39, 25, 700, ACC, "center"); T(d.head[2], bxs + bxw / 2, hy + 39, 25, 700, ACC, "center"); T(d.head[3], cxg, hy + 39, 25, 700, ACC, "center"); T(d.head[4], cxc, hy + 39, 25, 700, ACC, "center");
    if (!d.rows.length) T("—", W / 2, hy + 110, 34, 600, "#94a3b8", "center");
    d.rows.forEach(function (r, k) {
      var y = hy + 58 + k * rowH, my = y + rowH / 2, st = gStyle(r.g);
      if (k % 2) { c.fillStyle = "#faf9ff"; c.fillRect(tx, y, tw, rowH); }
      T(fit(r.a, 276, 30, 700), cxn, my + 11, 30, 700, INK);
      T(r.b, cxm, my + 10, 28, 600, "#475569", "center");
      rrect(c, bxs, my - 8, bxw, 16, 8); c.fillStyle = "#e8eaf6"; c.fill();
      var fw = Math.max(16, bxw * Math.max(0, Math.min(1, r.f))), bgr = c.createLinearGradient(bxs, 0, bxs + bxw, 0); bgr.addColorStop(0, st[0]); bgr.addColorStop(1, st[2]);
      rrect(c, bxs, my - 8, fw, 16, 8); c.fillStyle = bgr; c.fill();
      var cg2 = c.createLinearGradient(cxg - 46, my - 26, cxg + 46, my + 26); cg2.addColorStop(0, st[0]); cg2.addColorStop(1, st[1]);
      rrect(c, cxg - 48, my - 27, 96, 54, 27); c.fillStyle = cg2; c.fill();
      T(r.g, cxg, my + 12, 32, 800, st[3], "center");
      T(r.c, cxc, my + 11, 30, 700, "#334155", "center");
    });
    /* ---- footer ---- */
    var inst = ""; try { var ie = document.getElementById("inst"); inst = ie ? ie.textContent.trim() : ""; } catch (e) {}
    var fy = TY + TH + 82, cx = W / 2;
    c.strokeStyle = "#dfe3f5"; c.lineWidth = 2; c.beginPath(); c.moveTo(P + 120, fy - 44); c.lineTo(W - P - 120, fy - 44); c.stroke();
    T(fit(inst || "BPI Class Routine", W - 2 * P, 36, 800), cx, fy + 8, 36, 800, INK, "center");
    T("GPA / CGPA Calculator" + (location.host ? " · " + location.host : ""), cx, fy + 56, 27, 600, MUTE, "center");
    return new Promise(function (res) { cv.toBlob(res, "image/png"); });
  }
  async function cardAct(kind, share) {
    var who = ($("gpnm") && $("gpnm").value || "").trim().slice(0, 40); ls.set("cr_gpnm", who);
    if (!cardData(kind)) return toast(kind === "cg" ? "আগে সেমিস্টারের GPA দিন" : "আগে বিষয়ের গ্রেড ও ক্রেডিট দিন");
    toast("ছবি তৈরি হচ্ছে…");
    var bl = await cardBlob(kind, who); if (!bl) return toast("ছবি তৈরি করা যায়নি");
    var d = cardData(kind), name = (kind === "cg" ? "CGPA-" : "GPA-") + f2(d.val) + ".png";
    if (share && navigator.canShare && navigator.share) {
      var f = new File([bl], name, { type: "image/png" });
      if (navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: "আমার " + d.title }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
    }
    var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    toast(share ? "শেয়ার সাপোর্ট নেই, ছবি নামানো হয়েছে" : "PNG নামানো হয়েছে");
  }
  var shareBlock = function () {
    return '<div class="gpsh"><input id="gpnm" type="text" maxlength="40" placeholder="ছবিতে আপনার নাম (ঐচ্ছিক)" value="' + esc(ls.get("cr_gpnm", "")) + '" aria-label="আপনার নাম"><div class="gpbar">' +
      '<button type="button" class="gpb p" data-act="png">' + ico("dl") + 'PNG নামান</button><button type="button" class="gpb" data-act="share">' + ico("share") + 'শেয়ার করুন</button></div></div>';
  };
  function initGpa() {
    gModal = makeModal("gpm", "GPA / CGPA ক্যালকুলেটর", "gps");
    $("gps").textContent = "৪.০০ স্কেল";
    var b = $("gpmb");
    b.addEventListener("click", function (e) {
      var t = e.target.closest("[data-tab],[data-act],[data-del]"); if (!t) return;
      if (t.dataset.tab) { G.tab = t.dataset.tab; gSave(); gRender(); return; }
      if (t.dataset.del != null) { if (G.rows.length > 1) G.rows.splice(+t.dataset.del, 1); else G.rows[0] = { n: "", c: "", g: "", m: "", t: "100" }; gSave(); gRender(); return; }
      var a = t.dataset.act;
      if (a === "png" || a === "share") { cardAct(G.tab, a === "share"); return; }
      if (a === "add") { if (G.rows.length >= 15) return toast("সর্বোচ্চ ১৫টি বিষয়"); G.rows.push({ n: "", c: "", g: "", m: "", t: "100" }); gSave(); gRender(); var l = $("gprows"); l && l.lastElementChild && l.lastElementChild.scrollIntoView({ block: "nearest" }); }
      else if (a === "clr") { G.rows = [0, 1, 2, 3, 4, 5].map(function () { return { n: "", c: "", g: "", m: "", t: "100" }; }); gSave(); gRender(); }
      else if (a === "cclr") { G.sem = {}; gSave(); gRender(); }
      else if (a === "save") {
        var c = gpaCalc(); if (c.gpa == null) return toast("আগে বিষয়ের গ্রেড ও ক্রেডিট দিন");
        var s = +$("gpsem").value; G.pick = s;
        G.sem[s] = { g: f2(c.gpa), c: String(c.cr) }; gSave(); toast(semLbl(s) + " এর GPA সেভ হয়েছে (CGPA ট্যাবে দেখুন)");
      }
    });
    b.addEventListener("input", function (e) {
      var inp = e.target, f = inp.dataset.f; if (!f) return;
      var res = $("gpres"), row = inp.closest(".gprow"), sr = inp.closest(".cgrow");
      if (row) {
        var r = G.rows[+row.dataset.i]; if (!r) return;
        if (f === "m" || f === "t") {
          r[f] = inp.value; clearTimeout(row._tm); row._tm = setTimeout(function () { applyMarks(row); }, 500); gSave(); return;
        } else if (f === "g") { r.g = inp.value; r.m = ""; row.querySelector('[data-f="m"]').value = ""; row.querySelector(".gph").hidden = true; }
        else r[f] = inp.value;
        updGpa();
      } else if (sr) {
        var i = +sr.dataset.s; G.sem[i] = G.sem[i] || {}; G.sem[i][f] = inp.value;
        res.innerHTML = cgResultHtml();
      }
      gSave();
    });
    b.addEventListener("focusout", function (e) {
      var inp = e.target; if (!inp.dataset || (inp.dataset.f !== "m" && inp.dataset.f !== "t")) return;
      var row = inp.closest(".gprow"); if (row) { clearTimeout(row._tm); applyMarks(row); }
    });
    b.addEventListener("change", function (e) {
      var inp = e.target, row = inp.closest(".gprow");
      if (inp.tagName === "SELECT" && row && inp.dataset.f === "g") {
        var r = G.rows[+row.dataset.i]; r.g = inp.value; r.m = ""; row.querySelector('[data-f="m"]').value = ""; row.querySelector(".gph").hidden = true; updGpa(); gSave();
      }
    });
    var o = $("gpo"); if (o) o.onclick = function () { gRender(); openM(gModal); };
  }

  /* =====================================================================
     3. MEMORIES (class photo gallery; admin uploads, students view)
     ===================================================================== */
  var PAGE = 12, mShown = PAGE, mList = [], mModal, lb, lbI = 0;
  var fileUrl = function (id, dl) { return (typeof CR_API === "string" ? CR_API : "") + "/api/file/" + encodeURIComponent(id) + (dl ? "?dl=1" : ""); };
  function memories() {
    var L = ((window.__C && window.__C.MEM) || []).map(function (x, i) { return { t: x.t, d: x.d, x: x.x, f: x.f, n: x.n, al: x.al, by: x.by, o: i }; });
    L.sort(function (a, b) { if (a.d && b.d) return a.d < b.d ? 1 : a.d > b.d ? -1 : a.o - b.o; if (a.d) return -1; if (b.d) return 1; return a.o - b.o; });
    return L;
  }
  function dLabel(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ""); if (!m) return "";
    return String(+m[3]) + " " + EMO[+m[2] - 1] + " " + String(m[1]);
  }
  function mTile() {
    var el = $("mmc"); if (!el) return;
    var n = ((window.__C && window.__C.MEM) || []).length;
    el.textContent = n ? n + (n > 1 ? " photos" : " photo") : "Add photos";
  }
  var EMO = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var SEND = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></svg>';
  var mView = "grid";
  var upBtn = '<button type="button" class="gpb p mmupb" data-up>' + ico("plus") + 'Upload photos</button>';
  function byTag(x) { return x.by ? '<span class="mmdt mmby">👤 ' + esc(x.by) + "</span>" : ""; }
  function mRender() {
    mView = "grid";
    mList = memories();
    var albums = {}, seen = {};
    mList.forEach(function (x) { if (x.al) (albums[x.al] = albums[x.al] || []).push(x); });
    $("mms").textContent = mList.length ? mList.length + " photos" : "";
    var b = $("mmmb");
    if (!mList.length) { b.innerHTML = upBtn + '<div class="mmem"><div class="mmei">' + ico("cam") + '</div><b>No memories yet</b><span>Photos of good class moments will appear here.</span></div>'; return; }
    var h = upBtn, last = "";
    var tiles = mList.filter(function (x) { if (!x.al || albums[x.al].length < 2) return true; if (seen[x.al]) return false; return (seen[x.al] = true); });
    tiles.slice(0, mShown).forEach(function (x) {
      var i = mList.indexOf(x), al = x.al && albums[x.al].length > 1 ? albums[x.al] : null;
      var g = x.d ? EMO[+x.d.slice(5, 7) - 1] + " " + String(x.d.slice(0, 4)) : "Others";
      if (g !== last) { if (last) h += "</div>"; h += '<div class="mmh">' + g + '</div><div class="mmg">'; last = g; }
      h += '<button type="button" class="mmt' + (al ? " mmfolder" : "") + '" ' + (al ? 'data-al="' + esc(x.al) : 'data-i="' + i) + '" aria-label="' + esc(x.t || "Photo") + '"><img src="' + esc(fileUrl(x.f)) + '" alt="' + esc(x.t || "") + '" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'bad\');this.remove()">' + (al ? '<span class="mmcount">📁 ' + al.length + "</span>" : "") +
        '<span class="mmfoot"><span class="mmcap">' + esc(x.t || dLabel(x.d) || "Memory") + '</span>' + (x.t && x.d ? '<span class="mmdt">' + esc(dLabel(x.d)) + '</span>' : "") + byTag(x) + "</span></button>";
    });
    h += "</div>";
    if (tiles.length > mShown) h += '<button type="button" class="gpb mmmore" data-more>See more (' + (tiles.length - mShown) + ' left)</button>';
    b.innerHTML = h;
  }
  function mFolder(id) {
    mView = "album";
    mList = memories().filter(function (x) { return x.al === id; });
    var name = (mList[0] && mList[0].t) || "Album";
    $("mms").textContent = mList.length + " photos";
    $("mmmb").innerHTML = '<button type="button" class="gpb mmback" data-back>← Back to gallery</button><div class="mmh">📁 ' + esc(name) + '</div><div class="mmg mmcol">' +
      mList.map(function (x, i) { return '<button type="button" class="mmt" data-i="' + i + '" aria-label="' + esc(x.t || "Photo") + '"><img src="' + esc(fileUrl(x.f)) + '" alt="" loading="lazy" decoding="async"><span class="mmfoot"><span class="mmcap">' + esc(x.t || dLabel(x.d) || "Memory") + "</span>" + byTag(x) + "</span></button>"; }).join("") + "</div>";
    $("mmmb").scrollTop = 0;
  }
  var GRPS = ["A1", "B1", "A2", "B2"];
  function compress(raw) {
    return (window as any).crHeic(raw).then(function (file) { return new Promise(function (res, rej) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onerror = function () { URL.revokeObjectURL(url); rej(new Error("Could not read this photo. Choose another.")); };
      im.onload = function () {
        URL.revokeObjectURL(url);
        var sc = Math.min(1, 1280 / Math.max(im.naturalWidth, im.naturalHeight)), cw = Math.round(im.naturalWidth * sc), ch = Math.round(im.naturalHeight * sc), q = 0.8, cv = document.createElement("canvas"), cx = cv.getContext("2d");
        function draw() { cv.width = cw; cv.height = ch; cx.fillStyle = "#fff"; cx.fillRect(0, 0, cw, ch); cx.drawImage(im, 0, 0, cw, ch); }
        function go() {
          cv.toBlob(function (bl) {
            if (!bl) return rej(new Error("Could not resize the photo"));
            if (bl.size > 520000) { if (q > 0.45) { q -= 0.1; return go(); } if (cw > 640) { cw = Math.round(cw * 0.8); ch = Math.round(ch * 0.8); q = 0.7; draw(); return go(); } return rej(new Error("This photo is too large. Choose another.")); }
            res(bl);
          }, "image/jpeg", q);
        }
        draw(); go();
      };
      im.src = url;
    }); });
  }
  var blobB64 = function (bl) { return new Promise(function (res, rej) { var fr = new FileReader(); fr.onload = function () { res(String(fr.result).split(",")[1] || ""); }; fr.onerror = rej; fr.readAsDataURL(bl); }); };
  var up = { list: [], busy: false, packing: false, total: 0, done: 0 };
  var MAXN = 150; /* photos in one batch */
  var digits = function (v) { return String(v || "").replace(/[০-৯]/g, function (c) { return BN.indexOf(c); }).trim(); };
  function stuList() { return (window.__C && window.__C.STU) || []; }
  /* রোল থেকে ছাত্রের নাম: আগে বাছা গ্রুপে, না পেলে অন্য গ্রুপে */
  function findStu() {
    var r = digits(($("mmr") || {}).value), g = ($("mmg") || {}).value;
    if (!r) return null;
    var same = function (x) { var a = digits(x.roll); return a === r || (/^\d+$/.test(a) && /^\d+$/.test(r) && +a === +r); };
    var all = stuList().filter(same);
    return all.filter(function (x) { return x.g === g; })[0] || all[0] || null;
  }
  function mName() {
    var el = $("mmnm"); if (!el) return;
    var r = digits($("mmr").value), x = findStu();
    if (x && x.g && GRPS.indexOf(x.g) >= 0) $("mmg").value = x.g;
    el.className = "mmnm" + (x ? " ok" : r && stuList().length ? " no" : "");
    el.textContent = x ? "✓ " + x.name : r && stuList().length ? "Roll not found in the list" : "";
    mBtn();
  }
  function mLoad() {
    var o = $("mmpg"); if (!o) return;
    var on = up.busy || up.packing; o.hidden = !on; if (!on) return;
    var done = up.busy ? up.done : up.pk.done, total = (up.busy ? up.total : up.pk.total) || 1, pc = Math.round(done / total * 100);
    var url = up.busy ? (up.list[0] || {}).url : (up.list[up.list.length - 1] || {}).url, im = o.querySelector(".mmu-now img"), card = o.querySelector(".mmu-now");
    if (url && im.getAttribute("src") !== url) { im.src = url; card.classList.remove("dev"); void card.offsetWidth; card.classList.add("dev"); }
    if (!url) im.removeAttribute("src");
    o.querySelector("h3").textContent = up.busy ? "Saving your memories" : "Getting photos ready";
    o.querySelector(".mmu-n").textContent = done + " of " + total + (up.busy ? " sent" : " ready");
    o.querySelector(".mmu-p").textContent = pc + "%";
    var bar = o.querySelector(".mmu-bar"); bar.setAttribute("aria-valuenow", String(pc)); (bar.firstChild as HTMLElement).style.width = pc + "%";
  }
  function mBtn() {
    mLoad();
    var b = $("mmsend"); if (!b) return;
    var n = up.list.length;
    b.disabled = up.busy || up.packing || !n || !digits($("mmr").value) || (stuList().length > 0 && !findStu());
    b.innerHTML = SEND + '<span>' + (up.busy ? "Sending…" : n > 1 ? "Send " + n + " photos" : "Send") + "</span>";
  }
  function mPrev() {
    var pv = $("mmprev"); if (!pv) return;
    var sentList = up.sent || [], items = sentList.concat(up.list);
    pv.hidden = !items.length;
    var sl = pv.scrollLeft;
    pv.innerHTML = items.map(function (p, k) { var i = k - sentList.length, st = !up.busy ? "" : i < 0 ? "ok" : i === 0 ? "now" : "wait"; return '<figure class="mmpv ' + st + '"><img alt="" src="' + p.url + '"><button type="button" data-rm="' + i + '"' + (up.busy ? " hidden" : "") + ' aria-label="Remove photo">' + ico("x") + '</button>' + (st === "ok" ? '<span class="mmtk">✓</span>' : st === "now" ? '<span class="mmtk">⏳</span>' : "") + "</figure>"; }).join("");
    var cur = pv.querySelector(".mmpv.now") as HTMLElement | null;
    pv.scrollLeft = cur ? cur.offsetLeft - (pv.clientWidth - cur.offsetWidth) / 2 : sl;
    $("mmpl").innerHTML = ico("cam") + (up.list.length ? " Add more photos" : " Choose photos (as many as you like)");
    mBtn();
  }
  function mId() { return Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(8)), function (n) { return (n < 16 ? "0" : "") + n.toString(16); }).join(""); }
  async function mAdd(files) {
    files = files.filter(function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name); });
    if (!files.length) return;
    if (up.packing) return mSt("Still preparing the last photos. Try again in a moment.", 1);
    var bad = 0, list = up.list, over = Math.max(0, list.length + files.length - MAXN);
    if (over) files = files.slice(0, files.length - over);
    up.packing = true; up.stopPack = false; up.pk = { done: 0, total: files.length }; mBtn();
    for (var i = 0; i < files.length && !up.stopPack; i++) {
      mSt("Preparing photos… " + String(i + 1) + "/" + String(files.length));
      try {
        var bl = await compress(files[i]);
        list.push({ blob: bl, url: URL.createObjectURL(bl), cid: mId() });
        if (up.busy) up.total++;
        mPrev();
      } catch (e) { bad++; }
      up.pk.done = i + 1; mLoad();
    }
    up.packing = false; unAsk();
    var note = [];
    if (bad) note.push(bad + " photo(s) could not be read");
    if (over) note.push("Only " + MAXN + " photos at a time, so " + over + " were left out");
    mSt(note.join(". "), 1);
    mBtn();
  }
  function mPick(input) {
    var files = Array.prototype.slice.call(input.files || []); input.value = "";
    return mAdd(files);
  }
  function isImg(f) { return f.name.charAt(0) !== "." && (/^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name)); }
  function mFolderName(name) { var t = $("mmt"); if (t && !t.value.trim() && name) t.value = name.slice(0, 80); }
  function mPickDir(input) {
    var files = Array.prototype.slice.call(input.files || []); input.value = "";
    var imgs = files.filter(isImg).sort(function (a, b) { return a.name.localeCompare(b.name, undefined, { numeric: true }); });
    if (!imgs.length) return mSt("No photos found in that folder", 1);
    mFolderName(String(imgs[0].webkitRelativePath || "").split("/")[0]);
    return mAdd(imgs);
  }
  /* dragged folders (computer): walk the folder tree */
  async function mDrop(dt) {
    var entries = Array.prototype.map.call(dt.items || [], function (it) { return it.webkitGetAsEntry && it.webkitGetAsEntry(); }).filter(Boolean);
    var plain = Array.prototype.slice.call(dt.files || []);
    if (!entries.some(function (e) { return e.isDirectory; })) return mAdd(plain);
    var out = [];
    async function walk(e) {
      if (out.length > MAXN) return;
      if (e.isFile) { try { var f = await new Promise<File>(function (res, rej) { e.file(res, rej); }); if (isImg(f)) out.push(f); } catch (x) {} return; }
      var rd = e.createReader(), part;
      do {
        part = await new Promise<any[]>(function (res) { rd.readEntries(res, function () { res([]); }); });
        for (var i = 0; i < part.length; i++) await walk(part[i]);
      } while (part.length);
    }
    for (var i = 0; i < entries.length; i++) await walk(entries[i]);
    if (!out.length) return mSt("No photos found in that folder", 1);
    mFolderName(entries.filter(function (e) { return e.isDirectory; })[0].name);
    return mAdd(out);
  }
  async function mPost(body) {
    for (var t = 1; ; t++) {
      var ac = up.ac = new AbortController(), tm = setTimeout(function () { ac.abort(); }, 45000), r = null, j = {};
      try {
        r = await fetch((typeof CR_API === "string" ? CR_API : "") + "/api/mem/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ac.signal });
        j = await r.json().catch(function () { return {}; });
      } catch (e) { r = null; }
      clearTimeout(tm);
      if (r && r.ok && j.ok) return;
      if (up.stop) throw new Error("Cancelled");
      if (r && r.status < 500) throw new Error(j.error || "Could not send");
      if (t >= 3) throw new Error(j.error || (r ? "Server error " + r.status : "No reply from the server. Check your internet and try again."));
      await new Promise(function (res) { setTimeout(res, 1000 * t); });
    }
  }
  function mForm() {
    mView = "form"; if (!up.busy) { up.list = []; up.album = ""; }
    var sv = ls.get("cr_mem_u", null) || {}, dg = ""; try { dg = localStorage.getItem("cr_defgrp") || ""; } catch (e) {}
    try { var au = JSON.parse(localStorage.getItem("cr_acc")).user; if (au.roll) sv = { g: au.g, r: au.roll }; } catch (e) {}
    var g0 = GRPS.indexOf(sv.g) >= 0 ? sv.g : GRPS.indexOf(dg) >= 0 ? dg : "A1";
    $("mmmb").innerHTML = '<button type="button" class="gpb mmback" data-back>← Back to gallery</button>' +
      '<p class="nzmeta">Send photos of good class moments. They appear in the gallery after the admin approves them.</p>' +
      '<label class="mmpick"><input type="file" id="mmf" accept="image/*" multiple hidden><span id="mmpl"></span></label>' +
      ('webkitdirectory' in document.createElement("input") ? '<label class="mmpick"><input type="file" id="mmd" webkitdirectory multiple hidden><span>📁 Upload a whole folder</span></label>' : "") +
      '<div class="mmprev" id="mmprev" hidden></div>' +
      '<div class="mmfld"><select id="mmg" aria-label="Group">' + GRPS.map(function (g) { return '<option' + (g === g0 ? " selected" : "") + '>' + g + '</option>'; }).join("") + '</select><input id="mmr" type="text" inputmode="numeric" maxlength="12" placeholder="Your roll number" value="' + esc(sv.r || "") + '"></div><div class="mmnm" id="mmnm" role="status"></div>' +
      '<input class="mmin" id="mmt" type="text" maxlength="80" placeholder="Title (optional)"><textarea class="mmin" id="mmx" maxlength="300" rows="2" placeholder="Caption (optional)"></textarea>' +
      '<button type="button" class="gpb p mmsend" id="mmsend" disabled>' + SEND + '<span>Send</span></button><div class="mmst" id="mmst" role="status"></div>';
    mPrev(); mName();
  }
  function mSt(msg, bad) { var e = $("mmst"); if (e) { e.textContent = msg || ""; e.className = "mmst" + (bad ? " bad" : msg ? " ok" : ""); } }
  async function mSend() {
    if (up.busy || up.packing || !up.list.length) return;
    var roll = digits($("mmr").value);
    if (!roll) return mSt("Enter your roll number", 1);
    var body = { g: $("mmg").value, roll: roll, title: $("mmt").value.trim(), msg: $("mmx").value.trim(), mime: "image/jpeg" };
    var list = up.list, sent = 0, err = "";
    if (!up.album) up.album = mId();
    up.sent = []; up.stop = false;
    up.busy = true; up.total = list.length; up.done = 0; mPrev();
    while (list.length) {
      if (up.stop) { err = "Cancelled"; break; }
      mSt("");
      try {
        body.data = await blobB64(list[0].blob);
        body.cid = list[0].cid;
        body.album = up.album;
        await mPost(body);
        up.sent.push(list.shift()); up.done = ++sent; mPrev();
      } catch (e) { err = (e && e.message) || "Could not send"; break; }
    }
    up.busy = false; unAsk();
    up.sent.forEach(function (p) { URL.revokeObjectURL(p.url); }); up.sent = [];
    if (sent) ls.set("cr_mem_u", { g: body.g, r: roll });
    if (!list.length && $("mmt")) { $("mmt").value = ""; $("mmx").value = ""; }
    mPrev();
    if (!list.length) up.album = "";
    mSt(err ? list.length + " not sent: " + err + " (press Send again)" : "", !!err);
    if (sent) mDone(sent, list.length);
  }
  /* ask before an upload (or chosen photos) is thrown away */
  function unAsk() { var q = document.querySelector(".mmask"); if (q) q.remove(); }
  function mAsk(title, text, yes, no, onYes) {
    unAsk();
    var d = document.createElement("div"); d.className = "mmok mmask"; d.setAttribute("role", "alertdialog");
    d.innerHTML = '<div class="mmokc"><div class="mmoke">🤔</div><b>' + title + '</b><p>' + text + '</p><button type="button" data-no>' + no + '</button><button type="button" data-yes>' + yes + '</button></div>';
    d.onclick = function (e) {
      if (e.target.closest("[data-yes]")) { d.remove(); onYes(); }
      else if (e.target === d || e.target.closest("[data-no]")) d.remove();
    };
    document.body.appendChild(d);
  }
  function mStop() {
    if (up.packing) return mAsk("Stop adding photos?", "The remaining photos will not be added.", "Yes, stop", "No, continue", function () { up.stopPack = true; });
    mAsk("Cancel upload?", "Photos that are not sent yet will not be uploaded.", "Yes, cancel", "No, keep uploading", function () { up.stop = true; if (up.ac) up.ac.abort(); });
  }
  function mGuard() {
    if (up.busy || up.packing) { mStop(); return false; }
    if (mView !== "form" || !up.list.length) return true;
    mAsk("Close without sending?", up.list.length + " chosen photo(s) have not been sent.", "Yes, close", "No, stay", function () {
      up.list.forEach(function (p) { URL.revokeObjectURL(p.url); }); up.list = []; closeM(mModal);
    });
    return false;
  }
  function mDone(n, left) {
    var d = document.createElement("div"); d.className = "mmok"; d.setAttribute("role", "alertdialog");
    d.innerHTML = '<div class="mmokc"><div class="mmoke">🎉</div><b>Thank you!</b><p>' + n + ' photo(s) sent. They will appear after admin approval.</p>' +
      (left ? '<p class="bad">' + left + ' photo(s) failed. Send them again.</p>' : "") + '<button type="button">' + (left ? "OK" : "Send more photos") + "</button></div>";
    d.onclick = function (e) { if (e.target === d || e.target.closest("button")) d.remove(); };
    document.body.appendChild(d);
  }
  var lbT = 0;
  var svg = function (d) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var PLAY = svg("M7 5l12 7-12 7z"), PAUSE = svg("M8 5v14M16 5v14"), SHARE = svg("M12 15V3m0 0L7 8m5-5l5 5M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6");
  function lbPlay(on) {
    clearInterval(lbT); lbT = on && mList.length > 1 ? setInterval(function () { lbShow(lbI + 1); }, 3500) : 0;
    var b = lb.querySelector(".mxpl"); b.innerHTML = lbT ? PAUSE : PLAY; b.setAttribute("aria-label", lbT ? "Stop slideshow" : "Start slideshow");
  }
  async function lbShare() {
    var x = mList[lbI], url = new URL(fileUrl(x.f), location.href).href, nav: any = navigator;
    lbPlay(false);
    try {
      if (nav.canShare) {
        var bl = await (await fetch(url)).blob(), file = new File([bl], x.n || "memory.jpg", { type: bl.type });
        if (nav.canShare({ files: [file] })) return await nav.share({ files: [file], title: x.t || "Memory" });
      }
      if (nav.share) return await nav.share({ title: x.t || "Memory", url: url });
    } catch (e) { if (e && (e as any).name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); lb.querySelector(".mxc").textContent = "Link copied"; } catch (e) { window.open(url, "_blank", "noopener"); }
  }
  function lbStrip() {
    var s = lb.querySelector(".mxstrip");
    s.hidden = mList.length < 2; lb.querySelector(".mxpl").hidden = mList.length < 2;
    s.innerHTML = mList.map(function (x, i) { return '<button type="button" data-th="' + i + '" aria-label="Photo ' + (i + 1) + '"><img src="' + esc(fileUrl(x.f)) + '" alt="" loading="lazy" decoding="async"></button>'; }).join("");
  }
  function lbShow(i) {
    if (!mList.length) return;
    lbI = (i + mList.length) % mList.length;
    var x = mList[lbI];
    lb.querySelector(".mximg").innerHTML = '<img src="' + esc(fileUrl(x.f)) + '" alt="' + esc(x.t || "") + '">';
    var pim = lb.querySelector(".mximg img") as HTMLImageElement, tried = false;
    pim.onerror = function () {
      if (!tried) { tried = true; pim.src = fileUrl(x.f) + "?r=" + Date.now(); return; }
      pim.replaceWith(Object.assign(document.createElement("span"), { textContent: "Photo did not load. Check your internet and open it again." }));
    };
    zoomable(pim);
    lb.querySelector(".mxc").textContent = String(lbI + 1) + " / " + String(mList.length);
    lb.querySelector(".mxbg").style.backgroundImage = 'url("' + fileUrl(x.f) + '")';
    var st = lb.querySelector(".mxstrip");
    Array.prototype.forEach.call(st.children, function (b, k) { b.classList.toggle("on", k === lbI); });
    var on = st.children[lbI]; if (on) st.scrollTo({ left: on.offsetLeft - (st.clientWidth - on.offsetWidth) / 2, behavior: "smooth" });
    lb.querySelector(".mxi").innerHTML = "<b>" + esc(x.t || "Memory") + "</b>" + (x.d ? "<small>" + esc(dLabel(x.d)) + "</small>" : "") + (x.by ? "<small>Uploaded by " + esc(x.by) + "</small>" : "") + (x.x ? "<p>" + esc(x.x) + "</p>" : "");
    var dl = lb.querySelector(".mxdl"); dl.href = fileUrl(x.f, 1); dl.setAttribute("download", x.n || "memory.jpg");
    [lbI + 1, lbI - 1].forEach(function (k) { var y = mList[(k + mList.length) % mList.length]; if (y) { var im = new Image(); im.src = fileUrl(y.f); } });
  }
  // Memories chobi zoom: dui angul e pinch, double tap, zoom obosthay tene dekha
  function zoomable(im: any) {
    var z = 1, x = 0, y = 0, d0 = 0, z0 = 1, px = 0, py = 0, tap = 0, used = false, moved = false;
    function set() {
      if (z <= 1) { z = 1; x = y = 0; }
      var mx = im.offsetWidth * (z - 1) / 2, my = im.offsetHeight * (z - 1) / 2;
      x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y));
      im.style.setProperty("transform", "translate(" + x + "px," + y + "px) scale(" + z + ")", "important");
    }
    function gap(t: any) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); }
    function toggle() { z = z > 1 ? 1 : 2.5; if (z > 1) lbPlay(false); set(); }
    im.style.touchAction = "none";
    im.addEventListener("touchstart", function (e: any) {
      var t = e.touches; moved = false;
      if (t.length === 2) { d0 = gap(t); z0 = z; used = true; lbPlay(false); }
      else { used = z > 1; px = t[0].clientX; py = t[0].clientY; }
    }, { passive: true });
    im.addEventListener("touchmove", function (e: any) {
      var t = e.touches;
      if (t.length === 2 && d0) { z = Math.min(5, Math.max(1, z0 * gap(t) / d0)); set(); moved = true; }
      else if (t.length === 1) {
        if (Math.abs(t[0].clientX - px) + Math.abs(t[0].clientY - py) > 6) moved = true;
        if (z > 1) { x += t[0].clientX - px; y += t[0].clientY - py; px = t[0].clientX; py = t[0].clientY; set(); }
      }
    }, { passive: true });
    im.addEventListener("touchend", function (e: any) {
      if (used) e.stopPropagation(); // zoom obosthay porer chobite jabe na
      if (e.touches.length) { px = e.touches[0].clientX; py = e.touches[0].clientY; return; }
      d0 = 0;
      if (moved) { tap = 0; return; }
      var now = Date.now();
      if (now - tap < 300) { tap = 0; toggle(); e.preventDefault(); } else tap = now;
    });
    im.addEventListener("dblclick", toggle);
  }
  function lbOpen(i) { lb.classList.add("show"); lbStrip(); lbPlay(false); lbShow(i); }
  function lbClose() { lbPlay(false); lb.classList.remove("show"); lb.querySelector(".mximg").innerHTML = ""; }
  function initMem() {
    mModal = makeModal("mmm", "Friends Memories", "mms", "mmov");
    mModal.guard = mGuard;
    lb = document.createElement("div"); lb.className = "mxv"; lb.id = "mml";
    lb.innerHTML = '<div class="mxbg" aria-hidden="true"></div><div class="mxtop"><span class="mxc"></span><button type="button" class="mxx mxpl"></button><button type="button" class="mxx mxsh" aria-label="Share">' + SHARE + '</button><a class="mxdl" href="#" target="_blank" rel="noopener" aria-label="Download">' + ico("dl") + '</a><button type="button" class="mxx" aria-label="Close">' + ico("x") + '</button></div>' +
      '<button type="button" class="mxn p" aria-label="Previous photo">' + ico("chl") + '</button><div class="mximg"></div><button type="button" class="mxn n" aria-label="Next photo">' + ico("chr") + '</button><div class="mxi"></div><div class="mxstrip"></div>';
    document.body.appendChild(lb);
    lb.addEventListener("click", function (e) {
      if (e.target.closest(".mxpl")) return lbPlay(!lbT);
      if (e.target.closest(".mxsh")) return lbShare();
      var th = e.target.closest("[data-th]"); if (th) { lbPlay(false); return lbShow(+th.dataset.th); }
      if (e.target.closest(".mxx") || e.target === lb || e.target.classList.contains("mximg")) return lbClose();
      if (e.target.closest(".mxn.p")) { lbPlay(false); lbShow(lbI - 1); }
      else if (e.target.closest(".mxn.n")) { lbPlay(false); lbShow(lbI + 1); }
    });
    var sx = 0, sy = 0;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if ((e.target as Element).closest(".mxstrip")) return;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { lbPlay(false); lbShow(lbI + (dx < 0 ? 1 : -1)); }
    }, { passive: true });
    mModal.addEventListener("change", function (e) {
      if (e.target.id === "mmf") return mPick(e.target);
      if (e.target.id === "mmd") return mPickDir(e.target);
      if (e.target.id === "mmg") mName();
    });
    mModal.addEventListener("input", function (e) { if (e.target.id === "mmr") mName(); });
    mModal.addEventListener("click", function (e) {
      var rm = e.target.closest("[data-rm]");
      if (rm) { if (!up.busy && !up.packing) { var gone = up.list.splice(+rm.dataset.rm, 1)[0]; if (gone) URL.revokeObjectURL(gone.url); mPrev(); } return; }
      if (e.target.closest("[data-up]")) return mForm();
      if (e.target.closest("[data-back]")) return mRender();
      if (e.target.closest("#mmsend")) return mSend();
      var f = e.target.closest("[data-al]");
      if (f) return mFolder(f.getAttribute("data-al"));
      var t = e.target.closest(".mmt");
      if (t && !t.classList.contains("bad")) return lbOpen(+t.dataset.i);
      if (e.target.closest("[data-more]")) { mShown += PAGE; var sc = $("mmmb").scrollTop; mRender(); $("mmmb").scrollTop = sc; }
    });
    ["dragover", "drop"].forEach(function (n) {
      mModal.addEventListener(n, function (e) {
        if (mView !== "form" || !e.dataTransfer) return;
        e.preventDefault();
        if (n === "drop") mDrop(e.dataTransfer);
      });
    });
    var ov = document.createElement("div"); ov.id = "mmpg"; ov.className = "mmload"; ov.hidden = true; ov.setAttribute("role", "status");
    ov.innerHTML = '<div class="mmu"><div class="mmu-stage" aria-hidden="true"><span class="mmu-back a"></span><span class="mmu-back b"></span><figure class="mmu-now"><img alt=""><figcaption>memories ♥</figcaption></figure><i style="--x:8%;--d:0s">✦</i><i style="--x:88%;--d:.7s">♥</i><i style="--x:18%;--d:1.4s">♥</i><i style="--x:78%;--d:2.1s">✦</i></div><h3></h3><div class="mmu-meta"><span class="mmu-n"></span><b class="mmu-p"></b></div><div class="mmu-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100"><span></span></div><p>Keep this page open</p><button type="button">Cancel</button></div>';
    ov.querySelector("button").onclick = mStop;
    document.body.appendChild(ov);
    var o = $("mmo"); if (o) o.onclick = function () { mShown = PAGE; mRender(); openM(mModal); };
    mTile(); setInterval(mTile, 20000);
  }

  /* ---------- keyboard: Esc closes the top-most popup, arrows move in the photo viewer ---------- */
  document.addEventListener("keydown", function (e) {
    if (lb && lb.classList.contains("show")) {
      if (e.key === "Escape") lbClose(); else if (e.key === "ArrowRight") lbShow(lbI + 1); else if (e.key === "ArrowLeft") lbShow(lbI - 1);
      return;
    }
    if (e.key !== "Escape") return;
    var q = document.querySelector(".mmask"); if (q) return q.remove();
    if (OPEN.length) tryClose(OPEN[OPEN.length - 1]);
  });

  function init() { try { initNz(); } catch (e) {} try { initGpa(); } catch (e) {} try { initMem(); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
