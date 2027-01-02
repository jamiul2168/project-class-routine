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

async function send(env, title, body) {
  const sa = JSON.parse(env.FCM_SERVICE_ACCOUNT);
  const r = await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, {
    method: "POST",
    headers: { Authorization: "Bearer " + (await accessToken(sa)), "Content-Type": "application/json" },
    body: JSON.stringify({ message: { topic: "all", notification: { title, body }, android: { priority: "HIGH", notification: { channel_id: "notice" } } } }),
  });
  if (!r.ok) throw new Error("FCM " + r.status + ": " + (await r.text()).slice(0, 200));
}

const store = env => env.COUNTER.get(env.COUNTER.idFromName("push"));
const load = async env => (await store(env).fetch("https://do/push")).json();
const save = (env, change) => store(env).fetch("https://do/push", { method: "POST", body: JSON.stringify(change) });
const addLog = (old, title, auto) => [{ title, auto, at: Date.now() }, ...(old || [])].slice(0, 15);

// GET/POST /api/push: shudhu main admin
export async function pushApi(request, env, adminCheck) {
  if (!(await adminCheck(request, env)).ok) return json({ error: "Only the main admin can do this. Sign in again." }, 403);
  const s = await load(env);
  if (request.method === "POST") {
    const b = await request.json().catch(() => ({}));
    if (typeof b.auto === "boolean") { await save(env, { auto: b.auto }); return json({ ok: true }); }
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
    await save(env, { log: addLog(s.log, title, false) });
    return json({ ok: true });
  }
  return json({ ready: !!env.FCM_SERVICE_ACCOUNT, auto: s.auto !== false, cats: catsOf(s), log: s.log || [] });
}

const keyOf = n => [n.title, n.date, n.code, n.file].map(x => x || "").join("|");
// notice o subject notice age theke on, baki gulo admin on korle
const catsOf = s => ({ notice: true, subject: true, homework: false, exam: false, holiday: false, file: false, ...s.cats });
const key = (p, ...v) => p + ":" + v.map(x => x || "").join("|");

function items(d) {
  const of = (list, cat, make) => (list || []).map(x => ({ cat, ...make(x) }));
  return [
    ...(d.notices || []).filter(n => n.title).map(n => ({ cat: n.code ? "subject" : "notice", key: keyOf(n), title: n.title, body: n.text || "নতুন নোটিশ" })),
    ...of(d.homework, "homework", x => ({ key: key("hw", x.title, x.g, x.code, x.due, x.file), title: "হোমওয়ার্ক: " + (x.title || ""), body: x.text || (x.due ? "জমার তারিখ " + x.due : "নতুন হোমওয়ার্ক") })),
    ...of(d.exams, "exam", x => ({ key: key("ex", x.date, x.g, x.code, x.subject, x.name, x.start), title: "পরীক্ষা: " + (x.subject || x.name || x.code || x.date), body: [x.date, x.start, x.room].filter(Boolean).join(", ") })),
    ...of(d.holidays, "holiday", x => ({ key: key("ho", x.from, x.to, x.kind, x.reason), title: x.kind === "event" ? "ক্লাস হবে না" : "ছুটির ঘোষণা", body: [x.to && x.to !== x.from ? x.from + " থেকে " + x.to : x.from, x.reason].filter(Boolean).join(", ") })),
    ...of(d.files, "file", x => ({ key: key("fl", x.title, x.cat, x.file, x.url), title: "নতুন ফাইল: " + (x.title || ""), body: x.desc || "অ্যাপ খুলে দেখুন" })),
  ];
}

// cron: notun kichu pele nijei push (sub admin, approve, shob path e kaj kore)
export async function pushCron(env) {
  const r = await env.API.fetch("https://api.class-routine.jhbd.dev.cv/api/public", { headers: { Origin: env.SITE_ORIGIN } });
  if (!r.ok) { console.error("push: public data " + r.status); return; }
  const all = items(await r.json());
  const s = await load(env);
  const cats = catsOf(s);
  // je category prothom bar dekha hocche tar purono jinish push hobe na
  const init = s.init || (s.seen ? ["notice", "subject"] : []);
  const known = new Set(s.seen || []);
  const fresh = all.filter(x => init.includes(x.cat) && !known.has(x.key));
  if (!fresh.length && s.init) return;
  let log = s.log || [], sent = 0;
  const on = s.auto !== false && !!env.FCM_SERVICE_ACCOUNT;
  const failed = new Set();
  for (const n of fresh) {
    if (!on || !cats[n.cat] || sent >= 3) continue;
    try { await send(env, String(n.title).slice(0, 100), String(n.body).slice(0, 500)); }
    catch (e) { console.error(e); failed.add(n.key); continue; } // porer minute e abar chesta
    sent++;
    log = addLog(log, n.title, true);
  }
  const seen = [...new Set([...all.map(x => x.key).filter(k => !failed.has(k)), ...(s.seen || [])])].slice(0, 3000);
  await save(env, { seen, log, init: Object.keys(cats) });
}
