// La Lune : position précise (théorie de Meeus, chap. 47, termes principaux),
// parallaxe, phase, photométrie, lever / coucher et dates des phases.
import { julianDay, localSiderealDeg, equToHorizontal, refraction, localToUtc, sunEquatorial } from './astro.js';

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const norm360 = (x) => ((x % 360) + 360) % 360;
export const SYNODIC = 29.530588853; // jours
const AU = 149597870.7; // km
const R_MOON = 1737.4; // km
const R_EARTH = 6378.14; // km

// [D, M, M', F, Σl (1e-6 °), Σr (m)]
const LR = [
  [0, 0, 1, 0, 6288774, -20905355], [2, 0, -1, 0, 1274027, -3699111], [2, 0, 0, 0, 658314, -2955968],
  [0, 0, 2, 0, 213618, -569925], [0, 1, 0, 0, -185116, 48888], [0, 0, 0, 2, -114332, -3149],
  [2, 0, -2, 0, 58793, 246158], [2, -1, -1, 0, 57066, -152138], [2, 0, 1, 0, 53322, -170733],
  [2, -1, 0, 0, 45758, -204586], [0, 1, -1, 0, -40923, -129620], [1, 0, 0, 0, -34720, 108743],
  [0, 1, 1, 0, -30383, 104755], [2, 0, 0, -2, 15327, 10321], [0, 0, 1, 2, -12528, 0],
  [0, 0, 1, -2, 10980, 79661], [4, 0, -1, 0, 10675, -34782], [0, 0, 3, 0, 10034, -23210],
  [4, 0, -2, 0, 8548, -21636], [2, 1, -1, 0, -7888, 24208], [2, 1, 0, 0, -6766, 30824],
  [1, 0, -1, 0, -5163, -8379], [1, 1, 0, 0, 4987, -16675], [2, -1, 1, 0, 4036, -12831],
  [2, 0, 2, 0, 3994, -10445], [4, 0, 0, 0, 3861, -11650], [2, 0, -3, 0, 3665, 14403],
  [0, 1, -2, 0, -2689, -7003], [2, 0, -1, 2, -2602, 0], [2, -1, -2, 0, 2390, 10056],
  [1, 0, 1, 0, -2348, 6322], [2, -2, 0, 0, 2236, -9884], [0, 1, 2, 0, -2120, 5751],
  [0, 2, 0, 0, -2069, 0], [2, -2, -1, 0, 2048, -4950], [2, 0, 1, -2, -1773, 4130],
  [2, 0, 0, 2, -1595, 0], [4, -1, -1, 0, 1215, -3958], [0, 0, 2, 2, -1110, 0],
  [3, 0, -1, 0, -892, 3258], [2, 1, 1, 0, -810, 2616], [4, -1, -2, 0, 759, -1897],
  [0, 2, -1, 0, -713, -2117], [2, 2, -1, 0, -700, 2354], [2, 1, -2, 0, 691, 0],
  [2, -1, 0, -2, 596, 0], [4, 0, 1, 0, 549, -1423], [0, 0, 4, 0, 537, -1117],
  [4, -1, 0, 0, 520, -1571], [1, 0, -2, 0, -487, -1739], [2, 1, 0, -2, -399, 0],
  [0, 0, 2, -2, -381, -4421], [1, 1, 1, 0, 351, 0], [3, 0, -2, 0, -340, 0],
  [4, 0, -3, 0, 330, 0], [2, -1, 2, 0, 327, 0], [0, 2, 1, 0, -323, 1165],
  [1, 1, -1, 0, 299, 0], [2, 0, 3, 0, 294, 0],
];
// [D, M, M', F, Σb (1e-6 °)]
const LB = [
  [0, 0, 0, 1, 5128122], [0, 0, 1, 1, 280602], [0, 0, 1, -1, 277693], [2, 0, 0, -1, 173237],
  [2, 0, -1, 1, 55413], [2, 0, -1, -1, 46271], [2, 0, 0, 1, 32573], [0, 0, 2, 1, 17198],
  [2, 0, 1, -1, 9266], [0, 0, 2, -1, 8822], [2, -1, 0, -1, 8216], [2, 0, -2, -1, 4324],
  [2, 0, 1, 1, 4200], [2, 1, 0, -1, -3359], [2, -1, -1, 1, 2463], [2, -1, 0, 1, 2211],
  [2, -1, -1, -1, 2065], [0, 1, -1, -1, -1870], [4, 0, -1, -1, 1828], [0, 1, 0, 1, -1794],
  [0, 0, 0, 3, -1749], [0, 1, -1, 1, -1565], [1, 0, 0, 1, -1491], [0, 1, 1, 1, -1475],
  [0, 1, 1, -1, -1410], [0, 1, 0, -1, -1344], [1, 0, 0, -1, -1335], [0, 0, 3, 1, 1107],
  [4, 0, 0, -1, 1021], [4, 0, -1, 1, 833],
];

// Coordonnées écliptiques géocentriques de la Lune (degrés, km)
const DT = 69.2 * 1000; // temps terrestre − temps universel (ms), ≈ 2025
export function moonEcliptic(utcMs) {
  const T = (julianDay(utcMs + DT) - 2451545) / 36525;
  const Lp = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
  const D = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T) * D2R;
  const M = norm360(357.5291092 + 35999.0502909 * T) * D2R;
  const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T) * D2R;
  const F = norm360(93.272095 + 483202.0175233 * T - 0.0036539 * T * T) * D2R;
  const E = 1 - 0.002516 * T;
  const A1 = (119.75 + 131.849 * T) * D2R, A2 = (53.09 + 479264.29 * T) * D2R, A3 = (313.45 + 481266.484 * T) * D2R;
  let sl = 0, sr = 0, sb = 0;
  for (const [d, m, mp, f, l, r] of LR) {
    const arg = d * D + m * M + mp * Mp + f * F;
    const e = m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E;
    sl += l * e * Math.sin(arg);
    sr += r * e * Math.cos(arg);
  }
  for (const [d, m, mp, f, b] of LB) {
    const e = m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E;
    sb += b * e * Math.sin(d * D + m * M + mp * Mp + f * F);
  }
  const LpR = Lp * D2R;
  sl += 3958 * Math.sin(A1) + 1962 * Math.sin(LpR - F) + 318 * Math.sin(A2);
  sb += -2235 * Math.sin(LpR) + 382 * Math.sin(A3) + 175 * Math.sin(A1 - F) + 175 * Math.sin(A1 + F) +
    127 * Math.sin(LpR - Mp) - 115 * Math.sin(LpR + Mp);
  return { lon: norm360(Lp + sl / 1e6), lat: sb / 1e6, dist: 385000.56 + sr / 1000, T };
}

// Longitude écliptique apparente du Soleil (degrés)
export function sunEclipticLon(utcMs) {
  const T = (julianDay(utcMs + DT) - 2451545) / 36525;
  const L0 = 280.46646 + T * (36000.76983 + T * 0.0003032);
  const M = (357.52911 + T * (35999.05029 - 0.0001537 * T)) * D2R;
  const C = Math.sin(M) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * M) * (0.019993 - 0.000101 * T) + Math.sin(3 * M) * 0.000289;
  const omega = (125.04 - 1934.136 * T) * D2R;
  return norm360(L0 + C - 0.00569 - 0.00478 * Math.sin(omega));
}

function obliquity(T) {
  return (23.4392911 - 0.0130042 * T) * D2R;
}

// Position topocentrique (vue depuis le lieu) : hauteur apparente, azimut, distance, etc.
export function moonHorizontal(utcMs, lat, lon) {
  const ec = moonEcliptic(utcMs);
  const eps = obliquity(ec.T);
  const l = ec.lon * D2R, b = ec.lat * D2R;
  // équatorial géocentrique (km)
  const x = ec.dist * Math.cos(b) * Math.cos(l);
  const y = ec.dist * (Math.cos(b) * Math.sin(l) * Math.cos(eps) - Math.sin(b) * Math.sin(eps));
  const z = ec.dist * (Math.cos(b) * Math.sin(l) * Math.sin(eps) + Math.sin(b) * Math.cos(eps));
  // observateur (km), aplatissement négligé
  const lst = localSiderealDeg(utcMs, lon);
  const p = lat * D2R, th = lst * D2R;
  const ox = R_EARTH * Math.cos(p) * Math.cos(th), oy = R_EARTH * Math.cos(p) * Math.sin(th), oz = R_EARTH * Math.sin(p);
  const tx = x - ox, ty = y - oy, tz = z - oz;
  const dist = Math.hypot(tx, ty, tz);
  const ra = norm360(Math.atan2(ty, tx) * R2D);
  const dec = Math.asin(tz / dist) * R2D;
  const hz = equToHorizontal(ra, dec, lst, lat);
  // phase
  const sl = sunEclipticLon(utcMs);
  const elong = norm360(ec.lon - sl); // 0 = nouvelle Lune, 180 = pleine Lune
  const cpsi = Math.cos(b) * Math.cos((ec.lon - sl) * D2R);
  const psi = Math.acos(Math.max(-1, Math.min(1, cpsi)));
  const phaseAngle = Math.atan2(AU * Math.sin(psi), ec.dist - AU * Math.cos(psi)) * R2D; // α
  const illum = (1 + Math.cos(phaseAngle * D2R)) / 2;
  return {
    alt: hz.alt + refraction(hz.alt), geoAlt: hz.alt, az: hz.az, ra, dec, dist, lst,
    elong, phaseAngle, illum, age: (elong / 360) * SYNODIC, waxing: elong < 180,
    semi: Math.asin(R_MOON / dist) * R2D,
  };
}

// Pôle nord de l'écliptique (≈ axe de rotation de la Lune, à 1,5° près) en coordonnées horizontales
export function eclipticPoleHorizontal(utcMs, lat, lon) {
  const T = (julianDay(utcMs) - 2451545) / 36525;
  return equToHorizontal(270, 90 - obliquity(T) * R2D, localSiderealDeg(utcMs, lon), lat);
}

// ---------- Photométrie ----------
// Éclat intégré relatif à la pleine Lune en fonction de l'angle de phase (Allen)
export function phaseFlux(alphaDeg) {
  const a = Math.min(Math.abs(alphaDeg), 179);
  return Math.pow(10, -0.4 * (0.026 * a + 4e-9 * a * a * a * a));
}
// Loi de Lommel-Seeliger intégrée sur le disque (relative à α = 0), tabulée
const LS_TABLE = (() => {
  const n = 64, out = [];
  let full = 0;
  for (let k = 0; k <= 90; k++) {
    const al = k * 2 * D2R;
    const lx = Math.sin(al), lz = Math.cos(al);
    let s = 0;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = (i + 0.5) / n * 2 - 1, y = (j + 0.5) / n * 2 - 1;
        const r2 = x * x + y * y;
        if (r2 >= 1) continue;
        const mu = Math.sqrt(1 - r2);
        const mu0 = x * lx + mu * lz;
        if (mu0 > 0) s += (2 * mu0) / (mu0 + mu) * mu;
      }
    }
    if (k === 0) full = s;
    out.push(s / full);
  }
  return out;
})();
// Facteur à appliquer à la loi de Lommel-Seeliger pour retrouver l'éclat réel (effet d'opposition…)
export function surgeFactor(alphaDeg) {
  const a = Math.min(178, Math.abs(alphaDeg)) / 2;
  const i = Math.floor(a), f = a - i;
  const ls = LS_TABLE[i] * (1 - f) + LS_TABLE[Math.min(90, i + 1)] * f;
  return phaseFlux(alphaDeg) / Math.max(ls, 1e-4);
}
// Éclairement de la Lune au sol, hors atmosphère, relatif au Soleil (≈ 2,5e-6 à la pleine Lune)
export function moonIrradianceRatio(alphaDeg, distKm) {
  const k = R_MOON / distKm;
  return 0.12 * k * k * phaseFlux(alphaDeg);
}
// Teinte de la lumière lunaire (le sol lunaire renvoie un peu plus le rouge)
export const MOON_TINT = [1.06, 1.0, 0.9];

// ---------- Repère de dessin (vu depuis une direction) ----------
// m : direction observateur -> Lune, s : direction du Soleil, pole : axe lunaire ; tout en coordonnées « monde »
export function moonFrame(m, s, pole, distKm) {
  const k = distKm / AU;
  let L = [s[0] - m[0] * k, s[1] - m[1] * k, s[2] - m[2] * k];
  const ln = Math.hypot(...L);
  L = L.map((v) => v / ln);
  let up = [0, 1, 0];
  if (Math.abs(m[1]) > 0.995) up = [0, 0, -1];
  let right = [m[1] * up[2] - m[2] * up[1], m[2] * up[0] - m[0] * up[2], m[0] * up[1] - m[1] * up[0]];
  const rn = Math.hypot(...right);
  right = right.map((v) => v / rn);
  const upv = [right[1] * m[2] - right[2] * m[1], right[2] * m[0] - right[0] * m[2], right[0] * m[1] - right[1] * m[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const light = [dot(L, right), dot(L, upv), -dot(L, m)];
  const px = dot(pole, right), py = dot(pole, upv);
  return { right, upv, light, rotN: Math.atan2(-px, py) };
}

// ---------- Journée : lever, coucher, culmination ----------
export function analyseMoon(year, month, day, place) {
  const STEP = 10;
  const n = 1440 / STEP + 1;
  const alts = new Float32Array(n), azs = new Float32Array(n);
  const at = (min) => moonHorizontal(localToUtc(year, month, day, min, place.tz, place.offset), place.lat, place.lon);
  let maxAlt = -90, maxMin = 0;
  for (let i = 0; i < n; i++) {
    const p = at(i * STEP);
    alts[i] = p.alt; azs[i] = p.az;
    if (p.alt > maxAlt) { maxAlt = p.alt; maxMin = i * STEP; }
  }
  // seuil : bord supérieur du disque sur l'horizon (réfraction comprise)
  const H0 = -0.27;
  let rise = null, set = null, riseAz = null, setAz = null;
  for (let i = 1; i < n; i++) {
    const a = alts[i - 1] - H0, b = alts[i] - H0;
    if ((a < 0) === (b < 0)) continue;
    let lo = (i - 1) * STEP, hi = i * STEP, flo = a;
    for (let k = 0; k < 7; k++) {
      const mid = (lo + hi) / 2;
      const fm = at(mid).alt - H0;
      if ((fm < 0) === (flo < 0)) { lo = mid; flo = fm; } else hi = mid;
    }
    const t = (lo + hi) / 2;
    if (b >= 0 && rise == null) { rise = t; riseAz = at(t).az; }
    if (b < 0 && set == null) { set = t; setAz = at(t).az; }
  }
  // culmination affinée (seulement si elle a lieu dans la journée, pas au bord)
  const interior = maxMin > 0 && maxMin < 1440;
  if (interior) {
    let lo = Math.max(0, maxMin - STEP), hi = Math.min(1440, maxMin + STEP);
    for (let k = 0; k < 12; k++) {
      const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
      if (at(m1).alt < at(m2).alt) lo = m1; else hi = m2;
    }
    maxMin = (lo + hi) / 2;
    maxAlt = at(maxMin).alt;
  }
  if (!interior) { maxMin = null; }
  return { alts, azs, step: STEP, rise, set, riseAz, setAz, maxAlt, maxMin, alwaysUp: rise == null && set == null && alts[0] > H0, neverUp: rise == null && set == null && alts[0] <= H0 };
}

// ---------- Phases ----------
const elongAt = (t) => norm360(moonEcliptic(t).lon - sunEclipticLon(t));
// Instant (ms UTC) où l'élongation atteint « target » (0, 90, 180, 270), cherché à partir de t0 dans le sens « dir »
export function findPhase(t0, target, dir = 1) {
  const f = (t) => ((elongAt(t) - target + 540) % 360) - 180; // dans ]-180, 180]
  const step = 6 * 3600000 * dir;
  let a = t0, fa = f(a);
  for (let i = 0; i < 140; i++) {
    const b = a + step, fb = f(b);
    // passage croissant par zéro (l'élongation augmente toujours)
    const lo = dir > 0 ? a : b, hi = dir > 0 ? b : a, flo = dir > 0 ? fa : fb, fhi = dir > 0 ? fb : fa;
    if (flo < 0 && fhi >= 0 && fhi - flo < 90) {
      let l = lo, h = hi;
      for (let k = 0; k < 30; k++) {
        const mid = (l + h) / 2;
        if (f(mid) < 0) l = mid; else h = mid;
      }
      return (l + h) / 2;
    }
    a = b; fa = fb;
  }
  return null;
}
export function lunation(t) {
  const start = findPhase(t + 60000, 0, -1);
  const end = findPhase(t, 0, 1);
  const q1 = findPhase(start, 90, 1), full = findPhase(start, 180, 1), q3 = findPhase(start, 270, 1);
  return { start, end, q1, full, q3 };
}

export function moonPhaseName(elong) {
  const e = norm360(elong);
  if (e < 6 || e >= 354) return 'Nouvelle Lune';
  if (e < 84) return 'Premier croissant';
  if (e < 96) return 'Premier quartier';
  if (e < 174) return 'Gibbeuse croissante';
  if (e < 186) return 'Pleine Lune';
  if (e < 264) return 'Gibbeuse décroissante';
  if (e < 276) return 'Dernier quartier';
  return 'Dernier croissant';
}
export function moonEmoji(elong) {
  const e = norm360(elong);
  return ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'][Math.round(e / 45) % 8];
}
export { sunEquatorial };
