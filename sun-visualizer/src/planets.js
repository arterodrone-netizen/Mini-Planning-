// Planètes : positions par les éléments képlériens moyens (JPL, E. M. Standish, valables 1800-2050)
// précision de l'ordre de la minute d'arc pour les planètes intérieures, quelques minutes pour les autres :
// largement assez pour dire où elles sont et si on peut les voir.
import { sunHorizontal, localSiderealDeg, equToHorizontal, tzOffsetMinutes, localToUtc } from './astro.js';

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const norm360 = (x) => ((x % 360) + 360) % 360;

// a (ua), e, I, L, longitude du périhélie, longitude du nœud (degrés) et leurs variations par siècle
const EL = {
  mercury: [0.38709927, 0.20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593, 0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081],
  venus: [0.72333566, 0.00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255, 0.0000039, -0.00004107, -0.0007889, 58517.81538729, 0.00268329, -0.27769418],
  earth: [1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0, 0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0],
  mars: [1.52371034, 0.0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891, 0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343],
  jupiter: [5.202887, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, -0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106],
  saturn: [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, -0.0012506, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794],
  uranus: [19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.9542763, 74.01692503, -0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589],
  neptune: [30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574, 0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664],
};

export const PLANETS = [
  { id: 'mercury', name: 'Mercure', color: '#b8b1a6', size: 3.2, eye: true },
  { id: 'venus', name: 'Vénus', color: '#f1d9a6', size: 4.6, eye: true },
  { id: 'earth', name: 'Terre', color: '#4f93f0', size: 4.8 },
  { id: 'mars', name: 'Mars', color: '#d96a45', size: 4, eye: true },
  { id: 'jupiter', name: 'Jupiter', color: '#dcc29b', size: 8.2, eye: true },
  { id: 'saturn', name: 'Saturne', color: '#e6d197', size: 7, eye: true },
  { id: 'uranus', name: 'Uranus', color: '#9fdfe6', size: 5.6 },
  { id: 'neptune', name: 'Neptune', color: '#6688ee', size: 5.6 },
];

// position héliocentrique, écliptique J2000 (ua)
export function helio(id, utcMs) {
  const T = (utcMs / 86400000 + 2440587.5 - 2451545) / 36525;
  const k = EL[id];
  const a = k[0] + k[6] * T, e = k[1] + k[7] * T, I = (k[2] + k[8] * T) * D2R;
  const L = k[3] + k[9] * T, wp = k[4] + k[10] * T, Om = k[5] + k[11] * T;
  const w = (wp - Om) * D2R, O = Om * D2R;
  const M = norm360(L - wp) * D2R;
  let E = M + e * Math.sin(M);
  for (let i = 0; i < 6; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cw = Math.cos(w), sw = Math.sin(w), cO = Math.cos(O), sO = Math.sin(O), cI = Math.cos(I), sI = Math.sin(I);
  return {
    x: (cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp,
    y: (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp,
    z: sw * sI * xp + cw * sI * yp,
  };
}

// longitude héliocentrique (degrés)
export function helioLon(id, utcMs) {
  const p = helio(id, utcMs);
  return norm360(Math.atan2(p.y, p.x) * R2D);
}

// coordonnées équatoriales vues de la Terre (degrés) et distance (ua)
const EPS = 23.43928 * D2R;
export function geoEquatorial(id, utcMs, earth) {
  const E = earth || helio('earth', utcMs);
  const p = helio(id, utcMs);
  const x = p.x - E.x, y = p.y - E.y, z = p.z - E.z;
  const ye = y * Math.cos(EPS) - z * Math.sin(EPS), ze = y * Math.sin(EPS) + z * Math.cos(EPS);
  const r = Math.hypot(x, ye, ze);
  return { ra: norm360(Math.atan2(ye, x) * R2D), dec: Math.asin(ze / r) * R2D, dist: r };
}

// Planètes visibles à l'œil nu pendant la nuit qui suit la date donnée, depuis le lieu choisi.
// On parcourt la nuit (de midi à midi, heure locale) par pas de 10 min : une planète compte quand
// le Soleil est à plus de 6° sous l'horizon et qu'elle est à plus de 5° au-dessus.
export function visiblePlanets(year, month, day, place) {
  const fb = Math.round(place.lon / 15) * 60;
  const t0 = localToUtc(year, month, day, 12 * 60, place.tz, fb);
  const step = 10, n = (24 * 60) / step;
  const dark = [];
  const out = PLANETS.filter((p) => p.eye).map((p) => ({ ...p, hits: [] }));
  for (let i = 0; i <= n; i++) {
    const t = t0 + i * step * 60000;
    const s = sunHorizontal(t, place.lat, place.lon);
    if (s.alt > -6) continue;
    dark.push(i);
    const lst = localSiderealDeg(t, place.lon);
    const E = helio('earth', t);
    for (const p of out) {
      const q = geoEquatorial(p.id, t, E);
      const h = equToHorizontal(q.ra, q.dec, lst, place.lat);
      if (h.alt > 5) p.hits.push({ i, alt: h.alt, az: h.az, t });
    }
  }
  if (!dark.length) return { noNight: true, list: [] };
  const off = (t) => (place.tz ? tzOffsetMinutes(place.tz, t) : fb);
  const clock = (t) => { const m = Math.round(((t / 60000 + off(t)) % 1440 + 1440) % 1440); return String(Math.floor(m / 60)).padStart(2, '0') + 'h' + String(m % 60).padStart(2, '0'); };
  const list = [];
  for (const p of out) {
    if (!p.hits.length) continue;
    const first = p.hits[0], last = p.hits[p.hits.length - 1];
    const frac = p.hits.length / dark.length;
    // moment de la nuit : en proportion de la nuit noire (du crépuscule à l'aube)
    const d0 = dark[0], span = Math.max(1, dark[dark.length - 1] - d0);
    const a = (first.i - d0) / span, b = (last.i - d0) / span;
    let when;
    if (frac > 0.8) when = 'toute la nuit';
    else if (b < 0.35) when = 'le soir';
    else if (a > 0.65) when = 'le matin';
    else if (a < 0.1) when = 'en début de nuit';
    else if (b > 0.9) when = 'en fin de nuit';
    else when = 'au cœur de la nuit';
    const best = p.hits.reduce((a, b) => (b.alt > a.alt ? b : a));
    list.push({ id: p.id, name: p.name, color: p.color, when, az: best.az, from: clock(first.t), to: clock(last.t), single: first === last, alt: best.alt });
  }
  return { noNight: false, list };
}

// Éclat apparent (magnitude) : distances au Soleil (r) et à la Terre (d), angle de phase i
const MAG = {
  mercury: (i) => -0.42 + 0.038 * i - 0.000273 * i * i + 0.000002 * i * i * i,
  venus: (i) => -4.4 + 0.0009 * i + 0.000239 * i * i - 0.00000065 * i * i * i,
  mars: (i) => -1.52 + 0.016 * i,
  jupiter: (i) => -9.4 + 0.005 * i,
  saturn: () => -8.88,
};
// couleur (indice B-V) des planètes vues à l'œil nu
const BV = { mercury: 0.93, venus: 0.82, mars: 1.36, jupiter: 0.83, saturn: 1.04 };

// les 5 planètes visibles à l'œil nu, vues de la Terre : ascension droite, déclinaison, magnitude, couleur
export function skyPlanets(utcMs) {
  const E = helio('earth', utcMs);
  return PLANETS.filter((p) => p.eye).map((p) => {
    const h = helio(p.id, utcMs);
    const q = geoEquatorial(p.id, utcMs, E);
    const r = Math.hypot(h.x, h.y, h.z), d = q.dist, re = Math.hypot(E.x, E.y, E.z);
    const i = Math.acos(Math.max(-1, Math.min(1, (r * r + d * d - re * re) / (2 * r * d)))) * R2D;
    return { id: p.id, name: p.name, ra: q.ra, dec: q.dec, mag: MAG[p.id](i) + 5 * Math.log10(r * d), bv: BV[p.id] };
  });
}
