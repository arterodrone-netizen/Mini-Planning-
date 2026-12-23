// Sun Visualizer : fonctionne aussi sans connexion (sauf la recherche de villes en ligne)
const CACHE = 'sunvisualizer-v40';
const FILES = ['./', './index.html', './app.js?v=40', './assets/moon.jpg', './assets/moon-small.jpg', './assets/sky/stars8.bin', './manifest.webmanifest', './icons/icon.svg', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', ...['M', 'D', 'S', 'T', 'B', 'N', 'P', 'ALP', 'PLG', 'PRV', 'TDC', 'NRD', 'PAR', 'BZH', 'CNY'].map((k) => './assets/env/' + k + '.jpg'), ...['near', 'mid', 'far'].map((k) => './assets/tdc/' + k + '.png'), ...['sun', 'mercury', 'venus', 'earth', 'mars', 'ceres', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'].map((k) => './assets/planets/' + k + '.jpg'), './assets/planets/saturn_ring.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('sunvisualizer-') && k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // recherche de villes : toujours en ligne
  if (url.pathname.includes('/assets/ultra/')) return; // qualité Ultra : jamais enregistrée (mémoire vive seulement)
  // réseau d'abord (dernière version), cache si hors ligne
  e.respondWith(
    // « no-cache » : toujours vérifier auprès du serveur s'il y a une nouvelle version
    fetch(e.request.mode === 'navigate' ? e.request.url : e.request, { cache: 'no-cache' })
      .then((r) => {
        if (r.ok) {
          const c = r.clone();
          caches.open(CACHE).then((x) => x.put(e.request, c));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
