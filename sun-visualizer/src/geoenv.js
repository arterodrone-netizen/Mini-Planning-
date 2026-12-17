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
  // l'œil peut être au-dessus du sol (balcon) : H est alors la hauteur du plancher de l'observateur
  spec.H = spec.Hobs ?? spec.real(0, 0).h;
  // hauteur (scène) d'un point réel à l'altitude hr
  spec.yOf = (xr, yr, hr) => { const D = Math.hypot(xr, yr), s = spec.scene(D), k = D > 1e-6 ? D / s : K; return (hr - spec.H - (D * D) / (2 * R_EARTH)) / k; };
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

// =====================================================================
// Canyon : on est au bord du plateau sud, 40 m derrière le vide. En contrebas, 1 400 m plus bas,
// la rivière ; les falaises sont taillées en gradins (les couches de roche restent horizontales).
// =====================================================================
const CNY_RIV = 760;
export const cnyRiver = (x) => 2650 + 420 * (Math.sin(x / 2300 + 0.4) - Math.sin(0.4)) + 160 * (Math.sin(x / 830 + 2.1) - Math.sin(2.1));
// bord du plateau sud (y) : des promontoires et des canyons latéraux qui entaillent le plateau
const cnyEdgeS = (x) => {
  const a = Math.abs(x);
  let e = 3 + 1100 * (fbm(x / 2100 + 3.3, 1.7, 3) - fbm(3.3, 1.7, 3)) * smooth(150, 1400, a);
  e -= 1700 * Math.exp(-(((x + 2100) / 420) ** 2)) + 1200 * Math.exp(-(((x - 2900) / 380) ** 2)) + 900 * Math.exp(-(((x - 7600) / 500) ** 2));
  return e;
};
const cnyEdgeN = (x) => 3400 + 900 * (fbm(x / 2600 - 2, 4.1, 3) - 0.5) * 2 + 1300 * Math.exp(-(((x + 900) / 500) ** 2)) + 1000 * Math.exp(-(((x - 4300) / 450) ** 2));
// le profil en gradins (u : 0 rivière, 1 rebord du plateau) pour un plateau à 2 200 m
const CNY_PROF = [[0, 742], [0.02, 750], [0.04, 768], [0.07, 805], [0.2, 1010], [0.3, 1150], [0.34, 1172], [0.46, 1225], [0.5, 1300], [0.53, 1350],
  [0.6, 1420], [0.64, 1450], [0.7, 1640], [0.74, 1665], [0.8, 1800], [0.86, 1860], [0.9, 1890], [0.94, 2035], [0.96, 2070], [0.99, 2112], [1, 2200]];
function cnyProf(u) {
  if (u <= 0) return CNY_PROF[0][1];
  if (u >= 1) return 2200;
  let i = 1;
  while (CNY_PROF[i][0] < u) i++;
  const [u0, h0] = CNY_PROF[i - 1], [u1, h1] = CNY_PROF[i];
  const t = (u - u0) / (u1 - u0);
  return h0 + (h1 - h0) * (t * t * (3 - 2 * t) * 0.5 + t * 0.5);
}
const CNY_PEAK = [-26000, -68000];
function cnyReal(x, y) {
  const r = Math.hypot(x, y);
  // les falaises se découpent en lobes (sans toucher le belvédère)
  const wk = smooth(60, 700, r);
  const wy = y + wk * (170 * (fbm(x / 650 + 1, y / 650 - 2, 4) - 0.5) * 2);
  const ry = cnyRiver(x), dy = ry - wy;
  const south = dy >= 0;
  const E = south ? ry - cnyEdgeS(x) : cnyEdgeN(x);
  const rim = south ? 2200 : 2460;
  let u = Math.abs(dy) / Math.max(400, E);
  // buttes et « temples » isolés dans le canyon
  const bm = fbm(x / 1500 + 5, y / 1500 - 3, 3);
  const butte = smooth(0.63, 0.69, bm) * smooth(0.36, 0.45, u) * (1 - smooth(0.8, 0.92, u)) * smooth(1800, 3200, r) * smooth(0.25, 0.5, Math.abs(Math.atan2(x, y)));
  const ub = u + (0.93 - u) * butte;
  let h;
  if (ub < 1) {
    h = CNY_RIV + (cnyProf(ub) - CNY_RIV) * (rim - CNY_RIV) / (2200 - CNY_RIV);
    // éboulis et ravines sur les pentes douces
    h += 18 * (rfbm(x / 260, y / 260, 4) - 0.4) * smooth(0.05, 0.2, ub) * (1 - smooth(0.93, 1, ub)) * wk;
  } else {
    // le plateau, couvert de pins et de genévriers, qui remonte doucement
    const back = (u - 1) * E;
    h = rim + 0.012 * back + 14 * fbm(x / 700, y / 700, 3) * smooth(30, 300, back) + 1.5 * fbm(x / 25, y / 25, 2);
    h -= 3 * Math.exp(-((r / 18) ** 2)) * 0; // belvédère : sol plat
  }
  // le rebord du plateau, au pied de l'observateur : une dalle de calcaire nette
  // une montagne volcanique très loin au sud
  const q = Math.hypot(x - CNY_PEAK[0], y - CNY_PEAK[1]);
  if (q < 26000) h = Math.max(h, 2300 + 1560 * Math.pow(1 - q / 26000, 1.7) + (q < 22000 ? 90 * (rfbm(x / 2500, y / 2500, 4) - 0.3) : 0));
  return { h, u: ub, south, river: ub < 0.035, plat: ub >= 1, butte };
}
const CNYC = C({
  water: '#3e6b5a', sand: '#b79d7a', ripar: '#5d6e3c', schist: '#4a3d3a', schist2: '#5d4943', tonto: '#8f8a6a', tonto2: '#a09174', muav: '#9b7658',
  red: '#a9543a', red2: '#bd6646', supai: '#963f2d', supai2: '#b56446', hermit: '#a44c35', coco: '#e2d0a6', coco2: '#d5bf93', kaib: '#c8b99a', kaib2: '#b2a185',
  pj: '#55603a', pj2: '#4a5634', soil: '#b39572', soil2: '#a3856a', mtn: '#4e5248', snow: '#eef2f6',
});
defGeo('CNY', 'canyon', {
  K: 6, KL: 560, nScale: 1 / 60, real: cnyReal, sea: CNY_RIV - 3,
  color(x, y, h, sl, north, n, n2, D, r0) {
    const u = r0.u;
    let c;
    if (r0.plat) {
      c = mix(mix(CNYC.soil, CNYC.soil2, n), mix(CNYC.pj, CNYC.pj2, n2), smooth(0.35, 0.6, fbm(x / 90, y / 90, 3)) * smooth(25, 120, Math.hypot(x, y)) * 0.85);
      const q = Math.hypot(x - CNY_PEAK[0], y - CNY_PEAK[1]);
      if (q < 26000 && h > 2500) { c = mix(c, CNYC.mtn, smooth(2500, 2800, h)); c = mix(c, CNYC.snow, smooth(3450, 3650, h + 200 * (n - 0.5))); }
      // la dalle calcaire du rebord
      c = mix(c, mix(CNYC.kaib, CNYC.kaib2, n2), smooth(1.03, 1, u) * 0.85);
      return c;
    }
    // les couches de roche : la couleur dépend du niveau, un peu ondulée
    const v = u + 0.012 * (n - 0.5);
    const band = 0.5 + 0.5 * Math.sin(h * 0.21 + n * 2.5);
    if (v < 0.035) c = r0.river ? CNYC.water : mix(CNYC.sand, CNYC.ripar, smooth(0.4, 0.75, n2) * 0.8);
    else if (v < 0.31) c = mix(CNYC.schist, CNYC.schist2, band);
    else if (v < 0.48) c = mix(CNYC.tonto, CNYC.tonto2, n);
    else if (v < 0.64) c = mix(CNYC.muav, CNYC.tonto2, band * 0.4);
    else if (v < 0.74) c = mix(CNYC.red, CNYC.red2, band * 0.6 + n * 0.3);
    else if (v < 0.86) c = mix(CNYC.supai, CNYC.supai2, band);
    else if (v < 0.92) c = mix(CNYC.hermit, CNYC.supai2, n * 0.4);
    else if (v < 0.96) c = mix(CNYC.coco, CNYC.coco2, band);
    else c = mix(CNYC.kaib, CNYC.kaib2, band * 0.7);
    // replats : éboulis plus clairs, buissons
    if (v > 0.03) {
      c = mix(c, mix(CNYC.tonto, CNYC.pj2, n2), smooth(0.55, 0.25, sl) * (v < 0.92 ? 0.35 : 0.5));
      c = mix(c, [c[0] * 0.78, c[1] * 0.74, c[2] * 0.72], smooth(0.6, 0.9, n2) * 0.5); // vernis du désert
    }
    return c;
  },
});

// =====================================================================
// Bretagne : en haut d'une falaise de 60 m, face à l'ouest. Une anse en contrebas, des pointes
// de part et d'autre (falaises claires, rayées), la lande de bruyère et d'ajoncs, le bocage derrière.
// =====================================================================
const bzhC0 = 200 * (fbm(0, 2.2, 3) - 0.5);
const BZH_MEMO = new Map();
export const bzhCoast = (y) => {
  const kq = Math.round(y * 4);
  let v = BZH_MEMO.get(kq);
  if (v === undefined) { v = bzhCoast0(kq / 4); if (BZH_MEMO.size > 400000) BZH_MEMO.clear(); BZH_MEMO.set(kq, v); }
  // interpolation entre deux pas de 25 cm
  const f = y * 4 - kq;
  if (Math.abs(f) < 1e-9) return v;
  const k2 = f > 0 ? kq + 1 : kq - 1;
  let v2 = BZH_MEMO.get(k2);
  if (v2 === undefined) { v2 = bzhCoast0(k2 / 4); BZH_MEMO.set(k2, v2); }
  return v + (v2 - v) * Math.abs(f);
};
function bzhCoast0(y) {
  const a = Math.abs(y);
  let c = -14 - 680 * (1 - Math.exp(-((y / 210) ** 2))) * (1 - 0.1 * Math.sin(y / 230)) + 380 * smooth(700, 1400, a);
  c += 260 * (Math.exp(-(((y - 2300) / 650) ** 2)) + 0.8 * Math.exp(-(((y + 2700) / 800) ** 2)));
  c += smooth(900, 2600, a) * 420 * Math.sin(y / 1500 + 0.7) + (200 * (fbm(y / 520, 2.2, 3) - 0.5) - bzhC0) * smooth(40, 500, a);
  c += 9 * (noise2(y / 25, 5.1) - 0.5) * smooth(15, 120, a); // petites criques
  return c;
}
// écueils et aiguilles de roche au large des pointes
const BZH_STACKS = [[-760, 600, 26, 38], [-800, 680, 14, 22], [-860, -540, 22, 31], [-900, -620, 12, 18], [-560, 180, 9, 9], [-300, -1450, 30, 26], [-170, 2050, 20, 34], [-900, 3400, 40, 45]];
function bzhReal(x, y) {
  const r = Math.hypot(x, y);
  const e = 3, c0 = bzhCoast(y), dc = (bzhCoast(y + e) - bzhCoast(y - e)) / (2 * e);
  const d = (x - c0) / Math.sqrt(1 + dc * dc); // distance au trait de côte (vers l'intérieur)
  const top = 57 + 9 * (fbm(y / 700, 3.1, 3) - 0.5) * 2 * smooth(60, 600, r) + 0.6 * Math.exp(-((r / 25) ** 2));
  // crans et ravines dans le rebord
  const dd = d + (Math.abs(d) < 120 ? 4 * (fbm(y / 30, 1.3, 3) - 0.5) * smooth(10, 80, r) - 9 * smooth(0.72, 0.8, fbm(y / 140, 7, 2)) * smooth(30, 200, r) : 0);
  let h;
  if (dd > 0) {
    // la falaise : presque verticale, puis le haut arrondi couvert de lande
    const W = 7 + 0.015 * r; // au loin, la paroi s'élargit un peu pour rester visible
    const wall = smooth(0, W, dd);
    h = 1.5 + (top - 1.5) * (wall * 0.86 + smooth(W * 0.6, W * 2.3, dd) * 0.14);
    const s1 = smooth(14, 200, dd), s2 = smooth(300, 1500, dd);
    h += s1 * (0.035 * dd + (s1 > 0 ? 8 * fbm(x / 300, y / 300, 3) : 0)) + (s2 > 0 ? s2 * 25 * fbm(x / 1500 + 2, y / 1500, 3) : 0);
    h = Math.min(h, top + smooth(14, 200, dd) * 400);
    if (r < 450) h += 0.5 * (fbm(x / 6, y / 6, 2) - 0.5) * smooth(9, 14, dd) * smooth(450, 250, r);
  } else {
    // le platier rocheux et les éboulis au pied, puis la mer
    h = 1.5 + dd * 0.09 - 2.2 * smooth(-6, -40, dd) + 2.2 * (rfbm(x / 9, y / 9, 3) - 0.45) * smooth(-45, -5, dd);
  }
  let stack = 0;
  for (const [sx, sy, sr, sh] of BZH_STACKS) {
    const q = Math.hypot(x - sx, y - sy) / sr;
    if (q < 1.6) { const t = smooth(1.15, 0.85, q + 0.12 * (noise2(x / 6, y / 6) - 0.5)); if (t > 0) { stack = Math.max(stack, t); h = Math.max(h, -2 + t * (sh + 3 * fbm(x / 8, y / 8, 2))); } }
  }
  return { h, d: dd, top, stack, W: 7 + 0.015 * r };
}
const BZHC = C({
  chalk: '#ece7da', chalk2: '#d9d3c4', streak: '#b8b1a2', stain: '#a39c88', algae: '#4d4a3a', shingle: '#a59e90', rock: '#7d7a72',
  grass: '#6b8a3d', grass2: '#7d9547', heath: '#7c5a7e', heath2: '#8e6a86', gorse: '#c8b33a', fern: '#8a7a3e', path: '#a48c6a',
  field: '#7aa04a', field2: '#a9a55a', field3: '#8c9a4a', hedge: '#3f5a2c', town: '#b9b3a8',
});
defGeo('BZH', 'bretagne', {
  K: 1, KL: 570, nScale: 1 / 14, real: bzhReal, sea: 0,
  color(x, y, h, sl, north, n, n2, D, r0) {
    const d = r0.d;
    if (r0.stack > 0.05 || (d > -1 && d < r0.W * 1.25 && sl > 0.5)) {
      // la paroi : craie claire, coulures plus sombres, algues au pied
      let c = mix(BZHC.chalk, BZHC.chalk2, n);
      c = mix(c, BZHC.streak, smooth(0.55, 0.8, noise2(y / 2.5 + x / 2.5, h / 40)) * 0.6);
      c = mix(c, BZHC.stain, smooth(0.7, 0.9, n2) * 0.4);
      c = mix(c, BZHC.algae, smooth(4, 1.5, h) * 0.8);
      if (r0.stack < 0.05) c = mix(c, BZHC.grass, smooth(0.9, 0.5, sl) * 0.6);
      return c;
    }
    if (d < 0) return mix(mix(BZHC.shingle, BZHC.rock, n2), BZHC.algae, smooth(1.2, 0, h) * 0.85);
    // le haut de la falaise : herbe rase, puis lande de bruyère et d'ajoncs, le sentier côtier
    let c = mix(BZHC.grass, BZHC.grass2, n);
    const land = smooth(10, 40, d);
    c = mix(c, mix(BZHC.heath, BZHC.heath2, n2), smooth(0.45, 0.65, fbm(x / 22, y / 22, 3)) * land * 0.85);
    c = mix(c, BZHC.gorse, smooth(0.62, 0.75, fbm(x / 15 + 4, y / 15, 3)) * land * 0.8);
    c = mix(c, BZHC.fern, smooth(0.6, 0.8, n2) * land * 0.35);
    c = mix(c, BZHC.path, smooth(2.2, 0.6, Math.abs(d - 19 - 3 * Math.sin(y / 40))) * 0.85);
    // le bocage : champs entourés de haies
    const bo = smooth(250, 450, d);
    if (bo > 0) {
      const f = fbm(x / 260, y / 260, 2), fx = x / 170 + 2 * f, fy = y / 140 - 1.5 * f;
      const edge = Math.min(Math.abs(fx - Math.round(fx)), Math.abs(fy - Math.round(fy)));
      let fc = [BZHC.field, BZHC.field2, BZHC.field3][Math.floor(Math.abs(Math.round(fx) * 7 + Math.round(fy) * 13)) % 3];
      fc = mix(fc, BZHC.hedge, smooth(0.06, 0.02, edge) * smooth(4000, 800, D));
      fc = mix(fc, BZHC.town, smooth(0.78, 0.86, fbm(x / 900 + 3, y / 900, 2)) * 0.8);
      c = mix(c, fc, bo);
    }
    return c;
  },
});

// =====================================================================
// Paris : un balcon au dernier étage d'un immeuble du quai, face à la Seine. Au-dessus des toits
// de zinc, la tour Eiffel vers l'ouest ; Notre-Dame sur l'île, les dômes, les collines au loin.
// =====================================================================
const PAR_O = [48.8549, 2.35355];
export const parLL = (lat, lon) => [(lon - PAR_O[1]) * 73200, (lat - PAR_O[0]) * 111200];
// repère des rues autour de l'immeuble : u le long du quai (vers l'est-sud-est), v vers l'intérieur
export const PAR_A = -0.4;
const PCA = Math.cos(PAR_A), PSA = Math.sin(PAR_A);
export const parFrame = (x, y) => [x * PCA + y * PSA, -x * PSA + y * PCA];
export const parXY = (u, v) => [u * PCA - v * PSA, u * PSA + v * PCA];
// la Seine (bras principal et petit bras autour des îles) : [x, y, demi-largeur]
const LLW = (a, b, w) => [...parLL(a, b), w];
export const PAR_SEINE = [
  LLW(48.8050, 2.4400, 75), LLW(48.8150, 2.4250, 75), LLW(48.8220, 2.4050, 75), LLW(48.8300, 2.3880, 72), LLW(48.8380, 2.3780, 70), LLW(48.8440, 2.3680, 68),
  LLW(48.8475, 2.3655, 66), LLW(48.8510, 2.3625, 50), [...parXY(330, -95), 40], [...parXY(-500, -95), 40], LLW(48.8580, 2.3400, 55), LLW(48.8583, 2.3375, 62),
  LLW(48.8600, 2.3290, 66), LLW(48.8638, 2.3135, 68), LLW(48.8641, 2.3013, 72), LLW(48.8603, 2.2928, 72), LLW(48.8556, 2.2874, 75), LLW(48.8505, 2.2800, 75),
  LLW(48.8466, 2.2765, 75), LLW(48.8395, 2.2709, 78), LLW(48.8300, 2.2530, 80), LLW(48.8236, 2.2343, 80), LLW(48.8350, 2.2240, 80), LLW(48.8500, 2.2230, 80),
  LLW(48.8650, 2.2300, 80), LLW(48.8800, 2.2450, 80), LLW(48.8900, 2.2650, 80), LLW(48.9050, 2.2900, 80), LLW(48.9150, 2.3200, 80), LLW(48.9200, 2.3500, 80), LLW(48.9250, 2.3800, 80),
];
export const PAR_SEINE2 = [LLW(48.8500, 2.3610, 30), LLW(48.8500, 2.3560, 30), LLW(48.8515, 2.3500, 30), LLW(48.8540, 2.3440, 28), LLW(48.8565, 2.3405, 28), LLW(48.8578, 2.3385, 30)];
function polyDist(P, x, y) {
  let best = 1e9;
  for (let i = 0; i < P.length - 1; i++) {
    const [ax, ay, aw] = P[i], [bx, by, bw] = P[i + 1], dx = bx - ax, dy = by - ay;
    // segment trop loin : inutile de calculer
    if (Math.max(Math.min(ax, bx) - x, x - Math.max(ax, bx), Math.min(ay, by) - y, y - Math.max(ay, by)) - 90 > best) continue;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
    const d = Math.hypot(x - ax - t * dx, y - ay - t * dy) - (aw + (bw - aw) * t);
    if (d < best) best = d;
  }
  return best;
}
// distance à la berge (négative dans l'eau)
export const parSeineD = (x, y) => Math.min(polyDist(PAR_SEINE, x, y), polyDist(PAR_SEINE2, x, y));
// les îlots haussmanniens autour de l'immeuble : distance au trottoir (> 0 dans l'îlot)
export const PAR_BU = 130, PAR_BV = 105, PAR_SU = 16, PAR_SV = 14, PAR_U0 = 1, PAR_V0 = 0.8;
export function parBlockD(x, y) {
  const [u, v] = parFrame(x, y);
  const fu = u - PAR_U0 - Math.floor((u - PAR_U0) / PAR_BU) * PAR_BU, fv = v - PAR_V0 - Math.floor((v - PAR_V0) / PAR_BV) * PAR_BV;
  return Math.min(Math.min(fu, PAR_BU - PAR_SU - fu), Math.min(fv, PAR_BV - PAR_SV - fv));
}
// parcs et jardins : [x, y, demi-longueur, demi-largeur, angle, bois]
const rect = (lat, lon, a, b, ang, wood = 0) => [...parLL(lat, lon), a, b, ang, wood];
export const PAR_PARKS = [
  rect(48.8635, 2.3275, 450, 140, -0.36), // Tuileries
  [-3933, -11, 600, 115, -0.8, 0], // Champ-de-Mars
  rect(48.8462, 2.3372, 430, 270, 0.1, 0.5), // Luxembourg
  rect(48.8440, 2.3590, 260, 160, 0.6, 0.4), // Jardin des Plantes
  rect(48.8590, 2.3125, 430, 110, 1.45), // esplanade des Invalides
  rect(48.8614, 2.3933, 380, 300, 0.2, 0.8), // Père-Lachaise
  rect(48.8809, 2.3828, 260, 200, 0.3, 0.6), // Buttes-Chaumont
  rect(48.8620, 2.2490, 1600, 1200, 0.3, 1), // bois de Boulogne
  rect(48.8330, 2.4330, 1700, 1100, 0.1, 1), // bois de Vincennes
  rect(48.8220, 2.3380, 250, 180, 0, 0.5), // Montsouris
  rect(48.8865, 2.3425, 140, 120, 0, 0.6), // butte Montmartre
];
export function parPark(x, y) {
  let p = 0, w = 0;
  for (const [px, py, a, b, an, wood] of PAR_PARKS) {
    const dx = x - px, dy = y - py, c = Math.cos(an), s = Math.sin(an);
    const u = Math.abs(dx * c + dy * s) - a, v = Math.abs(-dx * s + dy * c) - b;
    const t = smooth(12, -12, Math.max(u, v));
    if (t > p) { p = t; w = wood; }
  }
  return [p, w];
}
// lieux dégagés autour des monuments (pas de toits)
export const PAR_CLEAR = [[...parLL(48.8530, 2.3499), 95], [...parLL(48.8462, 2.3464), 75], [...parLL(48.8550, 2.3125), 120], [...parLL(48.8421, 2.3219), 60],
  [...parLL(48.8867, 2.3431), 90], [...parLL(48.8580, 2.3489), 30], [...parLL(48.8661, 2.3125), 120], [...parLL(48.8738, 2.2950), 150], [...parLL(48.8565, 2.3522), 85], [...parLL(48.8584, 2.2945), 140]];
const PAR_HILLS = [[...parLL(48.8867, 2.3431), 95, 650], [...parLL(48.8720, 2.3900), 85, 1100], [...parLL(48.8462, 2.3464), 26, 520], [...parLL(48.8630, 2.2880), 30, 450],
  [...parLL(48.8270, 2.3500), 22, 500], [...parLL(48.8150, 2.2200), 125, 2500], [...parLL(48.8450, 2.2050), 105, 1800], [...parLL(48.8710, 2.2130), 125, 900],
  [...parLL(48.8640, 2.4400), 80, 2500], [...parLL(48.7900, 2.3300), 70, 3000], [...parLL(48.9600, 2.2600), 90, 3500]];
export function parGround(x, y) {
  const r = Math.hypot(x, y);
  let g = 35 + 3 * (fbm(x / 1500, y / 1500, 3) - 0.5) * smooth(300, 1500, r);
  for (const [hx, hy, a, w] of PAR_HILLS) g += a * Math.exp(-((x - hx) ** 2 + (y - hy) ** 2) / (w * w));
  return g;
}
function parReal(x, y) {
  const r = Math.hypot(x, y);
  const dr = parSeineD(x, y);
  const g = parGround(x, y);
  let h;
  if (dr < 0) h = 24;
  else h = 29 + (g - 29) * smooth(12, 13.5, dr); // bas-port, puis le mur du quai
  // la ville au loin : la mer de toits (les immeubles proches sont de vrais volumes)
  const [pk, wood] = parPark(x, y);
  let clear = 0;
  for (const [cx, cy, cr] of PAR_CLEAR) clear = Math.max(clear, smooth(cr, cr * 0.7, Math.hypot(x - cx, y - cy)));
  let built = (1 - pk) * smooth(40, 55, dr) * (1 - clear) * smooth(540, 700, r);
  let roof = 0;
  if (built > 0) {
    roof = 21 + 3.5 * (fbm(x / 80, y / 80, 2) - 0.5) * 2;
    roof = roof + (10 - roof) * smooth(5200, 7500, r); // la banlieue, plus basse
    // les grands boulevards
    if (r < 3200) { const bd = parBlockD(x * 0.5, y * 0.5); built *= smooth(-6, 0, bd * 2) * 0.85 + 0.15 * smooth(2600, 3200, r); }
  }
  h += built * roof + (pk * wood > 0 ? pk * wood * (14 + 6 * fbm(x / 40, y / 40, 2)) : 0);
  return { h, g, dr, built, pk, wood, roof };
}
const PARC = C({
  asph: '#56575a', walk: '#a7a094', court: '#8b8479', quai: '#b6a98e', pave: '#9c968a', water: '#3c4d4a', park: '#6c8c44', park2: '#7f9a52', gravel: '#cdbf9c',
  wood: '#3c5a2c', wood2: '#46652f', zinc: '#8a929b', slate: '#6c737d', cream: '#cfc2a4', cream2: '#bfb196', terra: '#a8644a', sub: '#8e8a7c', sub2: '#7f8a62',
});
defGeo('PAR', 'paris', {
  K: 1, KL: 570, nScale: 1 / 40, real: parReal, sea: 27, Hobs: 58.4,
  color(x, y, h, sl, north, n, n2, D, r0) {
    const { dr, built, pk, wood } = r0;
    if (dr < 0) return PARC.water;
    if (dr < 13.5) return mix(PARC.quai, PARC.pave, n * 0.5);
    let c;
    if (D < 720) {
      const bd = parBlockD(x, y);
      c = bd > 0 ? PARC.court : bd > -3.2 ? PARC.walk : PARC.asph;
      if (dr < 50 && bd < 0) c = dr < 17 ? PARC.walk : PARC.asph;
      c = mix(c, [c[0] * 0.85, c[1] * 0.85, c[2] * 0.85], n2 * 0.4);
    } else c = PARC.asph;
    // les toits : zinc, ardoise, un peu de façades claires vues de biais
    if (built > 0.01) {
      let rc = mix(mix(PARC.zinc, PARC.slate, n), mix(PARC.cream, PARC.cream2, n2), 0.3 + 0.25 * n2);
      rc = mix(rc, PARC.terra, smooth(0.8, 0.9, noise2(x / 7, y / 7)) * 0.3);
      rc = mix(rc, mix(PARC.sub, PARC.sub2, n), smooth(5200, 7500, D));
      c = mix(c, rc, smooth(0, 0.4, built));
    }
    if (pk > 0.01) {
      let pc = wood > 0.3 ? mix(PARC.wood, PARC.wood2, n) : mix(PARC.park, PARC.park2, n);
      pc = mix(pc, PARC.gravel, (1 - wood) * smooth(0.6, 0.75, n2) * 0.7);
      c = mix(c, pc, pk);
    }
    return c;
  },
});
