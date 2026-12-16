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
  ['ALP', 'Sommet des Alpes'], ['PLG', 'Plage'], ['PRV', 'Sud de la France'], ['NRD', 'Nord de la France'],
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
