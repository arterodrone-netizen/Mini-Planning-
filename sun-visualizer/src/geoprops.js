// Décors des environnements « en vrais mètres » : forêts instanciées (des milliers d'arbres pour
// le prix de quelques objets), rochers, constructions, et effets propres à chaque lieu
// (rouleaux de l'océan, brume des vallées, banquise). La densité suit la qualité du rendu.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GEO, fbm, plgCoast } from './geoenv.js';
import { noise2, smooth } from './envs.js';

const D2R = Math.PI / 180;
function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------- géométries (hauteur 1, posées en y = 0), couleurs par sommet ----------
const paint = (g, c, jit = 0, rand) => {
  g = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  const col = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i += 3) {
    const v = jit && rand ? 1 + (rand() - 0.5) * jit : 1;
    for (let j = 0; j < 3 && i + j < n; j++) a.set([col.r * v, col.g * v, col.b * v], (i + j) * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
};
const T = (g, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
  return g.applyMatrix4(m);
};
function shapes(hi) {
  const det = hi ? 1 : 0, seg = hi ? 9 : 6, rand = rng(99);
  // les feuillages restent sobres (ils sont des milliers) ; la qualité Haute ajoute surtout de la densité
  const ico = () => new THREE.IcosahedronGeometry(1, 0);
  const cyl = (a, b) => new THREE.CylinderGeometry(a, b, 1, seg, 1).translate(0, 0.5, 0);
  const cone = () => new THREE.ConeGeometry(1, 1, seg + 1, 1).translate(0, 0.5, 0);
  const G = {};
  // sapin / épicéa : étages de cônes
  G.fir = (dark = '#1f3a26', tr = '#4a3626') => {
    const p = [paint(T(cyl(0.035, 0.05), 0, 0, 0, 1, 0.3, 1), tr)];
    const tiers = hi ? 5 : 4;
    for (let i = 0; i < tiers; i++) {
      const t = i / (tiers - 1), r = 0.24 * (1 - t * 0.72), h = 0.36 - t * 0.08;
      p.push(paint(T(cone(), 0, 0.13 + t * 0.62, 0, r, h, r, 0, rand() * 3, 0), dark, 0.18, rand));
    }
    return mergeGeometries(p);
  };
  // pin maritime des Landes : long fût roux, couronne en parasol irrégulière
  G.pineMar = () => {
    const p = [paint(T(cyl(0.012, 0.022), 0, 0, 0, 1, 0.78, 1, 0, 0, 0.03), '#6e4a33')];
    for (let k = 0; k < 5; k++) {
      const a = k * 1.3 + rand(), d = 0.05 + rand() * 0.07;
      p.push(paint(T(ico(), Math.cos(a) * d, 0.8 + rand() * 0.09, Math.sin(a) * d, 0.1 + rand() * 0.05, 0.05 + rand() * 0.02, 0.09 + rand() * 0.05, 0, rand() * 6, 0), '#34502c', 0.25, rand));
    }
    return mergeGeometries(p);
  };
  // feuillu (forêt tropicale, chênes) : plusieurs boules
  G.broad = (cols = ['#2f6a29', '#3a7a2e', '#25592a'], tr = '#5d4632', lumps = 5) => {
    const p = [paint(T(cyl(0.03, 0.05), 0, 0, 0, 1, 0.55, 1), tr)];
    for (let k = 0; k < lumps; k++) {
      const a = rand() * 6.28, d = rand() * 0.17;
      const w = 0.16 + rand() * 0.1;
      p.push(paint(T(ico(), Math.cos(a) * d, 0.62 + rand() * 0.22, Math.sin(a) * d, w, w * 0.8, w), cols[k % cols.length], 0.22, rand));
    }
    return mergeGeometries(p);
  };
  // acacia de la savane : tronc fourchu, couronne plate et large
  G.acacia = () => {
    const tr = '#5e4630', p = [paint(T(cyl(0.02, 0.035), 0, 0, 0, 1, 0.55, 1), tr)];
    for (const s of [-1, 1]) p.push(paint(T(cyl(0.012, 0.02), 0, 0.5, 0, 1, 0.35, 1, 0, 0, s * 0.55), tr));
    for (let k = 0; k < 4; k++) {
      const a = k * 1.6 + rand(), d = 0.12 + rand() * 0.12;
      p.push(paint(T(ico(), Math.cos(a) * d, 0.86 + rand() * 0.06, Math.sin(a) * d, 0.32 + rand() * 0.1, 0.06, 0.28 + rand() * 0.1), ['#5f6b2e', '#6e7434', '#55622a'][k % 3], 0.2, rand));
    }
    return mergeGeometries(p);
  };
  G.baobab = () => mergeGeometries([
    paint(T(cyl(0.14, 0.2), 0, 0, 0, 1, 0.7, 1), '#8d7a68'),
    ...[0, 1, 2, 3, 4].map((k) => paint(T(cyl(0.015, 0.04), 0, 0.66, 0, 1, 0.3, 1, Math.sin(k * 1.3) * 0.7, 0, Math.cos(k * 1.3) * 0.7), '#8d7a68')),
    ...[0, 1, 2].map((k) => paint(T(ico(), Math.cos(k * 2.1) * 0.15, 0.95, Math.sin(k * 2.1) * 0.15, 0.14, 0.07, 0.14), '#5d6a30', 0.2, rand)),
  ]);
  // palmier : stipe courbe, palmes retombantes
  G.palm = () => {
    const p = [];
    let x = 0, y = 0;
    for (let i = 0; i < 6; i++) { p.push(paint(T(cyl(0.022, 0.028), x, y, 0, 1, 0.15, 1, 0, 0, -0.08 * i), '#7a6247')); x += 0.012 * i; y += 0.145; }
    const fr = new THREE.ConeGeometry(0.06, 0.42, 4).rotateX(Math.PI / 2).translate(0, 0, 0.21).scale(1, 0.25, 1);
    for (let i = 0; i < 9; i++) p.push(paint(T(fr.clone(), x, y, 0, 1, 1, 1, 0.45 + rand() * 0.3, (i / 9) * 6.28, 0), ['#3f7d2a', '#4d8c2f', '#35702a'][i % 3], 0.15, rand));
    return mergeGeometries(p.map((g) => (g.index ? g.toNonIndexed() : g)));
  };
  G.fern = () => {
    const p = [paint(T(cyl(0.03, 0.04), 0, 0, 0, 1, 0.75, 1), '#5a4632')];
    const fr = new THREE.ConeGeometry(0.07, 0.5, 4).rotateX(Math.PI / 2).translate(0, 0, 0.25).scale(1, 0.2, 1);
    for (let i = 0; i < 10; i++) p.push(paint(T(fr.clone(), 0, 0.75, 0, 1, 1, 1, 0.15 + rand() * 0.25, (i / 10) * 6.28, 0), '#4a8a32', 0.2, rand));
    return mergeGeometries(p);
  };
  G.banana = () => {
    const p = [paint(T(cyl(0.05, 0.07), 0, 0, 0, 1, 0.45, 1), '#6f8a3a')];
    const lf = new THREE.ConeGeometry(0.16, 0.7, 4).rotateX(Math.PI / 2).translate(0, 0, 0.35).scale(1, 0.12, 1);
    for (let i = 0; i < 7; i++) p.push(paint(T(lf.clone(), 0, 0.45 + rand() * 0.1, 0, 1, 1, 1, -0.2 + rand() * 0.5, (i / 7) * 6.28, 0), '#5aa03a', 0.2, rand));
    return mergeGeometries(p);
  };
  // bouleau : tronc blanc, petites touffes vert clair
  G.birch = () => {
    const p = [paint(T(cyl(0.016, 0.024), 0, 0, 0, 1, 0.75, 1), '#e8e4da')];
    for (let k = 0; k < 6; k++) { const a = rand() * 6.28, d = 0.04 + rand() * 0.08; p.push(paint(T(ico(), Math.cos(a) * d, 0.5 + rand() * 0.42, Math.sin(a) * d, 0.09, 0.12, 0.09), ['#6f9a3e', '#7fa848', '#5f8a36'][k % 3], 0.2, rand)); }
    return mergeGeometries(p);
  };
  // touffe d'herbes (oyats, herbes de savane) : lames fines
  G.tuft = (cols) => {
    const p = [];
    const blade = new THREE.ConeGeometry(0.035, 1, 3).translate(0, 0.5, 0);
    for (let i = 0; i < (hi ? 11 : 7); i++) p.push(paint(T(blade.clone(), (rand() - 0.5) * 0.25, 0, (rand() - 0.5) * 0.25, 1, 0.6 + rand() * 0.4, 1, (rand() - 0.5) * 0.7, 0, (rand() - 0.5) * 0.7), cols[i % cols.length], 0.15, rand));
    return mergeGeometries(p);
  };
  G.shrub = (cols) => mergeGeometries([0, 1, 2].map((k) => paint(T(ico(), (rand() - 0.5) * 0.5, 0.3 + rand() * 0.2, (rand() - 0.5) * 0.5, 0.4, 0.32, 0.4), cols[k % cols.length], 0.2, rand)));
  G.rock = (c) => paint(T(new THREE.DodecahedronGeometry(1, hi ? 1 : 0), 0, 0.3, 0, 0.55, 0.6, 0.47), c, 0.12, rand);
  G.mound = () => paint(T(cone(), 0, 0, 0, 0.35, 1, 0.35), '#a06b48', 0.1, rand);
  return G;
}

// version simplifiée pour les lointains : une seule forme (cône ou boule) de la couleur moyenne
const LOW = new WeakMap();
function lowOf(geo) {
  if (LOW.has(geo)) return LOW.get(geo);
  const pos = geo.attributes.position, col = geo.attributes.color, n = pos.count;
  if (n / 3 <= 24) { LOW.set(geo, geo); return geo; }
  geo.computeBoundingBox();
  const bb = geo.boundingBox, w = Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z), h = bb.max.y;
  // couleur moyenne du feuillage (les sommets hauts), le tronc compte peu
  let r = 0, g = 0, b = 0, m = 0;
  for (let i = 0; i < n; i++) { const y = pos.getY(i); if (y < h * 0.35) continue; r += col.getX(i); g += col.getY(i); b += col.getZ(i); m++; }
  m = Math.max(1, m);
  const tall = h > 1.6 * w;
  let low = tall ? new THREE.ConeGeometry(0.5, 1, 7, 1).translate(0, 0.5, 0) : new THREE.IcosahedronGeometry(0.5, 0).translate(0, 0.5, 0);
  const y0 = tall ? 0.12 * h : 0.5 * h;
  low.scale(w * 0.9, h - y0, w * 0.9); low.translate(0, y0, 0);
  low = low.index ? low.toNonIndexed() : low;
  for (const k of Object.keys(low.attributes)) if (k !== 'position' && k !== 'normal') low.deleteAttribute(k);
  const a = new Float32Array(low.attributes.position.count * 3);
  for (let i = 0; i < a.length; i += 3) { a[i] = r / m; a[i + 1] = g / m; a[i + 2] = b / m; }
  low.setAttribute('color', new THREE.BufferAttribute(a, 3));
  low.computeVertexNormals();
  LOW.set(geo, low);
  return low;
}

// ---------- outil commun ----------
export function buildGeoProps(S, b) {
  const shape = S.shape, G = GEO[shape];
  const out = [], qd = S.qd, hi = S.Q === 'high', eco = S.Q === 'eco';
  const SH = S._geoShapes?.[hi ? 1 : 0] || ((S._geoShapes ||= [])[hi ? 1 : 0] = shapes(hi));
  const rand = rng(1234 + b.charCodeAt(0) * 7);
  const toScene = (xr, yr) => { const D = Math.hypot(xr, yr), s = G.scene(D), k = D > 1e-6 ? D / s : G.K; return [xr / k, -yr / k, k]; };
  const Lm = (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
  const wrap = (obj, domeK = 1) => { obj.userData = { ...(obj.userData || {}), base: 1, domeK }; out.push(obj); return obj; };
  // place un objet (taille en mètres) à des coordonnées réelles
  const putReal = (obj, xr, yr, ry = 0, sink = 0.05) => {
    const [x, z, k] = toScene(xr, yr);
    obj.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    const g = new THREE.Group(); g.add(obj);
    g.position.set(x, S.heightAt(x, z) - sink / k, z); g.rotation.y = ry; g.scale.setScalar(1 / k);
    wrap(g, 1); g.userData.base = 1 / k;
    return g;
  };
  // une forêt (ou un champ de touffes) : jusqu'à n objets, tirés au hasard dans [sMin, sMax] (scène)
  const forest = (geo, n, o) => {
    n = Math.max(0, Math.round(n * qd));
    if (!n) return;
    const near = [], far = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), vp = new THREE.Vector3(), vs = new THREE.Vector3();
    const tries = n * (o.tries || 10);
    for (let t = 0; t < tries && near.length + far.length < n; t++) {
      const s = o.sMin + (o.sMax - o.sMin) * Math.pow(rand(), o.pow || 1), az = (o.az0 ?? 0) + rand() * (o.azR ?? 360);
      const x = Math.sin(az * D2R) * s, z = -Math.cos(az * D2R) * s;
      const D = G.dist(s), k = D / s, xr = x * k, yr = -z * k;
      const r = G.real(xr, yr);
      if (!o.ok(xr, yr, r, D)) continue;
      const hm = o.size(rand);
      // la vue reste dégagée : près de l'observateur, rien ne monte au-dessus de quelques degrés
      if (o.clear != null && (r.h + hm - G.H) / D > Math.tan(o.clear * D2R)) continue;
      const sc = hm / k, w = sc * (o.w || 0.5) * (0.8 + rand() * 0.4);
      vp.set(x, S.heightAt(x, z) - 0.04 * sc, z);
      m4.compose(vp, q.setFromEuler(e.set((rand() - 0.5) * (o.tilt ?? 0.08), rand() * 6.28, (rand() - 0.5) * (o.tilt ?? 0.08))), vs.set(w, sc, w));
      (s < (o.shadowS ?? 70) ? near : far).push(m4.clone());
    }
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: !hi });
    const c = new THREE.Color();
    // au-delà d'une certaine distance, une forme simplifiée suffit (elle ne fait que quelques pixels)
    const lodS = o.lodS ?? (hi ? 110 : eco ? 40 : 80);
    const mid = far.filter((m) => Math.hypot(m.elements[12], m.elements[14]) < lodS), farL = far.filter((m) => Math.hypot(m.elements[12], m.elements[14]) >= lodS);
    for (const [list, sh, g0] of [[near, true, geo], [mid, false, geo], [farL, false, lowOf(geo)]]) {
      if (!list.length) continue;
      const im = new THREE.InstancedMesh(g0, mat, list.length);
      list.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, c.setRGB(1, 1, 1).multiplyScalar(0.82 + rand() * 0.3)); });
      im.castShadow = sh; im.receiveShadow = true;
      const g = new THREE.Group(); g.add(im); wrap(g, 1);
    }
  };
  const merged = (parts, mat, shadow = true) => { const m = new THREE.Mesh(mergeGeometries(parts), mat); m.castShadow = shadow; m.receiveShadow = true; const g = new THREE.Group(); g.add(m); return wrap(g, 1); };
  const box = new THREE.BoxGeometry(1, 1, 1);
  const slope = (xr, yr, e = 4) => Math.hypot(G.real(xr + e, yr).h - G.real(xr - e, yr).h, G.real(xr, yr + e).h - G.real(xr, yr - e).h) / (2 * e);
  const ctx = { S, G, out, rand, toScene, putReal, forest, merged, Lm, wrap, SH, box, hi, eco, qd, slope };
  ({ ALP: alps, PLG: beach, D: desert, S: savanna, T: tropic, B: boreal, N: tundra, P: polar })[b]?.(ctx);
  return out;
}

// ---------- Alpes ----------
function alps({ S, G, forest, putReal, merged, Lm, SH, box, rand, slope }) {
  const fir = SH.fir('#1e3824'), fir2 = SH.fir('#27412a'), larch = SH.fir('#5d6e34', '#5a4432');
  const inForest = (xr, yr, r, D) => r.h > 1000 && r.h < 1950 + 120 * (noise2(xr / 400, yr / 400) - 0.5) && fbm(xr / 700, yr / 700, 3) > 0.4 && slope(xr, yr, Math.max(12, D * 0.005)) < 1.05;
  forest(fir, 3200, { sMin: 30, sMax: 520, pow: 1.4, ok: inForest, size: (r) => 18 + r() * 16, w: 0.42, shadowS: 0 });
  forest(fir2, 1800, { sMin: 30, sMax: 520, pow: 1.4, ok: inForest, size: (r) => 14 + r() * 14, w: 0.45, shadowS: 0 });
  forest(larch, 700, { sMin: 30, sMax: 400, pow: 1.3, ok: (x, y, r, D) => r.h > 1700 && r.h < 2150 && slope(x, y, 12) < 0.9 && fbm(x / 500, y / 500, 2) > 0.45, size: (r) => 14 + r() * 10, w: 0.45, shadowS: 0 });
  // rochers du sommet
  const rk = [SH.rock('#77726c'), SH.rock('#8b857d'), SH.rock('#68645f')];
  forest(rk[0], 60, { sMin: 1.6, sMax: 6, ok: () => true, size: (r) => 0.6 + r() * 2, w: 1.6, tilt: 0.6, shadowS: 99, clear: 1.5 });
  forest(rk[1], 40, { sMin: 1.2, sMax: 8, ok: () => true, size: (r) => 0.4 + r() * 1.5, w: 1.6, tilt: 0.6, shadowS: 99, clear: 1.5 });
  // croix et cairn au sommet
  const cross = new THREE.Group(), wood = Lm('#5b4230');
  const post = new THREE.Mesh(box, wood); post.scale.set(0.18, 4, 0.18); post.position.y = 2; cross.add(post);
  const bar = new THREE.Mesh(box, wood); bar.scale.set(1.8, 0.17, 0.17); bar.position.y = 3.1; cross.add(bar);
  putReal(cross, -18, 22, 0.6, 0.2);
  const cairn = new THREE.Group();
  [[1.4, 0.5], [1.1, 1.1], [0.8, 1.6], [0.5, 2]].forEach(([w, y]) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(w / 2, 0), Lm('#7a756e')); m.position.y = y; m.rotation.y = y; cairn.add(m); });
  putReal(cairn, 26, -8, 0, 0.3);
  // chalets dans les alpages
  const ch = [], roof = [];
  for (let t = 0, n = 0; t < 600 && n < Math.round(28 * S.qd); t++) {
    const D = 1200 + rand() * 9000, a = rand() * 6.28, xr = Math.sin(a) * D, yr = Math.cos(a) * D, r = G.real(xr, yr);
    if (r.h < 1150 || r.h > 2050 || slope(xr, yr, 15) > 0.45) continue;
    const s = G.scene(D), k = D / s, x = xr / k, z = -yr / k, y = S.heightAt(x, z);
    const ry = rand() * 3;
    ch.push(T(box.clone().toNonIndexed(), x, y + 3 / k, z, 12 / k, 6 / k, 9 / k, 0, ry, 0));
    roof.push(T(new THREE.ConeGeometry(0.75, 1, 4, 1).rotateY(Math.PI / 4).translate(0, 0.5, 0).toNonIndexed(), x, y + 6 / k, z, 15 / k, 4 / k, 12 / k, 0, ry, 0));
    n++;
  }
  if (ch.length) { merged(ch, Lm('#8a6a4c'), false); merged(roof, Lm('#5d5550'), false); }
}

// ---------- Plage landaise ----------
function beach({ S, G, forest, putReal, merged, Lm, SH, box, rand, toScene }) {
  const dOf = (x, y) => x - plgCoast(y);
  // la pinède
  forest(SH.pineMar(), 2600, { sMin: 70, sMax: 640, pow: 1.5, ok: (x, y, r) => r.d > 112 + 10 * noise2(y / 60, 1) && r.d < 900, size: (r) => 16 + r() * 9, w: 0.9, shadowS: 0 });
  // les oyats sur la dune
  forest(SH.tuft(['#b7b27a', '#a7a56a', '#c9c08a']), 3200, { sMin: 2.5, sMax: 160, pow: 1.6, ok: (x, y, r) => r.d > 56 && r.d < 150 && fbm(x / 14, y / 14, 3) > 0.42, size: (r) => 0.6 + r() * 0.5, w: 1.4, tilt: 0.25, shadowS: 30 });
  forest(SH.shrub(['#5d6a35', '#6b6a40', '#56602f']), 500, { sMin: 30, sMax: 180, ok: (x, y, r) => r.d > 100 && r.d < 160, size: (r) => 0.8 + r() * 1.2, w: 2.2, shadowS: 0 });
  // les ganivelles, deux rangées au pied de la dune
  const slats = [];
  const step = S.Q === 'high' ? 0.28 : 0.4;
  for (const off of [55, 61]) for (let y = -230; y <= 230; y += step) {
    if (Math.abs(y - 14) < 2.4) continue; // le passage
    const xr = plgCoast(y) + off + 0.6 * Math.sin(y / 23), [x, z] = toScene(xr, y), h = S.heightAt(x, z);
    slats.push(T(box.clone().toNonIndexed(), x, h + 0.45, z, 0.08, 1.05 + (rand() - 0.5) * 0.2, 0.03, (rand() - 0.5) * 0.1, 0, (rand() - 0.5) * 0.12));
  }
  merged(slats, Lm('#9c8463'));
  // le caillebotis qui descend vers la plage
  const planks = [];
  for (let xr = plgCoast(14) + 30; xr < -2; xr += 0.6) {
    const [x, z] = toScene(xr, 14), h = S.heightAt(x, z);
    planks.push(T(box.clone().toNonIndexed(), x, h + 0.05, z, 0.45, 0.06, 1.6));
  }
  merged(planks, Lm('#a08766'));
  // le poste de secours sur pilotis, ses drapeaux
  const post = new THREE.Group(), wood = Lm('#c9b89a');
  for (const [px, pz] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]]) { const p = new THREE.Mesh(box, Lm('#8a7a62')); p.scale.set(0.2, 3, 0.2); p.position.set(px, 1.5, pz); post.add(p); }
  const cab = new THREE.Mesh(box, wood); cab.scale.set(3.2, 2.4, 3.2); cab.position.y = 4.2; post.add(cab);
  const rf = new THREE.Mesh(box, Lm('#3f6fa0')); rf.scale.set(3.6, 0.25, 3.6); rf.position.y = 5.5; post.add(rf);
  const mast = new THREE.Mesh(box, Lm('#e8e8e8')); mast.scale.set(0.08, 4.5, 0.08); mast.position.set(2.2, 4.6, 0); post.add(mast);
  const flag = new THREE.Mesh(box, Lm('#3aa651')); flag.scale.set(0.03, 0.7, 1.1); flag.position.set(2.2, 6.4, 0.55); post.add(flag);
  const win = new THREE.Mesh(box, Lm('#30404f')); win.scale.set(0.05, 0.8, 2.4); win.position.set(-1.62, 4.4, 0); post.add(win);
  putReal(post, plgCoast(-40) + 34, -40, 0, 0.3);
  // parasols et serviettes
  for (const [yy, dd, c] of [[-8, 22, '#d2453c'], [6, 26, '#2f7fb0'], [30, 20, '#e2a72e'], [-70, 24, '#3a9a5a']]) {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(box, Lm('#ddd8cc')); pole.scale.set(0.05, 2.2, 0.05); pole.position.y = 1.1; g.add(pole);
    const can = new THREE.Mesh(new THREE.ConeGeometry(1.3, 0.45, 12, 1, true), new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide, flatShading: true })); can.position.y = 2.25; g.add(can);
    const tw = new THREE.Mesh(box, Lm(['#f0e6d0', '#2f8fb0', '#e05a7a'][Math.floor(rand() * 3)])); tw.scale.set(0.9, 0.03, 1.8); tw.position.set(1.3, 0.02, 0.4); tw.rotation.y = 0.3; g.add(tw);
    putReal(g, plgCoast(yy) + dd, yy, rand() * 3, 0.25);
  }
  // les blockhaus basculés au bord de l'eau
  for (const [yy, dd, ry, tilt] of [[70, 6, 0.3, 0.25], [92, 2, 1.2, -0.35], [130, 9, 0.7, 0.15]]) {
    const g = new THREE.Group();
    const m = new THREE.Mesh(box, Lm('#8f8a80')); m.scale.set(7, 3.2, 6); m.position.y = 1.2; m.rotation.set(tilt, 0, tilt * 0.6); g.add(m);
    const hole = new THREE.Mesh(box, Lm('#3e3b37')); hole.scale.set(2.2, 0.8, 0.1); hole.position.set(0, 1.8, 3.02); hole.rotation.copy(m.rotation); g.add(hole);
    putReal(g, plgCoast(yy) + dd, yy, ry, 0.8);
  }
  // les rouleaux de l'Atlantique : écume animée (lignes de vagues, jet de rive)
  S._buildSurf(G);
}

// ---------- Désert ----------
function desert({ forest, SH }) {
  forest(SH.shrub(['#8a7d52', '#7c7a4a', '#9a8a5a']), 140, { sMin: 8, sMax: 220, ok: (x, y, r) => r.h < 20 || r.reg > 0.3, size: (r) => 0.6 + r() * 1, w: 2, shadowS: 60 });
  forest(SH.rock('#8d6142'), 90, { sMin: 30, sMax: 400, ok: (x, y, r) => r.reg > 0.4 || r.mesa > 0.05, size: (r) => 1 + r() * 4, w: 1.8, tilt: 0.6, shadowS: 70 });
  forest(SH.acacia(), 14, { sMin: 40, sMax: 260, ok: (x, y, r) => r.h < 12, size: (r) => 3 + r() * 2, w: 1.3, shadowS: 80 });
}

// ---------- Savane ----------
function savanna({ forest, SH, putReal, Lm, rand }) {
  const clump = (x, y) => fbm(x / 350 + 4, y / 350, 3);
  forest(SH.acacia(), 900, { sMin: 18, sMax: 900, pow: 1.4, ok: (x, y, r) => r.vol < 30 && clump(x, y) > 0.45 + 0.08 * rand(), size: (r) => 5 + r() * 5, w: 1.25, shadowS: 90, clear: 6 });
  forest(SH.baobab(), 40, { sMin: 50, sMax: 600, ok: (x, y, r) => r.vol < 30, size: (r) => 12 + r() * 6, w: 0.9, shadowS: 90 });
  forest(SH.tuft(['#c9ad62', '#b89a52', '#d6bd74']), 4500, { sMin: 5, clear: 10, sMax: 140, pow: 1.5, ok: () => true, size: (r) => 0.7 + r() * 0.7, w: 1.2, tilt: 0.3, shadowS: 25 });
  forest(SH.mound(), 30, { sMin: 15, sMax: 220, ok: () => true, size: (r) => 1.5 + r() * 2.5, w: 1, tilt: 0.1, shadowS: 90 });
  forest(SH.shrub(['#6e7434', '#7d7a40', '#5f6a2e']), 260, { sMin: 10, clear: 8, sMax: 300, ok: () => true, size: (r) => 1 + r() * 1.5, w: 2, shadowS: 50 });
  // les boules de granite du kopje
  const gr = SH.rock('#9a9086');
  forest(gr, 26, { sMin: 7, sMax: 30, ok: () => true, size: (r) => 1 + r() * 2.2, w: 1.5, tilt: 0.5, shadowS: 99, clear: 4 });
  forest(SH.rock('#8a8076'), 160, { sMin: 30, sMax: 700, ok: (x, y, r) => r.kop > 0.3, size: (r) => 3 + r() * 6, w: 1.5, tilt: 0.5, shadowS: 0 });
}

// ---------- Tropical ----------
function tropic({ S, G, forest, SH }) {
  const canopy = (x, y, r) => !r.river && Math.hypot(x, y) > 45;
  forest(SH.broad(['#2c6a28', '#3a7a2e', '#25592a', '#4d8b33'], '#6b5236', 6), 2600, { sMin: 25, sMax: 160, pow: 1.2, ok: canopy, size: (r) => 18 + r() * 16, w: 1.2, shadowS: 70, clear: -1.5, tries: 20 });
  forest(SH.palm(), 260, { sMin: 12, sMax: 140, ok: canopy, size: (r) => 12 + r() * 8, w: 1, shadowS: 70, clear: -1 });
  forest(SH.fern(), 220, { sMin: 14, sMax: 70, ok: (x, y) => Math.hypot(x, y) > 30, size: (r) => 3 + r() * 3, w: 1.1, shadowS: 70, clear: 8 });
  forest(SH.banana(), 120, { sMin: 12, sMax: 50, ok: (x, y) => Math.hypot(x, y) > 22, size: (r) => 2.5 + r() * 2, w: 1.2, shadowS: 70, clear: 8 });
  forest(SH.shrub(['#3f7a2e', '#4d8a34', '#2f6a28']), 400, { sMin: 6, sMax: 60, ok: (x, y) => Math.hypot(x, y) > 14, size: (r) => 1 + r() * 1.5, w: 2, shadowS: 60 });
  S._buildMist(G, 92);
}

// ---------- Forêt du Nord ----------
function boreal({ S, G, forest, SH, putReal, Lm, box, rand }) {
  const land = (x, y, r) => r.h > 1.2 && Math.hypot(x, y) > 40;
  forest(SH.fir('#2a4a30', '#4a3626'), 3600, { sMin: 25, sMax: 240, pow: 1.3, ok: land, size: (r) => 14 + r() * 12, w: 0.36, shadowS: 70, clear: 3.5, tries: 20 });
  forest(SH.birch(), 900, { sMin: 25, sMax: 180, pow: 1.2, ok: (x, y, r) => land(x, y, r) && fbm(x / 120, y / 120, 3) > 0.5, size: (r) => 10 + r() * 8, w: 0.6, shadowS: 70, clear: 4 });
  forest(SH.shrub(['#4f6236', '#5d6b3c', '#43562f']), 300, { sMin: 5, sMax: 60, ok: (x, y, r) => r.h > 1, size: (r) => 0.6 + r() * 1, w: 2, shadowS: 60 });
  forest(SH.rock('#8b827b'), 70, { sMin: 5, sMax: 45, ok: (x, y, r) => r.h > 0.5, size: (r) => 0.6 + r() * 2.2, w: 1.6, tilt: 0.5, shadowS: 99, clear: 1 });
  // la cabane rouge et son ponton, sur la rive du lac
  let shore = null;
  for (let d = 30; d < 400 && !shore; d += 3) { const a = 200 * D2R, xr = Math.sin(a) * d, yr = Math.cos(a) * d; if (G.real(xr, yr).h < 0.6) shore = [Math.sin(a) * (d - 9), Math.cos(a) * (d - 9), Math.sin(a), Math.cos(a)]; }
  if (shore) {
    const [xr, yr, ux, uy] = shore;
    const cab = new THREE.Group();
    const w = new THREE.Mesh(box, Lm('#8e2a22')); w.scale.set(6, 3, 4.5); w.position.y = 1.5; cab.add(w);
    const roofG = new THREE.ConeGeometry(0.75, 1, 4, 1).rotateY(Math.PI / 4).translate(0, 0.5, 0);
    const rf = new THREE.Mesh(roofG, Lm('#3b3b3d')); rf.scale.set(8.6, 2.2, 6.4); rf.position.y = 3; cab.add(rf);
    for (const [x, z] of [[-1.6, 2.27], [1.6, 2.27]]) { const f = new THREE.Mesh(box, Lm('#f2efe6')); f.scale.set(1.1, 1.1, 0.08); f.position.set(x, 1.7, z); cab.add(f); }
    putReal(cab, xr - uy * 14, yr + ux * 14, Math.atan2(ux, uy), 0.3);
    const jetty = new THREE.Group();
    for (let i = 0; i < 12; i++) { const p = new THREE.Mesh(box, Lm('#7a6248')); p.scale.set(1.6, 0.12, 0.9); p.position.set(0, 0.5, -i * 0.95); jetty.add(p); }
    putReal(jetty, xr + ux * 6, yr + uy * 6, Math.atan2(-ux, -uy) + Math.PI, -0.3);
  }
}

// ---------- Toundra ----------
function tundra({ forest, SH, putReal, Lm }) {
  forest(SH.shrub(['#6a4630', '#5e5a38', '#74402c']), 900, { sMin: 4, sMax: 200, pow: 1.4, ok: (x, y, r) => r.h > 1 && r.mt < 0.2, size: (r) => 0.15 + r() * 0.3, w: 2.2, shadowS: 30, clear: 6 });
  forest(SH.tuft(['#e8e8e0', '#d8d8cc', '#a8a070']), 1400, { sMin: 3, sMax: 120, pow: 1.5, ok: (x, y, r) => r.h > 0.2 && r.h < 3, size: (r) => 0.25 + r() * 0.25, w: 1.2, tilt: 0.2, shadowS: 20 });
  forest(SH.rock('#6b6964'), 120, { clear: 5, sMin: 6, sMax: 300, ok: (x, y, r) => r.h > 0.5, size: (r) => 0.5 + r() * 2.5, w: 1.6, tilt: 0.6, shadowS: 70 });
  // l'inukshuk
  const g = new THREE.Group(), st = Lm('#76736d'), st2 = Lm('#8a867f');
  const B = (x, y, z, sx, sy, sz, m, r = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); b.position.set(x, y, z); b.rotation.y = r; g.add(b); };
  B(-0.45, 0.45, 0, 0.5, 0.9, 0.45, st); B(0.45, 0.45, 0, 0.5, 0.9, 0.45, st2, 0.1); B(0, 1.05, 0, 1.6, 0.3, 0.5, st2);
  B(0, 1.45, 0, 0.7, 0.5, 0.45, st, 0.15); B(0, 1.75, 0, 2.2, 0.22, 0.4, st2); B(0, 2.1, 0, 0.5, 0.45, 0.4, st);
  putReal(g, -6, 9, 0.8, 0.1);
}

// ---------- Polaire ----------
function polar({ S, G, forest, SH, merged, Lm, rand, box, toScene }) {
  forest(SH.rock('#e6eef6'), 160, { sMin: 3, sMax: 120, ok: (x, y, r) => r.h > 1, size: (r) => 0.4 + r() * 1.4, w: 1.8, tilt: 0.4, shadowS: 60 });
  // la banquise : plaques de glace qui flottent, crêtes de pression près du bord
  const floes = [];
  const n = Math.round(900 * S.qd);
  for (let t = 0; t < n * 6 && floes.length < n; t++) {
    const D = 20 + Math.pow(rand(), 1.4) * 6000, a = (110 + rand() * 140) * D2R, xr = Math.sin(a) * D, yr = Math.cos(a) * D;
    const r = G.real(xr, yr);
    if (r.h > 0.1 || fbm(xr / 300, yr / 300, 3) < 0.42) continue;
    const s = G.scene(D), k = D / s, x = xr / k, z = -yr / k;
    const w = (6 + rand() * 30) / k, y = G.seaAt(s) + (ENV_SEA_P(G)) + 0.25 / k;
    floes.push(T(new THREE.CylinderGeometry(1, 1, 1, 6 + Math.floor(rand() * 3)).toNonIndexed(), x, y, z, w, 0.7 / k, w * (0.6 + rand() * 0.6), 0, rand() * 3, 0));
  }
  if (floes.length) merged(floes, Lm('#eef4fa'), false);
}
const ENV_SEA_P = (G) => (G.sea - G.H) / G.K;
