// Push notification: FCM "all" topic. Secret: FCM_SERVICE_ACCOUNT (service account JSON).
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const b64u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const enc = o => b64u(new TextEncoder().encode(JSON.stringify(o)));

async function accessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const head = enc({ alg: "RS256", typ: "JWT" }) + "." + enc({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/firebase.messaging", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 });
  const der = Uint8Array.from(atob(sa.private_key.replace(/-----[^-]+-----|\s/g, "")), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(head));
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: head + "." + b64u(sig) }) });
  if (!r.ok) throw new Error("Google sign-in failed: " + r.status);
  return (await r.json()).access_token;
}

async function send(env, title, body, topic = "all", auto = false) {
  const sa = JSON.parse(env.FCM_SERVICE_ACCOUNT), token = await accessToken(sa), mid = crypto.randomUUID();
  const post = message => fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  // purono app: shadharon notification
  const r = await post({ topic, notification: { title, body }, android: { priority: "HIGH", notification: { channel_id: "notice" } } });
  if (!r.ok) throw new Error("FCM " + r.status + ": " + (await r.text()).slice(0, 200));
  const old = await load(env);
  await save(env, { log: [{ mid, title, auto, at: Date.now() }, ...(old.log || [])].slice(0, 50) });
  // notun app: data message, tai app "peyechi" janate pare
  try { await post({ topic: "v2_" + topic, data: { mid, title, body }, android: { priority: "HIGH" } }); } catch (e) { console.error(e); }
}

export async function receiptApi(request, env) {
  if (request.method !== "POST") return json({ error: "Not allowed" }, 405);
  if (env.ASK_LIMIT && !(await env.ASK_LIMIT.limit({ key: "rc:" + (request.headers.get("CF-Connecting-IP") || "?") })).success) return json({ error: "Try again later" }, 429);
  const b = (await request.json().catch(() => null)) || {};
  if (!/^[\w-]{36}$/.test(b.mid) || !/^[\w-]{8,40}$/.test(b.id) || !["got", "open"].includes(b.s)) return json({ error: "Bad request" }, 400);
  await store(env).fetch("https://do/receipt", { method: "POST", body: JSON.stringify({ mid: b.mid, id: b.id, s: b.s }) });
  return json({ ok: true });
}

const store = env => env.COUNTER.get(env.COUNTER.idFromName("push"));
const load = async env => (await store(env).fetch("https://do/push")).json();
const save = (env, change) => store(env).fetch("https://do/push", { method: "POST", body: JSON.stringify(change) });

// GET/POST /api/push: shudhu main admin
export async function pushApi(request, env, adminCheck, dayPlan) {
  if (!(await adminCheck(request, env)).ok) return json({ error: "Only the main admin can do this. Sign in again." }, 403);
  const s = await load(env);
  if (request.method === "POST") {
    const b = await request.json().catch(() => ({}));
    if (b.clear) { await store(env).fetch("https://do/receipt", { method: "DELETE" }); return json({ ok: true }); }
    if (typeof b.auto === "boolean") { await save(env, { auto: b.auto }); return json({ ok: true }); }
    if (b.day) {
      const change = {};
      if (typeof b.day.on === "boolean") change.dayOn = b.day.on;
      if (/^([01]\d|2[0-3]):[0-5]\d$/.test(b.day.time)) change.dayTime = b.day.time;
      await save(env, change);
      return json({ ok: true });
    }
    if (b.dayNow) {
      try { return json({ ok: true, sent: await sendDay(env, await publicData(env), dayPlan, []) }); }
      catch (e) { console.error(e); return json({ error: e.message }, 502); }
    }
    if (b.check) {
      try { await checkNew(env, false); return json({ ok: true }); }
      catch (e) { console.error(e); return json({ error: e.message }, 502); }
    }
    if (b.updateNow) {
      try {
        const n = items(await publicData(env)).find(x => x.cat === "update");
        if (!n) return json({ error: "APK link or version code is empty in Settings" }, 400);
        await send(env, n.title, n.body.slice(0, 500));
        return json({ ok: true });
      } catch (e) { console.error(e); return json({ error: e.message }, 502); }
    }
    if (b.cats) {
      const cats = catsOf(s);
      for (const k in cats) if (typeof b.cats[k] === "boolean") cats[k] = b.cats[k];
      await save(env, { cats });
      return json({ ok: true });
    }
    const title = String(b.title || "").trim().slice(0, 100), text = String(b.body || "").trim().slice(0, 500);
    if (!title) return json({ error: "Write a title first" }, 400);
    if (!env.FCM_SERVICE_ACCOUNT) return json({ error: "FCM_SERVICE_ACCOUNT secret is not set" }, 503);
    try { await send(env, title, text); } catch (e) { console.error(e); return json({ error: e.message }, 502); }
    return json({ ok: true });
  }
  const rc = await (await store(env).fetch("https://do/receipt")).json();
  const names = (mid, k) => rc.filter(x => x.mid === mid && x[k]).map(x => x.name);
  return json({ cronAt: s.cronAt || 0, cronErr: s.cronErr || "", ready: !!env.FCM_SERVICE_ACCOUNT, auto: s.auto !== false, cats: catsOf(s), dayOn: s.dayOn !== false, dayTime: s.dayTime || "07:00", log: (s.log || []).map(x => ({ ...x, got: names(x.mid, "got"), open: names(x.mid, "open") })) });
}

const keyOf = n => [n.title, n.date, n.code, n.file].map(x => x || "").join("|");
// notice o subject notice age theke on, baki gulo admin on korle
const catsOf = s => ({ notice: true, subject: true, homework: false, exam: false, holiday: false, file: false, update: true, ...s.cats });
const key = (p, ...v) => p + ":" + v.map(x => x || "").join("|");

function items(d) {
  const set = (Array.isArray(d.settings) ? d.settings[0] : d.settings) || {}, ver = parseInt(set.apkVer, 10) || 0;
  const of = (list, cat, make) => (list || []).map(x => ({ cat, ...make(x) }));
  return [
    ...(ver && set.apkUrl ? [{ cat: "update", key: ["apk", ver, set.apkUrl, String(set.apkNote || "").trim()].join("|"), title: "অ্যাপের নতুন আপডেট এসেছে", body: String(set.apkNote || "").trim() || "অ্যাপ খুলে আপডেট করে নিন।" }] : []),
    ...(d.notices || []).filter(n => n.title).map(n => ({ cat: n.code ? "subject" : "notice", key: keyOf(n), title: n.title, body: n.text || "নতুন নোটিশ" })),
    ...of(d.homework, "homework", x => ({ key: key("hw", x.title, x.g, x.code, x.due, x.file), title: "হোমওয়ার্ক: " + (x.title || ""), body: x.text || (x.due ? "জমার তারিখ " + x.due : "নতুন হোমওয়ার্ক") })),
    ...of(d.exams, "exam", x => ({ key: key("ex", x.date, x.g, x.code, x.subject, x.name, x.start), title: "পরীক্ষা: " + (x.subject || x.name || x.code || x.date), body: [x.date, x.start, x.room].filter(Boolean).join(", ") })),
    ...of(d.holidays, "holiday", x => ({ key: key("ho", x.from, x.to, x.kind, x.reason), title: x.kind === "event" ? "ক্লাস হবে না" : "ছুটির ঘোষণা", body: [x.to && x.to !== x.from ? x.from + " থেকে " + x.to : x.from, x.reason].filter(Boolean).join(", ") })),
    ...of(d.files, "file", x => ({ key: key("fl", x.title, x.cat, x.file, x.url), title: "নতুন ফাইল: " + (x.title || ""), body: x.desc || "অ্যাপ খুলে দেখুন" })),
  ];
}

async function publicData(env) {
  const r = await env.API.fetch("https://api.class-routine.jhbd.dev.cv/api/public", { headers: { Origin: env.SITE_ORIGIN } });
  if (!r.ok) throw new Error("public data " + r.status);
  return r.json();
}
const dhaka = () => new Date(Date.now() + 6 * 36e5).toISOString(); // Bangladesh time (UTC+6)
const ampm = t => t.replace(/(\d+):(\d\d)/g, (_, h, m) => `${h % 12 || 12}:${m}`);

// protiti group ke tar nijer ajker class (topic grp_A1 ...). Chuti ba class na thakle kichu jay na.
async function sendDay(env, data, dayPlan, done) {
  const byGroup = {};
  for (const line of dayPlan(data, dhaka().slice(0, 10))) {
    const [g, time, subject, , room] = line.split(" | ");
    if (!room) continue;
    (byGroup[g] ||= []).push(`${ampm(time)} ${subject}${room === "room -" ? "" : ", " + room}`);
  }
  let sent = 0;
  for (const [g, rows] of Object.entries(byGroup)) {
    if (done.includes(g)) continue;
    await send(env, `আজকের ক্লাস, গ্রুপ ${g} (${rows.length}টি)`, rows.join("\n").slice(0, 1000), "grp_" + g);
    done.push(g);
    sent++;
  }
  return sent;
}

async function dailyCron(env, dayPlan) {
  const s = await load(env);
  if (s.dayOn === false || !env.FCM_SERVICE_ACCOUNT) return;
  const now = dhaka(), date = now.slice(0, 10);
  const mins = t => +t.slice(0, 2) * 60 + +t.slice(3, 5);
  const late = mins(now.slice(11, 16)) - mins(s.dayTime || "07:00");
  if (late < 0 || late > 59 || s.daySent?.date === date && s.daySent.all) return;
  const done = s.daySent?.date === date ? s.daySent.groups : [];
  let all = false;
  try { await sendDay(env, await publicData(env), dayPlan, done); all = true; }
  catch (e) { console.error(e); } // porer minute e baki group
  await save(env, { daySent: { date, groups: done, all } });
}

// cron: notun kichu pele nijei push (sub admin, approve, shob path e kaj kore)
export async function pushCron(env, dayPlan) {
  // daily routine fail korleo notice/update check cholbe
  if (dayPlan) try { await dailyCron(env, dayPlan); } catch (e) { console.error(e); }
  await checkNew(env, true);
}

// ek shathe dui bar cholle duplicate jabe, tai lock
async function checkNew(env, fromCron) {
  if (Date.now() - ((await load(env)).lock || 0) < 30000) return;
  await save(env, { lock: Date.now() });
  try { await sendNew(env, fromCron); } finally { await save(env, { lock: 0 }); }
}

async function sendNew(env, fromCron) {
  const r = await env.API.fetch("https://api.class-routine.jhbd.dev.cv/api/public", { headers: { Origin: env.SITE_ORIGIN } });
  if (fromCron) await save(env, { cronAt: Date.now(), cronErr: r.ok ? "" : "public data " + r.status });
  if (!r.ok) { console.error("push: public data " + r.status); if (!fromCron) throw new Error("public data " + r.status); return; }
  const all = items(await r.json());
  const s = await load(env);
  const cats = catsOf(s);
  // je category prothom bar dekha hocche tar purono jinish push hobe na
  const init = s.init || (s.seen ? ["notice", "subject"] : []);
  const known = new Set(s.seen || []);
  const fresh = all.filter(x => init.includes(x.cat) && !known.has(x.key));
  if (!fresh.length && s.init) return;
  let sent = 0;
  const on = s.auto !== false && !!env.FCM_SERVICE_ACCOUNT;
  const failed = new Set();
  for (const n of fresh) {
    if (!on || !cats[n.cat]) continue;
    if (sent >= 3) { failed.add(n.key); continue; } // baki gulo porer bar
    try { await send(env, String(n.title).slice(0, 100), String(n.body).slice(0, 500), "all", true); }
    catch (e) { console.error(e); failed.add(n.key); continue; } // porer minute e abar chesta
    sent++;
  }
  const seen = [...new Set([...all.map(x => x.key).filter(k => !failed.has(k)), ...(s.seen || [])])].slice(0, 3000);
  await save(env, { seen, init: Object.keys(cats) });
}
