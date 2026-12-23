// Météo marine (Open-Meteo, gratuit, sans clé) : vent, rafales, pression, nuages, pluie, vagues, houle, température de l'eau.
// Données horaires sur 7 jours, gardées 45 min en mémoire et dans le téléphone (lisibles hors ligne jusqu'à 12 h).
import { store } from './ui.js';

const FRESH = 45 * 60e3, STALE = 12 * 3600e3;
const mem = new Map();
const pending = new Map();

const W_VARS = 'wind_speed_10m,wind_direction_10m,wind_gusts_10m,pressure_msl,cloud_cover,precipitation';
const M_VARS = 'wave_height,wave_period,wave_direction,swell_wave_height,swell_wave_period,swell_wave_direction,sea_surface_temperature';

function distKm(a, b, c, d) {
  const R = 6371, r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r;
  return Math.hypot(x, y) * R;
}

async function download(p) {
  const q = `latitude=${p.lat.toFixed(3)}&longitude=${p.lon.toFixed(3)}&forecast_days=7&past_days=1&timeformat=unixtime`;
  const [w, m] = await Promise.all([
    fetch(`https://api.open-meteo.com/v1/forecast?${q}&hourly=${W_VARS}&wind_speed_unit=kmh`).then(r => r.ok ? r.json() : null),
    fetch(`https://marine-api.open-meteo.com/v1/marine?${q}&hourly=${M_VARS}&cell_selection=sea`).then(r => r.ok ? r.json() : null).catch(() => null),
  ]);
  if (!w?.hourly?.time?.length) throw new Error('météo indisponible');
  const d = { at: Date.now(), t0: w.hourly.time[0] * 1000, n: w.hourly.time.length, w: {}, m: null };
  for (const k of W_VARS.split(',')) d.w[k] = w.hourly[k];
  // Point de mer trop loin (port en rivière) : pas de vagues affichées
  if (m?.hourly?.time?.length && distKm(p.lat, p.lon, m.latitude, m.longitude) < 25) {
    d.m = { t0: m.hourly.time[0] * 1000, n: m.hourly.time.length };
    for (const k of M_VARS.split(',')) d.m[k] = m.hourly[k];
  }
  return d;
}

// Renvoie tout de suite ce qu'on a (ou null) et appelle onUpdate quand des données neuves arrivent.
export function weatherFor(p, onUpdate) {
  const key = 'wx.' + p.id;
  let d = mem.get(p.id) || store.get(key, null);
  if (d && Date.now() - d.at > STALE) d = null;
  if (d) mem.set(p.id, d);
  if ((!d || Date.now() - d.at > FRESH) && !pending.has(p.id) && navigator.onLine !== false) {
    pending.set(p.id, download(p).then(nd => {
      mem.set(p.id, nd); store.set(key, nd); onUpdate?.(nd);
    }).catch(() => onUpdate?.(null)).finally(() => pending.delete(p.id)));
  }
  return d;
}

// Valeurs à l'instant t (interpolées entre deux heures ; directions par le chemin le plus court)
function pick(series, t0, n, t, angle) {
  if (!series) return null;
  const f = (t - t0) / 3600e3;
  if (f < 0 || f > n - 1) return null;
  const i = Math.min(n - 2, Math.floor(f)), k = f - i, a = series[i], b = series[i + 1];
  if (a == null || b == null) return a ?? b ?? null;
  if (!angle) return a + (b - a) * k;
  const dd = ((b - a + 540) % 360) - 180;
  return (a + dd * k + 360) % 360;
}
export function weatherAt(d, t) {
  if (!d) return null;
  const W = d.w, M = d.m;
  const o = {
    wind: pick(W.wind_speed_10m, d.t0, d.n, t), dir: pick(W.wind_direction_10m, d.t0, d.n, t, true),
    gust: pick(W.wind_gusts_10m, d.t0, d.n, t), p: pick(W.pressure_msl, d.t0, d.n, t),
    cloud: pick(W.cloud_cover, d.t0, d.n, t), rain: pick(W.precipitation, d.t0, d.n, t),
  };
  if (o.wind == null) return null;
  if (M) Object.assign(o, {
    wave: pick(M.wave_height, M.t0, M.n, t), wper: pick(M.wave_period, M.t0, M.n, t), wdir: pick(M.wave_direction, M.t0, M.n, t, true),
    swell: pick(M.swell_wave_height, M.t0, M.n, t), sper: pick(M.swell_wave_period, M.t0, M.n, t), sdir: pick(M.swell_wave_direction, M.t0, M.n, t, true),
    sst: pick(M.sea_surface_temperature, M.t0, M.n, t),
  });
  // Effet de la pression sur le niveau de la mer : environ 1 cm par hPa d'écart à 1013 hPa
  o.surge = o.p != null ? Math.round(1013 - o.p) : null;
  return o;
}

const SECT = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
export const sector = deg => SECT[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
export const knots = kmh => kmh / 1.852;
// Échelle de Beaufort simplifiée, en mots
export function windWord(kmh) {
  return kmh < 6 ? 'calme' : kmh < 20 ? 'petite brise' : kmh < 29 ? 'jolie brise' : kmh < 39 ? 'bonne brise' : kmh < 50 ? 'vent frais' : kmh < 62 ? 'grand frais' : kmh < 75 ? 'coup de vent' : 'tempête';
}
export function seaWord(m) {
  return m < 0.1 ? 'calme' : m < 0.5 ? 'belle' : m < 1.25 ? 'peu agitée' : m < 2.5 ? 'agitée' : m < 4 ? 'forte' : 'très forte';
}
