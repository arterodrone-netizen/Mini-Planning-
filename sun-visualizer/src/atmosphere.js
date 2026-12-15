// Modèle physique de l'atmosphère : diffusion de Rayleigh (molécules d'air),
// de Mie (aérosols), diffusion multiple précalculée, absorption par l'ozone (responsable de l'« heure bleue »)
// et ombre de la Terre (ceinture de Vénus). Même modèle en JavaScript (éclairage,
// exposition) et en GLSL (rendu du ciel pixel par pixel).

import { MS_NH, MS_NS, MS_DATA } from './msdata.js';
export { MS_NH, MS_NS, MS_DATA };

export const ATM = {
  RG: 6360, // rayon terrestre (km)
  RT: 6460, // sommet de l'atmosphère (km)
  HR: 8.0, // hauteur d'échelle Rayleigh (km)
  HM: 1.2, // hauteur d'échelle Mie (km)
  BR: [6.6e-3, 13.558e-3, 30.0e-3], // diffusion Rayleigh (1/km)
  BMS: 3.996e-3, // diffusion Mie (1/km)
  BME: 4.4e-3, // extinction Mie (1/km)
  BO: [1.6e-3, 1.881e-3, 0.12e-3], // absorption ozone (1/km)
  G: 0.8, // anisotropie Mie
  OBS: 0.05, // altitude de l'observateur (km)
};

const { RG, RT, HR, HM, BR, BMS, BME, BO, G, OBS } = ATM;

function rayExit(oy, dx, dy, R) {
  // origine (0, oy, 0), direction (dx, dy, dz) unitaire ; distance de sortie de la sphère R
  const b = oy * dy;
  const c = oy * oy - R * R;
  const disc = b * b - c;
  if (disc < 0) return -1;
  return -b + Math.sqrt(disc);
}
function hitsGround(px, py, pz, dx, dy, dz) {
  const b = px * dx + py * dy + pz * dz;
  const c = px * px + py * py + pz * pz - RG * RG;
  const disc = b * b - c;
  if (disc < 0) return false;
  return -b - Math.sqrt(disc) > 0;
}
function opticalToSun(px, py, pz, sx, sy, sz, n) {
  const b = px * sx + py * sy + pz * sz;
  const c = px * px + py * py + pz * pz - RT * RT;
  const tMax = -b + Math.sqrt(Math.max(0, b * b - c));
  const ds = tMax / n;
  let r = 0, m = 0, o = 0;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) * ds;
    const qx = px + sx * t, qy = py + sy * t, qz = pz + sz * t;
    const h = Math.sqrt(qx * qx + qy * qy + qz * qz) - RG;
    r += Math.exp(-h / HR) * ds;
    m += Math.exp(-h / HM) * ds;
    o += Math.max(0, 1 - Math.abs(h - 25) / 15) * ds;
  }
  return [r, m, o];
}
// Échantillonnage bilinéaire de la diffusion multiple
export function msSample(h, mus, out) {
  const x = Math.min(Math.max(Math.sqrt(Math.max(h, 0) / 100), 0), 1) * (MS_NH - 1);
  const y = Math.min(Math.max((mus + 0.5) / 1.5, 0), 1) * (MS_NS - 1);
  const x0 = Math.floor(x), y0 = Math.floor(y);
  const x1 = Math.min(x0 + 1, MS_NH - 1), y1 = Math.min(y0 + 1, MS_NS - 1);
  const fx = x - x0, fy = y - y0;
  for (let k = 0; k < 3; k++) {
    const a = MS_DATA[(y0 * MS_NH + x0) * 3 + k], b = MS_DATA[(y0 * MS_NH + x1) * 3 + k];
    const c = MS_DATA[(y1 * MS_NH + x0) * 3 + k], d = MS_DATA[(y1 * MS_NH + x1) * 3 + k];
    out[k] = (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
  }
  return out;
}
const _ms = [0, 0, 0];
const ext = (r, m, o, k) => Math.exp(-(BR[k] * r + BME * m + BO[k] * o));

export function phaseR(mu) {
  return (3 / (16 * Math.PI)) * (1 + mu * mu);
}
export function phaseM(mu) {
  const g2 = G * G;
  return ((3 / (8 * Math.PI)) * (1 - g2) * (1 + mu * mu)) / ((2 + g2) * Math.pow(1 + g2 - 2 * G * mu, 1.5));
}

// Transmittance de l'atmosphère vers le Soleil depuis l'observateur
export function sunTransmittance(sunElevDeg) {
  const e = (sunElevDeg * Math.PI) / 180;
  const sx = Math.cos(e), sy = Math.sin(e);
  const py = RG + OBS;
  if (hitsGround(0, py, 0, sx, sy, 0)) {
    // juste sous l'horizon géométrique : on prolonge en douceur (bord du disque, réfraction)
    if (sunElevDeg > -1.2) {
      const t = sunTransmittance(0.0);
      const k = Math.max(0, 1 + sunElevDeg / 1.2);
      return t.map((v) => v * k);
    }
    return [0, 0, 0];
  }
  const [r, m, o] = opticalToSun(0, py, 0, sx, sy, 0, 48);
  return [ext(r, m, o, 0), ext(r, m, o, 1), ext(r, m, o, 2)];
}

// Luminance du ciel dans une direction (énergie solaire = 1)
export function skyRadiance(viewElevDeg, viewAzRelDeg, sunElevDeg, steps = 32, lightSteps = 10) {
  const e = (viewElevDeg * Math.PI) / 180;
  const a = (viewAzRelDeg * Math.PI) / 180;
  const dx = Math.cos(e) * Math.cos(a), dy = Math.sin(e), dz = Math.cos(e) * Math.sin(a);
  const se = (sunElevDeg * Math.PI) / 180;
  const sx = Math.cos(se), sy = Math.sin(se), sz = 0;
  const py = RG + OBS;
  let tMax = rayExit(py, dx, dy, RT);
  // sol
  {
    const b = py * dy;
    const c = py * py - RG * RG;
    const disc = b * b - c;
    if (disc > 0) {
      const tg = -b - Math.sqrt(disc);
      if (tg > 0) tMax = Math.min(tMax, tg);
    }
  }
  let accR = [0, 0, 0], accM = [0, 0, 0], accMS = [0, 0, 0];
  let odR = 0, odM = 0, odO = 0;
  let prevT = 0;
  for (let i = 0; i < steps; i++) {
    const f = (i + 1) / steps;
    const t = tMax * f * f;
    const ds = t - prevT;
    const tm = prevT + ds * 0.5;
    prevT = t;
    const qx = dx * tm, qy = py + dy * tm, qz = dz * tm;
    const h = Math.sqrt(qx * qx + qy * qy + qz * qz) - RG;
    const dR = Math.exp(-h / HR), dM = Math.exp(-h / HM), dO = Math.max(0, 1 - Math.abs(h - 25) / 15);
    odR += dR * ds * 0.5; odM += dM * ds * 0.5; odO += dO * ds * 0.5;
    const r = h + RG;
    msSample(h, (qx * sx + qy * sy + qz * sz) / r, _ms);
    for (let k = 0; k < 3; k++) accMS[k] += ext(odR, odM, odO, k) * (BR[k] * dR + BMS * dM) * _ms[k] * ds;
    if (!hitsGround(qx, qy, qz, sx, sy, sz)) {
      const [lr, lm, lo] = opticalToSun(qx, qy, qz, sx, sy, sz, lightSteps);
      for (let k = 0; k < 3; k++) {
        const T = ext(odR + lr, odM + lm, odO + lo, k);
        accR[k] += T * dR * ds;
        accM[k] += T * dM * ds;
      }
    }
    odR += dR * ds * 0.5; odM += dM * ds * 0.5; odO += dO * ds * 0.5;
  }
  const mu = dx * sx + dy * sy + dz * sz;
  const pr = phaseR(mu), pm = phaseM(mu);
  const out = [0, 0, 0];
  for (let k = 0; k < 3; k++) out[k] = BR[k] * accR[k] * pr + BMS * accM[k] * pm + accMS[k] + NIGHT_GLOW[k];
  return out;
}

// Lueur résiduelle du ciel nocturne (lumière zodiacale, airglow, étoiles) :
// ≈ 21 mag/arcsec², un ciel de campagne sans Lune
export const NIGHT_GLOW = [1.06e-9, 1.42e-9, 2.65e-9];

export const lum = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];

// Exposition « œil humain » : adaptation partielle à la luminosité du ciel.
// Le ciel nocturne reste sombre, les crépuscules restent lisibles, et l'exposition
// est un peu réduite au lever / coucher pour garder les couleurs saturées.
export const CD_PER_UNIT = 3e5; // conversion vers des cd/m² (ciel bleu de midi ≈ 4000 cd/m²)
const smooth01 = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const GLOW_LUM = 0.2126 * NIGHT_GLOW[0] + 0.7152 * NIGHT_GLOW[1] + 0.0722 * NIGHT_GLOW[2];
// Luminance moyenne du ciel éclairé par un astre à la hauteur donnée (énergie = 1, sans la lueur nocturne)
export function skyLum(elevDeg) {
  if (elevDeg < -20) return 0;
  const z = skyRadiance(90, 0, elevDeg, 20, 8);
  const h1 = skyRadiance(8, 0, elevDeg, 20, 8);
  const h2 = skyRadiance(8, 180, elevDeg, 20, 8);
  return Math.max(0, (lum(z) + 0.5 * lum(h1) + 0.5 * lum(h2)) / 2 - GLOW_LUM);
}
// moonL : luminance ajoutée par le clair de Lune
export function exposureFor(sunElevDeg, moonL = 0, sunL = null) {
  const L = (sunL == null ? skyLum(sunElevDeg) : sunL) + GLOW_LUM + moonL;
  const twilight = smooth01(-16, -8, sunElevDeg) * (1 - smooth01(3, 12, sunElevDeg));
  const exp = 0.9 * Math.pow(L, -0.82) * (1 - 0.6 * twilight);
  return { exposure: Math.min(exp, 9e6), La: L * CD_PER_UNIT };
}

// Couleurs pour éclairer le champ (en luminance linéaire, énergie solaire = 1)
export function lighting(sunElevDeg) {
  const T = sunTransmittance(sunElevDeg);
  const sinE = Math.max(0, Math.sin((sunElevDeg * Math.PI) / 180));
  // éclairement du ciel sur un plan horizontal (approximation par quelques directions)
  const dirs = [[90, 0], [45, 0], [45, 90], [45, 180], [45, 270], [12, 0], [12, 90], [12, 180], [12, 270]];
  const w = [0.25, 0.1, 0.1, 0.1, 0.1, 0.0875, 0.0875, 0.0875, 0.0875];
  const sky = [0, 0, 0];
  dirs.forEach(([el, az], i) => {
    const c = skyRadiance(el, az, sunElevDeg, 16, 6);
    for (let k = 0; k < 3; k++) sky[k] += c[k] * w[i];
  });
  const horizonSun = skyRadiance(3, 0, sunElevDeg, 20, 8);
  const horizonAnti = skyRadiance(3, 180, sunElevDeg, 20, 8);
  return { sun: T, sinE, sky, horizonSun, horizonAnti };
}
// Même chose sans la lueur nocturne (pour la lumière de la Lune, ajoutée à celle du Soleil)
export function lightingNoGlow(elevDeg) {
  const l = lighting(elevDeg);
  for (const k of [0, 1, 2]) {
    l.sky[k] = Math.max(0, l.sky[k] - NIGHT_GLOW[k]);
    l.horizonSun[k] = Math.max(0, l.horizonSun[k] - NIGHT_GLOW[k]);
    l.horizonAnti[k] = Math.max(0, l.horizonAnti[k] - NIGHT_GLOW[k]);
  }
  return l;
}

// ---------------- GLSL ----------------
export const GLSL_ATMOSPHERE = /* glsl */ `
const float RG = ${RG.toFixed(1)};
const float RT = ${RT.toFixed(1)};
const float HR = ${HR.toFixed(2)};
const float HM = ${HM.toFixed(2)};
const vec3 BR = vec3(${BR.map((v) => v.toExponential(4)).join(',')});
const float BMS = ${BMS.toExponential(4)};
const float BME = ${BME.toExponential(4)};
const vec3 BO = vec3(${BO.map((v) => v.toExponential(4)).join(',')});
const float OBS = ${OBS.toFixed(3)};
const float PI = 3.14159265359;
uniform sampler2D msTex;
vec3 msFetch(float x, float y) {
  return texture2D(msTex, vec2((x + 0.5) / ${MS_NH}.0, (y + 0.5) / ${MS_NS}.0)).rgb;
}
// interpolation bilinéaire manuelle (textures flottantes non filtrables sur iPhone)
vec3 msSample(float h, float mus) {
  float x = clamp(sqrt(max(h, 0.0) / 100.0), 0.0, 1.0) * ${MS_NH - 1}.0;
  float y = clamp((mus + 0.5) / 1.5, 0.0, 1.0) * ${MS_NS - 1}.0;
  float x0 = floor(x), y0 = floor(y);
  float x1 = min(x0 + 1.0, ${MS_NH - 1}.0), y1 = min(y0 + 1.0, ${MS_NS - 1}.0);
  float fx = x - x0, fy = y - y0;
  return mix(mix(msFetch(x0, y0), msFetch(x1, y0), fx), mix(msFetch(x0, y1), msFetch(x1, y1), fx), fy);
}
bool hitsGround(vec3 p, vec3 d) {
  float b = dot(p, d);
  float c = dot(p, p) - RG * RG;
  float disc = b * b - c;
  if (disc < 0.0) return false;
  return -b - sqrt(disc) > 0.0;
}
vec3 opticalToSun(vec3 p, vec3 s) {
  float b = dot(p, s);
  float c = dot(p, p) - RT * RT;
  float tMax = -b + sqrt(max(0.0, b * b - c));
  const int N = 12;
  float ds = tMax / float(N);
  vec3 od = vec3(0.0);
  for (int i = 0; i < N; i++) {
    vec3 q = p + s * ((float(i) + 0.5) * ds);
    float h = length(q) - RG;
    od += vec3(exp(-h / HR), exp(-h / HM), max(0.0, 1.0 - abs(h - 25.0) / 15.0)) * ds;
  }
  return od;
}
vec3 extinction(vec3 od) {
  return exp(-(BR * od.x + BME * od.y + BO * od.z));
}
// Diffusion simple sans fonction de phase : rayleigh -> outR, mie -> outM
void inscatter(vec3 d, vec3 s, out vec3 outR, out vec3 outM, out vec3 outMS) {
  vec3 p0 = vec3(0.0, RG + OBS, 0.0);
  float b = dot(p0, d);
  float c = dot(p0, p0) - RT * RT;
  float tMax = -b + sqrt(max(0.0, b * b - c));
  float cg = dot(p0, p0) - RG * RG;
  float discg = b * b - cg;
  if (discg > 0.0) {
    float tg = -b - sqrt(discg);
    if (tg > 0.0) tMax = min(tMax, tg);
  }
  const int N = 40;
  vec3 odView = vec3(0.0);
  outR = vec3(0.0); outM = vec3(0.0); outMS = vec3(0.0);
  float prevT = 0.0;
  for (int i = 0; i < N; i++) {
    float f = float(i + 1) / float(N);
    float t = tMax * f * f;
    float ds = t - prevT;
    vec3 q = p0 + d * (prevT + ds * 0.5);
    prevT = t;
    float h = length(q) - RG;
    vec3 dens = vec3(exp(-h / HR), exp(-h / HM), max(0.0, 1.0 - abs(h - 25.0) / 15.0));
    odView += dens * ds * 0.5;
    outMS += extinction(odView) * (BR * dens.x + BMS * dens.y) * msSample(h, dot(q, s) / (h + RG)) * ds;
    if (!hitsGround(q, s)) {
      vec3 T = extinction(odView + opticalToSun(q, s));
      outR += T * dens.x * ds;
      outM += T * dens.y * ds;
    }
    odView += dens * ds * 0.5;
  }
  outR *= BR;
  outM *= BMS;
}
`;
