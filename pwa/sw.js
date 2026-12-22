// Uses the network when it can and the saved copy when it can't, so the app opens offline.
const CACHE = "mkard-1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(e.request);
      if (res.ok || res.type === "opaque") cache.put(e.request, res.clone());
      return res;
    } catch (err) {
      const saved = await cache.match(e.request);
      if (saved) return saved;
      throw err;
    }
  })());
});
