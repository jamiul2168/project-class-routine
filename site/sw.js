/* Class Routine service worker. Offline support.
   Deploy korle VERSION number baran (cr-v63, cr-v62 ...) jate purono cache muche jay. */
const VERSION = "cr-v91";
const SHELL = VERSION + "-shell";   // app files
const RUNTIME = VERSION + "-rt";    // api data, files, images, fonts

const CORE = [
  "/",
  "css/style.css",
  "js/boot.js",
  "js/app.js",
  "js/joke.js",
  "js/extras.js",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png",
  "favicon.png",
  "logo.png",
  "ShurjoWeb_400.woff2",
  "ShurjoWeb_700.woff2",
  "Redaction_400.woff2",
  "Redaction_700.woff2"
];

const API_HOST = "api.class-routine.jhbd.dev.cv";

// a cached copy of a redirected response cannot be used for a page load, so rebuild it
async function clean(res) {
  if (!res || !res.redirected) return res;
  const b = await res.blob();
  return new Response(b, { status: res.status, statusText: res.statusText, headers: res.headers });
}

async function put(cacheName, req, res) {
  try {
    if (res && (res.ok || res.type === "opaque")) {
      const c = await caches.open(cacheName);
      await c.put(req, res.clone());
    }
  } catch (e) { /* quota full etc. */ }
  return res;
}

// tell the page this answer came from the offline copy (boot.js looks for this header)
function marked(res) {
  const h = new Headers(res.headers);
  h.set("X-CR-Cache", "sw");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}

function withTimeout(p, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout")), ms);
    p.then(v => { clearTimeout(t); resolve(v); }, e => { clearTimeout(t); reject(e); });
  });
}

/* ---------- install: save the app files ---------- */
async function precache(extra, onProgress) {
  const list = CORE.concat(extra || []);
  const shell = await caches.open(SHELL);
  const rt = await caches.open(RUNTIME);
  let done = 0;
  await Promise.all(list.map(async u => {
    try {
      const abs = new URL(u, self.registration.scope);
      const isApi = abs.origin !== location.origin;
      const res = await fetch(new Request(abs.href, { cache: "reload" }));
      if (res && res.ok) {
        if (isApi) await rt.put(abs.href, res.clone());
        else await shell.put(abs.href, (await clean(res)).clone());
      }
    } catch (e) { /* one missing file must not break the rest */ }
    done++;
    if (onProgress) onProgress(done, list.length);
  }));
  return { done, total: list.length };
}

self.addEventListener("install", e => {
  e.waitUntil(precache([]).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keep = [SHELL, RUNTIME];
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => /^cr-v/.test(k) && !keep.includes(k)).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* page asks: {precache:[extra urls]} with a MessageChannel port for progress */
self.addEventListener("message", e => {
  const d = e.data || {};
  if (d.skipWaiting) { self.skipWaiting(); return; }
  if (!d.precache) return;
  const port = e.ports && e.ports[0];
  const say = m => { try { port && port.postMessage(m); } catch (_) {} };
  e.waitUntil(
    precache(d.precache, (done, total) => say({ done, total }))
      .then(r => say({ end: true, done: r.done, total: r.total }))
      .catch(() => say({ end: true }))
  );
});

/* ---------- fetch strategies ---------- */
async function networkFirst(req, cacheName, ms, mark) {
  const cache = await caches.open(cacheName);
  const net = fetch(req).then(res => {
    if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
    return res;
  });
  try {
    return await withTimeout(net, ms);
  } catch (err) {
    const hit = await cache.match(req, { ignoreSearch: req.mode === "navigate" });
    if (hit) { net.catch(() => {}); return mark ? marked(hit) : hit; }
    return net; // nothing saved yet: wait for the network
  }
}

async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  return put(cacheName, req, res);
}

/* api files (photos/pdfs): read with CORS so the real status is visible, and keep ONLY good (200) answers.
   An <img> request is "opaque": its status is hidden, so a failed answer used to be saved and shown forever. */
async function fileFirst(req) {
  const cache = await caches.open(RUNTIME);
  const hit = await cache.match(req.url);
  if (hit) return hit;
  const res = await fetch(req.url, { mode: "cors", credentials: "omit" });
  if (res.ok && res.status === 200) { try { await cache.put(req.url, res.clone()); } catch (e) {} }
  return res;
}

async function staleWhileRevalidate(req, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  const net = fetch(req).then(res => put(cacheName, req, res)).catch(() => null);
  if (hit) return hit;
  const res = await net;
  return res || Response.error();
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;                       // hit / feedback / save: always live
  if (req.headers.has("range")) return;                   // video / pdf range requests: leave alone

  const url = new URL(req.url);

  // --- the class routine API (other origin)
  if (url.hostname === API_HOST) {
    if (url.pathname === "/api/public") {
      e.respondWith(networkFirst(req, RUNTIME, 4000, true));
    } else if (url.pathname.indexOf("/api/file/") === 0) {
      if (url.searchParams.has("cb")) return;             // photo retry: always live
      e.respondWith(fileFirst(req).catch(() => Response.error()));
    }
    return;
  }

  // --- admin panel is never cached
  if (url.origin === location.origin && /\/admin(\.html)?$/.test(url.pathname)) return;

  // --- images (routine pictures on Cloudinary) and Google fonts
  if (url.hostname === "res.cloudinary.com") {
    e.respondWith(staleWhileRevalidate(req, RUNTIME));
    return;
  }
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(staleWhileRevalidate(req, RUNTIME));
    return;
  }

  if (url.origin !== location.origin) return;

  // --- pages: network first, saved copy when offline
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      try {
        const res = await withTimeout(fetch(req), 3500);
        if (res && res.ok) {
          const c = await caches.open(SHELL);
          c.put(req, (await clean(res.clone()))).catch(() => {});
        }
        return clean(res);
      } catch (err) {
        const c = await caches.open(SHELL);
        const hit = (await c.match(req, { ignoreSearch: true })) ||
                    (await c.match(new URL("/", self.registration.scope).href)) ||
                    (await c.match("/404.html"));
        if (hit) return hit;
        return fetch(req); // nothing saved yet
      }
    })());
    return;
  }

  // --- fonts and pictures: saved copy first
  if (/\.(woff2?|ttf|png|jpe?g|webp|svg|gif|ico)$/i.test(url.pathname)) {
    e.respondWith(cacheFirst(req, SHELL).catch(() => Response.error()));
    return;
  }

  // --- css / js / manifest: newest when online, saved copy when offline
  e.respondWith(networkFirst(req, SHELL, 4000, false));
});
