// Ciel profond : galaxies, nébuleuses, amas, Voie lactée et étoiles filantes.
// Pour chaque objet : quand et où le voir les prochaines nuits, et une petite image dessinée à la main.
import { localSiderealDeg, equToHorizontal, sunHorizontal, localToUtc, tzOffsetMinutes } from './astro.js';
import { moonHorizontal } from './moon.js';

// ra, dec (degrés, J2000) · mag · taille (minutes d'arc : grand axe, petit axe) · pa (angle, depuis le nord vers l'est)
// how : 0 œil nu, 1 jumelles, 2 télescope · look : style de l'image
export const DEEP = [
  { id: 'M31', name: 'Galaxie d’Andromède', type: 'gal', con: 'Andromède', ra: 10.68, dec: 41.27, mag: 3.4, size: [178, 63], pa: 35, how: 0, look: 'spiral', desc: 'La grande voisine de la Voie lactée, à 2,5 millions d’années-lumière : l’objet le plus lointain visible à l’œil nu, une tache allongée et laiteuse.' },
  { id: 'M33', name: 'Galaxie du Triangle', type: 'gal', con: 'Triangle', ra: 23.46, dec: 30.66, mag: 5.7, size: [70, 41], pa: 23, how: 1, look: 'spiralOpen', desc: 'Une grande galaxie vue de face, très pâle : il faut un ciel bien noir et des jumelles.' },
  { id: 'M81', name: 'Galaxie de Bode', type: 'gal', con: 'Grande Ourse', ra: 148.89, dec: 69.07, mag: 6.9, size: [27, 14], pa: 157, how: 1, look: 'spiral', desc: 'Une belle spirale près de la Grande Ourse, avec sa voisine M82 à côté.' },
  { id: 'M82', name: 'Galaxie du Cigare', type: 'gal', con: 'Grande Ourse', ra: 148.97, dec: 69.68, mag: 8.4, size: [11, 4], pa: 65, how: 2, look: 'edge', desc: 'Une galaxie vue par la tranche, où naissent des étoiles à toute vitesse.' },
  { id: 'M51', name: 'Galaxie du Tourbillon', type: 'gal', con: 'Chiens de chasse', ra: 202.47, dec: 47.2, mag: 8.4, size: [11, 7], pa: 163, how: 2, look: 'spiralOpen', desc: 'La plus célèbre des spirales, en train de frôler une petite galaxie voisine.' },
  { id: 'M101', name: 'Galaxie du Moulinet', type: 'gal', con: 'Grande Ourse', ra: 210.8, dec: 54.35, mag: 7.9, size: [29, 27], pa: 0, how: 2, look: 'spiralOpen', desc: 'Une grande spirale vue de face, au-dessus de la queue de la Grande Ourse.' },
  { id: 'M104', name: 'Galaxie du Sombrero', type: 'gal', con: 'Vierge', ra: 190.0, dec: -11.62, mag: 8.0, size: [9, 4], pa: 90, how: 2, look: 'sombrero', desc: 'Un bulbe brillant coupé par une bande de poussière : on dirait un chapeau.' },
  { id: 'LMC', name: 'Grand Nuage de Magellan', type: 'gal', con: 'Dorade', ra: 80.89, dec: -69.76, mag: 0.9, size: [645, 550], pa: 170, how: 0, look: 'irregular', desc: 'Une petite galaxie compagne de la nôtre, bien visible à l’œil nu dans l’hémisphère sud.' },
  { id: 'SMC', name: 'Petit Nuage de Magellan', type: 'gal', con: 'Toucan', ra: 13.19, dec: -72.83, mag: 2.7, size: [320, 185], pa: 45, how: 0, look: 'irregular', desc: 'La petite sœur du Grand Nuage, comme un morceau détaché de la Voie lactée.' },
  { id: 'M42', name: 'Nébuleuse d’Orion', type: 'neb', con: 'Orion', ra: 83.82, dec: -5.39, mag: 4.0, size: [85, 60], pa: 0, how: 0, look: 'emission', desc: 'Une pouponnière d’étoiles, visible à l’œil nu sous la ceinture d’Orion comme une étoile floue.' },
  { id: 'M8', name: 'Nébuleuse de la Lagune', type: 'neb', con: 'Sagittaire', ra: 270.9, dec: -24.38, mag: 6.0, size: [90, 40], pa: 90, how: 1, look: 'emission', desc: 'Un grand nuage de gaz rose dans la Voie lactée, facile aux jumelles l’été.' },
  { id: 'NGC3372', name: 'Nébuleuse de la Carène', type: 'neb', con: 'Carène', ra: 161.26, dec: -59.87, mag: 1.0, size: [120, 120], pa: 0, how: 0, look: 'emission', desc: 'La plus brillante des nébuleuses, dans le ciel austral.' },
  { id: 'M57', name: 'Nébuleuse de l’Anneau', type: 'neb', con: 'Lyre', ra: 283.4, dec: 33.03, mag: 8.8, size: [1.4, 1.0], pa: 0, how: 2, look: 'ring', desc: 'Une étoile mourante a soufflé un anneau de gaz : un petit beignet au télescope.' },
  { id: 'M27', name: 'Nébuleuse de l’Haltère', type: 'neb', con: 'Petit Renard', ra: 299.9, dec: 22.72, mag: 7.5, size: [8, 5.6], pa: 30, how: 1, look: 'dumbbell', desc: 'Les restes d’une étoile, en forme de trognon de pomme.' },
  { id: 'M45', name: 'Les Pléiades', type: 'amas', con: 'Taureau', ra: 56.75, dec: 24.12, mag: 1.6, size: [110, 110], pa: 0, how: 0, look: 'pleiades', desc: 'Un petit groupe d’étoiles bleues, très facile à l’œil nu : on en compte six ou sept.' },
  { id: 'M44', name: 'La Ruche', type: 'amas', con: 'Cancer', ra: 130.1, dec: 19.67, mag: 3.7, size: [95, 95], pa: 0, how: 0, look: 'open', desc: 'Un essaim d’étoiles, comme un petit nuage à l’œil nu, superbe aux jumelles.' },
  { id: 'hchi', name: 'Double amas de Persée', type: 'amas', con: 'Persée', ra: 34.75, dec: 57.13, mag: 3.7, size: [60, 30], pa: 90, how: 1, look: 'double', desc: 'Deux amas d’étoiles côte à côte, magnifiques aux jumelles.' },
  { id: 'M13', name: 'Amas d’Hercule', type: 'amas', con: 'Hercule', ra: 250.42, dec: 36.46, mag: 5.8, size: [20, 20], pa: 0, how: 1, look: 'globular', desc: 'Une boule de plusieurs centaines de milliers d’étoiles, la plus belle du ciel nord.' },
  { id: 'wCen', name: 'Oméga du Centaure', type: 'amas', con: 'Centaure', ra: 201.7, dec: -47.48, mag: 3.9, size: [36, 36], pa: 0, how: 0, look: 'globular', desc: 'Le plus grand amas globulaire de la Voie lactée : une étoile floue à l’œil nu.' },
  { id: 'MW', name: 'Centre de la Voie lactée', type: 'vl', con: 'Sagittaire', ra: 266.42, dec: -29.01, mag: 0, size: [1800, 600], pa: 58, how: 0, look: 'milkyway', desc: 'Le cœur de notre galaxie : la partie la plus brillante et la plus détaillée de la Voie lactée, loin des lumières.' },
];

// Pluies d'étoiles filantes : radiant (ra, dec), pic (mois, jour), activité, nombre par heure au pic
export const SHOWERS = [
  { id: 'QUA', name: 'Quadrantides', con: 'Bouvier', ra: 230, dec: 49, peak: [1, 3], from: [12, 28], to: [1, 12], zhr: 110, desc: 'Une pluie courte mais intense, au tout début de janvier.' },
  { id: 'LYR', name: 'Lyrides', con: 'Lyre', ra: 271, dec: 34, peak: [4, 22], from: [4, 14], to: [4, 30], zhr: 18, desc: 'Les étoiles filantes du printemps, parfois avec de belles traînées.' },
  { id: 'ETA', name: 'Êta Aquarides', con: 'Verseau', ra: 338, dec: -1, peak: [5, 6], from: [4, 19], to: [5, 28], zhr: 50, desc: 'Des poussières de la comète de Halley, à voir juste avant l’aube.' },
  { id: 'PER', name: 'Perséides', con: 'Persée', ra: 48, dec: 58, peak: [8, 12], from: [7, 17], to: [8, 24], zhr: 100, desc: 'Les « larmes de Saint-Laurent » : la pluie d’étoiles filantes la plus célèbre, par les douces nuits d’août.' },
  { id: 'ORI', name: 'Orionides', con: 'Orion', ra: 95, dec: 16, peak: [10, 21], from: [10, 2], to: [11, 7], zhr: 20, desc: 'Encore des poussières de la comète de Halley, très rapides.' },
  { id: 'LEO', name: 'Léonides', con: 'Lion', ra: 152, dec: 22, peak: [11, 17], from: [11, 6], to: [11, 30], zhr: 15, desc: 'Des étoiles filantes très rapides, venues de la comète Tempel-Tuttle.' },
  { id: 'GEM', name: 'Géminides', con: 'Gémeaux', ra: 112, dec: 33, peak: [12, 14], from: [12, 4], to: [12, 20], zhr: 150, desc: 'La plus riche pluie de l’année : des étoiles filantes lentes et brillantes, toute la nuit.' },
  { id: 'URS', name: 'Ursides', con: 'Petite Ourse', ra: 217, dec: 76, peak: [12, 22], from: [12, 17], to: [12, 26], zhr: 10, desc: 'Une petite pluie autour du solstice d’hiver, près de l’étoile Polaire.' },
];
for (const s of SHOWERS) Object.assign(s, { type: 'filante', how: 0, look: 'meteor', size: [1500, 1500], pa: 0 });

export const TYPE_NAMES = { gal: 'Galaxie', neb: 'Nébuleuse', amas: 'Amas d’étoiles', vl: 'Voie lactée', filante: 'Étoiles filantes', star: 'Étoile', planet: 'Planète', const: 'Constellation' };
export const HOW_NAMES = ['Œil nu', 'Jumelles', 'Télescope'];

const NIGHTS = 7, STEP = 15; // minutes
const diffuse = (o) => o.type === 'gal' || o.type === 'neb' || o.type === 'vl' || o.type === 'filante';

function localDate(place, utc) {
  const off = place.tz ? tzOffsetMinutes(place.tz, utc) : Math.round(place.lon / 15) * 60;
  const d = new Date(utc + off * 60000);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
}
// jours entre deux dates (même année ou pas)
const dayNum = (y, m, d) => Date.UTC(y, m - 1, d) / 86400000;

// Les échantillons de chaque nuit (de 12h à 12h le lendemain) : Soleil, Lune, temps sidéral
function nightSamples(place, now) {
  const L = localDate(place, now - 12 * 3600000); // avant midi : la nuit en cours a commencé la veille
  const nights = [];
  for (let k = 0; k < NIGHTS; k++) {
    const dd = new Date(Date.UTC(L.y, L.m - 1, L.d + k));
    const y = dd.getUTCFullYear(), m = dd.getUTCMonth() + 1, d = dd.getUTCDate();
    const t0 = localToUtc(y, m, d, 720, place.tz, Math.round(place.lon / 15) * 60);
    const S = [];
    let minSun = 90;
    for (let i = 0; i <= 1440 / STEP; i++) {
      const t = t0 + i * STEP * 60000;
      const s = sunHorizontal(t, place.lat, place.lon);
      minSun = Math.min(minSun, s.geoAlt);
      S.push({ t, sun: s.geoAlt, lst: localSiderealDeg(t, place.lon), moon: null });
    }
    // seuil d'obscurité : nuit noire si elle existe, sinon le crépuscule le plus sombre
    const dark = minSun < -18 ? -18 : minSun < -12 ? -12 : Math.min(-6, minSun + 2);
    for (const q of S) if (q.sun < dark) { const mo = moonHorizontal(q.t, place.lat, place.lon); q.moon = { alt: mo.alt, az: mo.az, illum: mo.illum, ra: mo.ra, dec: mo.dec }; }
    nights.push({ y, m, d, t0, S, dark, astro: minSun < -18 });
  }
  return nights;
}

const altF = (a) => (a < 12 ? 0 : a < 20 ? 0.45 + (a - 12) * 0.02 : a < 45 ? 0.61 + (a - 20) * 0.0156 : 1);
function sepDeg(ra1, de1, ra2, de2) {
  const r = Math.PI / 180;
  const c = Math.sin(de1 * r) * Math.sin(de2 * r) + Math.cos(de1 * r) * Math.cos(de2 * r) * Math.cos((ra1 - ra2) * r);
  return Math.acos(Math.max(-1, Math.min(1, c))) / r;
}

// Note d'une nuit pour un objet : 0 (invisible) à 1 (parfait), et le meilleur moment
function rateNight(o, night, place) {
  let best = null;
  for (const q of night.S) {
    if (!q.moon) continue;
    const h = equToHorizontal(o.ra, o.dec, q.lst, place.lat);
    let f = altF(h.alt);
    if (f <= 0) continue;
    // la Lune éclaire le ciel : gênant surtout pour les objets pâles et étendus
    let moonK = 0;
    if (q.moon.alt > 0) {
      const sep = sepDeg(o.ra, o.dec, q.moon.ra, q.moon.dec);
      moonK = q.moon.illum * Math.min(1, 0.55 + q.moon.alt / 60) * (sep < 25 ? 1 : 0.8);
    }
    const faint = diffuse(o) ? (o.how === 0 && o.mag < 2 && o.type !== 'vl' && o.type !== 'filante' ? 0.45 : 0.85) : 0.35;
    f *= 1 - moonK * faint;
    if (!night.astro && diffuse(o)) f *= night.dark <= -12 ? 0.75 : 0.45;
    // étoiles filantes : plus nombreuses quand le radiant est haut, et autour du pic
    if (o.type === 'filante') f *= o._act ? o._act(night) : 0;
    if (!best || f > best.f) best = { f, t: q.t, alt: h.alt, az: h.az, moonUp: moonK > 0.25 };
  }
  return best || { f: 0 };
}

export const QUALITY = (f) => (f >= 0.72 ? { k: 3, w: 'Excellente' } : f >= 0.5 ? { k: 2, w: 'Bonne' } : f >= 0.28 ? { k: 1, w: 'Moyenne' } : f > 0.05 ? { k: 0, w: 'Difficile' } : { k: -1, w: 'Pas visible' });

// « ce soir » : la nuit en cours tant que son meilleur moment n'est pas passé, sinon la suivante
function upcoming(nights, now) {
  const n0 = nights[0];
  if (n0 && n0.f > 0.05 && n0.t < now - 20 * 60000 && nights[1]) return nights[1];
  return n0;
}
// Note des 7 prochaines nuits pour un objet quelconque (étoile, planète, constellation trouvée par la recherche)
let _nk = '', _nights = null;
export function rateItem(o, place, now = Date.now()) {
  const k = place.lat + ',' + place.lon + '/' + Math.floor(now / 1800000);
  if (k !== _nk || !_nights) { _nights = nightSamples(place, now); _nk = k; }
  o.nights = _nights.map((n) => ({ ...rateNight(o, n, place), y: n.y, m: n.m, d: n.d }));
  o.best = o.nights.reduce((a, b) => (b.f > a.f ? b : a), o.nights[0]);
  o.tonight = upcoming(o.nights, now);
  o.visible = o.best.f > 0.05;
  return o;
}

// La liste pour les prochaines nuits, des meilleurs objets aux moins bons
export function planNights(place, now = Date.now()) {
  const nights = nightSamples(place, now);
  const today = localDate(place, now);
  const tn = dayNum(today.y, today.m, today.d);
  const items = [];
  // pluies d'étoiles filantes : celles qui sont actives ou dont le pic arrive dans les 3 semaines
  for (const s of SHOWERS) {
    let pk = null;
    for (const yy of [today.y - 1, today.y, today.y + 1]) {
      const n = dayNum(yy, s.peak[0], s.peak[1]);
      if (n - tn >= -3 && n - tn <= 21 && (pk == null || Math.abs(n - tn) < Math.abs(pk - tn))) pk = n;
    }
    if (pk == null) continue;
    // activité d'une nuit (du soir n au matin n+1) : maximale autour du pic
    const o = { ...s, peakDay: pk - tn };
    o._act = (night) => { const dn = dayNum(night.y, night.m, night.d) + 0.6 - pk; return Math.exp(-Math.abs(dn) / (s.zhr > 60 ? 1.3 : 2.2)); };
    items.push(o);
  }
  for (const o of DEEP) items.push({ ...o });
  for (const o of items) {
    o.nights = nights.map((n) => {
      const r = rateNight(o, n, place);
      return { ...r, y: n.y, m: n.m, d: n.d };
    });
    o.best = o.nights.reduce((a, b) => (b.f > a.f ? b : a), o.nights[0]);
    o.tonight = upcoming(o.nights, now);
    o.visible = o.best.f > 0.05;
    o.score = o.tonight.f * 1.2 + o.best.f * 0.5 + (o.type === 'filante' && o.peakDay <= 7 ? 0.6 : 0) - o.how * 0.06;
  }
  items.sort((a, b) => b.score - a.score);
  return { items, nights };
}

// Position à un instant donné
export function where(o, utc, place) {
  return equToHorizontal(o.ra, o.dec, localSiderealDeg(utc, place.lon), place.lat);
}
// Prochain lever au-dessus de 10° (dans les 24 h), ou null
export function nextRise(o, utc, place) {
  for (let i = 1; i <= 96; i++) {
    const t = utc + i * 15 * 60000;
    if (where(o, t, place).alt > 10) return t;
  }
  return null;
}

// ---------- Images ----------
// petit générateur pseudo-aléatoire, pour que chaque objet ait toujours le même dessin
function rng(seed) {
  let s = 0;
  for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const cache = new Map();
// Dessin de l'objet : son grand axe est vertical (vers le nord), tourné de « pa » vers l'est
export function objectImage(o, size = 256) {
  const key = o.id + '/' + size;
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const R = rng(o.id), S = size / 2;
  g.translate(S, S);
  g.rotate((o.pa || 0) * Math.PI / 180);
  const ratio = o.size ? Math.max(0.12, o.size[1] / o.size[0]) : 1;
  const glow = (x, y, r, col, a) => {
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0));
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  };
  const star = (x, y, r, col) => { glow(x, y, r * 3, col, 0.35); g.fillStyle = col.replace('A', 1); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  g.globalCompositeOperation = 'lighter';
  const L = o.look;
  if (L === 'const') {
    // constellation : ses lignes, projetées autour de son centre (nord en haut, est à gauche comme dans le ciel)
    const d2r = Math.PI / 180, r0 = o.ra * d2r, d0 = o.dec * d2r, half = Math.tan((o.size[0] / 120) * d2r);
    const k = S / half;
    const pr = (ra, de) => {
      const a = ra * d2r - r0, d = de * d2r;
      const cc = Math.sin(d0) * Math.sin(d) + Math.cos(d0) * Math.cos(d) * Math.cos(a);
      return [-(Math.cos(d) * Math.sin(a)) / cc * k, -(Math.cos(d0) * Math.sin(d) - Math.sin(d0) * Math.cos(d) * Math.cos(a)) / cc * k];
    };
    const lw = Math.max(1.5, size / 90);
    g.lineCap = g.lineJoin = 'round';
    for (const [w, col] of [[lw * 4, 'rgba(255,200,90,.22)'], [lw, 'rgba(255,214,130,.95)']]) {
      g.strokeStyle = col; g.lineWidth = w;
      for (const pl of o.lines) {
        g.beginPath();
        for (let i = 0; i < pl.length; i += 2) { const [x, y] = pr(pl[i], pl[i + 1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); }
        g.stroke();
      }
    }
    for (const pl of o.lines) for (let i = 0; i < pl.length; i += 2) { const [x, y] = pr(pl[i], pl[i + 1]); star(x, y, lw * 1.3, 'rgba(255,245,220,A)'); }
    const url = c.toDataURL();
    cache.set(key, url);
    return url;
  }
  if (L === 'spiral' || L === 'spiralOpen') {
    g.save(); g.scale(ratio, 1);
    glow(0, 0, S * 0.95, 'rgba(150,170,230,A)', 0.22);
    const arms = 2, open = L === 'spiralOpen' ? 0.32 : 0.22;
    const nP = Math.round(2600 * Math.min(1, size / 256) + 300);
    for (let i = 0; i < nP; i++) {
      const arm = i % arms, t = R() * 3.2;
      const r = S * 0.06 * Math.exp(open * t * 3.3);
      if (r > S * 0.92) continue;
      const a = t * 3.3 + arm * Math.PI + (R() - 0.5) * 0.55;
      const x = Math.cos(a) * r + (R() - 0.5) * 9, y = Math.sin(a) * r + (R() - 0.5) * 9;
      const blue = R() < 0.25;
      glow(x, y, 2 + R() * 6, blue ? 'rgba(170,200,255,A)' : 'rgba(210,215,240,A)', 0.09);
      if (R() < 0.04) glow(x, y, 3, 'rgba(255,140,190,A)', 0.4);
    }
    glow(0, 0, S * 0.3, 'rgba(255,230,180,A)', 0.75);
    glow(0, 0, S * 0.1, 'rgba(255,248,225,A)', 1);
    g.restore();
  } else if (L === 'edge' || L === 'sombrero') {
    g.save(); g.scale(L === 'sombrero' ? 0.62 : 0.32, 1);
    glow(0, 0, S * 0.95, 'rgba(200,205,235,A)', 0.4);
    glow(0, 0, S * (L === 'sombrero' ? 0.55 : 0.3), 'rgba(255,235,200,A)', 0.85);
    g.restore();
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = 'rgba(30,18,12,.85)';
    g.beginPath(); g.ellipse(L === 'sombrero' ? S * 0.05 : 0, 0, S * (L === 'sombrero' ? 0.08 : 0.045), S * 0.86, 0, 0, 7); g.fill();
    g.globalCompositeOperation = 'lighter';
    if (L === 'edge') for (let i = 0; i < 18; i++) glow((R() - 0.5) * S * 0.25, (R() - 0.5) * S * 0.5, 4 + R() * 7, 'rgba(255,110,120,A)', 0.35);
  } else if (L === 'irregular') {
    g.save(); g.scale(ratio, 1);
    for (let i = 0; i < 70; i++) glow((R() - 0.5) * S * 1.1, (R() - 0.5) * S * 1.4, 12 + R() * 30, 'rgba(200,210,240,A)', 0.12);
    for (let i = 0; i < 260; i++) star((R() - 0.5) * S * 1.2, (R() - 0.5) * S * 1.5, 0.7 + R(), 'rgba(235,240,255,A)');
    for (let i = 0; i < 6; i++) glow((R() - 0.5) * S, (R() - 0.5) * S, 8 + R() * 8, 'rgba(255,120,170,A)', 0.4);
    g.restore();
  } else if (L === 'emission') {
    for (let i = 0; i < 90; i++) {
      const r = Math.pow(R(), 0.8) * S * 0.8, a = R() * 7;
      glow(Math.cos(a) * r * ratio, Math.sin(a) * r, 14 + R() * 34, R() < 0.7 ? 'rgba(255,90,130,A)' : 'rgba(120,170,255,A)', 0.13);
    }
    glow(0, 0, S * 0.35, 'rgba(255,170,190,A)', 0.5);
    glow(0, 0, S * 0.12, 'rgba(230,255,250,A)', 0.8);
    for (let i = 0; i < 40; i++) star((R() - 0.5) * S * 1.7, (R() - 0.5) * S * 1.7, 0.6 + R() * 1.1, 'rgba(240,245,255,A)');
  } else if (L === 'ring') {
    g.save(); g.scale(ratio, 1);
    for (let i = 0; i < 60; i++) { const a = R() * 7; glow(Math.cos(a) * S * 0.5, Math.sin(a) * S * 0.5, S * 0.22, 'rgba(255,120,90,A)', 0.12); }
    for (let i = 0; i < 40; i++) { const a = R() * 7; glow(Math.cos(a) * S * 0.38, Math.sin(a) * S * 0.38, S * 0.18, 'rgba(110,230,210,A)', 0.12); }
    star(0, 0, 2, 'rgba(220,230,255,A)');
    g.restore();
  } else if (L === 'dumbbell') {
    for (const sgn of [-1, 1]) for (let i = 0; i < 30; i++) glow((R() - 0.5) * S * 0.4, sgn * (S * 0.15 + R() * S * 0.45), S * 0.2, 'rgba(110,220,200,A)', 0.12);
    glow(0, 0, S * 0.75, 'rgba(255,110,120,A)', 0.18);
    star(0, 0, 1.8, 'rgba(230,240,255,A)');
  } else if (L === 'pleiades') {
    glow(0, 0, S * 0.9, 'rgba(110,150,255,A)', 0.18);
    const P = [[0, 0, 4], [-0.3, -0.15, 3.2], [0.25, 0.1, 3.4], [0.05, 0.32, 3], [-0.12, 0.2, 2.6], [0.4, -0.25, 2.8], [-0.45, 0.35, 2.4], [0.15, -0.4, 2.2]];
    for (const [x, y, r] of P) { glow(x * S, y * S, r * 9, 'rgba(140,180,255,A)', 0.35); star(x * S, y * S, r * 0.9, 'rgba(225,235,255,A)'); }
    for (let i = 0; i < 35; i++) star((R() - 0.5) * S * 1.6, (R() - 0.5) * S * 1.6, 0.6 + R() * 0.8, 'rgba(200,220,255,A)');
  } else if (L === 'open' || L === 'double') {
    const centers = L === 'double' ? [[0, -S * 0.42], [0, S * 0.42]] : [[0, 0]];
    for (const [cx, cy] of centers) for (let i = 0; i < (L === 'double' ? 70 : 90); i++) {
      const r = Math.pow(R(), 0.7) * S * (L === 'double' ? 0.42 : 0.85), a = R() * 7;
      star(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0.7 + R() * 1.8, R() < 0.2 ? 'rgba(255,215,160,A)' : 'rgba(225,235,255,A)');
    }
  } else if (L === 'globular') {
    glow(0, 0, S * 0.6, 'rgba(255,235,200,A)', 0.4);
    for (let i = 0; i < (size >= 200 ? 700 : 380); i++) {
      const r = Math.pow(R(), 1.9) * S * 0.9, a = R() * 7;
      star(Math.cos(a) * r, Math.sin(a) * r, 0.5 + R() * 0.8, R() < 0.3 ? 'rgba(255,210,160,A)' : 'rgba(235,240,255,A)');
    }
    glow(0, 0, S * 0.2, 'rgba(255,245,225,A)', 0.8);
  } else if (L === 'milkyway') {
    g.save(); g.scale(0.36, 1);
    for (let i = 0; i < 160; i++) glow((R() - 0.5) * S * 0.9, (R() - 0.5) * S * 1.9, 10 + R() * 40, 'rgba(225,215,200,A)', 0.1);
    glow(0, S * 0.1, S * 0.5, 'rgba(255,225,180,A)', 0.35);
    g.restore();
    g.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(8,8,14,.18)'; g.beginPath(); g.ellipse((R() - 0.5) * S * 0.25, (R() - 0.5) * S * 1.8, 4 + R() * 9, 10 + R() * 30, 0, 0, 7); g.fill(); }
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 400; i++) star((R() - 0.5) * S * 0.7, (R() - 0.5) * S * 1.9, 0.4 + R() * 0.6, 'rgba(240,240,255,A)');
  } else if (L === 'star' || L === 'planet') {
    // étoile ou planète : un point lumineux à sa couleur, avec aigrettes pour les étoiles
    const col = o.rgb || '255,240,220';
    glow(0, 0, S * 0.9, 'rgba(' + col + ',A)', 0.18);
    glow(0, 0, S * 0.35, 'rgba(' + col + ',A)', 0.55);
    if (L === 'star') {
      g.strokeStyle = 'rgba(' + col + ',.5)'; g.lineWidth = Math.max(1, S / 60);
      for (const a of [0, Math.PI / 2]) { g.beginPath(); g.moveTo(Math.cos(a) * S * 0.8, Math.sin(a) * S * 0.8); g.lineTo(-Math.cos(a) * S * 0.8, -Math.sin(a) * S * 0.8); g.stroke(); }
    }
    g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, S * (L === 'planet' ? 0.11 : 0.07), 0, 7); g.fill();
  } else if (L === 'meteor') {
    for (let i = 0; i < 14; i++) {
      const a = R() * Math.PI * 2, r0 = S * (0.12 + R() * 0.3), r1 = r0 + S * (0.2 + R() * 0.35);
      const gr = g.createLinearGradient(Math.cos(a) * r0, Math.sin(a) * r0, Math.cos(a) * r1, Math.sin(a) * r1);
      gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.85, 'rgba(220,235,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,1)');
      g.strokeStyle = gr; g.lineWidth = 1.2 + R() * 1.6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); g.stroke();
    }
    glow(0, 0, S * 0.1, 'rgba(255,230,160,A)', 0.6);
  }
  const url = c.toDataURL('image/png');
  cache.set(key, url);
  return url;
}
