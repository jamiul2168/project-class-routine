import ADMIN_HTML, { LOGIN_HTML } from "./admin.js";
import { handleBackup, instGone, adminBackupGet, adminBackupPost, adminBackupAvatars } from "./backup.js";

import { handleMv, handleCrash, adminReviewsGet, adminReviewsPost, adminCrashesGet, adminCrashesPost } from "./community.js";
const json = (o, s = 200) =>
  new Response(JSON.stringify(o), {
    status: s,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
const now = () => Math.floor(Date.now() / 1000);

function fnv(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function same(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

async function hmac(env, msg) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.ADMIN_PASSWORD),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg));
  return [...new Uint8Array(sig)].map((x) => x.toString(16).padStart(2, "0")).join("");
}

// Login = signed cookie (7 days). Basic auth is accepted ONLY where allowBasic is set (the build's cleanup script):
// browsers remember Basic credentials and would keep sending them, so logout would never really log out.
async function adminOk(req, env, allowBasic = false) {
  if (!env.ADMIN_PASSWORD) return false;
  const m = /(?:^|;\s*)adm=([^;]+)/.exec(req.headers.get("Cookie") || "");
  if (m) {
    const [exp, sig] = m[1].split(".");
    if (sig && Number(exp) > now() && same(sig, await hmac(env, "admin:" + exp))) return true;
  }
  if (!allowBasic) return false;
  const h = req.headers.get("Authorization") || "";
  if (!h.startsWith("Basic ")) return false;
  let dec;
  try { dec = atob(h.slice(6)); } catch (e) { return false; }
  return same(dec.slice(dec.indexOf(":") + 1), env.ADMIN_PASSWORD);
}

const COOKIE = "; Path=/admin; HttpOnly; Secure; SameSite=Strict";

async function adminLogin(req, env) {
  let b = {};
  try { b = await req.json(); } catch (e) {}
  const pw = String(b.password || "");
  if (!env.ADMIN_PASSWORD || !same(pw, env.ADMIN_PASSWORD)) {
    await new Promise((r) => setTimeout(r, 800)); // slows down password guessing
    return json({ error: "Wrong password." }, 401);
  }
  const exp = now() + 7 * 86400;
  const res = json({ ok: true });
  res.headers.append("Set-Cookie", "adm=" + exp + "." + (await hmac(env, "admin:" + exp)) + COOKIE + "; Max-Age=604800");
  return res;
}

function adminLogout() {
  const res = json({ ok: true });
  res.headers.append("Set-Cookie", "adm=" + COOKIE + "; Max-Age=0");
  return res;
}

const login = () => json({ error: "login required" }, 401);

// Columns added later; created automatically (no manual SQL step). Errors = column already exists.
let schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady) return;
  // Look at the existing columns once and run ONLY the missing ALTERs (before: every cold start ran all of them,
  // and the ones that already existed failed one by one = several slow database round trips on the first request).
  const cols = async (t) => {
    try {
      const r = await env.DB.prepare("SELECT name FROM pragma_table_info('" + t + "')").all();
      return new Set((r.results || []).map((x) => x.name));
    } catch (e) { return null; }
  };
  const [dev, keys] = await Promise.all([cols("devices"), cols("keys")]);
  const need = [
    ["devices", "tg_user", "ALTER TABLE devices ADD COLUMN tg_user INTEGER"],
    ["devices", "no_update", "ALTER TABLE devices ADD COLUMN no_update INTEGER NOT NULL DEFAULT 0"], // 1 = this phone never sees the update popup
    ["devices", "test_update", "ALTER TABLE devices ADD COLUMN test_update INTEGER NOT NULL DEFAULT 0"], // 1 = test phone: gets the update even when the global Popup is OFF
    ["devices", "notif_on", "ALTER TABLE devices ADD COLUMN notif_on INTEGER NOT NULL DEFAULT -1"], // -1 = unknown (old app), 0 = notifications off on the phone, 1 = on
    ["devices", "notif_at", "ALTER TABLE devices ADD COLUMN notif_at INTEGER NOT NULL DEFAULT 0"], // when the phone last told us
    ["devices", "notif_ready", "ALTER TABLE devices ADD COLUMN notif_ready INTEGER NOT NULL DEFAULT -1"], // -1 unknown, 1 = ready to receive notifications, 0 = not ready (see notif_why)
    ["devices", "notif_why", "ALTER TABLE devices ADD COLUMN notif_why TEXT NOT NULL DEFAULT ''"], // perm / off / channel / bg
    ["devices", "notif_reset_mode", "ALTER TABLE devices ADD COLUMN notif_reset_mode INTEGER NOT NULL DEFAULT 0"], // per phone: 0 = follow the version rule, 1 = never ask for the notification reset, 2 = always ask after an update
    ["devices", "vault_shot", "ALTER TABLE devices ADD COLUMN vault_shot INTEGER NOT NULL DEFAULT -1"], // MovieDen Private screenshots: -1 = follow the global switch, 1 = this phone may, 0 = this phone may not
    ["devices", "app_shot", "ALTER TABLE devices ADD COLUMN app_shot INTEGER NOT NULL DEFAULT -1"], // screenshots in the WHOLE app: -1 = follow the global switch, 1 = this phone may, 0 = this phone may not
    ["devices", "fb_ver", "ALTER TABLE devices ADD COLUMN fb_ver INTEGER NOT NULL DEFAULT 0"], // Facebook downloader (yt-dlp): the push number this phone has already installed
    ["keys", "fails", "ALTER TABLE keys ADD COLUMN fails INTEGER NOT NULL DEFAULT 0"],
    ["keys", "last_fail", "ALTER TABLE keys ADD COLUMN last_fail INTEGER NOT NULL DEFAULT 0"],
  ];
  for (const [t, c, q] of need) {
    const have = t === "devices" ? dev : keys;
    if (have && have.has(c)) continue; // already there (or column list unavailable -> try anyway below)
    try { await env.DB.prepare(q).run(); } catch (e) {}
  }
  const idx = [
    "CREATE INDEX IF NOT EXISTS idx_devices_user ON devices(tg_user)",
    "CREATE INDEX IF NOT EXISTS idx_devices_key ON devices(key_id)", // /key counts devices per key: without this every new phone scans the whole table
  ];
  for (const q of idx) {
    try { await env.DB.prepare(q).run(); } catch (e) {}
  }
  schemaReady = true;
}

// ---------------- app endpoints ----------------
function appAuth(req, env) {
  if (!env.APP_TOKEN || req.headers.get("X-App-Token") !== env.APP_TOKEN) return null;
  const dev = (req.headers.get("X-Device") || "").slice(0, 100);
  return dev || null;
}

async function handleKey(req, env, dev) {
  await ensureSchema(env);
  const t = now();
  // The app sends X-Bad-Key = the api_id that Telegram just rejected on this device -> give it a different key.
  const bad = parseInt(req.headers.get("X-Bad-Key") || "0", 10) || 0;
  const row = await env.DB.prepare("SELECT key_id, banned FROM devices WHERE device = ?").bind(dev).first();
  if (row && row.banned) return json({ error: "banned" }, 403);

  if (bad) {
    await env.DB.prepare("UPDATE keys SET fails = fails + 1, last_fail = ?1 WHERE api_id = ?2").bind(t, bad).run();
  }

  let key = null;
  // The phone says which api_id it already runs with: keep it while that key is active (a restored backup keeps the phone's own key).
  const have = parseInt(req.headers.get("X-Have-Key") || "0", 10) || 0;
  if (have && have !== bad) {
    key = await env.DB.prepare("SELECT id, api_id, api_hash FROM keys WHERE api_id = ?1 AND active = 1").bind(have).first();
  }
  if (!key && row && row.key_id) {
    key = await env.DB.prepare("SELECT id, api_id, api_hash FROM keys WHERE id = ?1 AND active = 1 AND api_id != ?2")
      .bind(row.key_id, bad).first();
  }
  if (!key) {
    // Automatic switch: any other active key. Keys that failed in the last 30 min come last, then the least used key first.
    key = await env.DB.prepare(
      "SELECT k.id, k.api_id, k.api_hash FROM keys k WHERE k.active = 1 AND k.api_id != ?1 " +
      "ORDER BY (k.last_fail > ?2) ASC, (SELECT COUNT(*) FROM devices d WHERE d.key_id = k.id) ASC, k.id ASC LIMIT 1"
    ).bind(bad, t - 1800).first();
    if (!key) return json({ error: "no key available" }, 503);
  }
  const model = (req.headers.get("X-Model") || "").slice(0, 60);
  const ver = (req.headers.get("X-Ver") || "").slice(0, 20);
  await env.DB.prepare(
    "INSERT INTO devices (device, key_id, model, app_ver, first_seen, last_seen, activity, act_at) " +
    "VALUES (?1, ?2, ?3, ?4, ?5, ?5, 'open', ?5) " +
    "ON CONFLICT(device) DO UPDATE SET key_id = ?2, model = ?3, app_ver = ?4, last_seen = ?5, activity = 'open', act_at = ?5"
  ).bind(dev, key.id, model, ver, t).run();
  return json({ api_id: key.api_id, api_hash: key.api_hash });
}

// One Telegram user = one device: when the same Telegram account logs in on a new device, the account's
// older device rows are deleted (their download / data counters and a ban are carried over to the new row).
async function bindUser(env, dev, uid, t) {
  await env.DB.batch([
    env.DB.prepare(
      "UPDATE devices SET tg_user = ?1, " +
      "downloads = downloads + COALESCE((SELECT SUM(downloads) FROM devices WHERE tg_user = ?1 AND device != ?2), 0), " +
      "bytes = bytes + COALESCE((SELECT SUM(bytes) FROM devices WHERE tg_user = ?1 AND device != ?2), 0), " +
      "first_seen = MIN(COALESCE(first_seen, ?3), COALESCE((SELECT MIN(first_seen) FROM devices WHERE tg_user = ?1 AND device != ?2), ?3)), " +
      "banned = MAX(COALESCE(banned, 0), COALESCE((SELECT MAX(banned) FROM devices WHERE tg_user = ?1 AND device != ?2), 0)), " +
      "last_seen = ?3 WHERE device = ?2"
    ).bind(uid, dev, t),
    env.DB.prepare("DELETE FROM devices WHERE tg_user = ?1 AND device != ?2").bind(uid, dev),
  ]);
}

// The app tells in every request whether notifications are on (X-Notif: 1 / 0). Saved for the admin panel's device list.
async function noteNotif(req, env, dev) {
  const h = req.headers.get("X-Notif");
  if (h !== "0" && h !== "1") return;
  try {
    await ensureSchema(env);
    const rd = req.headers.get("X-Notif-Ready");
    const why = String(req.headers.get("X-Notif-Why") || "").replace(/[^a-z+]/g, "").slice(0, 40);
    await env.DB.prepare("UPDATE devices SET notif_on = ?1, notif_at = ?2, notif_ready = ?4, notif_why = ?5 WHERE device = ?3")
      .bind(h === "1" ? 1 : 0, now(), dev, rd === "1" ? 1 : rd === "0" ? 0 : -1, why).run();
  } catch (e) {}
}

async function handlePing(req, env, dev) {
  await noteNotif(req, env, dev);
  await ensureSchema(env);
  const row = await env.DB.prepare("SELECT banned FROM devices WHERE device = ?").bind(dev).first();
  if (!row) return json({ error: "unknown device" }, 404);
  if (row.banned) return json({ error: "banned" }, 403);
  let body = {};
  try { body = await req.json(); } catch (e) {}
  if (body.event === "login") {
    const uid = Number(body.user);
    if (Number.isSafeInteger(uid) && uid > 0) await bindUser(env, dev, uid, now());
    return json({ ok: true });
  }
  const ev = ["open", "downloading", "idle", "done"].includes(body.event) ? body.event : "open";
  const bytes = Math.max(0, Math.min(Number(body.bytes) || 0, 1e12));
  const t = now();
  if (ev === "done") {
    await env.DB.prepare("UPDATE devices SET downloads = downloads + 1, bytes = bytes + ?, last_seen = ? WHERE device = ?")
      .bind(bytes, t, dev).run();
  } else {
    await env.DB.prepare("UPDATE devices SET activity = ?, act_at = ?, last_seen = ? WHERE device = ?")
      .bind(ev, t, t, dev).run();
  }
  return json({ ok: true });
}

// ---------------- no-login mode: download bot + file lookup ----------------
// The app signs in to Telegram as a BOT (no phone number / code). Tokens live only in Worker secrets:
//   DL_BOT_TOKENS = token1,token2,...   (or a single DL_BOT_TOKEN). Several bots spread Telegram's flood limits.
function botTokens(env) {
  return String(env.DL_BOT_TOKENS || env.DL_BOT_TOKEN || "").split(",").map((x) => x.trim()).filter(Boolean);
}

async function deviceAllowed(env, dev) {
  await ensureSchema(env);
  const row = await env.DB.prepare("SELECT banned FROM devices WHERE device = ?").bind(dev).first();
  if (!row) return "unknown";
  return row.banned ? "banned" : "ok";
}

async function handleBot(req, env, dev) {
  const st = await deviceAllowed(env, dev);
  if (st === "banned") return json({ error: "banned" }, 403);
  if (st === "unknown") return json({ error: "unknown device" }, 404);
  const list = botTokens(env);
  if (!list.length) return json({ error: "download bot is not set up" }, 503);
  // X-Bad-Bot = number of times this phone's bot was rejected: move to the next bot.
  const bad = Math.max(0, parseInt(req.headers.get("X-Bad-Bot") || "0", 10) || 0);
  const idx = (fnv(dev) + bad) % list.length;
  return json({ token: list[idx], idx });
}

// Video id -> { title, chat, ids } (asked from the stream Worker; the browser never sees this call).
async function handleResolve(env, dev, id, preview) {
  const st = await deviceAllowed(env, dev);
  if (st === "banned") return json({ error: "banned" }, 403);
  if (st === "unknown") return json({ error: "unknown device" }, 404);
  if (!/^[A-Za-z0-9]{3,20}$/.test(id)) return json({ error: "bad id" }, 400);
  if (!env.STREAM_URL) return json({ error: "STREAM_URL is not set on the tg-key Worker" }, 503);
  if (!env.RESOLVE_SECRET) return json({ error: "RESOLVE_SECRET is not set on the tg-key Worker" }, 503);
  let secs = 0;
  if (preview) {
    const n = (await adsRow(env)).preview_secs;
    secs = n == null ? 120 : n;
    if (secs === 0) return json({ error: "Preview is off" }, 404);
    if (secs < 0) secs = 86400; // -1 = unlimited preview: the stream link is allowed to run for a whole day
  }
  let r;
  try {
    r = await fetch(env.STREAM_URL.replace(/\/+$/, "") + "/api/app/resolve?id=" + encodeURIComponent(id) + (secs ? "&preview=" + secs : ""), {
      headers: { "X-Resolve-Secret": env.RESOLVE_SECRET },
    });
  } catch (e) {
    return json({ error: "lookup failed: cannot reach STREAM_URL " + String(env.STREAM_URL).slice(0, 60) }, 502);
  }
  if (r.status === 404) return json({ error: "File not found" }, 404);
  if (r.status === 403) { const t = await r.text().catch(() => ""); return json({ error: "stream 403: " + t.slice(0, 200) }, 502); }
  if (!r.ok) return json({ error: "lookup failed: stream site answered " + r.status + (r.status === 403 ? " (RESOLVE_SECRET and APP_RESOLVE_SECRET do not match, or APP_RESOLVE_SECRET is missing / under 16 characters)" : "") }, 502);
  const j = await r.json().catch(() => null);
  if (preview && j && Array.isArray(j.items) && j.items.length) {
    const items = j.items.slice(0, 100).map((it) => {
      const title = String((it && it.title) || "");
      if (it && /^https:\/\//.test(it.url || "")) return { title, url: it.url };
      if (it && typeof it.chat === "string" && Array.isArray(it.ids) && it.ids.length) return { title, chat: it.chat, ids: it.ids.slice(0, 20) };
      return null;
    }).filter(Boolean);
    if (items.length) return json({ id: j.id, title: j.title || "", items });
  }
  if (preview && j && /^https:\/\//.test(j.url || "")) return json({ id: j.id, title: j.title || "", url: j.url, episodes: Array.isArray(j.episodes) ? j.episodes.slice(0, 100) : [] });
  if (!j || !j.chat || !Array.isArray(j.ids) || !j.ids.length) return json({ error: "File not found" }, 404);
  return json({ id: j.id, title: j.title || "", chat: j.chat, ids: j.ids.slice(0, 100) });
}

// ---------------- push messages (new movie, news, ...) ----------------
// No Google/Firebase needed: the app asks /push now and then (when it is opened, and in the background about every 15-30 min)
// and shows an Android notification for every new message. Messages are made in /admin -> Push, or automatically by your
// upload site / bot through POST /push-hook (header X-Push-Secret = the PUSH_SECRET secret of this Worker).
let pushTable = false;
async function ensurePushTable(env) {
  if (pushTable) return;
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS push_msg (" +
    "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
    "title TEXT NOT NULL DEFAULT '', " +
    "body TEXT NOT NULL DEFAULT '', " +
    "link_url TEXT NOT NULL DEFAULT '', " +
    "movie_id TEXT NOT NULL DEFAULT '', " +        // opens this movie on Home when tapped
    "audience TEXT NOT NULL DEFAULT 'all', " +
    "aud_days INTEGER NOT NULL DEFAULT 7, " +
    "source TEXT NOT NULL DEFAULT 'admin', " +
    "created_at INTEGER NOT NULL DEFAULT 0, " +
    "expires_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
  // who got / opened each message (one row per message and phone): shown_at = the notification was shown on the phone,
  // opened_at = the person tapped it. Filled by the app through POST /push-ack, listed in the admin page (Push > users icon).
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS push_rcpt (" +
    "push_id INTEGER NOT NULL, device TEXT NOT NULL, " +
    "shown_at INTEGER NOT NULL DEFAULT 0, opened_at INTEGER NOT NULL DEFAULT 0, " +
    "PRIMARY KEY (push_id, device))"
  ).run();
  pushTable = true;
}
// ---- instant wake-up through Firebase Cloud Messaging (FCM, free) ----
// Secrets of this Worker (Cloudflare > Settings > Variables and Secrets): FCM_PROJECT_ID, FCM_CLIENT_EMAIL, FCM_PRIVATE_KEY
// (from the Firebase service account json). Not set = FCM is off and phones just use the ~30 minute background check.
// FCM only carries a tiny "check now" signal to the topic "all"; every phone then asks /push for its own messages
// (the group filter stays on this Worker). Docs: FCM HTTP v1 API, OAuth2 service account JWT.
let fcmTok = { v: "", exp: 0 };
function b64url(buf) {
  const b = new Uint8Array(buf);
  let s = "";
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function pemToDer(pem) {
  const body = pem.replace(/-----[A-Z ]+-----/g, "").replace(/\s+/g, "");
  const bin = atob(body);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u.buffer;
}
async function fcmToken(env) {
  const t = now();
  if (fcmTok.v && fcmTok.exp > t + 120) return fcmTok.v;
  // the key may have been pasted with real line breaks, or with the two characters \n, or inside quotes
  const pem = String(env.FCM_PRIVATE_KEY).trim().replace(/^"|"$/g, "").replace(/\\n/g, "\n");
  const enc = (s) => b64url(new TextEncoder().encode(s));
  const head = enc(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = enc(JSON.stringify({
    iss: String(env.FCM_CLIENT_EMAIL).trim(), scope: "https://www.googleapis.com/auth/firebase.messaging",
    aud: "https://oauth2.googleapis.com/token", iat: t, exp: t + 3600,
  }));
  const key = await crypto.subtle.importKey("pkcs8", pemToDer(pem), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(head + "." + claim));
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: "grant_type=" + encodeURIComponent("urn:ietf:params:oauth:grant-type:jwt-bearer") + "&assertion=" + head + "." + claim + "." + b64url(sig),
    signal: AbortSignal.timeout(8000),
  });
  const j = await r.json().catch(() => ({}));
  if (!j.access_token) throw new Error("Google token: " + String(j.error_description || j.error || r.status).slice(0, 120));
  fcmTok = { v: j.access_token, exp: t + (Number(j.expires_in) || 3600) };
  return fcmTok.v;
}
// returns "off" (not set up), "ok", or "error ..." (never throws: the message is saved anyway and phones still find it)
async function fcmKick(env) {
  if (!env.FCM_PROJECT_ID || !env.FCM_CLIENT_EMAIL || !env.FCM_PRIVATE_KEY) return "off";
  try {
    const tok = await fcmToken(env);
    const r = await fetch("https://fcm.googleapis.com/v1/projects/" + encodeURIComponent(String(env.FCM_PROJECT_ID).trim()) + "/messages:send", {
      method: "POST",
      headers: { authorization: "Bearer " + tok, "content-type": "application/json" },
      body: JSON.stringify({ message: { topic: "all", data: { k: "push" }, android: { priority: "HIGH", ttl: "3600s", collapse_key: "push" } } }),
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) return "ok";
    fcmTok = { v: "", exp: 0 };
    return "error " + r.status + ": " + (await r.text().catch(() => "")).replace(/\s+/g, " ").slice(0, 160);
  } catch (e) {
    return "error: " + String((e && e.message) || e).slice(0, 160);
  }
}

const PUSH_KEEP_SEC = 3 * 86400; // a phone that was off for longer than this does not get old messages

async function pushInsert(env, b, source, kick = true) {
  await ensurePushTable(env);
  const title = String(b.title || "").trim().slice(0, 80);
  const body = String(b.body || "").trim().slice(0, 300);
  const url = String(b.url || b.link_url || "").trim();
  const movie = String(b.movie_id || b.movie || "").trim();
  if (!title && !body) return { error: "Write a title or a message" };
  if (url && (!/^https?:\/\/\S+$/.test(url) || url.length > 500)) return { error: "Link must start with https:// and have no spaces" };
  if (movie && !/^[A-Za-z0-9_.~-]{1,80}$/.test(movie)) return { error: "Movie id can only have letters, numbers and - _ . ~" };
  const aud = cleanAud(b.audience), audDays = cleanAudDays(b.aud_days);
  const t = now();
  // the same message sent twice within 10 minutes (double click, upload site retries) is saved once
  const dup = await env.DB.prepare(
    "SELECT id FROM push_msg WHERE title = ?1 AND body = ?2 AND movie_id = ?3 AND audience = ?4 AND created_at > ?5 LIMIT 1"
  ).bind(title, body, movie, aud, t - 600).first();
  if (dup) return { ok: true, id: dup.id, duplicate: true };
  const r = await env.DB.prepare(
    "INSERT INTO push_msg (title, body, link_url, movie_id, audience, aud_days, source, created_at) VALUES (?1,?2,?3,?4,?5,?6,?7,?8)"
  ).bind(title, body, url, movie, aud, audDays, source, t).run();
  // old messages are useless (phones only read the last days): clean up now and then
  try {
    await env.DB.prepare("DELETE FROM push_msg WHERE created_at < ?").bind(t - 14 * 86400).run();
    await env.DB.prepare("DELETE FROM push_rcpt WHERE push_id NOT IN (SELECT id FROM push_msg)").run();
  } catch (e) {}
  const fcm = kick ? await fcmKick(env) : "later"; // instant wake-up of the phones (or "off" / "error ...")
  return { ok: true, id: r.meta ? r.meta.last_row_id : 0, fcm };
}

// ---------------- automatic notifications (switched on / off in /admin -> Push) ----------------
// update / package / offer: one push message when the admin adds something. checkin / claim: a daily reminder,
// made per phone when it asks /push, only if that phone has not done it today. Times are Bangladesh time.
// welcome: once, for a phone that is new (first seen in the last 2 days). comeback: the app was not opened for comeback_days days
// (once per absence, not after 30 days). streak: the check-in streak (3+ days) will break today. Welcome / comeback only 8 am - 10 pm.
const AUTO_DEF = { upd: 1, pack: 1, offer: 1, checkin: 1, claim: 1, ending: 1, adfree: 1, welcome: 1, comeback: 1, streak: 1, checkin_hour: 10, claim_hour: 18, offer_before: 2, adfree_before: 60, comeback_days: 3, streak_hour: 20 };
// 1766253600 -> "21/12 12:00 AM" (Bangladesh time)
function bdTime(ts) {
  const d = new Date((ts + 6 * 3600) * 1000), h = d.getUTCHours();
  return d.getUTCDate() + "/" + (d.getUTCMonth() + 1) + " " + (h % 12 || 12) + ":" + String(d.getUTCMinutes()).padStart(2, "0") + (h < 12 ? " AM" : " PM");
}
const endsTxt = ts => ts ? " (শেষ হবে: " + bdTime(ts) + ")" : "";
let autoTable = false;
async function autoCfg(env) {
  if (!autoTable) {
    await ensurePushTable(env);
    await ensureRewardTables(env);
    await ensureOfferTable(env);
    await ensureUpdTable(env);
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS push_auto (id INTEGER PRIMARY KEY CHECK (id = 1), cfg TEXT NOT NULL, upd_code INTEGER NOT NULL DEFAULT 0, since INTEGER NOT NULL DEFAULT 0)").run();
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS push_auto_done (k TEXT PRIMARY KEY)").run();
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS push_remind (device TEXT NOT NULL, kind TEXT NOT NULL, day INTEGER NOT NULL, PRIMARY KEY (device, kind))").run();
    // the version that is out already is not announced again
    const u = await updRow(env);
    await env.DB.prepare("INSERT OR IGNORE INTO push_auto (id, cfg, upd_code, since) VALUES (1, ?1, ?2, ?3)")
      .bind(JSON.stringify(AUTO_DEF), u && u.enabled ? u.version_code : 0, now()).run();
    // a phone ignores everything while its last id is 0, so the numbering starts at 1 even before the first message
    if (!(await env.DB.prepare("SELECT seq FROM sqlite_sequence WHERE name = 'push_msg'").first())) {
      await env.DB.prepare("INSERT INTO push_msg (title, created_at) VALUES ('', 0)").run();
      await env.DB.prepare("DELETE FROM push_msg WHERE created_at = 0").run();
    }
    autoTable = true;
  }
  const r = await env.DB.prepare("SELECT cfg, upd_code, since FROM push_auto WHERE id = 1").first();
  let c = {};
  try { c = JSON.parse(r.cfg); } catch (e) {}
  return { ...AUTO_DEF, ...c, upd_code: r.upd_code, since: r.since };
}

// a new app version whose start time has come (checked when the admin saves and when phones ask)
async function autoDue(env) {
  const c = await autoCfg(env), t = now();
  const u = await updRow(env);
  if (u && u.enabled && u.version_code > c.upd_code && u.show_after <= t) {
    const won = await env.DB.prepare("UPDATE push_auto SET upd_code = ?1 WHERE id = 1 AND upd_code < ?1").bind(u.version_code).run();
    if (c.upd && won.meta && won.meta.changes === 1) {
      await pushInsert(env, { title: "নতুন আপডেট এসেছে", body: (u.version_name ? u.version_name + " - " : "") + "অ্যাপ খুলে আপডেট করে নিন।" }, "auto-update");
    }
  }
}

// runs an admin save, then announces the packages that were not there before
async function autoPacks(env, table, save) {
  const read = async () => {
    await ensureRewardTables(env);
    const r = await env.DB.prepare("SELECT packs FROM " + table + " WHERE id = 1").first();
    try { const v = JSON.parse((r && r.packs) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  };
  const before = await read();
  const res = await save();
  if (!res.ok) return res;
  try {
    const c = await autoCfg(env);
    const known = new Set(before.map(p => p.id));
    if (!before.length && table === "app_reward") known.add(1); // the built-in first package is not new
    for (const p of await read()) {
      if (known.has(p.id) || (p.disc_until && p.ltd && p.disc_until <= now())) continue;
      const name = p.name ? p.name + ": " : "";
      if (table === "reward_sell") {
        if (c.pack) await pushInsert(env, { title: "নতুন পয়েন্ট প্যাকেজ", body: name + p.points + " পয়েন্ট, " + p.price + " টাকা" + endsTxt(p.disc_until > now() ? p.disc_until : 0), audience: p.aud, aud_days: p.aud_days }, "auto:rewards");
      } else if (p.ltd ? c.offer : c.pack) {
        await pushInsert(env, { title: p.ltd ? "আপনার জন্য নতুন অফার" : "নতুন প্যাকেজ যোগ হয়েছে", body: name + p.cost + " পয়েন্টে " + durTxt(p.minutes) + " বিজ্ঞাপনমুক্ত" + endsTxt(p.disc_until > now() ? p.disc_until : 0), audience: p.aud, aud_days: p.aud_days }, p.ltd ? "auto:offers" : "auto:rewards");
      }
    }
  } catch (e) {} // the save itself worked: a notification problem must not turn it into an error
  return res;
}

async function autoAfter(env, save) {
  await autoCfg(env); // before the save, so that what is saved now counts as new
  const res = await save();
  if (res.ok) { try { await autoDue(env); } catch (e) {} }
  return res;
}

// reminders for one phone. Ending soon (ad-free time, offers): once per end time, at any hour, because waiting would miss it.
// Daily ones: once a day, from the chosen hour until 11 pm.
async function autoReminders(env, dev) {
  const c = await autoCfg(env), cfg = await rewCfg(env), t = now(), out = [];
  // "mark" = the day or the end time: the same reminder goes out again only when it changes
  const add = async (kind, mark, id, title, body, page) => {
    const r = await env.DB.prepare(
      "INSERT INTO push_remind (device, kind, day) VALUES (?1, ?2, ?3) ON CONFLICT(device, kind) DO UPDATE SET day = ?3 WHERE day != ?3"
    ).bind(dev, kind, mark).run();
    if (r.meta && r.meta.changes === 1) out.push({ id, title, body, url: "", movie: "", page }); // id below 0: not counted in Received / Opened
  };
  const d = await rewDev(env, dev);
  if (c.adfree && d.free_until > t && d.free_until - t <= c.adfree_before * 60) {
    await add("adfree", d.free_until, -3, "বিজ্ঞাপনমুক্ত সময় শেষ হতে যাচ্ছে", "শেষ হবে: " + bdTime(d.free_until), "rewards");
  }
  if (c.ending) {
    const until = t + c.offer_before * 3600;
    if (cfg.enabled) { // My Offer packages, only for the group each one is aimed at
      let ctx = null;
      const soon = p => (p.ltd || p.disc > 0) && p.disc_until > t && p.disc_until <= until;
      for (const p of (await sellCfg(env, true)).packs || []) { // point packages for money
        if (!soon(p)) continue;
        if (p.aud !== "all") {
          if (!ctx) ctx = await audCtx(env, dev);
          if (!audMatch(p.aud, p.aud_days, ctx)) continue;
        }
        await add("sell:" + p.id, p.disc_until, -(7000 + p.id % 1000), "পয়েন্ট প্যাকেজের অফার শেষ হতে যাচ্ছে",
          (p.name ? p.name + ": " : "") + p.points + " পয়েন্ট" + endsTxt(p.disc_until), "rewards");
      }
      for (const p of rewPacks(cfg, true)) {
        if (!soon(p)) continue;
        if (p.aud !== "all") {
          if (!ctx) ctx = await audCtx(env, dev);
          if (!audMatch(p.aud, p.aud_days, ctx)) continue;
        }
        await add("myoffer:" + p.id, p.disc_until, -(6000 + p.id % 1000), "আপনার অফার শেষ হতে যাচ্ছে",
          (p.name ? p.name + ": " : "") + (p.ltd ? p.cost : Math.max(1, Math.round(p.cost * (100 - p.disc) / 100))) + " পয়েন্টে " + durTxt(p.minutes) + " বিজ্ঞাপনমুক্ত" + endsTxt(p.disc_until), p.ltd ? "offers" : "rewards");
      }
    }
  }
  const hour = Math.floor(((t + 6 * 3600) % 86400) / 3600), day = bonusDay();
  // welcome / come back: not at night (a phone that checks at 3 am gets it in the morning, nothing is lost)
  if ((c.welcome || c.comeback) && hour >= 8 && hour < 22) {
    const row = await env.DB.prepare("SELECT first_seen, last_seen FROM devices WHERE device = ?1").bind(dev).first().catch(() => null);
    if (row) {
      if (c.welcome && row.first_seen > t - 2 * 86400) {
        await add("welcome", 1, -4, "MovieDen-এ স্বাগতম", "টেলিগ্রাম থেকে মুভি ডাউনলোড করুন। Settings থেকে App lock ও Private চালু করে আপনার ফাইল সুরক্ষিত রাখুন।", "");
      }
      const gap = t - (row.last_seen || 0), days = Math.floor(gap / 86400);
      if (c.comeback && row.last_seen > 0 && days >= c.comeback_days && days <= 30) {
        await add("comeback", row.last_seen, -5, "আপনাকে মিস করছি", days + " দিন ধরে MovieDen খোলেননি। নতুন কী এসেছে দেখতে অ্যাপ খুলুন।", "");
      }
    }
  }
  if (!cfg.enabled || hour >= 23) return out;
  if (c.checkin && hour >= c.checkin_hour && cfg.ci_on && !ciView(d, cfg).claimed) {
    await add("checkin", day, -1, "ডেইলি চেক-ইন বাকি আছে", "আজকের চেক-ইন করে পয়েন্ট নিন।", "checkin");
  }
  if (c.streak && hour >= c.streak_hour && cfg.ci_on) {
    const v = ciView(d, cfg);
    if (!v.claimed && v.streak >= 3) { // streak is 0 once a day was missed, so only a streak that can still be saved comes here
      await add("streak", day, -6, v.streak + " দিনের চেক-ইন স্ট্রিক ভেঙে যাবে", "আজ রাতের মধ্যে চেক-ইন করে আপনার স্ট্রিক ধরে রাখুন।", "checkin");
    }
  }
  if (c.claim && hour >= c.claim_hour && dlView(d, cfg).tiers.some(x => !x.claimed)) {
    await add("claim", day, -2, "Daily point Claim", "মুভি ডাউনলোড করে আজকের ফ্রি পয়েন্ট Claim করুন।", "claim");
  }
  return out;
}

async function adminAutoSave(req, env) {
  const b = await req.json();
  const old = await autoCfg(env);
  const c = {};
  for (const k of ["upd", "pack", "offer", "checkin", "claim", "ending", "adfree", "welcome", "comeback", "streak"]) c[k] = b[k] ? 1 : 0;
  for (const [k, min, max] of [["checkin_hour", 0, 22], ["claim_hour", 0, 22], ["offer_before", 1, 72], ["adfree_before", 10, 1440], ["comeback_days", 1, 30], ["streak_hour", 0, 22]]) {
    const h = Number(b[k]);
    c[k] = Number.isInteger(h) && h >= min && h <= max ? h : old[k];
  }
  await env.DB.prepare("UPDATE push_auto SET cfg = ?1 WHERE id = 1").bind(JSON.stringify(c)).run();
  return json({ ok: true });
}

// App: GET /push?since=<last id this phone has seen>. since = 0 (first run) only returns "last" so an old backlog never floods a new phone.
async function handlePush(env, dev, since) {
  if (dev && (await deviceAllowed(env, dev)) === "banned") return json({ error: "banned" }, 403);
  await ensurePushTable(env);
  try { await autoDue(env); } catch (e) {}
  let reminders = [];
  if (dev && since > 0) { try { reminders = await autoReminders(env, dev); } catch (e) {} }
  const t = now();
  // the highest id ever given (not MAX(id)): after "Clear all" it must not fall back to 0, or phones would skip the next message
  const lastRow = await env.DB.prepare("SELECT seq AS m FROM sqlite_sequence WHERE name = 'push_msg'").first();
  const last = lastRow ? lastRow.m : 0;
  if (!(since > 0) || since >= last) return json({ items: reminders, last });
  const r = await env.DB.prepare(
    "SELECT id, title, body, link_url, movie_id, audience, aud_days, source, created_at FROM push_msg " +
    "WHERE id > ?1 AND created_at > ?2 AND (expires_at = 0 OR expires_at > ?3) ORDER BY id DESC LIMIT 20"
  ).bind(since, t - PUSH_KEEP_SEC, t).all();
  let ctx = null;
  const items = [];
  for (const m of (r.results || []).reverse()) {
    if (m.source === "auto-update" && dev) { // no update message for a phone whose updates are blocked
      const x = await env.DB.prepare("SELECT no_update FROM devices WHERE device = ?").bind(dev).first().catch(() => null);
      if (x && x.no_update) continue;
    }
    if (m.audience !== "all") {
      if (!ctx) ctx = await audCtx(env, dev);
      if (!audMatch(m.audience, m.aud_days, ctx)) continue;
    }
    items.push({ id: m.id, title: m.title, body: m.body, url: m.link_url, movie: m.movie_id, page: String(m.source).startsWith("auto:") ? m.source.slice(5) : "", at: m.created_at || 0 });
  }
  return json({ items: items.concat(reminders), last }); // oldest first, at most the 20 newest
}

// App: POST /push-ack {id, ev:"shown"|"open"}. "shown" = this phone showed the notification, "open" = the person tapped it.
// Safe to send twice (the first time stays).
async function handlePushAck(req, env, dev) {
  await ensurePushTable(env);
  let b = {};
  try { b = await req.json(); } catch (e) { return json({ error: "bad json" }, 400); }
  const id = parseInt(b.id, 10) || 0;
  if (!(id > 0)) return json({ error: "bad id" }, 400);
  const exists = await env.DB.prepare("SELECT 1 AS x FROM push_msg WHERE id = ?").bind(id).first();
  if (!exists) return json({ ok: true }); // message was deleted meanwhile
  const t = now();
  if (b.ev === "open") {
    await env.DB.prepare(
      "INSERT INTO push_rcpt (push_id, device, shown_at, opened_at) VALUES (?1, ?2, ?3, ?3) " +
      "ON CONFLICT(push_id, device) DO UPDATE SET opened_at = CASE WHEN opened_at = 0 THEN ?3 ELSE opened_at END"
    ).bind(id, dev, t).run();
  } else {
    await env.DB.prepare(
      "INSERT INTO push_rcpt (push_id, device, shown_at, opened_at) VALUES (?1, ?2, ?3, 0) ON CONFLICT(push_id, device) DO NOTHING"
    ).bind(id, dev, t).run();
  }
  return json({ ok: true });
}

// Your upload site / bot: POST /push-hook  {"title":"New movie","body":"Name (2026)","movie_id":"ABC123","audience":"all"}
async function handlePushHook(req, env) {
  if (!env.PUSH_SECRET || String(env.PUSH_SECRET).length < 16) return json({ error: "PUSH_SECRET is not set (16+ characters)" }, 503);
  if (!same(req.headers.get("X-Push-Secret") || "", String(env.PUSH_SECRET))) return json({ error: "forbidden" }, 403);
  let b = {};
  try { b = await req.json(); } catch (e) { return json({ error: "bad json" }, 400); }
  if (Array.isArray(b.movies) && b.movies.length) return json(...await pushMany(env, b));
  const r = await pushInsert(env, b, "hook");
  return json(r, r.error ? 400 : 200);
}
// Several movies in one request: {"movies":[{"name":"The Nun (2018)","movie_id":"ABC1"}, ...]} -> one message (and one
// notification) for each movie, so tapping it opens that movie. A phone reads at most the 20 newest at a time.
async function pushMany(env, b) {
  const results = [];
  for (const m of b.movies.slice(0, 20)) {
    const x = m || {};
    const name = String(x.name || x.body || "").trim();
    const movie = String(x.movie_id || x.id || "").trim();
    if (!name || !movie) { results.push({ error: "Every movie needs name and movie_id" }); continue; }
    results.push(await pushInsert(env, { title: b.title || "🎬 New Movie", body: name, movie_id: movie, audience: b.audience, aud_days: b.aud_days }, "hook", false));
  }
  const saved = results.filter(r => r.ok && !r.duplicate).length;
  const fcm = saved ? await fcmKick(env) : "off"; // one wake-up for the whole list
  const ok = results.some(r => r.ok);
  return [{ ok, saved, skipped: Math.max(0, b.movies.length - 20), fcm, results }, ok ? 200 : 400];
}

async function adminPushGet(env) {
  await ensurePushTable(env);
  const r = await env.DB.prepare(
    "SELECT id, title, body, link_url, movie_id, audience, aud_days, source, created_at, " +
    "(SELECT COUNT(*) FROM push_rcpt r WHERE r.push_id = push_msg.id) AS got, " +
    "(SELECT COUNT(*) FROM push_rcpt r WHERE r.push_id = push_msg.id AND r.opened_at > 0) AS opened " +
    "FROM push_msg ORDER BY id DESC LIMIT 30"
  ).all();
  return json({ rows: r.results || [], now: now(), hook: env.PUSH_SECRET && String(env.PUSH_SECRET).length >= 16 ? 1 : 0 });
}

// Admin: who got message ?id= (notification shown) and who opened it. Name = the name the person chose in the app (if any).
async function adminPushWho(req, env) {
  await ensurePushTable(env);
  const id = parseInt(new URL(req.url).searchParams.get("id") || "0", 10) || 0;
  const tot = await env.DB.prepare(
    "SELECT COUNT(*) AS got, COALESCE(SUM(CASE WHEN opened_at > 0 THEN 1 ELSE 0 END), 0) AS opened FROM push_rcpt WHERE push_id = ?"
  ).bind(id).first();
  let rows = [];
  try {
    const r = await env.DB.prepare(
      "SELECT r.device, r.shown_at, r.opened_at, d.model, d.app_ver, w.share_name AS name " +
      "FROM push_rcpt r LEFT JOIN devices d ON d.device = r.device LEFT JOIN reward_dev w ON w.device = r.device " +
      "WHERE r.push_id = ?1 ORDER BY r.shown_at DESC LIMIT 500"
    ).bind(id).all();
    rows = r.results || [];
  } catch (e) { // no reward_dev table / share_name column yet: list without the name
    const r = await env.DB.prepare(
      "SELECT r.device, r.shown_at, r.opened_at, d.model, d.app_ver FROM push_rcpt r LEFT JOIN devices d ON d.device = r.device " +
      "WHERE r.push_id = ?1 ORDER BY r.shown_at DESC LIMIT 500"
    ).bind(id).all();
    rows = r.results || [];
  }
  return json({ rows, got: tot ? tot.got : 0, opened: tot ? tot.opened : 0 });
}

async function adminPushPost(req, env) {
  const b = await req.json();
  await ensurePushTable(env);
  if (b.action === "delete") {
    await env.DB.prepare("DELETE FROM push_msg WHERE id = ?").bind(parseInt(b.id, 10) || 0).run();
    await env.DB.prepare("DELETE FROM push_rcpt WHERE push_id = ?").bind(parseInt(b.id, 10) || 0).run();
    return json({ ok: true });
  }
  if (b.action === "clear") {
    await env.DB.prepare("DELETE FROM push_msg").run();
    await env.DB.prepare("DELETE FROM push_rcpt").run();
    return json({ ok: true });
  }
  if (b.action !== "send") return json({ error: "bad action" }, 400);
  const r = await pushInsert(env, b, "admin");
  return json(r, r.error ? 400 : 200);
}

// ---------------- audience (who sees a popup / limited offer / push message) ----------------
// all = everybody, new = joined in the last N days, old = joined more than N days ago,
// adfree = ad-free time is running now, noadfree = no ad-free time running now.
const AUDIENCES = ["all", "new", "old", "adfree", "noadfree"];
function cleanAud(v) { return AUDIENCES.includes(v) ? v : "all"; }
function cleanAudDays(v) { const n = parseInt(v, 10); return Number.isInteger(n) && n >= 1 && n <= 3650 ? n : 7; }
// what we need to know about one phone (two small reads; only done when something is aimed at a group)
async function audCtx(env, dev) {
  let first = 0, free = 0;
  try {
    const r = await env.DB.prepare("SELECT first_seen FROM devices WHERE device = ?").bind(dev).first();
    if (r) first = r.first_seen || 0;
  } catch (e) {}
  try {
    await ensureRewardTables(env);
    const r = await env.DB.prepare("SELECT free_until FROM reward_dev WHERE device = ?").bind(dev).first();
    if (r) free = r.free_until || 0;
  } catch (e) {}
  return { first, free, t: now() };
}
function audMatch(aud, days, c) {
  const d = cleanAudDays(days) * 86400;
  const isNew = c.first > 0 && c.first >= c.t - d;
  switch (aud) {
    case "new": return isNew;
    case "old": return !isNew;
    case "adfree": return c.free > c.t;
    case "noadfree": return !(c.free > c.t);
    default: return true;
  }
}

// ---------------- info popup ----------------
// Created automatically on first use, so no manual SQL step is needed.
let noticeTable = false;
async function ensureNoticeTable(env) {
  if (noticeTable) return;
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS app_notice (" +
    "id INTEGER PRIMARY KEY CHECK (id = 1), " +
    "enabled INTEGER NOT NULL DEFAULT 0, " +
    "title TEXT NOT NULL DEFAULT '', " +
    "message TEXT NOT NULL DEFAULT '', " +
    "link_url TEXT NOT NULL DEFAULT '', " +
    "button_text TEXT NOT NULL DEFAULT '', " +
    "closable INTEGER NOT NULL DEFAULT 1, " +
    "interval_hours INTEGER NOT NULL DEFAULT 24, " +
    "show_after INTEGER NOT NULL DEFAULT 0, " +
    "updated_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
  // who sees the popup (added later)
  try { await env.DB.prepare("ALTER TABLE app_notice ADD COLUMN audience TEXT NOT NULL DEFAULT 'all'").run(); } catch (e) {}
  try { await env.DB.prepare("ALTER TABLE app_notice ADD COLUMN aud_days INTEGER NOT NULL DEFAULT 7").run(); } catch (e) {}
  noticeTable = true;
}

async function noticeRow(env) {
  await ensureNoticeTable(env);
  return await env.DB.prepare("SELECT * FROM app_notice WHERE id = 1").first();
}

// App asks: is there a popup to show, and how should it behave?
async function handleNotice(env, dev) {
  // The app asks /notice every ~30 s: a banned device finds out within that time.
  if (dev && (await deviceAllowed(env, dev)) === "banned") return json({ error: "banned" }, 403);
  const r = await noticeRow(env);
  if (!r || !r.enabled || (!r.title && !r.message) || now() < r.show_after) return json({ enabled: false });
  // aimed at a group: only phones inside the group get it (the check is skipped for "everybody")
  if (r.audience && r.audience !== "all" && dev) {
    const c = await audCtx(env, dev);
    if (!audMatch(r.audience, r.aud_days, c)) return json({ enabled: false });
  }
  return json({
    enabled: true,
    id: r.updated_at,
    title: r.title,
    message: r.message,
    url: r.link_url,
    button: r.button_text,
    closable: !!r.closable,
    interval_hours: r.interval_hours,
  });
}

const INTERVALS = [-1, 0, 6, 24, 168]; // -1 = once per popup, 0 = every app open

async function adminNoticeSave(req, env) {
  await ensureNoticeTable(env);
  const b = await req.json();
  const enabled = b.enabled ? 1 : 0;
  const title = String(b.title || "").trim().slice(0, 80);
  const message = String(b.message || "").slice(0, 2000);
  const url = String(b.link_url || "").trim();
  const button = String(b.button_text || "").trim().slice(0, 30);
  const interval = INTERVALS.includes(Number(b.interval_hours)) ? Number(b.interval_hours) : 24;
  const after = Math.max(0, parseInt(b.show_after, 10) || 0);
  const aud = cleanAud(b.audience), audDays = cleanAudDays(b.aud_days);
  if (url && (!/^https?:\/\/\S+$/.test(url) || url.length > 500)) return json({ error: "Link must start with https:// (or http://) and have no spaces" }, 400);
  if (enabled && !title && !message.trim()) return json({ error: "Write a title or a message for the popup" }, 400);
  await env.DB.prepare(
    "INSERT INTO app_notice (id, enabled, title, message, link_url, button_text, closable, interval_hours, show_after, updated_at, audience, aud_days) " +
    "VALUES (1, ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11) " +
    "ON CONFLICT(id) DO UPDATE SET enabled = ?1, title = ?2, message = ?3, link_url = ?4, button_text = ?5, " +
    "closable = ?6, interval_hours = ?7, show_after = ?8, updated_at = ?9, audience = ?10, aud_days = ?11"
  ).bind(enabled, title, message, url, button, b.closable === false ? 0 : 1, interval, after, now(), aud, audDays).run();
  return json({ ok: true });
}

// ---------------- ads (switches, links and ad-free time; edited in /admin -> Ads) ----------------
// The links below are the ones built into the app's pages today = the defaults. Until something is saved in the admin
// panel the app behaves exactly as before (everything ON). Switches: home page / download page x button ads / pop-under.
const DEFAULT_ADS = {
  direct_url: "https://www.profitableratecpmnetwork.com/y66v10fk?key=452bac688b016ffbca9267b166075e71", // home page: every ad button / unlock step
  popunder_src: "https://pl28841990.profitableratecpmnetwork.com/30/2f/45/302f45d6641a549cb412761cc9031b61.js", // home page: pop-under script
  unlock_url: "https://www.effectivecpmnetwork.com/y66v10fk?key=452bac688b016ffbca9267b166075e71", // download page: unlock step 1 and 2
  dld_popunder_src: "", // download page: pop-under script (none today)
};
const ADS_FLAGS = ["site_button_on", "site_pop_on", "dld_button_on", "dld_pop_on"];

let adsTable = false;
async function ensureAdsTable(env) {
  if (adsTable) return;
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS app_ads (" +
    "id INTEGER PRIMARY KEY CHECK (id = 1), " +
    "direct_url TEXT NOT NULL DEFAULT '', " +
    "popunder_src TEXT NOT NULL DEFAULT '', " +
    "unlock_url TEXT NOT NULL DEFAULT '', " +
    "updated_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
  // columns added later (only the missing ones are added)
  const more = [
    ["dld_popunder_src", "TEXT NOT NULL DEFAULT ''"],
    ["site_button_on", "INTEGER NOT NULL DEFAULT 1"],
    ["site_pop_on", "INTEGER NOT NULL DEFAULT 1"],
    ["dld_button_on", "INTEGER NOT NULL DEFAULT 1"],
    ["dld_pop_on", "INTEGER NOT NULL DEFAULT 1"],
    ["free_until", "INTEGER NOT NULL DEFAULT 0"], // unix time until which ALL ads are off (0 = not running)
    ["free_text", "TEXT NOT NULL DEFAULT ''"], // message shown with the countdown
    ["preview_secs", "INTEGER NOT NULL DEFAULT 120"], // free preview length in seconds (0 = no Preview button, -1 = unlimited)
    ["preview_ads", "INTEGER NOT NULL DEFAULT 4"], // how many ads the app shows in the Preview list (0 = none)
  ];
  let have = new Set();
  try {
    const r = await env.DB.prepare("SELECT name FROM pragma_table_info('app_ads')").all();
    have = new Set((r.results || []).map((x) => x.name));
  } catch (e) {}
  for (const [c, def] of more) {
    if (have.has(c)) continue;
    try { await env.DB.prepare("ALTER TABLE app_ads ADD COLUMN " + c + " " + def).run(); } catch (e) {}
  }
  adsTable = true;
}

async function adsRow(env) {
  await ensureAdsTable(env);
  const r = await env.DB.prepare(
    "SELECT direct_url, popunder_src, unlock_url, dld_popunder_src, site_button_on, site_pop_on, dld_button_on, dld_pop_on, " +
    "free_until, free_text, preview_secs, preview_ads, updated_at FROM app_ads WHERE id = 1"
  ).first();
  if (r) return { ...r, saved: true };
  return {
    ...DEFAULT_ADS, site_button_on: 1, site_pop_on: 1, dld_button_on: 1, dld_pop_on: 1,
    free_until: 0, free_text: "", preview_secs: 120, preview_ads: 4, updated_at: 0, saved: false,
  };
}

async function putAds(env, r) {
  await ensureAdsTable(env);
  await env.DB.prepare(
    "INSERT INTO app_ads (id, direct_url, popunder_src, unlock_url, dld_popunder_src, site_button_on, site_pop_on, dld_button_on, dld_pop_on, free_until, free_text, updated_at, preview_secs, preview_ads) " +
    "VALUES (1, ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13) " +
    "ON CONFLICT(id) DO UPDATE SET direct_url = ?1, popunder_src = ?2, unlock_url = ?3, dld_popunder_src = ?4, " +
    "site_button_on = ?5, site_pop_on = ?6, dld_button_on = ?7, dld_pop_on = ?8, free_until = ?9, free_text = ?10, updated_at = ?11, preview_secs = ?12, preview_ads = ?13"
  ).bind(
    r.direct_url, r.popunder_src, r.unlock_url, r.dld_popunder_src,
    r.site_button_on ? 1 : 0, r.site_pop_on ? 1 : 0, r.dld_button_on ? 1 : 0, r.dld_pop_on ? 1 : 0,
    r.free_until || 0, r.free_text || "", now(), r.preview_secs ?? 120, r.preview_ads ?? 4
  ).run();
}

// What the app gets. free_until is 0 once the ad-free time is over.
function adsOut(r) {
  const t = now();
  return {
    direct: r.direct_url, popunder: r.popunder_src, unlock: r.unlock_url, dld_popunder: r.dld_popunder_src,
    site_button_on: r.site_button_on ? 1 : 0, site_pop_on: r.site_pop_on ? 1 : 0,
    dld_button_on: r.dld_button_on ? 1 : 0, dld_pop_on: r.dld_pop_on ? 1 : 0,
    free_until: r.free_until > t ? r.free_until : 0, free_text: r.free_text || "",
    preview_secs: r.preview_secs ?? 120, preview_ads: r.preview_ads ?? 4,
    now: t, v: r.updated_at,
  };
}

// App asks for the ad settings (the app token is required, like for /notice).
async function handleAds(env) {
  return json(adsOut(await adsRow(env)));
}

// "" = empty, otherwise https:// with no spaces / quotes / angle brackets. null = not valid.
function cleanAdUrl(v) {
  const s = String(v == null ? "" : v).trim();
  if (!s) return "";
  if (s.length > 500 || !/^https:\/\/[^\s"'<>\\]+$/.test(s)) return null;
  return s;
}
const cleanAdText = (v) => String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, 60);

async function adminAdsGet(env) {
  const r = await adsRow(env);
  return json({
    direct_url: r.direct_url, popunder_src: r.popunder_src, unlock_url: r.unlock_url, dld_popunder_src: r.dld_popunder_src,
    site_button_on: r.site_button_on ? 1 : 0, site_pop_on: r.site_pop_on ? 1 : 0,
    dld_button_on: r.dld_button_on ? 1 : 0, dld_pop_on: r.dld_pop_on ? 1 : 0,
    free_until: r.free_until > now() ? r.free_until : 0, free_text: r.free_text || "",
    preview_secs: r.preview_secs ?? 120, preview_ads: r.preview_ads ?? 4,
    saved: r.saved, updated_at: r.updated_at, now: now(), defaults: DEFAULT_ADS,
  });
}

async function adminAdsSave(req, env) {
  const b = await req.json();
  if (b.reset) { // back to the built-in links, everything ON, ad-free time stopped
    await ensureAdsTable(env);
    await env.DB.prepare("DELETE FROM app_ads WHERE id = 1").run();
    return json({ ok: true });
  }
  const cur = await adsRow(env);
  const next = { ...cur };
  if (b.action === "free_stop") {
    next.free_until = 0;
  } else if (b.action === "free_start") {
    const m = Math.floor(Number(b.minutes));
    if (!(m >= 1 && m <= 1000000000)) return json({ error: "Minutes must be 1 or more" }, 400);
    next.free_until = now() + m * 60;
    if (b.free_text !== undefined) next.free_text = cleanAdText(b.free_text);
  } else {
    const d = cleanAdUrl(b.direct_url), p = cleanAdUrl(b.popunder_src), u = cleanAdUrl(b.unlock_url), q = cleanAdUrl(b.dld_popunder_src);
    if (d === null) return json({ error: "Home page ad link must start with https:// and have no spaces or quotes" }, 400);
    if (p === null) return json({ error: "Home page pop-under script must start with https:// and have no spaces or quotes" }, 400);
    if (u === null) return json({ error: "Download page unlock link must start with https:// and have no spaces or quotes" }, 400);
    if (q === null) return json({ error: "Download page pop-under script must start with https:// and have no spaces or quotes" }, 400);
    next.direct_url = d; next.popunder_src = p; next.unlock_url = u; next.dld_popunder_src = q;
    if (b.preview_secs !== undefined && b.preview_secs !== "") {
      const s = Math.floor(Number(b.preview_secs));
      if (!(s === -1 || (s >= 0 && s <= 3600))) return json({ error: "Preview seconds must be 0 to 3600, or -1 for unlimited" }, 400);
      next.preview_secs = s;
    }
    if (b.preview_ads !== undefined && b.preview_ads !== "") {
      const n = Math.floor(Number(b.preview_ads));
      if (!(n >= 0 && n <= 20)) return json({ error: "Preview ads must be 0 to 20" }, 400);
      next.preview_ads = n;
    }
    for (const k of ADS_FLAGS) if (b[k] !== undefined) next[k] = b[k] ? 1 : 0;
    if (b.free_text !== undefined) next.free_text = cleanAdText(b.free_text);
    // "Ads stay OFF for ..." filled in and the main Save pressed: start the ad-free time in the same save
    // (before, only the separate "Start ad-free time" button did it, so a plain Save lost the time).
    if (b.free_minutes !== undefined && b.free_minutes !== null && b.free_minutes !== "") {
      const m = Math.floor(Number(b.free_minutes));
      if (!(m >= 1 && m <= 1000000000)) return json({ error: "Minutes must be 1 or more" }, 400);
      next.free_until = now() + m * 60;
    }
  }
  await putAds(env, next);
  return json({ ok: true });
}


// ---------------- rewards: watch ads -> points -> coupon -> ad-free time ----------------
// Everything is counted here on the server (per phone), so the app cannot invent points.
// Tables are created automatically on first use.
let rewTables = false;
// Bump this number whenever a table / column is added inside ensureRewardTables, or the change will not run.
const REW_SCHEMA = 2; // bump this number whenever a new ALTER TABLE is added to the list below: a database already marked with the old number would skip it and fail with "no such column" (500)
async function ensureRewardTables(env) {
  if (rewTables) return;
  // A new server instance asks once whether the tables are up to date, instead of running every statement below again.
  try {
    const m = await env.DB.prepare("SELECT v FROM schema_mark WHERE k = 'reward'").first();
    if (m && m.v === REW_SCHEMA) { rewTables = true; return; }
  } catch (e) {} // no marker table yet
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS app_reward (" +
    "id INTEGER PRIMARY KEY CHECK (id = 1), " +
    "enabled INTEGER NOT NULL DEFAULT 0, " +
    "ad_points INTEGER NOT NULL DEFAULT 10, " +      // points for one watched ad
    "watch_sec INTEGER NOT NULL DEFAULT 15, " +      // seconds the person must wait before the points are given
    "cooldown_sec INTEGER NOT NULL DEFAULT 60, " +   // pause between two ads
    "daily_cap INTEGER NOT NULL DEFAULT 20, " +      // ads per phone per day (0 = no limit)
    "coupon_cost INTEGER NOT NULL DEFAULT 100, " +   // points needed for one coupon
    "coupon_minutes INTEGER NOT NULL DEFAULT 30, " + // ad-free minutes one coupon gives
    "coupon_days INTEGER NOT NULL DEFAULT 7, " +     // unused coupon is valid for this many days (0 = forever)
    "reward_url TEXT NOT NULL DEFAULT '', " +        // ad link for the reward ad ('' = the home page button ad link)
    "updated_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
  // packages (JSON list). Added later, so older databases get the column here; "duplicate column" is fine.
  try { await env.DB.prepare("ALTER TABLE app_reward ADD COLUMN packs TEXT NOT NULL DEFAULT ''").run(); } catch (e) {}
  // name of the running offer / discount (shown in the app Settings), added later
  try { await env.DB.prepare("ALTER TABLE app_reward ADD COLUMN offer_name TEXT NOT NULL DEFAULT ''").run(); } catch (e) {}
  // loans: switch, points lent, charge in percent (all added later, so older databases get them here)
  try { await env.DB.prepare("ALTER TABLE app_reward ADD COLUMN loan_on INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  try { await env.DB.prepare("ALTER TABLE app_reward ADD COLUMN loan_amount INTEGER NOT NULL DEFAULT 50").run(); } catch (e) {}
  try { await env.DB.prepare("ALTER TABLE app_reward ADD COLUMN loan_fee INTEGER NOT NULL DEFAULT 20").run(); } catch (e) {}
  // free points for the first movie downloaded each day (0 = off)
  try { await env.DB.prepare("ALTER TABLE app_reward ADD COLUMN daily_bonus INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reward_dev (" +
    "device TEXT PRIMARY KEY, " +
    "points INTEGER NOT NULL DEFAULT 0, " +
    "earned INTEGER NOT NULL DEFAULT 0, " +
    "day INTEGER NOT NULL DEFAULT 0, " +
    "day_count INTEGER NOT NULL DEFAULT 0, " +
    "last_claim INTEGER NOT NULL DEFAULT 0, " +
    "pending_at INTEGER NOT NULL DEFAULT 0, " +      // when the person pressed 'Watch ad' (0 = nothing waiting)
    "free_until INTEGER NOT NULL DEFAULT 0)"
  ).run();
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reward_coupon (" +
    "code TEXT PRIMARY KEY, " +
    "device TEXT NOT NULL, " +
    "minutes INTEGER NOT NULL, " +
    "created_at INTEGER NOT NULL, " +
    "expires_at INTEGER NOT NULL DEFAULT 0, " +
    "used_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_coupon_dev ON reward_coupon(device)").run();
  // points this coupon cost when it was bought (so removing an unused coupon can give exactly these points back)
  try { await env.DB.prepare("ALTER TABLE reward_coupon ADD COLUMN cost INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  // when the ad-free time of this coupon ends (0 = coupon made before this column existed: worked out from used_at), and when the admin cancelled it (0 = not cancelled)
  try { await env.DB.prepare("ALTER TABLE reward_coupon ADD COLUMN ends_at INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  try { await env.DB.prepare("ALTER TABLE reward_coupon ADD COLUMN cancelled_at INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  // points a phone still has to pay back (loan + charge); taken from the points it earns next
  try { await env.DB.prepare("ALTER TABLE reward_dev ADD COLUMN debt INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  // the day (see bonusDay) the free points of the daily movie were last given to this phone
  try { await env.DB.prepare("ALTER TABLE reward_dev ADD COLUMN bonus_day INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  // the day the offer popup was last shown to this phone (so it shows once a day)
  try { await env.DB.prepare("ALTER TABLE reward_dev ADD COLUMN offer_day INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  // "Daily point Claim": movies fully downloaded today (dl_day = the bonusDay they belong to) and the steps already claimed (",1,,5,")
  try { await env.DB.prepare("ALTER TABLE reward_dev ADD COLUMN dl_day INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  try { await env.DB.prepare("ALTER TABLE reward_dev ADD COLUMN dl_count INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  try { await env.DB.prepare("ALTER TABLE reward_dev ADD COLUMN dl_claimed TEXT NOT NULL DEFAULT ''").run(); } catch (e) {}
  // the steps the admin made: JSON [{movies, points}] ('' = nothing saved yet: the old single "daily_bonus" works as one step)
  try { await env.DB.prepare("ALTER TABLE app_reward ADD COLUMN daily_tiers TEXT NOT NULL DEFAULT ''").run(); } catch (e) {}
  // the movies already counted today (one movie counts once a day, even if it is downloaded again)
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reward_dl_seen (device TEXT NOT NULL, day INTEGER NOT NULL, uid TEXT NOT NULL, PRIMARY KEY (device, day, uid))"
  ).run();
  // points history: one line for every change of a phone's points (earned from an ad, bought a package, loan)
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reward_log (" +
    "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
    "device TEXT NOT NULL, " +
    "kind TEXT NOT NULL, " +                          // earn | redeem | loan | repay | bonus | buy | promo
    "points INTEGER NOT NULL, " +                     // change: + earned / - spent
    "balance INTEGER NOT NULL DEFAULT 0, " +          // points the phone had after this change
    "note TEXT NOT NULL DEFAULT '', " +
    "at INTEGER NOT NULL)"
  ).run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_rlog_dev ON reward_log(device, id)").run();
  // selling points for money: the packages + how to pay (one row), and the orders people send
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reward_sell (" +
    "id INTEGER PRIMARY KEY CHECK (id = 1), " +
    "enabled INTEGER NOT NULL DEFAULT 0, " +
    "packs TEXT NOT NULL DEFAULT '', " +             // JSON [{id, name, points, price}]
    "info TEXT NOT NULL DEFAULT '', " +              // how to pay (shown to the person)
    "link TEXT NOT NULL DEFAULT '', " +              // contact link (optional)
    "updated_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
  try { await env.DB.prepare("ALTER TABLE reward_sell ADD COLUMN offer_name TEXT NOT NULL DEFAULT ''").run(); } catch (e) {}
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reward_order (" +
    "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
    "device TEXT NOT NULL, " +
    "pack_name TEXT NOT NULL DEFAULT '', " +
    "points INTEGER NOT NULL, " +
    "price INTEGER NOT NULL, " +
    "method TEXT NOT NULL DEFAULT '', " +
    "trx TEXT NOT NULL, " +                          // transaction ID the person typed
    "sender TEXT NOT NULL DEFAULT '', " +            // number the money was sent from
    "status TEXT NOT NULL DEFAULT 'pending', " +     // pending | done | rejected
    "note TEXT NOT NULL DEFAULT '', " +
    "created_at INTEGER NOT NULL, " +
    "done_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_order_dev ON reward_order(device, id)").run();
  // no payment details are collected in the app any more (the person talks to the admin), so a transaction ID is not unique
  try { await env.DB.prepare("DROP INDEX IF EXISTS idx_order_trx").run(); } catch (e) {}
  // promo codes: the admin makes a code with a number of points; typing it in the app adds the points
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reward_promo (" +
    "code TEXT PRIMARY KEY, " +
    "points INTEGER NOT NULL, " +
    "max_uses INTEGER NOT NULL DEFAULT 0, " +        // how many phones can use it (0 = no limit)
    "used INTEGER NOT NULL DEFAULT 0, " +
    "expires_at INTEGER NOT NULL DEFAULT 0, " +      // 0 = never
    "active INTEGER NOT NULL DEFAULT 1, " +
    "created_at INTEGER NOT NULL)"
  ).run();
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reward_promo_use (" +
    "code TEXT NOT NULL, device TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (code, device))"   // one phone, one time
  ).run();
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reward_promo_try (device TEXT PRIMARY KEY, day INTEGER NOT NULL DEFAULT 0, n INTEGER NOT NULL DEFAULT 0)"
  ).run();
  // sharing points between users: every phone gets its own 4-digit code (5 digits only when all 4-digit codes are taken),
  // the name + small picture it chose in the app (shown to the other side), and each transfer waits for the admin
  try { await env.DB.prepare("ALTER TABLE reward_dev ADD COLUMN share_code TEXT NOT NULL DEFAULT ''").run(); } catch (e) {}
  try { await env.DB.prepare("ALTER TABLE reward_dev ADD COLUMN share_name TEXT NOT NULL DEFAULT ''").run(); } catch (e) {}
  try { await env.DB.prepare("ALTER TABLE reward_dev ADD COLUMN share_avatar TEXT NOT NULL DEFAULT ''").run(); } catch (e) {}
  try { await env.DB.prepare("CREATE UNIQUE INDEX IF NOT EXISTS idx_rdev_share ON reward_dev(share_code) WHERE share_code != ''").run(); } catch (e) {}
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reward_transfer (" +
    "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
    "from_dev TEXT NOT NULL, " +
    "to_dev TEXT NOT NULL, " +
    "points INTEGER NOT NULL, " +
    "from_name TEXT NOT NULL DEFAULT '', " +         // the sender's name when he sent (what the receiver and the admin see)
    "to_name TEXT NOT NULL DEFAULT '', " +
    "from_code TEXT NOT NULL DEFAULT '', " +
    "to_code TEXT NOT NULL DEFAULT '', " +
    "status TEXT NOT NULL DEFAULT 'pending', " +     // pending | done | rejected | cancelled (undone by the sender)
    "note TEXT NOT NULL DEFAULT '', " +
    "created_at INTEGER NOT NULL, " +
    "done_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_xfer_from ON reward_transfer(from_dev, id)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_xfer_to ON reward_transfer(to_dev, id)").run();
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reward_share_try (device TEXT PRIMARY KEY, day INTEGER NOT NULL DEFAULT 0, n INTEGER NOT NULL DEFAULT 0)"
  ).run();
  // service charge on point sharing, friend invites (referral) and the daily check-in streak: all set in the admin "Rewards" tab
  for (const sql of [
    // stopping a running ad-free time (set in the admin "Coupons" tab)
    "ALTER TABLE app_reward ADD COLUMN stop_on INTEGER NOT NULL DEFAULT 1",         // 1 = the person can stop a running ad-free time
    "ALTER TABLE app_reward ADD COLUMN stop_fee INTEGER NOT NULL DEFAULT 0",        // points charged for stopping (0 = free)
    "ALTER TABLE app_reward ADD COLUMN stop_refund INTEGER NOT NULL DEFAULT 0",     // 1 = the part of the time not used goes back as points
    "ALTER TABLE app_reward ADD COLUMN share_fee_pct INTEGER NOT NULL DEFAULT 0",   // service charge in percent of the points sent
    "ALTER TABLE app_reward ADD COLUMN share_fee_min INTEGER NOT NULL DEFAULT 0",   // smallest service charge (points)
    "ALTER TABLE app_reward ADD COLUMN share_fee_free INTEGER NOT NULL DEFAULT 0",  // sending up to this many points has no service charge (0 = every amount is charged)
    "ALTER TABLE app_reward ADD COLUMN ref_on INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE app_reward ADD COLUMN ref_inviter INTEGER NOT NULL DEFAULT 0",     // points for the one who invited
    "ALTER TABLE app_reward ADD COLUMN ref_friend INTEGER NOT NULL DEFAULT 0",      // points for the friend who typed the code
    "ALTER TABLE app_reward ADD COLUMN ref_max INTEGER NOT NULL DEFAULT 0",         // friends one user can invite (0 = no limit)
    "ALTER TABLE app_reward ADD COLUMN ref_link TEXT NOT NULL DEFAULT ''",           // app download link added to the invite (Telegram / share) message
    "ALTER TABLE app_reward ADD COLUMN ci_on INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE app_reward ADD COLUMN ci_base INTEGER NOT NULL DEFAULT 5",         // points on day 1 of a streak
    "ALTER TABLE app_reward ADD COLUMN ci_step INTEGER NOT NULL DEFAULT 2",         // more points for every next day in a row
    "ALTER TABLE app_reward ADD COLUMN ci_max INTEGER NOT NULL DEFAULT 0",          // most points for one day (0 = no limit)
    "ALTER TABLE reward_transfer ADD COLUMN fee INTEGER NOT NULL DEFAULT 0",        // service charge the sender paid on top of the points
    "ALTER TABLE reward_dev ADD COLUMN ref_by TEXT NOT NULL DEFAULT ''",            // device of the friend whose code this phone typed
    "ALTER TABLE reward_dev ADD COLUMN ci_day INTEGER NOT NULL DEFAULT 0",          // last day (see bonusDay) of a check-in
    "ALTER TABLE reward_dev ADD COLUMN ci_streak INTEGER NOT NULL DEFAULT 0",       // days in a row at that check-in
    "CREATE INDEX IF NOT EXISTS idx_rdev_refby ON reward_dev(ref_by)",
    // loan repayment help (set in the admin "Loan" tab)
    "ALTER TABLE app_reward ADD COLUMN loan_cut INTEGER NOT NULL DEFAULT 100",      // percent of EVERY point earned that goes to the loan first
    "ALTER TABLE app_reward ADD COLUMN loan_days INTEGER NOT NULL DEFAULT 0",       // days to pay back (0 = no due date)
    "ALTER TABLE app_reward ADD COLUMN loan_late INTEGER NOT NULL DEFAULT 0",       // extra charge in percent, added once when the due date passes (0 = none)
    "ALTER TABLE app_reward ADD COLUMN loan_auto INTEGER NOT NULL DEFAULT 0",       // 1 = after the due date the saved points are taken for the loan
    "ALTER TABLE reward_dev ADD COLUMN loan_due INTEGER NOT NULL DEFAULT 0",        // unix time the loan must be paid back (0 = no due date)
    "ALTER TABLE reward_dev ADD COLUMN loan_late_done INTEGER NOT NULL DEFAULT 0",  // 1 = the late charge was already added to this loan
    // loan in installments (EMI): the person picks a plan when he borrows
    "ALTER TABLE app_reward ADD COLUMN loan_emi TEXT NOT NULL DEFAULT ''",          // JSON list of plans {n, days, fee}: n installments, one every `days` days, `fee` percent extra charge
    "ALTER TABLE reward_dev ADD COLUMN loan_total INTEGER NOT NULL DEFAULT 0",      // everything this loan must pay back (loan + charges + late charges)
    "ALTER TABLE reward_dev ADD COLUMN loan_emi_n INTEGER NOT NULL DEFAULT 0",      // installments of the running loan (0 = a normal loan)
    "ALTER TABLE reward_dev ADD COLUMN loan_emi_each INTEGER NOT NULL DEFAULT 0",   // points of one installment
    "ALTER TABLE reward_dev ADD COLUMN loan_emi_days INTEGER NOT NULL DEFAULT 0",   // days between installments
    "ALTER TABLE reward_dev ADD COLUMN loan_start INTEGER NOT NULL DEFAULT 0",      // when the installment loan was taken
    "ALTER TABLE reward_dev ADD COLUMN loan_late_k INTEGER NOT NULL DEFAULT 0",     // installments already checked for a late charge
  ]) { try { await env.DB.prepare(sql).run(); } catch (e) {} }
  // popups waiting for a phone: "X sent you N points" (the admin approved) or "a friend joined with your code"
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS reward_notice (" +
    "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
    "device TEXT NOT NULL, " +
    "kind TEXT NOT NULL, " +                          // receive | referral
    "points INTEGER NOT NULL DEFAULT 0, " +
    "from_dev TEXT NOT NULL DEFAULT '', " +
    "from_name TEXT NOT NULL DEFAULT '', " +
    "from_code TEXT NOT NULL DEFAULT '', " +
    "at INTEGER NOT NULL, " +
    "seen INTEGER NOT NULL DEFAULT 0)"
  ).run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_notice_dev ON reward_notice(device, seen)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS schema_mark (k TEXT PRIMARY KEY, v INTEGER NOT NULL)").run();
  await env.DB.prepare("INSERT OR REPLACE INTO schema_mark (k, v) VALUES ('reward', ?1)").bind(REW_SCHEMA).run();
  rewTables = true;
}

// Writes one history line. The history is only a record: if this fails, the reward itself still worked.
async function rewLog(env, dev, kind, delta, note) {
  try {
    const r = await env.DB.prepare("SELECT points FROM reward_dev WHERE device = ?").bind(dev).first();
    await env.DB.prepare(
      "INSERT INTO reward_log (device, kind, points, balance, note, at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)"
    ).bind(dev, kind, delta, r ? r.points : 0, String(note || "").slice(0, 80), now()).run();
  } catch (e) {}
}

const REW_DEF = {
  enabled: 0, ad_points: 10, watch_sec: 15, cooldown_sec: 60, daily_cap: 20,
  coupon_cost: 100, coupon_minutes: 30, coupon_days: 7, reward_url: "", updated_at: 0, packs: "",
  loan_on: 0, loan_amount: 50, loan_fee: 20, loan_cut: 100, loan_days: 0, loan_late: 0, loan_auto: 0, loan_emi: "", daily_bonus: 0, daily_tiers: "",
  stop_on: 1, stop_fee: 0, stop_refund: 0,
  share_fee_pct: 0, share_fee_min: 0, share_fee_free: 0, ref_on: 0, ref_inviter: 0, ref_friend: 0, ref_max: 0, ref_link: "",
  ci_on: 0, ci_base: 5, ci_step: 2, ci_max: 0,
};

// How many of the points just earned may go to a running loan (loan_cut percent; the SQL never takes more than the loan itself).
function loanCut(cfg, pts) {
  const c = cfg.loan_cut === undefined || cfg.loan_cut === null ? 100 : Math.min(100, Math.max(0, cfg.loan_cut));
  return Math.floor((pts || 0) * c / 100);
}

// Installment plans the admin made: up to 4 of {n installments, days between them, extra charge in percent}.
function emiPlans(cfg) {
  let list = [];
  try { const v = JSON.parse(cfg.loan_emi || "[]"); if (Array.isArray(v)) list = v; } catch (e) {}
  return list.filter(x => x && Number.isInteger(x.n) && x.n >= 2 && x.n <= 36 && Number.isInteger(x.days) && x.days >= 1 && x.days <= 365 && Number.isInteger(x.fee) && x.fee >= 0)
    .slice(0, 4).map((x, i) => ({ id: i + 1, n: x.n, days: x.days, fee: x.fee }));
}
// what a loan costs with this plan: the normal charge + the plan's extra charge, split into equal installments (rounded up)
function emiQuote(cfg, p, amount) {
  const amt = amount === undefined ? (cfg.loan_amount || 0) : amount;
  const owe = Math.min(NUM_MAX, amt + Math.ceil(amt * ((cfg.loan_fee || 0) + p.fee) / 100));
  return { owe, each: Math.ceil(owe / p.n) };
}
// installment k of a running installment loan must be paid up to this much in total (the last one = everything, also late charges)
function emiSched(d, k) { return k >= d.loan_emi_n ? d.loan_total : Math.min(d.loan_total, d.loan_emi_each * k); }
// how a running installment loan stands now (null = no installment loan)
function emiView(d, t) {
  if (!(d.debt > 0) || !(d.loan_emi_n > 0)) return null;
  const n = d.loan_emi_n, step = Math.max(1, d.loan_emi_days) * 86400;
  const paid = Math.max(0, d.loan_total - d.debt);
  const c = Math.min(n, Math.max(0, Math.floor((t - d.loan_start) / step))); // installments whose day has come
  let k = 1;
  while (k < n && emiSched(d, k) <= paid) k++; // the oldest installment that is not fully paid
  const overdue = Math.max(0, emiSched(d, c) - paid);
  return { n, each: d.loan_emi_each, days: d.loan_emi_days, paid_n: k - 1, next_k: k, next_due: d.loan_start + k * step, overdue, pay: overdue > 0 ? overdue : emiSched(d, k) - paid, total: d.loan_total };
}

// Loan due date. After it passes and the loan is still not paid back: (1) the saved points are taken for it (if the admin set that),
// (2) a late charge is added (if the admin set that). A normal loan has one due date; an installment loan has one for every installment
// (the late charge is then added for every installment that was not paid in time). Runs on every call of the app, so no timer is needed.
async function enforceLoanDue(env, dev, cfg, t) {
  try {
    let d = await env.DB.prepare("SELECT * FROM reward_dev WHERE device = ?").bind(dev).first();
    if (!d || !(d.debt > 0)) return;
    if (d.loan_emi_n > 0) {
      const v = emiView(d, t);
      if (v && cfg.loan_auto && v.overdue > 0 && d.points > 0) {
        const pay = Math.min(d.points, v.overdue);
        const u = await env.DB.prepare(
          "UPDATE reward_dev SET points = points - ?1, debt = debt - ?1 WHERE device = ?2 AND points >= ?1 AND debt >= ?1"
        ).bind(pay, dev).run();
        if (u.meta && u.meta.changes === 1) await rewLog(env, dev, "repay", -pay, "Installment paid from saved points (due date passed)");
        d = await env.DB.prepare("SELECT * FROM reward_dev WHERE device = ?").bind(dev).first();
        if (!d || !(d.debt > 0)) return;
      }
      const step = Math.max(1, d.loan_emi_days) * 86400;
      const c = Math.min(d.loan_emi_n, Math.max(0, Math.floor((t - d.loan_start) / step)));
      if (c > d.loan_late_k) {
        let extra = 0;
        const paid = Math.max(0, d.loan_total - d.debt);
        if ((cfg.loan_late || 0) > 0) for (let k = d.loan_late_k + 1; k <= c; k++) if (paid < emiSched(d, k)) extra += Math.ceil(d.loan_emi_each * cfg.loan_late / 100);
        const u = await env.DB.prepare(
          "UPDATE reward_dev SET debt = debt + ?1, loan_total = loan_total + ?1, loan_late_k = ?2 WHERE device = ?3 AND debt > 0 AND loan_late_k = ?4"
        ).bind(extra, c, dev, d.loan_late_k).run();
        if (extra > 0 && u.meta && u.meta.changes === 1) await rewLog(env, dev, "loan", 0, "Late charge +" + extra + " points added to loan");
      }
      return;
    }
    if (!(d.loan_due > 0) || t <= d.loan_due) return;
    if (cfg.loan_auto && d.points > 0) {
      const pay = Math.min(d.points, d.debt);
      const u = await env.DB.prepare(
        "UPDATE reward_dev SET points = points - ?1, debt = debt - ?1 WHERE device = ?2 AND points >= ?1 AND debt >= ?1"
      ).bind(pay, dev).run();
      if (u.meta && u.meta.changes === 1) await rewLog(env, dev, "repay", -pay, "Loan paid from saved points (due date passed)");
    }
    if ((cfg.loan_late || 0) > 0 && !d.loan_late_done) {
      const cur = await env.DB.prepare("SELECT debt FROM reward_dev WHERE device = ?").bind(dev).first();
      if (cur && cur.debt > 0) {
        const extra = Math.ceil(cur.debt * cfg.loan_late / 100);
        const u = await env.DB.prepare(
          "UPDATE reward_dev SET debt = debt + ?1, loan_late_done = 1 WHERE device = ?2 AND debt > 0 AND loan_late_done = 0"
        ).bind(extra, dev).run();
        if (u.meta && u.meta.changes === 1) await rewLog(env, dev, "loan", 0, "Late charge +" + extra + " points added to loan");
      }
    }
  } catch (e) {}
}

// The "day" of the daily bonus changes at midnight in Bangladesh time (UTC+6), not at 6 am.
const bonusDay = () => Math.floor((now() + 6 * 3600) / 86400);

// Daily point Claim steps, for example 1 movie = 5 points, 5 movies = 10 points (each step can be claimed once a day).
// Nothing saved yet: the old single "daily_bonus" setting works as one step (1 movie).
function dlTiers(cfg) {
  let list = [];
  try { const v = JSON.parse(cfg.daily_tiers || "[]"); if (Array.isArray(v)) list = v; } catch (e) {}
  list = list.filter(x => x && Number.isInteger(x.movies) && x.movies > 0 && Number.isInteger(x.points) && x.points > 0);
  if (!list.length && !cfg.daily_tiers && (cfg.daily_bonus || 0) > 0) list = [{ movies: 1, points: cfg.daily_bonus }];
  list.sort((a, b) => a.movies - b.movies);
  return list.map(x => ({ movies: x.movies, points: x.points }));
}

// what this phone has done today: movies downloaded and which steps are claimed
function dlView(d, cfg) {
  const same = d.dl_day === bonusDay();
  const count = same ? (d.dl_count || 0) : 0, claimed = same ? (d.dl_claimed || "") : "";
  return { count, tiers: dlTiers(cfg).map(x => ({ movies: x.movies, points: x.points, claimed: claimed.includes("," + x.movies + ",") ? 1 : 0 })) };
}

// gives the points of one step, once. Only one request can win it (the UPDATE changes a row only if the step is not claimed yet).
async function dlGrant(env, dev, day, tier, cfg) {
  const tok = "," + tier.movies + ",";
  const r = await env.DB.prepare(
    "UPDATE reward_dev SET points = points + ?1 - MIN(debt, CASE WHEN loan_emi_n > 0 THEN 0 ELSE ?6 END), debt = debt - MIN(debt, CASE WHEN loan_emi_n > 0 THEN 0 ELSE ?6 END), earned = earned + ?1, dl_claimed = dl_claimed || ?2 " +
    "WHERE device = ?3 AND dl_day = ?4 AND dl_count >= ?5 AND instr(dl_claimed, ?2) = 0"
  ).bind(tier.points, tok, dev, day, tier.movies, loanCut(cfg, tier.points)).run();
  if (!r.meta || r.meta.changes !== 1) return false;
  await rewLog(env, dev, "bonus", tier.points, "Daily claim: " + tier.movies + " movies");
  return true;
}

// Service charge of a point transfer: percent of the points (rounded up), but at least the minimum. The sender pays it ON TOP of the
// points, so the receiver always gets exactly the number the sender typed. 0 when the admin set neither.
function shareFee(cfg, pts) {
  const pct = cfg.share_fee_pct || 0, mn = cfg.share_fee_min || 0, free = cfg.share_fee_free || 0;
  if (!(pct > 0) && !(mn > 0)) return 0;
  if (free > 0 && pts <= free) return 0; // small amounts are free; above this the charge applies to the whole amount
  return Math.max(mn, Math.ceil(pts * pct / 100));
}

// Daily check-in streak: opening the app on days in a row. Day 1 = ci_base points, every next day +ci_step, never more than ci_max (0 = no limit).
function ciPoints(cfg, streak) {
  let p = (cfg.ci_base || 0) + (cfg.ci_step || 0) * Math.max(0, streak - 1);
  if ((cfg.ci_max || 0) > 0 && p > cfg.ci_max) p = cfg.ci_max;
  return Math.min(p, NUM_MAX);
}
function ciView(d, cfg) {
  const day = bonusDay();
  const claimed = (d.ci_day || 0) === day;
  const alive = claimed || (d.ci_day || 0) === day - 1; // missing a day starts the streak again
  const streak = alive ? (d.ci_streak || 0) : 0;
  const plan = [];
  for (let i = 1; i <= 7; i++) plan.push(ciPoints(cfg, streak + i));
  // seconds until the next check-in opens (the day changes at midnight Bangladesh time); 0 while today is not checked in
  const next_in = claimed ? Math.max(1, (day + 1) * 86400 - 6 * 3600 - now()) : 0;
  return { on: cfg.ci_on ? 1 : 0, streak, claimed: claimed ? 1 : 0, next_streak: streak + 1, next_points: plan[0], plan, next_in };
}

// a popup that waits for a phone (shown by the app the next time it asks: /reward/inbox). Never breaks the thing that made it.
async function addNotice(env, dev, kind, points, fromDev, fromName, fromCode) {
  try {
    await env.DB.prepare(
      "INSERT INTO reward_notice (device, kind, points, from_dev, from_name, from_code, at, seen) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, 0)"
    ).bind(dev, kind, points, fromDev || "", String(fromName || "").slice(0, 40), String(fromCode || "").slice(0, 6), now()).run();
  } catch (e) {}
}

// what a loan costs: the person gets loan_amount now and pays back loan_amount + charge (rounded up)
function loanOwe(cfg, amount) {
  const amt = amount === undefined ? (cfg.loan_amount || 0) : amount;
  return Math.min(NUM_MAX, amt + Math.ceil(amt * (cfg.loan_fee || 0) / 100));
}

// Packages: the person picks one (points -> ad-free minutes). The admin makes them in the admin page.
// Nothing saved yet = one package that follows the old "coupon price / minutes" setting, so nothing changes for anyone.
// no business limits on the admin's numbers. This ceiling only keeps them inside what the Android app can read (32-bit int).
const NUM_MAX = 1000000000;
// Two kinds of package:
//  1) normal packages: may have a DISCOUNT (disc percent off the points, until disc_until, 0 = no timer)
//  2) LIMITED OFFER packages (ltd = 1): their own points / time, shown only until disc_until (0 = no timer), then they disappear
// raw = true: exactly what the admin saved. raw = false (app, redeem): cost / minutes = what the person pays / gets now,
// orig_cost = the normal points, offer = 1 while a discount or a limited offer is ON, ltd = 1 for a limited offer, left = seconds to the end (0 = no timer).
// 90 -> "1 h 30 min", 1440 -> "1 day": same wording as the app and the admin page
function durTxt(m) {
  m = Math.floor(Number(m) || 0);
  if (m < 60) return m + " min";
  const d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), r = m % 60, t = [];
  if (d) t.push(d + (d > 1 ? " days" : " day")); if (h) t.push(h + " h"); if (r) t.push(r + " min");
  return t.join(" ");
}
function rewPacks(cfg, raw, ctx) {
  let list = [];
  try { const v = JSON.parse(cfg.packs || "[]"); if (Array.isArray(v)) list = v; } catch (e) {}
  list = list.filter(p => p && Number.isInteger(p.id) && p.id > 0 && Number.isInteger(p.cost) && p.cost > 0 &&
    Number.isInteger(p.minutes) && p.minutes > 0);
  // nothing saved yet: only the old single coupon (the admin adds more packages himself)
  if (!list.length) list = [{ id: 1, name: "", cost: cfg.coupon_cost || 100, minutes: cfg.coupon_minutes || 30 }];
  const pos = v => (Number.isInteger(v) && v > 0 ? v : 0);
  const t = now();
  const out = [];
  for (const p of list) {
    const base = { id: p.id, name: String(p.name || "").slice(0, 20), cost: p.cost, minutes: p.minutes };
    const ltd = p.ltd ? 1 : 0, dc = Number.isInteger(p.disc) && p.disc > 0 && p.disc < 100 ? p.disc : 0, du = pos(p.disc_until);
    const aud = ltd ? cleanAud(p.aud) : "all", audDays = cleanAudDays(p.aud_days);
    if (raw) { out.push({ ...base, ltd, disc: ltd ? 0 : dc, disc_until: ltd || dc ? du : 0, aud, aud_days: audDays }); continue; }
    if (ltd) { // limited offer: only while it runs, and only for the group it is aimed at
      if (du && du <= t) continue;
      if (ctx && aud !== "all" && !audMatch(aud, audDays, ctx)) continue;
      out.push({ ...base, orig_cost: p.cost, orig_minutes: p.minutes, offer: 1, ltd: 1, left: du ? du - t : 0 });
      continue;
    }
    if (dc && (!du || du > t)) {
      out.push({ ...base, cost: Math.max(1, Math.round(p.cost * (100 - dc) / 100)), orig_cost: p.cost, orig_minutes: p.minutes, disc: dc, offer: 1, ltd: 0, left: du ? du - t : 0 });
    } else out.push(base);
  }
  if (!raw) out.sort((x, y) => x.cost - y.cost); // cheapest (points to pay now) on top; the admin page keeps its own order
  return out;
}

async function rewCfg(env) {
  await ensureRewardTables(env);
  const r = await env.DB.prepare("SELECT * FROM app_reward WHERE id = 1").first();
  return r ? r : { ...REW_DEF };
}

// cheap check: is any package aimed at a group? (then the phone's group data is read, otherwise nothing extra happens)
function packsNeedAud(raw) { return /"aud":"(new|old|adfree|noadfree)"/.test(String(raw || "")); }

async function rewDev(env, dev) {
  const day = Math.floor(now() / 86400);
  let r = await env.DB.prepare("SELECT * FROM reward_dev WHERE device = ?").bind(dev).first();
  if (!r) r = { device: dev, points: 0, earned: 0, day, day_count: 0, last_claim: 0, pending_at: 0, free_until: 0, debt: 0, bonus_day: 0, dl_day: 0, dl_count: 0, dl_claimed: "" };
  if (r.day !== day) { r.day = day; r.day_count = 0; } // new day: the daily limit starts again
  return r;
}

// ---------------- selling points (the admin sells packages, the person pays and sends the transaction ID) ----------------
// raw = true: the packages exactly as the admin saved them (base price + discount settings), used by the admin page.
// raw = false (the app and orders): discount applied. price = what the person pays now, orig_price = the normal price,
// disc = discount percent that is ON right now (0 = none), left = seconds until the discount ends (0 = no timer).
// group data of this phone, only read when a saved selling package is aimed at a group
async function sellCtx(env, dev) {
  try {
    const r = await env.DB.prepare("SELECT packs FROM reward_sell WHERE id = 1").first();
    return r && packsNeedAud(r.packs) ? await audCtx(env, dev) : null;
  } catch (e) { return null; }
}

async function sellCfg(env, raw, ctx) {
  await ensureRewardTables(env);
  const r = await env.DB.prepare("SELECT * FROM reward_sell WHERE id = 1").first();
  let list = [];
  try { const v = JSON.parse((r && r.packs) || "[]"); if (Array.isArray(v)) list = v; } catch (e) {}
  list = list.filter(p => p && Number.isInteger(p.id) && p.id > 0 && Number.isInteger(p.points) && p.points > 0 &&
    Number.isInteger(p.price) && p.price > 0)
    .map(p => ({
      id: p.id, name: String(p.name || "").slice(0, 20), points: p.points, price: p.price,
      ltd: p.ltd ? 1 : 0,                                                           // 1 = limited offer package
      disc: Number.isInteger(p.disc) && p.disc > 0 && p.disc < 100 ? p.disc : 0,   // discount percent (normal package)
      disc_until: Number.isInteger(p.disc_until) && p.disc_until > 0 ? p.disc_until : 0, // end time: of the discount / of the limited offer
      aud: p.ltd ? cleanAud(p.aud) : "all", aud_days: cleanAudDays(p.aud_days),          // who sees a limited offer
    }));
  if (!raw) {
    const t = now();
    const out = [];
    for (const p of list) {
      if (p.ltd) { // limited offer: only while it runs, and only for the group it is aimed at
        if (p.disc_until && p.disc_until <= t) continue;
        if (ctx && p.aud !== "all" && !audMatch(p.aud, p.aud_days, ctx)) continue;
        out.push({ id: p.id, name: p.name, points: p.points, price: p.price, orig_price: p.price, orig_points: p.points, disc: 0, offer: 1, ltd: 1, left: p.disc_until ? p.disc_until - t : 0 });
      } else if (p.disc > 0 && (!p.disc_until || p.disc_until > t)) {
        out.push({ id: p.id, name: p.name, points: p.points, price: Math.max(1, Math.round(p.price * (100 - p.disc) / 100)), orig_price: p.price, orig_points: p.points, disc: p.disc, offer: 1, ltd: 0, left: p.disc_until ? p.disc_until - t : 0 });
      } else out.push({ id: p.id, name: p.name, points: p.points, price: p.price, orig_price: p.price, orig_points: p.points, disc: 0, offer: 0, ltd: 0, left: 0 });
    }
    list = out.sort((x, y) => x.price - y.price); // cheapest (price to pay now) on top
  }
  return { enabled: r && r.enabled ? 1 : 0, packs: list, info: r ? r.info : "", link: r ? r.link : "", offer_name: r ? String(r.offer_name || "") : "" };
}

async function rewState(env, dev, cfg) {
  const t = now();
  // these reads do not depend on each other: run them together, not one after another
  const list = (q) => q.all().then((r) => r.results || []).catch(() => []);
  const [d, cps, usd, hist, sell, orders] = await Promise.all([
    rewDev(env, dev),
    env.DB.prepare(
      "SELECT code, minutes, expires_at, cost FROM reward_coupon " +
      "WHERE device = ?1 AND used_at = 0 AND (expires_at = 0 OR expires_at > ?2) ORDER BY created_at DESC LIMIT 20"
    ).bind(dev, t).all(),
    // coupons this phone already used (newest first) = the "Used coupons" list in the app
    env.DB.prepare(
      "SELECT code, minutes, used_at FROM reward_coupon WHERE device = ?1 AND used_at > 0 ORDER BY used_at DESC LIMIT 20"
    ).bind(dev).all(),
    // this phone's own points history (newest first) = the "Points history" list in the app
    list(env.DB.prepare("SELECT kind, points, balance, note, at FROM reward_log WHERE device = ?1 ORDER BY id DESC LIMIT 30").bind(dev)),
    sellCfg(env, false, await sellCtx(env, dev)),
    list(env.DB.prepare("SELECT id, pack_name, points, price, trx, status, note, created_at FROM reward_order WHERE device = ?1 ORDER BY id DESC LIMIT 5").bind(dev)),
  ]);
  const packs = rewPacks(cfg, false, packsNeedAud(cfg.packs) ? await audCtx(env, dev) : null);
  // coupons bought before the "cost" column existed: guess the price from the package with the same minutes
  const cpList = (cps.results || []).map(c => ({
    ...c, cost: c.cost > 0 ? c.cost : ((packs.find(p => p.minutes === c.minutes) || {}).cost || 0),
  }));
  const pend = d.pending_at > 0 && t - d.pending_at < cfg.watch_sec + 1800;
  const dl = dlView(d, cfg);
  return {
    enabled: cfg.enabled ? 1 : 0,
    points: d.points, ad_points: cfg.ad_points, watch_sec: cfg.watch_sec,
    cooldown_left: Math.max(0, d.last_claim + cfg.cooldown_sec - t),
    daily_cap: cfg.daily_cap, daily_left: cfg.daily_cap > 0 ? Math.max(0, cfg.daily_cap - d.day_count) : -1,
    pending: pend ? 1 : 0, wait_left: pend ? Math.max(0, cfg.watch_sec - (t - d.pending_at)) : 0,
    // coupon_cost / coupon_minutes = the first package (older app versions only know these two)
    coupon_cost: packs[0].cost, coupon_minutes: packs[0].minutes, coupon_days: cfg.coupon_days, packs,
    free_until: d.free_until > t ? d.free_until : 0,
    debt: d.debt || 0, loan_due: d.debt > 0 && d.loan_due > 0 ? d.loan_due : 0, loan_days: cfg.loan_days || 0, loan_late: cfg.loan_late || 0,
    loan_max: cfg.loan_amount || 0, loan_cut: cfg.loan_cut == null ? 100 : cfg.loan_cut, loan_auto: cfg.loan_auto ? 1 : 0,
    loan_plans: emiPlans(cfg).map(x => ({ ...x, ...emiQuote(cfg, x) })), emi: emiView(d, t),
    dl, daily_bonus: dl.tiers.length ? dl.tiers[0].points : 0, bonus_today: dl.tiers.length && dl.tiers[0].claimed ? 1 : 0, loan_on: cfg.loan_on ? 1 : 0, loan_amount: cfg.loan_amount || 0, loan_fee: cfg.loan_fee || 0, loan_owe: loanOwe(cfg),
    coupons: cpList, uses: usd.results || [], history: hist, now: t,
    sell: { on: sell.enabled && sell.packs.length ? 1 : 0, packs: sell.packs, info: sell.info, link: sell.link, offer_name: sell.offer_name }, orders,
    earn_offer_name: String(cfg.offer_name || ""),
    share_fee_pct: cfg.share_fee_pct || 0, share_fee_min: cfg.share_fee_min || 0, share_fee_free: cfg.share_fee_free || 0,
    stop_on: cfg.stop_on == null || cfg.stop_on ? 1 : 0, stop_fee: cfg.stop_fee || 0, stop_refund: cfg.stop_refund ? 1 : 0,
    ci: ciView(d, cfg),
    ref: { on: cfg.ref_on ? 1 : 0, inviter: cfg.ref_inviter || 0, friend: cfg.ref_friend || 0, used: d.ref_by ? 1 : 0, link: String(cfg.ref_link || "") },
  };
}

function couponCode() {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0 O 1 I so a code is easy to read
  const u = new Uint8Array(8);
  crypto.getRandomValues(u);
  let s = "";
  for (const x of u) s += a[x % a.length];
  return s;
}

// ---------------- sharing points between users ----------------
const SHARE_MAX_PENDING = 3;   // requests one phone can have waiting for the admin at the same time
const SHARE_FIND_PER_DAY = 30; // code look-ups per phone per day (a 4-digit code is easy to guess, so guessing is limited)
const cleanShareName = (v) => String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, 40);
const cleanShareAvatar = (v) => { const s = String(v == null ? "" : v); return /^[A-Za-z0-9+\/=]{20,16000}$/.test(s) ? s : ""; };

// The phone's own code. Made once, then kept: 4 digits (1000-9999); only when those are used up a 5-digit one is made.
async function shareCodeOf(env, dev) {
  await env.DB.prepare("INSERT INTO reward_dev (device) VALUES (?1) ON CONFLICT(device) DO NOTHING").bind(dev).run();
  const have = async () => {
    const r = await env.DB.prepare("SELECT share_code FROM reward_dev WHERE device = ?").bind(dev).first();
    return r && r.share_code ? r.share_code : "";
  };
  const h = await have();
  if (h) return h;
  for (let i = 0; i < 40; i++) {
    const u = new Uint32Array(1);
    crypto.getRandomValues(u);
    const c = i < 30 ? String(1000 + (u[0] % 9000)) : String(10000 + (u[0] % 90000));
    try {
      const w = await env.DB.prepare("UPDATE reward_dev SET share_code = ?1 WHERE device = ?2 AND share_code = ''").bind(c, dev).run();
      if (w.meta && w.meta.changes === 1) return c;
      const again = await have(); // another request of this phone was faster
      if (again) return again;
    } catch (e) {} // this code belongs to someone else: try another one
  }
  return "";
}

async function shareBanned(env, dev) {
  try {
    const b = await env.DB.prepare("SELECT banned FROM devices WHERE device = ?").bind(dev).first();
    return !!(b && b.banned);
  } catch (e) { return false; }
}

// Gives points to a phone (also creates its row). Throws when the database fails.
async function addPoints(env, dev, pts) {
  await env.DB.prepare(
    "INSERT INTO reward_dev (device, points) VALUES (?1, ?2) ON CONFLICT(device) DO UPDATE SET points = points + ?2"
  ).bind(dev, pts).run();
}

// the name + small picture the person chose in the app (shown to the friend); only saved when the app sends them
async function saveShareProfile(env, dev, body) {
  if (body.name === undefined && body.avatar === undefined) return;
  await env.DB.prepare("UPDATE reward_dev SET share_name = ?1, share_avatar = ?2 WHERE device = ?3")
    .bind(cleanShareName(body.name), cleanShareAvatar(body.avatar), dev).run();
}

async function handleReward(req, env, dev, action) {
  const cfg = await rewCfg(env);
  try {
    const b = await env.DB.prepare("SELECT banned FROM devices WHERE device = ?").bind(dev).first();
    if (b && b.banned) return json({ error: "banned" }, 403);
  } catch (e) {}
  await enforceLoanDue(env, dev, cfg, now()); // due date passed: saved points / late charge (only when the admin set them)
  if (action === "state") return json(await rewState(env, dev, cfg));
  // Daily movie offer: "download one movie today, get N free points" (N = daily_bonus, set in the admin page; 0 = off)
  if (action === "offer") {
    // tells the app to show the "Daily point Claim" popup. The app remembers by itself that it showed it today, so a popup that
    // could not be shown (screen closing, no network) is simply tried again; once every step is claimed today: no popup.
    const tiers = dlTiers(cfg);
    if (!cfg.enabled) return json({ ok: true, show: 0, why: "rewards_off" });
    if (!tiers.length) return json({ ok: true, show: 0, why: "no_steps" });
    const v = dlView(await rewDev(env, dev), cfg);
    if (v.tiers.every(x => x.claimed)) return json({ ok: true, show: 0, why: "all_claimed" });
    return json({ ok: true, show: 1, points: tiers[0].points, tiers });
  }
  if (action === "dlbonus") {
    // the app calls this when a movie has FULLY finished downloading (saved to the phone). It counts the movie for today.
    // New app: it sends the movie's id (one movie counts once a day) and the person claims the points himself ("dlclaim").
    // Older app (no id): the points of a reached step are given at once.
    const tiers = dlTiers(cfg);
    if (!cfg.enabled || !tiers.length) return json({ ok: true, granted: 0, new_ready: 0 });
    let b = {};
    try { b = await req.json(); } catch (e) {}
    const uid = String(b.uid || "").slice(0, 80);
    const day = bonusDay();
    let counted = true;
    if (uid) {
      try { await env.DB.prepare("DELETE FROM reward_dl_seen WHERE day < ?1").bind(day - 1).run(); } catch (e) {}
      const sn = await env.DB.prepare("INSERT OR IGNORE INTO reward_dl_seen (device, day, uid) VALUES (?1, ?2, ?3)").bind(dev, day, uid).run();
      counted = !!(sn.meta && sn.meta.changes === 1);
    }
    if (counted) {
      await env.DB.prepare(
        "INSERT INTO reward_dev (device, dl_day, dl_count, dl_claimed) VALUES (?1, ?2, 1, '') " +
        "ON CONFLICT(device) DO UPDATE SET dl_count = CASE WHEN dl_day = ?2 THEN dl_count + 1 ELSE 1 END, " +
        "dl_claimed = CASE WHEN dl_day = ?2 THEN dl_claimed ELSE '' END, dl_day = ?2"
      ).bind(dev, day).run();
    }
    let v = dlView(await rewDev(env, dev), cfg);
    let granted = 0;
    if (!uid) { // older app: give every reached step now
      for (const x of v.tiers) if (!x.claimed && v.count >= x.movies && await dlGrant(env, dev, day, x, cfg)) granted += x.points;
      v = dlView(await rewDev(env, dev), cfg);
    }
    // a step reached by THIS movie (the popup is shown only then)
    const fresh = counted && uid ? v.tiers.filter(x => !x.claimed && x.movies <= v.count && x.movies > v.count - 1).length : 0;
    return json({ ok: true, granted, new_ready: fresh > 0 ? 1 : 0, ...(await rewState(env, dev, cfg)) });
  }
  // popups waiting for this phone ("Rahim sent you 50 points"). The app asks while it is open and tells the server which ones it showed.
  if (action === "inbox") {
    if (!cfg.enabled) return json({ ok: true, items: [] });
    const rs = await env.DB.prepare(
      "SELECT n.id AS id, n.kind AS kind, n.points AS points, n.from_name AS name, n.from_code AS code, n.at AS at, f.share_avatar AS avatar " +
      "FROM reward_notice n LEFT JOIN reward_dev f ON f.device = n.from_dev WHERE n.device = ?1 AND n.seen = 0 ORDER BY n.id LIMIT 5"
    ).bind(dev).all();
    return json({ ok: true, items: (rs.results || []).map(x => ({ ...x, avatar: x.avatar || "" })) });
  }
  if (action === "inbox_ack") {
    let b = {};
    try { b = await req.json(); } catch (e) {}
    const ids = (Array.isArray(b.ids) ? b.ids : []).map(Number).filter(n => Number.isInteger(n) && n > 0).slice(0, 10);
    if (ids.length) {
      await env.DB.prepare("UPDATE reward_notice SET seen = 1 WHERE device = ?1 AND id IN (" + ids.map((_, i) => "?" + (i + 2)).join(",") + ")").bind(dev, ...ids).run();
    }
    try { await env.DB.prepare("DELETE FROM reward_notice WHERE seen = 1 AND at < ?1").bind(now() - 30 * 86400).run(); } catch (e) {}
    return json({ ok: true });
  }
  if (!cfg.enabled) return json({ error: "Rewards are switched off right now." }, 403);

  let body = {};
  try { body = await req.json(); } catch (e) {}
  const t = now();
  const d = await rewDev(env, dev);

  if (action === "start") {
    const ad = await adsRow(env);
    const url = cfg.reward_url || ad.direct_url || "";
    if (d.pending_at > 0 && t - d.pending_at < cfg.watch_sec + 1800) { // already waiting: keep the first start time
      return json({ ok: true, url, ...(await rewState(env, dev, cfg)) });
    }
    if (cfg.daily_cap > 0 && d.day_count >= cfg.daily_cap) return json({ error: "Daily limit reached. Come back tomorrow." }, 429);
    const cool = d.last_claim + cfg.cooldown_sec - t;
    if (cool > 0) return json({ error: "Please wait " + cool + " seconds for the next ad." }, 429);
    await env.DB.prepare(
      "INSERT INTO reward_dev (device, day, day_count, pending_at) VALUES (?1, ?2, ?3, ?4) " +
      "ON CONFLICT(device) DO UPDATE SET day = ?2, day_count = ?3, pending_at = ?4"
    ).bind(dev, d.day, d.day_count, t).run();
    return json({ ok: true, url, ...(await rewState(env, dev, cfg)) });
  }

  if (action === "claim") {
    if (cfg.daily_cap > 0 && d.day_count >= cfg.daily_cap) return json({ error: "Daily limit reached. Come back tomorrow." }, 429);
    // one atomic step: only works when an ad was started, long enough ago, and not too long ago
    const r = await env.DB.prepare(
      // a loan is paid back first: up to the earned points go to the debt (all right-hand sides use the old values)
      "UPDATE reward_dev SET points = points + ?1 - MIN(debt, CASE WHEN loan_emi_n > 0 THEN 0 ELSE ?7 END), debt = debt - MIN(debt, CASE WHEN loan_emi_n > 0 THEN 0 ELSE ?7 END), earned = earned + ?1, " +
      "day = ?2, day_count = ?3 + 1, last_claim = ?4, pending_at = 0 " +
      "WHERE device = ?5 AND pending_at > 0 AND pending_at <= ?4 - ?6 AND pending_at > ?4 - ?6 - 1800"
    ).bind(cfg.ad_points, d.day, d.day_count, t, dev, cfg.watch_sec, loanCut(cfg, cfg.ad_points)).run();
    if (!r.meta || r.meta.changes !== 1) {
      const wait = d.pending_at > 0 && t - d.pending_at < cfg.watch_sec + 1800 ? Math.max(1, cfg.watch_sec - (t - d.pending_at)) : 0;
      return json({ error: wait ? "The ad is not finished yet. Wait " + wait + " more seconds." : "Press Watch ad first." }, 400);
    }
    const repaid = d.loan_emi_n > 0 ? 0 : Math.min(d.debt || 0, loanCut(cfg, cfg.ad_points));
    await rewLog(env, dev, "earn", cfg.ad_points - repaid, repaid > 0 ? "Watched ad (" + repaid + " paid to loan)" : "Watched ad");
    return json({ ok: true, gained: cfg.ad_points, repaid, ...(await rewState(env, dev, cfg)) });
  }

  if (action === "loan") {
    if (!cfg.loan_on) return json({ error: "Loans are switched off right now." }, 400);
    if (d.debt > 0) return json({ error: "Please pay back your current loan first." }, 400);
    // loan_amount is the most one person can borrow. The button gives all of it; a pack that costs more than the points the person has
    // asks for exactly the missing points ({amount: N}), never more than that limit.
    let amt = cfg.loan_amount;
    if (body.amount !== undefined && body.amount !== null) {
      const want = Number(body.amount);
      if (!Number.isInteger(want) || want < 1) return json({ error: "Please choose how many points to borrow." }, 400);
      if (want > cfg.loan_amount) return json({ error: "You can borrow at most " + cfg.loan_amount + " points." }, 400);
      amt = want;
    }
    // the person picks "all at once" (no plan) or one installment plan; an installment plan has its own extra charge
    const planId = Number(body.emi) || 0;
    const plan = planId > 0 ? emiPlans(cfg).find(x => x.id === planId) : null;
    if (planId > 0 && !plan) return json({ error: "This installment plan is not available any more. Please reopen this page." }, 400);
    const q = plan ? emiQuote(cfg, plan, amt) : { owe: loanOwe(cfg, amt), each: 0 };
    const owe = q.owe;
    // one loan at a time: the update only works while the phone owes nothing
    const r = await env.DB.prepare(
      "INSERT INTO reward_dev (device, points, debt, loan_due, loan_late_done, loan_total, loan_emi_n, loan_emi_each, loan_emi_days, loan_start, loan_late_k) VALUES (?1, ?2, ?3, ?4, 0, ?3, ?5, ?6, ?7, ?8, 0) " +
      "ON CONFLICT(device) DO UPDATE SET points = points + ?2, debt = ?3, loan_due = ?4, loan_late_done = 0, loan_total = ?3, loan_emi_n = ?5, loan_emi_each = ?6, loan_emi_days = ?7, loan_start = ?8, loan_late_k = 0 WHERE debt = 0"
    ).bind(dev, amt, owe, plan ? 0 : ((cfg.loan_days || 0) > 0 ? t + cfg.loan_days * 86400 : 0), plan ? plan.n : 0, q.each, plan ? plan.days : 0, t).run();
    if (!r.meta || r.meta.changes !== 1) return json({ error: "Please pay back your current loan first." }, 400);
    await rewLog(env, dev, "loan", amt, plan ? "Loan (pay back " + owe + " in " + plan.n + " installments)" : "Loan (pay back " + owe + ")");
    return json({ ok: true, borrowed: amt, owe, ...(plan ? { emi_n: plan.n, emi_each: q.each, emi_days: plan.days } : {}), ...(await rewState(env, dev, cfg)) });
  }

  // the person pays the loan back from the points saved in the phone: as much as both allow (full or part)
  if (action === "repay") {
    if (!(d.debt > 0)) return json({ error: "You have no loan to pay back." }, 400);
    // {amount: N} pays only N points (one installment); without it the person pays as much as points and loan allow (everything at once)
    const want = Number.isInteger(body.amount) && body.amount > 0 ? body.amount : Infinity;
    const pay = Math.min(d.points, d.debt, want);
    if (!(pay > 0)) return json({ error: "You have no points to pay with yet." }, 400);
    // one atomic step: a double tap or two requests at once can never pay more than the points or the loan
    const r = await env.DB.prepare(
      "UPDATE reward_dev SET points = points - ?1, debt = debt - ?1 WHERE device = ?2 AND points >= ?1 AND debt >= ?1"
    ).bind(pay, dev).run();
    if (!r.meta || r.meta.changes !== 1) return json({ error: "Your points changed. Please try again." }, 409);
    await rewLog(env, dev, "repay", -pay, "Loan paid back from saved points");
    return json({ ok: true, paid: pay, ...(await rewState(env, dev, cfg)) });
  }

  if (action === "redeem") {
    const packs = rewPacks(cfg, false, packsNeedAud(cfg.packs) ? await audCtx(env, dev) : null);
    const pid = Number(body.pack);
    // an older app sends no package: it gets the first one
    const pack = Number.isInteger(pid) && pid > 0 ? packs.find(p => p.id === pid) : packs[0];
    if (!pack) return json({ error: "This package is not available any more. Please reopen this page." }, 400);
    const r = await env.DB.prepare(
      "UPDATE reward_dev SET points = points - ?1 WHERE device = ?2 AND points >= ?1"
    ).bind(pack.cost, dev).run();
    if (!r.meta || r.meta.changes !== 1) return json({ error: "Not enough points yet." }, 400);
    const code = couponCode();
    try {
      await env.DB.prepare(
        "INSERT INTO reward_coupon (code, device, minutes, created_at, expires_at, cost) VALUES (?1, ?2, ?3, ?4, ?5, ?6)"
      ).bind(code, dev, pack.minutes, t, cfg.coupon_days > 0 ? t + cfg.coupon_days * 86400 : 0, pack.cost).run();
    } catch (e) { // could not save the coupon: give the points back
      await env.DB.prepare("UPDATE reward_dev SET points = points + ?1 WHERE device = ?2").bind(pack.cost, dev).run();
      return json({ error: "Could not make the coupon. Try again." }, 500);
    }
    await rewLog(env, dev, "redeem", -pack.cost, (pack.name || durTxt(pack.minutes)) + " coupon " + code.slice(0, 4) + "-" + code.slice(4));
    return json({ ok: true, code, minutes: pack.minutes, ...(await rewState(env, dev, cfg)) });
  }

  // the person bought a points package and paid outside the app: save the order, the admin checks it and adds the points
  if (action === "order") {
    const sell = await sellCfg(env, false, await sellCtx(env, dev));
    if (!sell.enabled || !sell.packs.length) return json({ error: "Buying points is not available right now." }, 400);
    const pack = sell.packs.find(p => p.id === Number(body.pack));
    if (!pack) return json({ error: "This package is not available any more. Please reopen this page." }, 400);
    // the person only asks for the package: no payment details. He contacts the admin, the admin approves or rejects.
    const pc = await env.DB.prepare("SELECT COUNT(*) AS n FROM reward_order WHERE device = ?1 AND status = 'pending'").bind(dev).first();
    if (pc && pc.n >= 3) return json({ error: "You already have 3 requests waiting. Please wait until the admin checks them." }, 400);
    let orderId = 0;
    try {
      const ins = await env.DB.prepare(
        "INSERT INTO reward_order (device, pack_name, points, price, method, trx, sender, status, created_at) " +
        "VALUES (?1, ?2, ?3, ?4, '', '', '', 'pending', ?5)"
      ).bind(dev, pack.name, pack.points, pack.price, t).run();
      orderId = (ins.meta && ins.meta.last_row_id) || 0;
    } catch (e) { return json({ error: "Could not send the request. Try again." }, 500); }
    return json({ ok: true, order_id: orderId, price: pack.price, points: pack.points, ...(await rewState(env, dev, cfg)) });
  }

  // ---------- sharing points with another user: the points are held at once, the admin approves, then the other user gets them ----------
  // The phone sends its name + small picture (only the ones the person chose in the app) so the other side can see who it is.
  if (action === "share_me") {
    const code = await shareCodeOf(env, dev);
    if (!code) return json({ error: "Could not make your code. Try again." }, 500);
    if (body.name !== undefined || body.avatar !== undefined) {
      await env.DB.prepare("UPDATE reward_dev SET share_name = ?1, share_avatar = ?2 WHERE device = ?3")
        .bind(cleanShareName(body.name), cleanShareAvatar(body.avatar), dev).run();
    }
    return json({ ok: true, code, fee_pct: cfg.share_fee_pct || 0, fee_min: cfg.share_fee_min || 0, fee_free: cfg.share_fee_free || 0 });
  }

  // look a code up: who owns it (name + picture if he set them), so the sender can check before sending
  if (action === "share_find") {
    const code = String(body.code || "").replace(/\D/g, "").slice(0, 6);
    if (code.length < 4) return json({ error: "Type the 4-digit code." }, 400);
    const today = bonusDay();
    const tr = await env.DB.prepare("SELECT day, n FROM reward_share_try WHERE device = ?").bind(dev).first();
    if (tr && tr.day === today && tr.n >= SHARE_FIND_PER_DAY) return json({ error: "Too many code checks today. Please try again tomorrow." }, 429);
    await env.DB.prepare(
      "INSERT INTO reward_share_try (device, day, n) VALUES (?1, ?2, 1) " +
      "ON CONFLICT(device) DO UPDATE SET n = CASE WHEN day = ?2 THEN n + 1 ELSE 1 END, day = ?2"
    ).bind(dev, today).run();
    const r = await env.DB.prepare("SELECT device, share_name, share_avatar FROM reward_dev WHERE share_code = ?").bind(code).first();
    if (!r || await shareBanned(env, r.device)) return json({ error: "No user found with this code." }, 404);
    if (r.device === dev) return json({ error: "This is your own code. Type your friend's code." }, 400);
    return json({ ok: true, code, name: r.share_name || "", avatar: r.share_avatar || "", fee_pct: cfg.share_fee_pct || 0, fee_min: cfg.share_fee_min || 0, fee_free: cfg.share_fee_free || 0 });
  }

  // send points: they leave the sender's balance now and wait for the admin
  if (action === "share_send") {
    const code = String(body.code || "").replace(/\D/g, "").slice(0, 6);
    const pts = Math.floor(Number(body.points));
    if (!(pts >= 1) || pts > NUM_MAX) return json({ error: "Type how many points to send." }, 400);
    if (d.debt > 0) return json({ error: "Pay back your loan first, then you can send points." }, 400);
    const to = code.length >= 4 ? await env.DB.prepare("SELECT device, share_name FROM reward_dev WHERE share_code = ?").bind(code).first() : null;
    if (!to || await shareBanned(env, to.device)) return json({ error: "No user found with this code." }, 404);
    if (to.device === dev) return json({ error: "You cannot send points to yourself." }, 400);
    const pc = await env.DB.prepare("SELECT COUNT(*) AS n FROM reward_transfer WHERE from_dev = ?1 AND status = 'pending'").bind(dev).first();
    if (pc && pc.n >= SHARE_MAX_PENDING) return json({ error: "You already have " + SHARE_MAX_PENDING + " requests waiting for the admin. Please wait or undo one." }, 400);
    const myCode = await shareCodeOf(env, dev);
    const me = await env.DB.prepare("SELECT share_name FROM reward_dev WHERE device = ?").bind(dev).first();
    // service charge (set by the admin): paid by the sender on top, the receiver still gets exactly "pts"
    const fee = shareFee(cfg, pts);
    const total = pts + fee;
    if (total > d.points) return json({ error: "You do not have enough points. You need " + total + " (" + pts + " + " + fee + " service charge)." }, 400);
    // the points leave the balance first: only one request can take them, so they can never be spent twice
    const hold = await env.DB.prepare(
      "UPDATE reward_dev SET points = points - ?1 WHERE device = ?2 AND points >= ?1 AND debt = 0"
    ).bind(total, dev).run();
    if (!hold.meta || hold.meta.changes !== 1) return json({ error: "You do not have enough points." }, 400);
    let id = 0;
    try {
      const ins = await env.DB.prepare(
        "INSERT INTO reward_transfer (from_dev, to_dev, points, fee, from_name, to_name, from_code, to_code, status, created_at) " +
        "VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, 'pending', ?9)"
      ).bind(dev, to.device, pts, fee, (me && me.share_name) || "", to.share_name || "", myCode, code, t).run();
      id = (ins.meta && ins.meta.last_row_id) || 0;
    } catch (e) { // the request was not saved: give the points back
      try { await addPoints(env, dev, total); } catch (e2) {}
      return json({ error: "Could not send the request. Try again." }, 500);
    }
    await rewLog(env, dev, "send", -total, "Sent to " + (to.share_name || ("code " + code)) + (fee > 0 ? " (charge " + fee + ")" : ""));
    return json({ ok: true, transfer_id: id, ...(await rewState(env, dev, cfg)) });
  }

  // the sender takes his request back before the admin approved it: the points come back
  if (action === "share_undo") {
    const id = Math.floor(Number(body.id));
    const x = id > 0 ? await env.DB.prepare("SELECT points, fee FROM reward_transfer WHERE id = ?1 AND from_dev = ?2").bind(id, dev).first() : null;
    if (!x) return json({ error: "Request not found." }, 404);
    // only a waiting request can be undone, and only once: it cannot be undone after the admin approved or rejected it
    const u = await env.DB.prepare(
      "UPDATE reward_transfer SET status = 'cancelled', done_at = ?1 WHERE id = ?2 AND from_dev = ?3 AND status = 'pending'"
    ).bind(t, id, dev).run();
    if (!u.meta || u.meta.changes !== 1) return json({ error: "The admin already handled this request, so it cannot be undone." }, 400);
    const back = x.points + (x.fee || 0); // the service charge comes back too
    try { await addPoints(env, dev, back); } catch (e) { // could not give the points back: the request waits again
      await env.DB.prepare("UPDATE reward_transfer SET status = 'pending', done_at = 0 WHERE id = ?").bind(id).run();
      return json({ error: "Could not undo the request. Try again." }, 500);
    }
    await rewLog(env, dev, "send_back", back, "Send undone");
    return json({ ok: true, refunded: back, ...(await rewState(env, dev, cfg)) });
  }

  // this phone's own code + the last requests (sent and received) with who the other side is
  if (action === "share_list") {
    const code = await shareCodeOf(env, dev);
    const rs = await env.DB.prepare(
      "SELECT x.id AS id, x.from_dev AS from_dev, x.points AS points, x.fee AS fee, x.status AS status, x.note AS note, x.created_at AS created_at, x.done_at AS done_at, " +
      "x.from_name AS from_name, x.to_name AS to_name, x.from_code AS from_code, x.to_code AS to_code, " +
      "f.share_avatar AS from_avatar, o.share_avatar AS to_avatar " +
      "FROM reward_transfer x LEFT JOIN reward_dev f ON f.device = x.from_dev LEFT JOIN reward_dev o ON o.device = x.to_dev " +
      "WHERE x.from_dev = ?1 OR (x.to_dev = ?1 AND x.status IN ('pending', 'done')) ORDER BY x.id DESC LIMIT 15"
    ).bind(dev).all();
    const items = (rs.results || []).map(x => {
      const out = x.from_dev === dev;
      return {
        id: x.id, dir: out ? "out" : "in", points: x.points, fee: out ? (x.fee || 0) : 0, status: x.status, note: x.note, at: x.created_at,
        name: out ? x.to_name : x.from_name, code: out ? x.to_code : x.from_code, avatar: (out ? x.to_avatar : x.from_avatar) || "",
      };
    });
    return json({ ok: true, code, points: d.points, debt: d.debt || 0, items, now: t, fee_pct: cfg.share_fee_pct || 0, fee_min: cfg.share_fee_min || 0, fee_free: cfg.share_fee_free || 0 });
  }

  // ---------- update reward: the phone now runs the newest version -> the points the admin set (once per version) ----------
  if (action === "update_claim") {
    const code = Math.floor(Number(body.code)) || 0;
    const cur = await updRow(env);
    // rewarded versions: the history + the current setting. The phone gets the points of the NEWEST rewarded version that is not newer than
    // the version it runs now (so jumping from 90 to 110 works, and a newer version published meanwhile does not take the points away).
    // The popup switch does not matter here: a test phone, or a popup that is OFF, still earns the points.
    const hist = await env.DB.prepare("SELECT version_code, points, version_name, published_at FROM update_reward_v WHERE points > 0 AND version_code <= ?1 ORDER BY version_code DESC LIMIT 1").bind(code).first();
    let rv = hist || null;
    if (cur && cur.reward_points > 0 && cur.version_code <= code && (!rv || cur.version_code >= rv.version_code)) {
      rv = { version_code: cur.version_code, points: cur.reward_points, version_name: cur.version_name, published_at: cur.published_at || cur.updated_at || 0 };
    }
    if (!rv) return json({ error: cur && cur.reward_points > 0 ? "old" : "off" }, 400);
    const dv = await env.DB.prepare("SELECT first_seen FROM devices WHERE device = ?").bind(dev).first();
    // a phone that first showed up after that version was published did a fresh install: no update points
    if (!dv || (dv.first_seen || 0) > rv.published_at) return json({ error: "not_eligible" }, 400);
    const pts = rv.points;
    await env.DB.prepare("INSERT INTO reward_dev (device) VALUES (?1) ON CONFLICT(device) DO NOTHING").bind(dev).run();
    // only one request can win: the primary key lets the first insert in and refuses every other
    const w = await env.DB.prepare(
      "INSERT INTO update_claim (device, version_code, points, at) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(device, version_code) DO NOTHING"
    ).bind(dev, rv.version_code, pts, now()).run();
    if (!w || !w.meta || w.meta.changes !== 1) return json({ ok: true, already: 1, granted: 0, ...(await rewState(env, dev, cfg)) });
    try {
      await env.DB.prepare("UPDATE reward_dev SET points = points + ?1 - MIN(debt, CASE WHEN loan_emi_n > 0 THEN 0 ELSE ?3 END), debt = debt - MIN(debt, CASE WHEN loan_emi_n > 0 THEN 0 ELSE ?3 END), earned = earned + ?1 WHERE device = ?2").bind(pts, dev, loanCut(cfg, pts)).run();
    } catch (e) {
      try { await env.DB.prepare("DELETE FROM update_claim WHERE device = ?1 AND version_code = ?2").bind(dev, rv.version_code).run(); } catch (e2) {}
      return json({ error: "try again" }, 500);
    }
    await rewLog(env, dev, "update", pts, "Updated to v" + (rv.version_name || rv.version_code));
    return json({ ok: true, already: 0, granted: pts, version: rv.version_name || String(rv.version_code), ...(await rewState(env, dev, cfg)) });
  }

  // ---------- daily check-in streak: the first call of a day gives the points (opening the app on days in a row = more points) ----------
  if (action === "checkin") {
    if (!cfg.ci_on) return json({ error: "Daily check-in is off right now." }, 400);
    const day = bonusDay();
    await env.DB.prepare("INSERT INTO reward_dev (device) VALUES (?1) ON CONFLICT(device) DO NOTHING").bind(dev).run();
    const cur = await rewDev(env, dev);
    const streak = (cur.ci_day || 0) === day - 1 ? (cur.ci_streak || 0) + 1 : 1; // yesterday was a check-in: the streak goes on
    const pts = ciPoints(cfg, streak);
    // only one request can win the day: the UPDATE changes the row only while today is not checked in yet
    const w = (cur.ci_day || 0) === day || !(pts > 0) ? null : await env.DB.prepare(
      "UPDATE reward_dev SET points = points + ?1 - MIN(debt, CASE WHEN loan_emi_n > 0 THEN 0 ELSE ?5 END), debt = debt - MIN(debt, CASE WHEN loan_emi_n > 0 THEN 0 ELSE ?5 END), earned = earned + ?1, ci_day = ?2, ci_streak = ?3 WHERE device = ?4 AND ci_day != ?2"
    ).bind(pts, day, streak, dev, loanCut(cfg, pts)).run();
    if (!w || !w.meta || w.meta.changes !== 1) return json({ ok: true, already: 1, granted: 0, ...(await rewState(env, dev, cfg)) });
    await rewLog(env, dev, "checkin", pts, "Check-in: day " + streak);
    return json({ ok: true, already: 0, granted: pts, streak, ...(await rewState(env, dev, cfg)) });
  }

  // ---------- invite a friend: the friend types this phone's code once, both get the points the admin set ----------
  if (action === "ref_info") {
    const code = await shareCodeOf(env, dev);
    await saveShareProfile(env, dev, body);
    const c = await env.DB.prepare("SELECT COUNT(*) AS n FROM reward_dev WHERE ref_by = ?").bind(dev).first();
    return json({ ok: true, code, joined: c ? c.n : 0, ...(await rewState(env, dev, cfg)) });
  }
  if (action === "ref_apply") {
    if (!cfg.ref_on) return json({ error: "Inviting friends is off right now." }, 400);
    const code = String(body.code || "").replace(/\D/g, "").slice(0, 6);
    if (code.length < 4) return json({ error: "Type your friend's 4-digit code." }, 400);
    if (d.ref_by) return json({ error: "You already used a friend's code." }, 400);
    const today = bonusDay();
    const tr0 = await env.DB.prepare("SELECT day, n FROM reward_share_try WHERE device = ?").bind(dev).first();
    if (tr0 && tr0.day === today && tr0.n >= SHARE_FIND_PER_DAY) return json({ error: "Too many code checks today. Please try again tomorrow." }, 429);
    await env.DB.prepare(
      "INSERT INTO reward_share_try (device, day, n) VALUES (?1, ?2, 1) " +
      "ON CONFLICT(device) DO UPDATE SET n = CASE WHEN day = ?2 THEN n + 1 ELSE 1 END, day = ?2"
    ).bind(dev, today).run();
    const inv = await env.DB.prepare("SELECT device, share_name FROM reward_dev WHERE share_code = ?").bind(code).first();
    if (!inv || await shareBanned(env, inv.device)) return json({ error: "No user found with this code." }, 404);
    if (inv.device === dev) return json({ error: "This is your own code. Type your friend's code." }, 400);
    if ((cfg.ref_max || 0) > 0) {
      const c = await env.DB.prepare("SELECT COUNT(*) AS n FROM reward_dev WHERE ref_by = ?").bind(inv.device).first();
      if (c && c.n >= cfg.ref_max) return json({ error: "This friend already invited the most people allowed." }, 400);
    }
    // one use per phone: only one request can fill ref_by
    await env.DB.prepare("INSERT INTO reward_dev (device) VALUES (?1) ON CONFLICT(device) DO NOTHING").bind(dev).run();
    await saveShareProfile(env, dev, body); // so the friend's popup can show this person's name and picture
    const u = await env.DB.prepare("UPDATE reward_dev SET ref_by = ?1 WHERE device = ?2 AND ref_by = ''").bind(inv.device, dev).run();
    if (!u.meta || u.meta.changes !== 1) return json({ error: "You already used a friend's code." }, 400);
    const fp = cfg.ref_friend || 0, ip = cfg.ref_inviter || 0;
    const undo = async () => { try { await env.DB.prepare("UPDATE reward_dev SET ref_by = '' WHERE device = ?").bind(dev).run(); } catch (e) {} };
    try { if (fp > 0) await addPoints(env, dev, fp); } catch (e) { await undo(); return json({ error: "Could not add the points. Try again." }, 500); }
    try { if (ip > 0) await addPoints(env, inv.device, ip); } catch (e) {
      try { if (fp > 0) await env.DB.prepare("UPDATE reward_dev SET points = MAX(0, points - ?1) WHERE device = ?2").bind(fp, dev).run(); } catch (e2) {}
      await undo();
      return json({ error: "Could not add the points. Try again." }, 500);
    }
    const me = await env.DB.prepare("SELECT share_code, share_name FROM reward_dev WHERE device = ?").bind(dev).first();
    if (fp > 0) await rewLog(env, dev, "referral", fp, "Friend's code " + code);
    if (ip > 0) {
      await rewLog(env, inv.device, "referral", ip, "Friend joined: " + ((me && me.share_name) || "code " + ((me && me.share_code) || "")));
      await addNotice(env, inv.device, "referral", ip, dev, me && me.share_name, me && me.share_code);
    }
    return json({ ok: true, granted: fp, friend: inv.share_name || "", ...(await rewState(env, dev, cfg)) });
  }

  // a promo code typed in the app: the points are added at once (one use per phone, limits set by the admin)
  if (action === "promo") {
    const code = String(body.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);
    const today = bonusDay();
    const tr = await env.DB.prepare("SELECT day, n FROM reward_promo_try WHERE device = ?").bind(dev).first();
    if (tr && tr.day === today && tr.n >= 10) return json({ error: "Too many wrong codes today. Please try again tomorrow." }, 429);
    const wrong = async (msg) => {
      await env.DB.prepare(
        "INSERT INTO reward_promo_try (device, day, n) VALUES (?1, ?2, 1) " +
        "ON CONFLICT(device) DO UPDATE SET n = CASE WHEN day = ?2 THEN n + 1 ELSE 1 END, day = ?2"
      ).bind(dev, today).run();
      return json({ error: msg }, 400);
    };
    if (code.length < 3) return json({ error: "Please type a code." }, 400);
    const pr = await env.DB.prepare("SELECT * FROM reward_promo WHERE code = ?").bind(code).first();
    if (!pr || !pr.active) return wrong("This code is not valid.");
    if (pr.expires_at > 0 && pr.expires_at <= t) return wrong("This code has expired.");
    // this phone uses a code once: the second insert fails
    try {
      await env.DB.prepare("INSERT INTO reward_promo_use (code, device, at) VALUES (?1, ?2, ?3)").bind(code, dev, t).run();
    } catch (e) { return json({ error: "You already used this code." }, 400); }
    const u = await env.DB.prepare(
      "UPDATE reward_promo SET used = used + 1 WHERE code = ?1 AND active = 1 AND (max_uses = 0 OR used < max_uses) AND (expires_at = 0 OR expires_at > ?2)"
    ).bind(code, t).run();
    if (!u.meta || u.meta.changes !== 1) {
      await env.DB.prepare("DELETE FROM reward_promo_use WHERE code = ?1 AND device = ?2").bind(code, dev).run();
      return json({ error: "This code has reached its limit." }, 400);
    }
    try {
      await env.DB.prepare(
        "INSERT INTO reward_dev (device, points) VALUES (?1, ?2) ON CONFLICT(device) DO UPDATE SET points = points + ?2 - MIN(debt, CASE WHEN loan_emi_n > 0 THEN 0 ELSE ?3 END), debt = debt - MIN(debt, CASE WHEN loan_emi_n > 0 THEN 0 ELSE ?3 END)"
      ).bind(dev, pr.points, loanCut(cfg, pr.points)).run();
    } catch (e) { // points could not be added: the code stays unused for this phone
      await env.DB.prepare("DELETE FROM reward_promo_use WHERE code = ?1 AND device = ?2").bind(code, dev).run();
      await env.DB.prepare("UPDATE reward_promo SET used = used - 1 WHERE code = ?").bind(code).run();
      return json({ error: "Could not add the points. Try again." }, 500);
    }
    await rewLog(env, dev, "promo", pr.points, "Code " + code);
    return json({ ok: true, granted: pr.points, ...(await rewState(env, dev, cfg)) });
  }

  // the person claims the points of a "Daily point Claim" step he reached today ({movies: N} = that step, {all: true} = every reached step)
  if (action === "dlclaim") {
    const tiers = dlTiers(cfg), day = bonusDay();
    const want = body.all ? tiers : tiers.filter(x => x.movies === Number(body.movies));
    if (!want.length) return json({ error: "This reward is not available any more. Please reopen this page." }, 400);
    let got = 0;
    for (const x of want) if (await dlGrant(env, dev, day, x, cfg)) got += x.points;
    if (!got) return json({ error: "Nothing to claim yet. Download more movies first." }, 400);
    return json({ ok: true, granted: got, ...(await rewState(env, dev, cfg)) });
  }

  // the person removes a coupon he has not used yet: the coupon is deleted and its points go back to his balance
  if (action === "remove") {
    const code = String(body.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 16);
    const bad = json({ error: "This coupon cannot be removed (already used, expired, or not yours)." }, 400);
    const c = code ? await env.DB.prepare("SELECT minutes, cost FROM reward_coupon WHERE code = ?1 AND device = ?2").bind(code, dev).first() : null;
    if (!c) return bad;
    // how many points it cost: saved on the coupon -> the history line of the purchase -> a package with the same minutes
    let refund = c.cost > 0 ? c.cost : 0;
    if (!refund) {
      try {
        const lg = await env.DB.prepare(
          "SELECT points FROM reward_log WHERE device = ?1 AND kind = 'redeem' AND note LIKE ?2 ORDER BY id DESC LIMIT 1"
        ).bind(dev, "%coupon " + code.slice(0, 4) + "-" + code.slice(4)).first();
        if (lg && lg.points < 0) refund = -lg.points;
      } catch (e) {}
    }
    if (!refund) { const pk = rewPacks(cfg, true).find(p => p.minutes === c.minutes); if (pk) refund = pk.cost; }
    if (!refund) return json({ error: "The points of this coupon are not known, so it cannot be removed." }, 400);
    // used_at = -1 means "removed": it is not in the coupon list and not in the used list. Only one request can win this.
    const u = await env.DB.prepare(
      "UPDATE reward_coupon SET used_at = -1 WHERE code = ?1 AND device = ?2 AND used_at = 0 AND (expires_at = 0 OR expires_at > ?3)"
    ).bind(code, dev, t).run();
    if (!u.meta || u.meta.changes !== 1) return bad;
    try {
      await env.DB.prepare(
        "INSERT INTO reward_dev (device, points) VALUES (?1, ?2) ON CONFLICT(device) DO UPDATE SET points = points + ?2"
      ).bind(dev, refund).run();
    } catch (e) { // could not give the points back: keep the coupon
      await env.DB.prepare("UPDATE reward_coupon SET used_at = 0 WHERE code = ?1 AND device = ?2").bind(code, dev).run();
      return json({ error: "Could not remove the coupon. Try again." }, 500);
    }
    await rewLog(env, dev, "refund", refund, "Coupon removed " + code.slice(0, 4) + "-" + code.slice(4));
    return json({ ok: true, refunded: refund, ...(await rewState(env, dev, cfg)) });
  }

  if (action === "use") {
    const code = String(body.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 16);
    const c = code ? await env.DB.prepare("SELECT minutes FROM reward_coupon WHERE code = ?1 AND device = ?2").bind(code, dev).first() : null;
    const bad = json({ error: "This coupon is not valid (already used, expired, or not yours)." }, 400);
    if (!c) return bad;
    const u = await env.DB.prepare(
      "UPDATE reward_coupon SET used_at = ?1 WHERE code = ?2 AND device = ?3 AND used_at = 0 AND (expires_at = 0 OR expires_at > ?1)"
    ).bind(t, code, dev).run();
    if (!u.meta || u.meta.changes !== 1) return bad;
    const until = Math.max(d.free_until, t) + c.minutes * 60; // a second coupon adds time on top
    await env.DB.prepare(
      "INSERT INTO reward_dev (device, day, day_count, free_until) VALUES (?1, ?2, ?3, ?4) " +
      "ON CONFLICT(device) DO UPDATE SET free_until = ?4"
    ).bind(dev, d.day, d.day_count, until).run();
    try { await env.DB.prepare("UPDATE reward_coupon SET ends_at = ?1 WHERE code = ?2 AND device = ?3").bind(until, code, dev).run(); } catch (e) {}
    return json({ ok: true, minutes: c.minutes, ...(await rewState(env, dev, cfg)) });
  }

  if (action === "stop") {
    // The person stops their OWN running ad-free time. The admin sets (Rewards > Coupons): on/off, a charge in points, and whether the unused part comes back as points.
    if (!(cfg.stop_on == null || cfg.stop_on)) return json({ error: "Stopping the ad-free time is turned off." }, 400);
    const plan = await cancelPlan(env, dev, cfg, t);
    if (!plan.parts.length) return json({ error: "You have no running ad-free time." }, 400);
    const fee = cfg.stop_fee > 0 ? cfg.stop_fee : 0;
    const refund = cfg.stop_refund ? plan.refund : 0;
    if (cfg.stop_refund && plan.parts.some(x => !(x.cost > 0))) return json({ error: "The points of this coupon are not known, so it cannot be stopped." }, 400);
    // 1) the charge (only one request can win it; not enough points = nothing happens)
    if (fee > 0) {
      const p = await env.DB.prepare("UPDATE reward_dev SET points = points - ?1 WHERE device = ?2 AND points >= ?1").bind(fee, dev).run();
      if (!p.meta || p.meta.changes !== 1) {
        const have = (await env.DB.prepare("SELECT points FROM reward_dev WHERE device = ?1").bind(dev).first() || {}).points || 0;
        return json({ error: "You need " + fee + " points to stop the ad-free time. You have " + have + " points." }, 400);
      }
    }
    const giveFeeBack = async () => { if (fee > 0) { try { await addPoints(env, dev, fee); } catch (e) {} } };
    // 2) end every running coupon of this phone (only one request can win each coupon)
    const done = [];
    const undo = async () => {
      for (const x of done) {
        try { await env.DB.prepare("UPDATE reward_coupon SET cancelled_at = 0, ends_at = ?1 WHERE code = ?2").bind(x.stored ? x.end : 0, x.code).run(); } catch (e) {}
      }
      await giveFeeBack();
    };
    for (const x of plan.parts) {
      const u = await env.DB.prepare(
        "UPDATE reward_coupon SET cancelled_at = ?1, ends_at = ?1 WHERE code = ?2 AND device = ?3 AND used_at > 0 AND cancelled_at = 0"
      ).bind(t, x.code, dev).run();
      if (!u.meta || u.meta.changes !== 1) { await undo(); return json({ error: "The coupon changed. Reload and try again." }, 409); }
      done.push(x);
    }
    // 3) the ad-free time of this phone ends now (and the unused part comes back, when the admin allows it)
    const before = await env.DB.prepare("SELECT free_until FROM reward_dev WHERE device = ?1").bind(dev).first();
    try {
      await env.DB.prepare("UPDATE reward_dev SET free_until = ?1 WHERE device = ?2 AND free_until > ?1").bind(t, dev).run();
      if (refund > 0) await addPoints(env, dev, refund);
    } catch (e) {
      await undo();
      if (before) { try { await env.DB.prepare("UPDATE reward_dev SET free_until = ?1 WHERE device = ?2").bind(before.free_until, dev).run(); } catch (e2) {} }
      return json({ error: "Could not stop. Nothing was changed, try again." }, 500);
    }
    const usedMin = Math.ceil(plan.usedSec / 60), leftMin = Math.floor(plan.leftSec / 60);
    if (fee > 0) await rewLog(env, dev, "stop", -fee, "Ad-free time stopped: charge");
    if (refund > 0) await rewLog(env, dev, "stop", refund, "Ad-free time stopped: used " + durTxt(usedMin) + ", " + durTxt(leftMin) + " back");
    return json({ ok: true, fee, refunded: refund, used_min: usedMin, left_min: leftMin, ...(await rewState(env, dev, cfg)) });
  }

  return json({ error: "not found" }, 404);
}

const intIn = (v, lo, hi) => {
  const n = Math.floor(Number(v));
  return Number.isFinite(n) && n >= lo && n <= hi ? n : null;
};

// ---------------- admin: cancel a running coupon (charge only the time already used, give the rest back as points) ----------------
// The ad-free time of one phone is a chain: a coupon used while another is running starts when the one before ends.
// Every used coupon therefore has a window [start, end]. New coupons save their end (ends_at); older ones are worked out the same way.
async function couponWindows(env, dev) {
  const rows = await env.DB.prepare(
    "SELECT code, minutes, used_at, ends_at, cost, cancelled_at FROM reward_coupon WHERE device = ?1 AND used_at > 0 ORDER BY used_at ASC, rowid ASC"
  ).bind(dev).all();
  const out = [];
  let cursor = 0;
  for (const c of rows.results || []) {
    if (c.cancelled_at > 0) { cursor = Math.max(cursor, c.ends_at); continue; } // cancelled: its time stopped at ends_at
    const total = c.minutes * 60;
    const end = c.ends_at > 0 ? c.ends_at : Math.max(cursor, c.used_at) + total;
    cursor = Math.max(cursor, end);
    out.push({ code: c.code, minutes: c.minutes, cost: c.cost, total, start: end - total, end, stored: c.ends_at > 0 });
  }
  return out;
}

// what a coupon cost: saved on the coupon -> the history line of the purchase -> a package with the same minutes
async function couponCost(env, dev, w, cfg) {
  if (w.cost > 0) return w.cost;
  try {
    const lg = await env.DB.prepare(
      "SELECT points FROM reward_log WHERE device = ?1 AND kind = 'redeem' AND note LIKE ?2 ORDER BY id DESC LIMIT 1"
    ).bind(dev, "%coupon " + w.code.slice(0, 4) + "-" + w.code.slice(4)).first();
    if (lg && lg.points < 0) return -lg.points;
  } catch (e) {}
  const pk = rewPacks(cfg, true).find(p => p.minutes === w.minutes);
  return pk ? pk.cost : 0;
}

// the coupons of one phone that are running now (or waiting in the chain) and what cancelling them would give back
async function cancelPlan(env, dev, cfg, t) {
  const act = (await couponWindows(env, dev)).filter(w => w.end > t);
  let refund = 0, usedSec = 0, leftSec = 0;
  const parts = [];
  for (const w of act) {
    const cost = await couponCost(env, dev, w, cfg);
    const left = Math.max(0, Math.min(w.total, w.end - Math.max(t, w.start)));
    const back = cost > 0 ? Math.floor(cost * left / w.total) : 0; // the person pays for every started part, so the rest is rounded down
    parts.push({ ...w, cost, left, back });
    refund += back; leftSec += left; usedSec += w.total - left;
  }
  return { parts, refund, usedSec, leftSec };
}

async function adminCouponCancel(req, env) {
  const b = await req.json();
  await ensureRewardTables(env);
  const cfg = await rewCfg(env);
  const code = String(b.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 16);
  const c0 = code ? await env.DB.prepare("SELECT device FROM reward_coupon WHERE code = ?1 AND used_at > 0").bind(code).first() : null;
  if (!c0) return json({ error: "Coupon not found." }, 404);
  const dev = c0.device;
  const t = now();
  const plan = await cancelPlan(env, dev, cfg, t);
  if (!plan.parts.length) return json({ error: "This user has no running coupon now." }, 400);
  const unknown = plan.parts.find(x => !(x.cost > 0));
  if (unknown) return json({ error: "The points of coupon " + unknown.code.slice(0, 4) + "-" + unknown.code.slice(4) + " are not known, so it cannot be cancelled." }, 400);

  // 1) stop every running coupon of this phone (only one request can win each coupon)
  const done = [];
  const undo = async () => {
    for (const x of done) {
      try { await env.DB.prepare("UPDATE reward_coupon SET cancelled_at = 0, ends_at = ?1 WHERE code = ?2").bind(x.stored ? x.end : 0, x.code).run(); } catch (e) {}
    }
  };
  for (const x of plan.parts) {
    const u = await env.DB.prepare(
      "UPDATE reward_coupon SET cancelled_at = ?1, ends_at = ?1 WHERE code = ?2 AND device = ?3 AND used_at > 0 AND cancelled_at = 0"
    ).bind(t, x.code, dev).run();
    if (!u.meta || u.meta.changes !== 1) { await undo(); return json({ error: "The coupon changed while cancelling. Reload and try again." }, 409); }
    done.push(x);
  }
  // 2) ad-free time stops now
  const before = await env.DB.prepare("SELECT free_until FROM reward_dev WHERE device = ?1").bind(dev).first();
  try {
    await env.DB.prepare("UPDATE reward_dev SET free_until = ?1 WHERE device = ?2 AND free_until > ?1").bind(t, dev).run();
    // 3) the part that was not used goes back to the balance
    if (plan.refund > 0) await addPoints(env, dev, plan.refund);
  } catch (e) {
    await undo();
    if (before) { try { await env.DB.prepare("UPDATE reward_dev SET free_until = ?1 WHERE device = ?2").bind(before.free_until, dev).run(); } catch (e2) {} }
    return json({ error: "Could not cancel. Nothing was changed, try again." }, 500);
  }
  const usedMin = Math.ceil(plan.usedSec / 60), leftMin = Math.floor(plan.leftSec / 60);
  await rewLog(env, dev, "refund", plan.refund, "Admin cancelled coupon: used " + durTxt(usedMin) + ", " + durTxt(leftMin) + " back");
  return json({ ok: true, refunded: plan.refund, used_min: usedMin, left_min: leftMin, coupons: plan.parts.length });
}

async function adminRewardGet(env) {
  const c = await rewCfg(env);
  const a = await env.DB.prepare(
    "SELECT COUNT(*) AS devices, COALESCE(SUM(points), 0) AS points, COALESCE(SUM(earned), 0) AS earned, " +
    "COALESCE(SUM(debt), 0) AS debt, COALESCE(SUM(CASE WHEN debt > 0 THEN 1 ELSE 0 END), 0) AS debtors FROM reward_dev"
  ).first();
  const k = await env.DB.prepare(
    "SELECT COUNT(*) AS coupons, COALESCE(SUM(CASE WHEN used_at > 0 THEN 1 ELSE 0 END), 0) AS used FROM reward_coupon WHERE used_at >= 0"
  ).first();
  // who used a coupon (newest first): the "Coupon uses" list of the admin page
  const u = await env.DB.prepare(
    "SELECT c.code AS code, substr(c.device, 1, 10) AS device, d.model AS model, d.app_ver AS app_ver, " +
    "c.minutes AS minutes, c.created_at AS created_at, c.used_at AS used_at, c.cancelled_at AS cancelled_at " +
    "FROM reward_coupon c LEFT JOIN devices d ON d.device = c.device " +
    "WHERE c.used_at > 0 ORDER BY c.used_at DESC LIMIT 50"
  ).all();
  // phones with ad-free time running now, and what cancelling it would give back (the "Cancel" button of the Coupon uses tab)
  const t = now(), running = [];
  const rd = await env.DB.prepare(
    "SELECT r.device AS dev, r.free_until AS free_until, r.share_name AS name, r.share_code AS code, d.model AS model, d.app_ver AS app_ver " +
    "FROM reward_dev r LEFT JOIN devices d ON d.device = r.device WHERE r.free_until > ?1 ORDER BY r.free_until DESC LIMIT 50"
  ).bind(t).all();
  for (const x of rd.results || []) {
    try {
      const pl = await cancelPlan(env, x.dev, c, t);
      if (!pl.parts.length) continue;
      running.push({
        code: pl.parts[0].code, coupons: pl.parts.length, name: x.name || "", share_code: x.code || "", model: x.model || "", app_ver: x.app_ver || "",
        device: String(x.dev).slice(0, 10), ends_at: x.free_until, left_min: Math.floor(pl.leftSec / 60), used_min: Math.ceil(pl.usedSec / 60),
        refund: pl.refund, known: pl.parts.every(y => y.cost > 0) ? 1 : 0,
      });
    } catch (e) {}
  }
  return json({
    ...c, packs: rewPacks(c, true), daily_tiers: dlTiers(c), now: t, uses: u.results || [], running,
    stats: { devices: a.devices, points: a.points, earned: a.earned, coupons: k.coupons, used: k.used, debt: a.debt, debtors: a.debtors },
  });
}

// Admin "History" tab: every points change of every phone (newest first). ?kind=earn|redeem|loan, ?q=device id start, ?before=line id
async function adminRewardLog(req, env) {
  await ensureRewardTables(env);
  const u = new URL(req.url);
  const kind = ["earn", "redeem", "refund", "stop", "loan", "repay", "bonus", "buy", "promo", "checkin", "referral", "admin", "send", "receive", "send_back", "update"].includes(u.searchParams.get("kind")) ? u.searchParams.get("kind") : "";
  const q = (u.searchParams.get("q") || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40);
  const before = Math.floor(Number(u.searchParams.get("before"))) || 0;
  const where = [], args = [];
  if (kind) { args.push(kind); where.push("l.kind = ?" + args.length); }
  if (q) { args.push(q + "%"); where.push("l.device LIKE ?" + args.length); }
  if (before > 0) { args.push(before); where.push("l.id < ?" + args.length); }
  const w = where.length ? " WHERE " + where.join(" AND ") : "";
  const rows = await env.DB.prepare(
    "SELECT l.id AS id, l.kind AS kind, l.points AS points, l.balance AS balance, l.note AS note, l.at AS at, " +
    "substr(l.device, 1, 10) AS device, d.model AS model, d.app_ver AS app_ver " +
    "FROM reward_log l LEFT JOIN devices d ON d.device = l.device" + w + " ORDER BY l.id DESC LIMIT 100"
  ).bind(...args).all();
  const sum = await env.DB.prepare(
    "SELECT COALESCE(SUM(CASE WHEN kind = 'earn' THEN points ELSE 0 END), 0) AS earned, " +
    "COALESCE(SUM(CASE WHEN kind = 'redeem' THEN -points ELSE 0 END), 0) AS spent, " +
    "COALESCE(SUM(CASE WHEN kind = 'loan' THEN points ELSE 0 END), 0) AS loans, " +
    "COALESCE(SUM(CASE WHEN kind = 'repay' THEN -points ELSE 0 END), 0) AS repaid, " +
    "COALESCE(SUM(CASE WHEN kind = 'bonus' THEN points ELSE 0 END), 0) AS bonus, COUNT(*) AS lines FROM reward_log"
  ).first();
  const list = rows.results || [];
  return json({ rows: list, more: list.length === 100 ? list[list.length - 1].id : 0, now: now(), sum });
}

// "My offer" packages (ltd = 1), saved from the Offers tab: only these change, the normal packages stay as saved in Rewards
async function adminMyOfferSave(req, env) {
  const b = await req.json();
  await ensureRewardTables(env);
  if (!Array.isArray(b.packs)) return json({ error: "Bad request" }, 400);
  const cur = await rewCfg(env);
  let old = [];
  try { old = JSON.parse(cur.packs || "[]"); } catch (e) { old = []; }
  if (!Array.isArray(old)) old = [];
  const out = old.filter(p => p && !p.ltd);
  if (!out.length) return json({ error: "Add and save at least one normal package in Rewards first" }, 400);
  let maxId = 0;
  for (const p of old.concat(b.packs)) { const i = Number(p && p.id); if (Number.isInteger(i) && i > maxId) maxId = i; }
  const used = new Set(out.map(o => o.id));
  for (const p of b.packs) {
    const pc = intIn(p && p.cost, 1, NUM_MAX), pm = intIn(p && p.minutes, 1, NUM_MAX);
    if (pc === null) return json({ error: "Package points must be 1 or more" }, 400);
    if (pm === null) return json({ error: "Package minutes must be 1 or more" }, 400);
    const du = intIn((p && p.disc_until) || 0, 0, 4102444800);
    if (du === null) return json({ error: "Bad end time" }, 400);
    let id = Number(p.id);
    if (!Number.isInteger(id) || id < 1 || used.has(id)) id = ++maxId;
    used.add(id);
    out.push({ id, name: String(p.name || "").trim().slice(0, 20), cost: pc, minutes: pm, ltd: 1, disc: 0, disc_until: du, aud: cleanAud(p && p.aud), aud_days: cleanAudDays(p && p.aud_days) });
  }
  await env.DB.prepare("UPDATE app_reward SET packs = ?1, updated_at = ?2 WHERE id = 1").bind(JSON.stringify(out), now()).run();
  return json({ ok: 1 });
}

async function adminRewardSave(req, env) {
  const b = await req.json();
  await ensureRewardTables(env);
  const pts = intIn(b.ad_points, 1, NUM_MAX), ws = intIn(b.watch_sec, 1, NUM_MAX), cd = intIn(b.cooldown_sec, 0, NUM_MAX);
  const cap = intIn(b.daily_cap, 0, NUM_MAX);
  let cost = intIn(b.coupon_cost, 1, NUM_MAX), min = intIn(b.coupon_minutes, 1, NUM_MAX);
  const days = intIn(b.coupon_days, 0, NUM_MAX);

  // packages: 1 to 6 of {name, points, minutes}; new ones get an id, old ones keep theirs
  const cur = await rewCfg(env);
  let packsJson = cur.packs || "";
  // loans (a page that does not send them keeps what is saved)
  const loanOn = b.loan_on === undefined ? (cur.loan_on ? 1 : 0) : (b.loan_on ? 1 : 0);
  const loanAmt = b.loan_amount === undefined ? cur.loan_amount : intIn(b.loan_amount, 1, NUM_MAX);
  const loanFee = b.loan_fee === undefined ? cur.loan_fee : intIn(b.loan_fee, 0, NUM_MAX);
  const dailyBonus = b.daily_bonus === undefined ? (cur.daily_bonus || 0) : intIn(b.daily_bonus, 0, NUM_MAX);
  if (dailyBonus === null) return json({ error: "Daily free points must be 0 or more (0 = off)" }, 400);
  // Daily point Claim steps: up to 10 of {movies, points}; an empty list = off. (They replace the old single "daily_bonus".)
  let tiersJson = null;
  if (Array.isArray(b.daily_tiers)) {
    if (b.daily_tiers.length > 10) return json({ error: "Daily point Claim: 10 steps at most" }, 400);
    const seen = new Set(), out = [];
    for (const x of b.daily_tiers) {
      const m = intIn(x && x.movies, 1, 1000), pp = intIn(x && x.points, 1, NUM_MAX);
      if (m === null) return json({ error: "Daily point Claim: movies must be a whole number from 1 to 1000" }, 400);
      if (pp === null) return json({ error: "Daily point Claim: points must be a whole number, 1 or more" }, 400);
      if (seen.has(m)) return json({ error: "Daily point Claim: two steps have the same number of movies (" + m + ")" }, 400);
      seen.add(m);
      out.push({ movies: m, points: pp });
    }
    out.sort((p1, p2) => p1.movies - p2.movies);
    tiersJson = JSON.stringify(out);
  }
  if (loanAmt === null) return json({ error: "Loan amount must be 1 point or more" }, 400);
  if (loanFee === null) return json({ error: "Loan charge must be 0 percent or more" }, 400);
  if (Array.isArray(b.packs)) {
    if (b.packs.length < 1) return json({ error: "Add at least one package" }, 400);
    let maxId = 0;
    for (const p of b.packs) { const i = Number(p && p.id); if (Number.isInteger(i) && i > maxId) maxId = i; }
    const out = [];
    for (const p of b.packs) {
      const pc = intIn(p && p.cost, 1, NUM_MAX), pm = intIn(p && p.minutes, 1, NUM_MAX);
      if (pc === null) return json({ error: "Package points must be 1 or more" }, 400);
      if (pm === null) return json({ error: "Package minutes must be 1 or more" }, 400);
      let id = Number(p.id);
      if (!Number.isInteger(id) || id < 1 || out.some(o => o.id === id)) id = ++maxId;
      // discount (normal package) or limited offer (ltd): disc_until = unix seconds, 0 = no timer
      const ltd = p && p.ltd ? 1 : 0;
      const dc = intIn((p && p.disc) || 0, 0, 99), du = intIn((p && p.disc_until) || 0, 0, 4102444800);
      if (dc === null) return json({ error: "Discount must be a whole number from 0 to 99 (0 = no discount)" }, 400);
      if (du === null) return json({ error: "Bad end time" }, 400);
      out.push({ id, name: String(p.name || "").trim().slice(0, 20), cost: pc, minutes: pm, ltd, disc: ltd ? 0 : dc, disc_until: ltd || dc > 0 ? du : 0, aud: ltd ? cleanAud(p && p.aud) : "all", aud_days: cleanAudDays(p && p.aud_days) });
    }
    out.sort((x, y) => x.ltd - y.ltd); // normal packages first: the first one also feeds the old single-coupon settings
    if (!out.length || out[0].ltd) return json({ error: "Add at least one normal package (My offer packages alone are not enough)" }, 400);
    packsJson = JSON.stringify(out);
    cost = out[0].cost; min = out[0].minutes; // the old two settings follow the first package
  }
  const url = cleanAdUrl(b.reward_url);
  if (pts === null) return json({ error: "Points per ad must be 1 or more" }, 400);
  if (ws === null) return json({ error: "Watch time must be 1 second or more" }, 400);
  if (cd === null) return json({ error: "Pause between ads must be 0 seconds or more" }, 400);
  if (cap === null) return json({ error: "Daily limit must be 0 or more (0 = no limit)" }, 400);
  if (cost === null) return json({ error: "Points for a coupon must be 1 or more" }, 400);
  if (min === null) return json({ error: "Coupon minutes must be 1 or more" }, 400);
  if (days === null) return json({ error: "Coupon validity must be 0 days or more (0 = never expires)" }, 400);
  if (url === null) return json({ error: "Reward ad link must start with https:// and have no spaces or quotes" }, 400);
  await env.DB.prepare(
    "INSERT INTO app_reward (id, enabled, ad_points, watch_sec, cooldown_sec, daily_cap, coupon_cost, coupon_minutes, coupon_days, reward_url, updated_at, packs, loan_on, loan_amount, loan_fee, daily_bonus, daily_tiers) " +
    "VALUES (1, ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16) " +
    "ON CONFLICT(id) DO UPDATE SET enabled = ?1, ad_points = ?2, watch_sec = ?3, cooldown_sec = ?4, daily_cap = ?5, " +
    "coupon_cost = ?6, coupon_minutes = ?7, coupon_days = ?8, reward_url = ?9, updated_at = ?10, packs = ?11, " +
    "loan_on = ?12, loan_amount = ?13, loan_fee = ?14, daily_bonus = ?15, daily_tiers = ?16"
  ).bind(b.enabled ? 1 : 0, pts, ws, cd, cap, cost, min, days, url, now(), packsJson, loanOn, loanAmt, loanFee,
    tiersJson !== null ? 0 : dailyBonus, tiersJson !== null ? tiersJson : (cur.daily_tiers || "")).run();

  // service charge on sharing, friend invites, daily check-in streak (a page that does not send them keeps what is saved)
  const keep = (k, v, lo, hi) => v === undefined ? (cur[k] || 0) : intIn(v, lo, hi);
  const fPct = keep("share_fee_pct", b.share_fee_pct, 0, 100), fMin = keep("share_fee_min", b.share_fee_min, 0, NUM_MAX), fFree = keep("share_fee_free", b.share_fee_free, 0, NUM_MAX);
  const rInv = keep("ref_inviter", b.ref_inviter, 0, NUM_MAX), rFr = keep("ref_friend", b.ref_friend, 0, NUM_MAX), rMax = keep("ref_max", b.ref_max, 0, NUM_MAX);
  const cBase = b.ci_base === undefined ? (cur.ci_base == null ? 5 : cur.ci_base) : intIn(b.ci_base, 1, NUM_MAX);
  const cStep = b.ci_step === undefined ? (cur.ci_step == null ? 2 : cur.ci_step) : intIn(b.ci_step, 0, NUM_MAX);
  const cMax = keep("ci_max", b.ci_max, 0, NUM_MAX);
  // stopping a running ad-free time (a page that does not send them keeps what is saved)
  const sOn = b.stop_on === undefined ? (cur.stop_on == null || cur.stop_on ? 1 : 0) : (b.stop_on ? 1 : 0);
  const sFee = b.stop_fee === undefined ? (cur.stop_fee || 0) : intIn(b.stop_fee, 0, NUM_MAX);
  const sRef = b.stop_refund === undefined ? (cur.stop_refund ? 1 : 0) : (b.stop_refund ? 1 : 0);
  if (sFee === null) return json({ error: "Charge for stopping the ad-free time must be 0 or more (0 = free)" }, 400);
  // loan repayment help (a page that does not send them keeps what is saved)
  const lCut = b.loan_cut === undefined ? (cur.loan_cut == null ? 100 : cur.loan_cut) : intIn(b.loan_cut, 0, 100);
  const lDays = keep("loan_days", b.loan_days, 0, 3650), lLate = keep("loan_late", b.loan_late, 0, 1000);
  const lAuto = b.loan_auto === undefined ? (cur.loan_auto ? 1 : 0) : (b.loan_auto ? 1 : 0);
  let lEmi = cur.loan_emi || "";
  if (Array.isArray(b.loan_emi)) {
    if (b.loan_emi.length > 4) return json({ error: "Loan installments: 4 plans at most" }, 400);
    const out = [];
    for (const x of b.loan_emi) {
      const n = intIn(x && x.n, 2, 36), dd = intIn(x && x.days, 1, 365), ff = intIn(x && x.fee, 0, NUM_MAX);
      if (n === null || dd === null || ff === null) return json({ error: "Loan installments: 2 to 36 installments, 1 to 365 days between them, charge 0 percent or more" }, 400);
      out.push({ n, days: dd, fee: ff });
    }
    lEmi = JSON.stringify(out);
  }
  if (lCut === null) return json({ error: "Loan: share of every earning must be 0 to 100 percent" }, 400);
  if (lDays === null) return json({ error: "Loan: days to pay back must be 0 or more (0 = no due date)" }, 400);
  if (lLate === null) return json({ error: "Loan: late charge must be 0 percent or more" }, 400);
  if (fPct === null) return json({ error: "Service charge must be a whole number from 0 to 100 percent" }, 400);
  if (fMin === null) return json({ error: "Smallest service charge must be 0 or more" }, 400);
  if (fFree === null) return json({ error: "Free sending up to must be 0 or more (0 = no free amount)" }, 400);
  if (rInv === null || rFr === null) return json({ error: "Invite points must be 0 or more" }, 400);
  if (rMax === null) return json({ error: "Friends one user can invite must be 0 or more (0 = no limit)" }, 400);
  let rLink = String(cur.ref_link || "");
  if (b.ref_link !== undefined) {
    rLink = String(b.ref_link || "").trim();
    if (rLink && !/^https:\/\/[^\s"'<>]{3,300}$/.test(rLink)) return json({ error: "Invite download link must start with https:// and have no spaces" }, 400);
  }
  if (cBase === null) return json({ error: "Check-in: day 1 points must be 1 or more" }, 400);
  if (cStep === null) return json({ error: "Check-in: extra points per day must be 0 or more" }, 400);
  if (cMax === null) return json({ error: "Check-in: most points per day must be 0 or more (0 = no limit)" }, 400);
  await env.DB.prepare(
    "UPDATE app_reward SET share_fee_pct = ?1, share_fee_min = ?2, ref_on = ?3, ref_inviter = ?4, ref_friend = ?5, ref_max = ?6, " +
    "ci_on = ?7, ci_base = ?8, ci_step = ?9, ci_max = ?10, share_fee_free = ?11, loan_cut = ?12, loan_days = ?13, loan_late = ?14, loan_auto = ?15, loan_emi = ?16, ref_link = ?17, stop_on = ?18, stop_fee = ?19, stop_refund = ?20 WHERE id = 1"
  ).bind(fPct, fMin, b.ref_on === undefined ? (cur.ref_on ? 1 : 0) : (b.ref_on ? 1 : 0), rInv, rFr, rMax,
    b.ci_on === undefined ? (cur.ci_on ? 1 : 0) : (b.ci_on ? 1 : 0), cBase, cStep, cMax, fFree, lCut, lDays, lLate, lAuto, lEmi, rLink, sOn, sFee, sRef).run();
  if (b.offer_name !== undefined) await env.DB.prepare("UPDATE app_reward SET offer_name = ?1 WHERE id = 1").bind(String(b.offer_name || "").trim().slice(0, 30)).run();
  return json({ ok: true });
}

// ---------------- admin: find a user by the 4-digit code (or the start of the device id) and give / take points ----------------
const USER_SEL =
  "SELECT r.device AS device, r.share_code AS code, r.share_name AS name, r.points AS points, r.earned AS earned, r.debt AS debt, " +
  "r.ci_streak AS streak, r.share_avatar AS avatar, d.model AS model, d.app_ver AS app_ver, COALESCE(d.banned, 0) AS banned, d.last_seen AS last_seen " +
  "FROM reward_dev r LEFT JOIN devices d ON d.device = r.device ";
async function findUsers(env, q) {
  q = String(q || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
  if (/^\d{4,6}$/.test(q)) return (await env.DB.prepare(USER_SEL + "WHERE r.share_code = ?1").bind(q).all()).results || [];
  if (q.length >= 6) return (await env.DB.prepare(USER_SEL + "WHERE substr(r.device, 1, length(?1)) = ?1 LIMIT 10").bind(q).all()).results || [];
  return null; // too short
}
const userOut = (u) => ({ id: String(u.device).slice(0, 10), code: u.code || "", name: u.name || "", points: u.points, earned: u.earned, debt: u.debt || 0,
  streak: u.streak || 0, model: u.model || "", app_ver: u.app_ver || "", banned: u.banned ? 1 : 0, last_seen: u.last_seen || 0 });

async function adminUserFind(req, env) {
  await ensureRewardTables(env);
  const q = new URL(req.url).searchParams.get("q") || "";
  const list = await findUsers(env, q);
  if (list === null) return json({ error: "Type the 4-digit code, or at least 6 letters of the user id." }, 400);
  return json({ users: list.map((u) => ({ ...userOut(u), avatar: u.avatar || "" })), now: now() });
}

// action "add" or "deduct". Exactly one user must match (a 4-digit code, or the id from the list).
async function adminUserPoints(req, env) {
  const b = await req.json();
  await ensureRewardTables(env);
  const amt = intIn(b.amount, 1, NUM_MAX);
  if (amt === null) return json({ error: "Type how many points (1 or more)." }, 400);
  if (b.action !== "add" && b.action !== "deduct") return json({ error: "bad action" }, 400);
  const list = await findUsers(env, b.user);
  if (!list || !list.length) return json({ error: "No user found." }, 404);
  if (list.length > 1) return json({ error: "More than one user matches. Use the 4-digit code." }, 400);
  const u = list[0];
  const note = String(b.note || "").replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, 50);
  if (b.action === "add") {
    // the Android app reads points as a 32-bit number
    if (u.points + amt > NUM_MAX) return json({ error: "That would be more points than the app can hold." }, 400);
    try { await addPoints(env, u.device, amt); } catch (e) { return json({ error: "Could not add the points. Try again." }, 500); }
    await rewLog(env, u.device, "admin", amt, "Admin added" + (note ? ": " + note : ""));
  } else {
    const r = await env.DB.prepare("UPDATE reward_dev SET points = points - ?1 WHERE device = ?2 AND points >= ?1").bind(amt, u.device).run();
    if (!r.meta || r.meta.changes !== 1) return json({ error: "This user has only " + u.points + " points, so " + amt + " cannot be taken." }, 400);
    await rewLog(env, u.device, "admin", -amt, "Admin took" + (note ? ": " + note : ""));
  }
  const after = (await findUsers(env, u.code || String(u.device).slice(0, 10)) || [])[0];
  return json({ ok: true, user: after ? userOut(after) : null });
}

// ---------------- admin: sell points ----------------
async function adminSellGet(env) {
  const c = await sellCfg(env, true);
  const o = await env.DB.prepare(
    "SELECT o.id AS id, o.pack_name AS pack_name, o.points AS points, o.price AS price, o.method AS method, o.trx AS trx, " +
    "o.sender AS sender, o.status AS status, o.note AS note, o.created_at AS created_at, o.done_at AS done_at, " +
    "substr(o.device, 1, 10) AS device, d.model AS model FROM reward_order o LEFT JOIN devices d ON d.device = o.device " +
    "ORDER BY CASE o.status WHEN 'pending' THEN 0 ELSE 1 END, o.id DESC LIMIT 60"
  ).all();
  const st = await env.DB.prepare(
    "SELECT COALESCE(SUM(CASE WHEN status = 'done' THEN price ELSE 0 END), 0) AS money, " +
    "COALESCE(SUM(CASE WHEN status = 'done' THEN points ELSE 0 END), 0) AS points, " +
    "COALESCE(SUM(CASE WHEN status = 'done' THEN 1 ELSE 0 END), 0) AS done, " +
    "COALESCE(SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END), 0) AS pending FROM reward_order"
  ).first();
  return json({ ...c, orders: o.results || [], stats: st, now: now() });
}

async function adminSellSave(req, env) {
  const b = await req.json();
  await ensureRewardTables(env);
  if (!Array.isArray(b.packs)) return json({ error: "Bad package list" }, 400);
  let maxId = 0;
  for (const p of b.packs) { const i = Number(p && p.id); if (Number.isInteger(i) && i > maxId) maxId = i; }
  const out = [];
  for (const p of b.packs) {
    const pt = intIn(p && p.points, 1, NUM_MAX), pr = intIn(p && p.price, 1, NUM_MAX);
    if (pt === null) return json({ error: "Package points must be 1 or more" }, 400);
    if (pr === null) return json({ error: "Package price must be 1 or more" }, 400);
    let id = Number(p.id);
    if (!Number.isInteger(id) || id < 1 || out.some(o => o.id === id)) id = ++maxId;
    // discount (optional): percent 1-99 and an end time (unix seconds, 0 = no timer, the discount stays until the admin removes it)
    const dc = intIn((p && p.disc) || 0, 0, 99), du = intIn((p && p.disc_until) || 0, 0, 4102444800);
    if (dc === null) return json({ error: "Discount must be a whole number from 0 to 99 (0 = no discount)" }, 400);
    if (du === null) return json({ error: "Bad discount end time" }, 400);
    const ltd = p && p.ltd ? 1 : 0;
    out.push({ id, name: String(p.name || "").trim().slice(0, 20), points: pt, price: pr, ltd, disc: ltd ? 0 : dc, disc_until: ltd || dc > 0 ? du : 0, aud: ltd ? cleanAud(p && p.aud) : "all", aud_days: cleanAudDays(p && p.aud_days) });
  }
  const on = b.enabled ? 1 : 0;
  if (on && !out.some(o => !o.ltd)) return json({ error: "Add at least one normal package before you turn selling on (a limited offer alone is not enough)" }, 400);
  const info = String(b.info || "").trim().slice(0, 300);
  const link = cleanAdUrl(b.link);
  if (link === null) return json({ error: "Contact link must start with https:// and have no spaces or quotes" }, 400);
  await env.DB.prepare(
    "INSERT INTO reward_sell (id, enabled, packs, info, link, updated_at) VALUES (1, ?1, ?2, ?3, ?4, ?5) " +
    "ON CONFLICT(id) DO UPDATE SET enabled = ?1, packs = ?2, info = ?3, link = ?4, updated_at = ?5"
  ).bind(on, JSON.stringify(out), info, link, now()).run();
  if (b.offer_name !== undefined) await env.DB.prepare("UPDATE reward_sell SET offer_name = ?1 WHERE id = 1").bind(String(b.offer_name || "").trim().slice(0, 30)).run();
  return json({ ok: true });
}

// approve (the money arrived: the points are added) or reject an order
// admin: wipe a history list. points = every points-history line, uses = used coupons, orders = finished (not waiting) point requests.
// Nothing that still matters is touched: points balances, unused coupons and waiting requests stay.
async function adminClearHistory(req, env) {
  let b = {};
  try { b = await req.json(); } catch (e) {}
  await ensureRewardTables(env);
  const what = String(b.what || "");
  let r;
  if (what === "points") r = await env.DB.prepare("DELETE FROM reward_log").run();
  else if (what === "uses") r = await env.DB.prepare("DELETE FROM reward_coupon WHERE used_at != 0 AND NOT (used_at > 0 AND cancelled_at = 0 AND (ends_at > ?1 OR (ends_at = 0 AND used_at + minutes * 60 > ?1)))").bind(now()).run();
  else if (what === "orders") r = await env.DB.prepare("DELETE FROM reward_order WHERE status != 'pending'").run();
  else if (what === "transfers") r = await env.DB.prepare("DELETE FROM reward_transfer WHERE status != 'pending'").run();
  else return json({ error: "Unknown list" }, 400);
  return json({ ok: true, deleted: (r.meta && r.meta.changes) || 0 });
}

async function adminSellOrder(req, env) {
  const b = await req.json();
  await ensureRewardTables(env);
  const id = Number(b.id);
  if (!Number.isInteger(id) || id < 1) return json({ error: "bad order" }, 400);
  const o = await env.DB.prepare("SELECT * FROM reward_order WHERE id = ?").bind(id).first();
  if (!o) return json({ error: "Order not found" }, 404);
  const t = now();
  if (b.action === "approve") {
    // only a waiting order can be approved, and only once: the points can never be added twice
    const u = await env.DB.prepare("UPDATE reward_order SET status = 'done', done_at = ?1 WHERE id = ?2 AND status = 'pending'").bind(t, id).run();
    if (!u.meta || u.meta.changes !== 1) return json({ error: "This order was already handled." }, 400);
    try {
      await env.DB.prepare(
        "INSERT INTO reward_dev (device, points) VALUES (?1, ?2) ON CONFLICT(device) DO UPDATE SET points = points + ?2"
      ).bind(o.device, o.points).run();
    } catch (e) { // points could not be added: the order waits again
      await env.DB.prepare("UPDATE reward_order SET status = 'pending', done_at = 0 WHERE id = ?").bind(id).run();
      return json({ error: "Could not add the points. Try again." }, 500);
    }
    await rewLog(env, o.device, "buy", o.points, "Bought " + (o.pack_name || (o.points + " points")));
    return json({ ok: true });
  }
  if (b.action === "reject") {
    const note = String(b.note || "").trim().slice(0, 80);
    const u = await env.DB.prepare("UPDATE reward_order SET status = 'rejected', done_at = ?1, note = ?2 WHERE id = ?3 AND status = 'pending'").bind(t, note, id).run();
    if (!u.meta || u.meta.changes !== 1) return json({ error: "This order was already handled." }, 400);
    return json({ ok: true });
  }
  return json({ error: "bad action" }, 400);
}

// ---------------- admin: point sharing between users ----------------
async function adminTransferGet(env) {
  await ensureRewardTables(env);
  const o = await env.DB.prepare(
    "SELECT x.id AS id, x.points AS points, x.fee AS fee, x.status AS status, x.note AS note, x.created_at AS created_at, x.done_at AS done_at, " +
    "x.from_name AS from_name, x.to_name AS to_name, x.from_code AS from_code, x.to_code AS to_code, " +
    "substr(x.from_dev, 1, 10) AS from_dev, substr(x.to_dev, 1, 10) AS to_dev, fd.model AS from_model, td.model AS to_model, " +
    "CASE WHEN x.status = 'pending' THEN f.share_avatar ELSE '' END AS from_avatar, " +
    "CASE WHEN x.status = 'pending' THEN r.share_avatar ELSE '' END AS to_avatar " +
    "FROM reward_transfer x LEFT JOIN reward_dev f ON f.device = x.from_dev LEFT JOIN reward_dev r ON r.device = x.to_dev " +
    "LEFT JOIN devices fd ON fd.device = x.from_dev LEFT JOIN devices td ON td.device = x.to_dev " +
    "ORDER BY CASE x.status WHEN 'pending' THEN 0 ELSE 1 END, x.id DESC LIMIT 60"
  ).all();
  const st = await env.DB.prepare(
    "SELECT COALESCE(SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END), 0) AS pending, " +
    "COALESCE(SUM(CASE WHEN status = 'done' THEN 1 ELSE 0 END), 0) AS done, " +
    "COALESCE(SUM(CASE WHEN status = 'done' THEN points ELSE 0 END), 0) AS points, " +
    "COALESCE(SUM(CASE WHEN status = 'done' THEN fee ELSE 0 END), 0) AS fees FROM reward_transfer"
  ).first();
  return json({ transfers: o.results || [], stats: st, now: now() });
}

// approve: the points go to the receiver. reject: they go back to the sender. Each request is handled only once.
async function adminTransferAction(req, env) {
  const b = await req.json();
  await ensureRewardTables(env);
  const id = Number(b.id);
  if (!Number.isInteger(id) || id < 1) return json({ error: "bad request" }, 400);
  const x = await env.DB.prepare("SELECT * FROM reward_transfer WHERE id = ?").bind(id).first();
  if (!x) return json({ error: "Request not found" }, 404);
  const t = now();
  if (b.action === "approve") {
    if (await shareBanned(env, x.to_dev)) return json({ error: "The receiver is banned. Reject this request instead (the points go back to the sender)." }, 400);
    const u = await env.DB.prepare("UPDATE reward_transfer SET status = 'done', done_at = ?1 WHERE id = ?2 AND status = 'pending'").bind(t, id).run();
    if (!u.meta || u.meta.changes !== 1) return json({ error: "This request was already handled (or the sender undid it)." }, 400);
    try { await addPoints(env, x.to_dev, x.points); } catch (e) {
      await env.DB.prepare("UPDATE reward_transfer SET status = 'pending', done_at = 0 WHERE id = ?").bind(id).run();
      return json({ error: "Could not add the points. Try again." }, 500);
    }
    await rewLog(env, x.to_dev, "receive", x.points, "Received from " + (x.from_name || ("code " + x.from_code)));
    // the receiver's app shows: "<name> sent you N points" (the sender's service charge stays with the admin)
    await addNotice(env, x.to_dev, "receive", x.points, x.from_dev, x.from_name, x.from_code);
    return json({ ok: true });
  }
  if (b.action === "reject") {
    const note = String(b.note || "").trim().slice(0, 80);
    const u = await env.DB.prepare("UPDATE reward_transfer SET status = 'rejected', done_at = ?1, note = ?2 WHERE id = ?3 AND status = 'pending'").bind(t, note, id).run();
    if (!u.meta || u.meta.changes !== 1) return json({ error: "This request was already handled (or the sender undid it)." }, 400);
    const back = x.points + (x.fee || 0); // the service charge goes back too
    try { await addPoints(env, x.from_dev, back); } catch (e) {
      await env.DB.prepare("UPDATE reward_transfer SET status = 'pending', done_at = 0, note = '' WHERE id = ?").bind(id).run();
      return json({ error: "Could not give the points back. Try again." }, 500);
    }
    await rewLog(env, x.from_dev, "send_back", back, "Request rejected");
    return json({ ok: true });
  }
  return json({ error: "bad action" }, 400);
}

// ---------------- admin: promo codes ----------------
async function adminPromoGet(env) {
  await ensureRewardTables(env);
  const r = await env.DB.prepare(
    "SELECT code, points, max_uses, used, expires_at, active, created_at FROM reward_promo ORDER BY created_at DESC LIMIT 200"
  ).all();
  return json({ codes: r.results || [], now: now() });
}

async function adminPromoSave(req, env) {
  const b = await req.json();
  await ensureRewardTables(env);
  const code = String(b.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (code.length < 3 || code.length > 20) return json({ error: "Code must have 3 to 20 letters or numbers" }, 400);
  if (b.action === "delete") {
    await env.DB.prepare("DELETE FROM reward_promo WHERE code = ?").bind(code).run();
    return json({ ok: true });
  }
  if (b.action === "toggle") {
    await env.DB.prepare("UPDATE reward_promo SET active = 1 - active WHERE code = ?").bind(code).run();
    return json({ ok: true });
  }
  const pts = intIn(b.points, 1, NUM_MAX), mx = intIn(b.max_uses, 0, NUM_MAX), days = intIn(b.days, 0, NUM_MAX);
  if (pts === null) return json({ error: "Points must be 1 or more" }, 400);
  if (mx === null) return json({ error: "Uses must be 0 or more (0 = no limit)" }, 400);
  if (days === null) return json({ error: "Valid days must be 0 or more (0 = never ends)" }, 400);
  const t = now();
  try {
    await env.DB.prepare(
      "INSERT INTO reward_promo (code, points, max_uses, used, expires_at, active, created_at) VALUES (?1, ?2, ?3, 0, ?4, 1, ?5)"
    ).bind(code, pts, mx, days > 0 ? t + days * 86400 : 0, t).run();
  } catch (e) { return json({ error: "This code already exists. Delete it first or use another code." }, 400); }
  return json({ ok: true });
}

// ---------------- offers (shown in the app Settings, managed from the admin panel) ----------------
let offerTable = false;
async function ensureOfferTable(env) {
  if (offerTable) return;
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS offers (" +
    "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
    "title TEXT NOT NULL DEFAULT '', " +
    "details TEXT NOT NULL DEFAULT '', " +
    "badge TEXT NOT NULL DEFAULT '', " +        // small label like "50% OFF"
    "code TEXT NOT NULL DEFAULT '', " +         // optional code the user can copy
    "url TEXT NOT NULL DEFAULT '', " +          // optional link (opens in the in-app browser)
    "button TEXT NOT NULL DEFAULT '', " +
    "starts_at INTEGER NOT NULL DEFAULT 0, " +  // unix time, 0 = from now
    "ends_at INTEGER NOT NULL DEFAULT 0, " +    // unix time, 0 = never ends
    "sort INTEGER NOT NULL DEFAULT 0, " +       // smaller number = higher in the list
    "active INTEGER NOT NULL DEFAULT 1, " +
    "created_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
  offerTable = true;
}

// App: the offers that are ON and inside their dates
async function handleOffers(env) {
  await ensureOfferTable(env);
  const t = now();
  const r = await env.DB.prepare(
    "SELECT id, title, details, badge, code, url, button, ends_at FROM offers " +
    "WHERE active = 1 AND starts_at <= ?1 AND (ends_at = 0 OR ends_at > ?1) ORDER BY sort ASC, id DESC LIMIT 50"
  ).bind(t).all();
  return json({ offers: r.results || [], now: t });
}

async function adminOffersGet(env) {
  await ensureOfferTable(env);
  const r = await env.DB.prepare(
    "SELECT id, title, details, badge, code, url, button, starts_at, ends_at, sort, active, created_at FROM offers ORDER BY sort ASC, id DESC LIMIT 200"
  ).all();
  return json({ offers: r.results || [], now: now() });
}

async function adminOffersSave(req, env) {
  const b = await req.json();
  await ensureOfferTable(env);
  const id = parseInt(b.id, 10) || 0;
  if (b.action === "delete") {
    await env.DB.prepare("DELETE FROM offers WHERE id = ?").bind(id).run();
    return json({ ok: true });
  }
  if (b.action === "toggle") {
    await env.DB.prepare("UPDATE offers SET active = 1 - active WHERE id = ?").bind(id).run();
    return json({ ok: true });
  }
  if (b.action !== "add" && b.action !== "edit") return json({ error: "bad action" }, 400);
  const title = String(b.title || "").trim().slice(0, 80);
  const details = String(b.details || "").trim().slice(0, 1000);
  const badge = String(b.badge || "").trim().slice(0, 20);
  const code = String(b.code || "").trim().slice(0, 40);
  const button = String(b.button || "").trim().slice(0, 30);
  const url = String(b.url || "").trim().slice(0, 500);
  if (!title) return json({ error: "Type a title" }, 400);
  if (url && !/^https?:\/\//i.test(url)) return json({ error: "Link must start with http:// or https://" }, 400);
  const starts = Math.max(0, parseInt(b.starts_at, 10) || 0);
  const ends = Math.max(0, parseInt(b.ends_at, 10) || 0);
  if (ends && starts && ends <= starts) return json({ error: "End time must be after the start time" }, 400);
  const sort = Math.max(-1000000, Math.min(1000000, parseInt(b.sort, 10) || 0));
  if (b.action === "edit") {
    await env.DB.prepare(
      "UPDATE offers SET title=?1, details=?2, badge=?3, code=?4, url=?5, button=?6, starts_at=?7, ends_at=?8, sort=?9 WHERE id=?10"
    ).bind(title, details, badge, code, url, button, starts, ends, sort, id).run();
  } else {
    await env.DB.prepare(
      "INSERT INTO offers (title, details, badge, code, url, button, starts_at, ends_at, sort, active, created_at) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,1,?10)"
    ).bind(title, details, badge, code, url, button, starts, ends, sort, now()).run();
  }
  return json({ ok: true });
}

// ---------------- app update popup ----------------
// Created automatically on first use, so no manual SQL step is needed.
let updTable = false;
async function ensureUpdTable(env) {
  if (updTable) return;
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS app_update (" +
    "id INTEGER PRIMARY KEY CHECK (id = 1), " +
    "enabled INTEGER NOT NULL DEFAULT 0, " +
    "version_code INTEGER NOT NULL DEFAULT 0, " +
    "version_name TEXT NOT NULL DEFAULT '', " +
    "apk_url TEXT NOT NULL DEFAULT '', " +
    "notes TEXT NOT NULL DEFAULT '', " +
    "mandatory INTEGER NOT NULL DEFAULT 0, " +
    "interval_hours INTEGER NOT NULL DEFAULT 24, " +
    "show_after INTEGER NOT NULL DEFAULT 0, " +
    "updated_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
  // points a phone gets for installing the newest version (0 = no reward) and when this version number was first published
  try { await env.DB.prepare("ALTER TABLE app_update ADD COLUMN reward_points INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  try { await env.DB.prepare("ALTER TABLE app_update ADD COLUMN published_at INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  // from this app version code and above an update does NOT reset the notification permission (0 = reset after every update)
  try { await env.DB.prepare("ALTER TABLE app_update ADD COLUMN notif_reset_from INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  // one line per phone and version: the update points were given (so nobody gets them twice)
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS update_claim (device TEXT NOT NULL, version_code INTEGER NOT NULL, points INTEGER NOT NULL DEFAULT 0, " +
    "at INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (device, version_code))"
  ).run();
  // every version the admin gave update points for (so a phone that jumps over versions still gets the points of the newest one it reached)
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS update_reward_v (version_code INTEGER PRIMARY KEY, points INTEGER NOT NULL DEFAULT 0, " +
    "version_name TEXT NOT NULL DEFAULT '', published_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
  updTable = true;
}

async function updRow(env) {
  await ensureUpdTable(env);
  return await env.DB.prepare("SELECT * FROM app_update WHERE id = 1").first();
}

// App asks: is there a newer version, and how should the popup behave?
// Browser-friendly APK link: "Update now" opens the link in the browser, which cannot send the app token.
// So the Worker hands out a signed link that is valid for 1 hour (made with APP_TOKEN, only given to the app).
async function apkSig(env, code, exp) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.APP_TOKEN || ""),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode("apk:" + code + ":" + exp));
  return [...new Uint8Array(sig)].map((x) => x.toString(16).padStart(2, "0")).join("");
}

async function handleUpdate(env, origin, dev, appCode) {
  // A device with "updates blocked" (admin panel) is told there is nothing new: no popup, no APK link.
  // A TEST phone (admin panel) gets the update even when the global Popup is OFF, so a new build can be tried
  // on a few phones while everybody else stays blocked.
  let test = false;
  const cfg0 = await updRow(env);
  const nrf0 = cfg0 && cfg0.notif_reset_from > 0 ? cfg0.notif_reset_from : 0;
  // The SERVER decides per phone (by its device id + the app version code it reports) whether the notification
  // reset popup may be shown. skip = true -> the app never shows it. Sent with every answer, even when no update is on.
  let nrMode = 0;
  if (dev) {
    await ensureSchema(env);
    const row = await env.DB.prepare("SELECT no_update, test_update, notif_reset_mode FROM devices WHERE device = ?").bind(dev).first();
    nrMode = row ? (row.notif_reset_mode | 0) : 0;
    const skip0 = nrMode === 1 ? true : nrMode === 2 ? false : (nrf0 > 0 && appCode >= nrf0);
    var nrf = nrf0, nrSkip = skip0;
    if (row && row.no_update) return json({ enabled: false, notif_reset_from: nrf, notif_reset_skip: nrSkip });
    test = !!(row && row.test_update);
  } else { var nrf = nrf0, nrSkip = nrf0 > 0 && appCode >= nrf0; }
  const r = cfg0;
  if (!r || !r.version_code) return json({ enabled: false, notif_reset_from: nrf, notif_reset_skip: nrSkip });
  if (!test && (!r.enabled || now() < r.show_after)) return json({ enabled: false, notif_reset_from: nrf, notif_reset_skip: nrSkip });
  // No link typed in the admin panel -> use the APK that the build uploaded to this Worker's storage.
  let apk = r.apk_url;
  if (!apk) {
    const exp = now() + 3600;
    apk = origin + "/apk/" + r.version_code + "?exp=" + exp + "&sig=" + (await apkSig(env, r.version_code, exp));
  }
  // reward shown in the popup: only while this phone has not got it yet
  let reward = r.reward_points > 0 ? r.reward_points : 0;
  if (reward && dev) {
    const c = await env.DB.prepare("SELECT 1 AS x FROM update_claim WHERE device = ?1 AND version_code = ?2").bind(dev, r.version_code).first();
    if (c) reward = 0;
  }
  return json({
    enabled: true,
    reward_points: reward,
    notif_reset_from: nrf,
    notif_reset_skip: nrSkip,
    version_code: r.version_code,
    version_name: r.version_name,
    apk_url: apk,
    notes: r.notes,
    mandatory: !!r.mandatory,
    interval_hours: r.interval_hours,
    updated_at: r.updated_at || 0, // changes every time the admin saves: phones show the popup again at once
  });
}


async function adminUpdateSave(req, env) {
  await ensureUpdTable(env);
  const b = await req.json();
  const enabled = b.enabled ? 1 : 0;
  // Accept "5", " 5 ", "v5". Anything else (e.g. "V 0.00005" - that is a version NAME) is rejected with a clear message.
  const rawCode = String(b.version_code == null ? "" : b.version_code).trim();
  const m = /^v?\s*(\d{1,9})$/i.exec(rawCode);
  const code = m ? parseInt(m[1], 10) : 0;
  const name = String(b.version_name || "").trim().slice(0, 30);
  const url = String(b.apk_url || "").trim();
  const notes = String(b.notes || "").slice(0, 1500);
  const interval = INTERVALS.includes(Number(b.interval_hours)) ? Number(b.interval_hours) : 24;
  const after = Math.max(0, parseInt(b.show_after, 10) || 0);
  const reward = Math.min(100000, Math.max(0, Math.floor(Number(b.reward_points)) || 0));
  if (url && (!/^https:\/\/\S+$/.test(url) || url.length > 500)) return json({ error: "APK URL must be a direct https:// link" }, 400);
  if (rawCode && !m) {
    return json({ error: 'Version code must be a whole number like 5 (the GitHub Actions run number), not "' + rawCode.slice(0, 20) + '". Put names like V 0.00005 in the "Version name" box.' }, 400);
  }
  if (enabled && code < 1) return json({ error: "Enter the version code (a whole number, same as the new APK, e.g. 5)" }, 400);
  // "published_at" = the moment this version number was first saved. Only phones that already existed before it can get the update
  // points (a brand-new install, or a wiped phone, is not an update).
  const prev = await env.DB.prepare("SELECT version_code, published_at, updated_at FROM app_update WHERE id = 1").first();
  const t = now();
  const pub = prev && prev.version_code === code ? (prev.published_at || prev.updated_at || t) : t;
  await env.DB.prepare(
    "INSERT INTO app_update (id, enabled, version_code, version_name, apk_url, notes, mandatory, interval_hours, show_after, updated_at, reward_points, published_at) " +
    "VALUES (1, ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11) " +
    "ON CONFLICT(id) DO UPDATE SET enabled = ?1, version_code = ?2, version_name = ?3, apk_url = ?4, notes = ?5, " +
    "mandatory = ?6, interval_hours = ?7, show_after = ?8, updated_at = ?9, reward_points = ?10, published_at = ?11"
  ).bind(enabled, code, name, url, notes, b.mandatory ? 1 : 0, interval, after, t, reward, pub).run();
  if (code > 0) {
    await env.DB.prepare(
      "INSERT INTO update_reward_v (version_code, points, version_name, published_at) VALUES (?1, ?2, ?3, ?4) " +
      "ON CONFLICT(version_code) DO UPDATE SET points = ?2, version_name = ?3"
    ).bind(code, reward, name, pub).run();
  }
  return json({ ok: true });
}

// Admin: from which app version code on an update no longer resets the notification permission.
async function adminNotifResetSave(req, env) {
  await ensureUpdTable(env);
  const b = await req.json();
  const n = Math.max(0, Math.min(999999999, Math.floor(Number(b.from)) || 0));
  await env.DB.prepare("INSERT OR IGNORE INTO app_update (id) VALUES (1)").run();
  await env.DB.prepare("UPDATE app_update SET notif_reset_from = ?1 WHERE id = 1").bind(n).run();
  return json({ ok: true, from: n });
}

// ---------------- admin API ----------------
async function adminStats(env) {
  const t = now();
  await ensureSchema(env);
  const keys = await env.DB.prepare(
    "SELECT k.id, k.api_id, k.api_hash, k.active, k.fails, k.last_fail, " +
    "(SELECT COUNT(*) FROM devices d WHERE d.key_id = k.id) AS devices, " +
    "(SELECT COUNT(*) FROM devices d WHERE d.key_id = k.id AND d.last_seen > ?1) AS active24 " +
    "FROM keys k ORDER BY k.id"
  ).bind(t - 86400).all();
  const tot = await env.DB.prepare(
    "SELECT COUNT(*) AS total, " +
    "COALESCE(SUM(last_seen > ?1), 0) AS day, " +
    "COALESCE(SUM(activity = 'downloading' AND act_at > ?2), 0) AS dling, " +
    "COALESCE(SUM(downloads), 0) AS downloads, COALESCE(SUM(bytes), 0) AS bytes, " +
    "COALESCE(SUM(banned), 0) AS banned FROM devices"
  ).bind(t - 86400, t - 300).first();
  const devices = await env.DB.prepare(
    "SELECT device, key_id, model, app_ver, first_seen, last_seen, activity, act_at, downloads, bytes, banned, tg_user, no_update, test_update, notif_reset_mode, notif_on, notif_at, notif_ready, notif_why, vault_shot, app_shot " +
    "FROM devices ORDER BY last_seen DESC"
  ).all();
  return json({
    now: t,
    totals: tot,
    keys: keys.results.map((k) => ({
      id: k.id, api_id: k.api_id, hash: String(k.api_hash).slice(0, 4) + "****",
      active: k.active, devices: k.devices, active24: k.active24, fails: k.fails || 0, last_fail: k.last_fail || 0,
    })),
    devices: devices.results,
  });
}

async function adminKey(req, env) {
  const b = await req.json();
  if (b.action === "add") {
    const id = parseInt(b.api_id, 10);
    const hash = String(b.api_hash || "").trim();
    if (!id || hash.length < 16 || hash.length > 64) return json({ error: "bad api_id / api_hash" }, 400);
    await env.DB.prepare("INSERT INTO keys (api_id, api_hash) VALUES (?, ?)").bind(id, hash).run();
  } else if (b.action === "toggle") {
    await env.DB.prepare("UPDATE keys SET active = ? WHERE id = ?").bind(b.active ? 1 : 0, b.id).run();
  } else if (b.action === "delete") {
    await env.DB.prepare("DELETE FROM keys WHERE id = ?").bind(b.id).run();
  } else return json({ error: "bad action" }, 400);
  return json({ ok: true });
}

async function adminDevice(req, env) {
  const b = await req.json();
  if (b.action === "delete") {
    await env.DB.prepare("DELETE FROM devices WHERE device = ?").bind(String(b.device)).run();
    return json({ ok: true });
  }
  if (b.action === "notifreset") {
    const m = Number(b.mode);
    if (m !== 0 && m !== 1 && m !== 2) return json({ error: "bad mode" }, 400);
    const id = String(b.device || "").trim().slice(0, 100);
    if (!id) return json({ error: "type a device id" }, 400);
    await ensureSchema(env);
    const r = await env.DB.prepare("UPDATE devices SET notif_reset_mode = ? WHERE device = ?").bind(m, id).run();
    if (!r.meta || !r.meta.changes) return json({ error: "no phone with this device id" }, 404);
    return json({ ok: true });
  }
  if (b.action === "testupd") {
    await env.DB.prepare("UPDATE devices SET test_update = ? WHERE device = ?").bind(b.test_update ? 1 : 0, String(b.device)).run();
    return json({ ok: true });
  }
  if (b.action === "appshot") {
    const v = Number(b.value);
    if (v !== -1 && v !== 0 && v !== 1) return json({ error: "bad value" }, 400);
    await env.DB.prepare("UPDATE devices SET app_shot = ? WHERE device = ?").bind(v, String(b.device)).run();
    return json({ ok: true });
  }
  if (b.action === "vaultshot") {
    const v = Number(b.value);
    if (v !== -1 && v !== 0 && v !== 1) return json({ error: "bad value" }, 400);
    await env.DB.prepare("UPDATE devices SET vault_shot = ? WHERE device = ?").bind(v, String(b.device)).run();
    return json({ ok: true });
  }
  if (b.action === "noupd") {
    await env.DB.prepare("UPDATE devices SET no_update = ? WHERE device = ?").bind(b.no_update ? 1 : 0, String(b.device)).run();
    return json({ ok: true });
  }
  await env.DB.prepare("UPDATE devices SET banned = ? WHERE device = ?").bind(b.banned ? 1 : 0, String(b.device)).run();
  return json({ ok: true });
}

// Delete old APKs from R2. Keeps the newest build (keep) and the version currently set in the admin panel.
async function adminCleanup(req, env) {
  if (!env.APK) return json({ error: "APK storage is not set up" }, 503);
  let b = {};
  try { b = await req.json(); } catch (e) {}
  const keepNew = parseInt(b.keep, 10) || 0;
  const r = await updRow(env);
  const keep = new Set(["app-" + keepNew + ".apk"]);
  if (r && r.version_code) keep.add("app-" + r.version_code + ".apk");
  let deleted = 0, cursor;
  do {
    const l = await env.APK.list({ prefix: "app-", cursor });
    for (const o of l.objects) {
      if (!keep.has(o.key)) { await env.APK.delete(o.key); deleted++; }
    }
    cursor = l.truncated ? l.cursor : undefined;
  } while (cursor);
  return json({ ok: true, deleted });
}

// ---------------- Vault PIN reset ----------------
// A user who set a PIN for his locked files (Locked files in the app) and forgot it cannot reset it himself: he asks the
// admin. The admin approves (or makes a code for a user who called him), tells him the 6-digit code, the user types it in the
// app and the PIN is removed (the files stay). A code works once, for 24 hours, and dies after 5 wrong tries.
let vaultTables = false;
async function ensureVaultTables(env) {
  if (vaultTables) return;
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS vault_reset (" +
    "device TEXT PRIMARY KEY, " +
    "status TEXT NOT NULL DEFAULT 'pending', " + // pending = waiting for the admin, approved = a code was made
    "requested_at INTEGER NOT NULL DEFAULT 0, " +
    "code TEXT NOT NULL DEFAULT '', " +
    "code_exp INTEGER NOT NULL DEFAULT 0, " +
    "fails INTEGER NOT NULL DEFAULT 0)"
  ).run();
  vaultTables = true;
}

const VAULT_CODE_SEC = 24 * 3600;
const VAULT_MAX_FAILS = 5;

function vaultCode() {
  const u = new Uint32Array(1);
  crypto.getRandomValues(u);
  return String(100000 + (u[0] % 900000));
}

// ---- MovieDen Private: may this phone take screenshots / record the screen? (admin panel > Rewards > Vault) ----
let vaultCfgTable = false;
async function ensureVaultCfg(env) {
  if (vaultCfgTable) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS vault_cfg (k TEXT PRIMARY KEY, v TEXT NOT NULL DEFAULT '')").run();
  vaultCfgTable = true;
}
async function vaultShotGlobal(env) {
  await ensureVaultCfg(env);
  const r = await env.DB.prepare("SELECT v FROM vault_cfg WHERE k = 'shot'").first();
  return !!r && r.v === "1"; // default: blocked
}
// a phone's own setting (1 / 0) wins over the global switch
async function vaultShotAllowed(env, dev) {
  try {
    await ensureSchema(env);
    const r = await env.DB.prepare("SELECT vault_shot FROM devices WHERE device = ?1").bind(dev).first();
    if (r && (r.vault_shot === 0 || r.vault_shot === 1)) return r.vault_shot === 1;
  } catch (e) {}
  return vaultShotGlobal(env);
}

// ---- Facebook downloader (yt-dlp) update for ALL phones (admin panel > Facebook) ----
// "Update everyone" raises fb_ver. Every phone compares it with the number it has already installed and updates itself once.
async function fbCfgGet(env) {
  await ensureVaultCfg(env);
  const rs = await env.DB.prepare("SELECT k, v FROM vault_cfg WHERE k IN ('fb_ver', 'fb_channel', 'fb_at', 'fb_wifi')").all();
  const m = {};
  for (const r of (rs.results || [])) m[r.k] = r.v;
  const ch = m.fb_channel === "nightly" || m.fb_channel === "master" ? m.fb_channel : "stable";
  return { ver: parseInt(m.fb_ver || "0", 10) || 0, channel: ch, at: parseInt(m.fb_at || "0", 10) || 0, wifi: m.fb_wifi === "1" };
}
async function fbCfgSet(env, k, v) {
  await ensureVaultCfg(env);
  await env.DB.prepare("INSERT INTO vault_cfg (k, v) VALUES (?1, ?2) ON CONFLICT(k) DO UPDATE SET v = ?2").bind(k, String(v)).run();
}
// the app: GET /fb/config  ->  { ver, channel, wifi }      POST /fb/done { ver }  ->  this phone installed that push
async function handleFb(req, env, dev, action) {
  if (action === "config" && req.method === "GET") {
    const c = await fbCfgGet(env);
    return json({ ver: c.ver, channel: c.channel, wifi: c.wifi });
  }
  if (action === "done" && req.method === "POST") {
    let b = {};
    try { b = await req.json(); } catch (e) {}
    const v = parseInt(b.ver, 10);
    if (!(v >= 0)) return json({ error: "bad version" }, 400);
    await ensureSchema(env);
    await env.DB.prepare("UPDATE devices SET fb_ver = ?1 WHERE device = ?2").bind(v, dev).run();
    return json({ ok: true });
  }
  return json({ error: "not found" }, 404);
}
async function adminFb(req, env) {
  if (req.method === "POST") {
    let b = {};
    try { b = await req.json(); } catch (e) {}
    const ch = b.channel === "nightly" || b.channel === "master" ? b.channel : "stable";
    await fbCfgSet(env, "fb_channel", ch);
    await fbCfgSet(env, "fb_wifi", b.wifi ? "1" : "0");
    if (b.action === "push") {
      const c = await fbCfgGet(env);
      await fbCfgSet(env, "fb_ver", c.ver + 1);
      await fbCfgSet(env, "fb_at", now());
    }
  }
  await ensureSchema(env);
  const c = await fbCfgGet(env);
  const t = await env.DB.prepare(
    "SELECT COUNT(*) AS total, SUM(CASE WHEN fb_ver >= ?1 THEN 1 ELSE 0 END) AS done, SUM(CASE WHEN last_seen > ?2 THEN 1 ELSE 0 END) AS active FROM devices WHERE banned = 0"
  ).bind(c.ver, now() - 86400).first();
  return json({ ver: c.ver, channel: c.channel, wifi: c.wifi, at: c.at, total: (t && t.total) || 0, done: (t && t.done) || 0, active: (t && t.active) || 0, now: now() });
}

// ---- the WHOLE app: may this phone take screenshots / record the screen? (admin panel > Vault > "App: screenshots") ----
async function appShotGlobalBlock(env) {
  await ensureVaultCfg(env);
  const r = await env.DB.prepare("SELECT v FROM vault_cfg WHERE k = 'app_block'").first();
  return !!r && r.v === "1"; // default: screenshots are allowed in the app (until the admin turns the block ON)
}
// a phone's own setting (1 / 0) wins over the global switch
async function appShotAllowed(env, dev) {
  try {
    await ensureSchema(env);
    const r = await env.DB.prepare("SELECT app_shot FROM devices WHERE device = ?1").bind(dev).first();
    if (r && (r.app_shot === 0 || r.app_shot === 1)) return r.app_shot === 1;
  } catch (e) {}
  return !(await appShotGlobalBlock(env));
}

async function adminAppShot(req, env) {
  if (req.method === "POST") {
    let b = {};
    try { b = await req.json(); } catch (e) {}
    await ensureVaultCfg(env);
    await env.DB.prepare("INSERT INTO vault_cfg (k, v) VALUES ('app_block', ?1) ON CONFLICT(k) DO UPDATE SET v = ?1").bind(b.block ? "1" : "0").run();
    return json({ ok: true });
  }
  return json({ block: await appShotGlobalBlock(env) });
}

async function adminVaultPolicy(req, env) {
  if (req.method === "POST") {
    let b = {};
    try { b = await req.json(); } catch (e) {}
    await ensureVaultCfg(env);
    await env.DB.prepare("INSERT INTO vault_cfg (k, v) VALUES ('shot', ?1) ON CONFLICT(k) DO UPDATE SET v = ?1").bind(b.allow ? "1" : "0").run();
    return json({ ok: true });
  }
  return json({ allow: await vaultShotGlobal(env) });
}

// the app: /vault/request (POST), /vault/status (GET), /vault/verify (POST {code}), /vault/policy (GET)
async function handleVault(req, env, dev, action) {
  if (action === "policy" && req.method === "GET") {
    return json({ screenshot: await vaultShotAllowed(env, dev), app_screenshot: await appShotAllowed(env, dev) });
  }
  await ensureVaultTables(env);
  const t = now();
  const row = await env.DB.prepare("SELECT status, code, code_exp, fails FROM vault_reset WHERE device = ?1").bind(dev).first();
  const live = row && row.status === "approved" && row.code_exp > t;
  if (action === "status" && req.method === "GET") {
    return json({ status: !row ? "none" : row.status === "approved" ? (live ? "approved" : "expired") : "pending", id: dev.slice(0, 10) });
  }
  if (action === "request" && req.method === "POST") {
    // a code that is still valid stays; asking again does not cancel it
    if (!live) {
      await env.DB.prepare(
        "INSERT INTO vault_reset (device, status, requested_at, code, code_exp, fails) VALUES (?1, 'pending', ?2, '', 0, 0) " +
        "ON CONFLICT(device) DO UPDATE SET status = 'pending', requested_at = ?2, code = '', code_exp = 0, fails = 0"
      ).bind(dev, t).run();
    }
    return json({ ok: true, status: live ? "approved" : "pending", id: dev.slice(0, 10) });
  }
  if (action === "verify" && req.method === "POST") {
    let b = {};
    try { b = await req.json(); } catch (e) {}
    const code = String(b.code || "").replace(/[^0-9]/g, "").slice(0, 6);
    if (!live) return json({ error: "There is no valid code. Ask the admin for a reset code." }, 400);
    if (row.fails >= VAULT_MAX_FAILS) {
      await env.DB.prepare("DELETE FROM vault_reset WHERE device = ?1").bind(dev).run();
      return json({ error: "Too many wrong codes. Ask the admin again." }, 429);
    }
    if (!same(code, row.code)) {
      const f = row.fails + 1;
      if (f >= VAULT_MAX_FAILS) await env.DB.prepare("DELETE FROM vault_reset WHERE device = ?1").bind(dev).run();
      else await env.DB.prepare("UPDATE vault_reset SET fails = ?2 WHERE device = ?1").bind(dev, f).run();
      return json({ error: f >= VAULT_MAX_FAILS ? "Too many wrong codes. Ask the admin again." : "Wrong code.", left: Math.max(0, VAULT_MAX_FAILS - f) }, 400);
    }
    await env.DB.prepare("DELETE FROM vault_reset WHERE device = ?1").bind(dev).run(); // one use only
    return json({ ok: true });
  }
  return json({ error: "not found" }, 404);
}

async function adminVaultGet(env) {
  await ensureVaultTables(env);
  await ensureRewardTables(env);
  const r = await env.DB.prepare(
    "SELECT v.device AS device, v.status AS status, v.requested_at AS requested_at, v.code AS code, v.code_exp AS code_exp, " +
    "r.share_name AS name, r.share_code AS ucode, d.model AS model " +
    "FROM vault_reset v LEFT JOIN reward_dev r ON r.device = v.device LEFT JOIN devices d ON d.device = v.device " +
    "ORDER BY CASE v.status WHEN 'pending' THEN 0 ELSE 1 END, v.requested_at DESC LIMIT 100"
  ).all();
  const t = now();
  return json({
    now: t,
    requests: (r.results || []).map((x) => ({
      id: String(x.device).slice(0, 10), name: x.name || "", user_code: x.ucode || "", model: x.model || "",
      status: x.status === "approved" ? (x.code_exp > t ? "approved" : "expired") : "pending",
      requested_at: x.requested_at, code: x.status === "approved" && x.code_exp > t ? x.code : "", code_exp: x.code_exp,
    })),
  });
}

// action: "approve" (a waiting request, by id), "create" (a user who called: 4-digit code or id), "deny" (delete the request)
async function adminVaultAction(req, env) {
  const b = await req.json();
  await ensureVaultTables(env);
  await ensureRewardTables(env);
  let device = "";
  if (b.action === "create") {
    const list = await findUsers(env, b.user);
    if (list === null) return json({ error: "Type the 4-digit code, or at least 6 letters of the user id." }, 400);
    if (!list.length) return json({ error: "No user found." }, 404);
    if (list.length > 1) return json({ error: "More than one user matches. Use the 4-digit code." }, 400);
    device = list[0].device;
  } else if (b.action === "approve" || b.action === "deny") {
    const id = String(b.id || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
    if (id.length < 6) return json({ error: "bad id" }, 400);
    const rows = (await env.DB.prepare("SELECT device FROM vault_reset WHERE substr(device, 1, length(?1)) = ?1 LIMIT 2").bind(id).all()).results || [];
    if (rows.length !== 1) return json({ error: rows.length ? "More than one request matches." : "This request is gone." }, 404);
    device = rows[0].device;
  } else {
    return json({ error: "bad action" }, 400);
  }
  if (b.action === "deny") {
    await env.DB.prepare("DELETE FROM vault_reset WHERE device = ?1").bind(device).run();
    return json({ ok: true });
  }
  const code = vaultCode();
  const t = now();
  await env.DB.prepare(
    "INSERT INTO vault_reset (device, status, requested_at, code, code_exp, fails) VALUES (?1, 'approved', ?2, ?3, ?4, 0) " +
    "ON CONFLICT(device) DO UPDATE SET status = 'approved', code = ?3, code_exp = ?4, fails = 0"
  ).bind(device, t, code, t + VAULT_CODE_SEC).run();
  return json({ ok: true, code, hours: VAULT_CODE_SEC / 3600 });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const p = url.pathname;

    // A phone the admin removed from its backup account is refused everywhere (410), except the backup calls themselves.
    if (p === "/push-hook" && req.method === "POST") return handlePushHook(req, env);
    if (!p.startsWith("/admin") && !p.startsWith("/backup/") && !p.startsWith("/apk/")) {
      const gone = await instGone(req, env);
      if (gone) return gone;
    }
    if (p.startsWith("/backup/")) {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleBackup(req, env, dev, p.slice(8), req.headers.get("CF-Connecting-IP") || "");
    }

    if (p === "/key" && req.method === "GET") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleKey(req, env, dev);
    }
    if (p === "/bot" && req.method === "GET") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleBot(req, env, dev);
    }
    if (p === "/resolve" && req.method === "GET") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleResolve(env, dev, url.searchParams.get("v") || "", url.searchParams.get("preview") === "1");
    }
    if (p === "/fb/config" || p === "/fb/done") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleFb(req, env, dev, p.slice(4));
    }
    if (p === "/notice" && req.method === "GET") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleNotice(env, dev);
    }
    if (p === "/push" && req.method === "GET") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handlePush(env, dev, parseInt(url.searchParams.get("since") || "0", 10) || 0);
    }
    if (p === "/push-ack" && req.method === "POST") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handlePushAck(req, env, dev);
    }
    if (p === "/offers" && req.method === "GET") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleOffers(env);
    }
    if (p === "/ads" && req.method === "GET") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleAds(env);
    }
    if (p === "/reward" && req.method === "GET") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleReward(req, env, dev, "state");
    }
    if (p.startsWith("/reward/") && req.method === "POST") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleReward(req, env, dev, p.slice(8));
    }
    if (p === "/update" && req.method === "GET") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      await noteNotif(req, env, dev);
      return handleUpdate(env, url.origin, dev, parseInt(req.headers.get("X-Code") || "0", 10) || 0);
    }
    if (p.startsWith("/apk/") && req.method === "GET") { // APK stored by the build (private repo: no GitHub link needed)
      const code = parseInt(p.slice(5), 10);
      // allowed: the app (token header) OR a browser with a valid signed link from /update
      let allowed = !!appAuth(req, env);
      if (!allowed && env.APP_TOKEN) {
        const exp = parseInt(url.searchParams.get("exp") || "0", 10);
        const sig = url.searchParams.get("sig") || "";
        allowed = exp > now() && code > 0 && same(sig, await apkSig(env, code, exp));
      }
      if (!allowed) return json({ error: "forbidden" }, 403);
      if (!env.APK) return json({ error: "APK storage is not set up" }, 503);
      if (!(code > 0)) return json({ error: "bad version" }, 400);
      const obj = await env.APK.get("app-" + code + ".apk");
      if (!obj) return json({ error: "APK not uploaded for this version code" }, 404);
      return new Response(obj.body, {
        headers: {
          "content-type": "application/vnd.android.package-archive",
          "content-disposition": 'attachment; filename="MovieDen-' + code + '.apk"',
          "content-length": String(obj.size),
          "cache-control": "no-store",
        },
      });
    }
    if (p === "/ping" && req.method === "POST") {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handlePing(req, env, dev);
    }
    if (p.startsWith("/mv/")) { // movie rating, reactions and comments (community.js)
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleMv(req, env, dev, p.slice(4), url);
    }
    if (p === "/crash" && req.method === "POST") { // app crash report (community.js)
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleCrash(req, env, dev);
    }
    if (p.startsWith("/vault/")) {
      const dev = appAuth(req, env);
      if (!dev) return json({ error: "forbidden" }, 403);
      return handleVault(req, env, dev, p.slice(7));
    }

    if (p === "/admin/login" && req.method === "POST") return adminLogin(req, env);
    if (p === "/admin/logout" && req.method === "POST") return adminLogout();
    if (p === "/admin") {
      const page = (await adminOk(req, env)) ? ADMIN_HTML : LOGIN_HTML;
      return new Response(page, {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
      });
    }
    if (p.startsWith("/admin/api/")) {
      if (!(await adminOk(req, env, p === "/admin/api/cleanup"))) return login();
      if (req.headers.get("X-Admin") !== "1") return json({ error: "forbidden" }, 403);
      if (p === "/admin/api/stats" && req.method === "GET") return adminStats(env);
      if (p === "/admin/api/key" && req.method === "POST") return adminKey(req, env);
      if (p === "/admin/api/device" && req.method === "POST") return adminDevice(req, env);
      if (p === "/admin/api/vault-policy") return adminVaultPolicy(req, env);
      if (p === "/admin/api/app-shot") return adminAppShot(req, env);
      if (p === "/admin/api/fb") return adminFb(req, env);
      if (p === "/admin/api/update" && req.method === "GET") return json((await updRow(env)) || {});
      if (p === "/admin/api/update" && req.method === "POST") return autoAfter(env, () => adminUpdateSave(req, env));
      if (p === "/admin/api/notif-reset" && req.method === "POST") return adminNotifResetSave(req, env);
      if (p === "/admin/api/cleanup" && req.method === "POST") return adminCleanup(req, env);
      if (p === "/admin/api/ads" && req.method === "GET") return adminAdsGet(env);
      if (p === "/admin/api/ads" && req.method === "POST") return adminAdsSave(req, env);
      if (p === "/admin/api/reward" && req.method === "GET") return adminRewardGet(env);
      if (p === "/admin/api/reward" && req.method === "POST") return autoPacks(env, "app_reward", () => adminRewardSave(req, env));
      if (p === "/admin/api/myoffer" && req.method === "POST") return autoPacks(env, "app_reward", () => adminMyOfferSave(req, env));
      if (p === "/admin/api/reward-log" && req.method === "GET") return adminRewardLog(req, env);
      if (p === "/admin/api/coupon-cancel" && req.method === "POST") return adminCouponCancel(req, env);
      if (p === "/admin/api/sell" && req.method === "GET") return adminSellGet(env);
      if (p === "/admin/api/promo" && req.method === "GET") return adminPromoGet(env);
      if (p === "/admin/api/promo" && req.method === "POST") return adminPromoSave(req, env);
      if (p === "/admin/api/sell" && req.method === "POST") return autoPacks(env, "reward_sell", () => adminSellSave(req, env));
      if (p === "/admin/api/sell-order" && req.method === "POST") return adminSellOrder(req, env);
      if (p === "/admin/api/transfers" && req.method === "GET") return adminTransferGet(env);
      if (p === "/admin/api/transfer-action" && req.method === "POST") return adminTransferAction(req, env);
      if (p === "/admin/api/user-find" && req.method === "GET") return adminUserFind(req, env);
      if (p === "/admin/api/vault-reset" && req.method === "GET") return adminVaultGet(env);
      if (p === "/admin/api/vault-reset" && req.method === "POST") return adminVaultAction(req, env);
      if (p === "/admin/api/user-points" && req.method === "POST") return adminUserPoints(req, env);
      if (p === "/admin/api/clear-history" && req.method === "POST") return adminClearHistory(req, env);
      if (p === "/admin/api/backup-avatars" && req.method === "GET") return adminBackupAvatars(req, env);
      if (p === "/admin/api/backup" && req.method === "GET") return adminBackupGet(env);
      if (p === "/admin/api/backup" && req.method === "POST") return adminBackupPost(req, env);
      if (p === "/admin/api/offers" && req.method === "GET") return adminOffersGet(env);
      if (p === "/admin/api/offers" && req.method === "POST") return adminOffersSave(req, env);
      if (p === "/admin/api/push" && req.method === "GET") return adminPushGet(env);
      if (p === "/admin/api/push-auto" && req.method === "GET") return json(await autoCfg(env));
      if (p === "/admin/api/push-auto" && req.method === "POST") return adminAutoSave(req, env);
      if (p === "/admin/api/push-who" && req.method === "GET") return adminPushWho(req, env);
      if (p === "/admin/api/push" && req.method === "POST") return adminPushPost(req, env);
      if (p === "/admin/api/notice" && req.method === "GET") return json((await noticeRow(env)) || {});
      if (p === "/admin/api/notice" && req.method === "POST") return adminNoticeSave(req, env);
      if (p === "/admin/api/reviews" && req.method === "GET") return adminReviewsGet(env);
      if (p === "/admin/api/reviews" && req.method === "POST") return adminReviewsPost(req, env);
      if (p === "/admin/api/crashes" && req.method === "GET") return adminCrashesGet(env);
      if (p === "/admin/api/crashes" && req.method === "POST") return adminCrashesPost(req, env);
    }
    return json({ error: "not found" }, 404);
  },
};
