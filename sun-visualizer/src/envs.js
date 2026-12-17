// Environnements : relief du sol et couleurs, pour chaque décor.
// Repère de la scène : x vers l'est, z vers le sud, y vers le haut ; l'observateur est en (0, 0).

function hash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}
export function noise1(x) {
  const i = Math.floor(x), f = x - i;
  const u = f * f * (3 - 2 * f);
  return hash(i) * (1 - u) + hash(i + 1) * u;
}
export function noise2(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const h = (a, b) => hash(a * 57.0 + b * 113.0);
  const a = h(ix, iy), b = h(ix + 1, iy), c = h(ix, iy + 1), d = h(ix + 1, iy + 1);
  return (a * (1 - ux) + b * ux) * (1 - uy) + (c * (1 - ux) + d * ux) * uy;
}
export const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const ridged = (x, y) => 1 - Math.abs(2 * noise2(x, y) - 1);

// Liste des environnements proposés (ordre d'affichage)
export const ENV_LIST = [
  ['M', 'Tempéré'], ['D', 'Désert'], ['S', 'Savane'], ['T', 'Tropical'], ['B', 'Forêt du Nord'], ['N', 'Toundra'], ['P', 'Polaire'],
  ['PAR', 'Balcon à Paris'], ['BZH', 'Falaises de Bretagne'], ['CNY', 'Grand canyon'], ['ALP', 'Sommet des Alpes'], ['PLG', 'Plage'], ['PRV', 'Sud de la France'], ['NRD', 'Nord de la France'],
];
export const ENV_NAMES = Object.fromEntries(ENV_LIST);

// forme du relief et niveau de la mer de chaque décor
export const ENV_SHAPE = { ALP: 'alp', PLG: 'beach', PRV: 'prov', NRD: 'nord' };
export const ENV_SEA = { PLG: -0.85, PRV: -14 };
export const shapeOf = (b) => ENV_SHAPE[b] || 'plain';

// ---- Prairie (décors d'origine) ----
function plain(x, z) {
  const r = Math.hypot(x, z);
  const th = Math.atan2(z, x);
  const ring = smooth(95, 165, r);
  const a = 0.5 + 2.4 * (noise1(th * 3.2 + 1.3) * 0.65 + noise1(th * 9.1 + 7.7) * 0.35);
  const shape = ring * a * (0.75 + 0.25 * noise2(x * 0.05, z * 0.05));
  const und = smooth(6, 40, r) * (1 - 0.6 * ring) * (noise2(x * 0.035 + 3, z * 0.035 - 2) - 0.5) * 1.0;
  return shape + und;
}

// ---- Sommet des Alpes : on est sur une cime, la vallée en contrebas, d'autres sommets tout autour ----
function alp(x, z) {
  const r = Math.hypot(x, z);
  const th = Math.atan2(z, x);
  // arêtes qui descendent du sommet (pente plus douce dans leur axe)
  let ridge = 0;
  for (const a of [0.5, 2.4, 4.4]) { const c = Math.cos(th - a); if (c > 0) ridge = Math.max(ridge, Math.pow(c, 30)); }
  const s = Math.max(0, r - 2.5);
  const drop = s * (0.95 - 0.55 * ridge) + s * s * 0.004;
  let y = -Math.min(44, drop) + (noise2(x * 0.18, z * 0.18) - 0.5) * 1.4 * smooth(2, 10, r);
  // fond de vallée légèrement ondulé
  y = Math.max(y, -44 + 3 * noise2(x * 0.03 + 7, z * 0.03));
  // première chaîne de sommets
  const m = ridged(x * 0.024 + 3.1, z * 0.024 - 1.7), m2 = ridged(x * 0.07 - 4, z * 0.07 + 2);
  const ring1 = smooth(80, 122, r) * (1 - smooth(140, 166, r));
  y = Math.max(y, -44 + ring1 * (18 + 34 * m * m * m + 7 * m2 + 4 * noise2(x * 0.1, z * 0.1)));
  // chaîne lointaine (plus haute, plus bleutée) : l'horizon reste découpé, jamais sous l'œil
  const ring2 = smooth(158, 192, r);
  const m3 = ridged(th * 4.2 + 2, 0.3), m4 = ridged(th * 11 + 7, 2.2);
  y = Math.max(y, -44 + ring2 * (48 + 18 * m3 * m3 + 7 * m4));
  return y;
}

// ---- Plage : la mer au sud, le sable devant, les dunes derrière ----
export function beachCoast(x) { return 12 + 66 * smooth(70, 185, Math.abs(x)) + 3 * (noise1(x * 0.04 + 2) - 0.5); }
function beach(x, z) {
  const d = beachCoast(x) - z; // distance au rivage, vers l'intérieur des terres
  const head = smooth(70, 170, Math.abs(x)); // caps rocheux aux deux bouts de la baie
  const k = 0.075 + 0.5 * head;
  let y = -0.9 + k * d;
  if (d < 0) y = -0.9 + d * (0.12 + head);
  // dunes puis collines de pins
  y += 3.2 * smooth(17, 34, d) * (0.6 + 0.4 * noise2(x * 0.06, z * 0.06));
  y += 7 * smooth(55, 150, d) * noise2(x * 0.02 + 5, z * 0.02);
  y += head * smooth(-8, 10, d) * (6 + 6 * noise2(x * 0.05, z * 0.05));
  return y;
}

// ---- Sud de la France : petite colline de garrigue au-dessus de la Méditerranée ----
export function provCoast(x) {
  // côte découpée en calanques, cap à l'est
  const inlet = Math.pow(Math.max(0, Math.sin(x * 0.055 + 1.2)), 8) * 16 + Math.pow(Math.max(0, Math.sin(x * 0.11 - 0.6)), 10) * 7;
  return 40 + 10 * (noise1(x * 0.03 + 4) - 0.5) - inlet + 70 * smooth(50, 170, x);
}
function prov(x, z) {
  const r = Math.hypot(x, z);
  const d = provCoast(x) - z;
  // plateau de garrigue, colline de l'observateur, reliefs au nord (Sainte-Victoire)
  let land = -7 + 7 * Math.exp(-(r * r) / (34 * 34)) + 2.5 * (noise2(x * 0.04, z * 0.04) - 0.5);
  land += 18 * smooth(-30, -170, z) * (0.5 + 0.5 * noise2(x * 0.02 + 1, z * 0.02));
  land += 26 * Math.exp(-(((z + 160) / 14) ** 2)) * smooth(-120, -50, x) * (1 - smooth(50, 110, x)) * (0.75 + 0.25 * ridged(x * 0.08, 1));
  land += 6 * smooth(60, 170, x) * smooth(5, 40, d) * noise2(x * 0.05, z * 0.05);
  // falaises calcaires blanches qui tombent dans la mer
  let y = d >= 0 ? -16 + (land + 16) * smooth(0, 6.5, d) : -16 + d * 0.25;
  // îles au large
  for (const [ix, iz, rad, hgt] of [[-62, 150, 15, 16], [-20, 175, 8, 9]]) {
    const q = Math.hypot(x - ix, z - iz);
    y = Math.max(y, -17 + hgt * Math.exp(-((q / rad) ** 2)) * (0.85 + 0.3 * noise2(x * 0.2, z * 0.2)));
  }
  return y;
}

// ---- Nord de la France : une grande plaine de champs cultivés ----
function nord(x, z) {
  const r = Math.hypot(x, z);
  const th = Math.atan2(z, x);
  return 0.9 * (noise2(x * 0.02, z * 0.02) - 0.5) * smooth(12, 70, r) + smooth(130, 195, r) * (0.8 + 1.2 * noise1(th * 4 + 1));
}
// parcelles : grille tournée, tailles variées
const FIELD_A = 0.38, FC = Math.cos(FIELD_A), FS = Math.sin(FIELD_A);
export function parcel(x, z) {
  const u = x * FC + z * FS, v = -x * FS + z * FC;
  const i = Math.floor(u / 34), j = Math.floor((v + (i % 2) * 11) / 24);
  return { id: hash(i * 31.7 + j * 17.3), u, v, fu: u / 34 - i, fv: (v + (i % 2) * 11) / 24 - j };
}

export const HEIGHT = { plain, alp, beach, prov, nord };

// ---- Couleurs du sol (r, g, b de 0 à 1) ----
// couleurs sRGB converties en linéaire (comme THREE.Color)
const lin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
const hex = (h) => [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255));
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const C = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
const ALP_C = C({ snow: '#eef3f8', snow2: '#dbe5ef', rock: '#4f4b47', rock2: '#655f58', meadow: '#6b7a40', forest: '#2f4a2b', haze: '#8fa2bd' });
const PLG_C = C({ sand: '#e6d3a3', sand2: '#d9c391', wet: '#b9a27a', dune: '#c9bb83', grass: '#9d9b5e', pine: '#3e5a32', rock: '#8c8174', green: '#5f6f3e' });
const PRV_C = C({ g1: '#6e7a42', g2: '#80864f', dry: '#a8956a', lime: '#d3ccb8', cliff: '#e6e1d4', red: '#a8673f', sea: '#d8d2c2' });
const NRD_C = C({ wheat: '#cdb45c', green: '#6c8c39', beet: '#4d7131', plough: '#76583b', colza: '#d9c739', pale: '#a6a36b', grass: '#5f7f36' });

// n, n2 : bruits de la case ; ny : pente (1 = plat) ; y : hauteur ; r : distance
export function groundColor(shape, x, z, y, r, n, n2, ny) {
  if (shape === 'alp') {
    let c;
    const snowLine = -7 + 9 * n2 - (r > 150 ? 6 : 0);
    if (r < 3.5) c = mix(ALP_C.snow2, ALP_C.rock2, 0.35);
    else if (y > snowLine && ny > 0.5) c = mix(ALP_C.snow, ALP_C.snow2, n);
    else if (r < 16 && y > -12) c = ny > 0.75 && n2 > 0.5 ? ALP_C.snow2 : mix(ALP_C.rock, ALP_C.rock2, n);
    else if (y < -36) c = mix(ALP_C.forest, ALP_C.meadow, n * 0.5);
    else if (y < -24 && ny > 0.7) c = mix(ALP_C.meadow, ALP_C.forest, n2 * 0.5);
    else c = mix(ALP_C.rock, ALP_C.rock2, n);
    return mix(c, ALP_C.haze, smooth(60, 130, r) * 0.25 + smooth(150, 195, r) * 0.35);
  }
  if (shape === 'beach') {
    const d = beachCoast(x) - z;
    const head = smooth(70, 170, Math.abs(x));
    let c = d < 3 ? PLG_C.wet : d < 17 ? mix(PLG_C.sand, PLG_C.sand2, n) : d < 40 ? mix(PLG_C.dune, PLG_C.grass, smooth(0.45, 0.7, n2)) : mix(PLG_C.grass, PLG_C.pine, smooth(45, 80, d) * (0.6 + 0.4 * n));
    if (head > 0.2) c = mix(c, ny < 0.75 ? PLG_C.rock : PLG_C.green, smooth(0.2, 0.7, head));
    return c;
  }
  if (shape === 'prov') {
    const d = provCoast(x) - z;
    if (d < 0) return y > -15 && ny > 0.6 ? mix(PRV_C.g1, PRV_C.dry, n2 * 0.7) : mix(PRV_C.cliff, PRV_C.lime, n); // îles
    if (d < 7 || ny < 0.55) return mix(PRV_C.cliff, PRV_C.lime, n);
    let c = mix(PRV_C.g1, PRV_C.g2, n);
    c = mix(c, PRV_C.dry, smooth(0.55, 0.8, n2));
    c = mix(c, PRV_C.lime, smooth(0.72, 0.9, n2) * 0.8);
    c = mix(c, PRV_C.red, smooth(0.6, 0.9, noise2(x * 0.03 + 9, z * 0.03)) * 0.35);
    // la crête calcaire au nord (Sainte-Victoire)
    c = mix(c, PRV_C.lime, Math.exp(-(((z + 160) / 16) ** 2)) * smooth(-120, -50, x) * (1 - smooth(50, 110, x)) * smooth(6, 16, y));
    return c;
  }
  if (shape === 'tdc') {
    const s = Math.hypot(x, z), D = tdcDist(s), k = s > 1e-6 ? D / s : TDC_K;
    return tdcColor(x * k, -z * k, y * k + TDC_H, ny, n, n2);
  }
  if (shape === 'nord') {
    if (r < 3.5) return NRD_C.grass;
    const p = parcel(x, z);
    const kinds = [NRD_C.wheat, NRD_C.green, NRD_C.beet, NRD_C.plough, NRD_C.colza, NRD_C.wheat, NRD_C.pale, NRD_C.plough];
    let c = kinds[Math.floor(p.id * kinds.length)];
    // sillons
    const stripes = 0.92 + 0.08 * Math.sin(p.u * 2.4);
    c = c.map((v) => v * stripes * (0.94 + 0.1 * n));
    // chemins et bords de champs
    const edge = Math.min(p.fu, 1 - p.fu) * 34, edgeV = Math.min(p.fv, 1 - p.fv) * 24;
    if (Math.min(edge, edgeV) < 1.2) c = mix(c, NRD_C.grass, 0.7);
    return c;
  }
  return null;
}

// =====================================================================
// Tête de Chien (553 m, bord de la falaise au-dessus de Monaco et de Cap-d'Ail).
// Le relief vient de vraies cartes d'altitude (terrain public d'AWS, SRTM / EU-DEM) :
// une carte fine autour du rocher, une moyenne de Nice à Vintimille, une large de l'Esterel à l'Italie.
// Au-delà de 2 km les distances sont resserrées, mais chaque point garde sa vraie direction et sa vraie hauteur apparente.
// =====================================================================
const TDC_LAT = 43.73333, TDC_LON = 7.40338;
export const TDC_H = 553;
const KX = 80.43, KY = 111.2; // km par degré
export const TDC_K = 11.5; // mètres par unité près de l'observateur
const geo = (lat, lon) => [(lon - TDC_LON) * KX * 1000, (lat - TDC_LAT) * KY * 1000]; // [est, nord] en mètres
// distance réelle (m) <-> distance dans la scène
const S0 = 187, DS0 = S0 * TDC_K, KL = 900;
export const tdcDist = (s) => (s <= S0 ? s * TDC_K : DS0 + KL * TDC_K * (Math.exp((s - S0) / KL) - 1));
export const tdcScene = (D) => (D <= DS0 ? D / TDC_K : S0 + KL * Math.log(1 + (D - DS0) / (KL * TDC_K)));
export const tdcGeo = geo;

// ---- cartes d'altitude (mètres ; ligne 0 au nord) ----
const DEM = {
  near: { x0: -3000, y1: 3000, step: 12, nx: 501, ny: 501, edge: 360 },
  mid: { x0: -20000, y1: 14000, step: 50, nx: 841, ny: 441, edge: 1500 },
  far: { x0: -49000, y1: 41000, step: 200, nx: 471, ny: 391, edge: 0 },
};
let demPromise = null;
export const tdcReady = () => !!DEM.far.data;
async function decode(url) {
  const blob = await (await fetch(url)).blob();
  let src;
  try { src = await createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); }
  catch (e) { src = await new Promise((ok, ko) => { const im = new Image(); im.onload = () => ok(im); im.onerror = ko; im.src = URL.createObjectURL(blob); }); }
  const c = document.createElement('canvas');
  c.width = src.width; c.height = src.height;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(src, 0, 0);
  const d = g.getImageData(0, 0, c.width, c.height).data, out = new Int16Array(c.width * c.height);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4] * 256 + d[i * 4 + 1] - 32768;
  return out;
}
// chargé une seule fois, quand on choisit le décor
export function tdcLoad(base = 'assets/tdc/') {
  if (!demPromise) demPromise = Promise.all(['near', 'mid', 'far'].map((k) => decode(base + k + '.png').then((d) => { DEM[k].data = d; })))
    .then(() => { TDC_CACHE.clear(); return true; })
    .catch((e) => { demPromise = null; throw e; });
  return demPromise;
}
function gridH(G, x, y) {
  const fx = Math.max(0, Math.min(G.nx - 1.001, (x - G.x0) / G.step)), fy = Math.max(0, Math.min(G.ny - 1.001, (G.y1 - y) / G.step));
  const i = Math.floor(fx), j = Math.floor(fy), tx = fx - i, ty = fy - j, d = G.data, k = j * G.nx + i;
  return (d[k] * (1 - tx) + d[k + 1] * tx) * (1 - ty) + (d[k + G.nx] * (1 - tx) + d[k + G.nx + 1] * tx) * ty;
}
// distance au bord d'une carte (négative dehors)
const inset = (G, x, y) => Math.min(x - G.x0, G.x0 + (G.nx - 1) * G.step - x, G.y1 - y, y - (G.y1 - (G.ny - 1) * G.step));
function demRaw(x, y) {
  if (!DEM.far.data) return 0;
  let h = gridH(DEM.far, x, y);
  for (const G of [DEM.mid, DEM.near]) {
    const e = inset(G, x, y);
    if (e <= 0) break;
    h += (gridH(G, x, y) - h) * smooth(0, G.edge, e);
  }
  return h;
}
export function tdcLand(x, y) { return demRaw(x, y) > 0.6; }

// villes : [lat, lon, rayon (m), densité de lumières]
export const TOWNS = [
  [43.7225, 7.399, 650, 0.9], [43.707, 7.333, 600, 1], [43.704, 7.312, 550, 1], [43.689, 7.332, 500, 0.6], [43.717, 7.358, 350, 0.4],
  [43.728, 7.361, 280, 0.5], [43.700, 7.268, 3600, 4.5], [43.690, 7.235, 2200, 2], [43.668, 7.19, 1600, 1.6], [43.664, 7.15, 1800, 1.5],
  [43.645, 7.125, 1200, 1], [43.581, 7.12, 1800, 1.8], [43.567, 7.105, 1100, 1], [43.571, 7.075, 900, 0.7], [43.553, 7.012, 3000, 2.8],
  [43.54, 6.94, 1500, 0.9], [43.7425, 7.400, 450, 0.7], [43.762, 7.47, 900, 0.9], [43.776, 7.50, 1600, 2], [43.79, 7.605, 1400, 1.4],
  [43.78, 7.665, 1300, 1.2], [43.80, 7.74, 800, 0.6], [43.817, 7.776, 2200, 2], [43.43, 6.77, 2500, 1.4], [43.762, 7.445, 500, 0.6],
].map(([la, lo, r, w]) => { const [x, y] = geo(la, lo); return [x, y, r, w]; });
// Monaco et Beausoleil : de la frontière de Cap-d'Ail à celle de Roquebrune, jusqu'à la Moyenne Corniche
const MZ = [[43.7238, 7.4105], [43.7275, 7.4095], [43.7330, 7.4135], [43.7400, 7.4180], [43.7470, 7.4235], [43.7540, 7.4320], [43.7570, 7.4420], [43.7540, 7.4470], [43.7480, 7.4460], [43.7400, 7.4400], [43.7300, 7.4330], [43.7220, 7.4200]].map(([la, lo]) => geo(la, lo));
function inPoly(P, x, y) {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [xi, yi] = P[i], [xj, yj] = P[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
// 0 hors de Monaco, 1 ville basse (près de la mer), 2 sur les pentes (Beausoleil, Moneghetti)
export function tdcCity(x, y, h) { return h > 0.6 && h < 300 && inPoly(MZ, x, y) ? (h < 140 ? 1 : 2) : 0; }
export const MONACO = { lat0: 43.7225, lat1: 43.7565, lon0: 7.4085, lon1: 7.4445 };
const ROCHER = geo(43.7313, 7.4228), CAPAIL = geo(43.7222, 7.4015);

// altitude réelle (m) en un point (est, nord en mètres)
export function tdcReal(x, y) {
  let h = demRaw(x, y);
  const land = h > 0.6;
  if (!land) return { h: -60 + Math.min(0, h), land };
  // le bord de la falaise : une vraie chute vers Monaco et Cap-d'Ail (le relief des cartes est un peu adouci)
  const d = Math.hypot(x, y);
  if (d < 420) {
    const az = (Math.atan2(x, y) * 180 / Math.PI + 360) % 360;
    const w = smooth(25, 60, az) * (1 - smooth(175, 215, az));
    h -= 58 * w * smooth(16, 52, d) * (1 - smooth(200, 400, d));
  }
  // côté Cap Ferrat : le plateau sommital, bombé, cache la vue plongeante ; on l'arrondit franchement
  if (d < 750) {
    const az = (Math.atan2(x, y) * 180 / Math.PI + 360) % 360;
    const w = smooth(190, 215, az) * (1 - smooth(300, 325, az));
    h -= 70 * w * smooth(12, 45, d) * (1 - smooth(300, 700, d));
  }
  return { h: Math.max(h, 1.5), land };
}
const TDC_CACHE = new Map();
// hauteur dans la scène (x : est, z : sud)
function tdc(x, z) {
  const key = Math.round(x * 64) * 524288 + Math.round(z * 64);
  const c = TDC_CACHE.get(key);
  if (c !== undefined) return c;
  const s = Math.hypot(x, z), D = tdcDist(s), k = s > 1e-6 ? D / s : TDC_K;
  const r = tdcReal(x * k, -z * k);
  const y = (r.h - TDC_H) / k; // hauteur apparente conservée
  if (TDC_CACHE.size > 600000) TDC_CACHE.clear();
  TDC_CACHE.set(key, y);
  return y;
}
export const TDC_SEA = -TDC_H / TDC_K;
export const tdcSeaAt = (s) => -TDC_H * s / tdcDist(Math.max(s, 1e-3)) - TDC_SEA; // écart à la mer « plate » près de l'observateur
HEIGHT.tdc = tdc;
ENV_SHAPE.TDC = 'tdc';
ENV_SEA.TDC = TDC_SEA;
ENV_LIST.splice(ENV_LIST.findIndex(([k]) => k === 'NRD') + 1, 0, ['TDC', 'Tête de Chien']);
ENV_NAMES.TDC = 'Tête de Chien';

const TDC_C = C({
  lime: '#d6cfbd', lime2: '#b9b09c', cliff: '#c4bba6', cliff2: '#a39a86',
  pine: '#26351c', pine2: '#30422a', garr: '#566039', garr2: '#6b6c45', dry: '#857f5c',
  mount: '#67694f', mount2: '#7d7a66', red: '#9a5a3e', red2: '#7f4a34',
  town: '#ddd2bf', town2: '#c8b69c', roof: '#b4613d', roof2: '#9c5236', grey: '#a6a49e', garden: '#3f5530',
});
// couleur du sol (coordonnées réelles en mètres)
export function tdcColor(x, y, h, ny, n, n2) {
  const r = Math.hypot(x, y);
  // le rocher de la Tête de Chien : calcaire blanc et touffes de garrigue
  if (r < 150 && h > 505) return mix(mix(TDC_C.lime, TDC_C.lime2, n), TDC_C.garr, smooth(0.55, 0.8, n2) * 0.7);
  const far = smooth(6000, 30000, r);
  // végétation : pinède sombre sur les pentes, garrigue plus claire en haut et sur les crêtes
  let c = mix(TDC_C.pine, TDC_C.pine2, n);
  c = mix(c, mix(TDC_C.garr, TDC_C.garr2, n2), smooth(330, 520, h + 120 * (n2 - 0.5)));
  c = mix(c, TDC_C.dry, smooth(0.66, 0.9, n2) * 0.5);
  c = mix(c, TDC_C.lime2, smooth(0.7, 0.92, n) * 0.6 * smooth(250, 420, h)); // affleurements calcaires
  if (h > 900) c = mix(c, mix(TDC_C.mount, TDC_C.mount2, n2), smooth(900, 1400, h) * 0.8);
  if (x < -30000) c = mix(c, n2 > 0.4 ? TDC_C.red : TDC_C.red2, 0.7 * smooth(-30000, -36000, x)); // l'Esterel, rouge
  // falaises calcaires (pentes raides)
  c = mix(c, mix(TDC_C.cliff, TDC_C.cliff2, n2), smooth(0.8, 0.6, ny) * (1 - far * 0.5));
  // Monaco : un tapis d'immeubles crème et de toits orangés
  const city = tdcCity(x, y, h);
  if (city) {
    let u = mix(mix(TDC_C.town, TDC_C.town2, n2), mix(TDC_C.roof, TDC_C.roof2, n), smooth(0.45, 0.65, noise2(x * 0.02, y * 0.02)) * 0.8);
    u = mix(u, TDC_C.grey, smooth(0.6, 0.8, noise2(x * 0.013 + 4, y * 0.013)) * 0.5);
    if (Math.hypot(x - ROCHER[0], y - ROCHER[1]) < 170) u = mix(u, TDC_C.garden, 0.45); // jardins du Rocher
    return mix(c, u, city === 1 ? 0.95 : 0.8);
  }
  // Cap-d'Ail, et les autres villes : taches claires au bord de l'eau
  let t = 0;
  for (const [tx, ty, tr] of TOWNS) { const q = Math.hypot(x - tx, y - ty) / tr; if (q < 1.3) t = Math.max(t, 1 - smooth(0.55, 1.3, q)); }
  if (Math.hypot(x - CAPAIL[0], y - CAPAIL[1]) < 900 && h < 160) t = Math.max(t, 0.75 * smooth(160, 90, h));
  if (t > 0) {
    const u = mix(mix(TDC_C.town, TDC_C.town2, n2), TDC_C.roof, smooth(0.5, 0.75, n) * (1 - far) * 0.7);
    c = mix(c, u, t * (0.85 - 0.25 * (1 - far)) * smooth(-20, 40, h) * smooth(500, 260, h));
  }
  return c;
}

// ---- routes de la Tête de Chien : les trois corniches suivent les courbes de niveau,
// une route en lacets descend de La Turbie vers Monaco ----
export function tdcRoads() {
  const H = (x, y) => demRaw(x, y);
  const grad = (x, y, e = 9) => [(H(x + e, y) - H(x - e, y)) / (2 * e), (H(x, y + e) - H(x, y - e)) / (2 * e)];
  // ramène un point sur l'altitude visée (le long de la pente)
  const snap = (p, h0) => {
    for (let i = 0; i < 5; i++) {
      const h = H(p[0], p[1]), g = grad(p[0], p[1]), g2 = g[0] * g[0] + g[1] * g[1];
      if (g2 < 1e-4) return false;
      let c = (h - h0) / g2;
      const lim = 25 / Math.sqrt(g2); c = Math.max(-lim, Math.min(lim, c));
      p[0] -= c * g[0]; p[1] -= c * g[1];
    }
    return Math.abs(H(p[0], p[1]) - h0) < 6;
  };
  // une route : on avance le long de la courbe de niveau (dir = ±1), en descendant de « grade » par mètre
  const walk = (p0, sgn, h0, { grade = 0, len = 6000, step = 14, legs = 0, hMin = 20, stop = null } = {}) => {
    const pts = [[p0[0], p0[1]]];
    let p = [p0[0], p0[1]], h = h0, s = sgn, leg = 0, legLen = legs, prevT = null;
    for (let d = 0; d < len; d += step) {
      const g = grad(p[0], p[1]), gl = Math.hypot(g[0], g[1]);
      if (gl < 0.01) break;
      let t = [(-g[1] / gl) * s, (g[0] / gl) * s];
      // virage en épingle : on repart dans l'autre sens
      if (legs && (leg += step) > legLen) { s = -s; t = [-t[0], -t[1]]; leg = 0; legLen = legs * (0.75 + 0.5 * ((d * 0.618) % 1)); }
      else if (prevT && t[0] * prevT[0] + t[1] * prevT[1] < 0.2) break; // la courbe se replie : on s'arrête
      const q = [p[0] + t[0] * step, p[1] + t[1] * step];
      h -= grade * step;
      if (h < hMin || !snap(q, h) || H(q[0], q[1]) < 2) break;
      if (stop && stop(q, h)) { pts.push(q); break; }
      prevT = [(q[0] - p[0]) / step, (q[1] - p[1]) / step];
      p = q; pts.push([p[0], p[1]]);
    }
    return pts;
  };
  // départ : le long d'un relèvement, là où l'on passe sous l'altitude visée
  const startAt = (bearing, h0, r0 = 60) => {
    const a = (bearing * Math.PI) / 180, sx = Math.sin(a), sy = Math.cos(a);
    let prev = H(sx * r0, sy * r0);
    for (let r = r0 + 10; r < 6000; r += 10) {
      const h = H(sx * r, sy * r);
      if (prev >= h0 && h < h0) { const p = [sx * r, sy * r]; return snap(p, h0) ? p : null; }
      prev = h;
    }
    return null;
  };
  const roads = [];
  const both = (p, h0, o, w, kind) => {
    if (!p) return;
    const a = walk(p, 1, h0, o), b = walk(p, -1, h0, o);
    const pts = b.reverse().concat(a.slice(1));
    if (pts.length > 4) roads.push({ pts, w, kind });
  };
  // Grande Corniche (au-dessus de La Turbie), Moyenne Corniche, Basse Corniche au bord de l'eau
  both(startAt(255, 470, 30), 470, { len: 5500 }, 8, 'grande');
  both(startAt(170, 300, 120), 300, { len: 6500 }, 9, 'moyenne');
  both(startAt(150, 45, 300), 45, { len: 6500, hMin: 5 }, 9, 'basse');
  // les lacets : de La Turbie vers Beausoleil
  const [tx, ty] = geo(43.7448, 7.4025);
  const ht = H(tx, ty);
  if (ht > 200) {
    const g = grad(tx, ty), gl = Math.hypot(g[0], g[1]) || 1;
    // le sens qui part vers l'est (Monaco)
    const sgn = (-g[1] / gl) > 0 ? 1 : -1;
    const pts = walk([tx, ty], sgn, ht, { grade: 0.085, len: 5200, step: 10, legs: 210, hMin: 70 });
    if (pts.length > 4) roads.push({ pts, w: 6.5, kind: 'lacets' });
  }
  return roads;
}
