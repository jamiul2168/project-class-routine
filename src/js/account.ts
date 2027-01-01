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
    "#acb{flex:none;display:flex;align-items:center;gap:7px;max-width:46%;height:42px;padding:0 16px 0 5px;border:0;border-radius:99px;background:#3e6bff;color:#fff;font:700 13.5px/1.15 inherit;font-family:inherit;cursor:pointer;box-shadow:0 8px 18px -8px rgba(62,107,255,.8)}",
    "#acb i{flex:none;width:32px;height:32px;border-radius:50%;background:#ffffff33 center/cover;display:grid;place-items:center;font-style:normal}#acb svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}",
    "#acb.in{background:#fff;color:#171a35;border:1px solid #dfe2ee;padding-right:13px;box-shadow:0 6px 16px -10px rgba(40,50,100,.5)}#acb.in i{background-color:#3e6bff;color:#fff}",
    "#acb span{min-width:0;text-align:left}#acb small{display:block;font-size:10px;font-weight:500;color:#5b6180;white-space:nowrap}#acb b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".hd .hd-top .hd-t span{white-space:normal}",
    "#acb:focus-visible,#acd :focus-visible{outline:3px solid #9db4ff;outline-offset:2px}",
    "#acd{box-sizing:border-box;width:min(100%,400px);max-width:100%;max-height:92vh;max-height:92dvh;overflow:auto;border:0;border-radius:32px;padding:22px 18px 18px;color:#171a35;font:inherit;text-align:left;background:radial-gradient(circle at 0 0,rgba(110,160,255,.3),transparent 55%),radial-gradient(circle at 100% 30%,rgba(190,140,255,.24),transparent 55%),radial-gradient(circle at 60% 100%,rgba(255,170,160,.24),transparent 55%),#f2f3f7}",
    "#acd::backdrop{background:rgba(20,24,50,.45)}@media(max-width:600px){#acd{margin:auto 0 0;border-radius:32px 32px 0 0;padding-bottom:calc(18px + env(safe-area-inset-bottom,0px))}}",
    "#acd h2{margin:6px 6px 2px;font-size:28px;line-height:1.3}#acd .sub{margin:0 6px 16px;color:#5b6180;font-size:13.5px}",
    "#acd button{font:inherit;cursor:pointer;border:0;color:#171a35;background:none}",
    "#acd .seg{display:flex;gap:4px;padding:4px;border-radius:99px;background:#e4e6ee;margin-bottom:14px}#acd .seg button{flex:1;padding:10px;border-radius:99px;font-weight:600;color:#5b6180}#acd .seg button[aria-pressed=true]{background:#fff;color:#171a35;box-shadow:0 2px 8px rgba(40,50,100,.12)}",
    "#acd .card{background:#fff;border-radius:26px;padding:4px 18px;margin-bottom:14px}#acd .card>*+*:not([hidden]){border-top:1px solid #eceef5}",
    "#acd label,#acd .row{display:block;padding:10px 0}#acd [hidden]{display:none}#acd label span,#acd .row span{display:block;font-size:12px;color:#5b6180}#acd .row b{font-size:16px;overflow-wrap:anywhere}",
    "#acd input:not([type=file]){box-sizing:border-box;width:100%;border:0;background:transparent;padding:4px 0;font:inherit;font-size:16px;color:#171a35;outline:0}#acd label:focus-within span{color:#3e6bff}",
    "#acd .pw{display:flex;gap:8px;align-items:center}#acd .pw button{flex:none;color:#3e6bff;font-size:13px;font-weight:700}",
    "#acd .p,#acd .q{display:block;width:100%;padding:15px;border-radius:99px;font-weight:700;margin-top:8px}#acd .p{background:#3e6bff;color:#fff}#acd .p:disabled{opacity:.6}#acd .q{background:#e4e6ee}",
    "#acd .e:not(:empty){margin:0 6px 8px;color:#c4213c;font-size:13.5px;font-weight:600}",
    "#acd .av{width:96px;height:96px;margin:0 auto 10px;border-radius:50%;background:#3e6bff center/cover;color:#fff;display:grid;place-items:center;font-size:38px;font-weight:700}#acd .c{text-align:center}"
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
    btn.innerHTML = u ? "<i></i><span><small>Welcome back</small><b></b></span>" : '<i><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg></i><span>লগইন</span>';
    btn.setAttribute("aria-label", u ? "Welcome back, " + u.name : "লগইন বা রেজিস্ট্রেশন");
    if (!u) return;
    var i: any = btn.querySelector("i"), name = first(u.name);
    btn.querySelector("b")!.textContent = name;
    if (u.photo) i.style.backgroundImage = "url(" + u.photo + ")"; else i.textContent = name.charAt(0);
  }
  var err = function (e: any) { var x = $q(".e"); if (x) x.textContent = e.message || e; };
  var inp = function (n: string, t: string, x?: string) { return "<label><span>" + t + '</span><input name="' + n + '" ' + (x || "required") + "></label>"; };
  var pwf = '<label><span>পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)</span><div class="pw"><input name="password" type="password" required minlength="6"><button type="button" data-a="eye">দেখুন</button></div></label>';

  function view(v: string) {
    if (S) {
      var u = S.user;
      dlg.innerHTML = '<div class="av"></div><p class="sub c" style="margin:0">Welcome back</p><h2 class="c" style="margin-bottom:14px"></h2><div class="card"></div><input type="file" accept="image/*" hidden><div class="e"></div><button class="p" data-a="pick">প্রোফাইল ছবি দিন</button><button class="q" data-a="out">লগআউট</button><button class="q" data-a="x">বন্ধ করুন</button>';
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
      (reg ? inp("roll", "ক্লাস রোল", 'required inputmode="numeric"') + inp("name", "নাম", "readonly") + inp("phone", "মোবাইল (ঐচ্ছিক)", 'inputmode="tel"') + inp("board", "বোর্ড রোল", 'inputmode="numeric"') + inp("reg", "রেজিস্ট্রেশন নম্বর", 'inputmode="numeric"')
           : inp("id", "ক্লাস রোল বা মোবাইল নম্বর")) +
      pwf + '</div><div class="e"></div><button class="p">' + (reg ? "অ্যাকাউন্ট খুলুন" : "লগইন") + '</button></form><button class="q" data-a="x">এখন না</button>';
    var f = $q("form");
    if (reg) {
      // admin on korle tobei board roll / reg field dekhabe
      var show = function (n: string, on: boolean) { var i = f.elements[n]; i.required = on; i.closest("label").hidden = !on; };
      show("board", false); show("reg", false);
      api("config", {}).then(function (c) { if (!f.isConnected) return; show("board", c.board); show("reg", c.reg); }).catch(function () {});
      var timer: any;
      f.elements.roll.oninput = function () {
        clearTimeout(timer); f.elements.name.value = ""; f.elements.phone.value = ""; f.elements.phone.readOnly = false; err("");
        var roll = f.elements.roll.value.trim(); if (!roll) return;
        timer = setTimeout(function () {
          api("lookup", { roll: roll }).then(function (s) {
            if (f.elements.roll.value.trim() !== roll) return;
            f.elements.name.value = s.name; f.elements.phone.value = s.phone; f.elements.phone.readOnly = !!s.phone;
            if (s.taken) err("এই রোলে অ্যাকাউন্ট আছে, লগইন করুন");
          }).catch(err);
        }, 600);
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
