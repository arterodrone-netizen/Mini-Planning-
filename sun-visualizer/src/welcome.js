// Écran d'accueil : les heures du Soleil et de la Lune du jour, sur un fond qui suit l'heure.
// Il s'affiche seulement au démarrage ; le bouton « Entrer » ouvre l'app.
import { analyseDay, sunHorizontal, tzOffsetMinutes, phaseName, directionName, fmtMin, fmtDuration } from './astro.js';
import { analyseMoon, moonHorizontal, findPhase, moonPhaseName } from './moon.js';
import { ICONS, moonPhaseSVG } from './icons.js';

const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const JOURS_C = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const MOIS_C = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

// Couleurs du fond (haut, milieu, bas) selon la hauteur du Soleil
const SKY = [
  [-90, '#020309', '#04060f', '#070a16'],
  [-18, '#03050d', '#070b1a', '#0c1226'],
  [-12, '#060b1c', '#0f1835', '#1a274d'],
  [-6, '#0e1838', '#2c3165', '#5d4170'],
  [-3, '#18275c', '#5a4a86', '#cf7668'],
  [0, '#22417f', '#8c6b9b', '#f4a06a'],
  [3, '#2d5ca4', '#c48a8e', '#ffc58a'],
  [8, '#2f6cc0', '#6aa0dc', '#b9d7f0'],
  [25, '#2a6fd0', '#5d9fe7', '#acd2f5'],
  [90, '#2a6fd0', '#5d9fe7', '#acd2f5'],
];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, f) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * f)).join(',')})`; };
export function skyGradient(alt) {
  let i = 0;
  while (i < SKY.length - 2 && alt > SKY[i + 1][0]) i++;
  const a = SKY[i], b = SKY[i + 1];
  const f = Math.max(0, Math.min(1, (alt - a[0]) / (b[0] - a[0])));
  return `linear-gradient(180deg,${mix(a[1], b[1], f)} 0%,${mix(a[2], b[2], f)} 55%,${mix(a[3], b[3], f)} 100%)`;
}

// Date et heure locales du lieu pour un instant UTC
function local(place, utc) {
  const off = place.tz ? tzOffsetMinutes(place.tz, utc) : Math.round(place.lon / 15) * 60;
  const d = new Date(utc + off * 60000);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), wd: d.getUTCDay(), min: d.getUTCHours() * 60 + d.getUTCMinutes() };
}
const dayKey = (l) => l.y + '-' + l.m + '-' + l.d;

const t = (m) => (m == null ? '—' : fmtMin(m));
function build(place) {
  const now = Date.now();
  const L = local(place, now);
  const day = analyseDay(L.y, L.m, L.d, place);
  const td = new Date(Date.UTC(L.y, L.m - 1, L.d + 1));
  const next = analyseDay(td.getUTCFullYear(), td.getUTCMonth() + 1, td.getUTCDate(), place);
  const moon = analyseMoon(L.y, L.m, L.d, place);
  const mo = moonHorizontal(now, place.lat, place.lon);
  const full = findPhase(now, 180, 1);
  const when = (u) => {
    if (u == null) return '—';
    const l = local(place, u);
    return `${JOURS_C[l.wd]} ${l.d} ${MOIS_C[l.m - 1]}`;
  };

  // Soleil : les trois grandes heures
  let big;
  if (day.polarDay) big = `<div class="wl-polar">Le Soleil reste levé toute la journée<small>Hauteur maximale ${Math.round(day.maxAlt)}° à ${t(day.noon)}</small></div>`;
  else if (day.polarNight) big = `<div class="wl-polar">Le Soleil ne se lève pas aujourd’hui<small>Nuit polaire</small></div>`;
  else {
    big = `<div class="wl-big">
      <div><small>${ICONS.sunUp}Lever</small><b>${t(day.sunrise)}</b></div>
      <div><small>Midi solaire</small><b>${t(day.noon)}</b></div>
      <div><small>${ICONS.sunDown}Coucher</small><b>${t(day.sunset)}</b></div>
    </div>`;
  }
  const lenRow = day.polarDay || day.polarNight ? '' : `<div class="wl-len"><span>Durée du jour</span><b>${fmtDuration(day.dayLength)}</b></div>`;

  // les moments du jour en grandes cases : le matin à gauche, le soir à droite
  const tile = (col, name, v) => `<div class="wl-tile" style="--c:${col}"><small>${name}</small><b>${v}</b></div>`;
  const pair = (col, nm, ns, m, e) => tile(col, nm, m) + tile(col, ns, e);
  const tiles = `<div class="wl-cols"><span>${ICONS.sunUp}Matin</span><span>${ICONS.sunDown}Soir</span></div>
    <div class="wl-tiles">
      ${pair('#ffc24a', 'Fin de l’heure dorée', 'Début de l’heure dorée', t(day.goldenEndMorning), t(day.goldenStartEvening))}
      ${pair('#e58a7a', 'Aube civile', 'Crépuscule civil', t(day.civilDawn), t(day.civilDusk))}
      ${pair('#9a6fc4', 'Aube nautique', 'Crépuscule nautique', t(day.nauticalDawn), t(day.nauticalDusk))}
      ${pair('#5d6fd0', 'Aube astronomique', 'Crépuscule astro.', t(day.astroDawn), t(day.astroDusk))}
      ${day.sunset != null && next.sunrise != null ? pair('#8ea0ff', 'Fin nuit aéronautique', 'Début nuit aéronautique', fmtMin(day.sunrise - 30), fmtMin(day.sunset + 30)) : ''}
    </div>`;

  // Lune
  const mRise = moon.rise != null ? fmtMin(moon.rise) : moon.alwaysUp ? 'toute la journée' : '—';
  const mSet = moon.set != null ? fmtMin(moon.set) : '—';
  const moonHtml = `<div class="wl-ph">${moonPhaseSVG(mo.elong)}<div><b>${moonPhaseName(mo.elong)}</b><span>éclairée à ${Math.round(mo.illum * 100)} % · pleine lune ${when(full)}</span></div></div>
    <div class="wl-tiles">${tile('#f3eedf', 'Lever de la Lune', mRise)}${tile('#b8b2a2', 'Coucher de la Lune', mSet)}</div>`;

  return {
    key: dayKey(L),
    date: `${JOURS[L.wd]} ${L.d} ${MOIS[L.m - 1]}`,
    html: `<section><h2>${ICONS.sun}Soleil</h2>${big}${lenRow}${tiles}</section>
      <section><h2>${ICONS.moon}Lune</h2>${moonHtml}</section>`,
  };
}

// L'heure actuelle : fond et petite ligne « en ce moment »
function nowLine(place) {
  const now = Date.now();
  const s = sunHorizontal(now, place.lat, place.lon);
  const L = local(place, now);
  return { bg: skyGradient(s.geoAlt), text: `${fmtMin(L.min)} · ${phaseName(s.geoAlt)}`, key: dayKey(L) };
}

export function initWelcome(getPlace) {
  const root = document.getElementById('welcome');
  if (!root) return;
  const q = new URLSearchParams(location.search);
  // les tests automatiques passent directement à l'app (sauf ?welcome)
  if (navigator.webdriver && !q.has('welcome')) { root.remove(); return; }
  const card = root.querySelector('#wCard'), btn = root.querySelector('#wEnter');
  let key = null, timer = 0;
  const refresh = () => {
    const place = getPlace();
    const n = nowLine(place);
    root.style.background = n.bg;
    root.querySelector('#wNow').textContent = n.text;
    if (n.key !== key) {
      const b = build(place);
      key = b.key;
      root.querySelector('#wDate').textContent = b.date;
      root.querySelector('#wPlace').textContent = place.name + (place.detail ? ' · ' + place.detail : '');
      card.innerHTML = b.html;
    }
  };
  refresh();
  root.classList.add('in');
  timer = setInterval(() => { if (!document.hidden) refresh(); }, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && timer) refresh(); });

  // le bouton s'enfonce sous le doigt, remonte, puis on entre
  const down = () => btn.classList.add('down');
  const up = () => btn.classList.remove('down');
  btn.addEventListener('pointerdown', down);
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) btn.addEventListener(ev, up);
  let gone = false;
  btn.addEventListener('click', () => {
    if (gone) return;
    gone = true;
    btn.classList.add('down');
    setTimeout(() => {
      btn.classList.remove('down');
      btn.classList.add('pop');
      root.classList.add('out');
      clearInterval(timer); timer = 0;
      setTimeout(() => root.remove(), 700);
    }, 140);
  });
}
