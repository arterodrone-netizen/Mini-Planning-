// Qualité Ultra : sol photographique (textures Poly Haven, CC0) et arbres détaillés (branches + feuillage).
// Les fichiers sont téléchargés seulement quand Ultra est choisi, et gardés uniquement en mémoire vive :
// rien n'est enregistré dans le stockage de l'appli, tout disparaît à la fermeture.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const BASE = './assets/ultra/';
// décors concernés
export const ULTRA_ENVS = ['M', 'PRV', 'TDC', 'PLG'];
// couches du sol : herbe, terre sèche, sable, roche
const LAYERS = ['leafy_grass', 'dry_ground_rocks', 'coast_sand_01', 'rock_boulder_dry'];
const BARKS = ['pine_bark', 'bark_brown_02'];
const FILES = [...LAYERS.flatMap((k) => [k + '_diff', k + '_nor']), ...BARKS.map((k) => k + '_diff')];

let U = null; // { ground: [{d, n, mean}], bark: {pine, brown}, leaves: {...}, mats }

export const ultraReady = () => !!(U && U.done);
export const ultraData = () => U;

// au démarrage : on efface tout reste éventuel (ancien cache)
export async function purgeUltra() {
  try {
    if (!self.caches) return;
    for (const k of await caches.keys()) {
      const c = await caches.open(k);
      for (const r of await c.keys()) if (r.url.includes('/assets/ultra/')) await c.delete(r);
    }
  } catch (e) {}
}

function meanColor(bmp) {
  const c = document.createElement('canvas'); c.width = c.height = 8;
  const x = c.getContext('2d'); x.drawImage(bmp, 0, 0, 8, 8);
  const d = x.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, b = 0;
  for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
  const n = d.length / 4 * 255;
  return new THREE.Vector3(r / n, g / n, b / n);
}

// téléchargement (progression 0..1) : en mémoire seulement
export function loadUltra(renderer, onProgress) {
  if (U && U.promise) return U.promise;
  U = { done: false };
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4);
  let got = 0;
  const one = async (name) => {
    const r = await fetch(BASE + name + '.jpg', { cache: 'no-store' });
    if (!r.ok) throw new Error('ultra ' + name);
    const bmp = await createImageBitmap(await r.blob());
    got++; onProgress && onProgress(got / FILES.length);
    const t = new THREE.Texture(bmp);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.flipY = false;
    t.anisotropy = aniso;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.needsUpdate = true;
    t.userData.mean = name.endsWith('_diff') ? meanColor(bmp) : null;
    return [name, t];
  };
  U.promise = Promise.all(FILES.map(one)).then((list) => {
    const T = Object.fromEntries(list);
    U.ground = LAYERS.map((k) => ({ d: T[k + '_diff'], n: T[k + '_nor'], mean: T[k + '_diff'].userData.mean }));
    U.bark = { pine: T.pine_bark_diff, brown: T.bark_brown_02_diff };
    U.leaves = leafTextures(aniso);
    U.done = true;
    return U;
  }).catch((e) => { U = null; throw e; });
  return U.promise;
}

// libère la mémoire (retour à une autre qualité)
export function freeUltra() {
  if (!U || !U.done) return;
  for (const g of U.ground) { g.d.dispose(); g.n.dispose(); g.d.image.close?.(); g.n.image.close?.(); }
  for (const t of Object.values(U.bark)) { t.dispose(); t.image.close?.(); }
  for (const t of Object.values(U.leaves)) t.dispose();
  for (const m of Object.values(U.mats || {})) m.forEach((x) => x.dispose());
  for (const g of Object.values(U.geos || {})) g.dispose();
  U = null;
}

// ---------- feuillages : touffes dessinées (aiguilles, petites feuilles), avec transparence ----------
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function leafTextures(aniso) {
  const make = (draw, seed) => {
    const c = document.createElement('canvas'); c.width = c.height = 512;
    const x = c.getContext('2d'); draw(x, rng(seed));
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = aniso; t.flipY = false; t.generateMipmaps = true;
    return t;
  };
  const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
  // aiguilles de pin : faisceaux rayonnants
  const needles = (hue, light, len) => (x, r) => {
    x.lineCap = 'round';
    for (let k = 0; k < 26; k++) {
      const cx = 256 + (r() - 0.5) * 300, cy = 256 + (r() - 0.5) * 300;
      if (Math.hypot(cx - 256, cy - 256) > 170) continue;
      const n = 40 + r() * 30, base = r() * 6.28;
      for (let i = 0; i < n; i++) {
        const a = base + (r() - 0.5) * 3.6, l = len * (0.5 + r() * 0.6);
        x.strokeStyle = hsl(hue + (r() - 0.5) * 14, 38 + r() * 20, light + (r() - 0.5) * 16);
        x.lineWidth = 1.6 + r() * 1.4;
        x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * l * 0.5 + (r() - 0.5) * 8, cy + Math.sin(a) * l * 0.5, cx + Math.cos(a) * l, cy + Math.sin(a) * l); x.stroke();
      }
      x.fillStyle = hsl(30, 30, 25); x.beginPath(); x.arc(cx, cy, 3, 0, 6.28); x.fill();
    }
  };
  // petites feuilles (chêne vert, olivier, feuillus) : ellipses avec nervure, ombrées
  const leaves = (hue, sat, light, w, h, n, silver = 0) => (x, r) => {
    for (let i = 0; i < n; i++) {
      const a = r() * 6.28, d = Math.sqrt(r()) * 200;
      const cx = 256 + Math.cos(a) * d, cy = 256 + Math.sin(a) * d * 0.9;
      const rot = r() * 6.28, s = 0.7 + r() * 0.6;
      x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(s, s);
      const l = light + (r() - 0.5) * 18 - d / 40;
      const sv = r() < silver;
      x.fillStyle = sv ? hsl(hue - 10, sat * 0.4, l + 18) : hsl(hue + (r() - 0.5) * 16, sat + (r() - 0.5) * 12, l);
      x.beginPath(); x.ellipse(0, 0, w, h, 0, 0, 6.28); x.fill();
      x.strokeStyle = hsl(hue, sat * 0.6, l - 10, 0.6); x.lineWidth = 1;
      x.beginPath(); x.moveTo(-w, 0); x.lineTo(w, 0); x.stroke();
      x.restore();
    }
  };
  return {
    pine: make(needles(100, 30, 30), 11),
    alep: make(needles(85, 34, 36), 12),
    oak: make(leaves(95, 36, 24, 13, 8, 900), 13),
    olive: make(leaves(80, 22, 38, 17, 4.5, 1200, 0.45), 14),
    broad: make(leaves(92, 45, 30, 16, 10, 750), 15),
    cypress: make(leaves(110, 32, 20, 6, 6, 2200), 16),
  };
}

// ---------- arbres : tronc et branches (écorce), feuillage en cartes orientées ----------
// Espèces : pin parasol, pin d'Alep, pin maritime, olivier, chêne (vert ou feuillu), peuplier, cyprès.
const SPEC = {
  par: { h: 13, trunk: 0.62, lean: 0.12, crown: 'umbrella', cw: 0.62, ch: 0.24, r0: 0.28, mains: 6, leaf: 'pine', bark: 'pine', card: 1.6, cards: 260, col: [0.6, 0.72, 0.48] },
  alep: { h: 11, trunk: 0.45, lean: 0.3, crown: 'irregular', cw: 0.42, ch: 0.5, r0: 0.22, mains: 5, leaf: 'alep', bark: 'pine', card: 1.4, cards: 220, col: [0.5, 0.6, 0.36] },
  mar: { h: 20, trunk: 0.76, lean: 0.06, crown: 'irregular', cw: 0.16, ch: 0.24, r0: 0.18, mains: 5, leaf: 'pine', bark: 'pine', card: 1.5, cards: 170, col: [0.62, 0.7, 0.55] },
  shrub: { h: 1.2, trunk: 0.02, lean: 0.1, crown: 'round', cw: 0.75, ch: 0.9, r0: 0.4, mains: 3, leaf: 'oak', bark: 'brown', card: 0.55, cards: 260, col: [0.62, 0.66, 0.5] },
  olive: { h: 5.5, trunk: 0.3, lean: 0.2, crown: 'round', cw: 0.62, ch: 0.5, r0: 0.25, mains: 4, twist: 1, leaf: 'olive', bark: 'brown', card: 0.95, cards: 300, col: [0.62, 0.68, 0.55] },
  oak: { h: 8, trunk: 0.32, lean: 0.06, crown: 'round', cw: 0.5, ch: 0.6, r0: 0.3, mains: 5, leaf: 'oak', bark: 'brown', card: 1.15, cards: 380, col: [0.42, 0.5, 0.36] },
  broad: { h: 11, trunk: 0.34, lean: 0.04, crown: 'round', cw: 0.45, ch: 0.62, r0: 0.32, mains: 5, leaf: 'broad', bark: 'brown', card: 1.4, cards: 420, col: [0.55, 0.66, 0.42] },
  poplar: { h: 18, trunk: 0.14, lean: 0.02, crown: 'column', cw: 0.13, ch: 0.84, r0: 0.25, mains: 7, leaf: 'broad', bark: 'brown', card: 1.3, cards: 420, col: [0.55, 0.68, 0.42] },
  cypress: { h: 12, trunk: 0.06, lean: 0.0, crown: 'column', cw: 0.08, ch: 0.94, r0: 0.18, mains: 0, leaf: 'cypress', bark: 'brown', card: 0.95, cards: 420, col: [0.45, 0.55, 0.4] },
};

// tube conique le long d'une courbe (points), avec coordonnées d'écorce
function tube(pts, r0, r1, seg, out) {
  const n = pts.length, pos = [], uv = [], nor = [], idx = [];
  const up = new THREE.Vector3(0, 1, 0), t = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3();
  let len = 0;
  for (let i = 0; i < n; i++) {
    if (i > 0) len += pts[i].distanceTo(pts[i - 1]);
    t.copy(pts[Math.min(n - 1, i + 1)]).sub(pts[Math.max(0, i - 1)]).normalize();
    a.copy(Math.abs(t.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : up).cross(t).normalize();
    b.copy(t).cross(a).normalize();
    const r = r0 + (r1 - r0) * (i / (n - 1));
    for (let j = 0; j <= seg; j++) {
      const th = (j / seg) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
      const nx = a.x * c + b.x * s, ny = a.y * c + b.y * s, nz = a.z * c + b.z * s;
      pos.push(pts[i].x + nx * r, pts[i].y + ny * r, pts[i].z + nz * r);
      nor.push(nx, ny, nz);
      uv.push((j / seg) * Math.max(1, Math.round(r * 8)), len * 1.2);
    }
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) {
    const p = i * (seg + 1) + j, q = p + seg + 1;
    idx.push(p, q, p + 1, p + 1, q, q + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  out.push(g.toNonIndexed());
}

// courbe d'une branche : de p0 dans la direction d, légèrement courbée
function curve(p0, d, L, bend, rand, steps = 4) {
  const pts = [p0.clone()], v = d.clone().normalize(), p = p0.clone();
  for (let i = 1; i <= steps; i++) {
    v.x += (rand() - 0.5) * bend; v.z += (rand() - 0.5) * bend; v.y += (rand() - 0.5) * bend * 0.5; v.normalize();
    p.addScaledVector(v, L / steps); pts.push(p.clone());
  }
  return pts;
}

// forme du houppier : point aléatoire dans l'enveloppe (y relatif à la hauteur totale)
function crownPoint(S, rand, H) {
  const yb = S.trunk * H, ch = S.ch * H, cw = S.cw * H;
  for (let k = 0; k < 30; k++) {
    const u = rand() * 2 - 1, w = rand() * 2 - 1, v = rand();
    let ok, x = u * cw, z = w * cw, y;
    if (S.crown === 'umbrella') { y = yb + v * ch; const rr = Math.hypot(u, w); ok = rr < 1 && v < 1 - rr * rr * 0.7 && v > 0.15 + 0.4 * (1 - rr); }
    else if (S.crown === 'column') { y = yb + v * ch; const prof = Math.sin(Math.PI * Math.min(1, v * 1.08)) * (v < 0.2 ? 0.75 + v * 1.25 : 1); ok = Math.hypot(u, w) < prof; }
    else if (S.crown === 'irregular') { y = yb + v * ch; ok = Math.hypot(u, w) < 0.85 * Math.sin(Math.PI * v) + 0.15; }
    else { y = yb + v * ch; const e = (v - 0.5) * 2; ok = u * u + w * w + e * e < 1; }
    if (ok) return new THREE.Vector3(x, y, z);
  }
  return new THREE.Vector3(0, yb + ch * 0.5, 0);
}

// une carte de feuillage (quad) centrée en c, normale « bombée » (vers l'extérieur du houppier)
function card(c, size, rand, center, pos, nor, uv, col, tint, shade) {
  const ax = new THREE.Vector3(rand() - 0.5, (rand() - 0.5) * 0.6, rand() - 0.5).normalize();
  const n0 = c.clone().sub(center); n0.y *= 0.6; n0.normalize();
  const ay = new THREE.Vector3().crossVectors(n0, ax).normalize();
  if (ay.lengthSq() < 0.1) ay.set(0, 1, 0);
  const s = size * (0.7 + rand() * 0.6) * 0.5;
  const P = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
  const rot = rand() * 6.28, cr = Math.cos(rot), sr = Math.sin(rot);
  for (const [a, b] of P) {
    const x = a * cr - b * sr, y = a * sr + b * cr;
    pos.push(c.x + (ax.x * x + ay.x * y) * s, c.y + (ax.y * x + ay.y * y) * s, c.z + (ax.z * x + ay.z * y) * s);
    // normale : mélange vers l'extérieur → éclairage doux, en volume
    const nn = n0.clone().multiplyScalar(0.8).add(new THREE.Vector3(0, 0.35, 0)).normalize();
    nor.push(nn.x, nn.y, nn.z);
    uv.push(a * 0.5 + 0.5, b * 0.5 + 0.5);
    col.push(tint[0] * shade, tint[1] * shade, tint[2] * shade);
  }
}

// construit un arbre (hauteur 1, pied en 0) ; lod : 1 = proche, 0.45 = moyen
export function treeGeometry(kind, seed = 1, lod = 1) {
  const S = SPEC[kind] || SPEC.oak, rand = rng(seed * 7919 + kind.length * 131), H = 1;
  const bark = [];
  const seg = lod > 0.7 ? 7 : 5;
  // tronc : courbe penchée ; l'olivier a plusieurs troncs tordus
  const baseR = S.r0 * 0.065 * H;
  const trunks = S.twist ? 2 : 1, tops = [];
  for (let k = 0; k < trunks; k++) {
    const lean = new THREE.Vector3((rand() - 0.5) * S.lean * 2 + (trunks > 1 ? (k ? 0.25 : -0.25) : 0), 1, (rand() - 0.5) * S.lean * 2).normalize();
    const pts = curve(new THREE.Vector3(0, -0.02, 0), lean, S.trunk * H * (kind === 'cypress' ? 4 : 1.08) * (S.twist ? 1.1 : 1), S.twist ? 0.9 : 0.18, rand, 6);
    if (kind === 'cypress') { pts.length = 3; }
    tube(pts, baseR * (trunks > 1 ? 0.75 : 1), baseR * 0.55, seg, bark);
    tops.push(pts[pts.length - 1]);
  }
  const top = tops[0];
  const center = new THREE.Vector3(0, (S.trunk + S.ch * 0.5) * H, 0);
  // branches maîtresses vers l'enveloppe
  const ends = [];
  for (let m = 0; m < S.mains; m++) {
    const a = (m / S.mains) * 6.28 + rand() * 0.6;
    const tgt = crownPoint(S, rand, H); tgt.x = Math.cos(a) * Math.abs(tgt.x || S.cw * 0.6); tgt.z = Math.sin(a) * Math.abs(tgt.z || S.cw * 0.6);
    const from = (kind === 'poplar' ? new THREE.Vector3(0, (S.trunk + rand() * S.ch * 0.7) * H, 0) : tops[m % tops.length].clone());
    const d = tgt.clone().sub(from), L = d.length();
    const pts = curve(from, d, L * 0.95, 0.35, rand, 4);
    tube(pts, baseR * 0.55, baseR * 0.12, lod > 0.7 ? 5 : 4, bark);
    ends.push(...pts.slice(2));
  }
  // feuillage : cartes réparties dans l'enveloppe, plus denses vers la surface
  const pos = [], nor = [], uv = [], col = [];
  const n = Math.round(S.cards * lod);
  const tint = S.col;
  for (let i = 0; i < n; i++) {
    let c = crownPoint(S, rand, H);
    // pousse vers la surface (feuillage extérieur)
    const dir = c.clone().sub(center); const outK = 0.35 + rand() * 0.5;
    c = center.clone().add(dir.multiplyScalar(0.75 + outK * 0.4));
    if (c.y < S.trunk * H * 0.85) c.y = S.trunk * H * 0.85 + rand() * 0.05;
    const inner = Math.min(1, c.clone().sub(center).length() / (Math.max(S.cw, S.ch * 0.5) * H));
    const shade = 0.55 + 0.45 * inner + (c.y - center.y) * 0.4;
    card(c, S.card * (S.cw + S.ch) * 0.16 * (lod < 0.7 ? 1.35 : 1), rand, center, pos, nor, uv, col, tint, Math.min(1.15, shade));
    // petits rameaux vers quelques cartes (proche seulement)
    if (lod > 0.7 && ends.length && i % 9 === 0) {
      const e = ends[Math.floor(rand() * ends.length)];
      const pts = [e.clone(), c.clone().lerp(e, 0.15)];
      if (e.distanceTo(c) > 0.02) tube(pts, baseR * 0.07, baseR * 0.03, 3, bark);
    }
  }
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  lg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  lg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  lg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  // écorce : couleur neutre (le tronc garde la teinte de sa texture)
  const bg = mergeGeometries(bark);
  const bc = new Float32Array(bg.attributes.position.count * 3).fill(1);
  bg.setAttribute('color', new THREE.BufferAttribute(bc, 3));
  const g = mergeGeometries([bg, lg], true); // groupe 0 : écorce, groupe 1 : feuillage
  g.computeBoundingBox();
  // hauteur exactement 1
  const h = g.boundingBox.max.y;
  g.scale(1 / h, 1 / h, 1 / h);
  g.computeBoundingSphere();
  g.userData = { kind, leaf: S.leaf, bark: S.bark };
  return g;
}

// matériaux partagés (écorce + feuillage) d'une espèce
export function treeMaterials(kind) {
  if (!U || !U.done) return null;
  const S = SPEC[kind] || SPEC.oak;
  U.mats ||= {};
  const key = S.leaf + '/' + S.bark;
  if (!U.mats[key]) {
    const barkM = new THREE.MeshLambertMaterial({ map: U.bark[S.bark], vertexColors: true, color: S.bark === 'pine' ? '#c8a68a' : '#b3a89a' });
    const leafM = new THREE.MeshLambertMaterial({ map: U.leaves[S.leaf], vertexColors: true, alphaTest: 0.42, side: THREE.DoubleSide });
    U.mats[key] = [barkM, leafM];
  }
  return U.mats[key];
}

// géométries mises en cache (quelques variantes par espèce)
export function treeGeo(kind, variant = 0, lod = 1) {
  if (!U) return null;
  U.geos ||= {};
  const k = kind + ':' + variant + ':' + lod;
  return (U.geos[k] ||= treeGeometry(kind, variant + 1, lod));
}

// un arbre isolé : maillage de hauteur h (mètres de la scène)
export function ultraTree(kind, h, seed = 0) {
  const mats = treeMaterials(kind);
  if (!mats) return null;
  const m = new THREE.Mesh(treeGeo(kind, seed % 3, 1), mats);
  m.scale.setScalar(h);
  m.castShadow = true; m.receiveShadow = true;
  m.userData.ultra = true;
  return m;
}

// sol : code GLSL ajouté au shader du terrain
export const ULTRA_GLSL = `
uniform float ultraOn;
uniform sampler2D uG0d; uniform sampler2D uG0n; uniform sampler2D uG1d; uniform sampler2D uG1n;
uniform sampler2D uG2d; uniform sampler2D uG2n; uniform sampler2D uG3d; uniform sampler2D uG3n;
uniform vec3 uM0; uniform vec3 uM1; uniform vec3 uM2; uniform vec3 uM3;
vec3 uSamp(sampler2D t, vec2 a, vec2 b, float far) { return mix(texture2D(t, a).rgb, texture2D(t, b).rgb, 0.3 + 0.5 * far); }
`;
export const ULTRA_COLOR = `
  vec2 ultraNrm = vec2(0.0);
  if (ultraOn > 0.5) {
    vec3 base = diffuseColor.rgb;
    float dist = length(vCshW - cameraPosition);
    float fade = 1.0 - smoothstep(90.0, 520.0, dist);
    if (fade > 0.01) {
      float mx = max(base.r, max(base.g, base.b)), mn = min(base.r, min(base.g, base.b));
      float sat = (mx - mn) / max(mx, 1e-3), lum = dot(base, vec3(0.333));
      float w0 = clamp((base.g - max(base.r, base.b)) * 9.0 + 0.25, 0.0, 1.0);
      float w2 = clamp((base.r - base.b) * 3.2 - 0.25 + (lum - 0.45) * 2.5, 0.0, 1.0) * (1.0 - w0);
      float w3 = clamp(1.0 - sat * 4.5, 0.0, 1.0) * (1.0 - w0) * (1.0 - w2);
      float w1 = max(0.0, 1.0 - w0 - w2 - w3);
      float far = smoothstep(15.0, 120.0, dist);
      vec2 p = vCshW.xz;
      vec2 a = p / 2.6, b = mat2(0.8, -0.6, 0.6, 0.8) * p / 13.0 + 0.37;
      vec3 det = vec3(0.0); vec2 nn = vec2(0.0);
      if (w0 > 0.01) { det += w0 * uSamp(uG0d, a, b, far) / max(uM0, vec3(0.05)); nn += w0 * (texture2D(uG0n, a).xy * 2.0 - 1.0); }
      if (w1 > 0.01) { det += w1 * uSamp(uG1d, a, b, far) / max(uM1, vec3(0.05)); nn += w1 * (texture2D(uG1n, a).xy * 2.0 - 1.0); }
      if (w2 > 0.01) { det += w2 * uSamp(uG2d, a, b, far) / max(uM2, vec3(0.05)); nn += w2 * (texture2D(uG2n, a).xy * 2.0 - 1.0); }
      if (w3 > 0.01) { det += w3 * uSamp(uG3d, a, b, far) / max(uM3, vec3(0.05)); nn += w3 * (texture2D(uG3n, a).xy * 2.0 - 1.0); }
      // garde la teinte du décor, ajoute le détail photographique (contraste un peu adouci au loin)
      det = mix(vec3(1.0), det, 0.95 - 0.35 * far);
      diffuseColor.rgb = mix(base, clamp(base * det, 0.0, 1.5), fade);
      ultraNrm = nn * fade * (1.0 - far * 0.8);
    }
  }
`;
export const ULTRA_NORMAL = `
  if (ultraOn > 0.5 && dot(ultraNrm, ultraNrm) > 1e-5) {
    vec3 pw = vec3(ultraNrm.x, 0.0, -ultraNrm.y) * 0.9;
    normal = normalize(normal + (viewMatrix * vec4(pw, 0.0)).xyz);
  }
`;
