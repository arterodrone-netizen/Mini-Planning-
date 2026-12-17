// Fuseaux horaires et formats français.
const H = 3600e3;
const fmtCache = new Map();
function dtf(tz, opts) {
  const k = tz + JSON.stringify(opts);
  let f = fmtCache.get(k);
  if (!f) { f = new Intl.DateTimeFormat('fr-FR', { timeZone: tz, ...opts }); fmtCache.set(k, f); }
  return f;
}

export function parts(tz, t) {
  const o = {};
  for (const p of dtf(tz, { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', weekday: 'short' }).formatToParts(new Date(t))) o[p.type] = p.value;
  return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour % 24, min: +o.minute, s: +o.second, wd: o.weekday };
}
export function offset(tz, t) {
  const p = parts(tz, t);
  return Date.UTC(p.y, p.m - 1, p.d, p.h, p.min, p.s) - Math.floor(t / 1000) * 1000;
}
// Instant UTC correspondant à une heure locale donnée.
export function localToUtc(tz, y, m, d, h = 0, min = 0) {
  const guess = Date.UTC(y, m - 1, d, h, min);
  let t = guess - offset(tz, guess);
  t = guess - offset(tz, t);
  return t;
}
export function dayStart(tz, t) { const p = parts(tz, t); return localToUtc(tz, p.y, p.m, p.d); }
export function addDays(tz, day, n) { const p = parts(tz, day + 12 * H); return localToUtc(tz, p.y, p.m, p.d + n); }
export function sameDay(tz, a, b) { const p = parts(tz, a), q = parts(tz, b); return p.y === q.y && p.m === q.m && p.d === q.d; }

export const hm = (tz, t) => { const p = parts(tz, t); return `${p.h}h${String(p.min).padStart(2, '0')}`; };
export const hmColon = (tz, t) => { const p = parts(tz, t); return `${String(p.h).padStart(2, '0')}:${String(p.min).padStart(2, '0')}`; };
export const dayLong = (tz, t) => dtf(tz, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(t));
export const dayShort = (tz, t) => dtf(tz, { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(t)).replace(/\./g, '');
export const monthYear = (tz, t) => dtf(tz, { month: 'long', year: 'numeric' }).format(new Date(t));
export const weekdayLetter = (tz, t) => dtf(tz, { weekday: 'narrow' }).format(new Date(t));

export function duration(ms) {
  const m = Math.round(Math.abs(ms) / 60000);
  const h = Math.floor(m / 60), r = m % 60;
  if (h === 0) return `${r} min`;
  return r ? `${h} h ${String(r).padStart(2, '0')}` : `${h} h`;
}
export const meters = (h, d = 2) => (h < 0 ? '−' : '') + Math.abs(h).toFixed(d).replace('.', ',') + ' m';
export const num = (h, d = 2) => (h < 0 ? '−' : '') + Math.abs(h).toFixed(d).replace('.', ',');
export const HOUR = H;
