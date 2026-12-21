// Positions précises des astres du système solaire (Astronomy Engine, licence MIT)
// + Cérès par ses éléments orbitaux (Minor Planet Center, époque 2025-11-21).
import * as A from 'astronomy-engine';

const D2R = Math.PI / 180, R2D = 180 / Math.PI;
export const AE = A;
const BODY = { sun: A.Body.Sun, moon: A.Body.Moon, mercury: A.Body.Mercury, venus: A.Body.Venus, earth: A.Body.Earth, mars: A.Body.Mars, jupiter: A.Body.Jupiter, saturn: A.Body.Saturn, uranus: A.Body.Uranus, neptune: A.Body.Neptune, pluto: A.Body.Pluto };
export const time = (utc) => A.MakeTime(new Date(utc));
const EQJ_ECL = A.Rotation_EQJ_ECL(), ECL_EQJ = A.Rotation_ECL_EQJ();

// Cérès : a, e, i, Ω, ω, M à l'époque (jour julien), moyen mouvement (°/jour)
const CERES = { a: 2.7656157, e: 0.0795763, i: 10.58789, node: 80.24963, peri: 73.29974, M: 231.53975, ep: 2461000.5, n: 0.21429712, H: 3.34, G: 0.15 };
function ceresEcl(utc) {
  const jd = utc / 86400000 + 2440587.5;
  const c = CERES, M = ((c.M + c.n * (jd - c.ep)) % 360) * D2R;
  let E = M;
  for (let k = 0; k < 8; k++) E -= (E - c.e * Math.sin(E) - M) / (1 - c.e * Math.cos(E));
  const xp = c.a * (Math.cos(E) - c.e), yp = c.a * Math.sqrt(1 - c.e * c.e) * Math.sin(E);
  const w = c.peri * D2R, O = c.node * D2R, I = c.i * D2R;
  const cw = Math.cos(w), sw = Math.sin(w), cO = Math.cos(O), sO = Math.sin(O), cI = Math.cos(I), sI = Math.sin(I);
  return {
    x: (cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp,
    y: (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp,
    z: sw * sI * xp + cw * sI * yp,
  };
}

// position héliocentrique, écliptique J2000 (ua)
export function helioEcl(id, utc) {
  if (id === 'ceres') return ceresEcl(utc);
  if (id === 'sun') return { x: 0, y: 0, z: 0 };
  const v = A.RotateVector(EQJ_ECL, A.HelioVector(BODY[id], time(utc)));
  return { x: v.x, y: v.y, z: v.z };
}
// vecteur géocentrique équatorial J2000 (ua)
function geoVec(id, t) {
  if (id === 'ceres') {
    const c = ceresEcl(t.date.getTime()), e = A.RotateVector(EQJ_ECL, A.HelioVector(A.Body.Earth, t));
    // temps de lumière : on recule Cérès de la durée du trajet
    const d = Math.hypot(c.x - e.x, c.y - e.y, c.z - e.z);
    const c2 = ceresEcl(t.date.getTime() - d * 499.005 * 1000);
    return A.RotateVector(ECL_EQJ, new A.Vector(c2.x - e.x, c2.y - e.y, c2.z - e.z, t));
  }
  return A.GeoVector(BODY[id], t, true);
}
// ascension droite et déclinaison géocentriques (degrés, J2000) et distance (ua)
export function geoEq(id, utc) {
  const t = time(utc), v = geoVec(id, t);
  const q = A.EquatorFromVector(v);
  return { ra: q.ra * 15, dec: q.dec, dist: q.dist };
}
// éclat apparent (magnitude)
export function magnitude(id, utc) {
  if (id === 'ceres') {
    const t = time(utc), c = ceresEcl(utc), e = A.RotateVector(EQJ_ECL, A.HelioVector(A.Body.Earth, t));
    const r = Math.hypot(c.x, c.y, c.z), d = Math.hypot(c.x - e.x, c.y - e.y, c.z - e.z), re = Math.hypot(e.x, e.y, e.z);
    const a = Math.acos(Math.max(-1, Math.min(1, (r * r + d * d - re * re) / (2 * r * d))));
    const ph1 = Math.exp(-3.33 * Math.pow(Math.tan(a / 2), 0.63)), ph2 = Math.exp(-1.87 * Math.pow(Math.tan(a / 2), 1.22));
    return CERES.H + 5 * Math.log10(r * d) - 2.5 * Math.log10((1 - CERES.G) * ph1 + CERES.G * ph2);
  }
  try { return A.Illumination(BODY[id], time(utc)).mag; } catch (e) { return 0; }
}
// écart angulaire entre deux directions (degrés)
export function sepDeg(ra1, de1, ra2, de2) {
  const c = Math.sin(de1 * D2R) * Math.sin(de2 * D2R) + Math.cos(de1 * D2R) * Math.cos(de2 * D2R) * Math.cos((ra1 - ra2) * D2R);
  return Math.acos(Math.max(-1, Math.min(1, c))) * R2D;
}
// position vue depuis un lieu (topocentrique), J2000 : utile pour la Lune (parallaxe ~1°)
export function topoEq(id, utc, lat, lon) {
  if (id === 'ceres') return geoEq(id, utc);
  const q = A.Equator(BODY[id], time(utc), new A.Observer(lat, lon, 0), false, true);
  return { ra: q.ra * 15, dec: q.dec, dist: q.dist };
}
// hauteur et azimut (degrés, avec réfraction)
export function horizontal(id, utc, lat, lon) {
  const t = time(utc), ob = new A.Observer(lat, lon, 0);
  let ra, dec;
  if (id === 'ceres') { const q = geoEq(id, utc); const d = A.EquatorFromVector(A.RotateVector(A.Rotation_EQJ_EQD(t), A.VectorFromSphere(new A.Spherical(q.dec, q.ra, q.dist), t))); ra = d.ra; dec = d.dec; }
  else { const q = A.Equator(BODY[id], t, ob, true, true); ra = q.ra; dec = q.dec; }
  const h = A.Horizon(t, ob, ra, dec, 'normal');
  return { alt: h.altitude, az: h.azimuth };
}
export const KM_PER_AU = 149597870.7;
