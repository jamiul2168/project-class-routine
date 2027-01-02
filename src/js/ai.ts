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
    // ---- clean look ----
    "#aip{background:#f6f7fb}#aip header{background:#fff;padding:10px 12px}#aip header button,#aip header .av{border:0;box-shadow:none;background:transparent}#aip header button:hover{background:#f1f2f8}",
    "#aip #ail,#aip #ais,#aip #aid{background:transparent}#aip #ail{padding:16px 12px;gap:12px}",
    "#aip #ail .m:not(.alert){max-width:88%;background:#fff;border:1px solid #e8eaf2;border-radius:12px;box-shadow:0 1px 2px rgba(15,23,42,.05);font-weight:400}",
    "#aip #ail .me .m:not(.alert){max-width:82%;background:#fff;border:1.5px solid #c7caf8;color:#0f172a;font-weight:600;border-radius:12px 12px 3px 12px}",
    "#aip #ail .cp{box-shadow:none;background:#f6f7fb;border:1px solid #e8eaf2;border-radius:8px;padding:5px 11px}",
    "#aip #ais{padding:6px 12px 8px;scrollbar-width:none}#aip #ais button{background:#fff;box-shadow:none;border-radius:10px}",
    "#aip #aif{display:block;background:#fff;border-top:1px solid #e8eaf2;padding:10px 12px 4px}#aip #aid{background:#fff;padding:2px 12px 8px}",
    "#aibox{display:flex;align-items:flex-end;gap:4px;padding:5px;background:#f6f7fb;border:1px solid #dfe2ee;border-radius:10px}#aibox:focus-within{border-color:#4f46e5;background:#fff;box-shadow:0 0 0 3px rgba(79,70,229,.12)}",
    "#aip #aiq{border:0;background:transparent;box-shadow:none;outline:0;padding:9px 6px;border-radius:0;min-height:40px;scrollbar-width:none}",
    "#aip #aif #aibox button{width:40px;height:40px;border:0;box-shadow:none;border-radius:8px;background:transparent}#aip #aif #aibox button:hover{background:#eceefa}",
    "#aip #aif #aibox button[type=submit]{background:#fff;color:#4f46e5;border:1px solid #e8eaf2}#aip #aif #aibox button[type=submit]:disabled{opacity:.4}",
    "#aip #aiq::placeholder{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "#aiprev{position:relative;display:inline-block;margin:0 0 8px 4px}#aiprev[hidden]{display:none}#aiprev img{display:block;width:64px;height:64px;object-fit:cover;border-radius:12px;border:1px solid #dfe2ee}#aip #aif #aiprev button{position:absolute;top:-7px;right:-7px;width:22px;height:22px;border:0;border-radius:50%;background:#0f172a;color:#fff;box-shadow:none;font-size:13px;line-height:1;padding:0}",
    "#aisd{position:absolute;inset:0;z-index:5;background:rgba(15,23,42,.28)}#aisd[hidden]{display:none}#aisd nav{width:82%;max-width:320px;height:100%;display:flex;flex-direction:column;background:#fff;padding:calc(14px + env(safe-area-inset-top,0px)) 10px 14px;box-shadow:8px 0 30px rgba(15,23,42,.18)}#aisd h3{margin:4px 6px 12px;font-size:17px}#aisl{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px}#aisl p{margin:8px;color:#64748b;font-size:13px}",
    "#aisl .hi{display:flex;flex:none;align-items:center;border:1px solid #e8eaf2;border-radius:12px}#aisl .hi.on{border-color:#4f46e5;background:#f5f5ff}#aisl .hi button{border:0;background:none;cursor:pointer;color:#0f172a}#aisl .hi button:first-child{flex:1;min-width:0;text-align:left;padding:9px 11px}#aisl .hi button:last-child{color:#94a3b8;padding:10px}#aisl b,#aisl small{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#aisl b{font-size:13.5px}#aisl small{font-size:11px;color:#64748b}",
    "#ail .cp svg,#ail a svg{width:14px;height:14px;vertical-align:-2px;margin-right:4px}",
    // ---- live kotha highlight ----
    "#aib{position:fixed}#aib .lv svg{width:11px;height:11px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round}#aib .lv{display:flex;align-items:center;gap:4px;line-height:1.3;position:absolute;top:-9px;right:-4px;border-radius:99px;padding:3px 9px;font-style:normal;font-size:10.5px;font-weight:800;color:#fff;background:#e11d48;animation:ailp 1.8s infinite}",
    "#aip #aif #aibox button#ailb{width:auto;display:flex;align-items:center;gap:5px;padding:0 12px;border-radius:99px;color:#fff;font-weight:800;font-size:13px;background:linear-gradient(135deg,#4f46e5,#c026d3);animation:ailp 1.8s infinite}",
    "#ail .lvc{display:flex;align-items:center;gap:12px;width:100%;margin-top:12px;padding:13px 14px;border:0;border-radius:14px;text-align:left;white-space:normal;cursor:pointer;color:#fff;background:linear-gradient(135deg,#4f46e5,#c026d3);box-shadow:0 10px 24px rgba(99,62,230,.35)}#ail .lvc i{width:42px;height:42px;flex:none;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.2);animation:ailp 1.8s infinite}#ail .lvc b,#ail .lvc small{display:block;line-height:1.4}#ail .lvc b{font-size:15.5px}#ail .lvc small{font-size:12px;opacity:.9}",
    // ---- porishkar font, sajano lekha, spasto close button ----
    "#aip,#aip *:not(pre):not(pre *),#aians,#aians *:not(pre):not(pre *){font-family:" + F + "!important}",
    "#aip #ail .m:not(.alert){font-size:15px;line-height:1.65}",
    "#ail h4,#aians h4{margin:12px 0 4px;font-size:16px;line-height:1.4;font-weight:700;color:#3730a3}",
    "#ail .m h4:first-child,#aians .abd h4:first-child{margin-top:0}",
    "#ail .li,#aians .li{display:block;position:relative;padding-left:20px;margin:3px 0}#ail .li::before,#aians .li::before{content:attr(data-b);position:absolute;left:2px;color:#4f46e5;font-weight:700}",
    "#ail .mfr,#aians .mfr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 3px;line-height:1.35}#ail .mfr span+span,#aians .mfr span+span{border-top:1.5px solid currentColor;padding:0 4px}",
    "#ail hr,#aians hr{border:0;border-top:1px solid #e5e7f0;margin:10px 0}",
    "#ail code,#aians code{padding:1px 6px;border-radius:6px;background:#eef0ff;font-size:.92em}",
    "#ail .tb,#aians .tb{overflow-x:auto;margin:10px 0;white-space:normal;border:1px solid #dcdff5;border-radius:12px;background:#fff;box-shadow:0 2px 8px rgba(79,70,229,.08)}#ail table,#aians table{border-collapse:collapse;width:100%;font-size:13.5px;line-height:1.45;color:#0f172a}#ail td,#aians td{border:0;border-bottom:1px solid #eceefa;border-right:1px solid #eceefa;padding:9px 12px;text-align:left;vertical-align:top;min-width:64px}#ail td:last-child,#aians td:last-child{border-right:0}#ail tr:last-child td,#aians tr:last-child td{border-bottom:0}#ail tr:nth-child(even) td,#aians tr:nth-child(even) td{background:#f8f8ff}#ail tr:first-child td,#aians tr:first-child td{background:#fff;color:#0f172a;font-weight:800;border-bottom:2px solid #c7caf8}",
    "html body #aip#aip,html body #aip#aip header,html body #aip#aip #ail,html body #aip#aip #ais,html body #aip#aip #aif,html body #aip#aip #aid{background:#fff!important}",
    "html body #aip#aip #ail .m:not(.alert){background:#fff!important;color:#0f172a!important;border:1px solid #e5e7ef!important;box-shadow:none!important}html body #aip#aip #ail .me .m:not(.alert){padding:8px 12px!important;border-color:#c7caf8!important}html body #aip#aip #ail .me .cp.ed{margin-top:2px;border:0!important;background:none!important;padding:0!important;color:#64748b!important}",
    "html body #aip#aip #aif #aibox button.stop{background:#ef4444!important;color:#fff!important;border-color:#ef4444!important;opacity:1!important}html body #aip#aip #aif #aibox button.stop svg{fill:#fff!important;stroke:none!important}",
    "#aiprev:not([hidden]){display:flex;flex-wrap:wrap;gap:10px}#aiprev span{position:relative;display:inline-block}#aiprev img,.aipics img{cursor:zoom-in}.aipics{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}.aipics img{width:56px;height:56px;object-fit:cover;border-radius:8px}#aip #ail .cp.ed{display:block;margin:6px 0 0 auto;font-size:11px;padding:2px 9px}#aiedit{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#4f46e5;margin:0 4px 6px}#aiedit[hidden]{display:none}#aip #aif #aiedit button{border:0;background:none;color:#be123c;cursor:pointer;font-weight:700}",
    "#ail img[alt='চিত্র'],#aians img[alt='চিত্র']{box-sizing:border-box;padding:8px;border:1px solid #e0e3ef}",
    "#aians{position:fixed;left:8px;right:8px;top:8px;bottom:212px;max-width:640px;margin:auto;z-index:99999;overflow:auto;border-radius:20px;background:#fff;color:#171a35;box-shadow:0 18px 44px -12px rgba(0,0,0,.5)}",
    "#aians .ah{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px 10px 16px;background:#fff;border-bottom:1px solid #e8eaf2}#aians .ah b{font-size:15px;font-weight:700;color:#3730a3}",
    "#aians .close{display:flex!important;position:static!important;margin:0!important;transform:none!important;flex:none;align-items:center;gap:6px;width:auto!important;height:40px!important;white-space:nowrap;padding:0 16px 0 12px!important;border:1px solid #fecdd3!important;border-radius:99px!important;background:#fff1f2!important;box-shadow:none!important;color:#be123c!important;font-size:14px;font-weight:700;cursor:pointer}#aians .close svg{width:18px;height:18px}",
    "#aians .abd{padding:14px 16px 18px;font-size:15.5px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere}#aians pre{overflow-x:auto;padding:11px;border-radius:12px;border:1px solid #e0e3ef;font:12.5px/1.5 ui-monospace,monospace}",
    "#aip header #aix{border:1px solid #fecdd3;border-radius:50%;background:#fff1f2;color:#be123c}#aip header #aix:hover{background:#ffe4e6}#aip header #aix svg{width:22px;height:22px;stroke-width:2.4}",
    "@keyframes ailp{0%{box-shadow:0 0 0 0 rgba(192,38,211,.55)}70%,100%{box-shadow:0 0 0 9px rgba(192,38,211,0)}}@media(prefers-reduced-motion:reduce){#aib .lv,#ailb,#ail .lvc i{animation:none!important}}",
  ].join("");
  document.head.appendChild(css);

  var svg = function (d) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var SPK = svg("M5 9v6h4l5 4V5L9 9zM17 9a4 4 0 010 6"), STOP = svg("M7 7h10v10H7z"), LINK = svg("M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1"), REDO = svg("M20 11a8 8 0 10-2 6M20 5v6h-6"), XX = svg("M6 6l12 12M18 6L6 18"), WARN = svg("M12 4l9 16H3zM12 10v4M12 17v.5");
  var STAR = svg("M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z");
  // AI agent icon: robot mukh, antenna ar chhoto tara
  var AGENT = '<svg viewBox="0 0 48 48" aria-hidden="true">'
    + '<path style="fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round" d="M24 13V8"/><circle cx="24" cy="6.5" r="3" style="fill:#fff;stroke:none"/>'
    + '<rect x="3" y="22" width="5" height="11" rx="2.5" style="fill:#fff;stroke:none;opacity:.8"/><rect x="40" y="22" width="5" height="11" rx="2.5" style="fill:#fff;stroke:none;opacity:.8"/>'
    + '<rect x="8" y="13" width="32" height="29" rx="12" style="fill:#fff;stroke:none"/>'
    + '<rect x="12.5" y="19" width="23" height="16" rx="8" style="fill:#1e1b4b;stroke:none"/>'
    + '<circle cx="19" cy="26" r="2.7" style="fill:#67e8f9;stroke:none"/><circle cx="29" cy="26" r="2.7" style="fill:#67e8f9;stroke:none"/>'
    + '<path style="fill:none;stroke:#67e8f9;stroke-width:1.8;stroke-linecap:round" d="M21 30.8q3 2 6 0"/>'
    + '<path style="fill:#fff;stroke:none" d="M40 5l1.4 3.6L45 10l-3.6 1.4L40 15l-1.4-3.6L35 10l3.6-1.4z"/></svg>';
  var b = document.createElement("button"); b.id = "aib"; b.type = "button";
  b.innerHTML = '<i class="av">' + AGENT + "</i><span><b>AI Assistant</b><small>মুখে কথা বলুন বা লিখুন</small></span><em class=\"lv\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3\"/></svg>LIVE</em>";
  var p = document.createElement("div"); p.id = "aip"; p.hidden = true; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "AI Assistant");
  p.innerHTML = '<div id="aisd" hidden><nav><h3>আগের চ্যাট</h3><div id="aisl"></div></nav></div><header><button type="button" id="aim" aria-label="Chat history">' + svg("M4 7h16M4 12h16M4 17h10") + '</button><span class="t"><b>AI Assistant</b><small id="ags"></small></span>' +
   
    '<button type="button" id="ain" aria-label="New chat">' + svg("M12 5v14M5 12h14") + '</button><button type="button" id="aix" aria-label="Close">' + svg("M6 6l12 12M18 6L6 18") + "</button></header>" +
    '<div id="ail" aria-live="polite"></div>' +
    '<div id="ais"><button type="button">What are tomorrow’s classes?</button><button type="button">When is my next exam?</button><button type="button">Any new notices?</button><button type="button">Solve: 2x² − 5x + 3 = 0</button></div>' +
    '<form id="aif"><div id="aiprev" hidden><img alt="ছবি"><button type="button" aria-label="Remove image">×</button></div><div id="aibox"><textarea id="aiq" rows="1" maxlength="1000" placeholder="Message…"></textarea><button type="submit" aria-label="Send">' + svg("M12 19V5M6 11l6-6 6 6") + "</button></div></form>" +
    '<div id="aid">AI can make mistakes. The admin can see your questions. ছবিতে ব্যক্তিগত তথ্য দেবেন না।</div>';
  document.body.append(b, p);

  var $ = function (i) { return document.getElementById(i); }, busy = false, hist = [], chat = 0;
  var q = $("aiq"), log = $("ail"), send = $("aif").querySelector("button[type=submit]");
  // admin log er jonno: phone e save thaka roll (thakle), na thakle ekta random device number
  function myGroup() {
    try { return localStorage.getItem("cr_defgrp") || (who() || {}).g || ""; } catch (e) { return ""; }
  }
  // screen-e ekhon je group khola ache; user nije kichu na bachle "" (A1 dhore neoa hobe na)
  var tapped = false;
  document.addEventListener("click", function (e: any) { if (e.target.closest && e.target.closest(".g,.gpo")) tapped = true; }, true);
  function curGroup() {
    var on = document.querySelector(".g.on") as HTMLElement | null;
    return ((tapped || myGroup()) && on && on.dataset.g) || myGroup();
  }
  // kothar modhye bola group: "B1", "b 1", "বি ওয়ান"
  function spokenGroup(text: string) {
    var m = String(text || "").normalize("NFC").toUpperCase().match(new RegExp("(\\b[AB]|(?<![\\u0980-\\u09ff])(?:এ|বি))[\\s-]*([12১২]|ওয়ান|টু)(?![A-Z0-9০-৯])".normalize("NFC"), "g"));
    if (!m) return "";
    var last = m[m.length - 1];
    return (/^(A|এ)/.test(last) ? "A" : "B") + (/(1|১|ওয়ান)$/.test(last) ? "1" : "2");
  }
  function setGroup(g?: string) {
    var b = g ? document.querySelector('.g[data-g="' + g + '"]') as HTMLElement | null : null;
    if (b && !b.classList.contains("on")) b.click();
  }
  function who() {
    try { var u = JSON.parse(localStorage.getItem("cr_mem_u")); return u && u.r ? { g: u.g, r: u.r } : null; } catch (e) { return null; }
  }
  // login thakle AI nam dhore dakbe
  function myName() {
    try { var a = JSON.parse(localStorage.getItem("cr_acc")), u = a && a.user; return u ? String(u.nick || String(u.name || "").trim().split(/\s+/)[0]) : ""; } catch (e) { return ""; }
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
    t = t.replace(/\$\$?|\\[()\[\]]/g, "").replace(/\\sqrt\{([^{}]*)\}/g, "√($1)")
      .replace(/\\times/g, "×").replace(/\\div/g, "÷").replace(/\\pm/g, "±").replace(/\\pi/g, "π").replace(/\\(leq?|geq?|neq|approx|theta|alpha|beta|Delta|lambda|mu|sum|int|infty|to|rightarrow|therefore|circ|degree|angle)(?![a-zA-Z])/g, function (m, k) { return ({ le: "≤", leq: "≤", ge: "≥", geq: "≥", neq: "≠", approx: "≈", theta: "θ", alpha: "α", beta: "β", Delta: "Δ", lambda: "λ", mu: "μ", sum: "Σ", int: "∫", infty: "∞", to: "→", rightarrow: "→", therefore: "∴", circ: "°", degree: "°", angle: "∠" } as any)[k]; }).replace(/\^°/g, "°").replace(/\\cdot/g, "·");
    t = t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    var html = t.split("```").map(function (s, i) {
      if (i % 2) {
        // an svg drawing is shown as an image: scripts inside an image never run
        s = s.replace(/&lt;(!--[\s\S]*?--|\?xml[\s\S]*?\?|!DOCTYPE[\s\S]*?)&gt;/gi, "");
        if (/^(svg|xml)?\s*&lt;svg/.test(s)) {
          var v = s.replace(/^(svg|xml)?\s*/, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
          if (v.indexOf("</svg>") < 0) {
            var done = /^[\s\S]*(\/>|<\/(text|g|defs|marker)>|<svg[^>]*>|<g[^>]*>)/.exec(v);
            if (!done) return "<p>চিত্র আঁকা হচ্ছে…</p>";
            v = done[0];
            var opened = (v.match(/<(g|defs|marker)\b[^>]*>/g) || []).filter(function (t) { return t.slice(-2) !== "/>"; }), shut = (v.match(/<\/(g|defs|marker)>/g) || []).length;
            for (var n = opened.length - shut - 1; n >= 0; n--) v += "</" + /^<(\w+)/.exec(opened[n])![1] + ">";
            v += "</svg>";
          }
          if (v.indexOf("xmlns=") < 0) v = v.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
          // AI-er SVG-te &, < ba &nbsp; thakle chobi bhange: parser diye thik kora
          var el = new DOMParser().parseFromString(v, "text/html").querySelector("svg"); if (el) v = new XMLSerializer().serializeToString(el);
          v = v.replace(/<svg\b[^>]*>/, function (o) { return o + "<style>text{font-family:sans-serif}</style>"; });
          return '<img alt="চিত্র" style="display:block;width:100%;height:auto;margin:8px 0;background:#fff;border-radius:12px" src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(v) + '">';
        }
        return "<pre>" + s.replace(/^\w*\n/, "") + "</pre>";
      }
      // power, subscript ar vognangsho sundor kore
    s = s.replace(/\^\{([^{}]*)\}|\^(-?\d+|[a-z](?![a-z]))/g, function (m, a, b) { return "<sup>" + (a || b) + "</sup>"; }).replace(/_\{([^{}]*)\}/g, "<sub>$1</sub>");
    for (var k = 0; k < 2; k++) s = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '<span class="mfr"><span>$1</span><span>$2</span></span>');
    return s.replace(/(?:^[ \t]*\|.*\|[ \t]*(?:\n|$))+/gm, function (tb) {
          return '<div class="tb"><table>' + tb.trim().split("\n").filter(function (r) { return !/^[\s|:-]+$/.test(r); }).map(function (r) {
            return "<tr><td>" + r.trim().slice(1, -1).split("|").join("</td><td>") + "</td></tr>";
          }).join("") + "</table></div>";
        })
        .replace(/^[ \t]*(?:-{3,}|\*{3,}|_{3,})[ \t]*$/gm, "<hr>")
        .replace(/^#{1,4} +(.*)$/gm, "<h4>$1</h4>")
        .replace(/^[ \t]*[-*•] +(.*)$/gm, '<span class="li" data-b="•">$1</span>')
        .replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>")
        .replace(/(^|[\s(])\*([^*\s](?:[^*\n]*[^*\s])?)\*(?=$|[\s).,!?।:])/gm, "$1<i>$2</i>")
        .replace(/`([^`\n]+)`/g, "<code>$1</code>")
        .replace(/\n*(<\/?h4>|<hr>|<div class="tb">|<\/table><\/div>)\n*/g, "$1")
        .replace(/<\/span>\n(?=<span class="li")/g, "</span>")
        .replace(/<\/span>\n/g, "</span>");
    }).join("");
    // notice/homework er link ke chapar button banano (code block er vitore noy)
    return html.split(/(<pre>[\s\S]*?<\/pre>)/).map(function (s, i) {
      return i % 2 ? s : s.replace(/https:\/\/api\.class-routine\.jhbd\.dev\.cv\/api\/file\/[0-9a-f]{16}/g, function (u) {
        return '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + LINK + "ফাইল খুলুন</a>";
      }).replace(/\[([^\]\n]*)\]\((\/#(?:notice|hw)=[\w.%~-]+)\)|\/#(?:notice|hw)=[\w.%~-]*[\w%~-]/g, function (m, label, url) {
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
      if (v.me) mine(v.t, hist.length);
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
      var first = x.m.filter(function (v) { return v.me; })[0] || x.m[0];
      row.querySelector("b").textContent = (x.voice ? "🎙 " : "") + (first ? first.t : "Chat");
      row.querySelector("small").textContent = new Date(x.at).toLocaleString("bn-BD", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
      row.firstChild.onclick = function () { side(false); show(x); };
      row.lastChild.onclick = function () { store(chats().filter(function (v) { return v.id !== x.id; })); if (x.id === cur) reset(); side(true); };
      list.appendChild(row);
    });
  }
  function plain(t) { return t.replace(/(^|[^\u0980-\u09ff])(?:মোঃ|মো[:.])/g, "$1মোহাম্মদ ").replace(/\b(?:MD|Md)\b[.:]?(?=\s*[A-Z])/g, "Mohammad ").replace(/\[\[[A-Z]+\]\]/g, "").replace(/\*\*|```|^#{1,4} +/gm, "").replace(/\[([^\]]*)\]\(\/#[^)]*\)/g, "$1").trim(); }
  // ---- pore shonano ----
  var speaking = null;
  if (window.speechSynthesis) speechSynthesis.getVoices(); // voice list age theke load
  function hush() { if (window.speechSynthesis) speechSynthesis.cancel(); if (speaking) speaking.innerHTML = SPK + "শুনুন"; speaking = null; }
  function speak(x, t) {
    if (speaking === x) return hush();
    hush(); speaking = x; x.innerHTML = STOP + "থামান";
    var bn = /[\u0980-\u09ff]/.test(t), parts = plain(t).match(/[^।.!?\n]+[।.!?]?/g) || [];
    var all = speechSynthesis.getVoices();
    var voice = all.filter(function (v) { return /^bn/i.test(v.lang); })[0];
    if (bn && all.length && !voice) { hush(); x.textContent = "ফোনে বাংলা ভয়েস নেই"; return; }
    parts.forEach(function (part, i) {
      var u = new SpeechSynthesisUtterance(part); u.lang = bn ? "bn-BD" : "en-US";
      if (bn && voice) u.voice = voice;
      if (i === parts.length - 1) u.onend = function () { if (speaking === x) hush(); };
      u.onerror = function (e) { if (speaking === x && e.error !== "interrupted" && e.error !== "canceled") { hush(); x.textContent = "ভয়েস পাওয়া যায়নি"; } };
      speechSynthesis.speak(u);
    });
  }
  function mine(text: string, h: number, pics?: string[]) {
    var m: any = add(fmt(text), true), row: any = m.parentNode;
    if (pics && pics.length) {
      var wrap = document.createElement("div"); wrap.className = "aipics";
      pics.forEach(function (v) { var im = new Image(); im.src = "data:image/jpeg;base64," + v; im.alt = "ছবি"; im.onclick = function () { showPic(im.src); }; wrap.appendChild(im); });
      m.prepend(wrap);
    }
    var e = document.createElement("button"); e.type = "button"; e.className = "cp ed"; e.textContent = "✎ এডিট";
    e.onclick = function () { if (!busy) startEdit(row, h, text, pics || []); };
    m.appendChild(e);
  }
  function showPic(url: string) {
    var a = document.createElement("a"); a.href = url; a.download = "chobi.jpg"; a.textContent = "ডাউনলোড";
    a.style.cssText = "margin-top:12px;padding:9px 22px;border-radius:12px;background:#4f46e5;color:#fff;text-decoration:none;font-weight:700";
    viewPic(url, a);
  }
  // chat er chok chobi (PNG) kore namano; lomba lekha ghorer vitorei bhange
  function saveTable(tb: any, n: number) {
    penFont().then(function () {
      var c = document.createElement("canvas"), x = c.getContext("2d")!, font = "24px 'ShurjoWeb', sans-serif", pad = 14, lh = 34, max = 420;
      x.font = font;
      var rows: string[][] = Array.prototype.map.call(tb.rows, function (r: any) { return Array.prototype.map.call(r.cells, function (d: any) { return String(d.innerText).trim(); }); });
      var wid: number[] = [];
      rows.forEach(function (r) { r.forEach(function (v, i) { wid[i] = Math.max(wid[i] || 90, Math.min(max, x.measureText(v).width) + pad * 2); }); });
      var lines = rows.map(function (r) {
        return r.map(function (v, i) {
          var out: string[] = [], cur = "";
          v.split(/\s+/).forEach(function (word) { var t = cur ? cur + " " + word : word; if (cur && x.measureText(t).width > wid[i] - pad * 2) { out.push(cur); cur = word; } else cur = t; });
          out.push(cur); return out;
        });
      });
      var hs = lines.map(function (r) { return Math.max.apply(null, r.map(function (l) { return l.length; })) * lh + pad * 2; });
      c.width = wid.reduce(function (a, b) { return a + b; }, 0) + 40; c.height = hs.reduce(function (a, b) { return a + b; }, 0) + 40;
      x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.textBaseline = "middle";
      var y = 20;
      lines.forEach(function (r, ri) {
        var px = 20;
        wid.forEach(function (w, i) {
          x.fillStyle = ri === 0 ? "#fff" : ri % 2 ? "#fff" : "#f6f6ff"; x.fillRect(px, y, w, hs[ri]);
          x.strokeStyle = "#c7caf8"; x.strokeRect(px, y, w, hs[ri]);
          x.fillStyle = "#0f172a"; x.font = (ri === 0 ? "700 " : "") + font;
          (r[i] || []).forEach(function (l, li) { x.fillText(l, px + pad, y + pad + lh * li + lh / 2, w - pad * 2); });
          px += w;
        });
        y += hs[ri];
      });
      var a = document.createElement("a"); a.href = c.toDataURL("image/png"); a.download = "chok-" + n + ".png"; document.body.appendChild(a); a.click(); a.remove();
    });
  }
  function tools(box, t) {
    function mk(label, fn) { var x = document.createElement("button"); x.type = "button"; x.className = "cp"; x.innerHTML = label; x.onclick = function () { fn(x); }; box.appendChild(x); }
    Array.prototype.forEach.call(box.parentNode ? box.parentNode.querySelectorAll("table") : [], function (tb: any, i: number, all: any) {
      mk(svg("M12 4v11M7 10l5 5 5-5M5 20h14") + "ছক ডাউনলোড" + (all.length > 1 ? " " + (i + 1) : ""), function () { saveTable(tb, i + 1); });
    });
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
    if (off && off.kind === "event") return head + (bn ? "ক্লাস হবে না, তবে কলেজ খোলা। " : "No classes, but the college is open. ") + (off.reason || "") + note;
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
    hush(); cur = null; chat++; hist = []; setBusy(false); endEdit(); log.innerHTML = ""; $("ais").hidden = false;
    var hi = add("<b>Hi, I’m your AI Assistant.</b>\nAsk me about classes, exams, notices, students or your studies. You can write in English or Bangla.");
    var c = document.createElement("button"); c.type = "button"; c.className = "lvc";
    c.innerHTML = "<i>" + svg("M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3") + "</i><span><b>লাইভ কথা বলুন</b><small>টাইপ না করে মুখে প্রশ্ন করুন, AI মুখে উত্তর দেবে</small></span>";
    c.onclick = function () { talk.click(); };
    hi.appendChild(c);
  }
  function grow() { q.style.height = "auto"; q.style.height = q.scrollHeight + 2 + "px"; sync(); }
  // lekha / chobi thakle Send, na thakle voice button
  function sync() { var b = $("aibox"); if (b) b.classList.toggle("has", busy || !!q.value.trim() || !!(photos && photos.length)); }
  // Retry: ager uttor muche eki proshno abar pathano
  function actions(w) { var d = document.createElement("div"); d.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;white-space:normal"; w.appendChild(d); return d; }
  // 👍 / 👎 : admin bhul uttor dekhte pare
  function rating(box, question, answer) {
    var made = [];
    [[1, "👍"], [-1, "👎"]].forEach(function (o) {
      var x = document.createElement("button"); x.type = "button"; x.className = "cp"; x.textContent = o[1];
      x.setAttribute("aria-label", o[0] > 0 ? "Good answer" : "Wrong answer");
      x.onclick = function () {
        made.forEach(function (b) { b.disabled = true; if (b !== x) b.style.opacity = ".35"; });
        fetch("/api/rate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ v: o[0], q: question, a: answer }) }).catch(function () {});
      };
      made.push(x); box.appendChild(x);
    });
  }
  function retry(box, w, text, h0, img) {
    var x = document.createElement("button"); x.type = "button"; x.className = "cp rt"; x.innerHTML = REDO + "Retry";
    x.onclick = function () { if (busy) return; hist.length = h0; w.parentNode.remove(); ask(text, true, img); };
    box.appendChild(x);
  }
  // puron kora chok notun chobi hisebe aka hoy; "~" diye shuru = AI er bosano (nil)
  // site er nijer Shurjo font; na pele 4s por sadharon font ei lekha hobe
  function penFont() {
    var wait = (document as any).fonts.load("32px 'ShurjoWeb'", "অআক abc 123");
    return Promise.race([wait, new Promise(function (ok) { setTimeout(ok, 4000); })]).catch(function () {});
  }
  function tableImage(t: any) {
    var c = document.createElement("canvas"), x = c.getContext("2d"), font = "24px 'ShurjoWeb', sans-serif", pad = 20, lh = 36;
    var val = function (s: string) { return s.replace(/^~/, ""); };
    // header e pashapashi eki lekha = jora ghor
    var span = function (r: number, i: number) { var n = 1; if (r < t.head && t.rows[r][i]) while (t.rows[r][i + n] === t.rows[r][i]) n++; return n; };
    x.font = font;
    var widths: number[] = t.rows[0].map(function (_: any, i: number) {
      var w = 70;
      t.rows.forEach(function (row: string[], r: number) { if (r >= t.head || (span(r, i) === 1 && row[i - 1] !== row[i])) w = Math.max(w, x.measureText(val(row[i])).width * (r < t.head ? 1.1 : 1) + pad * 2); });
      return Math.ceil(Math.min(w, 320));
    });
    var wrap = function (s: string, w: number) {
      var lines = [""];
      s.split(/\s+/).forEach(function (word) {
        var i = lines.length - 1, next = lines[i] ? lines[i] + " " + word : word;
        if (lines[i] && x.measureText(next).width > w - pad) lines.push(word); else lines[i] = next;
      });
      return lines;
    };
    var sum = function (a: number[]) { return a.reduce(function (p, n) { return p + n; }, 0); };
    var cells = t.rows.map(function (row: string[], r: number) {
      var out: any[] = [];
      for (var i = 0; i < row.length; ) { var n = span(r, i), w = sum(widths.slice(i, i + n)); var same = function (a: number) { return a >= 0 && a < t.head && r < t.head && t.rows[a][i] === row[i] && span(a, i) === n; };
        var down = 1; while (same(r + down)) down++;
        out.push({ skip: same(r - 1), down: down, w: w, lines: wrap(val(row[i]), w), mine: row[i].charAt(0) === "~" }); i += n; }
      return out;
    });
    var heights: number[] = cells.map(function (row: any[]) { return Math.max.apply(null, row.map(function (k) { return k.skip || k.down > 1 ? 1 : k.lines.length; })) * lh + pad; });
    var top = t.title ? 88 : 24;
    x.font = "700 30px 'ShurjoWeb', sans-serif";
    c.width = Math.ceil(Math.max(sum(widths) + 48, t.title ? x.measureText(t.title).width + 48 : 0)); c.height = sum(heights) + top + 24;
    x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
    x.font = font; x.textAlign = "center"; x.textBaseline = "middle"; x.strokeStyle = "#d8d5f0"; x.lineWidth = 1.5;
    var soft = x.createLinearGradient(0, 0, c.width, 0); soft.addColorStop(0, "#dfe7ff"); soft.addColorStop(0.5, "#f1e4ff"); soft.addColorStop(1, "#ffe3ee");
    var ink = x.createLinearGradient(c.width * 0.25, 0, c.width * 0.75, 0); ink.addColorStop(0, "#4338ca"); ink.addColorStop(0.55, "#7e22ce"); ink.addColorStop(1, "#be185d");
    if (t.title) { x.fillStyle = ink; x.font = "700 30px 'ShurjoWeb', sans-serif"; x.fillText(t.title, c.width / 2, 48); }
    var y = top;
    cells.forEach(function (row: any[], r: number) {
      var left = (c.width - sum(widths)) / 2, h = heights[r];
      row.forEach(function (k) {
        if (k.skip) { left += k.w; return; }
        var h = sum(heights.slice(r, r + k.down));
        if (r < t.head) { x.fillStyle = soft; x.fillRect(left, y, k.w, h); }
        x.strokeRect(left, y, k.w, h);
        x.fillStyle = k.mine ? "#1d4ed8" : "#111827"; x.font = (r < t.head ? "700 " : "") + font;
        k.lines.forEach(function (s: string, i: number) { x.fillText(s, left + k.w / 2, y + h / 2 + (i - (k.lines.length - 1) / 2) * lh, k.w - 6); });
        left += k.w;
      });
      y += h;
    });
    return c.toDataURL("image/png");
  }
  // download er age boro kore dekha: popup
  function viewPic(url: string, link: HTMLElement) {
    var box = document.createElement("div"), pic = new Image(), x = document.createElement("button"), dl = link.cloneNode(true) as HTMLElement;
    box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "ছবি");
    box.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:radial-gradient(120% 70% at 0% 0%,#c3d4ff 0,transparent 60%),radial-gradient(110% 70% at 100% 0%,#efc9ff 0,transparent 60%),radial-gradient(120% 80% at 100% 100%,#ffd3c4 0,transparent 60%),radial-gradient(110% 80% at 0% 100%,#c2f1ea 0,transparent 60%),#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:64px 12px 16px;box-sizing:border-box";
    x.type = "button"; x.textContent = "✕"; x.setAttribute("aria-label", "বন্ধ করুন");
    x.style.cssText = "position:absolute;top:14px;right:14px;width:42px;height:42px;border-radius:50%;border:1px solid #e5e7eb;background:#fff;color:#111827;font-size:18px;cursor:pointer";
    // chobite chap dile zoom, abar dile chhoto
    pic.src = url; pic.alt = "পূরণ করা ছক";
    var wrap = document.createElement("div"); wrap.style.cssText = "max-width:100%;min-height:0;overflow:auto;background:#fff;border-radius:12px;box-shadow:0 18px 44px -18px rgba(124,58,237,.45)";
    var fit = "display:block;max-width:100%;max-height:70vh;margin:auto;border-radius:8px;cursor:zoom-in", big = false;
    pic.style.cssText = fit;
    pic.onclick = function () { big = !big; pic.style.cssText = big ? "display:block;max-width:none;width:" + pic.naturalWidth + "px;cursor:zoom-out" : fit; };
    var close = function () { box.remove(); document.removeEventListener("keydown", esc); };
    var esc = function (e: KeyboardEvent) { if (e.key === "Escape") close(); };
    x.onclick = close; box.onclick = function (e) { if (e.target === box) close(); };
    document.addEventListener("keydown", esc);
    dl.style.margin = "16px 0 0"; wrap.append(pic); box.append(x, wrap, dl); document.body.append(box);
  }
  function drawTables(into, tables: any[]) {
    penFont().then(function () {
      tables.forEach(function (t, n) {
        var url = tableImage(t);
        var pic = new Image(); pic.src = url; pic.alt = "পূরণ করা ছক"; pic.style.cssText = "display:block;width:100%;height:auto";
        var card = document.createElement("div"), head = document.createElement("div"), frame = document.createElement("div");
        card.style.cssText = "width:520px;max-width:100%;margin:12px 0 4px;background:radial-gradient(120% 70% at 0% 0%,#c3d4ff 0,transparent 60%),radial-gradient(110% 70% at 100% 0%,#efc9ff 0,transparent 60%),radial-gradient(120% 80% at 100% 100%,#ffd3c4 0,transparent 60%),radial-gradient(110% 80% at 0% 100%,#c2f1ea 0,transparent 60%),#fff;border:1px solid rgba(255,255,255,.9);border-radius:14px;overflow:hidden;white-space:normal;box-shadow:0 0 0 1px rgba(124,108,230,.16),0 14px 34px -14px rgba(124,58,237,.40)";
        head.style.cssText = "display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 12px;padding:13px 16px 9px;font-size:13px;line-height:1.5;color:#111827";
        head.innerHTML = '<b>পূরণ করা ছক' + (tables.length > 1 ? " " + (n + 1) : "") + '</b><span style="font-size:11.5px;color:#6b7280"><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#1d4ed8;margin-right:5px"></i>নীল = AI-এর বসানো</span>';
        frame.style.cssText = "margin:0 10px 12px;padding:4px;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 4px 16px -8px rgba(79,70,229,.28)";
        var a = document.createElement("a"); a.href = url; a.download = "chok-" + (n + 1) + ".png"; a.style.cssText = "display:flex;align-items:center;justify-content:center;gap:8px;margin:0 10px 10px;padding:12px 20px;border-radius:10px;background:linear-gradient(100deg,#4f46e5,#9333ea 55%,#db2777);box-shadow:0 8px 20px -8px rgba(147,51,234,.65);color:#fff;font-weight:700;font-size:14px;line-height:1.4;text-decoration:none";
        a.innerHTML = svg("M12 4v11M7 10l5 5 5-5M5 20h14") + "<span>ছবি ডাউনলোড করুন</span>";
        pic.style.cursor = "zoom-in"; pic.title = "বড় করে দেখতে চাপ দিন";
        pic.onclick = function () { viewPic(url, a); };
        frame.appendChild(pic); card.append(head, frame, a); into.append(card);
      });
      log.scrollTop = log.scrollHeight;
    });
  }
  // shesh pathano chobi: porer koyekta message er sathe abar jay, jate oi niye kotha bola jay
  var last: any = null;
  // uttor cholar somoy send button-i stop button
  var sendIcon = "", stopNow: any = null;
  function setBusy(on: boolean) {
    if (!sendIcon) sendIcon = send.innerHTML;
    busy = on; send.disabled = false;
    send.classList.toggle("stop", on); send.innerHTML = on ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>' : sendIcon;
    send.setAttribute("aria-label", on ? "থামান" : "Send");
    sync();
    send.onclick = on ? function (e: any) { e.preventDefault(); if (stopNow) stopNow(); } : null;
  }
  function ask(text, again, img, pics?: string[]) {
    text = text.trim(); if (img && !text) text = "এই ছবিটা বুঝিয়ে দাও।"; if (!text || busy) return;
    unpick(); log.querySelectorAll(".rt").forEach(function (x) { x.remove(); }); var h0 = hist.length; var id = chat; hush();
    var quick = img ? null : instant(text);
    if (quick) {
      q.value = ""; grow(); $("ais").hidden = true; if (!again) mine(text, h0);
      var m = add(fmt(quick)); tools(actions(m), quick); hist.push({ me: 1, t: text }, { t: quick }); keep(text, quick); return;
    }
    if (img) last = { img: img, chat: id, left: 5 };
    var old = !img && last && last.chat === id && last.left > 0 ? (last.left--, last.img) : "";
    setBusy(true); q.value = ""; grow(); $("ais").hidden = true;
    if (!again) mine(text, h0, pics || (img ? [img] : []));
    var w = add('<span class="aidot"></span><span class="aidot"></span><span class="aidot"></span>');
    var got = "", cut = false, done = false, tables: any = null, stopped = false;
    // opekkha: ki hocche janano, thamano button, 40s por nije theme jabe
    var ctl = new AbortController(), idle = 0;
    function alive() { clearTimeout(idle); idle = setTimeout(function () { ctl.abort(); }, 40000); }
    function status(t) {
      if (stopped || got || id !== chat || !busy) return;
      w.innerHTML = '<span class="aidot"></span><span class="aidot"></span><span class="aidot"></span> <small></small> <button type="button" class="cp">' + XX + 'থামান</button>';
      w.querySelector("small").textContent = t;
      w.querySelector("button").onclick = function () { ctl.abort(); };
    }
    var s1 = setTimeout(function () { status("তথ্য খুঁজছি…"); }, 1500), s2 = setTimeout(function () { status("আর একটু, উত্তর সাজাচ্ছি…"); }, 6000);
    alive();
    stopNow = function () {
      if (stopped || id !== chat) return;
      stopped = true; ctl.abort(); clearTimeout(tm); clearTimeout(idle); clearTimeout(s1); clearTimeout(s2);
      // jotota lekha dekha geche totota-i thake
      var part = clean(got.slice(0, shown)).replace(/\s*\[\[A[A-Z\]]*/, "");
      setBusy(false);
      if (part) { w.innerHTML = fmt(part); var said = img ? "[ছবি] " + text : text; hist.push({ me: 1, t: said }, { t: part }); keep(said, part); }
      else w.textContent = "থামানো হয়েছে।";
      var box = actions(w); if (part) tools(box, part); retry(box, w, text, h0, img);
    };
    // [[GROUPS]] marker ta user ke dekhano hobe na (adha asha obosthay-o)
    function clean(s) { return s.replace(/\s*\[(\[(G(R(O(U(P(S(\]\]?)?)?)?)?)?)?)?)?$/, "").trim(); }
    // typing effect: lekha ekbare ashle-o ektu ektu kore dekhabe
    var shown = 0, tm = 0, after = null;
    function tick() {
      tm = 0; if (id !== chat || stopped) return;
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
        return r.json().then(function (j) { got = j.a || ""; done = !!j.a; tables = j.tables; if (!got) w.innerHTML = fmt(j.error || "Something went wrong."); else paint(); });
      var reader = r.body.getReader(), dec = new TextDecoder(), buf = "";
      return reader.read().then(function step(x) {
        if (id !== chat || stopped) return reader.cancel();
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
    fetch("/api/ask", { signal: ctl.signal, method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q: text, h: hist.slice(-4), s: 1, who: who(), d: dev(), img: img || old || undefined, follow: old ? true : undefined, g: myGroup(), n: myName() }) })
      .then(read)
      .catch(function () {
        if (id !== chat || stopped) return;
        if (got) { got += "\n\n(সংযোগ কেটে গেছে, উত্তরটা অসম্পূর্ণ।)"; paint(); done = false; }
        else w.textContent = ctl.signal.aborted ? "থেমে গেছে। আবার চেষ্টা করুন।" : "Please check your internet connection and try again.";
      })
      .then(function () {
        clearTimeout(idle); clearTimeout(s1); clearTimeout(s2);
        if (id !== chat || stopped) return;
        
        setTimeout(quota, 1200);
        if (!got) { setBusy(false); retry(actions(w), w, text, h0, img); return; }
        if (cut) { got += "\n\n(উত্তরটা বড় হওয়ায় শেষ হয়নি। \"বাকিটা দাও\" লিখুন।)"; paint(); }
        else if (!done) { got += "\n\n(উত্তরটা অসম্পূর্ণ থাকতে পারে।)"; paint(); }
        // lekha shesh howar por button gulo ashbe
        after = function () {
        setBusy(false);
        var said = img ? "[ছবি] " + text : text;
        hist.push({ me: 1, t: said }, { t: tables ? got + "\n" + JSON.stringify(tables).slice(0, 2900) : got });
        if (got.indexOf("[[GROUPS]]") >= 0) { pick(w); return; }
        var full = got; keep(said, full);
        if (got.indexOf("[[ALERT]]") >= 0) { w.classList.add("alert"); scare(); }
        var box = actions(w); tools(box, full); retry(box, w, text, h0, img); rating(box, said, full);
        phones(w, full);
        if (tables) drawTables(w, tables);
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
  $("aif").onsubmit = function (e) { e.preventDefault(); submit(); };
  $("ais").onclick = function (e) { var x = e.target.closest("button"); if (x) ask(x.textContent); };
  q.oninput = grow;
  q.onkeydown = function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); } };
  reset();
  if (chats().length) show(chats()[0]);
  // ---- chobi: phone ei choto kore pathano hoy (token ar data bache) ----
  var photos: string[] = [], loading: any = Promise.resolve(), sending = false, pick2 = document.createElement("input"), cam = document.createElement("button");
  pick2.type = "file"; pick2.multiple = true; pick2.accept = "image/*"; pick2.hidden = true;
  cam.type = "button"; cam.id = "aiplus"; cam.setAttribute("aria-label", "আরও অপশন"); cam.setAttribute("aria-expanded", "false"); cam.innerHTML = svg("M12 5v14M5 12h14");
  $("aibox").insertBefore(cam, q); $("aif").appendChild(pick2);
      function drawPrev() {
      var pv = $("aiprev"); pv.innerHTML = ""; pv.hidden = !photos.length;
      photos.forEach(function (v, i) {
        var sp = document.createElement("span"), im = new Image(), x = document.createElement("button");
        im.src = "data:image/jpeg;base64," + v; im.alt = "ছবি " + (i + 1); im.onclick = function () { showPic(im.src); };
        x.type = "button"; x.textContent = "✕"; x.setAttribute("aria-label", "ছবি বাদ দিন");
        x.onclick = function () { photos.splice(i, 1); drawPrev(); };
        sp.append(im, x); pv.appendChild(sp);
      });
      sync();
      q.placeholder = photos.length ? "প্রশ্ন লিখুন…" : "Message…";
    }
    var editBar = document.createElement("div"), editing: any = null;
    editBar.id = "aiedit"; editBar.hidden = true; editBar.innerHTML = '<span>মেসেজ এডিট করছেন</span><button type="button">বাতিল</button>';
    $("aif").prepend(editBar);
    editBar.querySelector("button")!.onclick = function () { endEdit(); photos = []; drawPrev(); q.value = ""; grow(); };
      function shrink(raw: any, size: number): Promise<string> {
      return (window as any).crHeic(raw).then(function (f: File) { return new Promise<string>(function (ok, no) {
        var url = URL.createObjectURL(f), im = new Image();
        im.onload = function () {
          var out = "";
          do {
            var k = Math.min(1, size / Math.max(im.width, im.height)), c = document.createElement("canvas");
            c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k));
            var x = c.getContext("2d")!; x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
            out = c.toDataURL("image/jpeg", 0.75).split(",")[1]; size = Math.round(size * 0.75);
          } while (out.length > 500000 && size > 300);
          URL.revokeObjectURL(url); ok(out);
        };
        im.onerror = function () { URL.revokeObjectURL(url); no(); };
        im.src = url;
      }); });
    }
    function addFiles(files: any[]) {
      files.forEach(function (f) {
        loading = loading.then(function () {
          if (photos.length >= 4) { q.placeholder = "একবারে সর্বোচ্চ ৪টি ছবি"; return; }
          return shrink(f, 1280).then(function (v) { photos.push(v); drawPrev(); }, function () { q.placeholder = "ছবিটা খোলা গেল না"; });
        });
      });
    }
    pick2.onchange = function () { var fs = Array.prototype.slice.call(pick2.files); pick2.value = ""; addFiles(fs); };
    q.addEventListener("paste", function (e: any) {
      var fs: any[] = [];
      Array.prototype.forEach.call((e.clipboardData && e.clipboardData.items) || [], function (it: any) { if (/^image\//.test(it.type)) { var f = it.getAsFile(); if (f) fs.push(f); } });
      if (fs.length) { e.preventDefault(); addFiles(fs); }
    });
    // server ekbare ekta chobi ney: tai onek chobi number diye ekta chobite jora hoy
    function join(list: string[]) {
      if (list.length < 2) return Promise.resolve(list[0] || "");
      return Promise.all(list.map(function (v) { var im = new Image(); im.src = "data:image/jpeg;base64," + v; return im.decode().then(function () { return im; }); })).then(function (ims) {
        var cols = ims.length > 2 ? 2 : 1, cw = 900, rows: number[] = [], out = "", k = 1;
        ims.forEach(function (im, i) { var r = Math.floor(i / cols); rows[r] = Math.max(rows[r] || 0, Math.round(im.height * cw / im.width)); });
        do {
          var c = document.createElement("canvas"); c.width = Math.round(cw * cols * k); c.height = Math.round(rows.reduce(function (a, b) { return a + b; }, 0) * k);
          var x = c.getContext("2d")!; x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.scale(k, k);
          ims.forEach(function (im, i) {
            var r = Math.floor(i / cols), px = (i % cols) * cw, py = rows.slice(0, r).reduce(function (a, b) { return a + b; }, 0);
            x.drawImage(im, px, py, cw, im.height * cw / im.width);
            x.fillStyle = "#111"; x.fillRect(px, py, 56, 56); x.fillStyle = "#fff"; x.font = "700 36px sans-serif"; x.fillText(String(i + 1), px + 17, py + 41);
          });
          out = c.toDataURL("image/jpeg", 0.72).split(",")[1]; k *= 0.8;
        } while (out.length > 500000 && k > 0.2);
        return out;
      });
    }
    function endEdit() { editing = null; if (editBar) editBar.hidden = true; }
    function startEdit(row: any, h: number, text: string, pics: string[]) {
      editing = { row: row, h: h }; editBar.hidden = false; photos = pics.slice(); drawPrev(); q.value = text; grow(); q.focus();
    }
    // edit kora message theke porer shob muche notun kore pathano
    function applyEdit() {
      if (!editing) return;
      var n = hist.length - editing.h;
      if (n > 0) { var a = chats(), c = a.filter(function (v: any) { return v.id === cur; })[0]; if (c) { c.m = c.m.slice(0, Math.max(0, c.m.length - n)); store(a); } hist.length = editing.h; }
      while (editing.row.nextSibling) editing.row.nextSibling.remove();
      editing.row.remove(); last = null; endEdit();
    }
// ---- live kotha (Gemini Live API) ----
  var live: any = null, talk = document.createElement("button"), box = document.createElement("div");
  talk.type = "button"; talk.id = "ailb"; talk.setAttribute("aria-label", "AI-কে কল দিন"); talk.title = "AI-কে কল দিন";
  talk.innerHTML = svg("M4 10v4M9.33 5v14M14.67 8v8M20 10v4");
  $("aibox").appendChild(talk);
  // + menu: chobi upload ar call
  var menu = document.createElement("div"); menu.id = "aimenu"; menu.hidden = true;
  function item(icon: string, label: string, run: () => void) {
    var b = document.createElement("button"); b.type = "button"; b.innerHTML = svg(icon) + "<span>" + label + "</span>";
    b.onclick = function () { openMenu(false); run(); }; menu.appendChild(b);
  }
  function openMenu(on: boolean) { menu.hidden = !on; cam.setAttribute("aria-expanded", String(on)); }
  item("M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 100-7 3.5 3.5 0 000 7z", "ছবি আপলোড", function () { pick2.click(); });
  item("M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.1-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z", "AI-কে কল দিন", function () { talk.click(); });
  $("aibox").appendChild(menu);
  cam.onclick = function () { openMenu(menu.hidden); };
  document.addEventListener("click", function (e: any) { if (!menu.hidden && !cam.contains(e.target) && !menu.contains(e.target)) openMenu(false); });
  var ui = document.createElement("style"), X = "html body #aip#aip #aif #aibox";
  ui.textContent = [
    X + "{position:relative;align-items:flex-end;border-radius:28px!important}" + X + " #aiq{order:1}" + X + " button[type=submit]," + X + " #ailb{order:2}",
    X + ">button{width:40px;height:40px;flex:none;padding:0;border-radius:50%!important;animation:none}",
    X + " #ailb," + X + " button[type=submit]:not(.stop){background:#0d0d0d!important;color:#fff!important;border:0!important}",
    X + " #ailb{justify-content:center;gap:0}" + X + " #ailb svg{width:22px;height:22px;flex:none;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round}" + X + " button[type=submit]:not(.stop) svg{stroke:#fff}",
    X + " button[type=submit]," + X + ".has #ailb{display:none}" + X + ".has button[type=submit]{display:grid}",
    X + " #aimenu{position:absolute;left:0;bottom:calc(100% + 8px);min-width:210px;padding:6px;background:#fff;border:1px solid #e5e7ef;border-radius:18px;box-shadow:0 12px 32px rgba(15,23,42,.18);z-index:6}" + X + " #aimenu[hidden]{display:none}",
    X + " #aimenu button{display:flex;align-items:center;justify-content:flex-start;gap:12px;width:100%;height:46px;padding:0 12px;font-size:15px;color:#0f172a;white-space:nowrap}",
  ].join("");
  document.head.appendChild(ui);
  sync();
  box.hidden = true; box.id = "ailv";
  var css = document.createElement("style");
  css.textContent = [
    "#ailv{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;padding:20px 20px calc(18px + env(safe-area-inset-bottom,0px));color:#fff;background:radial-gradient(circle at 50% 28%,#3730a3,#17143f 62%,#0f0d2b)}#ailv[hidden]{display:none}",
    "#ailv .hd{width:100%;display:flex;justify-content:space-between}#ailv .hd span{color:#b9b8e8}",
    "#ailv .orb{position:relative;width:min(230px,28vh);aspect-ratio:1;flex:none;margin:4vh 0 10px;display:grid;place-items:center}",
    "#ailv .orb i{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(165,180,252,.22);animation:ailvr 2.6s ease-in-out infinite}#ailv .orb i+i{inset:10%;border-color:rgba(165,180,252,.4);animation-delay:.4s}",
    "#ailv .orb em{width:62%;height:62%;border-radius:50%;background:radial-gradient(circle at 35% 30%,#e0f2fe,#60a5fa 35%,#6d28d9 85%);box-shadow:0 0 70px 14px rgba(99,102,241,.65);animation:ailvo 2.6s ease-in-out infinite}",
    "#ailv.sp .orb em{background:radial-gradient(circle at 35% 30%,#fff1f9,#f472b6 35%,#6d28d9 85%);box-shadow:0 0 80px 20px rgba(217,70,239,.55);animation-duration:.9s}",
    "#ailv h3{margin:0;font-size:23px;text-align:center;color:#fff}",
    "#ailv .wv{height:52px;flex:none;display:flex;align-items:center;gap:5px;margin:6px 0}#ailv .wv s{width:5px;height:8px;border-radius:4px;background:#a5b4fc;animation:ailvw 1.1s ease-in-out infinite}#ailv.sp .wv s{background:#f0abfc;animation-duration:.6s}#ailv.off .wv s,#ailv.off .orb *{animation:none}",
    "#ailv .cc{flex:1;min-height:0;width:100%;overflow:auto;display:flex;flex-direction:column;gap:9px;margin-bottom:16px;line-height:1.5}#ailv .cc div{padding:9px 13px;border-radius:16px;max-width:86%;align-self:flex-start;background:rgba(255,255,255,.1)}#ailv .cc div:first-child{margin-top:auto}#ailv .cc div.me{align-self:flex-end;background:#4f46e5}#ailv .cc.no{visibility:hidden}",
    "#ailv nav{display:flex;gap:26px;align-items:center}#ailv nav button{width:56px;height:56px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;background:rgba(255,255,255,.12);cursor:pointer}#ailv nav button.end{width:68px;height:68px;background:#e11d48}#ailv nav button[aria-pressed=true]{background:#fff}#ailv nav button[aria-pressed=true] svg{stroke:#17143f}#ailv nav svg{width:26px;height:26px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round}",
    "#ailv .hush{display:none;flex:none;margin:0 0 10px;padding:9px 22px;border-radius:99px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.14);color:#fff;font-size:14px;font-weight:700;cursor:pointer}#ailv.sp .hush{display:block}",
    "@keyframes ailvo{50%{transform:scale(1.1)}}@keyframes ailvr{50%{transform:scale(1.05);opacity:.55}}@keyframes ailvw{50%{height:36px}}@media(prefers-reduced-motion:reduce){#ailv *{animation:none!important}}"
  ].join("");
  document.head.appendChild(css);
  var bars = ""; for (var k = 0; k < 13; k++) bars += '<s style="animation-delay:-' + ((k * 7) % 11) / 10 + 's"></s>';
  box.innerHTML = '<div class="hd"><b>ক্লাস সহায়ক</b><span></span></div><div class="orb"><i></i><i></i><em></em></div><h3 role="status"></h3><div class="wv">' + bars + '</div><div class="cc"></div><button type="button" class="hush">থামুন</button><nav>' +
    '<button type="button" aria-label="মাইক বন্ধ করুন" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3"/></svg></button><button type="button" class="end" aria-label="কল কাটুন" title="End call"><svg viewBox="0 0 24 24"><path transform="rotate(135 12 12)" d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.1-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/></svg></button><button type="button" aria-label="লেখা লুকান" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg></button></nav>';
  p.appendChild(box);
  var state = box.querySelector("h3")!, words = box.querySelector(".cc")!, clock = box.querySelector(".hd span")!;
  var btn3 = box.querySelectorAll("nav button"), mute = btn3[0] as HTMLElement, cap = btn3[2] as HTMLElement;
  function mode(c: string, t: string) { box.className = song ? c + " song" : c; state.textContent = song ? (song.paused ? "গান থামানো আছে" : song.listen ? "শুনছি… এখন বলুন" : "গান চলছে") : t; }
  // AI-er kotha sathe sathe thamano; baki audio o fele dewa hoy
  function quiet(me: any) {
    me.drop = me.gen; me.loud = 0;
    me.out.forEach(function (s: any) { s.onended = null; s.stop(); }); me.out = []; me.at = 0; level(0); idle(me);
  }
  (box.querySelector(".hush") as HTMLElement).onclick = function () { if (live) quiet(live); };
  function idle(me: any) { if (me.muted) mode("off", "মাইক বন্ধ আছে"); else mode("", "শুনছি…"); }
  function press(b: HTMLElement) { var on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", String(on)); return on; }
  mute.onclick = function () {
    if (!live || !live.node) return;
    var me = live; me.muted = press(mute);
    if (me.muted) quiet(me); else if (!me.out.length) idle(me);
    say(me.muted ? "মাইক বন্ধ করা হলো" : "মাইক চালু হয়েছে, বলুন, শুনছি");
  };
  cap.onclick = function () { var off = press(cap); words.classList.toggle("no", off); say(off ? "লেখা লুকানো হলো" : "লেখা দেখানো হলো"); };
  // kotha admin panel er jonno joma
  // notun/bodlano line gulo tukro kore pathay (keepalive er 64KB simar modhye)
  // ei call-er sob kotha ar screen note; chat list-e joma hoy
  var vlog: any[] = [], vid = "";
  // bolar sathe sathe ek ek ta shobdo, niche auto scroll
  function typeCap(el: any, t: string) {
    el._full = (el._full || "") + t;
    if (el._tm) return;
    el._tm = setInterval(function () {
      var w = el._full.match(/\s*\S+\s*/g) || [], n = el._n || 0;
      var near = words.scrollHeight - words.scrollTop - words.clientHeight < 80;
      el._n = n = Math.min(w.length, n + Math.max(1, Math.ceil((w.length - n) / 12)));
      el.textContent = w.slice(0, n).join("");
      if (near) words.scrollTop = words.scrollHeight;
      if (n >= w.length) { clearInterval(el._tm); el._tm = 0; }
    }, 110);
  }
  function saveChat() {
    if (!vid || !vlog.some(function (v) { return v.me || v.note; })) return;
    var m = vlog.filter(function (v) { return v.t.trim(); }).map(function (v) { return { me: v.me, t: v.t.trim() }; }).slice(-100);
    store([{ id: vid, at: Date.now(), voice: 1, m: m } as any].concat(chats().filter(function (v) { return v.id !== vid; })));
  }
  function saveLive(l: any) {
    if (!l || !l.sid) return;
    saveChat();
    var i = 0, max = Math.min(l.turns.length, 300);
    while (i < max && l.kept[i] === l.turns[i].t.length) i++;
    while (i < max) {
      (function (from) {
        var part: any[] = [], size = 0;
        while (i < max && part.length < 20 && size < 6000) {
          var v = l.turns[i], t = v.t.slice(0, 1500);
          part.push({ me: v.me, t: t }); size += t.length; l.kept[i++] = v.t.length;
        }
        var redo = function () { l.kept.length = Math.min(l.kept.length, from); };
        fetch("/api/voicelog", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sid: l.sid, from: from, turns: part }) }).then(function (r) { if (!r.ok) redo(); }).catch(redo);
      })(i);
    }
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) saveLive(live); });
  // server ke janay call cholche / shesh, eta diye somoy gona hoy
  function beat(l: any, end?: number) {
    if (!l || !l.sid) return;
    fetch("/api/voicelog", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sid: l.sid, beat: 1, end: end || 0 }) }).catch(function () {});
  }
  window.addEventListener("pagehide", function () { saveLive(live); beat(live, 1); if (live) endLive(); });
  // while a page is open the voice screen becomes a small bar at the bottom
  function mini(on: boolean) {
    p.classList.toggle("mini", on);
    document.body.classList.toggle("aimini", on);
  }
  function showScreen(name: string, date?: string, group?: string) {
    var open: any = { routine: "go", weekly_routine: "wkd", main_routine: "mro", exam: "exo", homework: "hwo", notices: "nto", teachers: "tco", numbers: "sto", group_links: "glo", memories: "mmo", files: "flo", cover_page: "cvo", feedback: "fbo", prayer: "nzo", gpa: "gpo", joke: "jko", developer: "dvo" };
    if (name !== "home" && !(open[name] && $(open[name]))) return false;
    document.querySelectorAll(".show").forEach(function (o) { var x = o.querySelector('button.close,button[id$="x"],button[id$="x2"]') as HTMLElement | null; if (x) x.click(); });
    setGroup(group);
    mini(true);
    if (name === "home") { setTimeout(function () { window.scrollTo({ top: 0, behavior: "smooth" }); }, 120); return true; }
    var day = $("d") as HTMLInputElement;
    if (name === "routine" && day && /^\d{4}-\d\d-\d\d$/.test(date || "")) { day.value = date!; day.dispatchEvent(new Event("change")); }
    else $(open[name]).click();
    return true;
  }
  (window as any).__crScreen = showScreen;
  // kholar por shotti khuleche kina dekhe AI-ke janano
  function checkOpened(name: string) {
    var top = Array.prototype.filter.call(document.querySelectorAll(".show"), function (o: any) { return o.id !== "tz" && !o.closest("#aip,#aib"); });
    var tz = document.getElementById("tz"), msg = tz && tz.classList.contains("show") ? String(tz.textContent) : "";
    if (name === "home") return top.length ? "NOT done: a popup is still open" : "home page is on screen";
    if (!top.length) return "NOT opened. " + (msg ? "The screen says: " + msg : "Nothing new is on screen.") + " Tell the user it did not open.";
    return "shown on screen" + (msg ? ". Message on screen: " + msg : "");
  }
  (window as any).__crCheck = checkOpened;
  function saysHome(text: string) {
    var s = text.toLowerCase().normalize("NFC").replace(/[।.,!?]/g, " ");
    return new RegExp("(^|\\s)(হোম ?পেজ|হোম ?পেইজ|হোমপেজ|হোমে|হোম|home ?page|home)(ে|এ)?(?!\\s*(work|ওয়ার্ক))(\\s|$)".normalize("NFC")).test(s);
  }
  function intent(text: string): string[] {
    if (saysHome(text)) return ["home", ""];
    var s = text.toLowerCase().normalize("NFC"), has = function (r: string) { return new RegExp(r.normalize("NFC")).test(s); };
    var list = [["exam", "পরীক্ষা|এক্সাম|exam|porikkha"], ["homework", "হোমওয়ার্ক|বাড়ির কাজ|homework"], ["notices", "নোটিশ|নোটিস|notice"], ["weekly_routine", "সাপ্তাহিক|পুরো সপ্তাহ|weekly"], ["main_routine", "মেইন রুটিন|main routine"], ["cover_page", "কভার পেজ|cover page|টুলস|tools"], ["group_links", "গ্রুপ লিংক|group link"], ["memories", "গ্যালারি|মেমোরি|gallery|memor"], ["teachers", "শিক্ষক|টিচার|স্যার|ম্যাডাম|teacher|(^|\\s)sir|madam"], ["numbers", "নম্বর|নাম্বার|number"], ["prayer", "নামাজ|namaz|namaj"], ["gpa", "জিপিএ|gpa"], ["joke", "জোক|joke"], ["routine", "ক্লাস|রুটিন|class|routine"]];
    for (var i = 0; i < list.length; i++) if (has(list[i][1])) {
      var add = has("গতকাল|পরশু") ? -1 : has("আগামীকাল|কালকে|কালকের|(^|\\s)কাল(\\s|$)|tomorrow|kalke|kalker") ? 1 : has("আজ|today|(^|\\s)aj") ? 0 : -1;
      return [list[i][0], add < 0 ? "" : new Date(Date.now() + add * 864e5).toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" })];
    }
    return [];
  }
  (window as any).__crIntent = intent;
  // voice diye click / scroll / lekha / bachai.
  // BLOCK: AI kokhono chape na. ASK: user mukhe "হ্যাঁ" bolle tobei. TAP: browser hat-er chhoa chay.
  var BLOCK = /delete|remove|logout|log out|sign out|pay|reset|মুছ|ডিলিট|সরান|লগ ?আউট/i;
  var ASK = /submit|send|upload|পাঠা|পাঠান|জমা|আপলোড/i;
  var FIELD = "textarea,select,input:not([type=hidden]):not([type=file]):not([type=password]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=reset])";
  var pending: any = null, tapBtn: any = null, tapTimer: any;
  function norm(s: string) { return String(s).normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim(); }
  function shown(el: any) { return !!el.getClientRects().length && getComputedStyle(el).visibility !== "hidden"; }
  // screen-er majhkhane kono popup thakle shudhu tar bhitorei kaj hobe
  function topLayer(): any {
    var el: any = document.elementFromPoint(window.innerWidth / 2, window.innerHeight * 0.45);
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      if (el.id === "aip" || el.id === "aib") return null;
      var r = el.getBoundingClientRect();
      if (getComputedStyle(el).position === "fixed" && r.width >= window.innerWidth * 0.9 && r.height >= window.innerHeight * 0.6) return el;
    }
    return null;
  }
  function fieldName(el: any) {
    var l = el.labels && el.labels[0], t = el.getAttribute("aria-label") || "";
    if (!t && l) { var c = l.cloneNode(true); Array.prototype.forEach.call(c.querySelectorAll("input,select,textarea"), function (x: any) { x.remove(); }); t = c.textContent; }
    return String(t || el.placeholder || el.name || el.id || "field").replace(/\s+/g, " ").trim().slice(0, 60);
  }
  // eki naam-er ekadhik jinis thakle (1), (2) ... jora hoy
  function numbered(list: { el: any; label: string; base: string }[]) {
    var count: any = {}, at: any = {};
    list.forEach(function (t) { var k = norm(t.base); count[k] = (count[k] || 0) + 1; });
    list.forEach(function (t) { var k = norm(t.base); at[k] = (at[k] || 0) + 1; t.label = count[k] > 1 ? t.base + " (" + at[k] + ")" : t.base; });
    return list;
  }
  function targets(root: any) {
    var out: { el: any; label: string; base: string }[] = [];
    Array.prototype.forEach.call(root.querySelectorAll("*"), function (el: any) {
      if (el.closest("#aip,#aib,#aitap") || el.disabled || el.matches("input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),textarea,select") || !shown(el)) return;
      var st = getComputedStyle(el);
      var hit = el.matches("button,a[href],summary,input[type=checkbox],input[type=radio],input[type=button],input[type=submit],[role=button],[role=tab],[onclick]") ||
        (st.cursor === "pointer" && getComputedStyle(el.parentElement).cursor !== "pointer");
      if (!hit) return;
      var label = String(el.getAttribute("aria-label") || el.innerText || el.title || el.value || (el.labels && el.labels[0] && el.labels[0].innerText) || "").replace(/\s+/g, " ").trim().slice(0, 60);
      if (label && !BLOCK.test(label)) out.push({ el: el, label: label, base: label });
    });
    return numbered(out);
  }
  function fields(root: any) {
    var out: { el: any; label: string; base: string }[] = [];
    Array.prototype.forEach.call(root.querySelectorAll(FIELD), function (el: any) {
      if (el.closest("#aip,#aib") || el.disabled || el.readOnly || !shown(el)) return;
      var n = fieldName(el); out.push({ el: el, label: n, base: n });
    });
    return numbered(out);
  }
  function about(el: any) {
    var c = el.parentElement, h: any = null;
    for (var i = 0; c && i < 4 && !h; i++, c = c.parentElement) h = c.querySelector("h2,h3,h4,b,strong");
    return h ? String(h.textContent).replace(/\s+/g, " ").trim().slice(0, 30) : "";
  }
  function match(all: { el: any; label: string; base: string }[], label: string) {
    var want = norm(label);
    if (!want) return [];
    var f = all.filter(function (t) { return norm(t.label) === want; });
    if (!f.length) f = all.filter(function (t) { return norm(t.base) === want; });
    if (!f.length) f = all.filter(function (t) { return norm(t.label).indexOf(want) >= 0; });
    return f;
  }
  // screen-e ekhon je lekha dekha jacche; lomba number (phone/roll) AI-er kache jay na
  function hideNums(s: string) { return s.replace(/[0-9০-৯](?:[ -]?[0-9০-৯]){5,}/g, "[নম্বর]"); }
  function seen(el: any) {
    for (var e = el; e && e !== document.body; e = e.parentElement) { var st = getComputedStyle(e); if (st.display === "none" || st.visibility === "hidden" || +st.opacity === 0) return false; }
    var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
  }
  function screenText(root: any) {
    var walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), out: string[] = [], size = 0, n: any;
    while (size < 1500 && (n = walk.nextNode())) {
      var t = String(n.nodeValue).replace(/\s+/g, " ").trim(), p = n.parentElement;
      if (!t || !p || p.closest("#aip,#aib,#aitap,#tz,script,style,noscript,option") || !seen(p)) continue;
      out.push(t); size += t.length + 1;
    }
    var tz = document.getElementById("tz"), msg = tz && tz.classList.contains("show") ? "message on screen: " + tz.textContent + "\n" : "";
    return hideNums(msg + "screen text: " + out.join(" ").slice(0, 1500));
  }
  function listing(root: any) {
    var t = targets(root), seen: any = {};
    var names = t.slice(0, 200).map(function (x) { var a = x.label !== x.base ? about(x.el) : ""; return x.label + (a && a !== x.base ? " [" + a + "]" : ""); });
    var boxes = fields(root).map(function (x) {
      if (x.el.tagName === "SELECT") return x.label + " = " + (x.el.selectedOptions[0] ? x.el.selectedOptions[0].text : "") + " {options: " + Array.prototype.map.call(x.el.options, function (o: any) { return o.text; }).join(" / ") + "}";
      return x.label + " (" + (x.el.type || "text") + ", " + (x.el.value ? "filled" : "empty") + ")";
    });
    return screenText(root) + "\nbuttons: " + names.join(" | ") + (t.length > 200 ? " | (+" + (t.length - 200) + " more)" : "") + (boxes.length ? "\nfields: " + boxes.join(" | ") : "");
  }
  function setValue(el: any, v: string) {
    var proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : el.tagName === "SELECT" ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value")!.set!.call(el, v);
    el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function fill(el: any, value: string) {
    el.scrollIntoView({ block: "center" });
    if (el.tagName === "SELECT") {
      var opts: any[] = Array.prototype.slice.call(el.options), want = norm(value);
      var o = opts.filter(function (x) { return norm(x.text) === want || norm(x.value) === want; })[0];
      if (!o) { var near = opts.filter(function (x) { return want && norm(x.text).indexOf(want) >= 0; }); if (near.length === 1) o = near[0]; }
      if (!o) return "no such option. options: " + opts.map(function (x) { return x.text; }).join(" | ");
      setValue(el, o.value); return "selected " + o.text;
    }
    var v = String(value);
    // shudhu shongkha hole bangla digit ke english kora
    if (/^[০-৯\d\s.:+\-]+$/.test(v)) v = v.replace(/[০-৯]/g, function (d) { return String("০১২৩৪৫৬৭৮৯".indexOf(d)); });
    if (el.maxLength > 0) v = v.slice(0, el.maxLength);
    el.focus({ preventScroll: true }); setValue(el, v); el.blur();
    if (v && !el.value) return "the field did not accept this value" + (el.type === "time" ? "; use 24 hour HH:MM" : el.type === "date" ? "; use YYYY-MM-DD" : "");
    return "written";
  }
  function needsTap(el: any) {
    var a = el.closest("a");
    if (a && (a.target === "_blank" || /^(tel:|https?:\/\/wa\.me)/.test(a.getAttribute("href") || ""))) return true;
    if (el.matches("#shd,#wvsh,#ivs") || el.querySelector("input[type=file]")) return true;
    return /share|শেয়ার|copy|কপি|upload a|upload photos|নতুন ট্যাবে/i.test(String(el.getAttribute("aria-label") || el.innerText || ""));
  }
  function noTap() { clearTimeout(tapTimer); if (tapBtn) tapBtn.remove(); tapBtn = null; }
  function askTap(el: any, label: string) {
    noTap();
    var b = tapBtn = document.createElement("button");
    b.type = "button"; b.id = "aitap"; b.textContent = "👆 এখানে চাপুন: " + label;
    b.style.cssText = "position:fixed;left:16px;right:16px;bottom:calc(150px + env(safe-area-inset-bottom,0px));margin:auto;max-width:420px;z-index:2147483647;padding:18px;border:2px solid #fff;border-radius:18px;background:#4f46e5;color:#fff;font-family:inherit;font-size:17px;font-weight:700;line-height:1.4;box-shadow:0 12px 40px rgba(0,0,0,.45);cursor:pointer";
    b.onclick = function (ev: any) { ev.stopPropagation(); noTap(); if (el.isConnected) el.click(); };
    document.body.appendChild(b);
    tapTimer = setTimeout(noTap, 30000);
  }
  // user-er mukher sob kotha (ei call-e)
  function userSaid() { return live && live.turns ? live.turns.filter(function (t: any) { return t.me; }).map(function (t: any) { return t.t; }).join(" ") : ""; }
  function agreed(text: string) {
    var s = " " + text.normalize("NFC").toLowerCase().replace(/[।.,!?]/g, " ").replace(/\s+/g, " ") + " ";
    if (/ (না|নাহ|থাক|দাঁড়াও|বাদ|no|na|nah|don'?t|cancel|wait) /.test(s)) return false;
    return / (হ্যাঁ|হ্যা|হাঁ|জি|জ্বি|yes|yeah|ha|haa|hae|hya|ji|confirm|কনফার্ম) /.test(s.normalize("NFC"));
  }
  function pageAct(action: string, label: string, value?: string) {
    mini(true); noTap();
    var layer = topLayer(), root = layer || document.body;
    if (action === "scroll_down" || action === "scroll_up") {
      var dir = action === "scroll_up" ? -1 : 1, box2: any = null, best = 0;
      if (layer) {
        [layer].concat(Array.prototype.slice.call(layer.querySelectorAll("*"))).forEach(function (e: any) {
          if (e.scrollHeight <= e.clientHeight + 4 || !/auto|scroll/.test(getComputedStyle(e).overflowY)) return;
          var area = e.clientWidth * e.clientHeight; if (area > best) { best = area; box2 = e; }
        });
        if (!box2) return "nothing to scroll in this popup";
      }
      var sc: any = box2 || document.scrollingElement || document.documentElement;
      if (dir < 0 ? sc.scrollTop <= 1 : sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 1) return "already at the " + (dir < 0 ? "top" : "bottom");
      (box2 || window).scrollBy({ top: dir * (box2 ? box2.clientHeight : window.innerHeight) * 0.7, behavior: "smooth" });
      return "scrolled";
    }
    if (action === "type" || action === "select") {
      var boxes = fields(root), hit = match(boxes, label);
      if (!hit.length) return "field not found. " + listing(root);
      if (hit.length > 1) return "several fields match, ask which one: " + hit.map(function (t) { return t.label; }).join(" | ");
      pending = null;
      return fill(hit[0].el, value || "");
    }
    if (action !== "click") return listing(root);
    var found = match(targets(root), label);
    if (!found.length) {
      var off = Array.prototype.filter.call(root.querySelectorAll("button:disabled"), function (b: any) { return shown(b) && norm(b.innerText).indexOf(norm(label)) >= 0; });
      return (off.length ? "that button is disabled: a required field is missing or wrong (for feedback the roll must match the student list of the chosen group). " : "not found. ") + listing(root);
    }
    if (found.length > 1) return "several items match, ask the user which one, then click with its number: " + found.map(function (t) { return t.label + (about(t.el) ? " [" + about(t.el) + "]" : ""); }).join(" | ");
    var el: any = found[0].el, name = found[0].label;
    el.scrollIntoView({ block: "center" });
    if (ASK.test(name) || (el.form && el.type === "submit")) {
      var snap = fields(root).map(function (t) { return t.el.value; }).join("\u0001"), said = userSaid();
      if (!pending || pending.el !== el || pending.snap !== snap || Date.now() - pending.at > 60000 || !agreed(said.slice(pending.said))) {
        pending = { el: el, snap: snap, at: Date.now(), said: said.length };
        return "NOT sent yet. Tell the user exactly what will be sent and ask হ্যাঁ or না. Only after they say yes, call click on the same label again.";
      }
      pending = null;
    }
    if (needsTap(el)) { askTap(el, name); return "NOT done yet: the browser needs a real finger tap. A big button is now on screen; ask the user to tap it."; }
    el.click();
    return "clicked " + name;
  }
  (window as any).__crAct = pageAct;
  // gaan: voice screen er bhitorei YouTube player, tokhon mic bondho thake
  var song: any = null;
  // gaan cholle puro site-e note ude ar dhare rong ghore
  var fx: HTMLElement | null = null;
  function party(on: boolean) {
    if (!on) { if (fx) fx.remove(); fx = null; return; }
    if (fx) return;
    fx = document.createElement("div"); fx.id = "gfx"; fx.setAttribute("aria-hidden", "true");
    var h = "<style>#gfx{position:fixed;inset:0;pointer-events:none;z-index:2147483000;overflow:hidden}#gfx span{position:absolute;bottom:-40px;font-size:24px;animation:gup 6s linear infinite}@keyframes gup{10%{opacity:.8}to{transform:translate(30px,-105vh) rotate(40deg);opacity:0}}@media(prefers-reduced-motion:reduce){#gfx span,#gfx .amb{display:none}}</style>";
    h += '<svg class="amb" width="100%" height="100%" style="position:absolute;inset:0"><defs><radialGradient id="gb"><stop stop-color="#9db4ff" stop-opacity=".4"/><stop offset="1" stop-color="#9db4ff" stop-opacity="0"/></radialGradient><radialGradient id="gp"><stop stop-color="#f5b5dd" stop-opacity=".4"/><stop offset="1" stop-color="#f5b5dd" stop-opacity="0"/></radialGradient></defs><circle cx="5%" cy="12%" r="90" fill="url(#gb)"><animate attributeName="r" values="80;150;80" dur="9s" repeatCount="indefinite"/></circle><circle cx="95%" cy="45%" r="90" fill="url(#gp)"><animate attributeName="r" values="80;150;80" dur="11s" repeatCount="indefinite"/></circle><circle cx="15%" cy="80%" r="90" fill="url(#gp)"><animate attributeName="r" values="80;150;80" dur="13s" repeatCount="indefinite"/></circle></svg><svg class="amb" viewBox="0 0 720 200" preserveAspectRatio="none" style="position:absolute;left:0;bottom:0;width:100%;height:130px;opacity:.35"><path fill="#b9ccff" d="M0 110q180-50 360 0t360 0t360 0t360 0V200H0z"><animateTransform attributeName="transform" type="translate" from="0 0" to="-720 0" dur="9s" repeatCount="indefinite"/></path><path fill="#f5c6e6" d="M0 140q180-50 360 0t360 0t360 0t360 0V200H0z"><animateTransform attributeName="transform" type="translate" from="0 0" to="-720 0" dur="13s" repeatCount="indefinite"/></path></svg>';
    for (var i = 0; i < 12; i++) h += '<span style="opacity:0;left:' + (i * 8 + 3) + '%;color:hsl(' + (220 + i * 11) + ',75%,74%);animation-delay:' + ((i * 5) % 12) / 2 + 's">' + (i % 2 ? "♪" : "♫") + "</span>";
    fx.innerHTML = h; document.body.appendChild(fx);
  }
  var ICON: any = { play: "M8 5v14l11-7z", pause: "M6 5h4v14H6zM14 5h4v14h-4z", mic: "M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm6-3a6 6 0 0 1-12 0H4a8 8 0 0 0 7 7.9V22h2v-2.1a8 8 0 0 0 7-7.9z", next: "M5 5l10 7-10 7zM16 5h3v14h-3z", stop: "M6 6h12v12H6z" };
  function icon(b: HTMLElement, k: string, label: string) {
    b.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + ICON[k] + '"/></svg>';
    b.setAttribute("aria-label", label); b.title = label;
  }
  // play/pause button ar somoy-er bar
  function controls(cur: any) {
    var row = document.createElement("div"), b = document.createElement("button"), r = document.createElement("input"), t = document.createElement("small"), drag = false;
    row.className = "bar"; b.type = "button"; icon(b, "play", "চালান");
    r.type = "range"; r.min = "0"; r.max = "100"; r.value = "0"; r.setAttribute("aria-label", "গানের অবস্থান"); t.textContent = "0:00";
    var clock = function (s: number) { s = Math.floor(s || 0); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); };
    cur.state = function (on: boolean) { cur.playing = on; cur.el.classList.toggle("on", on); icon(b, on ? "pause" : "play", on ? "থামান" : "চালান"); party(on); };
    cur.time = function (at: number, len: number) { if (drag || !isFinite(len) || !len) return; r.max = String(len); r.value = String(at); t.textContent = clock(at) + " / " + clock(len); };
    b.onclick = function () { clearTimeout(cur.back); var stop = !!cur.playing; cur.paused = cur.listen = stop; cur.cmd(stop ? "pauseVideo" : "playVideo"); if (live) idle(live); };
    r.oninput = function () { drag = true; };
    r.onchange = function () { drag = false; cur.cmd("seekTo", [Number(r.value), true]); };
    row.appendChild(b); row.appendChild(r); row.appendChild(t); return row;
  }
  function stopSong() {
    if (!song) return;
    party(false);
    var old = song; song = null;
    clearTimeout(old.wait); clearTimeout(old.back); if (old.end) old.end(); window.removeEventListener("message", old.hear);
    old.el.remove(); box.classList.remove("song");
    if (live) idle(live);
  }
  function resume() {
    if (!song) return;
    clearTimeout(song.back); song.listen = song.paused = false; song.heard = ""; song.cmd("playVideo"); if (live) idle(live);
  }
  // pause / abar chalu / porer gaan. ek kotha dui dik theke ele ekbar-i hobe
  function control(act: string) {
    if (!song) return "no song is loaded";
    if (song.last === act && Date.now() - song.lastAt < 4000) return "done";
    song.last = act; song.lastAt = Date.now(); song.heard = "";
    if (act === "resume") { resume(); return "playing again"; }
    clearTimeout(song.back);
    if (act === "pause") { song.paused = song.listen = true; song.cmd("pauseVideo"); }
    else {
      var n = song.queue.shift();
      if (!n) { resume(); return "there is no next song"; }
      song.paused = song.listen = false; song.title(n.title); song.cmd("loadVideoById", [n.id]);
    }
    if (live) idle(live);
    return "done, stay silent";
  }
  function playSong(me: any, q: string, reply: (r: string) => void) {
    // khoja cholar somoy-o AI chup, jate majhpothe kotha kete na jay
    quiet(me); me.hold = true; mode("", "গান খোঁজা হচ্ছে…");
    var fail = function (why: string) { idle(me); me.hold = me.drop = false; if (song) resume(); if (live === me) reply(why); };
    fetch("/api/yt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q: q }) })
      .then(function (r) { return r.json(); }).then(function (j) {
        if (live !== me) return;
        if (!j.id) return fail("could not play: " + j.error);
        stopSong(); mini(false); me.hold = false;
        var el = document.createElement("div"), eq = document.createElement("div"), name = document.createElement("b"), f = document.createElement("iframe"), x = document.createElement("button");
        el.className = "np show yt";
        eq.className = "eq"; for (var n = 0; n < 17; n++) eq.innerHTML += '<s style="animation-delay:-' + ((n * 5) % 9) / 10 + 's"></s>';
        var disc = document.createElement("div"); disc.className = "disc"; disc.innerHTML = "<i></i><i></i><em>♫</em>";
        name.textContent = new DOMParser().parseFromString(String(j.title || q), "text/html").body.textContent || "গান";
        f.referrerPolicy = "strict-origin-when-cross-origin"; f.allow = "autoplay; encrypted-media"; f.title = "YouTube"; f.tabIndex = -1;
        f.src = "https://www.youtube.com/embed/" + encodeURIComponent(j.id) + "?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=" + encodeURIComponent(location.origin);
        f.onload = function () {
          f.contentWindow!.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "https://www.youtube.com");
          cur.cmd("addEventListener", ["onError"]);
        };
        x.type = "button"; x.textContent = "গান বন্ধ করুন"; x.onclick = stopSong;
        var cur: any = { el: el, heard: "", queue: j.more || [] };
        cur.title = function (t: string) { name.textContent = new DOMParser().parseFromString(t, "text/html").body.textContent || "গান"; };
        var nx = document.createElement("button"); nx.type = "button"; nx.textContent = "পরের গান ⏭"; nx.onclick = function () { control("next"); };
        cur.cmd = function (func: string, args?: any[]) { if (f.contentWindow) f.contentWindow.postMessage(JSON.stringify({ event: "command", func: func, args: args || [] }), "https://www.youtube.com"); };
        var ask = document.createElement("button"); ask.type = "button"; ask.textContent = "🎤 বলুন";
        // gaan thamiye porishkar bhabe shune; kichu na bolle abar chalu
        ask.onclick = function () {
          if (live && live.muted) mute.click();
          if (cur.paused) return;
          cur.listen = true; cur.heard = ""; cur.cmd("pauseVideo"); if (live) idle(live);
          clearTimeout(cur.back); cur.back = setTimeout(resume, 8000);
        };
        // gaan shesh hole card nije sore jay
        cur.hear = function (ev: any) {
          if (ev.source !== f.contentWindow) return;
          var d: any; try { d = JSON.parse(ev.data); } catch (e) { return; }
          var st = d.event === "onStateChange" ? d.info : d.info && d.info.playerState;
          if (st === 1) { clearTimeout(cur.wait); if (!cur.quiet) { cur.quiet = true; cur.cmd("setVolume", [50]); } }
          if (st === 1) cur.state(true); else if (st === 2 || st === 0) cur.state(false);
          if (d.info && typeof d.info === "object") { if (d.info.duration) cur.len = d.info.duration; if (d.info.currentTime !== undefined) cur.time(d.info.currentTime, cur.len); }
          if (st === 0) stopSong();
          // kichu video baire bajte dey na: porer ta chalay
          if (d.event === "onError") {
            var n = cur.queue.shift();
            if (n) { cur.title(n.title); cur.cmd("loadVideoById", [n.id]); }
            else { el.classList.add("show"); name.textContent = "এই গানটা এখানে চালানো যাচ্ছে না, অন্য গান বলুন"; }
          }
        };
        window.addEventListener("message", cur.hear);
        // phone autoplay atkale player ta dekhay, jate hate chalu kora jay
        cur.wait = setTimeout(function () { el.classList.add("show"); }, 6000);
        var hear = document.createElement("small"); hear.className = "hear"; hear.textContent = "শুনলাম: —";
        el.appendChild(hear); el.appendChild(disc); el.appendChild(name); el.appendChild(eq); el.appendChild(f);
        var acts = document.createElement("div"); acts.className = "acts"; acts.appendChild(ask); acts.appendChild(nx); acts.appendChild(x); acts.insertBefore(controls(cur), ask); icon(ask, "mic", "বলুন"); icon(nx, "next", "পরের গান"); icon(x, "stop", "গান বন্ধ করুন"); el.appendChild(acts);
        box.insertBefore(el, words);
        quiet(me); song = cur; idle(me);
        reply("the song is now playing. Stay completely silent and ignore the lyrics you hear. If the user says stop, bondho koro, thamo or similar, call stop_song. For next song, pause or continue, call song_control. If the user names a different song, call play_song with it.");
      }).catch(function () { fail("could not play the song"); });
  }
  // admin-er upload kora gaan theke random ekta
  function playMine(me: any, reply: (r: string) => void) {
    me.hold = true;
    var fail = function (why: string) { me.hold = false; if (live === me) reply(why); };
    fetch("/api/songs").then(function (r) { return r.json(); }).then(function (list: any[]) {
      if (live !== me) return;
      if (!list.length) return fail("no songs have been uploaded yet, tell the user");
      for (var i = list.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)), t = list[i]; list[i] = list[k]; list[k] = t; }
      // AI-er ghoshona shesh holei gaan shuru hobe
      var from = Date.now();
      (function wait() {
        if (live !== me) return;
        if ((Date.now() - from < 400 || me.out.length) && Date.now() - from < 4000) return void setTimeout(wait, 300);
        start();
      })();
      function start() {
        stopSong(); mini(false); quiet(me); me.hold = false;
        var el = document.createElement("div"), eq = document.createElement("div"), note = document.createElement("small"), disc = document.createElement("div"), name = document.createElement("b"), au = new Audio(), acts = document.createElement("div");
        el.className = "np mine"; eq.className = "eq"; acts.className = "acts"; disc.className = "vinyl"; disc.innerHTML = '<svg viewBox="0 0 200 200" width="100%" height="100%"><defs><linearGradient id="vl" x2="1" y2="1"><stop stop-color="#b9ccff"/><stop offset="1" stop-color="#f5c6e6"/></linearGradient></defs><circle cx="100" cy="100" r="98" fill="url(#vl)"/><g fill="none" stroke="#fff" stroke-width="2" opacity=".8"><circle cx="100" cy="100" r="82"/><circle cx="100" cy="100" r="66"/><path d="M25 100a75 75 0 0 1 75-75M175 100a75 75 0 0 1-75 75" stroke-width="7" stroke-linecap="round"/></g><circle cx="100" cy="100" r="38" fill="#fff"/><text x="100" y="114" text-anchor="middle" font-size="40" fill="#7c83d9">♫</text></svg>';
        note.className = "hear"; note.textContent = "এলোমেলোভাবে বাছা গান";
        for (var n = 0; n < 17; n++) eq.innerHTML += '<s style="animation-delay:-' + ((n * 5) % 9) / 10 + 's"></s>';
        var cur: any = { el: el, heard: "", queue: list.slice(1) };
        var button = function (text: string, run: () => void) { var b = document.createElement("button"); b.type = "button"; icon(b, text, text === "mic" ? "বলুন" : text === "next" ? "পরের গান" : "গান বন্ধ করুন"); b.onclick = run; acts.appendChild(b); };
        var go = function () { au.play().catch(function () { note.textContent = "শুনতে ▶ চাপুন"; }); };
        var load = function (s: any) {
          cur.id = s.id; name.textContent = s.title; au.pause();
          au.src = "/api/songs?id=" + encodeURIComponent(s.id); if (!cur.paused) go();
        };
        au.onerror = function () { note.textContent = "গানটা আনা যায়নি, পরের গান চাপুন"; };
        au.onplaying = function () { cur.state(true); }; au.onpause = function () { cur.state(false); };
        au.ontimeupdate = function () { cur.time(au.currentTime, au.duration); };
        cur.title = function () {};
        // control() YouTube-er moto ei command gulo pathay
        cur.cmd = function (func: string, args?: any[]) {
          if (func === "pauseVideo") au.pause();
          else if (func === "playVideo") go();
          else if (func === "seekTo") au.currentTime = args![0];
          else if (func === "loadVideoById") load(list.filter(function (s) { return s.id === args![0]; })[0]);
        };
        cur.end = function () { au.onpause = au.onerror = null; au.pause(); au.removeAttribute("src"); };
        au.onended = stopSong;
        acts.appendChild(controls(cur));
        button("mic", function () {
          if (live && live.muted) mute.click();
          if (cur.paused) return;
          cur.listen = true; cur.heard = ""; au.pause(); if (live) idle(live);
          clearTimeout(cur.back); cur.back = setTimeout(resume, 8000);
        });
        button("next", function () { control("next"); });
        button("stop", stopSong);
        el.appendChild(note); el.appendChild(disc); el.appendChild(name); el.appendChild(eq); el.appendChild(acts);
        box.insertBefore(el, words);
        song = cur; idle(me); load(list[0]);
        reply("the song is now playing. Stay completely silent and ignore the lyrics you hear. If the user says stop, call stop_song. For next song, pause or continue, call song_control.");
      }
    }).catch(function () { fail("could not load the songs"); });
  }
  function showAnswer(q: string) {
    showScreen("home");
    var d = $("aians");
    if (!d) {
      d = document.createElement("div"); d.id = "aians";
      d.style.display = "none";
      d.innerHTML = '<div class="ah"><b>লিখিত উত্তর</b><button type="button" class="close">' + svg("M6 6l12 12M18 6L6 18") + 'বন্ধ করুন</button></div><div class="abd"></div>';
      (d.querySelector(".close") as HTMLElement).onclick = function () { d!.style.display = "none"; d!.classList.remove("show"); };
      document.body.appendChild(d);
    }
    var body = d.lastChild as HTMLElement;
    body.textContent = "লিখছি…"; d.style.display = "block"; d.classList.add("show"); d.scrollTop = 0;
    var box2 = d, my = String(Date.now()) + Math.random(), got = "", last = 0, sess = live ? vid : "";
    box2.dataset.job = my;
    var shown = 0, tm: any = 0, over = false;
    function draw() {
      if (box2.dataset.job !== my) { clearInterval(tm); return; }
      var left = got.length - shown, near = box2.scrollHeight - box2.scrollTop - box2.clientHeight < 90;
      if (left > 0) {
        shown += Math.min(left, Math.max(3, Math.ceil(left / 40)));
        body.innerHTML = fmt(got.slice(0, shown).replace(/\s*\[\[[A-Z]*\]?\]?/g, ""));
        if (near) box2.scrollTop = box2.scrollHeight;
      } else if (over) { clearInterval(tm); if (!got) body.textContent = "উত্তর পাওয়া যায়নি"; }
    }
    function paint(end?: boolean) {
      if (end) over = true;
      if (!tm) tm = setInterval(draw, 50);
      if (end && got && sess && sess !== vid) {
        // uttor ashar age notun call shuru hole ager call-er chat-ei joma hobe
        var all = chats(), old: any = all.filter(function (v) { return v.id === sess; })[0];
        if (old) { old.m.push({ me: 0, t: "📝 স্ক্রিন নোট\n" + got }); store(all); }
        sess = "";
      }
      if (end && got && sess && sess === vid) {
        vlog.push({ me: 0, note: 1, t: "📝 স্ক্রিন নোট\n" + got });
        saveChat();
        var x = chats().filter(function (v) { return v.id === vid; })[0];
        if (!live && x && cur === vid && !busy) show(x);
        sess = "";
      }
    }
    function line(t: string) {
      if (t.indexOf("data:") !== 0) return;
      try { var j = JSON.parse(t.slice(5)); got += (((j.choices || [])[0] || {}).delta || {}).content || j.response || ""; } catch (e) {}
    }
    fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q: q, s: 1, g: curGroup(), who: who(), d: dev(), n: myName() }) })
      .then(function (r: any) {
        if (String(r.headers.get("Content-Type")).indexOf("event-stream") < 0)
          return r.json().then(function (j: any) { got = j.a || j.error || ""; paint(true); });
        var reader = r.body.getReader(), dec = new TextDecoder(), buf = "";
        return reader.read().then(function step(x: any): any {
          if (box2.dataset.job !== my) { paint(true); return reader.cancel(); }
          buf += dec.decode(x.value || new Uint8Array(), { stream: !x.done });
          var parts = buf.split("\n"); buf = x.done ? "" : parts.pop()!;
          parts.forEach(line);
          if (x.done) { paint(true); return; }
          paint();
          return reader.read().then(step);
        });
      })
      .catch(function () { if (box2.dataset.job === my) body.textContent = "উত্তর আনা যায়নি, ইন্টারনেট দেখে আবার বলুন।"; });
  }
  (window as any).__crAnswer = showAnswer;
  var big = document.createElement("button"); big.type = "button"; big.className = "big"; big.textContent = "বড় করুন"; big.onclick = function () { mini(false); }; box.appendChild(big);
  var small = document.createElement("style");
  small.textContent = "body.aimini .show:not(#aip):not(#tz){padding-bottom:210px!important}#ailv .big{display:none}#aip #ailv .hd{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;min-height:0}#aip #ailv .hd::before,#aip #ailv .hd::after{display:none}#aip.mini{top:auto!important;left:8px!important;right:8px!important;bottom:8px!important;width:auto!important;max-width:440px;margin-left:auto;height:196px!important;padding:0!important;border-radius:22px!important;z-index:100000!important}#aip.mini #ailv{padding:10px 14px}#aip.mini #ailv .orb,#aip.mini #ailv .wv,#aip.mini #ailv .hush{display:none}#aip.mini #ailv h3{font-size:15px;margin:2px 0}#aip.mini #ailv .cc{margin:4px 0 8px;font-size:13px}#aip.mini #ailv nav{gap:18px}#aip.mini #ailv nav button,#aip.mini #ailv nav button.end{width:42px;height:42px}#aip.mini #ailv .big{display:block;position:absolute;right:10px;bottom:16px;border:0;border-radius:99px;padding:7px 12px;background:rgba(255,255,255,.16);color:#fff;font-size:12px}";
  document.head.appendChild(small);
  // Jarvis voice page: cyan reactor ring ar wave, awaz er sathe nore (--lv)
  var jv = document.createElement("style"), C = "#aip #ailv";
  jv.textContent = [
    C + "{background:#04131c!important;color:#d9f8ff;--lv:0}",
    C + " .hd{padding:6px 2px 0!important;align-items:center}" + C + " .hd b{font-size:19px;letter-spacing:.5px;color:#d9f8ff}" + C + " .hd span{color:#7fe9a8;font-size:13px}",
    C + " .orb{margin:2vh 0 8px;width:min(270px,32vh)}" + C + " .orb svg{position:absolute;inset:0;width:100%;height:100%}",
    C + " .orb .a," + C + " .orb .b{transform-origin:150px 150px;animation:jvs 18s linear infinite}" + C + " .orb .b{animation:jvs 30s linear infinite reverse}@keyframes jvs{to{transform:rotate(360deg)}}",
    C + " .orb em{position:relative;width:40%;height:40%;background:#0d3d52!important;border:2px solid #bff4ff;animation:none;transform:scale(calc(1 + var(--lv)*.35));box-shadow:0 0 calc(20px + var(--lv)*60px) rgba(79,227,255,.8)!important;transition:transform .1s,box-shadow .1s}",
    C + " h3{font-size:19px;color:#bff4ff}", C + ".song .orb," + C + ".song .wv," + C + ".song .cc{display:none}", "#aip.mini #ailv iframe{min-height:0}",
    C + " .wv{gap:5px;transform:scaleY(calc(.4 + var(--lv)*.9));transition:transform .1s}" + C + " .wv s{width:4px;border-radius:2px;background:#4fe3ff}",
    C + " .cc div{background:#071d28;border:1px solid #1d5468;border-radius:4px 18px 4px 18px}" + C + " .cc div.me{color:#8fbccb}",
    C + " .vg{display:flex;gap:8px;flex:none;margin-bottom:12px}" + C + " .vg button{height:40px;padding:0 22px;border-radius:20px;border:1px solid #2a6f86;background:transparent;color:#d9f8ff;font-weight:600;cursor:pointer}" + C + " .vg button[aria-pressed=true]{background:#4fe3ff;color:#04131c}",
    C + " nav button{border:1px solid #2a6f86;background:#08202c}" + C + " nav button svg{stroke:#bff4ff;fill:none}" + C + " nav button.end{background:#e11d48;border:0}" + C + " nav button[aria-pressed=true]{background:#4fe3ff}" + C + " nav button[aria-pressed=true] svg{stroke:#04131c}",
    "#aip.mini #ailv .vg{display:none}#aip.mini #ailv nav{gap:16px}#aip.mini #ailv nav button,#aip.mini #ailv nav button.end{width:44px;height:44px}",
    C + " .hd," + C + " h3," + C + " .vg," + C + " nav{flex:none}",
    C + " .np{position:relative;overflow-x:hidden;overflow-y:auto;flex:0 1 auto;min-height:0;width:100%;max-width:420px;margin:auto;padding:16px 16px;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;background:#071d28;border:1px solid #1d5468;border-radius:20px}",
    C + " .np b{max-width:100%;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    C + " .np>*{flex-shrink:0}" + C + " .np .acts{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}",
    C + " .np .disc{position:relative;width:min(150px,18vh);aspect-ratio:1;flex:none;margin:12px}" + C + " .np .disc i{position:absolute;inset:0;border-radius:50%;border:2px solid #4fe3ff;opacity:0;animation:npring 2.4s ease-out infinite}" + C + " .np .disc i+i{animation-delay:1.2s}",
    C + " .np .disc em{position:absolute;inset:0;display:grid;place-items:center;border-radius:50%;font-style:normal;font-size:34px;color:#fff;background:radial-gradient(circle,#4f46e5 0 27%,#4fe3ff 28% 30%,transparent 31%),conic-gradient(#06141c,#24556b,#06141c 25%,#06141c 50%,#24556b 62%,#06141c 75%);box-shadow:0 0 34px rgba(79,227,255,.45);animation:jvs 4s linear infinite}",
    C + " .np .eq{height:44px;flex:none;display:flex;align-items:center;gap:4px}" + C + " .np .eq s{width:5px;height:8px;border-radius:3px;background:linear-gradient(#4fe3ff,#c026d3);animation:ailvw .9s ease-in-out infinite}" + C + " .np .eq s:nth-child(even){animation-duration:.65s}",
    "@keyframes npring{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.35);opacity:0}}",
    C + " .np.show .disc{display:none}",
    C + " .np iframe{position:absolute;left:0;top:0;width:200px;height:200px;border:0;opacity:0;pointer-events:none}",
    C + " .np.show iframe{position:static;width:100%;opacity:1;pointer-events:auto;border-radius:12px}",
    "#aip#aip #ailv.song{background:radial-gradient(circle at 15% 10%,#e4ecff,transparent 45%),radial-gradient(circle at 90% 85%,#ffe9f3,transparent 45%),#fbfcff!important;color:#242842!important}",
    "#aip#aip #ailv.song .hd *,#aip#aip #ailv.song .np *{color:#242842!important}",
    "#aip#aip #ailv.song .np.np{background:rgba(255,255,255,.88)!important;border:1px solid #fff!important;box-shadow:0 18px 60px rgba(110,130,220,.22)!important}",
    "#aip#aip #ailv.song .np button,#aip#aip #ailv.song nav button:not(.end){background:#fff!important;color:#242842!important;border:1px solid #e1e5f5!important;box-shadow:0 4px 14px rgba(90,110,190,.14)}",
    "#aip#aip #ailv.song nav button::after{color:#242842!important}",
    "#aip#aip #ailv .np.mine .vinyl{width:min(210px,26vh);aspect-ratio:1;flex:none;border-radius:50%;box-shadow:0 16px 40px rgba(124,131,217,.35);animation:jvs 7s linear infinite paused}",
    "#aip#aip #ailv .np.mine.on .vinyl,#aip#aip #ailv .np.mine.on .eq s{animation-play-state:running}",
    "#aip#aip #ailv .np.mine .eq s{background:linear-gradient(#8fa8ff,#ee9fd3);animation-play-state:paused}",
    "#aip#aip #ailv .np.mine b{font-size:19px}",
    "#aip#aip.mini #ailv .np.mine .vinyl{display:none}",
    "@media(prefers-reduced-motion:reduce){#aip#aip #ailv .np.mine .vinyl,#aip#aip #ailv .np.mine .eq s{animation:none}}",
    "#aip#aip #ailv .np .acts button{width:52px;height:52px;padding:0;display:grid;place-items:center;border-radius:50%;flex:none}",
    "#aip#aip #ailv .np{gap:10px;padding:14px}",
    "#aip#aip #ailv .np .acts{align-items:center}",
    "#aip#aip #ailv .np .bar{display:contents}",
    "#aip#aip #ailv .np .bar input{flex:1 1 calc(100% - 110px);order:0}",
    "#aip#aip #ailv .np .bar small{order:0}",
    "#aip#aip #ailv .np .bar button{order:1}",
    "#aip#aip #ailv .np .acts>button{order:2}",
    "#aip#aip #ailv .np.mine .vinyl{width:min(180px,23vh)}",
    "@media(max-height:660px){#aip#aip:not(.mini) #ailv .np .eq{display:none}}",
    "#aip#aip #ailv.song nav button.end{background:#e5484d!important;color:#fff!important;border:0!important}",
    C + " .np.yt .eq{display:none}" + C + " .np.yt.show iframe{height:auto;aspect-ratio:16/9;min-height:180px}",
    C + " .np .acts{position:sticky;bottom:-16px;z-index:2;width:100%;padding:6px 0;background:inherit;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}" + C + " .np .bar{display:flex;align-items:center;gap:10px;width:100%}" + C + " .np .bar input{flex:1;min-width:0;accent-color:#3e9bff}" + C + " .np .bar button{padding:8px 16px}",
    C + " .np button{padding:10px 22px;border-radius:99px;border:1px solid #2a6f86;background:#08202c;color:#d9f8ff;font-weight:600;cursor:pointer}",
    "#aip#aip.mini #ailv .np .acts button{width:40px;height:40px}#aip.mini #ailv .np{padding:6px;gap:6px}#aip.mini #ailv .np .eq,#aip.mini #ailv .np .disc{display:none}#aip.mini #ailv .np button{padding:5px 14px}",
    "@media(max-height:760px){#aip:not(.mini) #ailv .np{gap:8px;padding:10px}#aip:not(.mini) #ailv .np .disc{width:84px;margin:8px}#aip:not(.mini) #ailv .np .eq{height:28px}#aip:not(.mini) #ailv .np button{padding:8px 14px}}",
    "@media(prefers-reduced-motion:reduce){#aip #ailv *{animation:none!important;transition:none!important}}",
    C + "," + C + " *{font-family:" + F + "!important}",
    C + "[data-call=ring] .vg," + C + "[data-call=ring] .wv," + C + "[data-call=ring] .cc," + C + "[data-call=ring] .hush," + C + "[data-call=ring] nav button:not(.end)," + C + "[data-call=done] .vg," + C + "[data-call=done] nav," + C + "[data-call=done] .hush{display:none}",
    C + "[data-call=ring] .orb," + C + "[data-call=done] .orb{margin-top:10vh}" + C + "[data-call=ring] nav{margin-top:auto}",
    C + "[data-call=ring] .orb::before," + C + "[data-call=ring] .orb::after{content:'';position:absolute;inset:28%;border-radius:50%;border:2px solid #4fe3ff;animation:npring 1.5s ease-out infinite}" + C + "[data-call=ring] .orb::after{animation-delay:.75s}",
    C + " nav button.end svg{stroke:#fff}",
    C + "{background:linear-gradient(#1f2c34,#0b141a 70%)!important}",
    C + " .hd{flex-direction:column;justify-content:center;gap:6px;text-align:center;margin-top:3vh!important}" + C + " .hd b{font-size:27px;color:#fff}" + C + " .hd span{font-size:17px;color:#aebac1;min-height:22px}",
    C + " .orb{width:min(180px,24vh);margin:4vh 0 16px}" + C + " .orb em{width:100%;height:100%;display:grid;place-items:center;background:#25a37a!important;border:0;transform:none;box-shadow:0 0 0 calc(var(--lv)*26px) rgba(37,163,122,.28)!important}" + C + " .orb em svg{position:static;width:46%;height:46%;fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}",
    C + "[data-call=ring] .orb::before," + C + "[data-call=ring] .orb::after{inset:0;border-color:#25a37a}",
    C + " h3{font-size:16px;font-weight:600;color:#aebac1}" + C + " .wv s{background:#35c79a}",
    C + " .cc div{background:#202c33;border:0;border-radius:14px}" + C + " .cc div.me{background:#005c4b;color:#e9edef}",
    C + " nav{gap:34px;padding-bottom:22px}" + C + " nav button{position:relative;width:62px;height:62px;border:0;background:#2a3942}" + C + " nav button.end{width:72px;height:72px;background:#ea0038}" + C + " nav button::after{position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:5px;white-space:nowrap;font-size:12px;color:#aebac1}",
    C + " nav button:nth-child(1)::after{content:'মিউট'}" + C + " nav button.end::after{content:'কল কাটুন'}" + C + " nav button:nth-child(3)::after{content:'লেখা'}",
    C + " .vg button{border-color:#3b4a54;height:34px;font-size:13px}" + C + " .vg button[aria-pressed=true]{background:#25a37a;color:#fff}",
    "#aip.mini #ailv .hd{flex-direction:row;justify-content:space-between;margin-top:0!important}#aip.mini #ailv .hd b{font-size:15px}#aip.mini #ailv nav{padding-bottom:0}#aip.mini #ailv nav button::after{display:none}#aip.mini #ailv nav button,#aip.mini #ailv nav button.end{width:44px;height:44px}",
  ].join("");
  document.head.appendChild(jv);

  // One UI style call screen + ambient glow (awaz er sathe boro hoy)
  var P = "#aip:not(.mini) #ailv";
  jv.textContent += [
    "@property --am{syntax:'<percentage>';inherits:false;initial-value:0%}@keyframes amb{to{--am:100%}}",
    C + "{background:radial-gradient(circle at calc(10% + var(--am)*.6) 12%,rgba(62,110,255,.55),transparent 48%),radial-gradient(circle at calc(95% - var(--am)*.5) 45%,rgba(150,80,230,.42),transparent 46%),radial-gradient(circle at calc(30% + var(--am)*.4) 100%,rgba(0,170,160,.42),transparent 55%),#0b0d17!important;animation:amb 9s ease-in-out infinite alternate}",
    C + " .hd b{font-size:32px;font-weight:600;letter-spacing:0}" + C + " .hd span{color:#c3c8dc}",
    C + " .orb em{background:linear-gradient(145deg,#6f9bff,#7b5cd6)!important;box-shadow:0 0 0 calc(10px + var(--lv)*24px) rgba(130,150,255,.16),0 0 calc(40px + var(--lv)*70px) rgba(120,130,255,.5)!important}",
    C + "[data-call=ring] .orb::before," + C + "[data-call=ring] .orb::after{border-color:rgba(190,200,255,.6)}",
    C + " h3{color:#c3c8dc}" + C + " .wv s{background:#a9bdff}",
    C + " .cc div," + C + " .np{background:rgba(255,255,255,.09);border:0;border-radius:24px}" + C + " .cc div.me{background:rgba(111,155,255,.32);color:#fff}",
    C + " .vg button{border:0;background:rgba(255,255,255,.1)}" + C + " .vg button[aria-pressed=true]{background:#fff;color:#14172a}",
    P + " nav{align-self:center;width:min(360px,calc(100% - 24px));box-sizing:border-box;justify-content:space-around;align-items:center;gap:10px;padding:18px 14px 34px;margin-bottom:12px;border-radius:36px;background:rgba(255,255,255,.1);-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px)}",
    C + " nav button{background:rgba(255,255,255,.13)}" + C + " nav button[aria-pressed=true]{background:#fff}" + C + " nav button[aria-pressed=true] svg{stroke:#14172a}",
    C + " nav button.end{background:#f0354b}",
    P + " nav button.end{width:108px;height:64px;border-radius:32px}",
    // ring / connected / done: bar er map eki thake, tai laf dey na
    C + "[data-call=ring] nav button:not(.end){display:grid;visibility:hidden}",
    C + "[data-call=done] nav{display:flex;visibility:hidden}",
    C + " .orb{transition:margin .4s ease,width .4s ease}",
    // shona (listening, class "") ar bola (speaking, class "sp") alada
    C + " .wv{height:56px;align-items:center;gap:6px}" + C + " .wv s{width:8px!important;border-radius:8px}",
    C + ":not(.sp):not(.off) .wv s{height:8px!important;background:#7fe3ff;animation:hear 1.4s ease-in-out infinite!important}" + C + " .wv s:nth-child(3n+2){animation-delay:.18s!important}" + C + " .wv s:nth-child(3n){animation-delay:.36s!important}@keyframes hear{50%{transform:translateY(-7px);opacity:.55}}",
    C + ".sp .wv s{height:44px!important;background:linear-gradient(#6fb4ff,#a77bff,#ff7ac3);animation:talk .7s ease-in-out infinite alternate!important}@keyframes talk{from{transform:scaleY(.2)}to{transform:scaleY(1)}}",
    C + ".sp .wv{transform:scaleY(calc(.85 + var(--lv)*.4))}" + C + ".sp .wv s:nth-child(odd){animation-duration:.5s!important}",
    C + ".sp .orb em{background:linear-gradient(145deg,#a77bff,#ff6fae)!important;animation:blob 2.4s ease-in-out infinite alternate!important}@keyframes blob{0%{border-radius:50%}50%{border-radius:44% 56% 52% 48%}100%{border-radius:55% 45% 46% 54%}}",
    C + ".sp h3{color:#ffc4e4}" + C + ":not(.sp):not(.off) h3{color:#9fe9ff}",
    // thamun button er jayga age theke rakha, tai niche-r button ar nore na; lekha boro jayga pay
    P + ":not([data-call=ring]):not([data-call=done]) .hush{display:block;visibility:hidden}" + P + ".sp:not([data-call=ring]):not([data-call=done]) .hush{visibility:visible}",
    P + " nav{margin-top:auto}" + P + " .cc{flex:1 1 0;font-size:17px}" + P + " .cc div{flex-shrink:0;max-width:92%;color:#fff}",
    P + ":has(.cc div) .orb{width:min(84px,12vh);margin:8px 0 4px}" + P + ":has(.cc div) .hd{margin-top:0!important}" + P + ":has(.cc div) .hd b{font-size:20px}" + P + ":has(.cc div) .wv{height:30px;margin:0}" + P + ":has(.cc div) .wv s{max-height:28px}",
    // chhoto/kaat kora screen: button jeno screen er baire na jay
    "@media(max-height:480px){" + P + " .orb," + P + " .wv{display:none!important}" + P + " .hd{margin:0!important}" + P + " .hd b{font-size:18px}" + P + " nav{padding:8px 12px 18px;margin-bottom:4px}" + P + " nav button{width:48px;height:48px}" + P + " nav button.end{width:90px;height:48px}" + P + " h3{margin:2px 0}}",
    // One UI style chat box o likhito uttor pop up (light)
    "#aip{border-radius:32px!important;background:#f2f3f7!important;box-shadow:0 24px 60px -16px rgba(23,26,53,.35)!important}",
    "#aip header{background:#f2f3f7!important;border:0!important;padding:16px 16px 10px!important}#aip .t b{font-size:19px}",
    "#aip #ail{background:#f2f3f7!important}#aip #ail .m:not(.alert){border:0!important;border-radius:22px!important;box-shadow:none!important;padding:13px 16px}",
    "#aip #ail .me .m:not(.alert){background:#3e6bff!important;color:#fff}",
    "#aip #ais{background:#f2f3f7!important}#aip #ais button{border:0;border-radius:99px!important;background:#fff!important}",
    "#aip #aif{background:#fff!important;border:0!important;border-radius:28px;margin:0 10px;padding:6px 12px!important}#aip #aid{background:#f2f3f7!important}",
    "#aians{border-radius:32px!important;border:0!important;background:#f2f3f7!important}",
    "#aians .ah{background:#f2f3f7!important;border:0!important;padding:16px 14px 10px 22px!important;font-size:19px}",
    "#aians .abd{margin:0 10px 12px;padding:18px!important;background:#fff;border-radius:24px}",
    "#aians .close{border:0!important;border-radius:99px!important;background:#e4e6ee!important;color:#171a35!important}",
    // sada ambient gradient: halka neel, beguni, golapi abha
    C + "{background:radial-gradient(circle at calc(10% + var(--am)*.6) 12%,rgba(110,160,255,.38),transparent 50%),radial-gradient(circle at calc(95% - var(--am)*.5) 45%,rgba(190,140,255,.30),transparent 48%),radial-gradient(circle at calc(30% + var(--am)*.4) 100%,rgba(255,150,200,.28),transparent 55%),#fff!important;color:#171a35!important}",
    C + " .hd b{color:#171a35!important}" + C + " .hd span," + C + " h3{color:#4b5170!important}" + C + ".sp h3{color:#a0287a!important}" + C + ":not(.sp):not(.off) h3{color:#1d54c9!important}",
    C + ":not(.sp):not(.off) .wv s{background:#3e6bff!important}",
    C + " .cc div," + C + " .np{background:rgba(255,255,255,.85)!important;color:#171a35!important;box-shadow:0 2px 10px rgba(40,50,100,.08)}" + C + " .cc div.me{background:#3e6bff!important;color:#fff!important}",
    C + " .vg button," + C + " .hush," + C + " .big{background:#fff!important;color:#171a35!important;border:1px solid #dfe2ee!important}" + C + " .vg button[aria-pressed=true]{background:#171a35!important;color:#fff!important}",
    C + " nav," + C + " nav button," + C + " nav button::after," + C + " .np *{color:#171a35!important}" + P + " nav{background:rgba(255,255,255,.7)!important;box-shadow:0 8px 30px rgba(40,50,100,.12)}",
    C + " nav button:not(.end){background:#eef0f7!important}" + C + " nav button:not(.end) svg{stroke:#171a35!important}" + C + " nav button[aria-pressed=true]:not(.end){background:#171a35!important}" + C + " nav button[aria-pressed=true]:not(.end) svg{stroke:#fff!important}" + C + " nav button.end::after{color:#171a35!important}",
    // chat box o call screen er moto sada ambient gradient
    "#aip{background:radial-gradient(circle at calc(10% + var(--am)*.6) 12%,rgba(110,160,255,.38),transparent 50%),radial-gradient(circle at calc(95% - var(--am)*.5) 45%,rgba(190,140,255,.30),transparent 48%),radial-gradient(circle at calc(30% + var(--am)*.4) 100%,rgba(255,150,200,.28),transparent 55%),#fff!important;animation:amb 9s ease-in-out infinite alternate}",
    "#aip header,#aip #ail,#aip #ais,#aip #aid{background:transparent!important}",
    "#aip #ail .r:not(.me) .m:not(.alert){background:rgba(255,255,255,.85)!important;box-shadow:0 2px 10px rgba(40,50,100,.08)!important}",
    "#aip #aif{background:rgba(255,255,255,.75)!important;box-shadow:0 8px 30px rgba(40,50,100,.12)}",
    "@media(prefers-reduced-motion:reduce){#aip{animation:none!important}}",
    // box gulo round hobe na; likhito box eo eki gradient
    "#aip,#aip #ailv,#aians{border-radius:18px!important}#aians .abd{border-radius:14px!important}",
    // message box: ekta-i porishkar box
    "#aip #aif{background:transparent!important;box-shadow:none!important;border:0!important;margin:0!important;padding:8px 12px 4px!important}",
    "#aip #aibox{background:#fff!important;border:1px solid #dfe2ee!important;border-radius:18px!important;box-shadow:0 4px 16px rgba(40,50,100,.10)!important;padding:6px 8px!important;align-items:center}",
    "#aip #aif #aibox button{border-radius:12px!important}#aip #aiq{background:transparent!important}",
    "#aians{background:radial-gradient(circle at 10% 12%,rgba(110,160,255,.38),transparent 50%),radial-gradient(circle at 95% 45%,rgba(190,140,255,.30),transparent 48%),radial-gradient(circle at 30% 100%,rgba(255,150,200,.28),transparent 55%),#fff!important}",
    "#aians .ah{background:rgba(255,255,255,.85)!important}#aians .abd{background:rgba(255,255,255,.88)!important}",
    "@media(prefers-reduced-motion:reduce){#aip #ailv{animation:none!important}}",
  ].join("");
  var ring = function (r: number, w: number, dash: string, op: number, c?: string) { return '<circle cx="150" cy="150" r="' + r + '" fill="none" stroke="#4fe3ff" stroke-width="' + w + '" stroke-dasharray="' + dash + '" opacity="' + op + '"' + (c ? ' class="' + c + '"' : "") + "/>"; };
  box.querySelector(".orb")!.innerHTML = '<svg viewBox="0 0 300 300" aria-hidden="true">' + ring(144, 1, "2 8", .6) + ring(130, 3, "180 40 60 40", .9, "a") + ring(112, 10, "3 9", .45, "b") + ring(92, 1, "none", .5) + ring(78, 6, "90 32", .8, "a") + "</svg><em></em>";
  box.querySelector(".hd b")!.textContent = "ক্লাস সহায়ক";
  box.querySelector(".orb")!.innerHTML = '<em>' + AGENT + '</em>';
  var vg = document.createElement("div"); vg.className = "vg";
  ["female", "male"].forEach(function (g) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = g === "female" ? "Female" : "Male"; b.setAttribute("data-g", g);
    b.onclick = function () { if (live && live.upAt && live.ws && g !== live.voice) { pick(g); switchVoice(g); } };
    vg.appendChild(b);
  });
  box.insertBefore(vg, box.querySelector("nav"));
  function pick(g: string) { Array.prototype.forEach.call(vg.children, function (b: any) { b.setAttribute("aria-pressed", String(b.getAttribute("data-g") === g)); }); }
  function level(v: number) { box.style.setProperty("--lv", String(Math.min(1, v * 5).toFixed(2))); }
  // phone er moto tone: ringback (tring-tring) ar call kete gele tut-tut
  function tone(ac: any, out: any, hz: number[], at: number, dur: number) {
    hz.forEach(function (f) { var o = ac.createOscillator(); o.frequency.value = f; o.connect(out); o.start(at); o.stop(at + dur); });
  }
  function gain(ac: any) { var g = ac.createGain(); g.gain.value = 0.08; g.connect(ac.destination); return g; }
  function ringStart(me: any) {
    // asol phone call er "tuuut ... tuuut": lomba ek-ta sur, norom shuru-shesh, phone line er moto filter
    var out = me.ac.createGain(), lp = me.ac.createBiquadFilter();
    out.gain.value = 1; lp.type = "lowpass"; lp.frequency.value = 1200;
    out.connect(lp); lp.connect(me.ac.destination);
    var burst = function () {
      var t = me.ac.currentTime + 0.05, env = me.ac.createGain();
      env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(0.09, t + 0.03);
      env.gain.setValueAtTime(0.09, t + 0.97); env.gain.linearRampToValueAtTime(0, t + 1);
      env.connect(out); tone(me.ac, env, [400, 425, 450], t, 1);
    };
    burst();
    var timer = setInterval(burst, 3000);
    me.ringAt = Date.now();
    me.ringStop = function () { clearInterval(timer); out.disconnect(); };
  }
  function unring(me: any) { clearTimeout(me.noAnswer); if (me.ringStop) me.ringStop(); me.ringStop = null; }
  function mmss(ms: number) { var n = Math.max(0, Math.floor(ms / 1000)); return (("0" + Math.floor(n / 60)).slice(-2) + ":" + ("0" + (n % 60)).slice(-2)).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[+d]; }); }
  var doneTimer: any;
  function endLive(msg?: string, hangup?: boolean) {
    var l = live; live = null;
    box.removeAttribute("data-call"); stayAwake(false);
    if (l) unring(l);
    noTap(); pending = null;
    stopSong();
    mini(false);
    saveLive(l); beat(l, 1);
    var done = chats().filter(function (v) { return v.id === vid; })[0];
    if (l && done && !busy) show(done);
    if (l) {
      if (l.ws) l.ws.close();
      if (l.mic) l.mic.getTracks().forEach(function (t: any) { t.stop(); });
      clearInterval(l.timer);
    }
    if (l && hangup && l.ac.state !== "closed") {
      var out = gain(l.ac), t = l.ac.currentTime + 0.05;
      for (var i = 0; i < 3; i++) tone(l.ac, out, [425], t + i * 0.35, 0.2);
      box.setAttribute("data-call", "done"); level(0);
      mode("off", l.t0 ? "কল শেষ · " + mmss(Date.now() - l.t0) : "কল কেটে দেওয়া হলো");
      doneTimer = setTimeout(function () { l.ac.close(); if (!live) { box.removeAttribute("data-call"); box.hidden = true; } }, 1400);
      return;
    }
    if (l) l.ac.close();
    if (msg) mode("off", msg); else box.hidden = true;
  }
  (box.querySelector(".end") as HTMLElement).onclick = function () { endLive("", true); };
  new MutationObserver(function () { if (p.hidden && !box.hidden) endLive(); }).observe(p, { attributes: true, attributeFilter: ["hidden"] });
  talk.onclick = function () { startLive(); };
  // kontho bodlate notun songjog lage; mic ager tai thake, tai abar permission chay na
  function switchVoice(g: string) {
    var l = live; live = null;
    saveLive(l); beat(l, 1); clearInterval(l.timer); quiet(l); l.ws.close(); if (l.node) l.node.disconnect();
    try { localStorage.setItem("cr_voice", g); } catch (e) {}
    startLive({ mic: l.mic, ac: l.ac, t0: l.t0, hello: g === "female" ? "মেয়ে কণ্ঠে বলছি, বলুন" : "ছেলে কণ্ঠে বলছি, বলুন" });
  }
  function reconnect(hello: string) {
    var l = live; live = null;
    saveLive(l); beat(l, 1); clearInterval(l.timer); quiet(l); if (l.ws) l.ws.close(); if (l.node) l.node.disconnect();
    startLive({ mic: l.mic, ac: l.ac, hello: hello, tries: l.tries, muted: l.muted, t0: l.t0 });
  }
  // songjog hothat kete gele nije nije abar jora lage (porpor 5 bar porjonto)
  function again(me: any, why: string) {
    if (me.tries >= 5) { endLive(why); return deviceSay("সংযোগ শেষ হয়েছে। ইন্টারনেট দেখে আবার চালু করুন"); }
    if (!me.tries) deviceSay("সংযোগ কেটে গেছে, আবার যুক্ত হচ্ছি");
    me.tries++; clearInterval(me.timer); if (me.node) me.node.disconnect(); quiet(me);
    mode("off", "সংযোগ কেটে গেছে, আবার যুক্ত হচ্ছি…");
    setTimeout(function () { if (live === me) reconnect("আবার যুক্ত হয়েছি, বলুন"); }, 1500 * me.tries);
  }
  // obosthar kotha mukhe bola: songjog thakle AI-er konthe, na thakle phone-er Bangla konthe
  function say(t: string) {
    if (live && live.upAt && live.ws && live.ws.readyState === 1) {
      live.ws.send(JSON.stringify({ realtimeInput: { text: '(অ্যাপের ঘোষণা। শুধু এই কথাটা বলো, আর কিছু না: "' + t + '")' } }));
    } else deviceSay(t);
  }
  function deviceSay(t: string) {
    var sp = window.speechSynthesis; if (!sp || song) return;
    var v = sp.getVoices().filter(function (x) { return /^bn/i.test(x.lang); })[0];
    var u = new SpeechSynthesisUtterance(t); u.lang = "bn-BD"; if (v) u.voice = v;
    sp.cancel(); sp.speak(u);
  }
  function micOn(m: any) { return !!m && m.getAudioTracks().some(function (t: any) { return t.readyState === "live"; }); }
  // onno app ba lock screen theke fire ele awaz abar chalu
  document.addEventListener("visibilitychange", function () { if (!document.hidden && live && live.ac) { live.ac.resume(); if (live.upAt) stayAwake(true); } });
  // "female voice e zao" / "ছেলে ভয়েসে বলো": voice shobdo na thakle kichu hoy na
  function wanted(text: string) {
    var s = text.toLowerCase().normalize("NFC");
    if (!/voice|ভয়েস|ভয়েজ|কণ্ঠ|কন্ঠ|গলা|গলায়|\b(vois|gola|konto|kontho)/.test(s.normalize("NFC"))) return "";
    if (/female|ফিমেল|মেয়ে|মহিলা|\b(meye|meyeli|mohila|lady|girl)/.test(s)) return "female";
    if (/\bmale\b|ছেলে|পুরুষ|(^|\s)মেল(\s|$)|\b(chele|cele|purush|boy)\b/.test(s)) return "male";
    return "";
  }
  // "কল কেটে দাও" / "ফোন রাখো" / "bye": puro kotha-r sheshe thaklei kol kate
  function hangWords(text: string) {
    var s = text.toLowerCase().normalize("NFC").replace(/[।.,!?]/g, " ").replace(/\s+/g, " ").trim();
    if (s.length > 60 || /(^| )(না|নি|কিভাবে|কীভাবে|কেন|na|kivabe|keno|how|why|don'?t)( |$)/.test(s)) return false;
    var tail = "( (তো|এখন|প্লিজ|ভাই|please|now|to|ekhon))*$";
    return new RegExp(("(কল|ফোন|লাইন) ?(টা |টি )?(কেটে ?(দাও|দেন|দিন|দে)|কেটে|কাটো|কাটেন|কাটুন|কাট|কাট করো|রাখো|রাখেন|রাখুন|রাখছি|রাখি|বন্ধ (করো|করেন|করুন|কর|করে (দাও|দেন|দিন))|ক্লোজ( (করো|করেন|করুন|করে (দাও|দেন|দিন)))?|এন্ড( করো)?)" + tail).normalize("NFC")).test(s) ||
      new RegExp("(call|phone|line) (ta )?(kete ?(dao|den|de)|kato|katen|kat|rakho|rakhen|rakhi|bondho koro|bondo koro|close( koro)?|end( koro)?|cut( koro)?)" + tail).test(s) ||
      /(^| )(end|cut|close|disconnect) (the )?call( please)?$|hang ?up$|হ্যাং ?আপ( করো)?$/.test(s) ||
      new RegExp("^((ok|okay|ওকে|আচ্ছা|accha) )?(bye( bye)?|বাই( বাই)?|বিদায়|আল্লাহ হাফেজ|খোদা হাফেজ|allah hafez)$".normalize("NFC")).test(s);
  }
  // AI biday bola shesh korle kol kete jay
  function goodbye(me: any) {
    if (me.bye) return;
    me.bye = Date.now(); me.byeSpoke = false;
    var t = setInterval(function () {
      if (live !== me) return clearInterval(t);
      var n = Date.now() - me.bye;
      if (n > 9000 || (!me.out.length && !me.gen && n > (me.byeSpoke ? 1000 : 3500))) { clearInterval(t); endLive("", true); }
    }, 250);
  }
  // kol cholar somoy screen jeno ghumiye na jay
  var awake: any = null;
  async function stayAwake(on: boolean) {
    try {
      if (!on) { if (awake) awake.release(); awake = null; }
      else if ((navigator as any).wakeLock && (!awake || awake.released)) awake = await (navigator as any).wakeLock.request("screen");
    } catch (e) {}
  }
  function lastGroup(me: any) {
    var u = me.turns.filter(function (t: any) { return t.me; }).pop();
    return u ? spokenGroup(u.t) : "";
  }
  async function startLive(keep?: any) {
    if (live) return;
    if (!keep) { vlog = []; vid = "v" + Date.now(); }
    if (!keep) { hush(); clearTimeout(doneTimer); box.setAttribute("data-call", "ring"); }
    box.hidden = false; if (!keep) { words.textContent = ""; words.classList.remove("no"); cap.setAttribute("aria-pressed", "false"); }
    clock.textContent = ""; mute.setAttribute("aria-pressed", "false"); mode("off", keep ? "কণ্ঠ বদলাচ্ছি…" : "কল হচ্ছে…");
    var me: any;
    try {
      me = live = { ac: keep ? keep.ac : new ((window as any).AudioContext || (window as any).webkitAudioContext)(), at: 0, out: [], who: "" };
      me.tries = (keep && keep.tries) || 0; me.t0 = keep && keep.t0;
      if (keep) { me.mic = keep.mic; me.muted = keep.muted; if (me.muted) mute.setAttribute("aria-pressed", "true"); }
      me.ac.resume();
      var opt = { audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } }, first = false;
      if (!keep) try { first = (await (navigator as any).permissions.query({ name: "microphone" })).state === "prompt"; } catch (e) {}
      var mic = keep && micOn(keep.mic) ? keep.mic : await navigator.mediaDevices.getUserMedia(opt);
      if (first) {
        mic.getTracks().forEach(function (t: any) { t.stop(); }); me.ac.close();
        await new Promise(function (ok) { setTimeout(ok, 500); });
        if (live !== me) return;
        me.ac = new ((window as any).AudioContext || (window as any).webkitAudioContext)(); me.ac.resume();
        mic = await navigator.mediaDevices.getUserMedia(opt);
      }
      var voice = ""; try { voice = localStorage.getItem("cr_voice") || ""; } catch (e) {}
      me.voice = voice === "female" ? "female" : "male"; pick(me.voice);
      if (live !== me) { mic.getTracks().forEach(function (t) { t.stop(); }); return; }
      me.mic = mic;
      if (!keep) {
        ringStart(me); mode("off", "রিং হচ্ছে…");
        me.noAnswer = setTimeout(function () { if (live === me) endLive("কল ধরা গেল না, আবার কল দিন"); }, 30000);
      }
      var r = await fetch("/api/live", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ g: curGroup(), who: who(), d: dev(), voice: me.voice, n: myName() }) });
      var j = await r.json();
      if (live !== me) return;
      if (!j.token) return endLive(j.error || "চালু করা গেল না");
      me.sid = j.sid; me.turns = []; me.kept = []; me.left = j.left; me.more = j.more; me.total = Date.now() + (j.total || j.left) * 1000; me.end = Date.now() + j.left * 1000;
      var ws = me.ws = new WebSocket("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=" + encodeURIComponent(j.token));
      ws.binaryType = "arraybuffer";
      ws.onopen = function () { ws.send(JSON.stringify({ setup: { model: j.model } })); };
      ws.onclose = function (ev: any) {
        console.warn("live closed", ev.code, ev.reason);
        if (live !== me) return;
        if (me.bye) return endLive("", true);
        var why = "সংযোগ শেষ হয়েছে (" + ev.code + (ev.reason ? ": " + String(ev.reason).slice(0, 90) : "") + ")";
        if (!me.upAt && !keep) return endLive(why); // ekbar-o chalu hoy ni
        if (me.upAt && Date.now() - me.upAt > 30000) me.tries = 0;
        again(me, why);
      };
      ws.onmessage = function (e) {
        if (live !== me) return;
        var m = JSON.parse(typeof e.data === "string" ? e.data : new TextDecoder().decode(e.data));
        // server songjog bondho korar age janay: kotha shesh holei notun songjog
        if (m.goAway) me.renew = true;
        if (m.setupComplete) {
          var answer = function () {
          if (live !== me || ws.readyState !== 1) return;
          unring(me); box.setAttribute("data-call", "on"); stayAwake(true); if (!keep && navigator.vibrate) navigator.vibrate(60);
          me.upAt = Date.now(); if (!me.t0) me.t0 = me.upAt;
          mode("", keep ? keep.hello : "বলুন, শুনছি…"); listen(me);
          // prothom bar chalu holei AI nije salam/hello bole (reconnect-e noy)
          if (keep) say(keep.hello);
          else if ((window as any).crParty && (window as any).crParty()) {
            var pt = (window as any).crParty();
            ws.send(JSON.stringify({ realtimeInput: { text: "(কথা শুরু হলো। অ্যাপে এখন উৎসব চালু আছে: " + pt.greet + " " + (pt.sub || "") + (pt.soon ? " (সামনে আসছে)" : "") + "। ছোট করে হ্যালো বলে এই উৎসবের শুভেচ্ছা জানাও, দুই বাক্যের বেশি না। এখন কোনো টুল ডাকবে না।)" } }));
          }
          else ws.send(JSON.stringify({ realtimeInput: { text: "(কথা শুরু হলো। বন্ধুর ফোন ধরার মতো ছোট করে বলো, যেমন হ্যালো, হ্যাঁ বলো, কী খবর। এক বাক্যের বেশি না। এখন কোনো টুল ডাকবে না।)" } }));
          var t0 = Date.now(), tick = function () {
            var left = Math.max(0, Math.ceil((me.end - Date.now()) / 1000)), all = Math.max(0, Math.ceil((me.total - Date.now()) / 1000)), n = Math.floor((Date.now() - t0) / 1000);
            clock.textContent = mmss(Date.now() - me.t0) + (all <= 60 ? " · বাকি " + mmss(all * 1000) : "");
            if (n && n % 10 === 0) { saveLive(me); beat(me); }
            if (me.ac.state !== "running") me.ac.resume();
            if (left && (!micOn(me.mic) || (me.renew && !me.bye && !song && !me.gen && !me.out.length))) return reconnect("আবার যুক্ত হয়েছি, বলুন");
            if (!left) { if (me.more) reconnect("আবার যুক্ত হয়েছি, বলুন"); else { endLive("আজকের কথা বলার সময় শেষ"); deviceSay("আজকের কথা বলার সময় শেষ"); } }
          };
          me.timer = setInterval(tick, 1000); tick();
          };
          if (keep) answer(); else setTimeout(answer, Math.max(0, me.ringAt + 4200 - Date.now()));
        }
        ((m.toolCall && m.toolCall.functionCalls) || []).forEach(function (x: any) {
          me.acted = true;
          if (x.name === "end_call") {
            if (song) return endLive("", true);
            me.shown = true; goodbye(me);
            ws.send(JSON.stringify({ toolResponse: { functionResponses: [{ id: x.id, name: x.name, response: { result: "ok, say one very short goodbye now; the call ends after it" } }] } }));
            return;
          }
          if (x.name === "song_control") {
            me.shown = true;
            ws.send(JSON.stringify({ toolResponse: { functionResponses: [{ id: x.id, name: x.name, response: { result: control(String((x.args || {}).action || "")) } }] } }));
            return;
          }
          if (x.name === "stop_song" || (song && !(x.name === "show_screen" && (x.args || {}).screen === "home") && !(/^play_(my_)?song$/.test(x.name) && (song.listen || /চালাও|বাজাও|প্লে|অন্য|\bplay\b|chalao|bajao/i.test(song.heard))))) {
            // gaan er lyrics shune onno kono kaj jeno na hoy
            if (x.name === "stop_song") stopSong();
            me.shown = true;
            ws.send(JSON.stringify({ toolResponse: { functionResponses: [{ id: x.id, name: x.name, response: { result: x.name === "stop_song" ? "stopped" : "ignored, a song is playing" } }] } }));
            return;
          }
          if (x.name === "show_answer") {
            me.shown = true; showAnswer(String((x.args || {}).question || "") + " (চিত্রসহ বুঝিয়ে দাও)");
            ws.send(JSON.stringify({ toolResponse: { functionResponses: [{ id: x.id, name: x.name, response: { result: "the written answer with a diagram is loading on screen; now explain the topic aloud in simple steps and tell the user to look at the diagram" } }] } }));
          }
          if (x.name === "page_action") {
            me.shown = true;
            var done = pageAct(String((x.args || {}).action || "list"), String((x.args || {}).label || ""), String((x.args || {}).value ?? ""));
            var tell = function (result: string) { if (live === me && ws.readyState === 1) ws.send(JSON.stringify({ toolResponse: { functionResponses: [{ id: x.id, name: x.name, response: { result: result } }] } })); };
            // click er por ektu opekkha kore AI-ke janano hoy screen-e ki holo
            if (done.indexOf("clicked ") === 0) setTimeout(function () { tell(hideNums(done) + "\nafter the click:\n" + screenText(topLayer() || document.body)); }, 1200);
            else tell(done);
          }
          if (x.name === "play_song") {
            me.shown = true;
            playSong(me, String((x.args || {}).query || ""), function (result) { ws.send(JSON.stringify({ toolResponse: { functionResponses: [{ id: x.id, name: x.name, response: { result: result } }] } })); });
          }
          if (x.name === "play_my_song") {
            me.shown = true;
            playMine(me, function (result) { ws.send(JSON.stringify({ toolResponse: { functionResponses: [{ id: x.id, name: x.name, response: { result: result } }] } })); });
          }
          if (x.name === "hack_warning") {
            me.shown = true; scare();
            ws.send(JSON.stringify({ toolResponse: { functionResponses: [{ id: x.id, name: x.name, response: { result: "warning is on screen; now scold and warn as instructed" } }] } }));
          }
          if (x.name === "class_info") {
            me.shown = true;
            var reply = function (result: string) { if (live === me && ws.readyState === 1) ws.send(JSON.stringify({ toolResponse: { functionResponses: [{ id: x.id, name: x.name, response: { result: result } }] } })); };
            var want1 = (x.args || {}).group || lastGroup(me) || curGroup();
            if (!want1) return reply("group unknown: ask the user which group (A1, B1, A2 or B2)");
            fetch("/api/liveinfo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ g: want1, date: (x.args || {}).date || "" }) })
              .then(function (r) { return r.json(); }).then(function (j) { reply(j.info || "could not load: " + j.error); })
              .catch(function () { reply("could not load the latest data; tell the user to check the internet"); });
          }
          if (x.name !== "show_screen") return;
          me.shown = true;
          var grp = (x.args || {}).group || lastGroup(me) || curGroup();
          if ((x.args || {}).screen === "home") stopSong();
          var ok = showScreen((x.args || {}).screen, (x.args || {}).date, grp);
          var screen = String((x.args || {}).screen);
          setTimeout(function () {
            if (live !== me || ws.readyState !== 1) return;
            var res = ok ? checkOpened(screen) : "NOT opened: could not open it";
            ws.send(JSON.stringify({ toolResponse: { functionResponses: [{ id: x.id, name: x.name, response: { result: res + (grp && res.indexOf("shown") === 0 ? " (group " + grp + ")" : "") } }] } }));
          }, 900);
        });
        if (song) {
          var sc = m.serverContent; if (!sc || live !== me) return;
          if (sc.inputTranscription && sc.inputTranscription.text) {
            song.heard = (song.heard + sc.inputTranscription.text).slice(-60);
            (song.el.querySelector(".hear") as HTMLElement).textContent = "শুনলাম: " + song.heard.slice(-40);
            if (/(কল|ফোন)\s*(টা\s*)?(কেটে|কাটো|কাটেন|রাখো|রাখেন)|\b(call|phone)\s*(ta\s*)?(kete|kato|rakho)/i.test(song.heard)) return endLive("", true);
            if (/গান\s*(টা\s*)?(বন্ধ|থামা|থামো)|স্টপ|স্টাপ|ইস্টপ|सटॉप|स्टॉप|स्टाप|সং\s*(টা\s*)?বন্ধ|\bstop|\b(gan|gaan)\s*(ta\s*)?(bondho|bondo|thamao|thamo)/i.test(song.heard)) stopSong();
            else if (saysHome(song.heard)) { stopSong(); showScreen("home"); }
            else if (/পরের\s*গান|নেক্সট|\bnext\b|porer\s*(gan|gaan)/i.test(song.heard)) control("next");
            else if (/পজ|একটু\s*থাম|\bpause\b/i.test(song.heard)) control("pause");
            else if (song.paused && /(আবার|গান)\s*(টা\s*)?(চালাও|চালু)|\bresume\b|\b(gan|gaan|abar)\s*(calao|chalao|calu|chalu)/i.test(song.heard)) control("resume");
          }
          if (sc.turnComplete) me.drop = me.gen = false;
          return;
        }
        var f = m.toolCall && (m.toolCall.functionCalls || []).filter(function (x: any) { return x.name === "set_voice"; })[0];
        if (f) {
          var g = f.args && f.args.gender;
          if ((g === "male" || g === "female") && g !== me.voice) return switchVoice(g);
          ws.send(JSON.stringify({ toolResponse: { functionResponses: [{ id: f.id, name: f.name, response: { result: "already using this voice" } }] } }));
        }
        var c = m.serverContent; if (!c) return;
        if (c.interrupted) { quiet(me); me.drop = me.gen = false; }
        ((c.modelTurn && c.modelTurn.parts) || []).forEach(function (x: any) { if (x.inlineData) { me.gen = true; if (me.bye) me.byeSpoke = true; if (!me.drop) play(me, x.inlineData.data); } });
        [["me", c.inputTranscription], ["ai", c.outputTranscription]].forEach(function (t: any) {
          if (!t[1] || !t[1].text) return;
          if (me.who !== t[0]) { me.who = t[0]; words.appendChild(document.createElement("div")).className = t[0]; var turn = { me: t[0] === "me" ? 1 : 0, t: "" }; me.turns.push(turn); vlog.push(turn); if (turn.me) me.acted = me.nudged = false; }
          typeCap(words.lastElementChild, t[1].text); me.turns[me.turns.length - 1].t += t[1].text;
          if (t[0] === "me" && me.out.length && /থাম|চুপ|থাক|\b(stop|thamo|thamen|chup)\b/i.test(me.turns[me.turns.length - 1].t)) quiet(me);
        });
        var want = c.inputTranscription && me.who === "me" ? wanted(me.turns[me.turns.length - 1].t) : "";
        if (want && want !== me.voice) return switchVoice(want);
        if (c.turnComplete) {
          var last = me.turns.filter(function (t: any) { return t.me; }).pop();
          if (!song && !me.shown && last && !last.done && !/লেখ|লিখ|বসা|সিলেক্ট|বাছ|পাঠা|চাপ|নামাও|উঠাও|হ্যাঁ|\b(type|likh|bosao|select|click|scroll|send|submit)/i.test(last.t.normalize("NFC"))) { var w = intent(last.t); if (/কাকে বলে|সংজ্ঞা|সূত্র|চিত্র|ম্যাথমেটিক্যাল|ব্যাখ্যা|kake bole|definition|diagram/i.test(last.t)) showAnswer(last.t); else if (w.length) { showScreen(w[0], w[1], spokenGroup(last.t) || curGroup()); me.acted = true; } }
          // AI mukhe "khulchi" bollo kintu kono tool chalalo na: take mone koriye dewa
          var reply1 = me.turns[me.turns.length - 1];
          if (!song && !me.acted && !me.nudged && reply1 && !reply1.me && /(খুলছি|খুলে দিচ্ছি|খুলে দিলাম|খুলেছি|ওপেন কর(ছি|লাম|ে দিচ্ছি|ে দিলাম)|দেখাচ্ছি|দেখিয়ে দিচ্ছি|প্রদর্শন করছি)/.test(String(reply1.t).normalize("NFC"))) {
            me.nudged = true;
            ws.send(JSON.stringify({ realtimeInput: { text: "(App note: you said you were opening or showing something, but you called no tool, so nothing changed on screen. Call the right tool now. If there is none, say that you could not open it.)" } }));
          }
          if (last && !last.done && hangWords(last.t)) goodbye(me);
          if (last) last.done = true;
          me.shown = false;
        }
        if (c.turnComplete) me.drop = me.gen = false;
        if (c.turnComplete || c.interrupted) saveLive(me);
      };
    } catch (e: any) {
      if (live === me && keep && !(e && e.name === "NotAllowedError")) return again(me, "চালু করা গেল না, ইন্টারনেট দেখুন");
      if (live === me) endLive(e && e.name === "NotAllowedError" ? "মাইক বন্ধ করা আছে। ব্রাউজারের ঠিকানার পাশের আইকনে চাপ দিয়ে Microphone → Allow করুন" : "চালু করা গেল না");
    }
  };
  // mic er awaz 16kHz PCM kore pathano
  function listen(me: any) {
    var src = me.ac.createMediaStreamSource(me.mic), node = me.ac.createScriptProcessor(4096, 1, 1), step = me.ac.sampleRate / 16000;
    node.onaudioprocess = function (e: any) {
      if (live !== me || me.ws.readyState !== 1) return;
      var a = e.inputBuffer.getChannelData(0), n = Math.floor(a.length / step), v = new DataView(new ArrayBuffer(n * 2)), s = "";
      if (!me.out.length) { var q = 0; for (var h = 0; h < a.length; h++) q += a[h] * a[h]; level(me.muted ? 0 : Math.sqrt(q / a.length)); }
      // AI bolar somoy user jore kotha bolle (porpor 3 tukro) nijei thame
      if (!me.muted && me.out.length) {
        var sum = 0; for (var k = 0; k < a.length; k++) sum += a[k] * a[k];
        me.loud = Math.sqrt(sum / a.length) > 0.12 ? (me.loud || 0) + 1 : 0;
        if (me.loud >= 4) quiet(me);
      } else me.loud = 0;
      for (var i = 0; i < n; i++) {
        if (!i && song) { var pw = 0; for (var g = 0; g < a.length; g++) pw += a[g] * a[g]; if (Math.sqrt(pw / a.length) > 0.04) song.open = Date.now() + 900; }
        var from = Math.floor(i * step), to = Math.max(from + 1, Math.min(a.length, Math.floor((i + 1) * step))), add = 0;
        for (var j = from; j < to; j++) add += a[j];
        v.setInt16(i * 2, me.muted || me.hold || (song && !song.listen && !(song.open > Date.now())) ? 0 : Math.max(-1, Math.min(1, add / (to - from))) * 32767, true);
      }
      new Uint8Array(v.buffer).forEach(function (b) { s += String.fromCharCode(b); });
      me.ws.send(JSON.stringify({ realtimeInput: { audio: { data: btoa(s), mimeType: "audio/pcm;rate=16000" } } }));
    };
    src.connect(node); node.connect(me.ac.destination); me.node = node;
  }
  // AI-er awaz (24kHz PCM) porpor bajano
  function play(me: any, data: string) {
    if (song || me.hold) return;
    var s = atob(data), buf = me.ac.createBuffer(1, s.length >> 1, 24000), a = buf.getChannelData(0);
    for (var i = 0; i < a.length; i++) { var n = s.charCodeAt(i * 2) | (s.charCodeAt(i * 2 + 1) << 8); a[i] = (n > 32767 ? n - 65536 : n) / 32768; }
    var x = me.ac.createBufferSource(); x.buffer = buf; x.connect(me.ac.destination);
    if (me.at < me.ac.currentTime) me.at = me.ac.currentTime + 0.2; x.start(me.at); me.at += buf.duration;
    me.out.push(x); mode("sp", "বলছি…");
    for (var p0 = 0; p0 < a.length; p0 += 2400) (function (from: number) { var q = 0, to = Math.min(a.length, from + 2400); for (var k = from; k < to; k++) q += a[k] * a[k]; var v = Math.sqrt(q / (to - from)); setTimeout(function () { if (live === me && me.out.indexOf(x) >= 0) level(v); }, (me.at - buf.duration - me.ac.currentTime) * 1000 + from / 24); })(p0);
    x.onended = function () { me.out = me.out.filter(function (o: any) { return o !== x; }); if (live === me && !me.out.length) idle(me); };
  }
  // keyboard khulle chat box ta keyboard er upore thake
  var vv = window.visualViewport;
  function fit() {
    var on = !!vv && !p.hidden && matchMedia("(max-width:600px)").matches;
    p.style.height = on ? vv!.height + "px" : ""; p.style.top = on ? vv!.offsetTop + "px" : ""; p.style.bottom = on ? "auto" : "";
    if (on && document.activeElement === q) log.scrollTop = log.scrollHeight;
  }
  if (vv) { vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); }
  q.addEventListener("focus", function () { setTimeout(fit, 300); });
  q.addEventListener("blur", function () { setTimeout(fit, 300); });
  function submit() {
    if (busy || sending) return; sending = true;
    loading.then(function () { var pics = photos.slice(); return join(pics).then(function (img) {
      sending = false; if (busy || (!q.value.trim() && !img)) return;
      applyEdit(); photos = []; drawPrev();
      var text = q.value.trim(); if (pics.length > 1 && !text) text = "এই ছবিগুলো বুঝিয়ে দাও।";
      ask(text, false, img, pics);
    }); }).catch(function () { sending = false; q.placeholder = "ছবি পাঠানো গেল না"; });
  }
  // puro chat box ar voice screen: eki ambient gradient, kom round
  var amb = document.createElement("style"), A3 = "html body #aip#aip#aip";
  var BG = "radial-gradient(120% 55% at 0% 0%,#d3e0ff 0,transparent 60%),radial-gradient(110% 55% at 100% 22%,#f2d6ff 0,transparent 60%),radial-gradient(120% 60% at 100% 100%,#ffdfd3 0,transparent 60%),radial-gradient(110% 60% at 0% 88%,#d2f4ef 0,transparent 60%),#fff";
  var GLASS = "background:rgba(255,255,255,.78)!important;border:1px solid rgba(255,255,255,.95)!important;box-shadow:0 4px 16px -8px rgba(79,70,229,.28)!important";
  amb.textContent = [
    A3 + "{background:" + BG + "!important}",
    A3 + " header," + A3 + " #ail," + A3 + " #ais," + A3 + " #aif," + A3 + " #aid{background:transparent!important}",
    A3 + " #ail .m:not(.alert){" + GLASS + ";border-radius:14px!important}",
    A3 + " #ail .me .m:not(.alert){background:linear-gradient(120deg,#e4e9ff,#f3e4ff)!important}",
    A3 + " #ais button," + A3 + " #ail .m button:not(.lvc){" + GLASS + ";border-radius:10px!important}",
    A3 + " #ail .lvc{border-radius:10px!important}",
    A3 + " #aif #aibox{" + GLASS + ";border-radius:16px!important}",
    A3 + " #aif #aimenu{border-radius:12px!important}",
    A3 + " #ailv{background:" + BG + "!important;animation:none!important}",
    A3 + " *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}",
    A3 + " #ailv .cc div," + A3 + " #ailv .np{border-radius:12px!important}",
    A3 + " #ailv .cc div:not(.me)," + A3 + " #ailv .np{" + GLASS + "}",
    A3 + " #ailv .cc div.me{background:linear-gradient(100deg,#4f46e5,#9333ea)!important;color:#fff!important}",
    A3 + " #ailv .vg button," + A3 + " #ailv nav button," + A3 + " #ailv .big{border-radius:10px!important}",
    A3 + ":not(.mini) #ailv nav{border-radius:18px!important}",
    A3 + ":not(.mini) #ailv nav button.end{border-radius:14px!important}",
    "@media(min-width:601px){" + A3 + "{border-radius:16px!important}}",
    A3 + ".mini{border-radius:14px!important}",
    // call-er majher orb, status ar wave
    A3 + ":not(.mini) #ailv .orb em{width:80%!important;height:80%!important;margin:auto;background:radial-gradient(circle at 30% 22%,#8ea2ff,#5b4fe9 45%,#7c2fd0 100%)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.55),0 0 0 calc(9px + var(--lv)*8px) rgba(255,255,255,.75),0 0 0 calc(10px + var(--lv)*8px) rgba(99,102,241,.22),0 0 0 calc(23px + var(--lv)*18px) rgba(255,255,255,.35),0 0 0 calc(24px + var(--lv)*18px) rgba(99,102,241,.12),0 22px 44px -6px rgba(91,63,214,.45)!important}",
    A3 + ":not(.mini) #ailv .orb em svg{width:66%!important;height:66%!important}",
    "html body #aib#aib .av svg{width:30px!important;height:30px!important}",
    "html body #aib#aib .av{background:radial-gradient(circle at 30% 22%,#8ea2ff,#5b4fe9 45%,#7c2fd0)!important;display:grid;place-items:center}",
    A3 + ":not(.mini) #ailv h3{display:flex;align-items:center;gap:8px;align-self:center;width:fit-content;max-width:90%;flex:none;margin:12px auto 8px;padding:7px 14px;font-size:13.5px!important;font-weight:600;line-height:1.5;color:#1e1b3a!important;background:rgba(255,255,255,.88);border:1px solid rgba(99,102,241,.16);border-radius:10px;box-shadow:0 4px 14px -8px rgba(79,70,229,.35)}",
    A3 + ":not(.mini) #ailv h3:empty{display:none}",
    A3 + ":not(.mini) #ailv h3::before{content:'';width:8px;height:8px;flex:none;border-radius:50%;background:#16a34a}",
    A3 + ":not(.mini) #ailv.sp h3::before{background:#7c3aed}" + A3 + ":not(.mini) #ailv.off h3::before{background:#94a3b8}",
    A3 + ":not(.mini) #ailv .wv s{width:4px!important;background:linear-gradient(#6366f1,#a855f7)!important}",
    A3 + ":not(.mini) #ailv.off .wv{visibility:hidden}",
    A3 + ":not(.mini) #ailv:not(.sp):not(.off) .wv s{height:14px!important}" + A3 + ":not(.mini) #ailv:not(.sp):not(.off) .wv s:nth-child(3n+2){height:22px!important}",
  ].join("");
  document.head.appendChild(amb);
})();
