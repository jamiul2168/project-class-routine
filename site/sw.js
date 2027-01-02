/* PWA bondho: age install kora service worker o tar cache muche fele.
   Ei file kichudin rekhe din, nahole purono user-der browser-e age-r site theke jete pare. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
})()));
