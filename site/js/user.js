/* Personal roll number (optional).
   - First visit: asks for the class roll (the user can skip).
   - With a roll saved: greets the student by name all over the site.
   - "Remove Roll" button (Coming soon section) clears the saved roll (cache).
   The roll is saved in this browser (the admin panel only sees add/remove events). localStorage "cr_me" = {g, roll, name}; "cr_me_skip" = "1" when skipped. */
(function () {
  "use strict";
  var KEY = "cr_me", SKIP = "cr_me_skip", QK = "cr_me_q";
  var GROUPS = ["A1", "B1", "A2", "B2"];
  var $ = function (i) { return document.getElementById(i); };
  var bn = function (n) { return String(n).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }); };
  var en = function (s) { return String(s == null ? "" : s).replace(/[০-৯]/g, function (d) { return "০১২৩৪৫৬৭৮৯".indexOf(d); }).trim(); };
  var esc = function (x) { return String(x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var lsGet = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var bk = function () { try { window.__crBk && window.__crBk.save(); } catch (e) {} };
  var lsSet = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} bk(); };
  var lsDel = function (k) { try { localStorage.removeItem(k); } catch (e) {} bk(); };

  /* ---------- student lookup ---------- */
  var STU = function () { return (window.__C && window.__C.STU) || []; };
  var sameRoll = function (a, b) {
    a = en(a); b = en(b);
    if (!a || !b) return false;
    if (a === b) return true;
    return /^\d+$/.test(a) && /^\d+$/.test(b) && +a === +b;
  };
  var find = function (g, r) {
    var L = STU();
    for (var i = 0; i < L.length; i++) if (L[i].g === g && sameRoll(L[i].roll, r)) return L[i];
    return null;
  };
  var HON = { md: 1, mohammad: 1, mohammed: 1, muhammad: 1, mohammod: 1, mst: 1, mosammat: 1, mosa: 1, "মো": 1, "মোহাম্মদ": 1, "মোহাম্মাদ": 1, "মুহাম্মদ": 1, "মুহাম্মাদ": 1, "মোছা": 1, "মোসা": 1, "মোছাম্মৎ": 1, "মোসাম্মৎ": 1 };
  var tc = function (x) { return String(x || "").replace(/[A-Za-z]+/g, function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }); };
  var firstName = function (full) {
    var t = String(full || "").trim().split(/\s+/).filter(Boolean);
    if (!t.length) return "";
    var i = 0;
    while (i < t.length - 1 && HON[t[i].toLowerCase().replace(/[.:ঃ]+$/, "")]) i++;
    return tc(t[i]);
  };
  /* tell the server (for the admin panel) that a roll was added / removed; failures are ignored */
  var logRoll = function (act, g, roll) {
    try {
      if (typeof CR_API !== "string") return;
      fetch(CR_API + "/api/rolllog", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ act: act, g: g, roll: roll }), keepalive: true }).catch(function () {});
    } catch (e) {}
  };
  var curGroup = function () { var g = document.querySelector(".grp .g.on"); return g ? g.dataset.g : "A1"; };

  /* the saved person (name is looked up again from the student list, so admin edits show up) */
  var me = function () {
    var raw = lsGet(KEY), o;
    if (!raw) return null;
    try { o = JSON.parse(raw); } catch (e) { return null; }
    if (!o || !o.roll) return null;
    var s = find(o.g, o.roll), full = (s && s.name) || o.name || "", n = firstName(full);
    return n ? { g: o.g, roll: en(o.roll), full: tc(full), name: n } : null;
  };

  var toast = function (m) {
    var e = $("tz"); if (!e) return;
    e.textContent = m; e.classList.remove("bad"); e.classList.add("show");
    clearTimeout(toast.k); toast.k = setTimeout(function () { e.classList.remove("show"); }, Math.min(10000, 3500 + m.length * 90));
  };

  /* ---------- greetings ---------- */
  var hr = function () { return new Date().getHours(); };
  var greetEn = function () { var h = hr(); return h < 4 ? "Good night" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : h < 20 ? "Good evening" : "Good night"; };
  var seed = function () {
    var v = null; try { v = sessionStorage.getItem(QK); } catch (e) {}
    if (v == null) { v = String(Math.floor(Math.random() * 1000)); try { sessionStorage.setItem(QK, v); } catch (e) {} }
    return +v || 0;
  };

  /* ---------- মজার মজার কথা (funny lines). {n} = first name ---------- */
  var FUN = [
    "{n}, আপনাকে দেখে রুটিনও খুশিতে নাচছে! 💃 (শুধু ক্লাসের সময় নাচ থামাবেন না কিন্তু)",
    "{n}, আজ কি ক্লাসে যাবেন, নাকি বিছানার সাথে ডেট ফিক্সড? 🛏️😜",
    "{n}, ব্যাক বেঞ্চে বসলেও স্যারের চোখ ঠিকই আপনাকে খুঁজে পায় 👀😂",
    "{n}, হোমওয়ার্ক করেছেন তো? নাকি \"কাল করব\" বলে আজকের কালকে আবার কাল বানিয়ে ফেলেছেন? 🤣",
    "{n}, আপনার মতো পড়ুয়া পেয়ে চায়ের কাপও গর্বিত ☕😎",
    "{n}, ক্লাসে ঘুম পেলে চোখ খোলা রেখে ঘুমানোর কৌশল শিখে নিন। আমি কাউকে বলব না 🤫😴",
    "{n}, \"প্রেজেন্ট স্যার\" বললেই প্রেজেন্ট হয় না, মনটাও সাথে আনতে হয় 🧠😆",
    "{n}, রুটিন দেখে হার্টবিট বেড়ে গেলে ঘাবড়াবেন না, এটা একদম নরমাল 💓😅",
    "{n}, ক্যান্টিনের সিঙ্গারা আপনাকে মিস করছে 🥟 ক্লাস শেষে একবার দেখা করে আসবেন!",
    "{n}, ফোনের ব্যাটারি আর পড়ার ইচ্ছা, দুটোই চার্জে রাখুন 🔋😂",
    "{n}, শুনেছি আপনি নাকি পরীক্ষার আগের রাতেই সবচেয়ে বেশি পড়েন? সিক্রেট ফাঁস করব না 🤐😜",
    "{n}, আপনার হাসিটাই আজ ক্লাসের সবচেয়ে বড় আপডেট! 😁✨",
    "{n}, এত সুন্দর নামের মানুষ কি আর ক্লাস মিস করে? করে না… আশা করি 😏",
    "{n}, ঘুম বলেছে সে আপনার সাথে ব্রেকআপ করবে না, তাই এলার্ম সাবধানে সেট করুন ⏰😴",
    "{n}, একটা জোকস শুনবেন? স্যার: \"কেউ প্রশ্ন করবে?\" পুরো ক্লাস: *পিনপতন নীরবতা* 🤣",
    "{n}, আজ ক্লাসে সময়মতো ঢুকলে আমি আপনাকে একটা ভার্চুয়াল চকলেট দেব 🍫😋",
    "{n}, মগজটা আজ ফুল চার্জে আছে তো? নাকি লো-ব্যাটারি মোডে? 🧠🔋",
    "{n}, সবাই বলে পড়াশোনা কষ্টের, আমি বলি আপনার জন্য শুধু একটুখানি মজার ✌️😄",
    "{n}, নোটস লিখতে গিয়ে ছবি আঁকা শুরু করে দেননি তো? 🎨😅 শিল্পী হলেও ক্লাস জরুরি!",
    "{n}, আজ একটা নিয়ম: ক্লাসে হাই তুললে পাশের জনকেও হাই তোলাতে হবে। এটাই বন্ধুত্ব 🥱🤝"
  ];
  var HIT = [
    "ওহ, আপনিই তো {n}! 🎉 ({f}, গ্রুপ {g}) আমি এতক্ষণ আপনাকেই খুঁজছিলাম! 😍",
    "আরে আরে, {n} যে! 🎊 লাল গালিচা কই? ({f}, গ্রুপ {g}) 😎",
    "ধরা পড়ে গেছেন {n}! 🕵️ ({f}, গ্রুপ {g}) আপনি আমার সিক্রেট লিস্টে আছেন 😜",
    "{n}! নামটা শুনেই ক্লাসরুমের ফ্যান আনন্দে ঘুরছে 🌀 ({f}, গ্রুপ {g})",
    "বাহ, {n}! 🤩 স্বয়ং ক্লাসের সেলিব্রিটি এসেছেন! ({f}, গ্রুপ {g})",
    "ও মা, {n}! 😲 আপনাকে পেয়ে আমার সার্কিটগুলো নেচে উঠল 🤖💃 ({f}, গ্রুপ {g})",
    "আমি জানতাম আপনি আসবেন, {n}! 🔮 ({f}, গ্রুপ {g}) আমি নাকি ভবিষ্যৎও দেখতে পাই 😏"
  ];
  var MISS = [
    "হুম… {g} গ্রুপে {r} রোলের কাউকে পেলাম না 🤔 ভূতের রোল নাকি? 👻 আরেকবার দেখবেন?",
    "ইশ! {g} গ্রুপের {r} নম্বর রোল তো খুঁজে পেলাম না 🕵️ আঙুল কি পিছলে গেছিল? 😂",
    "{r} নম্বর রোল? 🧐 আমার লিস্টে তো নেই! গ্রুপ বা রোলটা আরেকবার চেক করুন, আমি অপেক্ষায় আছি ⏳"
  ];
  var WIN = [
    "আজ থেকে আমি আপনার পার্সোনাল রুটিন-বন্ধু! ক্লাসের আগে মনে করিয়ে দেব, আর মাঝে মাঝে ফাজলামিও করব 😜",
    "সাবধান! এখন থেকে আপনি আমার নজরে 👀 ক্লাস ফাঁকি দেওয়ার প্ল্যান থাকলে এখনই বাতিল করুন 😂",
    "আমি আপনার রুটিনের ডিজিটাল দারোয়ান 💂 ক্লাস মিস করলে বাঁশি বাজাব! 📣😆",
    "চুক্তি হলো: আপনি ক্লাস করবেন, আমি জোকস শোনাব 🤝😄 কেউ ভাঙলে চা খাওয়াতে হবে ☕"
  ];
  var DROP = [
    "ক্লাসে যাওয়ার আগে একবার হেসে নিন 😄",
    "আজকের জোকস: ঘুম আর ক্লাস, দুজনের ভেতর আজ কে জিতবে? 😴⚔️📚",
    "ঘুম ছেড়ে বইয়ের কাছে আসার জন্য ধন্যবাদ! 🙏😂",
    "আজ নাশতায় সিঙ্গারা হলে সব ক্লাস ফুল মার্কস 🥟💯"
  ];
  var BYE = [
    "রোল মুছে দিলাম 😭 আবার আসবেন কিন্তু, নইলে রুটিন কেঁদে ফেলবে!",
    "মুছে দিলাম, কিন্তু আপনার নামটা মনে থাকবে 🥹 আবার দেখা হবে!",
    "যাচ্ছেন? যান! 😤 …আচ্ছা না, তাড়াতাড়ি ফিরে আসবেন প্লিজ 🥺"
  ];
  var fill = function (t, m, ex) {
    t = String(t).replace(/\{n\}/g, m.name || m);
    if (ex) for (var k in ex) t = t.split("{" + k + "}").join(ex[k]);
    return t;
  };
  /* same line for the whole visit (so the page does not flicker), a new one on the next visit */
  var pickS = function (arr, salt) { return arr[(seed() + (salt || 0)) % arr.length]; };
  var pickR = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  /* ---------- জোকস: রোল দেওয়ার পর একটার পর একটা (শুরু, শেষ লাইন). {n} = নাম ---------- */
  var JOKES = [
    ["স্যার: \"রোজ দেরিতে আসো কেন?\" 🕘", "ছাত্র: \"স্যার, আপনিই তো বলেন, দেরিতে হলেও শেখা ভালো!\" 😇"],
    ["ছাত্র: \"স্যার, পরীক্ষায় শূন্য পেলাম!\" 😭", "স্যার: \"এর চেয়ে কম দেওয়ার নিয়ম নেই, তাই!\" 😂"],
    ["ছাত্র: \"স্যার, যে কাজ করিনি তার জন্য কি শাস্তি দেবেন?\" 🤔 স্যার: \"না তো।\"", "ছাত্র: \"তাহলে ঠিক আছে, আমি হোমওয়ার্ক করিনি!\" 🏃💨"],
    ["ক্লাসের শেষ ৫ মিনিটে ঘড়ির কাঁটা নড়ে না কেন? ⏰", "কারণ সেও ক্লাস শেষ হওয়ার অপেক্ষায় ঘুমিয়ে পড়ে! 😴"],
    ["ক্লাসরুমের ফ্যান কেন সারাক্ষণ ঘোরে? 🌀", "ব্যাকবেঞ্চে ঘুমন্তদের একটু হাওয়া দিতে! 😎"],
    ["ছাত্রের মোবাইলের চার্জ আর পড়ার মোটিভেশন, এই দুইয়ের মিল কী? 🔋", "দুটোই পরীক্ষার আগের রাতে ১%-এ নেমে আসে! 😅"],
    ["অ্যাসাইনমেন্ট জমার তারিখ আর আমার সাহসের মিল কোথায়? 📝", "দুটোই একদম শেষ মুহূর্তে আসে! 😬"],
    ["পরীক্ষার আগের রাতে ছাত্ররা সবচেয়ে ভালো অভিনেতা 🎭", "একরাতে পুরো সিলেবাস পড়ে ফেলার অভিনয় করেন! 📚🤣"],
    ["{n}, জানেন সবচেয়ে বড় নদী কোনটা? 🌊", "ক্যান্টিনে সিঙ্গারার লাইন! 🥟😆"],
    ["বন্ধু: \"তুই এত কম পড়েও ভালো করিস কীভাবে?\" 🤨", "\"আমি কম পড়ি না, শুধু ঠিক রাতে ঠিক পাতাটা পড়ি!\" 😏"],
    ["টিচার: \"বড় হয়ে কী হতে চাও?\" 🎓", "ছাত্র: \"স্যার, ছুটির দিন! সবাই তো ওকেই ভালোবাসে!\" 🥳"],
    ["কম্পিউটার কেন ঠান্ডায় কাবু হয় না? 🥶", "কারণ তার সবসময় Windows খোলা থাকে! 🪟😄"],
    ["কোড চলছে না কেন? 💻", "নব্বই ভাগ ক্ষেত্রে একটা সেমিকোলন, আর বাকি দশ ভাগ ক্ষেত্রে ভাগ্য! 😭"],
    ["বউ: \"বাজার থেকে এক প্যাকেট দুধ আনো, আর ডিম থাকলে ছয়টা।\" 🥛🥚", "প্রোগ্রামার ছয় প্যাকেট দুধ নিয়ে ফিরল: \"ডিম ছিল!\" 🤓"],
    ["ইন্টারনেটের ডাউনলোড বার আর ছাত্রের পড়ার গতির মিল কী? 📶", "দুটোই ৯৯%-এ গিয়ে আটকে যায়! 🐢"],
    ["বাগ আর স্যারের মিল কোথায়? 🐞", "দুজনেই ডেমোর দিনেই ঠিক হাজির হন! 😱"],
    ["জীবনে যদি Ctrl+Z থাকত… ⌨️", "পরীক্ষার আগের রাতটা আগে ফিরিয়ে আনতাম! 🔄😭"],
    ["পুরোনো কোডে কমেন্ট: \"এই কোড কোন গাধা লিখেছে?\" 🧐 git blame চালালাম…", "ফলাফল: আমি নিজেই! 🫣"],
    ["পাসওয়ার্ড ভুলে গেলাম, \"Forgot password\" চাপলাম, নতুন একটা দিলাম… 🔑", "সিস্টেম: \"নতুন পাসওয়ার্ড আগেরটার মতো হতে পারবে না!\" 😤"],
    ["কম্পিউটারের সবচেয়ে ভালো বন্ধু কে? 🖱️", "মাউস! সারাদিন হাতে হাত রেখে থাকে! 🤝😆"],
    ["ফোন বলল: \"লো ব্যাটারি!\" 📱", "আমিও বললাম: \"আমারও!\" 🪫😅"],
    ["স্যার: \"পৃথিবী কীসের ওপর দাঁড়িয়ে?\" 🌍", "ছাত্র: \"স্যার, আমার ধারণা বন্ধুদের কাছ থেকে নেওয়া নোটের ওপর!\" 📒😂"],
    ["ঘুম আর ক্লাসের পার্থক্য কী? 😪", "ঘুমে শুধু চোখ বন্ধ থাকে, ক্লাসে মনও! 🧠🙈"],
    ["{n}, রুটিন আর আপনার মিল কোথায়? 📅", "দুটোই সকালবেলা সবচেয়ে বেশি ভয় দেখায়! 😨😄"],
    ["গ্রুপ প্রেজেন্টেশনে সবাই বলে \"আমি অনেক কাজ করেছি\" 🎤", "অথচ কাজটা আসলে করেছে মাত্র একজন, আর সে কখনো বলে না! 🥲"],
    ["ল্যাবে প্রজেক্টের ডেমো দিচ্ছিলাম, সব ঠিকঠাক চলছিল 😌", "স্যার ঢুকলেন… আর ঠিক তখনই সব বন্ধ হয়ে গেল! 🫠"],
    ["পরীক্ষার হলে সবচেয়ে বেশি কাজে লাগে কী? ✏️", "যেটা আগের রাতে পড়িনি, সেটাই প্রশ্নে আসে — মানে ভাগ্য! 🍀🤣"],
    ["মা: \"পড়তে বসেছিস?\" 👩‍🍳 ছেলে: \"হ্যাঁ মা, একদম!\"", "(বই খোলা, ফোনে রিল চলছে 📲😜)"],
    ["রুটিন দেখে হঠাৎ মনে হলো, আজ ছুটি! 🎉 তারপর ক্যালেন্ডার দেখলাম…", "ভুল বুঝেছিলাম, ক্লাস আছে! 😭"],
    ["শিক্ষক: \"তোমার হোমওয়ার্ক কোথায়?\" 📚 ছাত্র: \"স্যার, কুকুরে খেয়ে ফেলেছে।\"", "শিক্ষক: \"তোমার তো কুকুরই নেই!\" ছাত্র: \"নতুন নিয়েছি, স্যার!\" 🐶😂"],
    ["পরীক্ষার হলে ঢোকার আগে সবাই বলে \"কিছুই পড়িনি\" 😰", "ফলাফলের দিন দেখা যায়, যে সবচেয়ে বেশি বলেছিল সে-ই সবার আগে! 🤐"],
    ["ওয়াইফাই আর ভালো নোটের মিল কী? 📡", "দুটোই ঠিক দরকারের সময় পাওয়া যায় না! 😭"],
    ["ছাত্র: \"স্যার, কাল শরীর খারাপ ছিল বলে আসতে পারিনি।\" 🤒 স্যার: \"ফেসবুকে তো দেখলাম ঘুরতে গিয়েছিলে!\"", "ছাত্র: \"ওটাই তো অসুখ স্যার, ঘোরার রোগ!\" 🏖️😂"],
    ["ঘুম থেকে উঠে ভাবলাম আজ ক্লাস নেই 🥱", "অ্যালার্ম বলল: \"আমি তোমাকে ৭ বার ডেকেছি, আর তুমি ৭ বারই আমাকে চুপ করিয়েছ!\" ⏰😭"],
    ["বাগ ঠিক করার তিনটা ধাপ 🔧", "১) অস্বীকার করা, ২) দোষ কম্পিউটারের দেওয়া, ৩) দেখা, ভুলটা আসলে নিজেরই! 🙈"],
    ["কম্পিউটারকে বললাম: \"তুমি আমার কথা শোনো না কেন?\" 🖥️", "সে বলল: \"আমি শুধু কমান্ড বুঝি, তোমার মনের কথা না!\" 💔😂"],
    ["ছাত্রের তিন অস্ত্র ⚔️", "\"নেটওয়ার্ক ছিল না\", \"ফোন বন্ধ ছিল\", আর \"কাল ঠিক করে দেব\"! 📵😜"],
    ["ক্লাস টেস্টের আগের দিনের ছাত্র আর ঈদের আগের দিনের দর্জির মিল কী? 🧵", "দুজনেই সারারাত জেগে শেষ মুহূর্তের কাজ করে! 🌙"],
    ["ছাত্রজীবনের তিনটা সত্য 📖", "১) নোট বন্ধুর কাছে, ২) সময় নেই, ৩) ক্যান্টিনে বাকি আছে! 🥲"],
    ["রাতে পড়তে বসলাম, ভাবলাম \"একটু ফোনটা দেখে নিই\" 📱", "চোখ খুলে দেখি সকাল! পড়া? সে তো পাশেই ঘুমাচ্ছে! 😴☀️"],
    ["ফেসবুকে স্ট্যাটাস দিলাম \"পড়াশোনায় ব্যস্ত\" 🤳", "তারপর স্ট্যাটাসের লাইক গুনতে গুনতেই আধঘণ্টা শেষ! 😂"],
    ["চা-ওয়ালা: \"চা কেমন লাগল, ভাই?\" ☕ ছাত্র: \"পরীক্ষার প্রশ্নের মতো!\"", "\"মানে?\" \"কিছুই বুঝলাম না, কিন্তু শেষ পর্যন্ত গিলতে হলো!\" 😅"],
    ["কোড রিভিউয়ে স্যার: \"এটা কী লিখেছ?\" 🧐 ছাত্র: \"স্যার, এটা ফিচার!\"", "স্যার: \"আর এটা?\" ছাত্র: \"ওটাও ফিচার, শুধু এখনো কেউ বোঝেনি!\" 😎"],
    ["সবচেয়ে ধীরগতির সুপারকম্পিউটার কোনটা? 🐌", "ল্যাবের সেই পুরোনো পিসি, চালু হতে হতে ক্লাসই শেষ! 🖥️😂"],
    ["{n}, আপনার ফোনের ক্যালকুলেটর কেন সবসময় ঠিক বলে? 🧮", "কারণ সে আপনার মতো \"দেখা যাবে\" বলে এড়িয়ে যায় না! 😜"],
    ["ছুটির দিন আর সবচেয়ে মজার ক্লাসের মিল কী? 🎉", "দুটোই এত তাড়াতাড়ি শেষ হয়ে যায়! 😭"],
    ["স্যার: \"কম্পিউটারের সবচেয়ে বিপজ্জনক ভাইরাস কোনটা?\" 🦠", "ছাত্র: \"স্যার, \\\"আমি ঠিক করে দিচ্ছি\\\" বলে বন্ধুর হাতে পিসি দেওয়া!\" 😂"],
    ["ক্লাসে সবচেয়ে দ্রুতগতির জিনিস কী? 🚀", "ছুটির ঘণ্টা বাজার পর ছাত্রদের বেরিয়ে যাওয়া! 🏃💨"],
    ["মোবাইল ডেটা শেষ হলে হঠাৎ সবাই কত পড়ুয়া হয়ে যায়! 📵", "বই খুলে এমনভাবে দেখে, যেন প্রথমবার দেখছে! 📖😂"],
    ["ছাত্র: \"স্যার, আমি কি এই বিষয়ে ফেল করব?\" 😟", "স্যার: \"না, তুমি শুধু পাস করতে একটু বেশি সময় নেবে!\" 😅"],
    ["{n}, পরীক্ষার আগের রাতে সবচেয়ে বড় প্রশ্ন কী? 🌙", "\"এখন ঘুমাব, নাকি সকালে উঠে পড়ব?\" (আর সকালে ঘুমই ভাঙে না!) 😴"]
  ];
  /* কোন জোক দেখা হয়েছে মনে রাখে (localStorage "cr_jk"), তাই রিফ্রেশ বা আবার রোল দিলেও একই জোক আসে না.
     সব জোক দেখা শেষ হলে আবার শুরু হয়, তবে শেষ দেখা জোকটা সাথে সাথেই ফিরে আসে না. */
  var JK = "cr_jk", jmem = [];
  var nextJoke = function () {
    var s = [], raw = lsGet(JK), i;
    try { s = raw ? JSON.parse(raw) : jmem.slice(); } catch (e) { s = jmem.slice(); }
    if (!Array.isArray(s)) s = [];
    s = s.filter(function (x) { return typeof x === "number" && x >= 0 && x < JOKES.length; });
    var pool = [];
    for (i = 0; i < JOKES.length; i++) if (s.indexOf(i) < 0) pool.push(i);
    if (!pool.length) {
      var last = s[s.length - 1];
      s = last == null ? [] : [last];
      for (i = 0; i < JOKES.length; i++) if (s.indexOf(i) < 0) pool.push(i);
    }
    var k = pool[Math.floor(Math.random() * pool.length)];
    s.push(k); jmem = s;
    lsSet(JK, JSON.stringify(s));
    return JOKES[k];
  };
  var jokeHtml = function (j, n) {
    var f = function (s) { return esc(s.replace(/\{n\}/g, n)); };
    return '<div class="mejoke"><span>' + f(j[0]) + '</span><b>' + f(j[1]) + "</b></div>";
  };
  var hitCache = {};
  var checkin = function (n) {
    var h = hr();
    var meal = h < 4 ? "এত রাতে জেগে আছেন? ঠিকমতো ঘুমিয়ে নেবেন।" : h < 11 ? "সকালের নাশতা করেছেন তো?" : h < 16 ? "দুপুরের খাবার খেয়েছেন তো?" : h < 20 ? "বিকেলের নাশতা করেছেন তো?" : "রাতের খাবার খেয়েছেন তো?";
    var P = [
      n + ", কেমন আছেন? আশা করি ভালো আছেন 😊",
      n + ", আজকের দিনটা কেমন যাচ্ছে?",
      n + ", পড়াশোনা কেমন চলছে? কোনো সমস্যা হলে শিক্ষকদের জানাতে ভুলবেন না।",
      n + ", " + meal,
      n + ", ক্লাসের প্রস্তুতি কেমন? নোটিশ আর হোমওয়ার্ক একবার দেখে নিন।",
      n + ", শরীর-মন ভালো তো? নিজের যত্ন নিন 💙"
    ];
    var i = seed();
    return i % 3 === 0 ? P[(i / 3 | 0) % P.length] : fill(FUN[i % FUN.length], n);
  };

  /* ---------- banner (top of the page) ---------- */
  function applyBanner(m) {
    var w = $("wb"), h = $("wbh"), s = $("wbs");
    if (!w || !h || w.hidden) return;
    var sp = h.querySelector(".mename"), q = $("wbq");
    if (!m) {
      if (sp) h.textContent = h.dataset.o || "Welcome back!";
      if (q) q.remove();
      return;
    }
    if (!sp) {
      h.dataset.o = h.textContent;
      var back = /back/i.test(h.dataset.o);
      h.innerHTML = (back ? "Welcome back, " : "Welcome, ") + '<span class="mename"></span>!';
      sp = h.querySelector(".mename");
    }
    sp.textContent = m.name;
    if (!q && s) {
      q = document.createElement("div"); q.id = "wbq"; q.className = "wbq";
      s.insertAdjacentElement("afterend", q);
    }
    if (q) q.textContent = checkin(m.name);
  }

  /* ---------- the little "Welcome back" popup ---------- */
  function applyDrop(m) {
    var d = $("wdrop");
    if (!d || !m || d.dataset.me) return;
    var hh = d.querySelector(".wd-h"), ss = d.querySelector(".wd-s");
    if (hh) hh.textContent = "Welcome back, " + m.name + "!";
    if (ss) ss.textContent = greetEn() + ", " + m.name + "! কেমন আছেন? আপনার রুটিন তৈরি। " + pickS(DROP, 1);
    d.dataset.me = "1";
  }

  /* ---------- search box ---------- */
  function applySearch(m) {
    var g = $("gq"); if (!g) return;
    if (g.dataset.o == null) g.dataset.o = g.getAttribute("placeholder") || "";
    g.setAttribute("placeholder", m ? m.name + ", " + g.dataset.o : g.dataset.o);
  }

  /* ---------- a friendly line at the top of a modal body ---------- */
  function line(id, fn) {
    var b = $(id); if (!b) return;
    var m = me(), f = b.firstElementChild, txt = m ? fn(m, b) : "";
    if (!txt) { if (f && f.classList.contains("meln")) f.remove(); return; }
    if (f && f.classList.contains("meln")) { if (f.textContent !== txt) f.textContent = txt; return; }
    var d = document.createElement("div"); d.className = "meln"; d.textContent = txt;
    b.insertBefore(d, b.firstChild);
  }
  var routineLine = function (m, b) {
    var n = m.name, t = ($("t") || {}).textContent || "", past = /গতকাল|ছিল/.test(t);
    var tabs = $("rtabs"), exam = !!(tabs && !tabs.hidden && tabs.querySelector("button.on[data-t=e]"));
    if (exam || /পরীক্ষা/.test(t)) return n + ", পরীক্ষার প্রস্তুতি কেমন? বই খুললেই ঘুম পায়, আবার ফোন খুললেই ঘুম ভাগে… চেনা সমস্যা, তাই না? 😂 তবুও মন দিয়ে পড়ুন, শুভকামনা! 💪";
    var c = b.querySelectorAll(".item:not(.exit)").length;
    if (c) return past ? n + ", এই দিনে আপনার " + bn(c) + "টি ক্লাস ছিল। সব ঠিকঠাক গেছে তো? নাকি মনটা তখন অন্য কোথাও ঘুরছিল? 🤭" : n + ", এই দিনে আপনার " + bn(c) + "টি ক্লাস আছে। সময়মতো পৌঁছে যাবেন, নইলে স্যারের \"কী ব্যাপার?\" শুনতে হবে 😅";
    return n + ", এই দিনে কোনো ক্লাস নেই 🎉 ঘুমকে আজ ফুল ডিউটি দিন, তবে ফোনের গ্যালারিতে ডুবে যাবেন না যেন! 😴📱";
  };
  var noticeLine = function (m, b) { return b.querySelector(".nbk") || b.querySelector(".empty") ? "" : m.name + ", নতুন কোনো নোটিশ মিস করেননি তো? 📢 পরে \"আমি তো জানতামই না\" বললে আমি কিন্তু হাসব 😜"; };
  var hwLine = function (m, b) { return b.querySelector(".nbk") || b.querySelector(".empty") ? "" : m.name + ", হোমওয়ার্ক সময়মতো জমা দিন! \"বন্ধুর খাতা থেকে টুকে নেব\" প্ল্যানটা আজ বাতিল 🙈😂 আপনি পারবেন! 💪"; };

  /* ---------- student list: highlight the saved student ---------- */
  function applyStu() {
    var b = $("stb"); if (!b) return;
    var m = me(), g = curGroup();
    b.querySelectorAll(".tcr").forEach(function (r) {
      var rl = r.querySelector(".rl"), mine = !!(m && rl && g === m.g && sameRoll(rl.textContent, m.roll));
      r.classList.toggle("me", mine);
      var tag = r.querySelector(".metag");
      if (mine && !tag) { var t = r.querySelector(".tci b"); if (t) t.insertAdjacentHTML("beforeend", '<span class="metag">আপনি</span>'); }
      else if (!mine && tag) tag.remove();
    });
  }

  /* ---------- feedback form: roll + group filled in for you ---------- */
  function applyFeedback() {
    var fo = $("fbov"); if (!fo || !fo.classList.contains("show")) return;
    var m = me(), h = fo.querySelector("h2");
    if (h) { if (h.dataset.o == null) h.dataset.o = h.textContent; h.textContent = m ? m.name + ", মতামত দিন" : h.dataset.o; }
    var r = $("fbr");
    if (m && r && !r.value) {
      var chip = fo.querySelector('#fbg button[data-g="' + m.g + '"]');
      if (chip) chip.click();
      r.value = m.roll;
      r.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }

  /* ---------- the button in the "Coming soon" section ---------- */
  function applyBtn() {
    var m = me(), t = $("mebt1"), s = $("mebt2"), b = $("mebt");
    if (!t || !s || !b) return;
    var u = b.querySelector("use");
    if (m) { t.textContent = "Remove Roll"; s.textContent = "রোল " + bn(m.roll) + " ক্যাশ মুছুন"; b.classList.add("rm"); if (u) u.setAttribute("href", "#i-x"); }
    else { t.textContent = "Add Roll"; s.textContent = "আমাকে নাম ধরে ডাকো"; b.classList.remove("rm"); if (u) u.setAttribute("href", "#i-user"); }
  }

  function applyAll() {
    var m = me();
    try { applyBanner(m); } catch (e) {}
    try { applyDrop(m); } catch (e) {}
    try { applySearch(m); } catch (e) {}
    try { line("b", routineLine); line("ntbody", noticeLine); line("hwb", hwLine); } catch (e) {}
    try { applyStu(); } catch (e) {}
    try { applyFeedback(); } catch (e) {}
    try { applyBtn(); } catch (e) {}
  }

  /* ---------- ask-for-roll dialog (chat-style) ---------- */
  var asking = false, won = false, sel = "A1", ov, tok = 0, tmr, kbound = false;
  var release = function () { window.__meAsking = false; };
  var later = function (f, ms) { var t = tok; setTimeout(function () { if (t === tok && asking) f(); }, ms); };

  function build() {
    if (ov) ov.remove();
    ov = document.createElement("div");
    ov.className = "overlay"; ov.id = "meov";
    ov.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="met">' +
      '<div class="head"><button class="close" id="mex" type="button" aria-label="বন্ধ করুন"><svg class="i"><use href="#i-x"/></svg></button>' +
      '<h2 id="met">হ্যালো, বন্ধু! <span class="mewave">👋</span></h2><span class="date">একটু পরিচিত হই? (ঐচ্ছিক)</span></div>' +
      '<div class="body" id="meb"><div class="fbf">' +
      '<div class="mebot"><div class="meav"><img src="logo.png" alt="" onerror="this.style.display=\'none\'"><i></i></div><div class="mechat" id="mechat" aria-live="polite"></div></div>' +
      '<label>আপনার গ্রুপ কোনটা?</label><div class="fbg" id="meg"></div>' +
      '<label for="mer">আপনার ক্লাস রোল নম্বর কত?</label>' +
      '<input id="mer" inputmode="numeric" autocomplete="off" placeholder="যেমন: 2685xxx" maxlength="12">' +
      '<div class="fbn" id="men"></div>' +
      '<p class="fbp" style="margin-top:2px">🔒 আপনার রোলটা এই ফোনে সেভ থাকবে। চাইলে যেকোনো সময় নিচের Coming soon অংশের বাটন থেকে মুছে দিতে পারবেন। আর না বললে? কোনো সমস্যা নেই, তবে সাইট খুললে আমি আবার জিজ্ঞেস করব 😉<br>আগে রোল দিয়েছিলেন কিন্তু ফোন/ব্রাউজার মুছে ফেলেছে? আবার একবার দিন, সব আগের মতো হয়ে যাবে।</p>' +
      '</div></div>' +
      '<div class="foot"><button id="mes" class="sv" type="button" disabled><svg class="i"><use href="#i-user"/></svg>আমাকে চিনে নাও!</button><button id="mek" type="button">এখন না</button></div>' +
      '</div>';
    document.body.appendChild(ov);
    $("meg").innerHTML = GROUPS.map(function (g) { return '<button type="button" data-g="' + g + '">' + g + "</button>"; }).join("");
    $("meg").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; sel = b.dataset.g; chips(); upd(); };
    $("mer").oninput = upd;
    $("mer").onkeydown = function (e) { if (e.key === "Enter" && !$("mes").disabled) save(); };
    $("mes").onclick = save;
    $("mek").onclick = function () { close(true); };
    $("mex").onclick = function () { close(true); };
    ov.onclick = function (e) { if (e.target === ov) close(true); };
    if (!kbound) { kbound = true; document.addEventListener("keydown", function (e) { if (e.key === "Escape" && asking) close(true); }); }
  }

  /* the helper "types" its lines one after another */
  function botSay(lines) {
    var box = $("mechat"); if (!box) return;
    var i = 0, t = tok;
    (function next() {
      if (t !== tok || !asking || i >= lines.length) return;
      var typing = document.createElement("div"); typing.className = "mebub mety"; typing.innerHTML = "<span></span><span></span><span></span>";
      box.appendChild(typing);
      setTimeout(function () {
        if (t !== tok || !asking) return;
        typing.className = "mebub"; typing.textContent = lines[i++];
        setTimeout(next, 350);
      }, 650);
    })();
  }

  function chips() { $("meg").querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.g === sel); }); }
  function upd() {
    var r = en($("mer").value), s = r ? find(sel, r) : null, n = $("men"), auto = false;
    /* a roll like 2685xxx belongs to one student: if it is not in the chosen group, find its group by itself */
    if (r && !s) {
      var all = STU().filter(function (x) { return sameRoll(x.roll, r) && GROUPS.indexOf(x.g) > -1; });
      if (all.length === 1) { s = all[0]; sel = s.g; chips(); auto = true; }
    }
    $("mes").disabled = !s;
    clearTimeout(tmr);
    if (!r) { n.className = "fbn"; n.textContent = ""; return s; }
    if (s) {
      n.className = "fbn ok";
      var hk = s.g + "|" + r;
      if (!hitCache[hk]) hitCache[hk] = pickR(HIT);
      n.textContent = fill(hitCache[hk], { name: firstName(s.name) }, { f: tc(s.name), g: s.g });
    } else {
      n.className = "fbn"; n.textContent = "🔍 খুঁজছি…";
      tmr = setTimeout(function () {
        if (en($("mer").value) === r && !find(sel, r)) { n.className = "fbn no"; n.textContent = fill(pickR(MISS), { name: "" }, { g: sel, r: bn(r) }); }
      }, 500);
    }
    return s;
  }
  function openAsk() {
    build(); tok++; won = false;
    asking = true; sel = curGroup(); chips();
    $("mer").value = ""; upd();
    ov.classList.add("show"); /* no body lock: the page behind stays usable */
    var h = hr(), hi = h < 4 ? "এত রাতেও জেগে আছেন?" : h < 12 ? "শুভ সকাল!" : h < 17 ? "শুভ দুপুর!" : h < 20 ? "শুভ সন্ধ্যা!" : "শুভ রাত্রি!";
    botSay([hi + " আমি আপনার ক্লাস রুটিনের সাথী 🤖", "আপনার রোল নম্বরটা বলবেন? তাহলে আপনাকে নাম ধরে ডাকতে পারব, আর রোজ খোঁজখবরও নেব, সাথে থাকবে মজার মজার কথা 😄",
      "ভয় নেই, আমি কামড়াই না! 🐶 (শুধু ক্লাস ফাঁকি দিলে একটু ফাজলামি করি 😜)"]);
  }
  function close(skip) {
    if (!ov) return;
    asking = false; tok++; clearTimeout(tmr);
    ov.classList.remove("show"); release();
    if (won) { won = false; applyAll(); return; }
    if (skip) toast("ঠিক আছে! পরের বার আবার জিজ্ঞেস করব 😄");
  }
  /* full-screen canvas confetti: two cannons + a centre burst (skipped for reduced-motion) */
  function confetti(host) {
    try { if (navigator.vibrate) navigator.vibrate([20, 40, 20]); } catch (e) {}
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cv = document.createElement("canvas"), cx = cv.getContext && cv.getContext("2d");
    if (!cx) return;
    cv.className = "mecv";
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = window.innerWidth, H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cx.scale(dpr, dpr);
    document.body.appendChild(cv);
    var C = ["#6366f1", "#06b6d4", "#22c55e", "#facc15", "#f43f5e", "#a855f7", "#fb923c"], P = [], R = Math.random;
    function shoot(ox, oy, n, ang, spread, sp) {
      for (var i = 0; i < n; i++) {
        var a = (ang + (R() - .5) * spread) * Math.PI / 180, v = sp * (.45 + R() * .75);
        P.push({ x: ox, y: oy, vx: Math.cos(a) * v, vy: -Math.sin(a) * v, w: 6 + R() * 6, h: 4 + R() * 6, rot: R() * 6.28, vr: (R() - .5) * 12, tl: R() * 6.28, vt: 6 + R() * 8, c: C[(R() * C.length) | 0], s: i % 5 === 0 ? 1 : (i % 7 === 0 ? 2 : 0), age: 0, life: 2.4 + R() * 1.2 });
      }
    }
    var r = host && host.getBoundingClientRect ? host.getBoundingClientRect() : { left: 0, width: W, top: H * .4, height: 0 };
    var mx = r.left + r.width / 2, my = r.top + Math.min(r.height * .3, 140);
    shoot(0, H, 34, 62, 28, 1500); shoot(W, H, 34, 118, 28, 1500);
    setTimeout(function () { shoot(mx, my, 46, 90, 360, 780); }, 350);
    setTimeout(function () { shoot(0, H, 22, 65, 26, 1300); shoot(W, H, 22, 115, 26, 1300); }, 700);
    var last = performance.now(), start = last;
    function done() { if (cv.parentNode) cv.parentNode.removeChild(cv); }
    function frame(now) {
      var dt = Math.min((now - last) / 1000, .05), alive = 0, i, k; last = now;
      cx.clearRect(0, 0, W, H);
      for (i = 0; i < P.length; i++) {
        var p = P[i]; p.age += dt;
        if (p.age > p.life || p.y > H + 40) continue;
        alive++;
        var d = Math.exp(-2.2 * dt);
        p.vx *= d; p.vy = p.vy * d + 900 * dt;
        p.x += p.vx * dt + Math.sin(p.tl) * 20 * dt; p.y += p.vy * dt;
        p.rot += p.vr * dt; p.tl += p.vt * dt;
        cx.save();
        cx.globalAlpha = p.age > p.life - .6 ? Math.max(0, (p.life - p.age) / .6) : 1;
        cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.c;
        if (p.s === 1) { cx.beginPath(); cx.arc(0, 0, p.w / 2.2, 0, 6.283); cx.fill(); }
        else if (p.s === 2) {
          cx.beginPath();
          for (k = 0; k < 10; k++) { var rr = k % 2 ? p.w * .22 : p.w * .55, aa = k * Math.PI / 5; cx.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); }
          cx.closePath(); cx.fill();
        } else { cx.scale(1, Math.cos(p.tl)); cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
        cx.restore();
      }
      if ((alive || now - start < 1200) && now - start < 6000) requestAnimationFrame(frame); else done();
    }
    requestAnimationFrame(frame);
  }
  function save() {
    var s = upd(); if (!s) return;
    lsSet(KEY, JSON.stringify({ g: sel, roll: en($("mer").value), name: s.name }));
    lsDel(SKIP);
    lsSet(JD, today()); jokeDay = true;
    logRoll("add", sel, en($("mer").value));
    var n = firstName(s.name), md = ov.querySelector(".modal");
    tok++; clearTimeout(tmr);
    $("meb").innerHTML = '<div class="mewin"><div class="mewb"><span>🎉</span></div><h3>স্বাগতম, <b>' + esc(n) + '</b>!</h3><p>' + esc(pickR(WIN)) + '</p><div id="mejk">' + jokeHtml(nextJoke(), n) + '</div></div>';
    won = true;
    var ft = ov.querySelector(".foot");
    ft.innerHTML = '<button id="mejb" type="button">আরেকটা জোক 😂</button><button id="mewok" class="sv" type="button">ঠিক আছে 👍</button>';
    $("mejb").onclick = function () { var bx = $("mejk"); if (bx) bx.innerHTML = jokeHtml(nextJoke(), n); };
    $("mewok").onclick = function () { close(false); };
    var hd = ov.querySelector(".head h2"); if (hd) hd.innerHTML = "দারুণ! ✨";
    confetti(md);
    if (curGroup() !== sel) { var gb = document.querySelector('.grp .g[data-g="' + sel + '"]'); if (gb) gb.click(); }
    applyAll();
  }
  function removeRoll() {
    var m = me();
    if (m) logRoll("rm", m.g, m.roll);
    lsDel(KEY); lsDel(SKIP);
    applyAll();
    toast(m ? m.name + ", " + pickR(BYE) : "রোল নম্বর ক্যাশ মুছে ফেলা হয়েছে");
  }


  /* ---------- আজকের জোক: বাটন থেকে খোলে, আর রোল দেওয়া ইউজারকে দিনে একবার নিজে থেকেও আসে ---------- */
  var JD = "cr_jd", jov, jopen = false;
  var today = function () { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  var jName = function () { var m = me(); return m ? m.name : "বন্ধু"; };
  var jokeClose = function () { if (!jov) return; jov.classList.remove("show"); jopen = false; if (!document.querySelector(".overlay.show")) document.body.classList.remove("lock"); };
  function jokeBuild() {
    if (jov) return;
    jov = document.createElement("div");
    jov.className = "overlay"; jov.id = "mejov";
    jov.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mejt">' +
      '<div class="head"><button class="close" id="mejx" type="button" aria-label="বন্ধ করুন"><svg class="i"><use href="#i-x"/></svg></button>' +
      '<h2 id="mejt">আজকের জোক 😂</h2><span class="date">একটু হেসে নিন</span></div>' +
      '<div class="body"><div class="mewin" style="padding-top:2px"><div id="mejv"></div></div></div>' +
      '<div class="foot"><button id="mejn" type="button">আরেকটা জোক 😂</button><button id="mejk2" class="sv" type="button">ঠিক আছে 👍</button></div>' +
      '</div>';
    document.body.appendChild(jov);
    $("mejn").onclick = function () { $("mejv").innerHTML = jokeHtml(nextJoke(), jName()); };
    $("mejk2").onclick = jokeClose;
    $("mejx").onclick = jokeClose;
    jov.onclick = function (e) { if (e.target === jov) jokeClose(); };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && jopen) jokeClose(); });
  }
  function openJoke() {
    jokeBuild();
    $("mejv").innerHTML = jokeHtml(nextJoke(), jName());
    jov.classList.add("show"); document.body.classList.add("lock"); jopen = true;
  }
  /* once per day: wait until no other popup is open, then show one joke (only for people who gave their roll) */
  var jokeDay = false;
  function dailyJoke(n) {
    if (jokeDay || !me() || lsGet(JD) === today()) return;
    var busy = document.querySelector(".overlay.show") || window.__meAsking || document.body.classList.contains("lock") ||
      ($("ap") && $("ap").classList.contains("show"));
    if (busy) { if (n < 60) setTimeout(function () { dailyJoke(n + 1); }, 1500); return; }
    jokeDay = true; lsSet(JD, today());
    setTimeout(function () { if (!document.querySelector(".overlay.show")) openJoke(); }, 700);
  }

  /* ---------- first visit: ask once (after the welcome popup is gone) ---------- */
  function tryAsk(n) {
    if (me()) { release(); return; }
    var other = document.querySelector(".overlay.show:not(#meov)");
    if (!STU().length || other || !$("wb") || $("wb").hidden) {
      if (n < 40) setTimeout(function () { tryAsk(n + 1); }, 250);
      else release(); /* nothing to ask with (no student list): let the install popup go on */
      return;
    }
    setTimeout(function () { if (!me()) openAsk(); else release(); }, 500);
  }

  /* ---------- wiring ---------- */
  var watch = function (id, opt) {
    var e = $(id); if (!e || !window.MutationObserver) return;
    new MutationObserver(function () { applyAll(); }).observe(e, opt);
  };
  function wire() {
    var bt = $("mebt");
    if (bt) bt.onclick = function () { me() ? removeRoll() : openAsk(); };
    var jb = $("jko"); if (jb) jb.onclick = openJoke;
    ["b", "ntbody", "hwb", "stb"].forEach(function (id) { watch(id, { childList: true }); });
    watch("fbov", { attributes: true, attributeFilter: ["class"] });
    watch("wb", { attributes: true, attributeFilter: ["hidden"] });
    if (window.MutationObserver) new MutationObserver(function () { if ($("wdrop")) applyDrop(me()); }).observe(document.body, { childList: true });
  }
  function wrapApply() {
    var f = window.__crApply;
    if (typeof f === "function" && !f.__me) {
      var g = function () { var r = f.apply(this, arguments); try { applyAll(); } catch (e) {} return r; };
      g.__me = 1; window.__crApply = g;
    }
  }
  var asked = false;
  function boot(n) {
    wrapApply();
    if (window.__C && $("wb")) { applyAll(); if (!asked) { asked = true; tryAsk(0); } }
    if ((!window.__C || !$("wb") || !(window.__crApply && window.__crApply.__me)) && n < 100) setTimeout(function () { boot(n + 1); }, 150);
  }
  if (!me()) window.__meAsking = true; /* app.js holds its install popup back until we are done */
  wire();
  applyAll();
  boot(0);
  setTimeout(function () { dailyJoke(0); }, 2500);
})();
