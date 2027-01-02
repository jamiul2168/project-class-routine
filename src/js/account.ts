// Login / registration (ichchha moto) + sob device e sync
(function () {
  var KEYS = ["cr_chats","cr_defgrp","cr_mem_u","cr_me","cr_theme","cr_voice","cr_gpa","cr_gpnm","cr_bk","cr_nzmy","cr_nzadj","cr_nztab","cr_asr"];
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
  var json = function (s, d) { try { return JSON.parse(s) || d; } catch (e) { return d; } };
  var S: any = json(get("cr_acc"), null), busy = false;
  var inApp = (function () { try { return sessionStorage.getItem("cr_apk") !== null; } catch (e) { return false; } })();
  var gated = function () { return inApp && !S; };
  var keepS = function () { set("cr_acc", S ? JSON.stringify(S) : null); };
  function api(path: string, body: any) {
    return fetch(CR_API + "/api/u/" + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .catch(function () { throw { message: "ইন্টারনেট সংযোগ দেখুন" }; })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw { message: j.error || "সমস্যা হয়েছে", status: r.status }; return j; }); });
  }
  function local() { var o: any = {}; KEYS.forEach(function (k) { var v = get(k); if (v != null) o[k] = v; }); return o; }
  // 3-way merge: base = shesh sync, mine = ei device, theirs = server
  function pick(b: any, m: any, t: any) { return m === b ? t : m; }
  function merge(base: any, mine: any, theirs: any) {
    var out: any = {};
    KEYS.forEach(function (k) {
      if (k !== "cr_chats") { var v = pick(base[k], mine[k], theirs[k]); if (v != null) out[k] = v; return; }
      var by = function (s: any) { var o: any = {}; json(s, []).forEach(function (c: any) { o[c.id] = c; }); return o; };
      var B = by(base[k]), M = by(mine[k]), T = by(theirs[k]), all: any = [];
      Object.keys(Object.assign({}, M, T)).forEach(function (id) {
        var m = M[id], t = T[id];
        if (m && t) all.push((t.at || 0) > (m.at || 0) ? t : m);
        else if (!B[id] || (m || t).at > B[id].at) all.push(m || t); // notun; na hole delete kora
      });
      all.sort(function (a: any, b: any) { return b.at - a.at; });
      all = all.slice(0, 20);
      while (all.length > 1 && new Blob([JSON.stringify(all)]).size > 700000) all.pop();
      if (all.length) out[k] = JSON.stringify(all);
    });
    return out;
  }
  function sync(server?: any): Promise<any> {
    if (!S || busy) return Promise.resolve(false);
    busy = true;
    var changed = false, tries = 0;
    function step(r: any): any {
      if (!S) return;
      var mine = local(), theirs = json(r.data, {}), base = json(get("cr_acc_base"), {}), next = merge(base, mine, theirs);
      KEYS.forEach(function (k) { if (next[k] !== mine[k]) { set(k, next[k] == null ? null : next[k]); changed = true; } });
      var body = JSON.stringify(next);
      if (body === JSON.stringify(merge(theirs, theirs, theirs))) { set("cr_acc_base", body); return; }
      return api("save", { token: S.token, data: body, rev: r.rev }).then(function (x) {
        if (x.conflict) { if (++tries < 3) return step(x); return; }
        set("cr_acc_base", body);
      });
    }
    return (server ? Promise.resolve(server) : api("me", { token: S.token }).then(function (r) { S.user = r.user; keepS(); return r; }))
      .then(step)
      .catch(function (e) { if (e.status === 401) { S = null; keepS(); gate(); } })
      .then(function () { busy = false; paint(); return changed; });
  }

  // One UI style: boro title, gol field, pill button, phone e niche theke sheet
  var css = document.createElement("style");
  css.textContent = [
    // sync card er niche account card
    "#acb{display:flex;align-items:center;gap:12px;box-sizing:border-box;width:100%;margin:10px 0 12px;padding:12px;border:1px solid #e5e9f2;border-radius:18px;background:rgba(255,255,255,.85);color:#0f172a;font-family:inherit;text-align:left;cursor:pointer;box-shadow:0 8px 20px -14px rgba(30,41,90,.4)}",
    "#acb i{flex:none;width:44px;height:44px;border-radius:13px;background:linear-gradient(135deg,#f472b6,#8b5cf6 55%,#6366f1) center/cover;color:#fff;box-shadow:0 8px 16px -10px rgba(139,92,246,.9);display:grid;place-items:center;font-style:normal;font-size:19px;font-weight:700}#acb svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}",
    "#acb>span{flex:1;min-width:0;line-height:1.4}#acb b{display:block;font-size:15px;overflow-wrap:anywhere}#acb small{display:block;font-size:12px;color:#64748b}#acb em{flex:none;padding:10px 20px;border-radius:99px;background:#fff;color:#4f46e5;border:1px solid #dcdcf5;box-shadow:0 8px 20px -12px rgba(30,41,90,.55);font-style:normal;font-size:13px;font-weight:700}",
    "#acb em.aclogin{color:#fff;border-color:transparent;background:linear-gradient(135deg,#db2777,#7c3aed 55%,#4f46e5);font-size:14px;animation:acgo 1.8s ease-out infinite}@keyframes acgo{0%{box-shadow:0 0 0 0 rgba(124,58,237,.6)}70%,100%{box-shadow:0 0 0 10px rgba(124,58,237,0)}}@media(prefers-reduced-motion:reduce){#acb em.aclogin{animation:none;box-shadow:0 0 0 3px rgba(124,58,237,.3)}}",
    "#ctc[hidden]{display:none!important}",
    "#acb:focus-visible,#acd :focus-visible{outline:3px solid #a5b4fc;outline-offset:2px}",
    // box: kom round, glass + ambient alo
    "#acd{box-sizing:border-box;width:min(calc(100% - 24px),400px);max-width:calc(100% - 24px);max-height:92vh;max-height:92dvh;overflow:auto;border:1px solid rgba(255,255,255,.75);border-radius:18px;padding:22px 18px 18px;color:#0f172a;font:inherit;text-align:left;background:radial-gradient(90% 40% at 0% 0%,rgba(150,178,255,.45),transparent 70%),radial-gradient(85% 40% at 100% 22%,rgba(225,165,255,.34),transparent 70%),radial-gradient(95% 42% at 100% 100%,rgba(255,185,155,.38),transparent 70%),radial-gradient(85% 42% at 0% 78%,rgba(140,225,210,.36),transparent 70%),rgba(255,255,255,.97);-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px);box-shadow:0 30px 70px -24px rgba(40,30,20,.5),inset 0 1px 0 #fff}",
    "#acd::backdrop{background:rgba(15,23,42,.42);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}",
    "#acd h2{margin:0 2px 2px;font-size:28px;line-height:1.35}#acd .sub{margin:0 2px 16px;color:#475569;font-size:15px}",
    "#acd button{font:inherit;cursor:pointer;border:0;color:#0f172a;background:none}",
    "#acd .seg{display:flex;gap:4px;padding:4px;border-radius:14px;background:rgba(99,102,241,.09);border:1px solid rgba(99,102,241,.18);margin-bottom:14px}#acd .seg button{flex:1;padding:10px;border-radius:10px;font-size:16px;font-weight:700;color:#475569}#acd .seg button[aria-pressed=true]{background:#fff;color:#3730a3;box-shadow:0 2px 10px rgba(30,41,90,.14)}",
    "#acd .card{position:relative;margin-bottom:14px}#acd label{display:block;margin-bottom:11px}#acd [hidden]{display:none!important}",
    "#acd label>span{display:block;margin:0 2px 5px;font-size:14.5px;font-weight:700;color:#334155}#acd label:focus-within>span{color:#0f172a}",
    "#acd input:not([type=file]){box-sizing:border-box;width:100%;height:52px;border:1px solid rgba(99,102,241,.28);border-radius:12px;background:rgba(255,255,255,.93);padding:0 14px;font:inherit;font-size:18px;color:#0f172a;outline:0;transition:border-color .15s,box-shadow .15s}",
    "#acd input::placeholder{color:#64748b;opacity:1;font-size:16px}#acd input:focus{background:#fff;border-color:#6366f1;box-shadow:0 0 0 4px rgba(79,70,229,.18)}#acd input[readonly]{background:rgba(255,255,255,.65)}",
    "#acd .pw{position:relative}#acd .pw input{padding-right:70px!important}#acd .pw button{position:absolute;right:4px;top:4px;height:44px;padding:0 10px;color:#4f46e5;font-size:15px;font-weight:700}",
    "#acd .card.row-list{background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.8);border-radius:14px;padding:2px 14px}#acd .row{padding:10px 0}#acd .row+.row{border-top:1px solid rgba(99,102,241,.16)}#acd .row span{display:block;font-size:14px;color:#475569}#acd .row b{font-size:18px;overflow-wrap:anywhere}",
    // shob button shada
    "#acd .p,#acd .q{display:block;width:100%;padding:14px;border-radius:12px;font-size:17px;font-weight:700;margin-top:9px;background:#fff;border:1px solid #fff;box-shadow:0 8px 20px -12px rgba(30,41,90,.6)}#acd .p{color:#fff;border:0;background:linear-gradient(135deg,#db2777 0%,#8b5cf6 50%,#4f46e5 100%);box-shadow:0 10px 22px -10px rgba(139,92,246,.85),inset 0 1px 0 rgba(255,255,255,.35)}#acd .p:disabled{opacity:.6}#acd .q{background:rgba(255,255,255,.9);color:#334155}",
    "#acd .e:not(:empty){margin:0 2px 8px;color:#b01733;font-size:15px;font-weight:700}",
    "#acd .av{width:96px;height:96px;margin:0 auto 10px;border-radius:50%;background:linear-gradient(135deg,#f472b6,#8b5cf6 55%,#6366f1) center/cover;color:#fff;display:grid;place-items:center;font-size:38px;font-weight:700}#acd .c{text-align:center}",
    // roll search overlay (pointer-events none: likha thamte hobe na)
    "#acd .ov{position:absolute;left:-4px;right:-4px;bottom:-4px;z-index:2;pointer-events:none;display:grid;place-content:center;justify-items:center;gap:8px;text-align:center;padding:12px;border-radius:14px;background:rgba(255,255,255,.92);border:1px solid #fff;-webkit-backdrop-filter:blur(9px);backdrop-filter:blur(9px)}",
    "#acd .ov i{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:26px;font-weight:700;color:#0f172a;background:#fff;box-shadow:0 8px 22px -10px rgba(30,41,90,.6)}#acd .ov b{font-size:19px}#acd .ov small{font-size:14.5px;color:#475569}",
    "#acd .ov svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}#acd .ov.on svg{animation:acs 1.1s linear infinite}@keyframes acs{0%{transform:rotate(0) translate(3px) rotate(0)}100%{transform:rotate(360deg) translate(3px) rotate(-360deg)}}@media(prefers-reduced-motion:reduce){#acd .ov.on svg{animation:none}}"
  ,
    "#acd svg.ic{flex:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}",
    "#acd .f{position:relative}#acd .f>svg.ic{position:absolute;left:14px;top:16px;color:#6366f1;pointer-events:none}#acd .f input{padding-left:44px!important}",
    "#acd .pw button{display:grid;place-items:center;width:44px;padding:0}",
    "#acd .seg button,#acd .p,#acd .q{display:flex;align-items:center;justify-content:center;gap:8px}",
    "#acd .bar{display:flex;gap:9px}#acd .bar>button{flex:1;min-width:0;padding-left:8px;padding-right:8px}#acd .bar>.p{flex:1.7}",
    "#acd .tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:2px}#acd .tiles button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 4px;border-radius:12px;background:#fff;font-size:14px;font-weight:700;color:#0f172a;box-shadow:0 8px 20px -14px rgba(30,41,90,.7)}#acd .tiles svg.ic{width:24px;height:24px}",
    "#acd button:disabled{opacity:.65;cursor:progress}#acd .spin{animation:acr .8s linear infinite}@keyframes acr{to{transform:rotate(360deg)}}",
    "#acd .ok{margin:0 2px 10px;color:#11703a;font-size:15px;font-weight:700;text-align:center}",
    "#acd .seg{border-radius:99px}#acd .seg button{border-radius:99px}#acd input:not([type=file]){border-radius:16px}",
    "#acd .bar{flex-direction:row;align-items:center;gap:10px;margin-top:4px}#acd .bar>button{margin:0;white-space:nowrap}",
    "#acd .bar>.p{flex:1.6;height:50px;padding:0 10px;border-radius:99px;background:#fff;color:#4f46e5;border:1px solid #dcdcf5;box-shadow:0 8px 20px -12px rgba(30,41,90,.55)}",
    "#acd .bar>.q{flex:1;height:50px;padding:0 10px;border:1px solid #cbd5e1;border-radius:99px;background:rgba(255,255,255,.7);box-shadow:none;color:#475569;font-size:16px}#acd .bar>.q svg{display:none}",
    "#acd svg.ic{background:none;box-shadow:none;border-radius:0}",
    "#acd .ov{left:0;right:0;bottom:auto;display:grid;grid-template-columns:auto auto;grid-template-rows:auto auto;place-content:center;justify-items:start;align-items:center;column-gap:10px;row-gap:0;text-align:left;padding:7px 12px;border-radius:16px;background:rgba(255,255,255,.97);border:1px solid #dcdcf5;box-shadow:0 10px 22px -14px rgba(30,41,90,.6)}#acd .ov[hidden]{display:none}",
    "#acd .ov i{grid-row:1/3;width:32px;height:32px;font-size:15px;box-shadow:none;background:#eef0ff;color:#4f46e5}#acd .ov svg{width:17px;height:17px}#acd .ov b{font-size:14.5px;line-height:1.3}#acd .ov small{font-size:12px;line-height:1.3}",
    "#acd .ov.win{left:50%;right:auto;width:min(250px,90%);transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px;padding:18px 14px 16px;border-radius:22px;background:#fff;border:1px solid #d5f3df;box-shadow:0 24px 50px -18px rgba(22,120,60,.5);animation:acwin .35s cubic-bezier(.2,.9,.3,1.4)}",
    "#acd .ov.win i{width:56px;height:56px;margin-bottom:6px;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;box-shadow:0 0 0 7px #e7f8ed}#acd .ov.win svg{width:30px;height:30px;stroke-width:3}#acd .ov.win em{order:-1;font-style:normal;font-size:18px;font-weight:700;color:#15803d}#acd .ov.win b{font-size:15px}#acd .ov.win small{font-size:13px}",
    "#acd .ov.win em{order:-1}#acd .ov.win i{order:-2}@keyframes acwin{from{opacity:0;transform:translateX(-50%) scale(.8)}}@media(prefers-reduced-motion:reduce){#acd .ov.win{animation:none}}",
    "#acd .xb{position:absolute;right:12px;top:12px;width:40px;height:40px;padding:0;border-radius:50%;display:grid;place-items:center;background:#fff;border:1px solid #dcdcf5;color:#4f46e5;box-shadow:0 8px 18px -12px rgba(30,41,90,.6)}",
    "#acd .bar.two{flex-direction:row;gap:10px;margin-top:12px}#acd .bar.two>.q{flex:1;width:auto;height:50px;padding:0 10px;display:flex;border-radius:99px;background:#fff;border:1px solid #dcdcf5;box-shadow:0 8px 20px -12px rgba(30,41,90,.55);color:#4f46e5;font-size:16px}#acd .bar.two>.q svg{display:block}#acd .bar.two>[data-a=out]{color:#be123c;border-color:#f8d3dc}"
  ].join("");
  document.head.appendChild(css);
  var btn = document.createElement("button"); btn.id = "acb"; btn.type = "button";
  var bar = document.querySelector(".abar");
  if (bar) bar.after(btn); else document.body.appendChild(btn);
  var dlg: any = document.createElement("dialog"); dlg.id = "acd"; document.body.appendChild(dlg);
  var $q = function (s: string): any { return dlg.querySelector(s); };
  var first = function (n: string) { var w = String(n || "").trim().split(/\s+/)[0] || ""; return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); };
  function paint() {
    var u = S && S.user;
    // login thakle "mobile number jog korun" box dorkar nai (website o app)
    var ctc = document.getElementById("ctc"); if (ctc) ctc.hidden = !!u;
    btn.innerHTML = '<i><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg></i><span><b>আপনার অ্যাকাউন্ট</b><small>এক লগইন, সব ডিভাইস ✨</small></span><em class="aclogin">লগইন</em>';
    btn.setAttribute("aria-label", u ? "Welcome back, " + (u.nick || u.name) : "লগইন বা রেজিস্ট্রেশন");
    if (!u) return;
    var i: any = btn.querySelector("i"), name = u.nick || first(u.name);
    if (u.photo) { i.textContent = ""; i.style.backgroundImage = "url(" + u.photo + ")"; } else i.textContent = name.charAt(0);
    btn.querySelector("b")!.textContent = u.nick || u.name;
    btn.querySelector("small")!.textContent = "ক্লাস রোল " + u.roll;
    btn.querySelector("em")!.textContent = "প্রোফাইল"; btn.querySelector("em")!.className = "";
  }
  var err = function (e: any) { var x = $q(".e"); if (x) x.textContent = e.message || e; };
  var P: any = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    hash: '<path d="M5 9h15M4 15h15M10 3 8 21M16 3l-2 18"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 10h5M7 14h9"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    eye: '<path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    off: '<path d="M4 4l16 16M10 5.200A9 9 0 0 1 12 5c6.400 0 10 7 10 7a17 17 0 0 1-2.500 3.400M6.500 6.600C3.600 8.500 2 12 2 12s3.600 7 10 7a9.600 9.600 0 0 0 4-.900"/>',
    login: '<path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5M10 17l5-5-5-5M15 12H3"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    add: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.500"/>',
    edit: '<path d="M4 20h4L19 9a2.800 2.800 0 0 0-4-4L4 16zM13.500 6.500l4 4"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    alert: '<path d="M12 7v6M12 17h.01"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    load: '<path d="M21 12a9 9 0 1 1-9-9"/>'
  };
  var ic = function (n: string, c?: string) { return '<svg class="ic' + (c ? " " + c : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + "</svg>"; };
  var bt = function (cls: string, icon: string, text: string, a?: string) { return "<button " + (a ? 'type="button" data-a="' + a + '" ' : "") + 'class="' + cls + '">' + ic(icon) + "<span>" + text + "</span></button>"; };
  // button e loading; ferot function ta dile ager obosthay fire
  function load(b: any, text: string) {
    var old = b.innerHTML; b.disabled = true; b.setAttribute("aria-busy", "true");
    b.innerHTML = ic("load", "spin") + "<span>" + text + "</span>";
    return function () { b.disabled = false; b.removeAttribute("aria-busy"); b.innerHTML = old; };
  }
  var inp = function (n: string, t: string, icon: string, x?: string) { return "<label><span>" + t + '</span><div class="f">' + ic(icon) + '<input name="' + n + '" ' + (x || "required") + "></div></label>"; };
  var pwf = function (n: string, t: string, x: string) { return "<label><span>" + t + '</span><div class="f pw">' + ic("lock") + '<input name="' + n + '" type="password" required ' + x + '><button type="button" data-a="eye" aria-label="পাসওয়ার্ড দেখুন">' + ic("eye") + "</button></div></label>"; };
  var NICK = 'required maxlength="20" autocomplete="nickname" placeholder="যে নামে ডাকব, যেমন: রাফি"';

  function submit(f: any, busy: string, run: (body: any) => Promise<any>) {
    f.onsubmit = function (e: any) {
      e.preventDefault();
      var body: any = {}; new FormData(f).forEach(function (val, k) { body[k] = val; });
      var done = load(f.querySelector(".p"), busy); err("");
      run(body).catch(function (x) { done(); err(x); });
    };
  }

  // shartto: board / reg admin on korle tobei
  function extra(f: any) {
    var show = function (n: string, on: boolean) { var i = f.elements[n]; i.required = on; i.closest("label").hidden = !on; };
    show("board", false); show("reg", false);
    api("config", {}).then(function (c) { if (!f.isConnected) return; show("board", c.board); show("reg", c.reg); }).catch(function () {});
  }

  function profile(msg?: string) {
    var u = S.user;
    dlg.innerHTML = '<button type="button" class="xb" data-a="x" aria-label="বন্ধ করুন">' + ic("x") + '</button><div class="av"></div><h2 class="c"></h2><p class="sub c"></p><div class="card row-list"></div><input type="file" accept="image/*" hidden><div class="e"></div>' + (msg ? '<div class="ok" role="status">' + msg + "</div>" : "") +
      '<div class="tiles"><button type="button" data-a="pick">' + ic("cam") + "<span>ছবি</span></button><button type=\"button\" data-a=\"edit\">" + ic("edit") + '<span>এডিট</span></button><button type="button" data-a="pass">' + ic("lock") + "<span>পাসওয়ার্ড</span></button></div>" +
      '<div class="bar two">' + bt("q", "out", "লগআউট", "out") + bt("q", "x", "বন্ধ করুন", "x") + "</div>";
    if (u.photo) $q(".av").style.backgroundImage = "url(" + u.photo + ")"; else $q(".av").textContent = (u.nick || first(u.name)).charAt(0);
    $q("h2").textContent = u.nick || u.name; $q(".sub").textContent = u.nick ? u.name : "";
    [["ক্লাস রোল", u.roll + " (" + u.g + ")"], ["বোর্ড রোল", u.board], ["রেজিস্ট্রেশন নম্বর", u.reg], ["মোবাইল", u.phone]].forEach(function (x) {
      if (!x[1]) return;
      var d = document.createElement("div"); d.className = "row"; d.innerHTML = "<span></span><b></b>";
      d.firstElementChild!.textContent = x[0]; d.lastElementChild!.textContent = x[1]; $q(".card").appendChild(d);
    });
    $q("input[type=file]").onchange = photo;
  }

  function editView() {
    var u = S.user, must = u.nick === "";
    dlg.innerHTML = "<h2>" + (must ? "নিকনেম দিন" : "প্রোফাইল এডিট") + '</h2><p class="sub">' + (must ? "চালিয়ে যেতে একটা নিকনেম লাগবে" : "নাম আর রোল ছাত্র তালিকা থেকে আসে") + '</p><form><div class="card">' +
      inp("nick", "নিকনেম", "smile", NICK) + inp("phone", "মোবাইল নম্বর", "phone", 'required pattern="01[3-9][0-9]{8}" maxlength="11" title="০১ দিয়ে শুরু ১১ সংখ্যার নম্বর ইংরেজিতে লিখুন" inputmode="tel" placeholder="01XXXXXXXXX"') + inp("board", "বোর্ড রোল", "card", 'inputmode="numeric" placeholder="বোর্ড রোল লিখুন"') + inp("reg", "রেজিস্ট্রেশন নম্বর", "card", 'inputmode="numeric" placeholder="রেজিস্ট্রেশন নম্বর লিখুন"') +
      '</div><div class="e"></div><div class="bar">' + (must ? bt("q", "out", "লগআউট", "out") : bt("q", "back", "ফিরে যান", "back")) + bt("p", "check", "সেভ করুন") + "</div></form>";
    var f = $q("form");
    ["nick", "phone", "board", "reg"].forEach(function (k) { f.elements[k].value = u[k] || ""; });
    extra(f);
    submit(f, "সেভ হচ্ছে…", function (body) {
      body.token = S.token;
      return api("profile", body).then(function (r) { S.user = r.user; keepS(); paint(); profile("প্রোফাইল সেভ হয়েছে"); });
    });
  }

  function passView() {
    dlg.innerHTML = '<h2>পাসওয়ার্ড বদলান</h2><p class="sub">বদলালে অন্য ডিভাইস থেকে লগআউট হয়ে যাবে</p><form><div class="card">' +
      pwf("old", "এখনকার পাসওয়ার্ড", 'autocomplete="current-password" placeholder="আগের পাসওয়ার্ড"') + pwf("password", "নতুন পাসওয়ার্ড", 'minlength="6" autocomplete="new-password" placeholder="কমপক্ষে ৬ অক্ষর"') +
      '</div><div class="e"></div><div class="bar">' + bt("q", "back", "ফিরে যান", "back") + bt("p", "check", "বদলান") + "</div></form>";
    submit($q("form"), "বদলানো হচ্ছে…", function (body) {
      body.token = S.token;
      return api("password", body).then(function () { profile("পাসওয়ার্ড বদলানো হয়েছে"); });
    });
  }

  function view(v: string) {
    dlg.classList.toggle("lock", gated());
    if (S) {
      if (v === "edit" || S.user.nick === "") editView(); else if (v === "pass") passView(); else profile();
      return;
    }
    var reg = v === "reg";
    dlg.innerHTML = "<h2>" + (reg ? "রেজিস্ট্রেশন" : "লগইন") + '</h2><p class="sub">' + (reg ? "ক্লাস রোল দিলে নাম নিজে থেকেই আসবে" : "এক লগইন, সব ডিভাইস ✨") + '</p><div class="seg"><button type="button" data-a="in" aria-pressed="' + !reg + '">' + ic("login") + 'লগইন</button><button type="button" data-a="reg" aria-pressed="' + reg + '">' + ic("add") + 'রেজিস্ট্রেশন</button></div><form><div class="card">' +
      (reg ? inp("roll", "ক্লাস রোল", "hash", 'required inputmode="numeric" autocomplete="off" placeholder="যেমন: 2685xxx"') + inp("name", "নাম", "user", 'readonly placeholder="রোল দিলে নাম আসবে"') + inp("nick", "নিকনেম", "smile", NICK) + inp("phone", "মোবাইল নম্বর", "phone", 'required pattern="01[3-9][0-9]{8}" maxlength="11" title="০১ দিয়ে শুরু ১১ সংখ্যার নম্বর ইংরেজিতে লিখুন" inputmode="tel" placeholder="01XXXXXXXXX"') + inp("board", "বোর্ড রোল", "card", 'inputmode="numeric" placeholder="বোর্ড রোল লিখুন"') + inp("reg", "রেজিস্ট্রেশন নম্বর", "card", 'inputmode="numeric" placeholder="রেজিস্ট্রেশন নম্বর লিখুন"')
           : inp("id", "ক্লাস রোল বা মোবাইল নম্বর", "user", 'required inputmode="numeric" autocomplete="username" placeholder="2685xxx বা 01XXXXXXXXX"')) +
      pwf("password", "পাসওয়ার্ড", 'minlength="6" placeholder="কমপক্ষে ৬ অক্ষর"') + '</div><div class="e"></div><div class="bar">' + (inApp ? "" : bt("q", "x", "এখন না", "x")) + bt("p", reg ? "add" : "login", reg ? "অ্যাকাউন্ট খুলুন" : "লগইন") + "</div></form>";
    var f = $q("form");
    if (reg) {
      extra(f);
      var timer: any, hide: any, card = f.querySelector(".card"), ov = document.createElement("div");
      ov.className = "ov"; ov.hidden = true; ov.setAttribute("role", "status"); card.appendChild(ov);
      var glass = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>';
      var showOv = function (icon: string, title: string, note: string, spin?: boolean) {
        ov.style.top = f.elements.roll.closest("label").offsetHeight + 6 + "px";
        ov.className = spin ? "ov on" : "ov";
        ov.innerHTML = "<i></i><b></b><small></small>";
        ov.querySelector("i")!.innerHTML = icon; ov.querySelector("b")!.textContent = title; ov.querySelector("small")!.textContent = note;
        ov.hidden = false;
        if (!spin) hide = setTimeout(function () { ov.hidden = true; }, 1800);
      };
      f.elements.roll.oninput = function () {
        clearTimeout(timer); clearTimeout(hide); ov.hidden = true;
        f.elements.name.value = ""; f.elements.phone.value = ""; f.elements.phone.readOnly = false; err("");
        var roll = f.elements.roll.value.trim(); if (!roll) return;
        var now = function () { return f.isConnected && f.elements.roll.value.trim() === roll; };
        timer = setTimeout(function () {
          showOv(glass, "রোল খোঁজা হচ্ছে…", roll, true);
          var t0 = Date.now(), wait = function (fn: () => void) { timer = setTimeout(function () { if (now()) fn(); }, Math.max(0, 700 - (Date.now() - t0))); };
          api("lookup", { roll: roll }).then(function (s) {
            if (!now()) return;
            wait(function () {
              f.elements.name.value = s.name; f.elements.phone.value = s.phone; f.elements.phone.readOnly = !!s.phone;
              showOv(ic("check"), s.name, s.taken ? "এই রোলে অ্যাকাউন্ট আছে" : "গ্রুপ " + s.g);
              if (!s.taken) { ov.className = "ov win"; ov.insertAdjacentHTML("beforeend", "<em>সাকসেস! 🎉</em>"); }
              if (s.taken) err("এই রোলে অ্যাকাউন্ট আছে, লগইন করুন");
            });
          }).catch(function (e) {
            if (!now()) return;
            wait(function () { showOv(ic("alert"), e.message || "সমস্যা হয়েছে", "রোলটি আরেকবার দেখে নিন"); err(e); });
          });
        }, 700);
      };
    }
    submit(f, reg ? "অ্যাকাউন্ট খোলা হচ্ছে…" : "লগইন হচ্ছে…", function (body) {
      return api(reg ? "register" : "login", body).then(function (r) {
        S = { token: r.token, user: r.user }; keepS(); set("cr_acc_base", null);
        dlg.classList.remove("lock");
        return sync(r).then(function (ch) { if (ch) location.reload(); else if (inApp && S && S.user.nick !== "") dlg.close(); else view(""); });
      });
    });
  }

  function photo(this: any) {
    var raw = this.files[0]; if (!raw) return;
    (window as any).crHeic(raw).then(function (file: File) {
    var img = new Image(), url = URL.createObjectURL(file);
    img.onerror = function () { err("ছবিটি পড়া গেল না"); };
    img.onload = function () {
      var c = document.createElement("canvas"), s = Math.min(img.width, img.height); c.width = c.height = 256;
      c.getContext("2d")!.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 256, 256);
      URL.revokeObjectURL(url);
      var data = c.toDataURL("image/jpeg", 0.8), done = load($q("[data-a=pick]"), "আপলোড…");
      api("photo", { token: S.token, photo: data }).then(function () { S.user.photo = data; keepS(); paint(); profile("ছবি সেভ হয়েছে"); }).catch(function (e) { done(); err(e); });
    };
    img.src = url;
    });
  }

  function logout() {
    var t = S.token, done = load($q("[data-a=out]"), "লগআউট…");
    // age shesh sync, tarpor ei device theke nijer data muche fela
    sync().then(function () {
      var same = JSON.stringify(merge({}, local(), {})) === get("cr_acc_base");
      if (!same && !confirmOut) { confirmOut = true; done(); err("সিঙ্ক হয়নি। তবুও লগআউট করতে আবার চাপুন (নতুন ডাটা হারাবে)।"); return; }
      api("logout", { token: t }).catch(function () {});
      KEYS.concat("cr_acc", "cr_acc_base").forEach(function (k) { set(k, null); });
      location.reload();
    });
  }
  var confirmOut = false;

  btn.onclick = function () { confirmOut = false; view("in"); dlg.showModal(); };
  dlg.onclick = function (e: any) {
    var t = e.target.closest("[data-a]"); if (!t) return;
    var a = t.getAttribute("data-a");
    if (a === "x") dlg.close();
    else if (a === "eye") { var p = t.parentNode.querySelector("input"), hid = p.type === "password"; p.type = hid ? "text" : "password"; t.innerHTML = ic(hid ? "off" : "eye"); t.setAttribute("aria-label", hid ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"); }
    else if (a === "pick") $q("input[type=file]").click();
    else if (a === "out") logout();
    else view(a);
  };
  // login chara app bondho kora jay na (back/Esc diyeo na)
  function gate() { if (!gated()) return; view("in"); if (!dlg.open) dlg.showModal(); }
  dlg.addEventListener("cancel", function (e: any) { if (gated()) e.preventDefault(); });
  dlg.addEventListener("close", function () { setTimeout(gate); });
  paint();
  gate();
  sync().then(function (ch) {
    if (ch) location.reload();
    else if (S && S.user.nick === "" && !dlg.open) { view("edit"); dlg.showModal(); } // purono account: nickname lagbe
  });
  setInterval(function () { if (!document.hidden) sync(); }, 30000);
  document.addEventListener("visibilitychange", function () { sync(); });
})();
