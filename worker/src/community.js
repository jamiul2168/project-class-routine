// Movie ratings (stars), reactions (good / bad / love), comments, and app crash reports.
// Tables are created by this file itself (CREATE TABLE IF NOT EXISTS): no manual SQL step.
//
// App endpoints (X-App-Token + X-Device, same as /ping):
//   GET  /mv/get?id=MOVIE            -> stars average, reaction counts, my choice, last comments
//   POST /mv/rate     {id,title,stars?,vote?}      stars 0-5 (0 = remove), vote 0-3 (0 = remove)
//   POST /mv/comment  {id,title,name,text}
//   POST /mv/comment-del {cid}       (only your own comment)
//   POST /crash       {stack,thread,at,model,android,ver,code}
// Admin endpoints: /admin/api/reviews (GET, POST) and /admin/api/crashes (GET, POST).

const json = (o, s = 200) =>
  new Response(JSON.stringify(o), {
    status: s,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
const now = () => Math.floor(Date.now() / 1000);

let ready = false;
async function ensure(env) {
  if (ready) return;
  const q = [
    "CREATE TABLE IF NOT EXISTS mv_react (movie TEXT NOT NULL, device TEXT NOT NULL, stars INTEGER NOT NULL DEFAULT 0, vote INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (movie, device))",
    "CREATE INDEX IF NOT EXISTS idx_mv_react_movie ON mv_react(movie)",
    "CREATE TABLE IF NOT EXISTS mv_comment (id INTEGER PRIMARY KEY AUTOINCREMENT, movie TEXT NOT NULL, device TEXT NOT NULL, name TEXT NOT NULL DEFAULT '', body TEXT NOT NULL, at INTEGER NOT NULL, hidden INTEGER NOT NULL DEFAULT 0)",
    "CREATE INDEX IF NOT EXISTS idx_mv_comment_movie ON mv_comment(movie, hidden, id)",
    "CREATE TABLE IF NOT EXISTS mv_title (movie TEXT PRIMARY KEY, title TEXT NOT NULL DEFAULT '')",
    "CREATE TABLE IF NOT EXISTS mv_mute (device TEXT PRIMARY KEY, at INTEGER NOT NULL DEFAULT 0)",
    "CREATE TABLE IF NOT EXISTS crash_log (id INTEGER PRIMARY KEY AUTOINCREMENT, fp TEXT NOT NULL, device TEXT NOT NULL, model TEXT NOT NULL DEFAULT '', android TEXT NOT NULL DEFAULT '', app_ver TEXT NOT NULL DEFAULT '', app_code INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL, thread TEXT NOT NULL DEFAULT '', stack TEXT NOT NULL)",
    "CREATE INDEX IF NOT EXISTS idx_crash_fp ON crash_log(fp, at)",
  ];
  for (const s of q) {
    try { await env.DB.prepare(s).run(); } catch (e) {}
  }
  ready = true;
}

async function deviceState(env, dev) {
  const row = await env.DB.prepare("SELECT banned FROM devices WHERE device = ?").bind(dev).first();
  if (!row) return "unknown";
  return row.banned ? "banned" : "ok";
}

function movieId(v) {
  const s = String(v == null ? "" : v).trim();
  return /^[A-Za-z0-9_.:-]{1,64}$/.test(s) ? s : "";
}

async function sha1hex(s) {
  const d = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(d)).map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 12);
}

async function saveTitle(env, movie, title) {
  const t = String(title || "").trim().slice(0, 120);
  if (!t) return;
  try {
    await env.DB.prepare("INSERT INTO mv_title (movie, title) VALUES (?1, ?2) ON CONFLICT(movie) DO UPDATE SET title = ?2").bind(movie, t).run();
  } catch (e) {}
}

async function movieView(env, movie, dev) {
  const agg = await env.DB.prepare(
    "SELECT SUM(CASE WHEN stars > 0 THEN 1 ELSE 0 END) AS n, AVG(CASE WHEN stars > 0 THEN stars END) AS avg, " +
    "SUM(CASE WHEN vote = 1 THEN 1 ELSE 0 END) AS good, SUM(CASE WHEN vote = 2 THEN 1 ELSE 0 END) AS bad, " +
    "SUM(CASE WHEN vote = 3 THEN 1 ELSE 0 END) AS love FROM mv_react WHERE movie = ?1"
  ).bind(movie).first();
  const mine = await env.DB.prepare("SELECT stars, vote FROM mv_react WHERE movie = ?1 AND device = ?2").bind(movie, dev).first();
  const cm = await env.DB.prepare(
    "SELECT id, name, body, at, CASE WHEN device = ?2 THEN 1 ELSE 0 END AS mine FROM mv_comment WHERE movie = ?1 AND hidden = 0 ORDER BY id DESC LIMIT 30"
  ).bind(movie, dev).all();
  return {
    ok: true,
    count: Number(agg && agg.n) || 0,
    avg: agg && agg.avg ? Math.round(agg.avg * 10) / 10 : 0,
    good: Number(agg && agg.good) || 0,
    bad: Number(agg && agg.bad) || 0,
    love: Number(agg && agg.love) || 0,
    mine: { stars: mine ? mine.stars : 0, vote: mine ? mine.vote : 0 },
    comments: (cm.results || []).map((c) => ({ id: c.id, name: c.name, text: c.body, at: c.at, mine: !!c.mine })),
  };
}

export async function handleMv(req, env, dev, sub, url) {
  await ensure(env);
  const st = await deviceState(env, dev);
  if (st === "banned") return json({ error: "banned" }, 403);
  if (st === "unknown") return json({ error: "unknown device" }, 404);

  if (sub === "get" && req.method === "GET") {
    const movie = movieId(url.searchParams.get("id"));
    if (!movie) return json({ error: "bad id" }, 400);
    return json(await movieView(env, movie, dev));
  }
  if (req.method !== "POST") return json({ error: "not found" }, 404);
  let b = {};
  try { b = await req.json(); } catch (e) {}

  if (sub === "rate") {
    const movie = movieId(b.id);
    if (!movie) return json({ error: "bad id" }, 400);
    const old = await env.DB.prepare("SELECT stars, vote FROM mv_react WHERE movie = ?1 AND device = ?2").bind(movie, dev).first();
    let stars = old ? old.stars : 0;
    let vote = old ? old.vote : 0;
    if (b.stars !== undefined) stars = Math.max(0, Math.min(5, parseInt(b.stars, 10) || 0));
    if (b.vote !== undefined) vote = Math.max(0, Math.min(3, parseInt(b.vote, 10) || 0));
    if (stars === 0 && vote === 0) {
      await env.DB.prepare("DELETE FROM mv_react WHERE movie = ?1 AND device = ?2").bind(movie, dev).run();
    } else {
      await env.DB.prepare(
        "INSERT INTO mv_react (movie, device, stars, vote, at) VALUES (?1, ?2, ?3, ?4, ?5) " +
        "ON CONFLICT(movie, device) DO UPDATE SET stars = ?3, vote = ?4, at = ?5"
      ).bind(movie, dev, stars, vote, now()).run();
    }
    await saveTitle(env, movie, b.title);
    return json(await movieView(env, movie, dev));
  }

  if (sub === "comment") {
    const movie = movieId(b.id);
    if (!movie) return json({ error: "bad id" }, 400);
    const text = String(b.text || "").replace(/\s+/g, " ").trim();
    if (text.length < 2) return json({ error: "Write a little more." }, 400);
    if (text.length > 300) return json({ error: "Too long (max 300 letters)." }, 400);
    if (/https?:\/\/|t\.me\/|www\./i.test(text)) return json({ error: "Links are not allowed in comments." }, 400);
    const muted = await env.DB.prepare("SELECT device FROM mv_mute WHERE device = ?").bind(dev).first();
    if (muted) return json({ error: "You cannot comment right now." }, 403);
    const t = now();
    const last = await env.DB.prepare("SELECT at FROM mv_comment WHERE device = ?1 ORDER BY id DESC LIMIT 1").bind(dev).first();
    if (last && t - last.at < 10) return json({ error: "Please wait a few seconds." }, 429);
    const day = await env.DB.prepare("SELECT COUNT(*) AS n FROM mv_comment WHERE device = ?1 AND at > ?2").bind(dev, t - 86400).first();
    if (day && day.n >= 10) return json({ error: "Comment limit for today is reached." }, 429);
    const dup = await env.DB.prepare("SELECT id FROM mv_comment WHERE movie = ?1 AND device = ?2 AND body = ?3").bind(movie, dev, text).first();
    if (dup) return json({ error: "You already wrote this." }, 400);
    const name = String(b.name || "").replace(/\s+/g, " ").trim().slice(0, 30) || "User";
    await env.DB.prepare("INSERT INTO mv_comment (movie, device, name, body, at) VALUES (?1, ?2, ?3, ?4, ?5)").bind(movie, dev, name, text, t).run();
    await saveTitle(env, movie, b.title);
    return json(await movieView(env, movie, dev));
  }

  if (sub === "comment-del") {
    const cid = parseInt(b.cid, 10) || 0;
    const row = await env.DB.prepare("SELECT movie FROM mv_comment WHERE id = ?1 AND device = ?2").bind(cid, dev).first();
    if (!row) return json({ error: "not found" }, 404);
    await env.DB.prepare("DELETE FROM mv_comment WHERE id = ?1 AND device = ?2").bind(cid, dev).run();
    return json(await movieView(env, row.movie, dev));
  }
  return json({ error: "not found" }, 404);
}

// ---------------- crash reports ----------------
export async function handleCrash(req, env, dev) {
  await ensure(env);
  const st = await deviceState(env, dev);
  if (st === "banned") return json({ error: "banned" }, 403);
  if (st === "unknown") return json({ error: "unknown device" }, 404);
  let b = {};
  try { b = await req.json(); } catch (e) {}
  const stack = String(b.stack || "").slice(0, 8000);
  if (stack.length < 10) return json({ error: "empty" }, 400);
  const t = now();
  const day = await env.DB.prepare("SELECT COUNT(*) AS n FROM crash_log WHERE device = ?1 AND at > ?2").bind(dev, t - 86400).first();
  if (day && day.n >= 10) return json({ ok: true, skipped: true }); // a crash loop must not fill the database
  const lines = stack.split("\n");
  const head = (lines[0] || "").replace(/[0-9]+/g, "#").slice(0, 160); // exception type + message (numbers removed)
  const frames = lines.filter((l) => l.trim().startsWith("at ")).slice(0, 4).join("|");
  const code = parseInt(b.code, 10) || 0;
  const fp = await sha1hex(head + "|" + frames + "|" + code);
  const clean = (v, n) => String(v == null ? "" : v).replace(/[^\x20-\x7E]/g, "").slice(0, n);
  await env.DB.prepare(
    "INSERT INTO crash_log (fp, device, model, android, app_ver, app_code, at, thread, stack) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)"
  ).bind(fp, dev, clean(b.model, 60), clean(b.android, 20), clean(b.ver, 20), code, t, clean(b.thread, 60), stack).run();
  if (Math.random() < 0.05) { // keep only 30 days and at most ~5000 rows
    try {
      await env.DB.prepare("DELETE FROM crash_log WHERE at < ?").bind(t - 30 * 86400).run();
      await env.DB.prepare("DELETE FROM crash_log WHERE id < (SELECT MAX(id) FROM crash_log) - 5000").run();
    } catch (e) {}
  }
  return json({ ok: true });
}

// ---------------- admin ----------------
export async function adminReviewsGet(env) {
  await ensure(env);
  const comments = await env.DB.prepare(
    "SELECT c.id, c.movie, c.name, c.body, c.at, c.hidden, substr(c.device, 1, 6) AS who, " +
    "(SELECT title FROM mv_title t WHERE t.movie = c.movie) AS title, " +
    "(SELECT COUNT(*) FROM mv_mute m WHERE m.device = c.device) AS muted " +
    "FROM mv_comment c ORDER BY c.id DESC LIMIT 100"
  ).all();
  const movies = await env.DB.prepare(
    "SELECT r.movie, COALESCE(t.title, '') AS title, SUM(CASE WHEN r.stars > 0 THEN 1 ELSE 0 END) AS n, " +
    "AVG(CASE WHEN r.stars > 0 THEN r.stars END) AS avg, SUM(CASE WHEN r.vote = 1 THEN 1 ELSE 0 END) AS good, " +
    "SUM(CASE WHEN r.vote = 2 THEN 1 ELSE 0 END) AS bad, SUM(CASE WHEN r.vote = 3 THEN 1 ELSE 0 END) AS love, COUNT(*) AS total " +
    "FROM mv_react r LEFT JOIN mv_title t ON t.movie = r.movie GROUP BY r.movie ORDER BY total DESC LIMIT 40"
  ).all();
  const tot = await env.DB.prepare(
    "SELECT (SELECT COUNT(*) FROM mv_react) AS reacts, (SELECT COUNT(*) FROM mv_comment) AS comments, (SELECT COUNT(*) FROM mv_mute) AS muted"
  ).first();
  return json({
    totals: tot || {},
    comments: comments.results || [],
    movies: (movies.results || []).map((m) => ({ ...m, avg: m.avg ? Math.round(m.avg * 10) / 10 : 0 })),
  });
}

export async function adminReviewsPost(req, env) {
  await ensure(env);
  let b = {};
  try { b = await req.json(); } catch (e) {}
  const id = parseInt(b.id, 10) || 0;
  if (b.action === "hide" || b.action === "show") {
    await env.DB.prepare("UPDATE mv_comment SET hidden = ?1 WHERE id = ?2").bind(b.action === "hide" ? 1 : 0, id).run();
    return json({ ok: true });
  }
  if (b.action === "delete") {
    await env.DB.prepare("DELETE FROM mv_comment WHERE id = ?").bind(id).run();
    return json({ ok: true });
  }
  if (b.action === "mute" || b.action === "unmute") {
    const row = await env.DB.prepare("SELECT device FROM mv_comment WHERE id = ?").bind(id).first();
    if (!row) return json({ error: "Comment not found" }, 404);
    if (b.action === "mute") {
      await env.DB.prepare("INSERT OR REPLACE INTO mv_mute (device, at) VALUES (?1, ?2)").bind(row.device, now()).run();
      await env.DB.prepare("UPDATE mv_comment SET hidden = 1 WHERE device = ?").bind(row.device).run();
    } else {
      await env.DB.prepare("DELETE FROM mv_mute WHERE device = ?").bind(row.device).run();
    }
    return json({ ok: true });
  }
  return json({ error: "unknown action" }, 400);
}

export async function adminCrashesGet(env) {
  await ensure(env);
  const t = now();
  const groups = await env.DB.prepare(
    "SELECT g.fp, g.n, g.users, g.last, g.first, c.stack, c.model, c.android, c.app_ver, c.app_code, c.thread " +
    "FROM (SELECT fp, COUNT(*) AS n, COUNT(DISTINCT device) AS users, MAX(at) AS last, MIN(at) AS first, MAX(id) AS mid " +
    "FROM crash_log GROUP BY fp ORDER BY last DESC LIMIT 100) g JOIN crash_log c ON c.id = g.mid ORDER BY g.last DESC"
  ).all();
  const tot = await env.DB.prepare(
    "SELECT SUM(CASE WHEN at > ?1 THEN 1 ELSE 0 END) AS day, SUM(CASE WHEN at > ?2 THEN 1 ELSE 0 END) AS week, " +
    "COUNT(DISTINCT CASE WHEN at > ?2 THEN device END) AS users, COUNT(*) AS total FROM crash_log"
  ).bind(t - 86400, t - 7 * 86400).first();
  return json({ now: t, totals: tot || {}, groups: groups.results || [] });
}

export async function adminCrashesPost(req, env) {
  await ensure(env);
  let b = {};
  try { b = await req.json(); } catch (e) {}
  if (b.action === "delete" && /^[0-9a-f]{6,16}$/.test(String(b.fp || ""))) {
    await env.DB.prepare("DELETE FROM crash_log WHERE fp = ?").bind(String(b.fp)).run();
    return json({ ok: true });
  }
  if (b.action === "clear") {
    await env.DB.prepare("DELETE FROM crash_log").run();
    return json({ ok: true });
  }
  return json({ error: "unknown action" }, 400);
}
