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

  var css = document.createElement("style");
  css.textContent = "#acb{width:38px;height:38px;flex:none;margin-left:auto;border-radius:50%;border:2px solid #fff8;background:#0003 center/cover;color:#fff;font-size:18px;cursor:pointer}#acd{width:min(92vw,360px);max-height:90vh;overflow:auto;border:0;border-radius:18px;padding:20px;background:#fff;color:#17202a;font:inherit;text-align:left}#acd::backdrop{background:#0009}#acd input{box-sizing:border-box;width:100%;margin:5px 0;padding:11px;border:1px solid #bbc;border-radius:10px;font:inherit;background:#fff;color:#17202a}#acd input[readonly]{background:#eef1f5}#acd button{padding:10px;border:0;border-radius:10px;background:#e8ebf0;color:#17202a;font:inherit;cursor:pointer}#acd button.p{background:#1565c0;color:#fff;width:100%;margin-top:8px}#acd .w{display:flex;gap:6px;align-items:center}#acd .e{color:#c62828;min-height:1.4em;margin:6px 0}#acd img{width:96px;height:96px;border-radius:50%;object-fit:cover;display:block;margin:8px auto}";
  document.head.appendChild(css);
  var btn = document.createElement("button"); btn.id = "acb"; btn.type = "button"; btn.setAttribute("aria-label", "অ্যাকাউন্ট");
  (document.querySelector(".hd-top") || document.body).appendChild(btn);
  var dlg: any = document.createElement("dialog"); dlg.id = "acd"; document.body.appendChild(dlg);
  var $q = function (s: string): any { return dlg.querySelector(s); };
  function paint() { var p = S && S.user.photo; btn.style.backgroundImage = p ? "url(" + p + ")" : ""; btn.textContent = p ? "" : S ? "✓" : "👤"; }
  var err = function (e: any) { var x = $q(".e"); if (x) x.textContent = e.message || e; };
  var pwf = '<div class="w"><input name="password" type="password" placeholder="পাসওয়ার্ড" required minlength="6"><button type="button" data-a="eye" aria-label="Show password">👁</button></div>';
  var inp = function (n: string, t: string, x?: string) { return '<input name="' + n + '" placeholder="' + t + '" ' + (x || "required") + ">"; };

  function view(v: string) {
    if (S) {
      dlg.innerHTML = '<img alt=""><h3></h3><p></p><input type="file" accept="image/*" hidden><button class="p" data-a="pick">প্রোফাইল ছবি দিন</button><button class="p" data-a="out">লগআউট</button><div class="e"></div><button data-a="x">বন্ধ করুন</button>';
      var u = S.user;
      if (u.photo) $q("img").src = u.photo; else $q("img").remove();
      $q("h3").textContent = u.name;
      $q("p").style.whiteSpace = "pre-line";
      $q("p").textContent = "রোল: " + u.roll + " (" + u.g + ")\nবোর্ড রোল: " + u.board + "\nরেজি. নং: " + u.reg + (u.phone ? "\nমোবাইল: " + u.phone : "");
      $q("input[type=file]").onchange = photo;
      return;
    }
    var reg = v === "reg";
    dlg.innerHTML = '<div class="w"><button data-a="in">লগইন</button><button data-a="reg">রেজিস্ট্রেশন</button></div><form>' +
      (reg ? inp("roll", "ক্লাস রোল", 'required inputmode="numeric"') + inp("name", "নাম (রোল দিলে আসবে)", "readonly") + inp("phone", "মোবাইল (ঐচ্ছিক)", 'inputmode="tel"') + inp("board", "বোর্ড রোল") + inp("reg", "রেজিস্ট্রেশন নম্বর")
           : inp("id", "ক্লাস রোল বা মোবাইল নম্বর")) +
      pwf + '<div class="e"></div><button class="p">' + (reg ? "অ্যাকাউন্ট খুলুন" : "লগইন") + '</button></form><button data-a="x">এখন না</button>';
    var f = $q("form");
    if (reg) {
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
    else if (a === "eye") { var p = $q("[name=password]"); p.type = p.type === "password" ? "text" : "password"; }
    else if (a === "pick") $q("input[type=file]").click();
    else if (a === "out") logout();
    else view(a);
  };
  paint();
  sync().then(function (ch) { if (ch) location.reload(); });
  setInterval(function () { if (!document.hidden) sync(); }, 30000);
  document.addEventListener("visibilitychange", function () { sync(); });
})();
