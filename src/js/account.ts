// Login / registration (ichchha moto) + sob device e sync
(function () {
  var KEYS = ["cr_chats","cr_defgrp","cr_mem_u","cr_me","cr_theme","cr_voice","cr_gpa","cr_gpnm","cr_bk","cr_nzmy","cr_nzadj","cr_nztab","cr_asr"];
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
  var json = function (s, d) { try { return JSON.parse(s) || d; } catch (e) { return d; } };
  var S: any = json(get("cr_acc"), null), busy = false;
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
      .catch(function (e) { if (e.status === 401) { S = null; keepS(); } })
      .then(function () { busy = false; paint(); return changed; });
  }

  // One UI style: boro title, gol field, pill button, phone e niche theke sheet
  var css = document.createElement("style");
  css.textContent = [
    // header: logout obosthay lomba login button, login thakle shudhu profile chobi
    "#acb{flex:none;align-self:flex-start;margin:-5px -3px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:56px;height:76px;padding:0;border:1px solid #dfe2ee;border-radius:16px;background:#fff;color:#3343c4;font-family:inherit;font-size:12px;font-weight:700;line-height:1.2;cursor:pointer;box-shadow:0 10px 22px -12px rgba(40,50,120,.55)}",
    "#acb i{width:30px;height:30px;border-radius:50%;background:#eef0ff center/cover;display:grid;place-items:center;font-style:normal}#acb svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}",
    "#acb.in{width:52px;height:52px;border-radius:50%;padding:3px}#acb.in i{width:100%;height:100%;background-color:#4f46e5;color:#fff;font-size:19px}",
    ".hd .hd-top .hd-t span{white-space:normal}",
    "#acb:focus-visible,#acd :focus-visible{outline:3px solid #9db4ff;outline-offset:2px}",
    // box: kom round, glass + ambient alo
    "#acd{box-sizing:border-box;width:min(calc(100% - 24px),400px);max-width:calc(100% - 24px);max-height:92vh;max-height:92dvh;overflow:auto;border:1px solid rgba(255,255,255,.75);border-radius:18px;padding:22px 18px 18px;color:#14172e;font:inherit;text-align:left;background:radial-gradient(120% 55% at 0 0,rgba(129,140,248,.34),transparent 70%),radial-gradient(90% 50% at 100% 22%,rgba(96,165,250,.22),transparent 70%),radial-gradient(110% 55% at 100% 100%,rgba(232,121,249,.24),transparent 70%),radial-gradient(90% 40% at 0 82%,rgba(167,139,250,.2),transparent 70%),rgba(248,248,254,.97);-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px);box-shadow:0 30px 70px -24px rgba(20,24,70,.5),inset 0 1px 0 #fff}",
    "#acd::backdrop{background:rgba(20,24,50,.45);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}",
    "#acd h2{margin:0 2px 2px;font-size:28px;line-height:1.35}#acd .sub{margin:0 2px 16px;color:#424866;font-size:15px}",
    "#acd button{font:inherit;cursor:pointer;border:0;color:#14172e;background:none}",
    "#acd .seg{display:flex;gap:4px;padding:4px;border-radius:14px;background:rgba(99,102,241,.09);border:1px solid rgba(99,102,241,.14);margin-bottom:14px}#acd .seg button{flex:1;padding:10px;border-radius:10px;font-size:16px;font-weight:700;color:#4a5070}#acd .seg button[aria-pressed=true]{background:#fff;color:#14172e;box-shadow:0 2px 10px rgba(40,50,120,.14)}",
    "#acd .card{position:relative;margin-bottom:14px}#acd label{display:block;margin-bottom:11px}#acd [hidden]{display:none!important}",
    "#acd label>span{display:block;margin:0 2px 5px;font-size:14.5px;font-weight:700;color:#2b3052}#acd label:focus-within>span{color:#4338ca}",
    "#acd input:not([type=file]){box-sizing:border-box;width:100%;height:52px;border:1px solid rgba(110,118,170,.3);border-radius:12px;background:rgba(255,255,255,.93);padding:0 14px;font:inherit;font-size:18px;color:#14172e;outline:0;transition:border-color .15s,box-shadow .15s}",
    "#acd input::placeholder{color:#737995;opacity:1;font-size:16px}#acd input:focus{background:#fff;border-color:#6366f1;box-shadow:0 0 0 4px rgba(99,102,241,.18)}#acd input[readonly]{background:rgba(255,255,255,.65)}",
    "#acd .pw{position:relative}#acd .pw input{padding-right:70px!important}#acd .pw button{position:absolute;right:4px;top:4px;height:44px;padding:0 10px;color:#4338ca;font-size:15px;font-weight:700}",
    "#acd .card.row-list{background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.8);border-radius:14px;padding:2px 14px}#acd .row{padding:10px 0}#acd .row+.row{border-top:1px solid rgba(110,118,170,.18)}#acd .row span{display:block;font-size:14px;color:#4a5070}#acd .row b{font-size:18px;overflow-wrap:anywhere}",
    // shob button shada
    "#acd .p,#acd .q{display:block;width:100%;padding:14px;border-radius:12px;font-size:17px;font-weight:700;margin-top:9px;background:#fff;border:1px solid #fff;box-shadow:0 8px 20px -12px rgba(40,50,120,.6)}#acd .p{color:#3730a3}#acd .p:disabled{opacity:.6}#acd .q{background:rgba(255,255,255,.9);color:#2b3052}",
    "#acd .e:not(:empty){margin:0 2px 8px;color:#b01733;font-size:15px;font-weight:700}",
    "#acd .av{width:96px;height:96px;margin:0 auto 10px;border-radius:50%;background:#4f46e5 center/cover;color:#fff;display:grid;place-items:center;font-size:38px;font-weight:700}#acd .c{text-align:center}",
    // roll search overlay (pointer-events none: likha thamte hobe na)
    "#acd .ov{position:absolute;left:-4px;right:-4px;bottom:-4px;z-index:2;pointer-events:none;display:grid;place-content:center;justify-items:center;gap:8px;text-align:center;padding:12px;border-radius:14px;background:rgba(255,255,255,.92);border:1px solid #fff;-webkit-backdrop-filter:blur(9px);backdrop-filter:blur(9px)}",
    "#acd .ov i{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:26px;font-weight:700;color:#3730a3;background:#fff;box-shadow:0 8px 22px -10px rgba(40,50,120,.6)}#acd .ov b{font-size:19px}#acd .ov small{font-size:14.5px;color:#4a5070}",
    "#acd .ov svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}#acd .ov.on svg{animation:acs 1.1s linear infinite}@keyframes acs{0%{transform:rotate(0) translate(3px) rotate(0)}100%{transform:rotate(360deg) translate(3px) rotate(-360deg)}}@media(prefers-reduced-motion:reduce){#acd .ov.on svg{animation:none}}"
  ].join("");
  document.head.appendChild(css);
  var btn = document.createElement("button"); btn.id = "acb"; btn.type = "button";
  (document.querySelector(".hd-top") || document.body).appendChild(btn);
  var dlg: any = document.createElement("dialog"); dlg.id = "acd"; document.body.appendChild(dlg);
  var $q = function (s: string): any { return dlg.querySelector(s); };
  var first = function (n: string) { var w = String(n || "").trim().split(/\s+/)[0] || ""; return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); };
  function paint() {
    var u = S && S.user;
    btn.className = u ? "in" : "";
    btn.innerHTML = u ? "<i></i>" : '<i><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg></i><span>লগইন</span>';
    btn.setAttribute("aria-label", u ? "Welcome back, " + u.name : "লগইন বা রেজিস্ট্রেশন");
    if (!u) return;
    var i: any = btn.querySelector("i"), name = first(u.name);
    if (u.photo) i.style.backgroundImage = "url(" + u.photo + ")"; else i.textContent = name.charAt(0);
  }
  var err = function (e: any) { var x = $q(".e"); if (x) x.textContent = e.message || e; };
  var inp = function (n: string, t: string, x?: string) { return "<label><span>" + t + '</span><input name="' + n + '" ' + (x || "required") + "></label>"; };
  var pwf = '<label><span>পাসওয়ার্ড</span><div class="pw"><input name="password" type="password" required minlength="6" placeholder="কমপক্ষে ৬ অক্ষর"><button type="button" data-a="eye">দেখুন</button></div></label>';

  function view(v: string) {
    if (S) {
      var u = S.user;
      dlg.innerHTML = '<div class="av"></div><p class="sub c" style="margin:0">Welcome back</p><h2 class="c" style="margin-bottom:14px"></h2><div class="card row-list"></div><input type="file" accept="image/*" hidden><div class="e"></div><button class="p" data-a="pick">প্রোফাইল ছবি দিন</button><button class="q" data-a="out">লগআউট</button><button class="q" data-a="x">বন্ধ করুন</button>';
      if (u.photo) $q(".av").style.backgroundImage = "url(" + u.photo + ")"; else $q(".av").textContent = first(u.name).charAt(0);
      $q("h2").textContent = u.name;
      [["ক্লাস রোল", u.roll + " (" + u.g + ")"], ["বোর্ড রোল", u.board], ["রেজিস্ট্রেশন নম্বর", u.reg], ["মোবাইল", u.phone]].forEach(function (x) {
        if (!x[1]) return;
        var d = document.createElement("div"); d.className = "row"; d.innerHTML = "<span></span><b></b>";
        d.firstElementChild!.textContent = x[0]; d.lastElementChild!.textContent = x[1]; $q(".card").appendChild(d);
      });
      $q("input[type=file]").onchange = photo;
      return;
    }
    var reg = v === "reg";
    dlg.innerHTML = "<h2>" + (reg ? "রেজিস্ট্রেশন" : "লগইন") + '</h2><p class="sub">' + (reg ? "ক্লাস রোল দিলে নাম নিজে থেকেই আসবে" : "আপনার ডাটা সব ডিভাইসে পাবেন") + '</p><div class="seg"><button type="button" data-a="in" aria-pressed="' + !reg + '">লগইন</button><button type="button" data-a="reg" aria-pressed="' + reg + '">রেজিস্ট্রেশন</button></div><form><div class="card">' +
      (reg ? inp("roll", "ক্লাস রোল", 'required inputmode="numeric" autocomplete="off" placeholder="যেমন: 2685xxx"') + inp("name", "নাম", 'readonly placeholder="রোল দিলে নাম আসবে"') + inp("phone", "মোবাইল (ঐচ্ছিক)", 'inputmode="tel" placeholder="01XXXXXXXXX"') + inp("board", "বোর্ড রোল", 'inputmode="numeric" placeholder="বোর্ড রোল লিখুন"') + inp("reg", "রেজিস্ট্রেশন নম্বর", 'inputmode="numeric" placeholder="রেজিস্ট্রেশন নম্বর লিখুন"')
           : inp("id", "ক্লাস রোল বা মোবাইল নম্বর", 'required placeholder="2685xxx বা 01XXXXXXXXX"')) +
      pwf + '</div><div class="e"></div><button class="p">' + (reg ? "অ্যাকাউন্ট খুলুন" : "লগইন") + '</button></form><button class="q" data-a="x">এখন না</button>';
    var f = $q("form");
    if (reg) {
      // admin on korle tobei board roll / reg field dekhabe
      var show = function (n: string, on: boolean) { var i = f.elements[n]; i.required = on; i.closest("label").hidden = !on; };
      show("board", false); show("reg", false);
      api("config", {}).then(function (c) { if (!f.isConnected) return; show("board", c.board); show("reg", c.reg); }).catch(function () {});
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
              showOv("✓", s.name, s.taken ? "এই রোলে অ্যাকাউন্ট আছে" : "পাওয়া গেছে, গ্রুপ " + s.g);
              if (s.taken) err("এই রোলে অ্যাকাউন্ট আছে, লগইন করুন");
            });
          }).catch(function (e) {
            if (!now()) return;
            wait(function () { showOv("!", e.message || "সমস্যা হয়েছে", "রোলটি আরেকবার দেখে নিন"); err(e); });
          });
        }, 700);
      };
    }
    f.onsubmit = function (e: any) {
      e.preventDefault();
      var body: any = {}; new FormData(f).forEach(function (val, k) { body[k] = val; });
      var b = f.querySelector(".p"); b.disabled = true; err("");
      api(reg ? "register" : "login", body).then(function (r) {
        S = { token: r.token, user: r.user }; keepS(); set("cr_acc_base", null);
        return sync(r).then(function (ch) { if (ch) location.reload(); else view(""); });
      }).catch(function (x) { b.disabled = false; err(x); });
    };
  }

  function photo(this: any) {
    var file = this.files[0]; if (!file) return;
    var img = new Image(), url = URL.createObjectURL(file);
    img.onerror = function () { err("ছবিটি পড়া গেল না"); };
    img.onload = function () {
      var c = document.createElement("canvas"), s = Math.min(img.width, img.height); c.width = c.height = 256;
      c.getContext("2d")!.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 256, 256);
      URL.revokeObjectURL(url);
      var data = c.toDataURL("image/jpeg", 0.8);
      api("photo", { token: S.token, photo: data }).then(function () { S.user.photo = data; keepS(); paint(); view(""); }).catch(err);
    };
    img.src = url;
  }

  function logout() {
    var t = S.token;
    // age shesh sync, tarpor ei device theke nijer data muche fela
    sync().then(function () {
      var same = JSON.stringify(merge({}, local(), {})) === get("cr_acc_base");
      if (!same && !confirmOut) { confirmOut = true; err("সিঙ্ক হয়নি। তবুও লগআউট করতে আবার চাপুন (নতুন ডাটা হারাবে)।"); return; }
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
    else if (a === "eye") { var p = $q("[name=password]"); p.type = p.type === "password" ? "text" : "password"; t.textContent = p.type === "password" ? "দেখুন" : "লুকান"; }
    else if (a === "pick") $q("input[type=file]").click();
    else if (a === "out") logout();
    else view(a);
  };
  paint();
  sync().then(function (ch) { if (ch) location.reload(); });
  setInterval(function () { if (!document.hidden) sync(); }, 30000);
  document.addEventListener("visibilitychange", function () { sync(); });
})();
