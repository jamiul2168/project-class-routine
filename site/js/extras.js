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
    o.addEventListener("click", function (e) { if (e.target === o || e.target.closest("[data-x]")) closeM(o); });
    return o;
  }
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
      var h = o[k] + adj; h = Math.floor(h * 60 + 0.5) / 60;
      out[k] = Date.UTC(y, m - 1, d) + h * 3600000 - TZ * 3600000;
    });
    out.maghrib = out.sunset;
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
    var cur = "", end = 0;
    if (now >= T.fajr && now < T.sunrise) { cur = "fajr"; end = T.sunrise; }
    else if (now >= T.dhuhr && now < T.asr) { cur = "dhuhr"; end = T.asr; }
    else if (now >= T.asr && now < T.maghrib) { cur = "asr"; end = T.maghrib; }
    else if (now >= T.maghrib && now < T.isha) { cur = "maghrib"; end = T.isha; }
    else if (now >= T.isha) { cur = "isha"; end = N.fajr; }
    else if (now < T.fajr) { cur = "isha"; end = T.fajr; }          /* after midnight, still last night's Isha */
    var order = ["fajr", "dhuhr", "asr", "maghrib", "isha"], nx = null;
    for (var i = 0; i < order.length; i++) if (T[order[i]] > now) { nx = { k: order[i], t: T[order[i]] }; break; }
    if (!nx) nx = { k: "fajr", t: N.fajr };
    return { T: T, N: N, Y: Y, cur: cur, end: end, next: nx, now: now };
  }
  var NAME = { fajr: "ফজর", sunrise: "সূর্যোদয়", dhuhr: "যোহর", asr: "আসর", maghrib: "মাগরিব", isha: "এশা" };
  var nzName = function (k) { return k === "dhuhr" && dhaka(Date.now()).getUTCDay() === 5 ? "জুমুআ / যোহর" : NAME[k]; };
  var left = function (ms) {
    var m = Math.max(0, Math.round(ms / 60000)), h = Math.floor(m / 60), r = m % 60;
    return h ? bn(h) + " ঘণ্টা" + (r ? " " + bn(r) + " মিনিট" : "") : bn(r) + " মিনিট";
  };
  var hanafi = function () { return ls.get("cr_asr", "h") !== "s"; };
  var nzModal;
  function nzTile() {
    var el = $("nzc"); if (!el) return;
    var w = waqt(hanafi());
    el.textContent = nzName(w.next.k).replace(" / যোহর", "") + " " + fmt(w.next.t);
  }
  function nzRender() {
    if (!nzModal) return;
    var w = waqt(hanafi()), T = w.T, d = dhaka(w.now);
    $("nzs").textContent = "বরিশাল";
    var rows = [["fajr", T.fajr, T.sunrise], ["sunrise", T.sunrise, 0], ["dhuhr", T.dhuhr, T.asr], ["asr", T.asr, T.maghrib], ["maghrib", T.maghrib, T.isha], ["isha", T.isha, w.N.fajr]];
    var h = '<div class="nzh"><div class="nzd">' + WD[d.getUTCDay()] + ", " + bn(d.getUTCDate()) + " " + MO[d.getUTCMonth()] + " " + bn(d.getUTCFullYear()) + '</div>' +
      '<div class="nzl">পরবর্তী ওয়াক্ত</div><div class="nzn">' + esc(nzName(w.next.k)) + '</div><div class="nzt">' + fmt(w.next.t) + '</div>' +
      '<div class="nzr">আর ' + left(w.next.t - w.now) + '</div>' +
      (w.cur ? '<div class="nzc">এখন চলছে: <b>' + esc(nzName(w.cur)) + '</b> · শেষ ' + fmt(w.end) + '</div>' : '') + '</div>';
    h += '<div class="nzlist">' + rows.map(function (r) {
      var k = r[0], isC = k === w.cur, past = !isC && r[1] < w.now && k !== "sunrise" ? " past" : "";
      return '<div class="nzrow' + (isC ? " cur" : "") + past + '"><span class="nzi">' + ico(k === "sunrise" ? "sun" : "moon") + '</span><span class="nzw"><b>' + esc(nzName(k)) +
        '</b>' + (r[2] ? '<small>শেষ ' + fmt(r[2]) + '</small>' : '<small>নামাজ পড়া নিষিদ্ধ সময় শুরু</small>') + '</span><span class="nzv">' + fmt(r[1]) + '</span>' + (isC ? '<em>চলছে</em>' : '') + '</div>';
    }).join("") + '</div>';
    h += '<div class="nzopt"><span>আসর:</span><button type="button" data-a="h" class="' + (hanafi() ? "on" : "") + '">হানাফি</button><button type="button" data-a="s" class="' + (hanafi() ? "" : "on") + '">শাফেয়ী</button></div>' +
      '<p class="nzmeta">সময়গুলো বরিশালের জন্য হিসাব করে দেখানো হয় (কারাচি পদ্ধতি, ফজর ও এশা ১৮°), ইন্টারনেট লাগে না। মসজিদের জামাত বা ইসলামিক ফাউন্ডেশনের ক্যালেন্ডারের সাথে ১–২ মিনিটের ফারাক হতে পারে।</p>';
    $("nzmb").innerHTML = h;
  }
  function initNz() {
    nzModal = makeModal("nzm", "নামাজের সময়", "nzs");
    nzModal.addEventListener("click", function (e) {
      var b = e.target.closest("[data-a]"); if (!b) return;
      ls.set("cr_asr", b.dataset.a); nzRender(); nzTile();
    });
    var o = $("nzo"); if (o) o.onclick = function () { nzRender(); openM(nzModal); };
    nzTile();
    setInterval(function () {
      if (document.visibilityState !== "visible") return;
      nzTile(); if (nzModal.classList.contains("show")) nzRender();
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
  G.rows = Array.isArray(G.rows) && G.rows.length ? G.rows : [0, 1, 2, 3, 4, 5].map(function () { return { n: "", c: "", g: "", m: "" }; });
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
    if (c.gpa == null) return '<div class="gpr"><div class="gpl"><small>আপনার GPA</small><b>—</b></div><div class="gpm"><span>বিষয়ের গ্রেড ও ক্রেডিট দিন</span></div></div>';
    return '<div class="gpr ok"><div class="gpl"><small>আপনার GPA</small><b>' + bn(f2(c.gpa)) + '</b></div><div class="gpm"><span>মোট ক্রেডিট ' + bn(c.cr % 1 ? c.cr.toFixed(1) : c.cr) + ' · ' + bn(c.used) + 'টি বিষয়</span><em>' + remark(c.gpa) + '</em></div></div>';
  }
  function gpaWarnHtml() {
    var c = gpaCalc(); if (c.gpa == null) return "";
    return (c.noC ? '<div class="gpw">' + bn(c.noC) + 'টি বিষয়ে ক্রেডিট দেওয়া হয়নি, সেগুলো হিসাবে ধরা হয়নি।</div>' : '') +
      (c.hasF ? '<div class="gpw">F থাকলে বোর্ড সাধারণত ওই সেমিস্টার রেফার্ড দেখায়। সঠিক ফলাফলের জন্য বোর্ডের রেজাল্ট দেখুন।</div>' : '');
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
        '<input data-f="m" type="text" inputmode="decimal" placeholder="নম্বর" value="' + esc(r.m) + '" aria-label="নম্বর (১০০ এর মধ্যে)">' + gradeSel(r.g) +
        '<input data-f="c" type="text" inputmode="decimal" placeholder="ক্রেডিট" value="' + esc(r.c) + '" aria-label="ক্রেডিট"></div>';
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
    return '<div class="gpr ok"><small>আপনার CGPA</small><b>' + bn(f2(c.v)) + '</b><span>' + bn(c.n) + 'টি সেমিস্টার' + (c.w ? " · মোট ক্রেডিট " + bn(c.cr % 1 ? c.cr.toFixed(1) : c.cr) : " (সাধারণ গড়)") + '</span><em>' + remark(c.v) + '</em>' +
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
      h += '<div id="gpres">' + gpaResultHtml() + '</div><div id="gpwn">' + gpaWarnHtml() + '</div><div class="gprows" id="gprows">' + rowsHtml() + '</div>' +
        '<div class="gpbar"><button type="button" class="gpb" data-act="add">' + ico("plus") + 'বিষয় যোগ করুন</button><button type="button" class="gpb d" data-act="clr">সব মুছুন</button></div>' +
        '<div class="gpsv"><span>এই GPA সেভ করুন:</span><select id="gpsem">' + semOpts(G.pick || 1) + '</select><button type="button" class="gpb p" data-act="save">CGPA তে যোগ</button></div>' +
        '<details class="gptb"><summary>গ্রেড তালিকা দেখুন</summary><table><tr><th>নম্বর</th><th>গ্রেড</th><th>পয়েন্ট</th></tr>' + GR.map(function (g, i) {
          var hi = i ? GR[i - 1][2] - 1 : 100;
          return "<tr><td>" + (g[0] === "F" ? "০–৩৯" : bn(g[2]) + "–" + bn(hi)) + "</td><td>" + g[0] + "</td><td>" + bn(g[1].toFixed(2)) + "</td></tr>";
        }).join("") + '</table><small>BTEB ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং ৪.০০ স্কেল অনুযায়ী। ক্রেডিট আপনার সিলেবাস/মার্কশিটে দেখুন।</small></details>';
    } else {
      h += '<div id="gpres">' + cgResultHtml() + '</div><div class="cgrows" id="cgrows">' + cgRowsHtml() + '</div>' +
        '<div class="gpbar"><button type="button" class="gpb d" data-act="cclr">সব মুছুন</button></div>' +
        '<p class="nzmeta">ক্রেডিট দিলে ক্রেডিট অনুযায়ী গড় (weighted) হিসাব হয়, না দিলে সাধারণ গড়। বোর্ডের চূড়ান্ত রেজাল্টই অফিসিয়াল।</p>';
    }
    b.innerHTML = h;
  }
  function initGpa() {
    gModal = makeModal("gpm", "GPA ক্যালকুলেটর", "gps");
    $("gps").textContent = "৪.০০ স্কেল";
    var b = $("gpmb");
    b.addEventListener("click", function (e) {
      var t = e.target.closest("[data-tab],[data-act],[data-del]"); if (!t) return;
      if (t.dataset.tab) { G.tab = t.dataset.tab; gSave(); gRender(); return; }
      if (t.dataset.del != null) { if (G.rows.length > 1) G.rows.splice(+t.dataset.del, 1); else G.rows[0] = { n: "", c: "", g: "", m: "" }; gSave(); gRender(); return; }
      var a = t.dataset.act;
      if (a === "add") { if (G.rows.length >= 15) return toast("সর্বোচ্চ ১৫টি বিষয়"); G.rows.push({ n: "", c: "", g: "", m: "" }); gSave(); gRender(); var l = $("gprows"); l && l.lastElementChild && l.lastElementChild.scrollIntoView({ block: "nearest" }); }
      else if (a === "clr") { G.rows = [0, 1, 2, 3, 4, 5].map(function () { return { n: "", c: "", g: "", m: "" }; }); gSave(); gRender(); }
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
        if (f === "m") {
          r.m = inp.value; var n = num(inp.value);
          if (n >= 0 && n <= 100) { r.g = m2g(n); row.querySelector("select").value = r.g; }
          else if (!inp.value.trim()) { r.g = ""; row.querySelector("select").value = ""; }
        } else if (f === "g") { r.g = inp.value; r.m = ""; row.querySelector('[data-f="m"]').value = ""; }
        else r[f] = inp.value;
        res.innerHTML = gpaResultHtml(); var wn = $("gpwn"); if (wn) wn.innerHTML = gpaWarnHtml();
      } else if (sr) {
        var i = +sr.dataset.s; G.sem[i] = G.sem[i] || {}; G.sem[i][f] = inp.value;
        res.innerHTML = cgResultHtml();
      }
      gSave();
    });
    b.addEventListener("change", function (e) {
      var inp = e.target, row = inp.closest(".gprow");
      if (inp.tagName === "SELECT" && row && inp.dataset.f === "g") {
        var r = G.rows[+row.dataset.i]; r.g = inp.value; r.m = ""; row.querySelector('[data-f="m"]').value = ""; $("gpres").innerHTML = gpaResultHtml(); $("gpwn").innerHTML = gpaWarnHtml(); gSave();
      }
    });
    var o = $("gpo"); if (o) o.onclick = function () { gRender(); openM(gModal); };
  }

  /* =====================================================================
     3. MEMORIES (class photo gallery; admin uploads, students view)
     ===================================================================== */
  var PAGE = 12, mShown = PAGE, mList = [], mModal, lb, lbI = 0, mUp = false, mPic = null;
  var fileUrl = function (id, dl) { return (typeof CR_API === "string" ? CR_API : "") + "/api/file/" + encodeURIComponent(id) + (dl ? "?dl=1" : ""); };
  function memories() {
    var L = ((window.__C && window.__C.MEM) || []).map(function (x, i) { return { t: x.t, d: x.d, x: x.x, f: x.f, n: x.n, r: x.r, gp: x.gp, o: i }; });
    L.sort(function (a, b) { if (a.d && b.d) return a.d < b.d ? 1 : a.d > b.d ? -1 : a.o - b.o; if (a.d) return -1; if (b.d) return 1; return a.o - b.o; });
    return L;
  }
  function dLabel(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ""); if (!m) return "";
    return bn(+m[3]) + " " + MO[+m[2] - 1] + " " + bn(m[1]);
  }
  /* A photo that fails to load is fetched once more with CORS and cache off.
     - works: shown from a blob (so a bad cached copy can never block it)
     - fails: the real reason (404 / 403 / 500 ...) is shown on the tile */
  function imgFix(img) {
    var id = img.getAttribute("data-f"); if (!id || img.__tried) return; img.__tried = true;
    var tile = img.closest(".mmt"), lbx = img.getAttribute("data-lb");
    var bad = function (why) {
      if (lbx) { img.replaceWith(Object.assign(document.createElement("span"), { textContent: "ছবি লোড হয়নি (" + why + ")" })); return; }
      if (tile) { tile.classList.add("bad"); tile.setAttribute("data-err", why); }
      img.remove();
    };
    fetch(fileUrl(id) + "?cb=" + Date.now(), { mode: "cors", cache: "no-store", credentials: "omit" }).then(function (r) {
      if (!r.ok) return bad(r.status);
      return r.blob().then(function (b) {
        if (!/^image\//i.test(b.type)) return bad("ফাইল ছবি নয়");
        img.src = URL.createObjectURL(b);
      });
    }).catch(function () { bad("নেটওয়ার্ক/CORS"); });
  }
  document.addEventListener("error", function (e) { var t = e.target; if (t && t.tagName === "IMG" && t.hasAttribute("data-f")) imgFix(t); }, true);

  function mTile() {
    var el = $("mmc"); if (!el) return;
    var n = ((window.__C && window.__C.MEM) || []).length;
    el.textContent = n ? bn(n) + "টি ছবি" : "শিগগিরই";
  }
  var upBtn = '<div class="mmuprow"><button type="button" class="act mm mmup" data-up><span class="ai">' + ico("cam") + '</span><span class="mmupt"><span class="at2">আপনার ছবি যোগ করুন</span><small>ক্লাসের মুহূর্তের ছবি শেয়ার করুন</small></span><span class="mmupgo" aria-hidden="true">' + ico("plus") + '</span></button></div>';
  var STUL = function () { return (window.__C && window.__C.STU) || []; };
  var nzr = function (v) { return String(v || "").replace(/[০-৯]/g, function (d) { return BN.indexOf(d); }).replace(/\D/g, ""); };
  var mWho = null;
  function meInfo() {
    var m = ls.get("cr_me", null) || {}, g = String(m.g || m.group || ls.get("cr_defgrp", "") || "A1").toUpperCase();
    return { g: ["A1", "B1", "A2", "B2"].indexOf(g) >= 0 ? g : "A1", r: String(m.roll || m.r || "") };
  }
  function upHtml() {
    var me = meInfo();
    return '<button type="button" class="fbb" data-upback>' + ico("chl") + ' সব ছবি</button><div class="fbf mmff">' +
      '<p class="fbp">📸 ছবি অ্যাডমিন দেখে অনুমোদন দিলে সবার জন্য দেখা যাবে। ছবির সাথে আপনার রোল ও গ্রুপ থাকবে (নাম দেখা যাবে না)।</p>' +
      '<label>ছবি</label><button type="button" class="mmpick" data-pick>' + ico("cam") + '<span id="mmpn">গ্যালারি থেকে ছবি বাছুন</span></button>' +
      '<input type="file" id="mmfile" accept="image/jpeg,image/png,image/webp,image/*" hidden><div id="mmprev" class="mmprev"></div>' +
      '<label>গ্রুপ</label><div class="fbg" id="mmg">' + ["A1", "B1", "A2", "B2"].map(function (g) { return '<button type="button" data-g="' + g + '" class="' + (me.g === g ? "on" : "") + '">' + g + '</button>'; }).join("") + '</div>' +
      '<label for="mmroll">রোল নম্বর</label><input id="mmroll" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="যেমন: 2685xxx" value="' + esc(me.r) + '"><div class="fbn" id="mmn"></div>' +
      '<label for="mmtit">শিরোনাম (ঐচ্ছিক)</label><input id="mmtit" maxlength="80" placeholder="যেমন: পিকনিকের দিন">' +
      '<label for="mmmsg">ক্যাপশন (ঐচ্ছিক)</label><textarea id="mmmsg" maxlength="300" placeholder="ছবি সম্পর্কে দু-এক কথা"></textarea></div>';
  }
  /* checks the roll against the student list: shows the name, picks the right group, enables Send */
  function mCheck() {
    var b = $("mmmb"), n = $("mmn"), sv = $("mmsv"); if (!n || !sv) return;
    var r = nzr($("mmroll").value), gEl = b.querySelector("#mmg .on"), g = gEl ? gEl.dataset.g : "", ok = null;
    if (r) {
      var L = STUL();
      ok = L.filter(function (x) { return x.g === g && String(x.roll).trim() === r; })[0] || null;
      if (!ok) {
        var m = L.filter(function (x) { return String(x.roll).trim() === r; });
        if (m.length === 1) { ok = m[0]; b.querySelectorAll("#mmg [data-g]").forEach(function (x) { x.classList.toggle("on", x.dataset.g === ok.g); }); }
      }
    }
    mWho = ok;
    n.className = "fbn " + (r ? (ok ? "ok" : "no") : "");
    n.textContent = r ? (ok ? "✓ " + ok.name : "এই গ্রুপে এই রোল পাওয়া যায়নি") : "";
    sv.disabled = !(ok && mPic);
  }
  /* popup shown after a photo is sent */
  var okModal;
  function okPop(who) {
    if (!okModal) {
      okModal = makeModal("mmok", "ছবি পাঠানো হয়েছে", "mmoks", "mmokov");
      var fb = okModal.querySelector(".foot button"); fb.textContent = "ঠিক আছে"; fb.classList.add("sv");
    }
    var nm = who ? String(who.name || "").trim() : "", first = nm.split(/\s+/)[0] || "";
    var cf = "", cols = ["#f472b6", "#fbbf24", "#34d399", "#60a5fa", "#a78bfa", "#fb7185"];
    for (var i = 0; i < 16; i++) {
      var ang = Math.PI * 2 * i / 16 + Math.random() * .4, d = 70 + Math.random() * 70;
      cf += '<span class="mmcf" style="--x:' + Math.round(Math.cos(ang) * d) + 'px;--y:' + Math.round(Math.sin(ang) * d - 20) + 'px;--r:' + Math.round(Math.random() * 540 - 270) + 'deg;background:' + cols[i % cols.length] + ';animation-delay:' + (0.45 + Math.random() * .15).toFixed(2) + 's"></span>';
    }
    $("mmokb").innerHTML = '<div class="fbty mmokc">' + cf +
      '<div class="ck mmckx"><i></i><i></i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>' +
      '<h3>ধন্যবাদ' + (first ? ", " + esc(first) : "") + '! 🎉</h3>' +
      '<p>আপনার ছবি সফলভাবে পাঠানো হয়েছে।<br>অ্যাডমিন দেখে অনুমোদন দিলে ছবিটি ক্লাসের স্মৃতিতে সবার জন্য দেখা যাবে।</p>' +
      (who ? '<div class="nm">' + esc(nm) + ' · ' + esc(who.g) + ' · রোল ' + bn(esc(String(who.roll).trim())) + '</div>' : "") +
      '<div class="tp">💙 আপনার রোল ছবির সাথে যুক্ত থাকবে (নাম দেখা যাবে না)।</div></div>';
    openM(okModal);
  }
  function mRender() {
    mList = memories();
    var b = $("mmmb");
    var sv = $("mmsv"); if (sv) { sv.style.display = mUp ? "" : "none"; sv.disabled = true; }
    if (mUp) { $("mms").textContent = "ছবি পাঠান"; b.innerHTML = upHtml(); mCheck(); return; }
    $("mms").textContent = mList.length ? bn(mList.length) + "টি ছবি" : "";
    if (!mList.length) { b.innerHTML = upBtn + '<div class="mmem"><div class="mmei">' + ico("cam") + '</div><b>এখনো কোনো স্মৃতি যোগ হয়নি</b><span>ক্লাসের সুন্দর মুহূর্তের ছবি যোগ হলে এখানে দেখা যাবে।</span></div>'; return; }
    var h = upBtn, last = "";
    mList.slice(0, mShown).forEach(function (x, i) {
      var g = x.d ? MO[+x.d.slice(5, 7) - 1] + " " + bn(x.d.slice(0, 4)) : "অন্যান্য";
      if (g !== last) { if (last) h += "</div>"; h += '<div class="mmh">' + g + '</div><div class="mmg">'; last = g; }
      h += '<button type="button" class="mmt" data-i="' + i + '" aria-label="' + esc(x.t || "ছবি") + '"><img src="' + esc(fileUrl(x.f)) + '" alt="' + esc(x.t || "") + '" data-f="' + esc(x.f) + '" loading="lazy" decoding="async">' +
        (x.r ? '<span class="mmby">রোল ' + bn(esc(x.r)) + '</span>' : "") + (x.t ? '<span class="mmcap">' + esc(x.t) + '</span>' : "") + "</button>";
    });
    h += "</div>";
    if (mList.length > mShown) h += '<button type="button" class="fbb mmmore" data-more>আরও দেখুন (' + bn(mList.length - mShown) + 'টি বাকি)</button>';
    b.innerHTML = h;
  }
  /* shrink the chosen photo so it fits the server limit (about 500 KB) */
  function shrink(file) {
    return new Promise(function (res, rej) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var best = null;
        [1280, 1024, 800, 640].some(function (mx) {
          var k = Math.min(1, mx / Math.max(im.width, im.height)), c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k));
          var cx = c.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, c.width, c.height); cx.drawImage(im, 0, 0, c.width, c.height);
          return [0.82, 0.7, 0.58, 0.46].some(function (q) {
            var d = c.toDataURL("image/jpeg", q); best = d;
            return d.length - 23 < 780000;
          });
        });
        URL.revokeObjectURL(u);
        if (best && best.length - 23 < 800000) res({ url: best, data: best.split(",")[1] }); else rej(new Error("ছবিটি অনেক বড়, ছোট ছবি বাছুন"));
      };
      im.onerror = function () { URL.revokeObjectURL(u); rej(new Error("ছবিটি পড়া যায়নি (JPG/PNG/WebP দিন)")); };
      im.src = u;
    });
  }
  function upBind() {
    var b = $("mmmb"), sv = $("mmsv");
    b.addEventListener("click", function (e) {
      if (e.target.closest("[data-up]")) { mUp = true; mPic = null; mRender(); b.scrollTop = 0; return; }
      if (e.target.closest("[data-upback]")) { mUp = false; mRender(); return; }
      if (e.target.closest("[data-pick]")) { var f = $("mmfile"); if (f) f.click(); return; }
      var gb = e.target.closest("#mmg [data-g]");
      if (gb) { b.querySelectorAll("#mmg [data-g]").forEach(function (x) { x.classList.toggle("on", x === gb); }); mCheck(); }
    });
    b.addEventListener("input", function (e) { if (e.target.id === "mmroll") mCheck(); });
    b.addEventListener("change", function (e) {
      if (e.target.id !== "mmfile" || !e.target.files[0]) return;
      var pn = $("mmpn"); pn.textContent = "ছবি প্রস্তুত হচ্ছে…";
      shrink(e.target.files[0]).then(function (r) { mPic = r; pn.textContent = "অন্য ছবি বাছুন"; $("mmprev").innerHTML = '<img src="' + r.url + '" alt="">'; mCheck(); })
        .catch(function (er) { mPic = null; pn.textContent = "গ্যালারি থেকে ছবি বাছুন"; $("mmprev").innerHTML = ""; mCheck(); toast(er.message); });
    });
    sv.addEventListener("click", function () {
      if (!mWho || !mPic) return;
      var who = mWho; sv.disabled = true; sv.classList.add("ld");
      fetch((typeof CR_API === "string" ? CR_API : "") + "/api/mem/submit", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ g: who.g, roll: String(who.roll).trim(), title: $("mmtit").value.trim(), msg: $("mmmsg").value.trim(), mime: "image/jpeg", data: mPic.data }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.ok) throw new Error(j.error || ""); }); })
        .then(function () { sv.classList.remove("ld"); mUp = false; mPic = null; mRender(); okPop(who); })
        .catch(function (er) { sv.classList.remove("ld"); mCheck(); toast(er.message && !/fetch|JSON|Unexpected/i.test(er.message) ? er.message : "পাঠানো যায়নি, আবার চেষ্টা করুন"); });
    });
  }
  function lbShow(i) {
    if (!mList.length) return;
    lbI = (i + mList.length) % mList.length;
    var x = mList[lbI];
    lb.querySelector(".mximg").innerHTML = '<img src="' + esc(fileUrl(x.f)) + '" data-f="' + esc(x.f) + '" data-lb="1" alt="' + esc(x.t || "") + '">';
    lb.querySelector(".mxc").textContent = bn(lbI + 1) + " / " + bn(mList.length);
    lb.querySelector(".mxi").innerHTML = (x.t ? "<b>" + esc(x.t) + "</b>" : "") + (x.d ? "<small>" + esc(dLabel(x.d)) + "</small>" : "") + (x.r ? "<small>📷 রোল " + bn(esc(x.r)) + (x.gp ? " · " + esc(x.gp) : "") + "</small>" : "") + (x.x ? "<p>" + esc(x.x) + "</p>" : "");
    var dl = lb.querySelector(".mxdl"); dl.href = fileUrl(x.f, 1); dl.setAttribute("download", x.n || "memory.jpg");
    [lbI + 1, lbI - 1].forEach(function (k) { var y = mList[(k + mList.length) % mList.length]; if (y) { var im = new Image(); im.src = fileUrl(y.f); } });
  }
  function lbOpen(i) { lb.classList.add("show"); lbShow(i); }
  function lbClose() { lb.classList.remove("show"); lb.querySelector(".mximg").innerHTML = ""; }
  function initMem() {
    mModal = makeModal("mmm", "ক্লাসের স্মৃতি", "mms", "mmov");
    var fo = mModal.querySelector(".foot"), sb = document.createElement("button");
    sb.type = "button"; sb.id = "mmsv"; sb.className = "sv"; sb.style.display = "none"; sb.disabled = true; sb.innerHTML = ico("share") + "পাঠান";
    fo.insertBefore(sb, fo.firstChild);
    lb = document.createElement("div"); lb.className = "mxv"; lb.id = "mml";
    lb.innerHTML = '<div class="mxtop"><span class="mxc"></span><a class="mxdl" href="#" target="_blank" rel="noopener" aria-label="ডাউনলোড">' + ico("dl") + '</a><button type="button" class="mxx" aria-label="বন্ধ করুন">' + ico("x") + '</button></div>' +
      '<button type="button" class="mxn p" aria-label="আগের ছবি">' + ico("chl") + '</button><div class="mximg"></div><button type="button" class="mxn n" aria-label="পরের ছবি">' + ico("chr") + '</button><div class="mxi"></div>';
    document.body.appendChild(lb);
    lb.addEventListener("click", function (e) {
      if (e.target.closest(".mxx") || e.target === lb || e.target.classList.contains("mximg")) return lbClose();
      if (e.target.closest(".mxn.p")) lbShow(lbI - 1);
      else if (e.target.closest(".mxn.n")) lbShow(lbI + 1);
    });
    var sx = 0, sy = 0;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) lbShow(lbI + (dx < 0 ? 1 : -1));
    }, { passive: true });
    upBind();
    mModal.addEventListener("click", function (e) {
      var t = e.target.closest(".mmt");
      if (t && !t.classList.contains("bad")) return lbOpen(+t.dataset.i);
      if (e.target.closest("[data-more]")) { mShown += PAGE; var sc = $("mmmb").scrollTop; mRender(); $("mmmb").scrollTop = sc; }
    });
    var o = $("mmo"); if (o) o.onclick = function () { mShown = PAGE; mUp = false; mRender(); openM(mModal); };
    mTile(); setInterval(mTile, 20000);
  }

  /* ---------- keyboard: Esc closes the top-most popup, arrows move in the photo viewer ---------- */
  document.addEventListener("keydown", function (e) {
    if (lb && lb.classList.contains("show")) {
      if (e.key === "Escape") lbClose(); else if (e.key === "ArrowRight") lbShow(lbI + 1); else if (e.key === "ArrowLeft") lbShow(lbI - 1);
      return;
    }
    if (e.key === "Escape" && OPEN.length) closeM(OPEN[OPEN.length - 1]);
  });

  function init() { try { initNz(); } catch (e) {} try { initGpa(); } catch (e) {} try { initMem(); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
