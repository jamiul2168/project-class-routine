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
    '<div id="aid">AI can make mistakes. The admin can see your questions. Outside questions may be searched on the web.</div>';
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
        return '<a href="' + (url || m).slice(1) + '">🔗 ' + (label || "খুলে দেখুন") + "</a>";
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
      if (typeof j.used === "number") $("ags").textContent = "● Online · Tokens used " + short(j.used) + " · left ~" + short(j.left);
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
  // net theke ana uttorer sutro
  function links(m, list) {
    if (!list.length) return;
    var row = document.createElement("div"); row.className = "ph";
    var h = document.createElement("b"); h.textContent = "🌐 নেট থেকে — সূত্র:"; row.appendChild(h);
    list.forEach(function (s) {
      if (!/^https?:\/\//i.test(s.u)) return;
      var a = document.createElement("a"); a.href = s.u; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.textContent = String(s.t || s.u).slice(0, 40); row.appendChild(a);
    });
    m.appendChild(row); log.scrollTop = log.scrollHeight;
  }
  // full screen bhoy dekhano alert (shudhu dekhanor jonno, phone er kichu hoy na)
  function scare() {
    if (document.getElementById("aiscare")) return;
    var o = document.createElement("div"); o.id = "aiscare"; o.setAttribute("role", "alertdialog");
    o.innerHTML = "<style>#aiscare{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;color:#fff;background:#120000;animation:scbg 1s infinite}@keyframes scbg{50%{background:#8b0000}}#aiscare i{font-size:96px;font-style:normal;animation:scz 1s infinite}@keyframes scz{50%{transform:scale(1.25)}}#aiscare h2{margin:0;font-size:28px}#aiscare p{margin:0;font-size:17px}#aiscare button{margin-top:10px;padding:12px 26px;border:2px solid #fff;border-radius:12px;background:none;color:#fff;font-size:16px;cursor:pointer}@media(prefers-reduced-motion:reduce){#aiscare,#aiscare i{animation:none}}</style>" +
      "<i>☠️</i><h2>🚨 হ্যাকিং অ্যালার্ট! 🚨</h2><p>অনুমতি ছাড়া হ্যাকিং সাইবার অপরাধ!</p><p class='n'></p><button type='button'>বন্ধ করুন</button>";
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
      if (left > 0) { n.textContent = "⚠️ " + left--; t = setTimeout(count, 1000); }
      else n.textContent = "এটি একটি সতর্কবার্তা। আপনার ফোনের কোনো ক্ষতি হয়নি। তবে হ্যাকিং থেকে দূরে থাকুন।";
    }
    count();
    o.querySelector("button").onclick = function () { clearTimeout(t); if (ac) ac.close(); if (navigator.vibrate) navigator.vibrate(0); o.remove(); };
  }
  function reset() {
    chat++; hist = []; busy = false; send.disabled = false; log.innerHTML = ""; $("ais").hidden = false;
    add("<b>Hi, I’m your AI Assistant.</b>\nAsk me about classes, exams, notices, students or your studies. You can write in English or Bangla.");
  }
  function grow() { q.style.height = "auto"; q.style.height = q.scrollHeight + 2 + "px"; }
  // Retry: ager uttor muche eki proshno abar pathano
  function actions(w) { var d = document.createElement("div"); d.style.cssText = "display:flex;gap:8px;white-space:normal"; w.appendChild(d); return d; }
  function retry(box, w, text, h0) {
    var x = document.createElement("button"); x.type = "button"; x.className = "cp rt"; x.textContent = "↻ Retry";
    x.onclick = function () { if (busy) return; hist.length = h0; w.parentNode.remove(); ask(text, true); };
    box.appendChild(x);
  }
  function ask(text, again) {
    text = text.trim(); if (!text || busy) return;
    unpick(); log.querySelectorAll(".rt").forEach(function (x) { x.remove(); }); var h0 = hist.length; var id = chat; busy = true; send.disabled = true; q.value = ""; grow(); $("ais").hidden = true;
    if (!again) add(fmt(text), true);
    var w = add('<span class="aidot"></span><span class="aidot"></span><span class="aidot"></span>');
    var got = "", cut = false, done = false, src = [];
    // opekkha: ki hocche janano, thamano button, 40s por nije theme jabe
    var ctl = new AbortController(), idle = 0;
    function alive() { clearTimeout(idle); idle = setTimeout(function () { ctl.abort(); }, 40000); }
    function status(t) {
      if (got || id !== chat || !busy) return;
      w.innerHTML = '<span class="aidot"></span><span class="aidot"></span><span class="aidot"></span> <small></small> <button type="button" class="cp">✕ থামান</button>';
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
      try { src = JSON.parse(decodeURIComponent(r.headers.get("X-Sources") || "%5B%5D")); } catch (e) {}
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
        var full = got, c = document.createElement("button"); c.type = "button"; c.className = "cp"; c.textContent = "Copy";
        c.onclick = function () { navigator.clipboard.writeText(full).then(function () { c.textContent = "Copied"; }, function () {}); };
        if (got.indexOf("[[ALERT]]") >= 0) { w.classList.add("alert"); scare(); }
        var box = actions(w); box.appendChild(c); retry(box, w, text, h0);
        phones(w, full);
        links(w, src);
        };
        paint();
      });
  }
  b.onclick = function () { $("ags").textContent = "● Online"; quota(); p.hidden = false; b.hidden = true; b.style.display = "none"; };
  $("aix").onclick = function () { p.hidden = true; b.hidden = false; b.style.display = ""; };
  // link e chap dile chat bondho hoye oi lekha khulbe
  log.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    e.preventDefault(); $("aix").click();
    if (location.hash === a.getAttribute("href")) history.replaceState(null, "", location.pathname);
    location.hash = a.getAttribute("href");
  });
  $("ain").onclick = reset;
  $("aif").onsubmit = function (e) { e.preventDefault(); ask(q.value); };
  $("ais").onclick = function (e) { var x = e.target.closest("button"); if (x) ask(x.textContent); };
  q.oninput = grow;
  q.onkeydown = function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(q.value); } };
  reset();
})();
