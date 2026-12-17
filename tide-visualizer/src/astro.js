// Soleil et Lune : positions simplifiées (précision de l'ordre de la minute), suffisantes pour
// les levers / couchers et les phases de la Lune.
const RAD = Math.PI / 180;
const J2000 = Date.UTC(2000, 0, 1, 12);
const days = t => (t - J2000) / 864e5;
const norm = a => ((a % 360) + 360) % 360;

export function sunLongitude(t) {
  const d = days(t);
  const g = norm(357.529 + 0.98560028 * d), q = norm(280.459 + 0.98564736 * d);
  return norm(q + 1.915 * Math.sin(g * RAD) + 0.020 * Math.sin(2 * g * RAD));
}
export function sunAltitude(t, lat, lon) {
  const d = days(t);
  const g = norm(357.529 + 0.98560028 * d) * RAD, q = norm(280.459 + 0.98564736 * d);
  const L = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * RAD;
  const e = (23.439 - 0.00000036 * d) * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
  const dec = Math.asin(Math.sin(e) * Math.sin(L));
  const gmst = norm(280.46061837 + 360.98564736629 * d);
  const ha = (gmst + lon) * RAD - ra;
  return Math.asin(Math.sin(lat * RAD) * Math.sin(dec) + Math.cos(lat * RAD) * Math.cos(dec) * Math.cos(ha)) / RAD;
}
// Lever et coucher du Soleil (altitude −0,833°) entre start et start + 24 h.
export function sunEvents(start, lat, lon) {
  const f = t => sunAltitude(t, lat, lon) + 0.833;
  const out = { rise: null, set: null };
  const step = 10 * 60e3;
  let t0 = start, f0 = f(t0);
  for (let t1 = start + step; t1 <= start + 864e5; t1 += step) {
    const f1 = f(t1);
    if (f0 <= 0 !== f1 <= 0) {
      let a = t0, b = t1, fa = f0;
      for (let i = 0; i < 20; i++) { const m = (a + b) / 2, fm = f(m); if (fa <= 0 === fm <= 0) { a = m; fa = fm; } else b = m; }
      if (f1 > 0) out.rise ??= (a + b) / 2; else out.set ??= (a + b) / 2;
    }
    t0 = t1; f0 = f1;
  }
  return out;
}

export function moonLongitude(t) {
  const d = days(t);
  const L = 218.316 + 13.176396 * d;
  const M = (134.963 + 13.064993 * d) * RAD;
  const Ms = (357.529 + 0.98560028 * d) * RAD;
  const D = (297.850 + 12.190749 * d) * RAD;
  const F = (93.272 + 13.229350 * d) * RAD;
  return norm(L + 6.289 * Math.sin(M) - 1.274 * Math.sin(2 * D - M) + 0.658 * Math.sin(2 * D)
    + 0.214 * Math.sin(2 * M) - 0.186 * Math.sin(Ms) - 0.114 * Math.sin(2 * F) - 0.059 * Math.sin(2 * D - 2 * M)
    - 0.057 * Math.sin(2 * D - Ms - M) + 0.053 * Math.sin(2 * D + M));
}
// Élongation Lune − Soleil (0 = nouvelle lune, 180 = pleine lune).
export const elongation = t => norm(moonLongitude(t) - sunLongitude(t));
export const illumination = t => (1 - Math.cos(elongation(t) * RAD)) / 2;

export function phaseName(t) {
  const e = elongation(t);
  if (e < 10 || e >= 350) return 'Nouvelle lune';
  if (e < 80) return 'Premier croissant';
  if (e < 100) return 'Premier quartier';
  if (e < 170) return 'Lune gibbeuse croissante';
  if (e < 190) return 'Pleine lune';
  if (e < 260) return 'Lune gibbeuse décroissante';
  if (e < 280) return 'Dernier quartier';
  return 'Dernier croissant';
}

// Prochaines phases principales après t.
export function nextPhases(t, count = 4) {
  const out = [];
  const targets = [0, 90, 180, 270];
  const names = ['Nouvelle lune', 'Premier quartier', 'Pleine lune', 'Dernier quartier'];
  let cur = t;
  while (out.length < count) {
    const e = elongation(cur);
    let k = targets.findIndex(x => x > e + 0.5); if (k < 0) k = 0;
    const target = targets[k];
    const delta = norm(target - e);
    let guess = cur + delta / 12.19 * 864e5;
    for (let i = 0; i < 6; i++) {
      let diff = norm(target - elongation(guess) + 180) - 180;
      guess += diff / 12.19 * 864e5;
    }
    out.push({ t: guess, name: names[k], k });
    cur = guess + 864e5;
  }
  return out;
}
// Phases (nouvelle/pleine lune) dans un intervalle.
export function phasesBetween(a, b) {
  return nextPhases(a - 864e5, 8).filter(p => p.t >= a && p.t < b);
}
