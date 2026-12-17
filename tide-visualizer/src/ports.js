// Liste des ports : recherche, favoris, ports proches, mini-courbe de chacun.
import { I } from './icons.js';
import { sparkline, interp } from './chart.js';
import { num, HOUR } from './time.js';
import { esc } from './ui.js';
import * as T from './tide.js';

const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function distKm(a, b) {
  const R = 6371, r = Math.PI / 180;
  const dLa = (b.lat - a.lat) * r, dLo = (b.lon - a.lon) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function row(app, p, sub) {
  const now = app.now, tl = T.timeline(p, new Date(now - 2 * HOUR), new Date(now + 10 * HOUR), 1200);
  const h = interp(tl, now), up = interp(tl, now + 6e5) > h;
  const fav = app.st.favs.includes(p.id);
  return `<div class="port-row${p.id === app.port.id ? ' cur' : ''}">
    <button class="port-pick press" data-port="${p.id}">
      <span class="pr-t"><span class="pr-name">${esc(p.name)}</span><span class="pr-sub">${esc(sub ?? p.zone)}</span></span>
      ${sparkline(tl, 64, 30, now)}
      <span class="pr-h"><b>${num(h, 1)}</b> m <i class="${up ? 'u' : 'd'}">${up ? I.up : I.down}</i></span>
    </button>
    <button class="fav press${fav ? ' on' : ''}" data-fav="${p.id}" aria-label="${fav ? 'Retirer des' : 'Ajouter aux'} favoris" aria-pressed="${fav}">${fav ? I.starFill : I.star}</button>
  </div>`;
}

export function portListHTML(app, q = '') {
  const ports = app.ports;
  const qq = norm(q.trim());
  if (qq) {
    const res = ports.filter(p => norm(p.name + ' ' + p.zone).includes(qq));
    return res.length ? `<div class="group">${res.map(p => row(app, p)).join('')}</div>` : '<p class="muted center">Aucun port ne correspond.</p>';
  }
  let h = '';
  if (app.here) {
    const near = [...ports].map(p => [p, distKm(app.here, p)]).sort((a, b) => a[1] - b[1]).slice(0, 3);
    h += `<h4 class="group-t">Près de toi</h4><div class="group">${near.map(([p, d]) => row(app, p, `${Math.round(d)} km · ${p.zone}`)).join('')}</div>`;
  }
  const favs = ports.filter(p => app.st.favs.includes(p.id));
  if (favs.length) h += `<h4 class="group-t">${I.starFill} Favoris</h4><div class="group">${favs.map(p => row(app, p)).join('')}</div>`;
  const zones = [...new Set(ports.map(p => p.zone))];
  for (const z of zones) h += `<h4 class="group-t">${esc(z)}</h4><div class="group">${ports.filter(p => p.zone === z).map(p => row(app, p, '')).join('')}</div>`;
  return h;
}

export function renderPorts(root, app) {
  root.innerHTML = `
  <div class="view-head"><h1>Ports</h1><p class="muted">${app.ports.length} ports de la Manche et de l'Atlantique, du nord au sud.</p></div>
  <div class="search"><span>${I.search}</span><input id="portSearch" type="search" placeholder="Rechercher un port" autocomplete="off" aria-label="Rechercher un port"></div>
  <button class="btn ghost press" data-locate>${I.locate} Trouver les ports près de moi</button>
  <div id="portList">${portListHTML(app)}</div>`;
  const inp = root.querySelector('#portSearch');
  inp.addEventListener('input', () => { root.querySelector('#portList').innerHTML = portListHTML(app, inp.value); });
}
