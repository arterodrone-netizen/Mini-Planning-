// Calculs astronomiques : position du Soleil (algorithme NOAA), temps sidéral,
// fuseaux horaires et heures de lever / coucher.

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const norm360 = (x) => ((x % 360) + 360) % 360;

export function julianDay(utcMs) {
  return utcMs / 86400000 + 2440587.5;
}

// Coordonnées équatoriales du Soleil (degrés)
export function sunEquatorial(utcMs) {
  const jd = julianDay(utcMs);
  const T = (jd - 2451545) / 36525;
  const L0 = norm360(280.46646 + T * (36000.76983 + T * 0.0003032));
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const Mr = M * D2R;
  const C =
    Math.sin(Mr) * (1.914602 - T * (0.004817 + 0.000014 * T)) +
    Math.sin(2 * Mr) * (0.019993 - 0.000101 * T) +
    Math.sin(3 * Mr) * 0.000289;
  const trueLong = L0 + C;
  const omega = (125.04 - 1934.136 * T) * D2R;
  const lambda = (trueLong - 0.00569 - 0.00478 * Math.sin(omega)) * D2R;
  const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const eps = (eps0 + 0.00256 * Math.cos(omega)) * D2R;
  const dec = Math.asin(Math.sin(eps) * Math.sin(lambda));
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda));
  return { ra: norm360(ra * R2D), dec: dec * R2D };
}

// Temps sidéral local (degrés)
export function localSiderealDeg(utcMs, lonDeg) {
  const jd = julianDay(utcMs);
  const T = (jd - 2451545) / 36525;
  const gmst = 280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * T * T - (T * T * T) / 38710000;
  return norm360(gmst + lonDeg);
}

// Équatorial -> horizontal. Renvoie hauteur / azimut (degrés, azimut depuis le nord vers l'est)
export function equToHorizontal(raDeg, decDeg, lstDeg, latDeg) {
  const H = (lstDeg - raDeg) * D2R;
  const d = decDeg * D2R;
  const p = latDeg * D2R;
  const east = -Math.cos(d) * Math.sin(H);
  const north = Math.cos(p) * Math.sin(d) - Math.sin(p) * Math.cos(d) * Math.cos(H);
  const up = Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(H);
  return { alt: Math.asin(Math.max(-1, Math.min(1, up))) * R2D, az: norm360(Math.atan2(east, north) * R2D) };
}

// Réfraction atmosphérique (degrés), formule de Sæmundsson
const saem = (h) => 1.02 / Math.tan((h + 10.3 / (h + 5.11)) * D2R) / 60;
const R1 = saem(-1), S1 = (saem(-0.99) - saem(-1.01)) / 0.02;
export function refraction(altDeg) {
  if (altDeg >= -1) return Math.max(0, saem(altDeg));
  // sous l'horizon : la correction s'éteint en douceur (raccord lisse, sans cassure de la trajectoire)
  if (altDeg <= -6) return 0;
  const t = (altDeg + 6) / 5; // 0 à −6°, 1 à −1°
  // Hermite : valeur 0 et pente 0 à −6°, valeur et pente de la formule à −1°
  const h00 = 2 * t ** 3 - 3 * t ** 2 + 1, h10 = t ** 3 - 2 * t ** 2 + t, h01 = -2 * t ** 3 + 3 * t ** 2, h11 = t ** 3 - t ** 2;
  return Math.max(0, h01 * R1 + h11 * 5 * S1 + 0 * h00 + 0 * h10);
}

export function sunHorizontal(utcMs, lat, lon) {
  const eq = sunEquatorial(utcMs);
  const lst = localSiderealDeg(utcMs, lon);
  const hz = equToHorizontal(eq.ra, eq.dec, lst, lat);
  return { alt: hz.alt + refraction(hz.alt), geoAlt: hz.alt, az: hz.az, lst };
}

// ---------- Fuseaux horaires ----------
const dtfCache = new Map();
function dtf(tz) {
  let f = dtfCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', second: 'numeric',
    });
    dtfCache.set(tz, f);
  }
  return f;
}

// Décalage (minutes) entre l'heure locale du fuseau et UTC à l'instant donné
// Le décalage ne change qu'aux changements d'heure : mémorisé par quart d'heure (Intl est lent, surtout sur Safari)
const tzCache = new Map();
export function tzOffsetMinutes(tz, utcMs) {
  const key = tz + '|' + Math.floor(utcMs / 900000);
  const c = tzCache.get(key);
  if (c !== undefined) return c;
  const v = tzOffsetRaw(tz, utcMs);
  if (tzCache.size > 20000) tzCache.clear();
  tzCache.set(key, v);
  return v;
}
function tzOffsetRaw(tz, utcMs) {
  try {
    const parts = {};
    for (const p of dtf(tz).formatToParts(new Date(utcMs))) parts[p.type] = p.value;
    const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour % 24, +parts.minute, +parts.second);
    return Math.round((asUtc - Math.floor(utcMs / 1000) * 1000) / 60000);
  } catch (e) {
    return 0;
  }
}

// Heure locale (minutes depuis minuit) d'une date -> instant UTC (ms)
export function localToUtc(year, month, day, minutes, tz, fallbackOffset) {
  const wall = Date.UTC(year, month - 1, day, 0, 0) + minutes * 60000;
  if (!tz) return wall - (fallbackOffset || 0) * 60000;
  let guess = wall - tzOffsetMinutes(tz, wall) * 60000;
  guess = wall - tzOffsetMinutes(tz, guess) * 60000;
  return guess;
}

// Instants (minutes locales) où la hauteur du Soleil franchit un seuil, sur la journée
function crossings(alts, threshold) {
  const res = [];
  for (let i = 1; i < alts.length; i++) {
    const a = alts[i - 1] - threshold;
    const b = alts[i] - threshold;
    if ((a < 0 && b >= 0) || (a >= 0 && b < 0)) {
      const f = a / (a - b);
      res.push({ min: (i - 1 + f) * STEP, rising: b >= 0 });
    }
  }
  return res;
}
const STEP = 2; // minutes

// Analyse complète d'une journée
export function analyseDay(year, month, day, place) {
  const n = Math.floor(1440 / STEP) + 1;
  const alts = new Float32Array(n);
  const geo = new Float32Array(n);
  const azs = new Float32Array(n);
  let maxAlt = -90, maxMin = 0;
  for (let i = 0; i < n; i++) {
    const m = i * STEP;
    const utc = localToUtc(year, month, day, m, place.tz, place.offset);
    const s = sunHorizontal(utc, place.lat, place.lon);
    alts[i] = s.alt; geo[i] = s.geoAlt; azs[i] = s.az;
    if (s.alt > maxAlt) { maxAlt = s.alt; maxMin = m; }
  }
  const first = (list, rising) => {
    const c = list.find((x) => x.rising === rising);
    return c ? c.min : null;
  };
  const sr = crossings(geo, -0.833);
  const civ = crossings(geo, -6);
  const nau = crossings(geo, -12);
  const ast = crossings(geo, -18);
  const golden = crossings(geo, 6);
  const blue = crossings(geo, -4);
  const azAt = (min) => {
    if (min == null) return null;
    const i = Math.min(n - 2, Math.floor(min / STEP));
    const f = min / STEP - i;
    let a0 = azs[i], a1 = azs[i + 1];
    if (a1 - a0 > 180) a0 += 360; else if (a0 - a1 > 180) a1 += 360;
    return ((a0 + (a1 - a0) * f) % 360 + 360) % 360;
  };
  let dayLength = 0;
  for (let i = 1; i < n; i++) if (geo[i] > -0.833) dayLength += STEP;
  const rise = first(sr, true), set = first(sr, false);
  // durée du jour précise (à la seconde) quand le Soleil se lève et se couche
  if (rise != null && set != null) dayLength = set > rise ? set - rise : 1440 - (rise - set);
  return {
    sunriseAz: azAt(rise), sunsetAz: azAt(set),
    alts, azs, geo, step: STEP,
    sunrise: first(sr, true), sunset: first(sr, false),
    civilDawn: first(civ, true), civilDusk: first(civ, false),
    nauticalDawn: first(nau, true), nauticalDusk: first(nau, false),
    astroDawn: first(ast, true), astroDusk: first(ast, false),
    goldenEndMorning: first(golden, true), goldenStartEvening: first(golden, false),
    blueStartMorning: first(blue, true), blueEndEvening: first(blue, false),
    noon: maxMin, maxAlt,
    dayLength: Math.min(1440, dayLength),
    polarDay: sr.length === 0 && geo[0] > -0.833,
    polarNight: sr.length === 0 && geo[0] <= -0.833,
  };
}

export function phaseName(geoAlt) {
  if (geoAlt >= 6) return 'Jour';
  if (geoAlt >= -0.833) return 'Heure dorée';
  if (geoAlt >= -4) return 'Crépuscule civil';
  if (geoAlt >= -6) return 'Heure bleue';
  if (geoAlt >= -12) return 'Crépuscule nautique';
  if (geoAlt >= -18) return 'Crépuscule astronomique';
  return 'Nuit';
}

export function directionName(az) {
  const names = ['Nord', 'Nord-Nord-Est', 'Nord-Est', 'Est-Nord-Est', 'Est', 'Est-Sud-Est', 'Sud-Est', 'Sud-Sud-Est',
    'Sud', 'Sud-Sud-Ouest', 'Sud-Ouest', 'Ouest-Sud-Ouest', 'Ouest', 'Ouest-Nord-Ouest', 'Nord-Ouest', 'Nord-Nord-Ouest'];
  return names[Math.round(norm360(az) / 22.5) % 16];
}

export function fmtMin(m) {
  if (m == null) return '—';
  m = Math.round(m);
  m = ((m % 1440) + 1440) % 1440;
  return String(Math.floor(m / 60)).padStart(2, '0') + 'h' + String(m % 60).padStart(2, '0');
}

export function fmtDuration(m) {
  m = Math.round(m);
  return Math.floor(m / 60) + 'h' + String(m % 60).padStart(2, '0');
}
