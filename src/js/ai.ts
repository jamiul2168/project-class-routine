// @ts-nocheck
/* AI Assistant chat */
(function () {
  var F = '"Redaction","ShurjoWeb",system-ui,sans-serif';
  var L = "#e8eaf2", A = "#4f46e5", INK = "#0f172a";
  // shada card + halka border + norom chaya
  var card = "background:#fff;border:1px solid " + L + ";box-shadow:0 2px 10px rgba(30,41,90,.06)";
  var btn = card + ";color:" + A + ";font-weight:700;cursor:pointer;transition:transform .12s,border-color .12s,box-shadow .12s";
  var css = document.createElement("style");
  css.textContent = [
    "#aib,#aip,#aip *{box-sizing:border-box;font-family:" + F + "}",
    "#aib{position:fixed;right:14px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:70;display:flex;align-items:center;gap:10px;border-radius:20px;padding:8px 18px 8px 8px;background:#fff;border:1px solid " + L + ";box-shadow:0 12px 30px rgba(30,41,90,.16);color:" + INK + ";text-align:left;cursor:pointer}",
    "#aib b,#aib small{display:block;line-height:1.3}#aib b{font-size:13.5px}#aib small{font-size:11px;color:#64748b}",
    "#aip .av,#aib .av{width:40px;height:40px;border-radius:14px;display:grid;place-items:center;flex:none;font-style:normal;color:" + A + ";" + card + "}",
    "#aip{position:fixed;right:12px;bottom:12px;width:420px;height:min(680px,calc(100% - 24px));z-index:100;display:flex;flex-direction:column;overflow:hidden;background:#fff;color:" + INK + ";border:1px solid " + L + ";border-radius:24px;box-shadow:0 24px 70px rgba(30,41,90,.2)}",
    "#aip[hidden],#ais[hidden]{display:none}",
    "@media (max-width:600px){#aip{inset:0;width:auto;height:100%;height:100dvh;border:0;border-radius:0;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}}",
    "#aip header{display:flex;gap:10px;align-items:center;padding:12px;background:#fff;border-bottom:1px solid " + L + "}",
    "#aip .t{flex:1;min-width:0;line-height:1.3}#aip .t b{display:block;font-size:16px}#aip .t small{font-size:12px;color:#16a34a}",
    "#aip header button{width:40px;height:40px;padding:0;display:grid;place-items:center;border-radius:14px;" + btn + "}",
    "#ail{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:18px 14px;display:flex;flex-direction:column;gap:14px;background:#fff}",
    "#ail .r{display:flex;gap:9px;align-items:flex-start}#ail .r .av{width:32px;height:32px;border-radius:11px}",
    "#ail .m{min-width:0;max-width:85%;border-radius:6px 20px 20px 20px;padding:12px 15px;font-size:14.5px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere;" + card + "}",
    "#ail .me{justify-content:flex-end}#ail .me .m{border:1.5px solid #c7caf8;border-radius:20px 6px 20px 20px;font-weight:600;box-shadow:0 4px 14px rgba(79,70,229,.1)}",
    "#ail pre{margin:8px 0;padding:11px;border-radius:12px;background:#fff;color:" + INK + ";border:1px solid " + L + ";overflow-x:auto;white-space:pre;font-size:12.5px}#ail pre,#ail pre *{font-family:ui-monospace,monospace}",
    "#ail .cp{display:table;margin-top:9px;border-radius:99px;padding:5px 14px;font-size:11.5px;white-space:normal;" + btn + "}",
    "#ail .pk{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:11px;white-space:normal}#ail .pk button{min-height:42px;border-radius:14px;font-size:14px;" + btn + "}#ail .pk button:last-child{grid-column:1/-1}",
    ".aidot{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:" + A + ";animation:aid 1s infinite}.aidot:nth-child(2){animation-delay:.15s}.aidot:nth-child(3){animation-delay:.3s}@keyframes aid{50%{opacity:.25;transform:translateY(-3px)}}",
    "#ais{display:flex;gap:8px;overflow-x:auto;padding:8px 14px 12px;flex:none;background:#fff}#ais button{flex:none;border-radius:99px;padding:9px 15px;font-size:12.5px;" + btn + "}",
    "#aif{display:flex;gap:9px;align-items:flex-end;padding:11px 12px 5px;background:#fff;border-top:1px solid " + L + "}",
    "#aiq{flex:1;min-width:0;resize:none;max-height:120px;border-radius:24px;padding:12px 17px;font-size:16px;line-height:1.4;color:" + INK + ";outline-color:" + A + ";" + card + "}",
    "#aif button{width:48px;height:48px;flex:none;border-radius:50%;display:grid;place-items:center;" + btn + "}#aif button:disabled{opacity:.4}",
    "#aip button:hover:not(:disabled),#aib:hover{border-color:#a5a8f0;box-shadow:0 6px 16px rgba(79,70,229,.16)}#aip button:active:not(:disabled),#aib:active{transform:scale(.95)}",
    "#aid{padding:2px 12px 9px;font-size:10.5px;color:#94a3b8;text-align:center;background:#fff}",
    '#aip,#ail,#ais,#aif,#aid{background:#fff}#aif{margin:0}#ail{gap:12px}#ail .r .av{display:none}',
    "@keyframes aish{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}#ail .m.alert{background:#2b0006;color:#ffd7d7;border:2px solid #ff2d2d;box-shadow:0 0 22px rgba(255,45,45,.65);animation:aish .25s 6}@media(prefers-reduced-motion:reduce){#ail .m.alert{animation:none}}",
    "#ail .ph{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin-top:9px;white-space:normal}#ail .ph b{width:100%}#ail .ph a,#ail .ph button{border-radius:10px;padding:7px 13px;font-size:12.5px;text-decoration:none;" + btn + "}",
    '#ail .m{border:1px solid #e9edf6;border-radius:12px;box-shadow:0 7px 18px rgba(15,23,42,.07)}#ail .me .m{border:1.5px solid #c7caf8;border-radius:12px 12px 3px 12px}',
    '#aiq,#ais button,#aif button,#aip header button,#aip header .av,#ail .pk button{border-radius:10px}',
    // ---- water glass ----
    "#aip{background:radial-gradient(ellipse 80% 16% at 10% 18%,rgba(56,189,248,.30),transparent 70%),radial-gradient(ellipse 85% 18% at 95% 42%,rgba(129,140,248,.28),transparent 70%),radial-gradient(ellipse 80% 15% at 15% 68%,rgba(45,212,191,.24),transparent 70%),radial-gradient(ellipse 90% 18% at 85% 92%,rgba(96,165,250,.30),transparent 70%),rgba(255,255,255,.86);}",
    "#aip #ail,#aip #ais,#aip #aif,#aip #aid{background:transparent}#aip #aif{border-top:0}",
    "#aip header,#aip header button,#aip header .av,#aip #ail .m:not(.alert),#aip #ais button,#aip #aiq,#aip #aif button,#aip #ail .cp,#aip #ail .pk button{background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.85) 40%,transparent 48%,transparent 66%,rgba(186,230,253,.40) 73%,transparent 80%),rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.95);box-shadow:inset 0 1px 1px #fff,inset 0 -8px 14px -9px rgba(56,189,248,.45),0 0 0 1px rgba(148,163,184,.2),0 8px 20px rgba(15,23,42,.08)}",
    "#aip #ail .me .m{box-shadow:inset 0 1px 1px #fff,0 0 0 1.5px #c7caf8,0 8px 20px rgba(79,70,229,.12)}",
    "#aisd{position:absolute;inset:0;z-index:5;background:rgba(15,23,42,.28)}#aisd[hidden]{display:none}#aisd nav{width:82%;max-width:320px;height:100%;display:flex;flex-direction:column;background:#fff;padding:calc(14px + env(safe-area-inset-top,0px)) 10px 14px;box-shadow:8px 0 30px rgba(15,23,42,.18)}#aisd h3{margin:4px 6px 12px;font-size:17px}#aisl{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px}#aisl p{margin:8px;color:#64748b;font-size:13px}",
    "#aisl .hi{display:flex;flex:none;align-items:center;border:1px solid #e8eaf2;border-radius:12px}#aisl .hi.on{border-color:#4f46e5;background:#f5f5ff}#aisl .hi button{border:0;background:none;cursor:pointer;color:#0f172a}#aisl .hi button:first-child{flex:1;min-width:0;text-align:left;padding:9px 11px}#aisl .hi button:last-child{color:#94a3b8;padding:10px}#aisl b,#aisl small{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#aisl b{font-size:13.5px}#aisl small{font-size:11px;color:#64748b}",
    "#ail .cp svg,#ail a svg{width:14px;height:14px;vertical-align:-2px;margin-right:4px}",
  ].join("");
  document.head.appendChild(css);

  var svg = function (d) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var SPK = svg("M5 9v6h4l5 4V5L9 9zM17 9a4 4 0 010 6"), STOP = svg("M7 7h10v10H7z"), LINK = svg("M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1"), REDO = svg("M20 11a8 8 0 10-2 6M20 5v6h-6"), XX = svg("M6 6l12 12M18 6L6 18"), WARN = svg("M12 4l9 16H3zM12 10v4M12 17v.5");
  var STAR = svg("M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z");
  var b = document.createElement("button"); b.id = "aib"; b.type = "button";
  b.innerHTML = '<i class="av">' + STAR + "</i><span><b>AI Assistant</b><small>Ask anything</small></span>";
  var p = document.createElement("div"); p.id = "aip"; p.hidden = true; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "AI Assistant");
  p.innerHTML = '<div id="aisd" hidden><nav><h3>আগের চ্যাট</h3><div id="aisl"></div></nav></div><header><button type="button" id="aim" aria-label="Chat history">' + svg("M4 7h16M4 12h16M4 17h10") + '</button><span class="t"><b>AI Assistant</b><small id="ags"></small></span>' +
   
    '<button type="button" id="ain" aria-label="New chat">' + svg("M12 5v14M5 12h14") + '</button><button type="button" id="aix" aria-label="Close">' + svg("M6 6l12 12M18 6L6 18") + "</button></header>" +
    '<div id="ail" aria-live="polite"></div>' +
    '<div id="ais"><button type="button">What are tomorrow’s classes?</button><button type="button">When is my next exam?</button><button type="button">Any new notices?</button><button type="button">Solve: 2x² − 5x + 3 = 0</button></div>' +
    '<form id="aif"><textarea id="aiq" rows="1" maxlength="1000" placeholder="Type your message…"></textarea><button aria-label="Send">' + svg("M12 19V5M6 11l6-6 6 6") + "</button></form>" +
    '<div id="aid">AI can make mistakes. The admin can see your questions.</div>';
  document.body.append(b, p);

  var $ = function (i) { return document.getElementById(i); }, busy = false, hist = [], chat = 0;
  var q = $("aiq"), log = $("ail"), send = $("aif").querySelector("button");
  // admin log er jonno: phone e save thaka roll (thakle), na thakle ekta random device number
  function who() {
    try { var u = JSON.parse(localStorage.getItem("cr_mem_u")); return u && u.r ? { g: u.g, r: u.r } : null; } catch (e) { return null; }
  }
  function dev() {
    try {
      var d = localStorage.getItem("cr_aid");
      if (!d) { d = Math.random().toString(36).slice(2, 6); localStorage.setItem("cr_aid", d); }
      return d;
    } catch (e) { return ""; }
  }

  // AI er lekha ke nirapode shajano (age escape, tarpor format)
  function fmt(t) {
    t = t.replace(/\$\$?|\\[()\[\]]/g, "").replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)").replace(/\\sqrt\{([^{}]*)\}/g, "√($1)")
      .replace(/\\times/g, "×").replace(/\\div/g, "÷").replace(/\\pm/g, "±").replace(/\\pi/g, "π").replace(/\\cdot/g, "·");
    t = t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    var html = t.split("```").map(function (s, i) {
      if (i % 2) return "<pre>" + s.replace(/^\w*\n/, "") + "</pre>";
      return s.replace(/^#{1,4} +(.*)$/gm, "<b>$1</b>").replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>").replace(/^\s*[-*] +/gm, "• ");
    }).join("");
    // notice/homework er link ke chapar button banano (code block er vitore noy)
    return html.split(/(<pre>[\s\S]*?<\/pre>)/).map(function (s, i) {
      return i % 2 ? s : s.replace(/\[([^\]\n]*)\]\((\/#(?:notice|hw)=[\w.%~-]+)\)|\/#(?:notice|hw)=[\w.%~-]*[\w%~-]/g, function (m, label, url) {
        return '<a href="' + (url || m).slice(1) + '">' + LINK + (label || "খুলে দেখুন") + "</a>";
      });
    }).join("");
  }
  function add(html, mine) {
    var r = document.createElement("div"); r.className = mine ? "r me" : "r";
    r.innerHTML = (mine ? "" : '<i class="av">' + STAR + "</i>") + '<div class="m"></div>';
    var m = r.querySelector(".m"); m.innerHTML = html; log.appendChild(r); log.scrollTop = log.scrollHeight; return m;
  }
  // kon section er jonno jante chay, tar button
  function unpick() { var x = log.querySelector(".pk"); if (x) x.remove(); }
  function pick(m) {
    var d = document.createElement("div"); d.className = "pk";
    ["A1", "B1", "A2", "B2", "সব গ্রুপ"].forEach(function (g) {
      var x = document.createElement("button"); x.type = "button"; x.textContent = g;
      x.onclick = function () { ask(g); };
      d.appendChild(x);
    });
    m.appendChild(d); log.scrollTop = log.scrollHeight;
  }
  function short(n) { return n >= 1e6 ? (n / 1e6).toFixed(2) + "M" : n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n); }
  // aj shobar mile koto use holo ar koto baki
  function quota() {
    fetch("/api/ailimit", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      if (typeof j.used === "number") $("ags").textContent = "● Online · used " + short(j.used) + " · left ~" + short(j.left);
    }).catch(function () {});
  }
  // uttore mobile number thakle: call, WhatsApp, copy button
  function phones(m, t) {
    var en = t.replace(/[০-৯]/g, function (d) { return d.charCodeAt(0) - 2534; });
    var list = (en.match(/(?:\+?88)?01(?:[- ]?\d){9}/g) || []).map(function (n) { return n.replace(/[- ]/g, "").replace(/^\+?88/, ""); });
    list.filter(function (n, i) { return list.indexOf(n) === i; }).slice(0, 5).forEach(function (n) {
      var row = document.createElement("div"); row.className = "ph";
      row.innerHTML = "<b>" + n + '</b><a href="tel:' + n + '">Call</a><a href="https://wa.me/88' + n + '" target="_blank" rel="noopener noreferrer">WhatsApp</a><button type="button">Copy</button>';
      var x = row.querySelector("button");
      x.onclick = function () { navigator.clipboard.writeText(n).then(function () { x.textContent = "Copied"; }, function () {}); };
      m.appendChild(row);
    });
  }
  // full screen bhoy dekhano alert (shudhu dekhanor jonno, phone er kichu hoy na)
  function scare() {
    if (document.getElementById("aiscare")) return;
    var o = document.createElement("div"); o.id = "aiscare"; o.setAttribute("role", "alertdialog");
    o.innerHTML = "<style>#aiscare{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;color:#fff;background:#120000;animation:scbg 1s infinite}@keyframes scbg{50%{background:#8b0000}}#aiscare i{font-size:96px;font-style:normal;animation:scz 1s infinite}@keyframes scz{50%{transform:scale(1.25)}}#aiscare h2{margin:0;font-size:28px}#aiscare p{margin:0;font-size:17px}#aiscare button{margin-top:10px;padding:12px 26px;border:2px solid #fff;border-radius:12px;background:none;color:#fff;font-size:16px;cursor:pointer}@media(prefers-reduced-motion:reduce){#aiscare,#aiscare i{animation:none}}</style>" +
      "<i>" + WARN.replace(/="20"/g, '="96"') + "</i><h2>হ্যাকিং অ্যালার্ট!</h2><p>অনুমতি ছাড়া হ্যাকিং সাইবার অপরাধ!</p><p class='n'></p><button type='button'>বন্ধ করুন</button>";
    document.body.appendChild(o);
    var ac, t, left = 5, n = o.querySelector(".n");
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      var os = ac.createOscillator(), g = ac.createGain(); os.type = "sawtooth"; g.gain.value = 0.25;
      for (var k = 0; k < 10; k++) os.frequency.setValueAtTime(k % 2 ? 620 : 940, ac.currentTime + k * 0.5);
      os.connect(g); g.connect(ac.destination); os.start(); os.stop(ac.currentTime + 5);
    } catch (e) {}
    if (navigator.vibrate) navigator.vibrate([400, 150, 400, 150, 400, 150, 800]);
    function count() {
      if (left > 0) { n.textContent = "" + left--; t = setTimeout(count, 1000); }
      else n.textContent = "এটি একটি সতর্কবার্তা। আপনার ফোনের কোনো ক্ষতি হয়নি। তবে হ্যাকিং থেকে দূরে থাকুন।";
    }
    count();
    o.querySelector("button").onclick = function () { clearTimeout(t); if (ac) ac.close(); if (navigator.vibrate) navigator.vibrate(0); o.remove(); };
  }
  // ---- chat save: phone e shesh 40 ta kotha thake; + chaple muche jay ----
  var CK = "cr_chats", cur = null;
  function chats() {
    try {
      var a = JSON.parse(localStorage.getItem(CK));
      if (Array.isArray(a)) return a;
      var old = JSON.parse(localStorage.getItem("cr_chat")); // ager ek-ta chat er data
      if (Array.isArray(old) && old.length) { a = [{ id: "1", at: Date.now(), m: old }]; store(a); localStorage.removeItem("cr_chat"); return a; }
    } catch (e) {}
    return [];
  }
  function store(a) { try { localStorage.setItem(CK, JSON.stringify(a.slice(0, 20))); } catch (e) {} }
  function keep(me, t) {
    var a = chats(), x = a.filter(function (v) { return v.id === cur; })[0];
    if (!x) { cur = String(Date.now()); x = { id: cur, m: [] }; }
    x.at = Date.now(); x.m = x.m.concat({ me: 1, t: me }, { t: t }).slice(-40);
    store([x].concat(a.filter(function (v) { return v.id !== x.id; })));
  }
  function show(x) {
    reset(); if (!x) return; cur = x.id;
    x.m.forEach(function (v) {
      if (v.me) add(fmt(v.t), true);
      else { var m = add(fmt(v.t.replace(/\[\[[A-Z]+\]\]/g, ""))); tools(actions(m), v.t); phones(m, v.t); }
      hist.push(v);
    });
    $("ais").hidden = true; log.scrollTop = log.scrollHeight;
  }
  function side(open) {
    var box = $("aisd"); box.hidden = !open; if (!open) return;
    var list = $("aisl"), a = chats(); list.innerHTML = "";
    if (!a.length) list.innerHTML = "<p>এখনো কোনো চ্যাট নেই।</p>";
    a.forEach(function (x) {
      var row = document.createElement("div"); row.className = x.id === cur ? "hi on" : "hi";
      row.innerHTML = '<button type="button"><b></b><small></small></button><button type="button" aria-label="Delete">' + svg("M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13") + "</button>";
      row.querySelector("b").textContent = x.m[0] ? x.m[0].t : "Chat";
      row.querySelector("small").textContent = new Date(x.at).toLocaleString("bn-BD", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
      row.firstChild.onclick = function () { side(false); show(x); };
      row.lastChild.onclick = function () { store(chats().filter(function (v) { return v.id !== x.id; })); if (x.id === cur) reset(); side(true); };
      list.appendChild(row);
    });
  }
  function plain(t) { return t.replace(/\[\[[A-Z]+\]\]/g, "").replace(/\*\*|```|^#{1,4} +/gm, "").replace(/\[([^\]]*)\]\(\/#[^)]*\)/g, "$1").trim(); }
  // ---- pore shonano ----
  var speaking = null;
  function hush() { if (window.speechSynthesis) speechSynthesis.cancel(); if (speaking) speaking.innerHTML = SPK + "শুনুন"; speaking = null; }
  function speak(x, t) {
    if (speaking === x) return hush();
    hush(); speaking = x; x.innerHTML = STOP + "থামান";
    var bn = /[\u0980-\u09ff]/.test(t), parts = plain(t).match(/[^।.!?\n]+[।.!?]?/g) || [];
    parts.forEach(function (part, i) {
      var u = new SpeechSynthesisUtterance(part); u.lang = bn ? "bn-BD" : "en-US";
      if (i === parts.length - 1) u.onend = function () { if (speaking === x) hush(); };
      u.onerror = function (e) { if (speaking === x && e.error !== "interrupted" && e.error !== "canceled") { hush(); x.textContent = "ভয়েস পাওয়া যায়নি"; } };
      speechSynthesis.speak(u);
    });
  }
  function tools(box, t) {
    function mk(label, fn) { var x = document.createElement("button"); x.type = "button"; x.className = "cp"; x.innerHTML = label; x.onclick = function () { fn(x); }; box.appendChild(x); }
    mk("Copy", function (x) { navigator.clipboard.writeText(t).then(function () { x.textContent = "Copied"; }, function () {}); });
    if (window.speechSynthesis) mk(SPK + "শুনুন", function (x) { speak(x, t); });
    mk("WhatsApp", function () { window.open("https://wa.me/?text=" + encodeURIComponent(plain(t).slice(0, 3000)), "_blank", "noopener"); });
  }
  // ---- ajker/kalker class: phone er save kora routine theke, net chara-o ----
  function instant(text) {
    var s = text.toLowerCase().replace(/[?？!.।’']/g, " ");
    if (s.length > 60 || !/class|routine|ক্লাস|রুটিন/.test(s)) return null;
    if (/teacher|sir|madam|room|why|exam|cancel|স্যার|ম্যাডাম|শিক্ষক|রুম|কেন|পরীক্ষা|বাতিল|গতকাল/.test(s)) return null;
    var tomorrow = /tomorrow|\bkal(ke)?\b|agamikal|আগামীকাল|(^|\s)কাল(কে|কের)?(\s|$)/.test(s);
    if (!tomorrow && !/today|\baj(ke|ker)?\b|(^|\s)আজ(কে|কের)?(\s|$)/.test(s)) return null;
    var c; try { c = JSON.parse(localStorage.getItem("cr_cfg")); } catch (e) {}
    if (!c || !c.routine || !c.routine.length) return null;
    var date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date(Date.now() + (tomorrow ? 864e5 : 0)));
    var bn = /[\u0980-\u09ff]/.test(text), day = new Date(date + "T00:00:00Z").getUTCDay(), S = (c.settings || [])[0] || {};
    var head = "**" + (tomorrow ? (bn ? "আগামীকাল" : "Tomorrow") : (bn ? "আজ" : "Today")) + " (" + date + ")**\n";
    var note = bn ? "\n\n(ফোনে সেভ করা রুটিন থেকে)" : "\n\n(From the routine saved on this phone)";
    if (S.start && date < S.start) return head + (bn ? "ক্লাস এখনো শুরু হয়নি।" : "Classes have not started yet.") + note;
    var off = (c.holidays || []).filter(function (h) { return h.from && date >= h.from && date <= (h.to || h.from); })[0];
    if (off) return head + (bn ? "ছুটি, কোনো ক্লাস নেই। " : "Holiday, no classes. ") + (off.reason || "") + note;
    var named = (s.match(/(^|[^a-z0-9])([ab] ?-?[12])($|[^0-9])/) || [])[2], mine = null;
    try { mine = localStorage.getItem("cr_defgrp"); } catch (e) {}
    var all = ["A1", "B1", "A2", "B2"], g1 = named ? named.replace(/[ -]/g, "").toUpperCase() : mine;
    var groups = all.indexOf(g1) >= 0 ? [g1] : all;
    var subj = {}, tch = {}; (c.subjects || []).forEach(function (x) { subj[x.code] = x.name; }); (c.teachers || []).forEach(function (x) { tch[x.key] = x.name; });
    function has(sc, g) { return sc === g || (sc === "A1B1" && /1$/.test(g)) || (sc === "A2B2" && /2$/.test(g)) || String(sc).split(",").map(function (v) { return v.trim(); }).indexOf(g) >= 0; }
    function clock(n) { var h = Math.floor(n / 60) % 24; return (h % 12 || 12) + ":" + ("0" + (n % 60)).slice(-2) + (h < 12 ? " AM" : " PM"); }
    var exams = (c.exams || []).filter(function (x) { return x.date === date && (!x.g || groups.some(function (g) { return has(x.g, g); })); });
    if (exams.length) return head + (bn ? "পরীক্ষা আছে: " : "Exam: ") + exams.map(function (x) { return (x.title || subj[x.code] || x.code || "") + (x.start ? " " + x.start : ""); }).join(", ") + note;
    return head + groups.map(function (g) {
      var r = null;
      (c.timings || []).forEach(function (x) {
        if (!x.sc || !x.from || !(x.start || x.len) || x.from > date || (x.to && date > x.to) || (x.sc !== "ALL" && !has(x.sc, g))) return;
        if (!r || x.from > r.from || (x.from === r.from && (r.sc === "ALL" || x.sc !== "ALL"))) r = x;
      });
      var hm = String((r && r.sc !== "ALL" && r.start) || (/2$/.test(g) ? S.shift2Start : S.shiftStart) || "").split(":"), start = +hm[0] * 60 + +hm[1], len = +((r && r.len) || S.periodLen);
      var rows = c.routine.filter(function (x) { return x.g === g && +x.day === day; }).sort(function (a, b) { return a.a - b.a; });
      return "\n**" + g + "**\n" + (rows.length ? rows.map(function (x) {
        var time = hm.length > 1 && len ? clock(start + len * (x.a - 1)) + " – " + clock(start + len * x.z) : "period " + x.a + "-" + x.z;
        return "• " + time + " · " + (subj[x.code] || x.code) + (tch[x.t] ? " · " + tch[x.t] : "") + (x.room ? " · room " + x.room : "");
      }).join("\n") : (bn ? "কোনো ক্লাস নেই।" : "No classes."));
    }).join("\n") + note;
  }
  function reset() {
    hush(); cur = null; chat++; hist = []; busy = false; send.disabled = false; log.innerHTML = ""; $("ais").hidden = false;
    add("<b>Hi, I’m your AI Assistant.</b>\nAsk me about classes, exams, notices, students or your studies. You can write in English or Bangla.");
  }
  function grow() { q.style.height = "auto"; q.style.height = q.scrollHeight + 2 + "px"; }
  // Retry: ager uttor muche eki proshno abar pathano
  function actions(w) { var d = document.createElement("div"); d.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;white-space:normal"; w.appendChild(d); return d; }
  function retry(box, w, text, h0) {
    var x = document.createElement("button"); x.type = "button"; x.className = "cp rt"; x.innerHTML = REDO + "Retry";
    x.onclick = function () { if (busy) return; hist.length = h0; w.parentNode.remove(); ask(text, true); };
    box.appendChild(x);
  }
  function ask(text, again) {
    text = text.trim(); if (!text || busy) return;
    unpick(); log.querySelectorAll(".rt").forEach(function (x) { x.remove(); }); var h0 = hist.length; var id = chat; hush();
    var quick = instant(text);
    if (quick) {
      q.value = ""; grow(); $("ais").hidden = true; if (!again) add(fmt(text), true);
      var m = add(fmt(quick)); tools(actions(m), quick); hist.push({ me: 1, t: text }, { t: quick }); keep(text, quick); return;
    }
    busy = true; send.disabled = true; q.value = ""; grow(); $("ais").hidden = true;
    if (!again) add(fmt(text), true);
    var w = add('<span class="aidot"></span><span class="aidot"></span><span class="aidot"></span>');
    var got = "", cut = false, done = false;
    // opekkha: ki hocche janano, thamano button, 40s por nije theme jabe
    var ctl = new AbortController(), idle = 0;
    function alive() { clearTimeout(idle); idle = setTimeout(function () { ctl.abort(); }, 40000); }
    function status(t) {
      if (got || id !== chat || !busy) return;
      w.innerHTML = '<span class="aidot"></span><span class="aidot"></span><span class="aidot"></span> <small></small> <button type="button" class="cp">' + XX + 'থামান</button>';
      w.querySelector("small").textContent = t;
      w.querySelector("button").onclick = function () { ctl.abort(); };
    }
    var s1 = setTimeout(function () { status("তথ্য খুঁজছি…"); }, 1500), s2 = setTimeout(function () { status("আর একটু, উত্তর সাজাচ্ছি…"); }, 6000);
    alive();
    // [[GROUPS]] marker ta user ke dekhano hobe na (adha asha obosthay-o)
    function clean(s) { return s.replace(/\s*\[(\[(G(R(O(U(P(S(\]\]?)?)?)?)?)?)?)?)?$/, "").trim(); }
    // typing effect: lekha ekbare ashle-o ektu ektu kore dekhabe
    var shown = 0, tm = 0, after = null;
    function tick() {
      tm = 0; if (id !== chat) return;
      var left = got.length - shown;
      if (left > 0) {
        shown += document.hidden ? left : Math.min(left, Math.max(4, Math.ceil(left / 5)));
        // emoji jeno majhkhane na bhange
        if (/[\uD800-\uDBFF]/.test(got.charAt(shown - 1))) shown++;
        var near = log.scrollHeight - log.scrollTop - log.clientHeight < 80;
        w.innerHTML = fmt(clean(got.slice(0, shown)).replace(/\s*\[\[A[A-Z\]]*/, ""));
        if (near) log.scrollTop = log.scrollHeight;
      }
      if (shown < got.length) tm = setTimeout(tick, 16);
      else if (after) { var f = after; after = null; f(); }
    }
    function paint() { if (!tm) tm = setTimeout(tick, 0); }
    // stream er ek ekta line: "data: {...}"
    function line(s) {
      if (s.indexOf("data:") !== 0) return;
      s = s.slice(5).trim();
      if (s === "[DONE]") { done = true; return; }
      var j; try { j = JSON.parse(s); } catch (e) { return; }
      var c = (j.choices || [])[0] || {};
      var d = c.delta || {};
      got += d.content || j.response || "";
      // onker somoy model age "vabe": tokhon dot er sathe seta janano
      if (!got && (d.reasoning_content || d.reasoning) && w.textContent === "")
        w.insertAdjacentHTML("beforeend", " <small>ভেবে সমাধান করছি…</small>");
      if (c.finish_reason) { done = true; cut = c.finish_reason === "length"; }
    }
    function read(r) {
      if (String(r.headers.get("Content-Type")).indexOf("event-stream") < 0)
        return r.json().then(function (j) { got = j.a || ""; done = !!j.a; if (!got) w.innerHTML = fmt(j.error || "Something went wrong."); else paint(); });
      var reader = r.body.getReader(), dec = new TextDecoder(), buf = "";
      return reader.read().then(function step(x) {
        if (id !== chat) return reader.cancel();
        alive();
        buf += x.done ? dec.decode() + "\n" : dec.decode(x.value, { stream: true });
        var parts = buf.split("\n"); buf = parts.pop();
        var had = got.length;
        parts.forEach(function (s) { line(s.trim()); });
        if (got.length > had) paint();
        if (!x.done) return reader.read().then(step);
        if (!got) w.textContent = "উত্তর পাওয়া যায়নি।";
      });
    }
    fetch("/api/ask", { signal: ctl.signal, method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q: text, h: hist.slice(-4), s: 1, who: who(), d: dev() }) })
      .then(read)
      .catch(function () {
        if (id !== chat) return;
        if (got) { got += "\n\n(সংযোগ কেটে গেছে, উত্তরটা অসম্পূর্ণ।)"; paint(); done = false; }
        else w.textContent = ctl.signal.aborted ? "থেমে গেছে। আবার চেষ্টা করুন।" : "Please check your internet connection and try again.";
      })
      .then(function () {
        clearTimeout(idle); clearTimeout(s1); clearTimeout(s2);
        if (id !== chat) return;
        
        setTimeout(quota, 1200);
        if (!got) { busy = false; send.disabled = false; retry(actions(w), w, text, h0); return; }
        if (cut) { got += "\n\n(উত্তরটা বড় হওয়ায় শেষ হয়নি। \"বাকিটা দাও\" লিখুন।)"; paint(); }
        else if (!done) { got += "\n\n(উত্তরটা অসম্পূর্ণ থাকতে পারে।)"; paint(); }
        // lekha shesh howar por button gulo ashbe
        after = function () {
        busy = false; send.disabled = false;
        hist.push({ me: 1, t: text }, { t: got });
        if (got.indexOf("[[GROUPS]]") >= 0) { pick(w); return; }
        var full = got; keep(text, full);
        if (got.indexOf("[[ALERT]]") >= 0) { w.classList.add("alert"); scare(); }
        var box = actions(w); tools(box, full); retry(box, w, text, h0);
        phones(w, full);
        };
        paint();
      });
  }
  b.onclick = function () { $("ags").textContent = "● Online"; quota(); p.hidden = false; b.hidden = true; b.style.display = "none"; };
  $("aix").onclick = function () { hush(); p.hidden = true; b.hidden = false; b.style.display = ""; };
  // link e chap dile chat bondho hoye oi lekha khulbe
  log.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    e.preventDefault(); $("aix").click();
    if (location.hash === a.getAttribute("href")) history.replaceState(null, "", location.pathname);
    location.hash = a.getAttribute("href");
  });
  $("ain").onclick = function () { side(false); reset(); };
  $("aim").onclick = function () { side($("aisd").hidden); };
  $("aisd").onclick = function (e) { if (e.target === this) side(false); };
  $("aif").onsubmit = function (e) { e.preventDefault(); ask(q.value); };
  $("ais").onclick = function (e) { var x = e.target.closest("button"); if (x) ask(x.textContent); };
  q.oninput = grow;
  q.onkeydown = function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(q.value); } };
  reset();
  if (chats().length) show(chats()[0]);
  // ---- voice e proshno ----
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    var mic = document.createElement("button"), rec = null;
    mic.type = "button"; mic.setAttribute("aria-label", "Voice"); mic.innerHTML = svg("M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3");
    $("aif").insertBefore(mic, send);
    mic.onclick = function () {
      if (rec) return rec.stop();
      hush(); rec = new SR(); rec.lang = "bn-BD";
      rec.onresult = function (e) { q.value = e.results[0][0].transcript; grow(); };
      rec.onerror = function () { q.placeholder = "ভয়েস ধরা যায়নি, লিখুন…"; };
      rec.onend = function () { rec = null; mic.style.background = ""; };
      mic.style.background = "#fee2e2"; rec.start();
    };
  }
})();
