// Satellites visibles à l'œil nu : orbites publiées par CelesTrak (groupe « visual », ~150 satellites
// parmi les plus brillants, dont l'ISS, Tiangong et Hubble), calculées avec SGP4 (satellite.js).
// Un satellite se voit quand il est encore éclairé par le Soleil alors que le ciel de l'observateur est sombre.
import { twoline2satrec, propagate, gstime, eciToEcf, ecfToLookAngles, geodeticToEcf } from 'satellite.js';
import { sunEquatorial, refraction } from './astro.js';

const D2R = Math.PI / 180, R2D = 180 / Math.PI;
const KEY = 'sunvisualizer-sats';
const SRC = 'https://celestrak.org/NORAD/elements/gp.php?GROUP=visual&FORMAT=tle';
const FRESH = 12 * 3600 * 1000;
const RE = 6371;
const MAX_AGE = 7 * 86400000; // au-delà, les positions ne veulent plus rien dire

// noms et éclat standard (à 1000 km, à moitié éclairé)
export const NAMED = {
  25544: { name: 'ISS', mag: -1.8 },
  48274: { name: 'Tiangong', mag: -1.1 },
  20580: { name: 'Hubble', mag: 2.2 },
};
export const ISS = 25544;
const DEFAULT_MAG = 3.4;

function tleEpoch(l1) {
  const yy = parseInt(l1.slice(18, 20), 10), day = parseFloat(l1.slice(20, 32));
  const y = yy < 57 ? 2000 + yy : 1900 + yy;
  return Date.UTC(y, 0, 1) + (day - 1) * 86400000;
}

// noms officiels → noms lisibles (« SL-16 R/B » → « Étage de fusée SL-16 », « COSMOS 2251 » → « Cosmos 2251 »)
export function niceName(raw) {
  let n = String(raw || '').replace(/\s+/g, ' ').trim();
  let pre = '';
  if (/\bR\/B\b/.test(n)) { pre = 'Étage de fusée '; n = n.replace(/\s*\bR\/B\b\s*/, ' ').trim(); }
  else if (/\bDEB\b/.test(n)) { pre = 'Débris '; n = n.replace(/\s*\bDEB\b\s*/, ' ').trim(); }
  n = n.replace(/\b([A-Z][A-Z]{3,})\b/g, (w) => w.charAt(0) + w.slice(1).toLowerCase());
  return (pre + n).trim();
}

export function parseTLE(text) {
  const out = [];
  const lines = String(text).split(/\r?\n/).map((l) => l.trimEnd()).filter(Boolean);
  for (let i = 0; i + 2 < lines.length + 1; ) {
    let name = null, l1, l2;
    if (lines[i] && lines[i][0] !== '1') { name = lines[i].trim(); i++; }
    l1 = lines[i]; l2 = lines[i + 1];
    if (!l1 || !l2 || l1[0] !== '1' || l2[0] !== '2') { i++; continue; }
    i += 2;
    try {
      const rec = twoline2satrec(l1, l2);
      if (rec.error) continue;
      const id = parseInt(l1.slice(2, 7), 10);
      const named = NAMED[id];
      out.push({ id, name: named ? named.name : niceName(name || 'Satellite ' + id), named: !!named, mag0: named ? named.mag : DEFAULT_MAG, rec, epoch: tleEpoch(l1) });
    } catch (e) { /* ligne abîmée */ }
  }
  return out;
}

const sunVec = (utc) => {
  const s = sunEquatorial(utc);
  const ra = s.ra * D2R, de = s.dec * D2R;
  return [Math.cos(de) * Math.cos(ra), Math.cos(de) * Math.sin(ra), Math.sin(de)];
};

export function initSats({ onData }) {
  let list = [];
  let fetched = 0, lastError = null, busy = null;
  try {
    const c = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (c && c.text) { list = parseTLE(c.text); fetched = c.fetched || 0; }
  } catch (e) { /* rien */ }

  async function load(force) {
    if (!force && list.length && Date.now() - fetched < FRESH) return 'cache';
    if (busy) return busy;
    busy = (async () => {
      const ctl = typeof AbortController === 'function' ? new AbortController() : null;
      const tm = setTimeout(() => ctl && ctl.abort(), 15000);
      try {
        const r = await fetch(SRC, ctl ? { signal: ctl.signal } : undefined);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const text = await r.text();
        const l = parseTLE(text);
        if (l.length < 3) throw new Error('vide');
        list = l; fetched = Date.now(); lastError = null;
        try { localStorage.setItem(KEY, JSON.stringify({ fetched, text })); } catch (e) { /* plein */ }
        onData && onData();
        return 'ok';
      } catch (e) {
        lastError = 'offline';
        return 'error';
      } finally { clearTimeout(tm); busy = null; }
    })();
    return busy;
  }

  // repère de l'observateur pour un instant donné
  function frameAt(utc, place) {
    const date = new Date(utc);
    const g = gstime(date);
    const gd = { longitude: place.lon * D2R, latitude: place.lat * D2R, height: 0.05 };
    const oe = geodeticToEcf(gd);
    const c = Math.cos(g), s = Math.sin(g);
    return { date, g, gd, obs: [oe.x * c - oe.y * s, oe.x * s + oe.y * c, oe.z], sun: sunVec(utc) };
  }

  // position et éclat d'un satellite ; null s'il est sous l'horizon (marge en degrés) ou inconnu
  function look(sat, F, margin = 0) {
    if (Math.abs(F.date.getTime() - sat.epoch) > MAX_AGE) return null;
    const pv = propagate(sat.rec, F.date);
    const p = pv && pv.position;
    if (!p || !Number.isFinite(p.x)) return null;
    const la = ecfToLookAngles(F.gd, eciToEcf(p, F.g));
    const el = la.elevation * R2D;
    if (el < -margin) return null;
    const P = [p.x, p.y, p.z], S = F.sun;
    // ombre de la Terre (cylindre) : derrière la Terre par rapport au Soleil et assez près de l'axe
    const sp = P[0] * S[0] + P[1] * S[1] + P[2] * S[2];
    let lit = true;
    if (sp < 0) {
      const dx = P[0] - sp * S[0], dy = P[1] - sp * S[1], dz = P[2] - sp * S[2];
      lit = Math.hypot(dx, dy, dz) > RE;
    }
    // éclat : distance et angle de phase (Soleil – satellite – observateur)
    const range = la.rangeSat;
    const o = [F.obs[0] - P[0], F.obs[1] - P[1], F.obs[2] - P[2]];
    const ol = Math.hypot(o[0], o[1], o[2]) || 1;
    const cph = Math.max(-1, Math.min(1, (o[0] * S[0] + o[1] * S[1] + o[2] * S[2]) / ol));
    const ph = Math.acos(cph);
    const Fp = Math.max(1e-3, (Math.sin(ph) + (Math.PI - ph) * Math.cos(ph)) / Math.PI);
    const alt = el + refraction(el);
    const airmass = 1 / Math.max(0.08, Math.sin(Math.max(1, alt) * D2R));
    const mag = sat.mag0 + 5 * Math.log10(range / 1000) - 2.5 * Math.log10(Fp * Math.PI) + 0.2 * (airmass - 1);
    return { id: sat.id, name: sat.name, named: sat.named, alt, az: ((la.azimuth * R2D) % 360 + 360) % 360, range, lit, mag };
  }

  // tous les satellites au-dessus de l'horizon
  function observe(utc, place) {
    const F = frameAt(utc, place);
    const out = [];
    for (const s of list) {
      const r = look(s, F);
      if (r) out.push(r);
    }
    return out;
  }

  const byId = (id) => list.find((s) => s.id === id);

  // passage en cours (ou le prochain point) : la trace dans le ciel, du lever au coucher
  function passPath(id, utc, place) {
    const sat = byId(id);
    if (!sat) return null;
    const at = (t) => look(sat, frameAt(t, place), 90);
    const now = at(utc);
    if (!now || now.alt < 0) return null;
    let t0 = utc, t1 = utc;
    for (let k = 0; k < 120; k++) { const r = at(t0 - 10000); if (!r || r.alt < 0) break; t0 -= 10000; }
    for (let k = 0; k < 120; k++) { const r = at(t1 + 10000); if (!r || r.alt < 0) break; t1 += 10000; }
    const pts = [];
    for (let t = t0 - 10000; t <= t1 + 10000; t += 10000) { const r = at(t); if (r) { r.t = t; pts.push(r); } }
    return { t0, t1, pts };
  }

  // prochains passages visibles (ciel assez sombre, satellite éclairé, à plus de 10° de hauteur)
  function passes(id, fromUtc, place, sunAltAt, days = 4) {
    const sat = byId(id);
    if (!sat) return [];
    const at = (t) => look(sat, frameAt(t, place), 90);
    const res = [];
    const end = fromUtc + days * 86400000;
    let t = fromUtc, prevUp = false, start = 0;
    while (t < end) {
      const r = at(t);
      const up = !!r && r.alt > 0;
      if (up && !prevUp) start = t;
      if (!up && prevUp) res.push([start - 60000, t]);
      prevUp = up;
      t += 60000;
    }
    const out = [];
    for (const [a, b] of res) {
      let vis = null, maxAlt = -90, maxT = 0, minMag = 99, first = null, last = null;
      for (let u = a; u <= b; u += 10000) {
        const r = at(u);
        if (!r || r.alt < 0) continue;
        const dark = sunAltAt(u) < -6;
        if (r.lit && dark && r.alt > 10) {
          if (!first) first = { t: u, az: r.az, alt: r.alt };
          last = { t: u, az: r.az, alt: r.alt };
          if (r.alt > maxAlt) { maxAlt = r.alt; maxT = u; vis = r; }
          minMag = Math.min(minMag, r.mag);
        }
      }
      if (first && last && last.t - first.t >= 60000) out.push({ start: first.t, end: last.t, from: first.az, to: last.az, maxAlt, maxT, maxAz: vis.az, mag: minMag });
    }
    return out;
  }

  return {
    load, observe, passPath, passes,
    // position d'un satellite à un instant précis (même sous l'horizon)
    at(id, utc, place) { const s = byId(id); return s ? look(s, frameAt(utc, place), 90) : null; },
    get count() { return list.length; },
    get fetched() { return fetched; },
    get error() { return lastError; },
    // positions connues pour cette date ?
    knownAt(utc) { const s = byId(ISS) || list[0]; return !!s && Math.abs(utc - s.epoch) <= MAX_AGE; },
  };
}
