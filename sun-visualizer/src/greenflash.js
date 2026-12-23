// Rayon vert : signalé quand le Soleil se couche (ou se lève) sur un horizon marin dégagé.
// 1) l'horizon dans la direction du coucher est-il la mer ? (altitudes Open-Meteo le long de la direction)
// 2) le ciel y sera-t-il dégagé ? (nuages bas et moyens, visibilité, prévus au point de l'horizon)
import * as AE from 'astronomy-engine';

const KEY = 'sunvisualizer:gf';
const R_E = 6371;
const DAY = 86400000;

// point à d km dans la direction az depuis (lat, lon)
function dest(lat, lon, az, d) {
  const p1 = lat * Math.PI / 180, l1 = lon * Math.PI / 180, b = az * Math.PI / 180, dr = d / R_E;
  const p2 = Math.asin(Math.sin(p1) * Math.cos(dr) + Math.cos(p1) * Math.sin(dr) * Math.cos(b));
  const l2 = l1 + Math.atan2(Math.sin(b) * Math.sin(dr) * Math.cos(p1), Math.cos(dr) - Math.sin(p1) * Math.sin(p2));
  return [p2 * 180 / Math.PI, ((l2 * 180 / Math.PI + 540) % 360) - 180];
}

// lever / coucher du Soleil d'un jour (UTC ms) et sa direction
function sunEvents(lat, lon, t0, days) {
  const obs = new AE.Observer(lat, lon, 0), out = [];
  for (let k = 0; k < days; k++) {
    const start = new Date(t0 + k * DAY);
    for (const [kind, dir] of [['set', -1], ['rise', 1]]) {
      const r = AE.SearchRiseSet(AE.Body.Sun, obs, dir, start, 1);
      if (!r) continue;
      const eq = AE.Equator(AE.Body.Sun, r, obs, true, true), h = AE.Horizon(r, obs, eq.ra, eq.dec, 'normal');
      out.push({ kind, t: r.date.getTime(), az: h.azimuth });
    }
  }
  return out.sort((a, b) => a.t - b.t);
}

function readCache() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }

// l'horizon dans la direction az est-il la mer ? (mis en cache : le relief ne change pas)
async function seaHorizon(lat, lon, az) {
  const k = lat.toFixed(2) + ',' + lon.toFixed(2) + ',' + Math.round(az / 3) * 3;
  const C = readCache();
  if (k in C) return C[k];
  const pts = [];
  for (let d = 2; d <= 60; d += 2) pts.push(dest(lat, lon, az, d));
  const url = 'https://api.open-meteo.com/v1/elevation?latitude=' + pts.map((p) => p[0].toFixed(4)).join(',') + '&longitude=' + pts.map((p) => p[1].toFixed(4)).join(',');
  const r = await fetch(url);
  if (!r.ok) throw new Error('elev');
  const j = await r.json(), el = j.elevation || [];
  // au-delà de 8 km, presque tout doit être la mer (altitude 0) ; près de la côte, pas de colline qui masque
  const far = el.slice(3), sea = far.filter((h) => h <= 0.5).length / Math.max(1, far.length);
  const near = el.slice(0, 3), blocked = near.some((h) => h > 120);
  const ok = sea >= 0.88 && !blocked;
  C[k] = ok;
  try { localStorage.setItem(KEY, JSON.stringify(C)); } catch (e) {}
  return ok;
}

// prévision des nuages au point de l'horizon (40 km), heure par heure sur 7 jours
async function horizonWeather(lat, lon) {
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat.toFixed(3) + '&longitude=' + lon.toFixed(3) + '&hourly=cloud_cover_low,cloud_cover_mid,visibility&forecast_days=7&timezone=UTC';
  const r = await fetch(url);
  if (!r.ok) throw new Error('wx');
  const j = await r.json(), H = j.hourly;
  return H.time.map((t, i) => ({ t: Date.parse(t + 'Z'), low: H.cloud_cover_low[i], mid: H.cloud_cover_mid[i], vis: H.visibility[i] }));
}

export function chanceOf(w) {
  if (!w || w.low == null) return null;
  const vis = w.vis == null ? 30000 : w.vis;
  if (w.low < 12 && w.mid < 30 && vis >= 30000) return 3;
  if (w.low < 30 && w.mid < 55 && vis >= 15000) return 2;
  return 1;
}
export const CHANCE = [null, 'faible', 'moyenne', 'bonne'];

// résultat : { coast: bool, events: [{kind, t, az, chance (1..3 ou null)}] } — mis en cache 30 min
let memo = null;
export async function greenFlash(place, now = Date.now()) {
  const key = place.lat.toFixed(2) + ',' + place.lon.toFixed(2);
  if (memo && memo.key === key && Date.now() - memo.at < 30 * 60000) return memo.res;
  const ev = sunEvents(place.lat, place.lon, now - 3 * 3600000, 7).filter((e) => e.t > now - 3600000);
  if (!ev.length) return { coast: false, events: [] };
  const set0 = ev.find((e) => e.kind === 'set'), rise0 = ev.find((e) => e.kind === 'rise');
  const [seaSet, seaRise] = await Promise.all([set0 ? seaHorizon(place.lat, place.lon, set0.az) : false, rise0 ? seaHorizon(place.lat, place.lon, rise0.az) : false]);
  const keep = ev.filter((e) => (e.kind === 'set' ? seaSet : seaRise));
  const res = { coast: !!keep.length, events: [] };
  if (keep.length) {
    const wx = {};
    for (const kind of ['set', 'rise']) {
      const e0 = keep.find((e) => e.kind === kind);
      if (!e0) continue;
      const [hl, ho] = dest(place.lat, place.lon, e0.az, 40);
      wx[kind] = await horizonWeather(hl, ho).catch(() => null);
    }
    res.events = keep.map((e) => {
      const W = wx[e.kind];
      let w = null;
      if (W) { let bd = 2 * 3600000; for (const x of W) { const d = Math.abs(x.t - e.t); if (d < bd) { bd = d; w = x; } } }
      return { ...e, chance: chanceOf(w) };
    });
  }
  memo = { key, at: Date.now(), res };
  return res;
}
