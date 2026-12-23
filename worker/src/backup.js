// Backup & restore (phone number / email) + device limit.
//
// How it works
//  * Every phone has an "install id" (X-Inst header, made from ANDROID_ID: a factory reset changes it) and a "data id"
//    (X-Device header: the key of the points / coupons / history rows on this server).
//  * A person links a phone number or an email to the data id of the phone (POST /backup/link). That makes one account.
//  * On a new phone / after a reset the person types the same number or email (POST /backup/restore): the server gives back
//    the account's data id. The app switches to it, so all points, coupons, referrals, check-in streak ... are back at once,
//    and the app settings / history saved by /backup/sync are put back on the phone.
//  * Every phone that is linked to an account is a row in bk_inst. The admin can remove a phone (it is logged out of the
//    account), delete it, or set how many phones one account may have (global default + a limit per account).
//  * The profile (name + small picture) is saved with the account (bk_account.name / avatar) so the admin can see who is who.
//    The app sends it with /backup/link and again with every automatic /backup/sync.
// All tables are created by the worker itself (no manual SQL).

const json = (o, s = 200) =>
  new Response(JSON.stringify(o), {
    status: s,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
const now = () => Math.floor(Date.now() / 1000);

const MAX_BLOB = 700000; // characters of the saved app data (history, watch progress, settings)

let ready = false;
export async function ensureBackup(env) {
  if (ready) return;
  await env.DB.batch([
    env.DB.prepare(
      "CREATE TABLE IF NOT EXISTS bk_account (" +
      "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
      "kind TEXT NOT NULL, " +                          // 'phone' | 'email'
      "contact TEXT NOT NULL UNIQUE, " +                // normalised number / lower-case email
      "data_dev TEXT NOT NULL, " +                      // the data id (devices.device / reward_dev.device) of this account
      "created_at INTEGER NOT NULL DEFAULT 0, " +
      "last_restore INTEGER NOT NULL DEFAULT 0, " +
      "dev_limit INTEGER NOT NULL DEFAULT -1)"          // -1 = use the global limit, 0 = unlimited, N = this account may use N phones
    ),
    env.DB.prepare(
      "CREATE TABLE IF NOT EXISTS bk_inst (" +
      "inst TEXT PRIMARY KEY, " +
      "account_id INTEGER NOT NULL, " +
      "model TEXT NOT NULL DEFAULT '', " +
      "app_ver TEXT NOT NULL DEFAULT '', " +
      "first_seen INTEGER NOT NULL DEFAULT 0, " +
      "last_seen INTEGER NOT NULL DEFAULT 0, " +
      "revoked INTEGER NOT NULL DEFAULT 0)"             // 1 = removed by the admin / by the device limit
    ),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_bk_inst_acc ON bk_inst(account_id)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_bk_acc_dev ON bk_account(data_dev)"),
    env.DB.prepare(
      "CREATE TABLE IF NOT EXISTS bk_data (" +
      "account_id INTEGER PRIMARY KEY, json TEXT NOT NULL DEFAULT '', size INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL DEFAULT 0)"
    ),
    env.DB.prepare(
      "CREATE TABLE IF NOT EXISTS bk_settings (" +
      "id INTEGER PRIMARY KEY CHECK (id = 1), " +
      "enabled INTEGER NOT NULL DEFAULT 1, " +
      "force_prompt INTEGER NOT NULL DEFAULT 0, " +     // 1 = the app cannot be used until a number / email is given
      "device_limit INTEGER NOT NULL DEFAULT 2, " +     // phones per account (0 = unlimited)
      "limit_action TEXT NOT NULL DEFAULT 'block')"     // 'block' = refuse the new phone, 'replace' = remove the oldest phone
    ),
    env.DB.prepare("INSERT OR IGNORE INTO bk_settings (id) VALUES (1)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS bk_try (k TEXT PRIMARY KEY, day INTEGER NOT NULL DEFAULT 0, n INTEGER NOT NULL DEFAULT 0)"),
  ]);
  // profile columns (older databases have bk_account without them): add only what is missing
  let have = null;
  try {
    const r = await env.DB.prepare("SELECT name FROM pragma_table_info('bk_account')").all();
    have = new Set((r.results || []).map((x) => x.name));
  } catch (e) {}
  for (const [c, q] of [
    ["name", "ALTER TABLE bk_account ADD COLUMN name TEXT NOT NULL DEFAULT ''"],
    ["avatar", "ALTER TABLE bk_account ADD COLUMN avatar TEXT NOT NULL DEFAULT ''"],
  ]) {
    if (have && have.has(c)) continue;
    try { await env.DB.prepare(q).run(); } catch (e) {}
  }
  ready = true;
}

async function getSettings(env) {
  const r = (await env.DB.prepare("SELECT enabled, force_prompt, device_limit, limit_action FROM bk_settings WHERE id = 1").first()) || {};
  return {
    enabled: r.enabled === 0 ? 0 : 1,
    force: r.force_prompt ? 1 : 0,
    device_limit: Number.isInteger(r.device_limit) ? r.device_limit : 2,
    limit_action: r.limit_action === "replace" ? "replace" : "block",
  };
}

// ---------- contact (phone number / email) ----------
export function normContact(raw) {
  let s = String(raw == null ? "" : raw).trim();
  if (!s) return null;
  if (s.indexOf("@") >= 0) {
    s = s.toLowerCase();
    if (s.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return null;
    return { kind: "email", value: s };
  }
  let plus = s.charAt(0) === "+";
  let d = s.replace(/[^0-9]/g, "");
  if (!plus && d.indexOf("00") === 0) { d = d.slice(2); plus = true; }
  // Bangladesh: 01XXXXXXXXX and 8801XXXXXXXXX are the same number as +8801XXXXXXXXX
  if (!plus && d.length === 11 && d.indexOf("01") === 0) { d = "880" + d.slice(1); plus = true; }
  else if (!plus && d.length === 13 && d.indexOf("880") === 0) plus = true;
  if (d.length < 8 || d.length > 15) return null;
  return { kind: "phone", value: (plus ? "+" : "") + d };
}

export function maskContact(kind, v) {
  v = String(v || "");
  if (kind === "email") {
    const at = v.indexOf("@");
    if (at < 1) return "***";
    return v.charAt(0) + "***" + v.slice(at);
  }
  if (v.length <= 6) return "***";
  return v.slice(0, 4) + "****" + v.slice(-2);
}

// ---------- profile (name + small picture) ----------
function cleanName(v) {
  return String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 40);
}
// the app sends a 96 px JPEG as base64 text (about 3-8 KB); anything else is ignored
function cleanAvatar(v) {
  const a = typeof v === "string" ? v : "";
  if (!a || a.length > 40000 || !/^[A-Za-z0-9+/=]+$/.test(a)) return "";
  return a;
}

// ---------- small helpers ----------
const instOf = (req, dev) => (req.headers.get("X-Inst") || "").slice(0, 100) || dev;

// Too many tries per day from one phone / one IP: slows down guessing of numbers and emails.
async function tryOk(env, key, max) {
  const day = Math.floor(now() / 86400);
  const r = await env.DB.prepare("SELECT day, n FROM bk_try WHERE k = ?").bind(key).first();
  if (r && r.day === day && r.n >= max) return false;
  await env.DB.prepare(
    "INSERT INTO bk_try (k, day, n) VALUES (?1, ?2, 1) " +
    "ON CONFLICT(k) DO UPDATE SET n = CASE WHEN day = ?2 THEN n + 1 ELSE 1 END, day = ?2"
  ).bind(key, day).run();
  return true;
}

// Used by index.js for EVERY app request: a phone that the admin removed from its account gets 410 "device_removed".
// The app then goes back to a fresh anonymous id (see Backup.kt). Old apps (no X-Inst header) are not checked.
export async function instGone(req, env) {
  const inst = (req.headers.get("X-Inst") || "").slice(0, 100);
  if (!inst) return null;
  try {
    await ensureBackup(env);
    const r = await env.DB.prepare("SELECT revoked FROM bk_inst WHERE inst = ?").bind(inst).first();
    if (r && r.revoked) return json({ error: "device_removed" }, 410);
  } catch (e) {}
  return null;
}

function parseBlob(text) {
  try {
    const b = JSON.parse(text || "");
    return b && typeof b === "object" ? b : null;
  } catch (e) { return null; }
}
function prefVal(b, file, key) {
  try { const v = b.prefs[file][key]; return Array.isArray(v) ? v[1] : null; } catch (e) { return null; }
}

// ---------- app endpoints ----------
export async function handleBackup(req, env, dev, sub, ip) {
  await ensureBackup(env);
  const st = await getSettings(env);
  const inst = instOf(req, dev);
  const t = now();
  const model = (req.headers.get("X-Model") || "").slice(0, 60);
  const ver = (req.headers.get("X-Ver") || "").slice(0, 20);

  const mine = await env.DB.prepare("SELECT b.account_id, b.revoked, a.kind, a.contact, a.data_dev FROM bk_inst b LEFT JOIN bk_account a ON a.id = b.account_id WHERE b.inst = ?").bind(inst).first();

  if (sub === "status" && req.method === "GET") {
    const out = { enabled: st.enabled, force: st.force, linked: false, removed: false };
    if (mine && mine.revoked) out.removed = true;
    else if (mine && mine.account_id && mine.contact) {
      out.linked = true;
      out.kind = mine.kind;
      out.contact = maskContact(mine.kind, mine.contact);
      out.data_dev = mine.data_dev;
      const d = await env.DB.prepare("SELECT updated_at FROM bk_data WHERE account_id = ?").bind(mine.account_id).first();
      out.updated_at = d ? d.updated_at : 0;
      await env.DB.prepare("UPDATE bk_inst SET last_seen = ?1, model = ?2, app_ver = ?3 WHERE inst = ?4").bind(t, model, ver, inst).run();
    } else if (mine && !mine.contact) {
      // the account was deleted by the admin: forget this phone's link
      await env.DB.prepare("DELETE FROM bk_inst WHERE inst = ?").bind(inst).run();
    }
    return json(out);
  }

  const dv = await env.DB.prepare("SELECT banned FROM devices WHERE device = ?").bind(dev).first();
  if (dv && dv.banned) return json({ error: "banned" }, 403);
  if (!st.enabled) return json({ error: "off" }, 403);

  // ----- data: the saved history / progress / settings of the account this phone belongs to -----
  if (sub === "data" && req.method === "GET") {
    if (!mine || !mine.account_id || !mine.contact) return json({ error: "not_linked" }, 404);
    if (mine.revoked) return json({ error: "device_removed" }, 410);
    const d = await env.DB.prepare("SELECT json, updated_at FROM bk_data WHERE account_id = ?").bind(mine.account_id).first();
    return json({ ok: true, data: d && d.json ? d.json : null, updated_at: d ? d.updated_at : 0 });
  }

  // ----- devices: the phones of the account this phone belongs to (the person sees them in Settings) -----
  if (sub === "devices" && req.method === "GET") {
    if (!mine || !mine.account_id || !mine.contact) return json({ error: "not_linked" }, 404);
    if (mine.revoked) return json({ error: "device_removed" }, 410);
    await env.DB.prepare("UPDATE bk_inst SET last_seen = ?1, model = ?2, app_ver = ?3 WHERE inst = ?4").bind(t, model, ver, inst).run();
    const rows = ((await env.DB.prepare(
      "SELECT inst, model, app_ver, first_seen, last_seen FROM bk_inst WHERE account_id = ? AND revoked = 0 ORDER BY last_seen DESC"
    ).bind(mine.account_id).all()).results) || [];
    // only the account holder (same backup) sees this list; the id is sent back to remove a phone
    return json({
      ok: true, now: t,
      devices: rows.map((x) => ({ id: x.inst, model: x.model, app_ver: x.app_ver, first_seen: x.first_seen, last_seen: x.last_seen, current: x.inst === inst })),
    });
  }

  let body = {};
  try { body = await req.json(); } catch (e) {}

  // ----- remove_device: log ANOTHER phone of this account out (it gets 410 on its next call and becomes a new empty user) -----
  if (sub === "remove_device" && req.method === "POST") {
    if (!mine || !mine.account_id || !mine.contact) return json({ error: "not_linked" }, 404);
    if (mine.revoked) return json({ error: "device_removed" }, 410);
    const target = String(body.id || "").slice(0, 100);
    if (!target) return json({ error: "bad_id" }, 400);
    if (target === inst) return json({ error: "self" }, 400); // this phone cannot log itself out here
    const r = await env.DB.prepare("UPDATE bk_inst SET revoked = 1 WHERE inst = ?1 AND account_id = ?2 AND revoked = 0").bind(target, mine.account_id).run();
    const n = (r && r.meta && r.meta.changes) || 0;
    if (!n) return json({ error: "not_found" }, 404);
    return json({ ok: true });
  }

  // ----- link: make a backup account for this phone -----
  if (sub === "link" && req.method === "POST") {
    const c = normContact(body.contact);
    if (!c) return json({ error: "bad_contact" }, 400);
    if (!(await tryOk(env, "i:" + inst, 15)) || !(await tryOk(env, "p:" + ip, 60))) return json({ error: "too_many" }, 429);
    if (mine && !mine.revoked && mine.contact) {
      // already linked (for example it had no name yet): keep the profile up to date
      const nm0 = cleanName(body.name);
      if (nm0) await env.DB.prepare("UPDATE bk_account SET name = ?1, avatar = ?2 WHERE id = ?3").bind(nm0, cleanAvatar(body.avatar), mine.account_id).run();
      return json({ ok: true, kind: mine.kind, contact: maskContact(mine.kind, mine.contact), data_dev: mine.data_dev, already: true });
    }
    const taken = await env.DB.prepare("SELECT id FROM bk_account WHERE contact = ?").bind(c.value).first();
    if (taken) return json({ error: "exists" }, 409);
    const own = await env.DB.prepare("SELECT id FROM bk_account WHERE data_dev = ?").bind(dev).first();
    if (own) return json({ error: "dev_taken" }, 409);
    await env.DB.prepare("INSERT INTO bk_account (kind, contact, data_dev, created_at, last_restore, dev_limit, name, avatar) VALUES (?1, ?2, ?3, ?4, 0, -1, ?5, ?6)")
      .bind(c.kind, c.value, dev, t, cleanName(body.name), cleanAvatar(body.avatar)).run();
    const acc = await env.DB.prepare("SELECT id FROM bk_account WHERE contact = ?").bind(c.value).first();
    await env.DB.prepare(
      "INSERT INTO bk_inst (inst, account_id, model, app_ver, first_seen, last_seen, revoked) VALUES (?1, ?2, ?3, ?4, ?5, ?5, 0) " +
      "ON CONFLICT(inst) DO UPDATE SET account_id = ?2, model = ?3, app_ver = ?4, last_seen = ?5, revoked = 0"
    ).bind(inst, acc.id, model, ver, t).run();
    return json({ ok: true, kind: c.kind, contact: maskContact(c.kind, c.value), data_dev: dev });
  }

  // ----- restore: this (new) phone joins the account of that number / email -----
  if (sub === "restore" && req.method === "POST") {
    const c = normContact(body.contact);
    if (!c) return json({ error: "bad_contact" }, 400);
    if (!(await tryOk(env, "i:" + inst, 15)) || !(await tryOk(env, "p:" + ip, 60))) return json({ error: "too_many" }, 429);
    const acc = await env.DB.prepare("SELECT id, kind, contact, data_dev, dev_limit, name, avatar FROM bk_account WHERE contact = ?").bind(c.value).first();
    if (!acc) return json({ error: "not_found" }, 404);
    const ban = await env.DB.prepare("SELECT banned FROM devices WHERE device = ?").bind(acc.data_dev).first();
    if (ban && ban.banned) return json({ error: "banned" }, 403);

    const lim = acc.dev_limit >= 0 ? acc.dev_limit : st.device_limit;
    const others = ((await env.DB.prepare(
      "SELECT inst, model, last_seen FROM bk_inst WHERE account_id = ?1 AND revoked = 0 AND inst != ?2 ORDER BY last_seen ASC"
    ).bind(acc.id, inst).all()).results) || [];
    if (lim > 0 && others.length >= lim) {
      if (st.limit_action === "replace") {
        const drop = others.slice(0, others.length - lim + 1); // the phones that were used the longest time ago
        for (const x of drop) await env.DB.prepare("UPDATE bk_inst SET revoked = 1 WHERE inst = ?").bind(x.inst).run();
      } else {
        return json({ error: "limit", limit: lim, devices: others.map((x) => ({ model: x.model, last_seen: x.last_seen })) }, 409);
      }
    }
    await env.DB.prepare(
      "INSERT INTO bk_inst (inst, account_id, model, app_ver, first_seen, last_seen, revoked) VALUES (?1, ?2, ?3, ?4, ?5, ?5, 0) " +
      "ON CONFLICT(inst) DO UPDATE SET account_id = ?2, model = ?3, app_ver = ?4, last_seen = ?5, revoked = 0"
    ).bind(inst, acc.id, model, ver, t).run();
    await env.DB.prepare("UPDATE bk_account SET last_restore = ? WHERE id = ?").bind(t, acc.id).run();
    // the temporary user row this phone made before the restore is not needed any more
    if (dev !== acc.data_dev) {
      const own = await env.DB.prepare("SELECT id FROM bk_account WHERE data_dev = ?").bind(dev).first();
      if (!own) await env.DB.prepare("DELETE FROM devices WHERE device = ? AND downloads = 0").bind(dev).run();
    }
    const d = await env.DB.prepare("SELECT json, updated_at FROM bk_data WHERE account_id = ?").bind(acc.id).first();
    return json({
      ok: true, kind: acc.kind, contact: maskContact(acc.kind, acc.contact), data_dev: acc.data_dev,
      data: d && d.json ? d.json : null, updated_at: d ? d.updated_at : 0,
      // the profile kept with the account: the app uses it when the saved data has no name / picture, so nobody is asked twice
      name: acc.name || "", avatar: acc.avatar || "",
    });
  }

  // ----- sync: the app saves its history / progress / settings -----
  if (sub === "sync" && req.method === "POST") {
    if (!mine || !mine.account_id || !mine.contact) return json({ error: "not_linked" }, 404);
    if (mine.revoked) return json({ error: "device_removed" }, 410);
    const data = typeof body.data === "string" ? body.data : "";
    if (!data) return json({ error: "empty" }, 400);
    if (data.length > MAX_BLOB) return json({ error: "too_big" }, 413);
    const blob = parseBlob(data);
    if (!blob) return json({ error: "bad_data" }, 400);
    const pName = cleanName(prefVal(blob, "profile", "name"));
    const pAvatar = cleanAvatar(blob.avatar);
    await env.DB.batch([
      // the profile of the account follows the phone (an empty name never wipes a known one; no picture = picture removed)
      env.DB.prepare("UPDATE bk_account SET name = CASE WHEN ?1 != '' THEN ?1 ELSE name END, avatar = ?2 WHERE id = ?3").bind(pName, pAvatar, mine.account_id),
      env.DB.prepare(
        "INSERT INTO bk_data (account_id, json, size, updated_at) VALUES (?1, ?2, ?3, ?4) " +
        "ON CONFLICT(account_id) DO UPDATE SET json = ?2, size = ?3, updated_at = ?4"
      ).bind(mine.account_id, data, data.length, t),
      env.DB.prepare("UPDATE bk_inst SET last_seen = ?1, model = ?2, app_ver = ?3 WHERE inst = ?4").bind(t, model, ver, inst),
    ]);
    return json({ ok: true, updated_at: t });
  }

  return json({ error: "not found" }, 404);
}

// ---------- admin ----------
export async function adminBackupGet(env) {
  await ensureBackup(env);
  const settings = await getSettings(env);
  await env.DB.prepare("DELETE FROM bk_inst WHERE revoked = 2 AND last_seen < ?").bind(now() - 60 * 86400).run(); // old "deleted" marks
  const base =
    "SELECT a.id, a.kind, a.contact, a.name, a.data_dev, a.created_at, a.last_restore, a.dev_limit, (a.avatar != '') AS has_av, " +
    "(SELECT COUNT(*) FROM bk_inst i WHERE i.account_id = a.id AND i.revoked = 0) AS act, " +
    "(SELECT COUNT(*) FROM bk_inst i WHERE i.account_id = a.id AND i.revoked != 2) AS tot, " +
    "(SELECT MAX(i.last_seen) FROM bk_inst i WHERE i.account_id = a.id) AS seen, " +
    "(SELECT d.size FROM bk_data d WHERE d.account_id = a.id) AS dsize, " +
    "(SELECT d.updated_at FROM bk_data d WHERE d.account_id = a.id) AS dat";
  const tail = " FROM bk_account a ORDER BY a.id DESC LIMIT 1000";
  let rows;
  try {
    rows = (await env.DB.prepare(base + ", (SELECT r.points FROM reward_dev r WHERE r.device = a.data_dev) AS points" + tail).all()).results || [];
  } catch (e) {
    rows = (await env.DB.prepare(base + tail).all()).results || []; // points table does not exist yet
  }
  const total = (await env.DB.prepare("SELECT COUNT(*) AS n FROM bk_account").first()) || { n: 0 };
  return json({ now: now(), settings, total: total.n, accounts: rows });
}

// pictures are NOT in the list (a list of 1000 accounts would be several MB): the page asks for the ones that are on screen
export async function adminBackupAvatars(req, env) {
  await ensureBackup(env);
  const ids = String(new URL(req.url).searchParams.get("ids") || "").split(",").map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 40);
  const map = {};
  if (ids.length) {
    const rows = (await env.DB.prepare("SELECT id, avatar FROM bk_account WHERE avatar != '' AND id IN (" + ids.map(() => "?").join(",") + ")").bind(...ids).all()).results || [];
    for (const r of rows) map[r.id] = r.avatar;
  }
  return new Response(JSON.stringify({ map }), { headers: { "content-type": "application/json", "cache-control": "private, max-age=300" } });
}

export async function adminBackupPost(req, env) {
  await ensureBackup(env);
  let b = {};
  try { b = await req.json(); } catch (e) {}
  const act = String(b.action || "");
  const id = Number(b.id) || 0;

  if (act === "settings") {
    const lim = Math.max(0, Math.min(Number(b.device_limit) || 0, 50));
    await env.DB.prepare("UPDATE bk_settings SET enabled = ?1, force_prompt = ?2, device_limit = ?3, limit_action = ?4 WHERE id = 1")
      .bind(b.enabled ? 1 : 0, b.force ? 1 : 0, lim, b.limit_action === "replace" ? "replace" : "block").run();
    return json({ ok: true });
  }

  if (act === "detail") {
    const acc = await env.DB.prepare("SELECT * FROM bk_account WHERE id = ?").bind(id).first();
    if (!acc) return json({ error: "Account not found." }, 404);
    const st = await getSettings(env);
    const insts = ((await env.DB.prepare("SELECT inst, model, app_ver, first_seen, last_seen, revoked FROM bk_inst WHERE account_id = ? AND revoked != 2 ORDER BY last_seen DESC").bind(id).all()).results) || [];
    const d = await env.DB.prepare("SELECT json, size, updated_at FROM bk_data WHERE account_id = ?").bind(id).first();
    let history = [], played = 0, watched = 0;
    if (d && d.json) {
      const blob = parseBlob(d.json);
      if (blob) {
        try { history = JSON.parse(prefVal(blob, "ui", "history") || "[]").slice(0, 60).map((x) => ({ id: x.id, t: x.t, at: x.at, h: x.h ? 1 : 0 })); } catch (e) {}
        try { played = Object.keys(JSON.parse(prefVal(blob, "library", "played") || "{}")).length; } catch (e) {}
        try { const w = prefVal(blob, "library", "watched"); watched = Array.isArray(w) ? w.length : 0; } catch (e) {}
      }
    }
    let points = null, earned = null;
    try {
      const r = await env.DB.prepare("SELECT points, earned FROM reward_dev WHERE device = ?").bind(acc.data_dev).first();
      if (r) { points = r.points; earned = r.earned; }
    } catch (e) {}
    const dv = await env.DB.prepare("SELECT downloads, bytes, banned, model FROM devices WHERE device = ?").bind(acc.data_dev).first();
    return json({
      now: now(), account: acc, effective_limit: acc.dev_limit >= 0 ? acc.dev_limit : st.device_limit,
      installs: insts, data: d ? { size: d.size, updated_at: d.updated_at } : null,
      history, played, watched, points, earned, user: dv || null,
    });
  }

  if (act === "remove_inst" || act === "restore_inst" || act === "delete_inst") {
    const inst = String(b.inst || "").slice(0, 100);
    if (!inst) return json({ error: "Missing device." }, 400);
    // revoked: 0 = works, 1 = removed (shown in the list, can be allowed again), 2 = deleted (hidden from the list). Both 1 and 2
    // log the phone out of the account (410), so a deleted phone cannot keep using the account's points.
    await env.DB.prepare("UPDATE bk_inst SET revoked = ? WHERE inst = ?").bind(act === "delete_inst" ? 2 : act === "remove_inst" ? 1 : 0, inst).run();
    return json({ ok: true });
  }

  if (act === "set_limit") {
    const v = Number(b.limit);
    const lim = Number.isInteger(v) && v >= -1 && v <= 50 ? v : -1;
    await env.DB.prepare("UPDATE bk_account SET dev_limit = ? WHERE id = ?").bind(lim, id).run();
    return json({ ok: true });
  }

  if (act === "set_contact") {
    const c = normContact(b.contact);
    if (!c) return json({ error: "That is not a valid phone number or email." }, 400);
    const taken = await env.DB.prepare("SELECT id FROM bk_account WHERE contact = ? AND id != ?").bind(c.value, id).first();
    if (taken) return json({ error: "Another account already uses this number / email." }, 409);
    await env.DB.prepare("UPDATE bk_account SET kind = ?, contact = ? WHERE id = ?").bind(c.kind, c.value, id).run();
    return json({ ok: true });
  }

  if (act === "ban") {
    const acc = await env.DB.prepare("SELECT data_dev FROM bk_account WHERE id = ?").bind(id).first();
    if (!acc) return json({ error: "Account not found." }, 404);
    await env.DB.prepare("UPDATE devices SET banned = ? WHERE device = ?").bind(b.banned ? 1 : 0, acc.data_dev).run();
    return json({ ok: true });
  }

  if (act === "clear_data") {
    await env.DB.prepare("DELETE FROM bk_data WHERE account_id = ?").bind(id).run();
    return json({ ok: true });
  }

  if (act === "delete_account") {
    // Points / coupons stay with the data id (the phone that is still using it); only the link to the number / email goes.
    await env.DB.batch([
      env.DB.prepare("DELETE FROM bk_data WHERE account_id = ?").bind(id),
      env.DB.prepare("DELETE FROM bk_inst WHERE account_id = ?").bind(id),
      env.DB.prepare("DELETE FROM bk_account WHERE id = ?").bind(id),
    ]);
    return json({ ok: true });
  }

  return json({ error: "Unknown action." }, 400);
}
