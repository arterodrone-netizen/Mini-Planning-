// Vadrouille : fonctionne aussi sans connexion
const CACHE='vadrouille-v17';
const PHOTOS=['./photos/abbaye.webp','./photos/aero.webp','./photos/arbre.webp','./photos/ballon.webp','./photos/camp.webp','./photos/cascade.webp','./photos/casino.webp','./photos/chapelle.webp','./photos/chateau.webp','./photos/circuit.webp','./photos/col.webp','./photos/donjon.webp','./photos/dune.webp','./photos/embruns.webp','./photos/epave.webp','./photos/etang.webp','./photos/ferrand.webp','./photos/fort.webp','./photos/gare.webp','./photos/garoupe.webp','./photos/geant.webp','./photos/huitres.webp','./photos/lac.webp','./photos/marais.webp','./photos/marm.webp','./photos/mendu.webp','./photos/menhirs.webp','./photos/moines.webp','./photos/moulin.webp','./photos/nid.webp','./photos/obs.webp','./photos/palais.webp','./photos/phare.webp','./photos/place.webp','./photos/pointe.webp','./photos/port.webp','./photos/prom.webp','./photos/rade.webp','./photos/roux.webp','./photos/semaphore.webp','./photos/sommet.webp','./photos/sources.webp','./photos/tour.webp','./photos/v-kermorvan.webp','./photos/v-montaret.webp','./photos/v-montclair.webp','./photos/v-niddaigle.webp','./photos/v-porzaber.webp','./photos/vent.webp','./photos/verger.webp','./photos/viaduc.webp'];
const FILES=['./','./index.html','./manifest.webmanifest','./vendor/three.min.js','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-180.png','./icons/icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES).then(()=>{PHOTOS.map(p=>c.add(p).catch(()=>{}))})));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('vadrouille-')&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // réseau d'abord (pour avoir la dernière version), cache si hors ligne
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
