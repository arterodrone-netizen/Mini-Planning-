// Moteur de marée : prédiction harmonique (TICON-4) + niveaux SHOM + coefficient.
import { createTidePredictor } from '@neaps/tide-predictor';

const SEMI = new Set(['M2','S2','N2','K2','2N2','MU2','NU2','L2','T2','LAMBDA2','R2','EP2','MA2','MB2','MKS2','2SM2','3L2','3N2','SGM']);
// Unité de hauteur à Brest : (PMVE − NM) / 0,95 avec les valeurs RAM du SHOM.
const U_BREST = (7.05 - 4.14) / 0.95 * 118 / 119; // calé sur le coefficient 119 du 21/03/2015

const cache = new Map();
export function predictor(port) {
  let p = cache.get(port.id);
  if (!p) {
    const cons = port.cons.map(([name, amplitude, phase]) => ({ name, amplitude, phase }));
    p = createTidePredictor(cons, { offset: port.z0 });
    cache.set(port.id, p);
  }
  return p;
}

export function prepare(ports) {
  for (const p of ports) {
    const nm = p.ram ? p.ram.nm : null;
    p.datumComputed = nm == null;
    p.z0 = nm ?? p.z0 ?? 0;
    p.coef = p.reg === 'atl';
    // Type de marée (nombre de forme F = (K1 + O1) / (M2 + S2))
    const A = n => (p.cons.find(c => c[0] === n) || [0, 0])[1];
    const F = (A('K1') + A('O1')) / Math.max(1e-6, A('M2') + A('S2'));
    p.form = F < 0.25 ? 'semi' : F < 1.5 ? 'mixte-semi' : F < 3 ? 'mixte-diurne' : 'diurne';
  }
  const brest = ports.find(p => p.id === 'brest');
  semi = createTidePredictor(brest.cons.filter(c => SEMI.has(c[0])).map(([name, amplitude, phase]) => ({ name, amplitude, phase })));
}
let semi;

export const level = (port, t) => predictor(port).getWaterLevelAtTime({ time: t }).level;

export function timeline(port, start, end, step = 300) {
  return predictor(port).getTimelinePrediction({ start, end, timeFidelity: step }).map(p => ({ t: p.time.getTime(), h: p.level }));
}

export function extremes(port, start, end) {
  return predictor(port).getExtremesPrediction({ start, end }).map(e => ({ t: e.time.getTime(), h: e.level, high: e.high }));
}

// Coefficient (méthode SHOM) : demi-marnage semi-diurne à Brest / unité de hauteur, pour chaque pleine mer de Brest.
const coefCache = new Map();
export function coefficients(start, end) {
  const s = new Date(start.getTime() - 13 * 3600e3), e = new Date(end.getTime() + 13 * 3600e3);
  const key = s.getTime() + ':' + e.getTime();
  if (coefCache.has(key)) return coefCache.get(key);
  const ex = semi.getExtremesPrediction({ start: s, end: e });
  const out = [];
  for (let i = 1; i < ex.length - 1; i++) {
    if (!ex[i].high) continue;
    const amp = (2 * ex[i].level - ex[i - 1].level - ex[i + 1].level) / 4;
    out.push({ t: ex[i].time.getTime(), c: Math.round(amp / U_BREST * 100) });
  }
  coefCache.set(key, out);
  return out;
}
// Coefficient associé à un instant : pleine mer de Brest la plus proche.
export function coefAt(t, list) {
  let best = null, bd = Infinity;
  for (const c of list) { const d = Math.abs(c.t - t); if (d < bd) { bd = d; best = c; } }
  return best ? best.c : null;
}

// Hors Manche-Atlantique, pas de coefficient officiel : on mesure la force de chaque marée
// par rapport aux vives-eaux moyennes du port, sur la même échelle (20 à 120) pour les notes.
export function localStrength(port, start, end) {
  const A = n => (port.cons.find(c => c[0] === n) || [0, 0])[1];
  const ref = 2 * (A('M2') + A('S2') + 0.5 * (A('K1') + A('O1')));
  const ex = extremes(port, new Date(start.getTime() - 14 * 3600e3), new Date(end.getTime() + 14 * 3600e3));
  const out = [];
  for (let i = 1; i < ex.length - 1; i++) {
    if (!ex[i].high) continue;
    const rng = (2 * ex[i].h - ex[i - 1].h - ex[i + 1].h) / 2;
    out.push({ t: ex[i].t, c: Math.max(20, Math.min(120, Math.round(95 * rng / ref))) });
  }
  return out;
}
