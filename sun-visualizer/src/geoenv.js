// Environnements « en vrais mètres » : un relief procédural réaliste (Alpes, plage landaise, désert,
// savane, jungle, taïga, toundra, banquise). Près de l'observateur l'échelle est fixe ; au-delà,
// les distances sont resserrées (comme pour Tête de Chien) mais chaque point garde sa direction
// et sa hauteur apparente, la courbure de la Terre comprise : l'horizon est lointain et juste.
import { HEIGHT, ENV_SHAPE, ENV_SEA, noise2, smooth } from './envs.js';

// ---------- bruits ----------
const ROT = [[0.8, 0.6], [-0.6, 0.8]];
// bruit fractal (0..1) ; chaque octave est tournée : pas de lignes droites parasites
export function fbm(x, y, o = 5, g = 0.5) {
  let a = 1, s = 0, n = 0;
  for (let i = 0; i < o; i++) {
    s += a * noise2(x, y); n += a;
    const nx = (ROT[0][0] * x + ROT[0][1] * y) * 2.03 + 17.3, ny = (ROT[1][0] * x + ROT[1][1] * y) * 2.03 - 9.1;
    x = nx; y = ny; a *= g;
  }
  return s / n;
}
// crêtes (multifractale) : arêtes vives, vallées larges
export function rfbm(x, y, o = 6) {
  let a = 1, s = 0, n = 0, w = 1;
  for (let i = 0; i < o; i++) {
    let v = 1 - Math.abs(2 * noise2(x, y) - 1);
    v *= v; v *= w; w = Math.min(1, v * 1.8);
    s += a * v; n += a;
    const nx = (ROT[0][0] * x + ROT[0][1] * y) * 2.07 + 5.7, ny = (ROT[1][0] * x + ROT[1][1] * y) * 2.07 + 3.3;
    x = nx; y = ny; a *= 0.52;
  }
  return s / n;
}
const lin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
const hex = (h) => [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255));
export const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const C = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
const R_EARTH = 6371000 * 1.15; // réfraction comprise
const softcap = (h, cap, k) => (h < cap - k ? h : cap - k + k * Math.tanh((h - cap + k) / k));

// ---------- le cadre commun ----------
export const GEO = {};
function defGeo(key, shape, spec) {
  const { K, KL = 900, S0 = 187 } = spec;
  const DS0 = S0 * K;
  spec.shape = shape;
  spec.dist = (s) => (s <= S0 ? s * K : DS0 + KL * K * (Math.exp((s - S0) / KL) - 1));
  spec.scene = (D) => (D <= DS0 ? D / K : S0 + KL * Math.log(1 + (D - DS0) / (KL * K)));
  // facteur réel / scène à une distance (scène) donnée
  spec.kAt = (s) => (s > 1e-6 ? spec.dist(s) / s : K);
  spec.H = spec.real(0, 0).h;
  const cache = new Map();
  spec.cache = cache;
  spec.height = (x, z) => {
    const key2 = Math.round(x * 64) * 524288 + Math.round(z * 64);
    const c = cache.get(key2);
    if (c !== undefined) return c;
    const s = Math.hypot(x, z), D = spec.dist(s), k = s > 1e-6 ? D / s : K;
    const r = spec.real(x * k, -z * k);
    const y = (r.h - spec.H - (D * D) / (2 * R_EARTH)) / k;
    if (cache.size > 700000) cache.clear();
    cache.set(key2, y);
    return y;
  };
  if (spec.sea != null) {
    const dh = spec.sea - spec.H;
    ENV_SEA[key] = dh / K;
    // la mer suit la perspective et la courbure de la Terre
    spec.seaAt = (s) => { const D = spec.dist(Math.max(s, 1e-3)); return ((dh - (D * D) / (2 * R_EARTH)) * s) / D - dh / K; };
  }
  HEIGHT[shape] = spec.height;
  ENV_SHAPE[key] = shape;
  GEO[shape] = spec;
}
// couleur du sol au point de la scène (x, z), à la hauteur (scène) y
export function geoColor(shape, x, z) {
  const G = GEO[shape];
  const s = Math.hypot(x, z), D = G.dist(s), k = s > 1e-6 ? D / s : G.K;
  const xr = x * k, yr = -z * k;
  const e = Math.max(G.K * 0.8, D * 0.006);
  const r0 = G.real(xr, yr), hx = G.real(xr + e, yr).h, hy = G.real(xr, yr + e).h;
  const gx = (hx - r0.h) / e, gy = (hy - r0.h) / e, sl = Math.hypot(gx, gy);
  const north = sl > 1e-4 ? -gy / sl : 0; // versant tourné vers le nord
  const n = noise2(xr * G.nScale, yr * G.nScale), n2 = noise2(xr * G.nScale * 3.7 + 9, yr * G.nScale * 3.7 - 4);
  return G.color(xr, yr, r0.h, sl, north, n, n2, D, r0);
}

// =====================================================================
// Sommet des Alpes (imaginaire) : on est sur la plus haute cime, tout le reste est plus bas.
// =====================================================================
const ALP_TOP = 4210;
function alpField(x, y) {
  const wx = x + 3200 * (fbm(x / 12000 + 3.1, y / 12000 - 1.2, 3) - 0.5);
  const wy = y + 3200 * (fbm(x / 12000 - 5.3, y / 12000 + 2.7, 3) - 0.5);
  // des massifs plus ou moins hauts, une forêt de crêtes partout
  const lvl = smooth(0.3, 0.68, fbm(x / 45000 + 7, y / 45000 - 2, 3));
  const rf = rfbm(wx / 6800, wy / 6800, 7);
  // les grandes vallées glaciaires (en U) qui séparent les massifs
  const v = Math.abs(fbm(wx / 26000 + 11, wy / 26000 - 4, 3) - 0.5) * 2;
  const vm = smooth(0.015, 0.2, v);
  const floor = 700 + 380 * fbm(x / 30000, y / 30000, 2);
  const mtn = ALP_M0 + ALP_M1 * lvl + ALP_M2 * Math.pow(rf, ALP_P) * (0.65 + 0.35 * lvl);
  return floor + (mtn - floor) * Math.pow(vm, 0.8);
}
const ALP_M0 = 1400, ALP_M1 = 750, ALP_M2 = 2500, ALP_P = 1.25;
// trois arêtes descendent de la cime
const ALP_RIDGES = [0.35, 2.35, 4.25];
function alpReal(x, y) {
  const r = Math.hypot(x, y), th = Math.atan2(y, x);
  let h = alpField(x, y);
  let rid = 0;
  for (const a of ALP_RIDGES) { const c = Math.cos(th - a); if (c > 0) rid = Math.max(rid, Math.pow(c, 18)); }
  const L = 2300 + 2600 * rid;
  const re = r - 45 * (1 - Math.exp(-r / 45)); // une petite calotte arrondie au sommet
  let peak = ALP_TOP - 2350 * (1 - Math.exp(-re / L)) - 0.012 * re;
  peak += 30 * (rfbm(x / 260, y / 260, 4) - 0.35) * smooth(6, 120, r); // rochers, ressauts
  // le massif de l'observateur domine ; ailleurs, les sommets restent nettement plus bas
  const cap = ALP_TOP - 320 - 0.011 * r;
  h = softcap(h, cap, 420);
  h = Math.max(h, peak);
  // un lac de montagne dans une vallée
  const lq = Math.hypot(x - 5200, y + 8400);
  if (lq < 900) { const lake = 1418; const t = smooth(900, 600, lq); h = h * (1 - t) + lake * t; }
  return { h, lake: lq < 640 };
}
const ALPC = C({
  snow: '#f3f6fa', snow2: '#dfe8f1', ice: '#cddfec', rock: '#6f6a64', rock2: '#8a8279', rockD: '#4d4945', scree: '#a0978c',
  meadow: '#7b8a44', meadow2: '#97984e', forest: '#223a26', forest2: '#2c4530', valley: '#6d8a43', valley2: '#869a4c', village: '#c8b8a0', lake: '#24505e',
});
defGeo('ALP', 'alp', {
  K: 12, KL: 630, nScale: 1 / 180, real: alpReal, sea: null,
  color(x, y, h, sl, north, n, n2, D, r0) {
    if (r0.lake) return mix(ALPC.lake, ALPC.snow2, 0.04);
    const rough = n2 - 0.5;
    const snowLine = 2820 + 260 * rough * 2 - 330 * north + 140 * (n - 0.5);
    let c;
    if (h > snowLine && sl < 1.05 + 0.25 * north) {
      c = mix(ALPC.snow, ALPC.snow2, n * 0.8);
      if (sl < 0.45 && h > 3000) c = mix(c, ALPC.ice, 0.35 * smooth(0.45, 0.15, sl)); // glacier
      if (sl > 0.8) c = mix(c, ALPC.rock2, smooth(0.8, 1.15, sl) * 0.55);
    } else if (h > 2380 + 120 * rough) {
      c = mix(mix(ALPC.rock, ALPC.rock2, n), ALPC.scree, smooth(0.9, 0.5, sl) * 0.6);
      if (sl > 1.1) c = mix(c, ALPC.rockD, 0.45);
    } else if (h > 1820 + 160 * rough) {
      c = mix(ALPC.meadow, ALPC.meadow2, n);
      c = mix(c, mix(ALPC.rock, ALPC.scree, n2), smooth(0.65, 1.0, sl));
    } else if (h > 1040 + 80 * rough) {
      c = mix(ALPC.forest, ALPC.forest2, n);
      c = mix(c, ALPC.meadow, smooth(0.62, 0.8, n2) * 0.7); // clairières
      c = mix(c, ALPC.rock, smooth(1.05, 1.4, sl));
    } else {
      c = mix(ALPC.valley, ALPC.valley2, n);
      c = mix(c, ALPC.village, smooth(0.72, 0.82, noise2(x / 900, y / 900)) * 0.7);
      c = mix(c, ALPC.forest, smooth(0.5, 0.9, sl) * 0.8);
    }
    return c;
  },
});

// =====================================================================
// Plage de la côte landaise (vers Lacanau, le Cap Ferret, la dune du Pilat) : l'océan à l'ouest.
// On est au sommet de la dune, la plage en contrebas, la forêt de pins derrière.
// =====================================================================
const coastX0 = 3 * Math.sin(0) + 1.5 * Math.sin(1);
export const plgCoast = (y) => -78 + 3 * Math.sin(y * 0.0013) + 1.5 * Math.sin(y * 0.0047 + 1) - coastX0 + 0.8 * (noise2(y * 0.02, 3.1) - 0.5);
const PILAT_Y = -4700;
function plgReal(x, y) {
  const d = x - plgCoast(y); // distance au rivage (vers l'intérieur des terres)
  if (d < 0) return { h: -0.25 + d * 0.018 - 0.6 * Math.max(0, Math.sin(d * 0.06)), d };
  let h;
  if (d < 52) h = d * 0.058; // la plage
  else {
    // la dune : face à la mer en pente raide, crête, puis le revers vers la forêt
    const crest = 19 + 4 * (fbm(y / 260, 1.7, 3) - 0.5);
    const up = crest * Math.pow(smooth(50, 80, d), 0.9);
    const back = 9 + 3.5 * fbm(x / 90, y / 90, 3);
    h = Math.max(3, d < 80 ? 3 + (up - 3) * smooth(50, 80, d) : back + (crest - back) * (1 - smooth(80, 135, d)));
    h += 1.1 * (fbm(x / 22, y / 22, 3) - 0.5) * smooth(52, 70, d); // bosses de sable
    // anciennes dunes boisées, et le plateau landais qui remonte doucement
    h += smooth(130, 600, d) * (6 * Math.sin(d / 230 + fbm(y / 900, 2, 2) * 3) + 10 * fbm(x / 1800, y / 1800, 3) + d * 0.004);
    // la canopée de la pinède, vue de loin
    h += smooth(330, 700, d) * (14 + 6 * fbm(x / 45, y / 45, 3));
  }
  // la dune du Pilat, au sud : longue pente vers la mer, chute raide vers la forêt
  const py = Math.exp(-(((y - PILAT_Y) / 1300) ** 2));
  if (py > 0.01 && d > 20) {
    const prof = d < 470 ? Math.pow(smooth(25, 470, d), 0.8) : 1 - smooth(470, 640, d) * 0.85;
    h = Math.max(h, 3 + 102 * py * prof * (0.93 + 0.07 * fbm(x / 120, y / 120, 2)));
  }
  return { h, d };
}
const PLGC = C({
  wet: '#a99272', wet2: '#bba584', sand: '#e7d6ad', sand2: '#dcc79a', dry: '#efe2bf', dune: '#e3d3a6', oyat: '#a8a66a', oyat2: '#c0b77d',
  heath: '#6f6a40', fern: '#5e6a35', pine: '#263a22', pine2: '#30452a', pilat: '#ecd9ab',
});
defGeo('PLG', 'beach', {
  K: 1, KL: 700, nScale: 1 / 9, real: plgReal, sea: 0,
  color(x, y, h, sl, north, n, n2, D, r0) {
    const d = r0.d;
    if (d < 0) return PLGC.wet;
    if (d < 9) return mix(PLGC.wet, PLGC.wet2, smooth(0, 9, d) * (0.7 + 0.3 * n));
    let c = mix(PLGC.sand, PLGC.sand2, n * 0.7);
    if (d > 26) c = mix(c, mix(PLGC.dry, PLGC.dune, n2), smooth(26, 50, d));
    // les oyats sur la dune, en touffes
    const oy = smooth(0.42, 0.62, fbm(x / 14, y / 14, 3)) * smooth(56, 72, d) * (1 - smooth(140, 180, d));
    c = mix(c, mix(PLGC.oyat, PLGC.oyat2, n), oy * 0.75);
    // la lette et la forêt
    c = mix(c, mix(PLGC.heath, PLGC.fern, n2), smooth(105, 150, d));
    c = mix(c, mix(PLGC.pine, PLGC.pine2, n), smooth(160, 320, d));
    // la dune du Pilat reste du sable nu
    const py = Math.exp(-(((y - PILAT_Y) / 1300) ** 2));
    if (h > 25 && py > 0.05) c = mix(c, mix(PLGC.pilat, PLGC.sand2, n * 0.4), smooth(25, 45, h) * smooth(0.05, 0.3, py));
    return c;
  },
});

// =====================================================================
// Désert : un erg de grandes dunes (crêtes vives, faces d'avalanche), des mesas au loin.
// =====================================================================
function dune(u, lam) {
  const f = u / lam - Math.floor(u / lam), c = 0.74;
  return f < c ? Math.sin((f / c) * Math.PI / 2) : Math.pow(1 - (f - c) / (1 - c), 1.7);
}
const DSR_A = 0.45, DSR_U0 = 0.74 * 720;
function dsrReal(x, y) {
  const ca = Math.cos(DSR_A), sa = Math.sin(DSR_A);
  const along = -x * sa + y * ca;
  // crêtes sinueuses : la ligne de crête ondule à plusieurs échelles
  const u = x * ca + y * sa + 260 * (fbm(along / 1100 + 2, 1.3, 3) - fbm(2, 1.3, 3)) + 70 * (fbm(along / 260, 4.1, 2) - fbm(0, 4.1, 2)) + DSR_U0;
  const A = 38 + 26 * fbm(x / 3500 + 5, y / 3500, 3);
  let h = A * dune(u, 720);
  const b2 = 0.9, u2 = x * Math.cos(b2) + y * Math.sin(b2) + 40 * fbm(x / 400, y / 400, 2);
  h += 7 * dune(u2, 150) * (0.5 + 0.5 * fbm(x / 900, y / 900, 2));
  h += 2.5 * fbm(x / 60, y / 60, 3);
  // mesas : plateaux de grès aux falaises nettes
  const r = Math.hypot(x, y), m = fbm(x / 7000 + 9, y / 7000 - 3, 4);
  const mesa = smooth(0.6, 0.625, m) * smooth(2500, 4500, r);
  const reg = smooth(0.48, 0.58, m) * smooth(1500, 3500, r); // plaines de cailloux au pied
  h = h * (1 - reg * 0.8) + mesa * (230 + 50 * fbm(x / 800, y / 800, 3));
  return { h, mesa, reg };
}
const DSRC = C({ sand: '#d9a066', sand2: '#e6b47c', shade: '#c78a55', pale: '#ecc796', reg: '#9b7356', reg2: '#86644a', mesa: '#8e573a', mesa2: '#b0714a', mesa3: '#c48e60' });
defGeo('D', 'desert', {
  K: 1.2, KL: 610, nScale: 1 / 40, real: dsrReal, sea: null,
  color(x, y, h, sl, north, n, n2, D, r0) {
    let c = mix(DSRC.sand, DSRC.sand2, n * 0.8);
    c = mix(c, DSRC.pale, smooth(0.6, 0.85, n2) * 0.4);
    c = mix(c, DSRC.shade, smooth(0.35, 0.65, sl) * 0.35);
    c = mix(c, mix(DSRC.reg, DSRC.reg2, n2), r0.reg * 0.8);
    if (r0.mesa > 0.02) {
      const band = 0.5 + 0.5 * Math.sin(h * 0.13 + n * 2);
      const rock = mix(mix(DSRC.mesa, DSRC.mesa2, band), DSRC.mesa3, smooth(0.6, 1, n2) * 0.4);
      c = mix(c, rock, smooth(0.02, 0.4, r0.mesa) * (sl > 0.5 ? 1 : 0.75));
    }
    return c;
  },
});

// =====================================================================
// Savane : herbes dorées à perte de vue, acacias, kopjes de granite, un volcan au loin.
// =====================================================================
const SAV_V = [Math.sin(118 * Math.PI / 180) * 21000, Math.cos(118 * Math.PI / 180) * 21000];
function savReal(x, y) {
  const r = Math.hypot(x, y);
  let h = 28 * fbm(x / 2600, y / 2600, 4) + 5 * fbm(x / 300, y / 300, 3);
  // le kopje sur lequel on se tient
  h += 11 * Math.exp(-((r / 55) ** 2)) + 3 * Math.exp(-((r / 150) ** 2));
  // d'autres kopjes
  const k = fbm(x / 900 + 7, y / 900 - 2, 3);
  const kop = smooth(0.66, 0.72, k) * smooth(300, 600, r);
  h += kop * (16 + 10 * rfbm(x / 60, y / 60, 3));
  // l'escarpement de la vallée du Rift, à l'ouest
  h += 380 * smooth(-7000, -11000, x + 1500 * (fbm(y / 5000, 3, 3) - 0.5)) * (0.8 + 0.3 * rfbm(x / 2500, y / 2500, 4));
  // le volcan
  const q = Math.hypot(x - SAV_V[0], y - SAV_V[1]);
  const v = 1900 * Math.max(0, 1 - q / 9500) ** 1.6 * (q < 900 ? 0.97 + 0.03 * smooth(0, 900, q) : 1);
  h = Math.max(h, 30 + v + (v > 50 ? 60 * (rfbm(x / 1200, y / 1200, 4) - 0.3) * smooth(0, 400, v) : 0));
  return { h, kop, vol: v };
}
const SAVC = C({ gold: '#c3a35c', gold2: '#b39350', green: '#8d8c4c', earth: '#9b6a45', rock: '#8d847a', rock2: '#a39a8e', rift: '#7a6a50', vol: '#5d5a4e', snow: '#eef2f6' });
defGeo('S', 'savanna', {
  K: 1, KL: 600, nScale: 1 / 30, real: savReal, sea: null,
  color(x, y, h, sl, north, n, n2, D, r0) {
    let c = mix(SAVC.gold, SAVC.gold2, n);
    c = mix(c, SAVC.green, smooth(0.55, 0.8, fbm(x / 500, y / 500, 3)) * 0.6);
    c = mix(c, SAVC.earth, smooth(0.72, 0.9, n2) * 0.45);
    const r = Math.hypot(x, y);
    c = mix(c, mix(SAVC.rock, SAVC.rock2, n2), Math.max(smooth(0.35, 0.7, sl), r < 40 ? smooth(0.5, 0.75, n) : 0, r0.kop * smooth(0.3, 0.6, n)));
    if (h > 120) c = mix(c, SAVC.rift, smooth(120, 300, h) * 0.6);
    if (r0.vol > 60) { c = mix(c, SAVC.vol, smooth(60, 500, r0.vol)); c = mix(c, SAVC.snow, smooth(1650, 1780, r0.vol + 60 * (n - 0.5))); }
    return c;
  },
});

// =====================================================================
// Tropical : collines couvertes de jungle, une rivière, de la brume dans les vallées.
// =====================================================================
const TRP_R = (y) => 700 + 320 * Math.sin(y / 1100 + 1) + 140 * Math.sin(y / 370);
function trpReal(x, y) {
  const r = Math.hypot(x, y);
  let h = 30 + 330 * Math.pow(rfbm(x / 1700 + 3, y / 1700 - 1, 6), 1.15) + 25 * fbm(x / 300, y / 300, 3);
  // la colline de l'observateur, dégagée au sommet
  h = softcap(h, 240 + 0.06 * r, 60); // les collines voisines restent sous le regard
  h = Math.max(h, 262 - 0.55 * r - 0.0004 * r * r + 4 * fbm(x / 30, y / 30, 2));
  // la rivière au fond de la vallée
  const dr = Math.abs(x - TRP_R(y));
  const riv = 1 - smooth(18, 160, dr);
  h = h * (1 - riv) + (14 + 0.002 * y) * riv;
  // la canopée vue de loin
  const can = smooth(70, 160, r) * (1 - smooth(25, 45, dr));
  h += can * (22 + 9 * fbm(x / 22, y / 22, 3));
  return { h, river: dr < 24, can };
}
const TRPC = C({ c1: '#2d6a29', c2: '#3a7a2e', c3: '#25592a', c4: '#4d8b33', bloom: '#a8a13e', clear: '#6a9a3a', soil: '#7a5a3a', river: '#5a6b55' });
defGeo('T', 'tropic', {
  K: 1.6, KL: 520, nScale: 1 / 26, real: trpReal, sea: null,
  color(x, y, h, sl, north, n, n2, D, r0) {
    if (r0.river) return TRPC.river;
    let c = mix(mix(TRPC.c1, TRPC.c2, n), TRPC.c3, smooth(0.5, 0.8, n2));
    c = mix(c, TRPC.c4, smooth(0.7, 0.9, fbm(x / 60, y / 60, 2)) * 0.6);
    c = mix(c, TRPC.bloom, smooth(0.86, 0.95, noise2(x / 35, y / 35)) * 0.45);
    const r = Math.hypot(x, y);
    if (r < 70) c = mix(c, mix(TRPC.clear, TRPC.soil, smooth(0.65, 0.85, n2) * 0.5), smooth(70, 35, r));
    return c;
  },
});

// =====================================================================
// Forêt du Nord (taïga) : épicéas et bouleaux, granite et lacs.
// =====================================================================
function borReal(x, y) {
  const r = Math.hypot(x, y);
  let h = -18 + 75 * fbm(x / 2300 + 1, y / 2300 + 4, 5) + 24 * (rfbm(x / 700, y / 700, 4) - 0.3);
  // le lac au pied du rocher (au sud)
  h -= 34 * Math.exp(-((Math.hypot(x - 40, y + 320) / 330) ** 2));
  // le rocher de granite où l'on se tient
  h = Math.max(h, 13 - 0.09 * r - 0.00045 * r * r + 1.5 * rfbm(x / 12, y / 12, 3));
  const land = h > 0;
  // la canopée vue de loin
  if (land) h += smooth(80, 200, r) * smooth(0, 4, h) * (16 + 6 * fbm(x / 18, y / 18, 3));
  return { h, land };
}
const BORC = C({ granite: '#8b827b', granite2: '#a09790', moss: '#5f6c3c', spruce: '#1c3022', spruce2: '#243a29', birch: '#56733a', bog: '#7b7049', shore: '#6d6458' });
defGeo('B', 'boreal', {
  K: 1.3, KL: 800, nScale: 1 / 25, real: borReal, sea: 0,
  color(x, y, h, sl, north, n, n2, D, r0) {
    const r = Math.hypot(x, y);
    if (h < 2) return mix(BORC.shore, BORC.granite, n * 0.5);
    let c = mix(BORC.spruce, BORC.spruce2, n);
    c = mix(c, BORC.birch, smooth(0.6, 0.8, fbm(x / 120, y / 120, 3)) * 0.65);
    c = mix(c, BORC.bog, smooth(0.75, 0.9, n2) * smooth(8, 3, h) * 0.6);
    const rock = r < 60 ? smooth(60, 25, r) : smooth(0.9, 1.3, sl);
    c = mix(c, mix(mix(BORC.granite, BORC.granite2, n), BORC.moss, smooth(0.5, 0.8, n2) * 0.6), rock);
    return c;
  },
});

// =====================================================================
// Toundra : sol en mosaïque (mousses, lichens, arbustes rougis), mares, montagnes enneigées au nord.
// =====================================================================
function tunReal(x, y) {
  const r = Math.hypot(x, y);
  let h = 4 + 7 * fbm(x / 900, y / 900, 4) - 3.2 * smooth(0.55, 0.7, fbm(x / 160 + 3, y / 160, 3));
  // polygones de toundra
  h += 0.35 * (1 - Math.abs(2 * noise2(x / 9, y / 9) - 1));
  h += 4 * Math.exp(-((r / 70) ** 2));
  // la chaîne de montagnes au nord
  const nm = smooth(5000, 11000, y + 2500 * fbm(x / 6000, 1, 2)) ;
  h += nm * 1100 * Math.pow(rfbm(x / 5200 + 2, y / 5200, 6), 1.2);
  return { h, land: h > 0, mt: nm };
}
const TUNC = C({ moss: '#6f7a45', moss2: '#808a50', lichen: '#aaa58b', shrub: '#8a4b32', shrub2: '#9b6a3a', sedge: '#8f7c52', snow: '#eef2f6', rock: '#6b6964', mtn: '#5d5c58' });
defGeo('N', 'tundra', {
  K: 1.3, KL: 800, nScale: 1 / 14, real: tunReal, sea: 0,
  color(x, y, h, sl, north, n, n2, D, r0) {
    let c = mix(TUNC.moss, TUNC.moss2, n);
    c = mix(c, TUNC.lichen, smooth(0.55, 0.8, n2) * 0.7);
    c = mix(c, mix(TUNC.shrub, TUNC.shrub2, n), smooth(0.6, 0.85, fbm(x / 40, y / 40, 3)) * 0.65);
    c = mix(c, TUNC.sedge, smooth(2.5, 0.5, h) * 0.6);
    c = mix(c, TUNC.snow, smooth(0.8, 0.9, fbm(x / 70 + 5, y / 70, 3)) * 0.85 * smooth(0, 0.6, north + 0.3));
    if (r0.mt > 0.05) {
      let m = mix(TUNC.mtn, TUNC.rock, n);
      m = mix(m, TUNC.snow, smooth(380, 520, h + 120 * (n2 - 0.5) + 150 * north) * (sl < 1 ? 1 : 0.4));
      c = mix(c, m, smooth(30, 120, h));
    }
    return c;
  },
});

// =====================================================================
// Polaire : falaise de glace au bord de la banquise, icebergs, montagnes englacées.
// =====================================================================
const POL_C = (x) => -150 + 30 * Math.sin(x / 420) + 14 * fbm(x / 90, 4, 3);
function polReal(x, y) {
  const r = Math.hypot(x, y);
  const d = y - POL_C(x);
  let h;
  if (d > 0) {
    h = 21 + 4 * smooth(0, 30, d) + 0.012 * Math.max(0, d) + 6 * fbm(x / 300, y / 300, 3);
    h += 0.45 * (1 - Math.abs(2 * noise2(x / 4 + y / 14, y / 3) - 1)); // sastrugi
    h += 3 * Math.exp(-((r / 40) ** 2));
    // les montagnes englacées et leurs nunataks
    h += smooth(3000, 9000, y) * 1300 * Math.pow(rfbm(x / 5000 + 1, y / 5000 + 2, 6), 1.3);
  } else {
    // icebergs tabulaires
    const ib = smooth(0.73, 0.75, fbm(x / 700 + 3, y / 700 - 6, 3)) * smooth(400, 900, r);
    h = ib > 0.02 ? -2 + ib * (32 + 8 * fbm(x / 100, y / 100, 2)) : -3 + d * 0.05;
  }
  return { h, land: h > 0, d };
}
const POLC = C({ snow: '#f4f8fc', snow2: '#e3edf6', ice: '#b7d5e8', ice2: '#9ec6df', rock: '#3d3936', rock2: '#57514c' });
defGeo('P', 'polar', {
  K: 1.3, KL: 690, nScale: 1 / 20, real: polReal, sea: 0,
  color(x, y, h, sl, north, n, n2, D, r0) {
    let c = mix(POLC.snow, POLC.snow2, n * 0.7);
    if (sl > 0.9) c = mix(c, r0.d > 2000 ? mix(POLC.rock, POLC.rock2, n2) : mix(POLC.ice, POLC.ice2, n2), smooth(0.9, 1.6, sl) * (r0.d > 2000 ? 0.9 : 0.85));
    return c;
  },
});
