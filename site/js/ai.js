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
    "#ail .cp{display:inline-block;margin-top:9px;border-radius:99px;padding:5px 14px;font-size:11.5px;white-space:normal;" + btn + "}",
    "#ail .pk{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:11px;white-space:normal}#ail .pk button{min-height:42px;border-radius:14px;font-size:14px;" + btn + "}#ail .pk button:last-child{grid-column:1/-1}",
    ".aidot{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:" + A + ";animation:aid 1s infinite}.aidot:nth-child(2){animation-delay:.15s}.aidot:nth-child(3){animation-delay:.3s}@keyframes aid{50%{opacity:.25;transform:translateY(-3px)}}",
    "#ais{display:flex;gap:8px;overflow-x:auto;padding:8px 14px 12px;flex:none;background:#fff}#ais button{flex:none;border-radius:99px;padding:9px 15px;font-size:12.5px;" + btn + "}",
    "#aif{display:flex;gap:9px;align-items:flex-end;padding:11px 12px 5px;background:#fff;border-top:1px solid " + L + "}",
    "#aiq{flex:1;min-width:0;resize:none;max-height:120px;border-radius:24px;padding:12px 17px;font-size:16px;line-height:1.4;color:" + INK + ";outline-color:" + A + ";" + card + "}",
    "#aif button{width:48px;height:48px;flex:none;border-radius:50%;display:grid;place-items:center;" + btn + "}#aif button:disabled{opacity:.4}",
    "#aip button:hover:not(:disabled),#aib:hover{border-color:#a5a8f0;box-shadow:0 6px 16px rgba(79,70,229,.16)}#aip button:active:not(:disabled),#aib:active{transform:scale(.95)}",
    "#aid{padding:2px 12px 9px;font-size:10.5px;color:#94a3b8;text-align:center;background:#fff}",
    '#aip,#ail,#ais,#aif,#aid{background:#fff}#aif{margin:0}#ail{gap:12px}#ail .r .av{display:none}',
    '#ail .m,#ail .tx{border:1px solid #e9edf6;border-radius:12px;box-shadow:0 7px 18px rgba(15,23,42,.07)}#ail .me .m{border:1.5px solid #c7caf8;border-radius:12px 12px 3px 12px}',
    '#aiq,#ais button,#aif button,#aip header button,#aip header .av,#ail .pk button{border-radius:10px}',
    '#ail .m:has(.sc){max-width:100%;width:100%;padding:0;border:0;box-shadow:none;white-space:normal}#ail .tx{padding:12px 15px;margin-bottom:10px;white-space:pre-wrap}',
    '#ail .sc{display:grid;grid-template-columns:42px minmax(0,1fr);column-gap:11px;align-items:start;padding:13px 13px 13px 16px;margin-bottom:10px;border-radius:12px;border:1px solid #e9edf6;background:linear-gradient(var(--c),var(--c)) left/5px 100% no-repeat border-box,#fff;box-shadow:0 7px 18px rgba(15,23,42,.09);line-height:1.45}',
    '#ail .sc .ic{grid-row:1/4;width:42px;height:42px;border-radius:10px;display:grid;place-items:center;background:#f4f6fb;background:color-mix(in srgb,var(--c) 12%,#fff);color:var(--c)}',
    '#ail .sc .tp{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}#ail .sc .tp b{font-size:15.5px;color:#0f172a}#ail .sc .tg{font-size:11px;padding:2px 9px;border-radius:6px;border:1px solid var(--c);color:var(--c);font-weight:700;white-space:nowrap}',
    '#ail .sc .tm{font-size:13.5px;font-weight:700;color:var(--c);margin:4px 0 5px}#ail .sc .mt{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12.5px}#ail .sc .mt span+span{color:var(--c);font-weight:700}'
  ].join("");
  document.head.appendChild(css);

  var svg = function (d) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var STAR = svg("M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z");
  var b = document.createElement("button"); b.id = "aib"; b.type = "button";
  b.innerHTML = '<i class="av">' + STAR + "</i><span><b>AI Assistant</b><small>Ask anything</small></span>";
  var p = document.createElement("div"); p.id = "aip"; p.hidden = true; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "AI Assistant");
  p.innerHTML = '<header><i class="av">' + STAR + '</i><span class="t"><b>AI Assistant</b><small id="ags"></small></span>' +
   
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

  // [[C|...]] / [[E|...]] line theke routine-er moto subject card
  var CARD = /^[ \t]*\[\[([CE])\|([^\]\n]*)\]\][ \t]*$/gm;
  function color(name) {
    var C = window.__C || {}, N = C.NM || {}, n = name.toLowerCase();
    var k = Object.keys(N).filter(function (x) { return String(N[x]).toLowerCase() === n; })[0];
    return (k && (C.COL || {})[k]) || "#4f46e5";
  }
  // subject-er nam dekhe icon
  var ICONS = [
    [/draw|অঙ্কন|ড্রইং/i, "M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3"],
    [/electr|ইলেক/i, "M13 2L4 14h7l-1 8 9-12h-7z"],
    [/math|গণিত|ম্যাথ/i, "M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"],
    [/physic|পদার্থ|ফিজিক্স/i, "M12 11v2M4 4c4-4 20 12 16 16S0 8 4 4zM20 4c4 4-12 20-16 16S16 0 20 4z"],
    [/chem|রসায়ন/i, "M9 3h6M10 3v6l-6 11h16L14 9V3"],
    [/comput|program|কম্পিউটার/i, "M3 4h18v12H3zM8 20h8M12 16v4"]
  ];
  var BOOK = "M12 6c-2-2-5-2-9-1v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1zM12 6v14";
  function icon(name) {
    var x = ICONS.filter(function (i) { return i[0].test(name); })[0];
    return svg(x ? x[1] : BOOK);
  }
  function subCard(kind, body) {
    var f = body.split("|").map(function (x) { return x.trim(); });
    var name = f[0] || "", time = f[1] || "", teacher = f[2] || "", room = (f[3] || "").replace(/^(room|রুম)\s*[:.-]?\s*/i, "");
    var raw = name.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    var tag = kind === "E" ? "পরীক্ষা" : room && !/^[\d০-৯]+$/.test(room) ? "ব্যবহারিক" : "তত্ত্বীয়";
    return '<div class="sc" style="--c:' + color(raw) + '"><span class="ic">' + icon(raw) + '</span><div class="tp"><b>' + name + '</b><span class="tg">' + tag + '</span></div><div class="tm">' + time + '</div><div class="mt">' +
      (teacher ? "<span>" + teacher + "</span>" : "") + (room && room !== "-" ? "<span>রুম " + room + "</span>" : "") + "</div></div>";
  }
  function plain(t) {
    return t.replace(CARD, function (m, k, b) { return b.split("|").filter(function (x) { return x.trim(); }).join(", "); });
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
    if (!new RegExp(CARD.source, "m").test(html)) return html;
    // card-er majher lekha alada bubble-e
    var parts = html.split(new RegExp(CARD.source, "m")), out = "";
    for (var i = 0; i < parts.length; i += 3) {
      var x = parts[i].trim(); if (x) out += '<div class="tx">' + x + "</div>";
      if (i + 1 < parts.length) out += subCard(parts[i + 1], parts[i + 2]);
    }
    return out;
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
      if (typeof j.used === "number") $("ags").textContent = "● Online · Tokens used " + short(j.used) + " · left ~" + short(j.left);
    }).catch(function () {});
  }
  function reset() {
    chat++; hist = []; busy = false; send.disabled = false; log.innerHTML = ""; $("ais").hidden = false;
    add("<b>Hi, I’m your AI Assistant.</b>\nAsk me about classes, exams, notices, students or your studies. You can write in English or Bangla.");
  }
  function grow() { q.style.height = "auto"; q.style.height = q.scrollHeight + 2 + "px"; }
  function ask(text) {
    text = text.trim(); if (!text || busy) return;
    unpick(); var id = chat; busy = true; send.disabled = true; q.value = ""; grow(); $("ais").hidden = true;
    add(fmt(text), true);
    var w = add('<span class="aidot"></span><span class="aidot"></span><span class="aidot"></span>');
    var got = "", cut = false, done = false;
    // [[GROUPS]] marker ta user ke dekhano hobe na (adha asha obosthay-o)
    function clean(s) { return s.replace(/\[\[?([CE](\|[^\]\n]*\]?)?)?$/, "").replace(/\s*\[(\[(G(R(O(U(P(S(\]\]?)?)?)?)?)?)?)?)?$/, "").trim(); }
    function paint() {
      var near = log.scrollHeight - log.scrollTop - log.clientHeight < 80;
      w.innerHTML = fmt(clean(got));
      if (near) log.scrollTop = log.scrollHeight;
    }
    // stream er ek ekta line: "data: {...}"
    function line(s) {
      if (s.indexOf("data:") !== 0) return;
      s = s.slice(5).trim();
      if (s === "[DONE]") { done = true; return; }
      var j; try { j = JSON.parse(s); } catch (e) { return; }
      var c = (j.choices || [])[0] || {};
      got += (c.delta && c.delta.content) || j.response || "";
      if (c.finish_reason) { done = true; cut = c.finish_reason === "length"; }
    }
    function read(r) {
      if (String(r.headers.get("Content-Type")).indexOf("event-stream") < 0)
        return r.json().then(function (j) { got = j.a || ""; done = !!j.a; if (!got) w.innerHTML = fmt(j.error || "Something went wrong."); else paint(); });
      var reader = r.body.getReader(), dec = new TextDecoder(), buf = "";
      return reader.read().then(function step(x) {
        if (id !== chat) return reader.cancel();
        buf += x.done ? dec.decode() + "\n" : dec.decode(x.value, { stream: true });
        var parts = buf.split("\n"); buf = parts.pop();
        var had = got.length;
        parts.forEach(function (s) { line(s.trim()); });
        if (got.length > had) paint();
        if (!x.done) return reader.read().then(step);
        if (!got) w.textContent = "উত্তর পাওয়া যায়নি।";
      });
    }
    fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q: text, h: hist.slice(-4), s: 1, who: who(), d: dev() }) })
      .then(read)
      .catch(function () {
        if (id !== chat) return;
        if (got) { got += "\n\n(সংযোগ কেটে গেছে, উত্তরটা অসম্পূর্ণ।)"; paint(); done = false; }
        else w.textContent = "Please check your internet connection and try again.";
      })
      .then(function () {
        if (id !== chat) return;
        busy = false; send.disabled = false; setTimeout(quota, 1200);
        if (!got) return;
        if (cut) { got += "\n\n(উত্তরটা বড় হওয়ায় শেষ হয়নি। \"বাকিটা দাও\" লিখুন।)"; paint(); }
        else if (!done) { got += "\n\n(উত্তরটা অসম্পূর্ণ থাকতে পারে।)"; paint(); }
        hist.push({ me: 1, t: text }, { t: got });
        if (got.indexOf("[[GROUPS]]") >= 0) { pick(w); return; }
        var full = plain(got), c = document.createElement("button"); c.type = "button"; c.className = "cp"; c.textContent = "Copy";
        c.onclick = function () { navigator.clipboard.writeText(full).then(function () { c.textContent = "Copied"; }, function () {}); };
        w.appendChild(c);
      });
  }
  b.onclick = function () { $("ags").textContent = "● Online"; quota(); p.hidden = false; b.hidden = true; b.style.display = "none"; };
  $("aix").onclick = function () { p.hidden = true; b.hidden = false; b.style.display = ""; };
  $("ain").onclick = reset;
  $("aif").onsubmit = function (e) { e.preventDefault(); ask(q.value); };
  $("ais").onclick = function (e) { var x = e.target.closest("button"); if (x) ask(x.textContent); };
  q.oninput = grow;
  q.onkeydown = function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(q.value); } };
  reset();
})();
