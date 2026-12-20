// Marées : prédiction harmonique hors ligne (constantes calculées à partir des mesures horaires SHOM)
// h(t) = Z0 + Σ f·H·cos(V + u − g)

import { PORTS } from './tidedata.js';

const D2R = Math.PI / 180;
const HOUR = 3600000;

// Constituantes : [nom, Doodson τ s h p N' p1, phase (°), nodal]
// nodal : code des corrections f/u (ou composition)
export const CONST = [
  ['SA', 0, 0, 1, 0, 0, 0, 0, '1'],
  ['SSA', 0, 0, 2, 0, 0, 0, 0, '1'],
  ['MM', 0, 1, 0, -1, 0, 0, 0, 'Mm'],
  ['MSF', 0, 2, -2, 0, 0, 0, 0, '-M2'],
  ['MF', 0, 2, 0, 0, 0, 0, 0, 'Mf'],
  ['2Q1', 1, -3, 0, 2, 0, 0, -90, 'O1'],
  ['SIG1', 1, -3, 2, 0, 0, 0, -90, 'O1'],
  ['Q1', 1, -2, 0, 1, 0, 0, -90, 'O1'],
  ['RHO1', 1, -2, 2, -1, 0, 0, -90, 'O1'],
  ['O1', 1, -1, 0, 0, 0, 0, -90, 'O1'],
  ['M1', 1, 0, 0, 1, 0, 0, 90, 'J1'],
  ['P1', 1, 1, -2, 0, 0, 0, -90, '1'],
  ['S1', 1, 1, -1, 0, 0, 0, 180, '1'],
  ['K1', 1, 1, 0, 0, 0, 0, 90, 'K1'],
  ['J1', 1, 2, 0, -1, 0, 0, 90, 'J1'],
  ['OO1', 1, 3, 0, 0, 0, 0, 90, 'OO1'],
  ['2N2', 2, -2, 0, 2, 0, 0, 0, 'M2'],
  ['MU2', 2, -2, 2, 0, 0, 0, 0, 'M2'],
  ['N2', 2, -1, 0, 1, 0, 0, 0, 'M2'],
  ['NU2', 2, -1, 2, -1, 0, 0, 0, 'M2'],
  ['M2', 2, 0, 0, 0, 0, 0, 0, 'M2'],
  ['LAM2', 2, 1, -2, 1, 0, 0, 180, 'M2'],
  ['L2', 2, 1, 0, -1, 0, 0, 180, 'M2'],
  ['T2', 2, 2, -3, 0, 0, 1, 0, '1'],
  ['S2', 2, 2, -2, 0, 0, 0, 0, '1'],
  ['K2', 2, 2, 0, 0, 0, 0, 0, 'K2'],
  ['MSN2', 2, 3, -2, -1, 0, 0, 0, 'M2*M2'],
  ['2SM2', 2, 4, -4, 0, 0, 0, 0, '-M2'],
  ['MO3', 3, -1, 0, 0, 0, 0, -90, 'M2*O1'],
  ['M3', 3, 0, 0, 0, 0, 0, 180, 'M3'],
  ['MK3', 3, 1, 0, 0, 0, 0, 90, 'M2*K1'],
  ['SK3', 3, 3, -2, 0, 0, 0, 90, 'K1'],
  ['MN4', 4, -1, 0, 1, 0, 0, 0, 'M2*M2'],
  ['M4', 4, 0, 0, 0, 0, 0, 0, 'M2*M2'],
  ['SN4', 4, 1, -2, 1, 0, 0, 0, 'M2'],
  ['MS4', 4, 2, -2, 0, 0, 0, 0, 'M2'],
  ['MK4', 4, 2, 0, 0, 0, 0, 0, 'M2*K2'],
  ['S4', 4, 4, -4, 0, 0, 0, 0, '1'],
  ['2MN6', 6, -1, 0, 1, 0, 0, 0, 'M2*M2*M2'],
  ['M6', 6, 0, 0, 0, 0, 0, 0, 'M2*M2*M2'],
  ['MSN6', 6, 1, -2, 1, 0, 0, 0, 'M2*M2'],
  ['2MS6', 6, 2, -2, 0, 0, 0, 0, 'M2*M2'],
  ['2SM6', 6, 4, -4, 0, 0, 0, 0, 'M2'],
  ['3MN8', 8, -1, 0, 1, 0, 0, 0, 'M2*M2*M2*M2'],
  ['M8', 8, 0, 0, 0, 0, 0, 0, 'M2*M2*M2*M2'],
  ['3MS8', 8, 2, -2, 0, 0, 0, 0, 'M2*M2*M2'],
  ['M10', 10, 0, 0, 0, 0, 0, 0, 'M2*M2*M2*M2*M2'],
];
export const NAMES = CONST.map((c) => c[0]);

// Variables astronomiques (degrés), t en ms UTC
export function astro(t) {
  const T = (t / 86400000 + 2440587.5 - 2451545.0) / 36525;
  const hUT = ((t / HOUR) % 24 + 24) % 24;
  const s = 218.3164477 + 481267.88123421 * T;
  const h = 280.46646 + 36000.76983 * T;
  const p = 83.3532465 + 4069.0137287 * T;
  const N = 125.04452 - 1934.136261 * T;
  const p1 = 282.93735 + 1.71946 * T;
  const tau = 15 * hUT + 180 + h - s;
  return { tau, s, h, p, N, p1 };
}

function nodalBase(code, N) {
  const c = Math.cos(N * D2R), sn = Math.sin(N * D2R);
  const c2 = Math.cos(2 * N * D2R), s2 = Math.sin(2 * N * D2R);
  switch (code) {
    case 'M2': return [1 - 0.037 * c, -2.14 * sn];
    case 'K2': return [1.024 + 0.286 * c + 0.008 * c2, -17.74 * sn + 0.68 * s2];
    case 'K1': return [1.006 + 0.115 * c - 0.009 * c2, -8.86 * sn + 0.68 * s2];
    case 'O1': return [1.009 + 0.187 * c - 0.015 * c2, 10.8 * sn - 1.34 * s2];
    case 'J1': return [1.013 + 0.168 * c - 0.017 * c2, -12.94 * sn + 1.34 * s2];
    case 'OO1': return [1.108 + 0.640 * c + 0.134 * c2, -36.68 * sn + 4.02 * s2];
    case 'Mf': return [1.043 + 0.414 * c, -23.74 * sn + 2.68 * s2];
    case 'Mm': return [1 - 0.130 * c, 0];
    case 'M3': { const f = 1 - 0.037 * c; return [Math.pow(f, 1.5), -3.21 * sn]; }
    default: return [1, 0];
  }
}
function nodal(code, N) {
  if (code === '1') return [1, 0];
  if (code[0] === '-') { const [f, u] = nodalBase(code.slice(1), N); return [f, -u]; }
  let f = 1, u = 0;
  for (const k of code.split('*')) { const [a, b] = nodalBase(k, N); f *= a; u += b; }
  return [f, u];
}

// vitesse angulaire (°/h) de chaque constituante
const RATES = [14.4920521, 0.5490165, 0.0410686, 0.0046418, -0.0022064, 0.0000020];
export const SPEED = CONST.map((c) => c[1] * RATES[0] + c[2] * RATES[1] + c[3] * RATES[2] + c[4] * RATES[3] + c[5] * RATES[4] + c[6] * RATES[5]);

// Pour un instant t : tableaux V+u (rad) et f
export function args(t, out) {
  const a = astro(t);
  const n = CONST.length;
  const V = out ? out.V : new Float64Array(n), F = out ? out.F : new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const c = CONST[i];
    const [f, u] = nodal(c[8], a.N);
    V[i] = (c[1] * a.tau + c[2] * a.s + c[3] * a.h + c[4] * a.p + c[5] * -a.N + c[6] * a.p1 + c[7] + u) * D2R;
    F[i] = f;
  }
  return { V, F };
}

// Station compacte : { z0, amp: Float32Array, pha: Float32Array (rad) }
// Prédiction rapide sur une plage : on calcule V+u au début, puis on avance avec la vitesse (f,u ~ constants sur quelques jours)
export function predictRange(st, t0, stepMin, n) {
  const { V, F } = args(t0);
  const out = new Float32Array(n);
  const k = CONST.length;
  const A = new Float64Array(k), P = new Float64Array(k), W = new Float64Array(k);
  for (let i = 0; i < k; i++) { A[i] = F[i] * st.amp[i]; P[i] = V[i] - st.pha[i]; W[i] = SPEED[i] * D2R * stepMin / 60; }
  for (let j = 0; j < n; j++) {
    let h = st.z0;
    for (let i = 0; i < k; i++) if (A[i]) h += A[i] * Math.cos(P[i] + W[i] * j);
    out[j] = h;
  }
  return out;
}
export function predictAt(st, t) { return predictRange(st, t, 1, 1)[0]; }

// Pleines et basses mers entre t0 et t1 (ms) : [{t, h, high}]
export function extremes(st, t0, t1) {
  const step = 6; // minutes
  const n = Math.ceil((t1 - t0) / (step * 60000)) + 3;
  const s = predictRange(st, t0 - step * 60000, step, n);
  const res = [];
  for (let j = 1; j < n - 1; j++) {
    const a = s[j - 1], b = s[j], c = s[j + 1];
    const hi = b > a && b >= c, lo = b < a && b <= c;
    if (!hi && !lo) continue;
    // parabole pour l'instant exact
    const den = a - 2 * b + c;
    const dx = den ? 0.5 * (a - c) / den : 0;
    const t = t0 - step * 60000 + (j + dx) * step * 60000;
    const h = b - 0.25 * (a - c) * dx;
    if (t < t0 || t >= t1) continue;
    res.push({ t, h, high: hi });
  }
  // supprime les petites oscillations (double pleine mer type Le Havre : on garde la plus haute, sauf écart > 15 cm)
  const m2 = st.amp[NAMES.indexOf('M2')] || 1;
  return cleanExt(res, Math.min(0.12, 0.15 * m2));
}
function cleanExt(e, thr) {
  let changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i + 1 < e.length; i++) {
      if (Math.abs(e[i].h - e[i + 1].h) < thr) {
        // paire minuscule : on retire la paire (oscillation parasite)
        e.splice(i, 2);
        changed = true;
        break;
      }
    }
    // deux du même type consécutifs : garder le plus extrême
    for (let i = 0; i + 1 < e.length; i++) {
      if (e[i].high === e[i + 1].high) {
        const drop = e[i].high ? (e[i].h >= e[i + 1].h ? i + 1 : i) : (e[i].h <= e[i + 1].h ? i + 1 : i);
        e.splice(drop, 1);
        changed = true;
        break;
      }
    }
  }
  return e;
}

// ---------- Ports ----------
let _ports = null;
export function ports() {
  if (_ports) return _ports;
  _ports = PORTS.map(([name, lat, lon, z0, c]) => {
    const amp = new Float32Array(CONST.length), pha = new Float32Array(CONST.length);
    for (let i = 0; i < c.length; i += 3) { amp[c[i]] = c[i + 1] / 1000; pha[c[i]] = c[i + 2] / 10 * D2R; }
    const m2 = amp[NAMES.indexOf('M2')];
    return { name, lat, lon, z0: z0 / 1000, amp, pha, med: m2 < 0.2 };
  });
  return _ports;
}
export function distKm(a, b, c, d) {
  const p = D2R, x = Math.sin((c - a) * p / 2) ** 2 + Math.cos(a * p) * Math.cos(c * p) * Math.sin((d - b) * p / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
}
// port le plus proche : { port, km }
export function nearestPort(lat, lon) {
  let best = null, bk = 1e9;
  for (const p of ports()) { const k = distKm(lat, lon, p.lat, p.lon); if (k < bk) { bk = k; best = p; } }
  return { port: best, km: bk };
}
// la France métropolitaine (grossièrement) : pour le message hors couverture
export function inFrance(lat, lon) {
  if (lat > 41.2 && lat < 43.1 && lon > 8.4 && lon < 9.7) return true; // Corse
  return lat > 42.3 && lat < 51.2 && lon > -5.3 && lon < 8.3;
}

// ---------- Coefficient (référence Brest, enveloppe semi-diurne) ----------
const U_BREST = 3.02;
export function coefficient(t) {
  const br = ports().find((p) => p.name === 'Brest');
  const { V, F } = args(t);
  const mi = NAMES.indexOf('M2');
  let re = 0, im = 0;
  for (let i = 0; i < CONST.length; i++) {
    if (CONST[i][1] !== 2 || CONST[i][0] === 'MSN2' || CONST[i][0] === '2SM2') continue;
    const ph = V[i] - br.pha[i] - (V[mi] - br.pha[mi]);
    re += F[i] * br.amp[i] * Math.cos(ph); im += F[i] * br.amp[i] * Math.sin(ph);
  }
  return Math.max(20, Math.min(120, Math.round(Math.hypot(re, im) / U_BREST * 100)));
}
export function coefWord(c) {
  if (c >= 100) return 'grande marée';
  if (c >= 70) return 'vives-eaux';
  if (c >= 45) return 'marée moyenne';
  return 'mortes-eaux';
}
