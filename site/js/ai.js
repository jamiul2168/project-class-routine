/* AI helper chat box */
(function () {
  var css = document.createElement("style");
  css.textContent = '#aib,#aip,#aip *{box-sizing:border-box;font-family:"Redaction","ShurjoWeb",system-ui,sans-serif}#aib{position:fixed;right:14px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:70;display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:18px;padding:7px 16px 7px 7px;background:#fff;color:#0f172a;text-align:left;box-shadow:0 12px 30px rgba(30,41,90,.18);cursor:pointer;transition:transform .15s}#aib:active{transform:scale(.96)}#aib i{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;background:var(--soft);color:var(--accent);border:1px solid color-mix(in srgb,var(--accent) 16%,transparent)}#aib b{display:block;font-size:13.5px;line-height:1.3}#aib small{display:block;font-size:11px;line-height:1.3;color:var(--muted);font-style:normal}#aip{position:fixed;right:12px;left:12px;max-width:450px;margin:0 auto;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:100;background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:22px;box-shadow:0 24px 70px rgba(30,41,90,.25);display:flex;flex-direction:column;max-height:70vh;overflow:hidden}#aip[hidden]{display:none}#aip header{display:flex;gap:10px;align-items:center;padding:12px 14px;border-bottom:1px solid var(--line);background:radial-gradient(120px 90px at 100% 0,color-mix(in srgb,var(--accent) 16%,transparent),transparent)}#aip .aic{width:40px;height:40px;border-radius:13px;background:var(--soft);color:var(--accent);display:grid;place-items:center;flex:none}#aip .ait{flex:1;min-width:0;line-height:1.3}#aip .ait b{display:block;font-size:16px}#aip .ait small{font-size:12px;color:var(--muted)}#aig,#aix{height:38px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--accent);font-weight:700;padding:0 10px}#aix{width:38px;padding:0}#ail{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;min-height:150px;background:var(--bg)}#ail p{margin:0;padding:10px 13px;background:var(--card);border:1px solid var(--line);border-left:3px solid var(--accent);border-radius:14px;font-size:14px;white-space:pre-wrap;align-self:flex-start;max-width:90%}#ail p.me{align-self:flex-end;border:0;color:#fff;background:linear-gradient(135deg,#4f46e5,#6366f1)}#aif{display:flex;gap:8px;padding:12px;border-top:1px solid var(--line)}#aiq{flex:1;min-width:0;border:1px solid var(--line);border-radius:14px;padding:11px 13px;font-size:16px;background:var(--bg);color:var(--text);outline-color:var(--accent)}#aif button{border:0;border-radius:14px;padding:0 18px;font-weight:700;color:#fff;background:linear-gradient(135deg,#4f46e5,#6366f1)}';
  document.head.appendChild(css);
  var b = document.createElement("button"); b.id = "aib"; b.type = "button"; b.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z"/></svg>';
  b.innerHTML = '<i>' + b.innerHTML + '</i><span><b>AI সহকারী</b><small>যেকোনো প্রশ্ন করুন</small></span>';
  var p = document.createElement("div"); p.id = "aip"; p.hidden = true;
  p.innerHTML = '<header><i class="aic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z"/></svg></i><span class="ait"><b>AI সহকারী</b><small>পড়াশোনা, রুটিন, যেকোনো প্রশ্ন</small></span><select id="aig" aria-label="Group"><option>A1</option><option>B1</option><option>A2</option><option>B2</option></select><button type="button" id="aix" aria-label="Close">✕</button></header>' +
    '<div id="ail" aria-live="polite"><p>যেকোনো প্রশ্ন করুন। AI ভুল করতে পারে, জরুরি তথ্য মিলিয়ে নিন।</p></div>' +
    '<form id="aif"><input id="aiq" maxlength="1000" placeholder="আপনার প্রশ্ন লিখুন" autocomplete="off"><button>পাঠান</button></form>';
  document.body.append(b, p);
  var $ = function (i) { return document.getElementById(i); }, busy = false, hist = [];
  try { var me = JSON.parse(localStorage.getItem("cr_me") || "null"); if (me && /^[AB][12]$/.test(me.g)) $("aig").value = me.g; } catch (e) {}
  function add(t, mine) { var e = document.createElement("p"); e.textContent = t; if (mine) e.className = "me"; $("ail").appendChild(e); $("ail").scrollTop = $("ail").scrollHeight; return e; }
  b.onclick = function () { p.hidden = !p.hidden; if (!p.hidden) $("aiq").focus(); };
  $("aix").onclick = function () { p.hidden = true; };
  $("aif").onsubmit = function (ev) {
    ev.preventDefault();
    var q = $("aiq").value.trim(); if (!q || busy) return;
    busy = true; $("aiq").value = ""; add(q, true); var w = add("ভাবছি…");
    fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q: q, g: $("aig").value, h: hist.slice(-4) }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { w.textContent = j.a || j.error || "সমস্যা হয়েছে।"; if (j.a) hist.push({ me: 1, t: q }, { t: j.a }); })
      .catch(function () { w.textContent = "ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।"; })
      .then(function () { busy = false; $("ail").scrollTop = $("ail").scrollHeight; });
  };
})();
