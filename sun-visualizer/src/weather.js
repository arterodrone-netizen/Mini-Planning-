// Météo réaliste : prévisions heure par heure d'Open-Meteo (gratuit, sans clé), d'hier à +7 jours.
// Les couches nuageuses (basse, moyenne, haute) pilotent les nuages de l'app ; pluie, neige et brouillard
// donnent les effets. Les données sont gardées pour fonctionner hors connexion.

const KEY = 'sunvisualizer-wx';
const FIELDS = ['cloud_cover', 'cloud_cover_low', 'cloud_cover_mid', 'cloud_cover_high', 'precipitation', 'rain', 'showers', 'snowfall', 'weather_code', 'visibility', 'temperature_2m', 'wind_speed_10m', 'is_day'];
const FRESH = 60 * 60 * 1000; // au-delà d'une heure, on redemande
const KEEP = 12 * 60 * 60 * 1000; // hors connexion : on garde les données 12 h

const placeKey = (lat, lon) => lat.toFixed(2) + ',' + lon.toFixed(2);

function readCache() {
  try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
}
function writeCache(d) {
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* plein : tant pis */ }
}

export function initWeather({ onData }) {
  let data = null; // { key, fetched, t: [...], v: { field: [...] } }
  let busy = null;
  let lastError = null;

  const c = readCache();
  if (c && c.t && c.v) data = c;

  async function load(lat, lon, force) {
    const key = placeKey(lat, lon);
    if (data && data.key === key && !force && Date.now() - data.fetched < FRESH) return 'cache';
    if (busy && busy.key === key) return busy.p;
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat.toFixed(3) + '&longitude=' + lon.toFixed(3) +
      '&hourly=' + FIELDS.join(',') + '&past_days=1&forecast_days=8&timezone=GMT&timeformat=unixtime';
    const p = (async () => {
      const ctl = typeof AbortController === 'function' ? new AbortController() : null;
      const tm = setTimeout(() => ctl && ctl.abort(), 12000);
      try {
        const r = await fetch(url, ctl ? { signal: ctl.signal } : undefined);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const j = await r.json();
        const h = j.hourly;
        if (!h || !Array.isArray(h.time) || !h.time.length) throw new Error('vide');
        const v = {};
        for (const f of FIELDS) v[f] = Array.isArray(h[f]) ? h[f] : [];
        data = { key, fetched: Date.now(), t: h.time.map((s) => s * 1000), v };
        writeCache(data);
        lastError = null;
        onData && onData();
        return 'ok';
      } catch (e) {
        lastError = e && e.name === 'AbortError' ? 'timeout' : 'offline';
        return 'error';
      } finally {
        clearTimeout(tm);
        busy = null;
      }
    })();
    busy = { key, p };
    return p;
  }

  // valeurs interpolées à un instant (ms UTC) ; null si hors des prévisions ou données trop vieilles
  function at(utc, lat, lon) {
    if (!data || data.key !== placeKey(lat, lon)) return null;
    if (Date.now() - data.fetched > KEEP && lastError) return null;
    const t = data.t;
    if (utc < t[0] || utc > t[t.length - 1]) return { outside: true };
    let i = 0;
    // recherche dichotomique
    let lo = 0, hi = t.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (t[m] <= utc) lo = m; else hi = m; }
    i = lo;
    const f = t[i + 1] != null ? (utc - t[i]) / (t[i + 1] - t[i]) : 0;
    const g = (k) => {
      const a = data.v[k][i], b = data.v[k][i + 1];
      if (a == null) return b == null ? 0 : b;
      if (b == null) return a;
      return a + (b - a) * f;
    };
    // code météo : on garde celui de l'heure la plus proche
    const code = data.v.weather_code[f < 0.5 ? i : Math.min(t.length - 1, i + 1)] ?? 0;
    return {
      cover: g('cloud_cover'), low: g('cloud_cover_low'), mid: g('cloud_cover_mid'), high: g('cloud_cover_high'),
      precip: g('precipitation'), rain: g('rain') + g('showers'), snow: g('snowfall'),
      code, vis: data.v.visibility.length ? g('visibility') : 20000, temp: g('temperature_2m'), wind: g('wind_speed_10m'),
    };
  }

  return {
    load, at,
    get fetched() { return data ? data.fetched : 0; },
    get error() { return lastError; },
    hasFor: (lat, lon) => !!data && data.key === placeKey(lat, lon),
  };
}

// ---------- Traduction en nuages de l'app et en effets ----------
const RAINY = (c) => (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95;
const SNOWY = (c) => (c >= 71 && c <= 77) || c === 85 || c === 86;
const STORMY = (c) => c >= 95;
const SHOWERY = (c) => (c >= 80 && c <= 86) || c >= 95;

// renvoie { sel: {id: true}, amts: {id: 0..1} } pour SkyScene.setClouds
export function wxClouds(w) {
  const sel = {}, amts = {};
  if (!w || w.outside) return { sel, amts };
  const L = w.low / 100, M = w.mid / 100, H = w.high / 100;
  const wet = RAINY(w.code) || SNOWY(w.code);
  // nuages bas
  if (L > 0.06 || wet) {
    let id;
    if (SHOWERY(w.code)) id = 'cg';
    else if (L > 0.8 || (wet && L > 0.4) || w.code === 45 || w.code === 48) id = 'st';
    else if (L > 0.35) id = 'sc';
    else id = 'cu';
    sel[id] = true;
    amts[id] = Math.min(1, Math.max(wet ? 0.6 : 0, L));
    // ciel vraiment couvert : une seconde couche bouche les trous
    if (id === 'st' && L > 0.7) { sel.sc = true; amts.sc = 1; }
  }
  // nuages moyens
  if (M > 0.08) { sel.ac = true; amts.ac = Math.min(1, M); }
  // nuages hauts : filaments, puis voile quand c'est bien couvert
  if (H > 0.08) {
    if (H < 0.6) { sel.ci = true; amts.ci = Math.min(1, H * 1.2); } else { sel.cs = true; amts.cs = Math.min(1, H); sel.ci = true; amts.ci = 0.35; }
  }
  return { sel, amts };
}

// pluie / neige (0..1) et brouillard (0..1)
export function wxEffects(w) {
  if (!w || w.outside) return { rain: 0, snow: 0, fog: 0, storm: false };
  let rain = 0, snow = 0;
  const snowy = SNOWY(w.code) || (w.snow > 0.05 && w.rain < w.snow);
  const amount = Math.max(w.precip, w.rain + w.snow * 0.7);
  if (amount > 0.04 || RAINY(w.code) || SNOWY(w.code)) {
    const k = Math.min(1, 0.18 + Math.sqrt(Math.max(0, amount) / 6));
    if (snowy) snow = k; else rain = k;
  }
  const fogCode = w.code === 45 || w.code === 48;
  const fog = Math.max(fogCode ? 0.55 : 0, Math.min(0.85, Math.max(0, (3000 - w.vis) / 3000) * 0.85));
  return { rain, snow, fog, storm: STORMY(w.code) };
}

const DESC = [
  [0, 'Ciel clair'], [1, 'Peu nuageux'], [2, 'Partiellement nuageux'], [3, 'Couvert'],
  [45, 'Brouillard'], [48, 'Brouillard givrant'],
  [51, 'Bruine légère'], [53, 'Bruine'], [55, 'Bruine forte'], [56, 'Bruine verglaçante'], [57, 'Bruine verglaçante'],
  [61, 'Pluie faible'], [63, 'Pluie'], [65, 'Pluie forte'], [66, 'Pluie verglaçante'], [67, 'Pluie verglaçante'],
  [71, 'Neige faible'], [73, 'Neige'], [75, 'Neige forte'], [77, 'Grains de neige'],
  [80, 'Averses'], [81, 'Averses'], [82, 'Fortes averses'], [85, 'Averses de neige'], [86, 'Averses de neige'],
  [95, 'Orage'], [96, 'Orage et grêle'], [99, 'Orage et grêle'],
];
export function wxText(w, night) {
  if (!w || w.outside) return null;
  let d = 'Ciel clair';
  for (const [c, t] of DESC) if (w.code >= c) d = t;
  let ic;
  const c = w.code;
  if (c >= 95) ic = '⛈️';
  else if (SNOWY(c)) ic = '🌨️';
  else if (RAINY(c)) ic = c >= 80 ? '🌦️' : '🌧️';
  else if (c === 45 || c === 48) ic = '🌫️';
  else if (w.cover > 85) ic = '☁️';
  else if (w.cover > 45) ic = night ? '☁️' : '⛅';
  else if (w.cover > 15) ic = night ? '🌙' : '🌤️';
  else ic = night ? '🌙' : '☀️';
  if (c <= 3) d = w.cover > 85 ? 'Couvert' : w.cover > 45 ? 'Nuageux' : w.cover > 15 ? 'Peu nuageux' : 'Ciel clair';
  return { icon: ic, desc: d, temp: Math.round(w.temp), cover: Math.round(w.cover) };
}
