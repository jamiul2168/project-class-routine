// App user list. POST: app theke (public). GET: shudhu main admin.
const json = (b, status = 200) => Response.json(b, { status, headers: { "Cache-Control": "no-store" } });
const store = env => env.COUNTER.get(env.COUNTER.idFromName("appusers"));

export async function appUserApi(request, env, adminCheck) {
  if (request.method === "GET") {
    if (!(await adminCheck(request, env)).ok) return json({ error: "Only the main admin can do this. Sign in again." }, 403);
    return store(env).fetch("https://do/appuser");
  }
  if (request.method !== "POST" || request.headers.get("Origin") !== new URL(request.url).origin) return json({ error: "Not allowed" }, 403);
  const b = (await request.json().catch(() => null)) || {};
  if (b.del) {
    if (!(await adminCheck(request, env)).ok) return json({ error: "Only the main admin can do this. Sign in again." }, 403);
    if (b.del !== "all" && !/^[\w-]{8,40}$/.test(b.del)) return json({ error: "Bad request" }, 400);
    return store(env).fetch("https://do/appuser", { method: "POST", body: JSON.stringify({ del: b.del }) });
  }
  if (env.APP_LIMIT && !(await env.APP_LIMIT.limit({ key: "au:" + (request.headers.get("CF-Connecting-IP") || "?") })).success) return json({ error: "Try again later" }, 429);
  if (!/^[\w-]{8,40}$/.test(b.id)) return json({ error: "Bad request" }, 400);
  const text = (v, n) => String(v || "").trim().slice(0, n);
  const row = { id: b.id, v: parseInt(b.v, 10) || 0, name: text(b.name, 60), roll: text(b.roll, 20), g: text(b.g, 10), n: b.n === 1 || b.n === 0 ? b.n : -1 };
  return store(env).fetch("https://do/appuser", { method: "POST", body: JSON.stringify(row) });
}
