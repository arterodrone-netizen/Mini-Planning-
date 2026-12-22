// Réseau d'abord, copie locale si hors ligne.
const CACHE = "velo-direct-v1";
const SHELL = ["./", "app.js", "style.css", "manifest.webmanifest", "icons/180.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || (new URL(e.request.url).origin !== location.origin && !e.request.url.includes("/velo-direct-data/"))) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()));
});
