// Décors des environnements « en vrais mètres » : forêts instanciées (des milliers d'arbres pour
// le prix de quelques objets), rochers, constructions, et effets propres à chaque lieu
// (rouleaux de l'océan, brume des vallées, banquise). La densité suit la qualité du rendu.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GEO, fbm, plgCoast, bzhCoast, parLL, parFrame, parXY, parSeineD, parBlockD, parPark, parGround, PAR_SEINE, PAR_SEINE2, PAR_CLEAR, PAR_A, PAR_BU, PAR_BV, PAR_SU, PAR_SV, PAR_U0, PAR_V0 } from './geoenv.js';
import { noise2, smooth } from './envs.js';
import { treeGeo, treeMaterials } from './ultra.js';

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
  const out = [], qd = S.qd, hi = S.Q === 'high', eco = S.Q === 'eco', UL = S._ultraHere(b);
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
    n = Math.max(0, Math.round(n * (UL && o.ultra ? Math.min(qd, 1.3) : qd)));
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
    // Ultra : arbres détaillés jusqu'à lodS (deux niveaux de détail), formes simples au-delà
    if (UL && o.ultra) {
      const mats = treeMaterials(o.ultra), P = new THREE.Vector3(), Qt = new THREE.Quaternion(), Sc = new THREE.Vector3();
      const all = [...near.map((m) => [m, true]), ...mid.map((m) => [m, false])];
      const groups = {};
      for (const [m, sh] of all) {
        m.decompose(P, Qt, Sc);
        const d = Math.hypot(P.x, P.z), lod = d < 45 ? 1 : 0.5, v = Math.floor(rand() * 3);
        (groups[v + ':' + lod] ||= { v, lod, sh: false, list: [] }).list.push(new THREE.Matrix4().compose(P, Qt, Sc.set(Sc.y, Sc.y, Sc.y)));
        if (sh) groups[v + ':' + lod].sh = true;
      }
      for (const G2 of Object.values(groups)) {
        const im = new THREE.InstancedMesh(treeGeo(o.ultra, G2.v, G2.lod), mats, G2.list.length);
        G2.list.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, c.setRGB(1, 1, 1).multiplyScalar(0.85 + rand() * 0.25)); });
        im.castShadow = G2.sh || G2.lod === 1; im.receiveShadow = true; im.userData.ultra = true;
        const g = new THREE.Group(); g.add(im); wrap(g, 1);
      }
      near.length = 0; mid.length = 0;
    }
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
  // objet posé à l'altitude réelle hr (par défaut le sol), échelle et perspective comprises
  const putH = (obj, xr, yr, ry = 0, hr = null, shadow = true) => {
    const D = Math.hypot(xr, yr), s = G.scene(D), k = D > 1e-6 ? D / s : G.K;
    obj.traverse((o) => { if (o.isMesh) { o.castShadow = shadow; o.receiveShadow = true; } });
    const g = new THREE.Group(); g.add(obj);
    g.position.set(xr / k, G.yOf(xr, yr, hr ?? G.real(xr, yr).h), -yr / k); g.rotation.y = ry; g.scale.setScalar(1 / k);
    wrap(g, 1); g.userData.base = 1 / k;
    return g;
  };
  const ctx = { S, G, out, rand, toScene, putReal, putH, forest, merged, Lm, wrap, SH, box, hi, eco, qd, slope };
  ({ ALP: alps, PLG: beach, D: desert, S: savanna, T: tropic, B: boreal, N: tundra, P: polar, CNY: canyon, BZH: bretagne, PAR: paris })[b]?.(ctx);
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
  forest(SH.pineMar(), 2600, { sMin: 70, sMax: 640, pow: 1.5, ok: (x, y, r) => r.d > 112 + 10 * noise2(y / 60, 1) && r.d < 900, size: (r) => 16 + r() * 9, w: 0.9, shadowS: 0, ultra: 'mar' });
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

// ---------- outils pour les constructions (pièces fusionnées, couleurs par sommet) ----------
const VC = () => new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const bx = (c, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => paint(T(new THREE.BoxGeometry(1, 1, 1), x, y, z, sx, sy, sz, rx, ry, rz), c);
const cy = (c, x, y, z, rt, rb, h, seg = 12, rx = 0, ry = 0, rz = 0) => paint(T(new THREE.CylinderGeometry(rt, rb, 1, seg, 1), x, y, z, 1, h, 1, rx, ry, rz), c);
const dome = (c, x, y, z, r, sy = 1, seg = 16) => paint(T(new THREE.SphereGeometry(1, seg, Math.max(4, seg / 2), 0, Math.PI * 2, 0, Math.PI / 2), x, y, z, r, r * sy, r), c);
// une pièce entre deux carrés (centres et côtés différents) : pieds de la tour, contreforts
function seg4(c, x0, z0, s0, y0, x1, z1, s1, y1) {
  const g = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i), s = s0 + (s1 - s0) * t;
    p.setXYZ(i, x0 + (x1 - x0) * t + p.getX(i) * s, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t + p.getZ(i) * s);
  }
  g.computeVertexNormals();
  return paint(g, c);
}
// toit à deux pans : faîtage selon x, base en y = 0
const gableG = (c, x, y, z, len, wid, h, ry = 0) => {
  const X = 0.5, Z = 0.5;
  const v = [-X, 0, Z, X, 0, Z, X, 1, 0, -X, 0, Z, X, 1, 0, -X, 1, 0, X, 0, -Z, -X, 0, -Z, -X, 1, 0, X, 0, -Z, -X, 1, 0, X, 1, 0,
    X, 0, Z, X, 0, -Z, X, 1, 0, -X, 0, -Z, -X, 0, Z, -X, 1, 0, -X, 0, Z, -X, 0, -Z, X, 0, -Z, -X, 0, Z, X, 0, -Z, X, 0, Z];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return paint(T(g, x, y, z, len, h, wid, 0, ry, 0), c);
};
const mesh = (parts, mat = VC()) => { const m = new THREE.Mesh(mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g))), mat); return m; };

// faisceau lumineux (phare) : un cône qui s'estompe avec la distance, visible la nuit seulement
function beamMesh(S, len, rad, col, op) {
  const g = new THREE.ConeGeometry(rad, len, 14, 1, true).translate(0, -len / 2, 0).rotateZ(Math.PI / 2);
  const p = g.attributes.position, c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const t = Math.min(1, p.getX(i) / len), f = Math.pow(1 - t, 2); c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = f; }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const m = new THREE.MeshBasicMaterial({ vertexColors: true, color: 0x000000, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  (S.nightMats ||= []).push([m, col]);
  const beam = new THREE.Group();
  for (const r of [0, Math.PI]) { const b = new THREE.Mesh(g, m); b.rotation.y = r; b.castShadow = false; b.receiveShadow = false; beam.add(b); }
  return beam;
}

// ---------- Canyon ----------
function canyon({ S, G, forest, SH, putH, rand }) {
  const juni = SH.broad(['#4f5c35', '#5a663b', '#46522f'], '#6b5440', 4), pin = SH.broad(['#3f5230', '#4a5d35', '#3a4a2c'], '#5e4a38', 3);
  const plat = (x, y, r) => r.plat && r.u > 1.002 && r.h < 2600;
  forest(juni, 2600, { sMin: 3, sMax: 900, pow: 1.5, ok: plat, size: (r) => 3 + r() * 4, w: 0.9, shadowS: 40, clear: 2 });
  forest(pin, 1400, { sMin: 5, sMax: 900, pow: 1.4, ok: (x, y, r) => plat(x, y, r) && fbm(x / 300, y / 300, 2) > 0.45, size: (r) => 6 + r() * 7, w: 0.6, shadowS: 40, clear: 2.5 });
  forest(SH.shrub(['#7d7a52', '#8c8658', '#6a6b46']), 900, { sMin: 2, sMax: 400, pow: 1.4, ok: (x, y, r) => (r.plat || r.u > 0.84) && G.real(x, y).h > 1800, size: (r) => 0.6 + r() * 1.2, w: 2, shadowS: 30, clear: 1.5 });
  forest(SH.rock('#c4b393'), 90, { sMin: 1.5, sMax: 30, ok: (x, y, r) => r.plat, size: (r) => 0.4 + r() * 1.4, w: 1.6, tilt: 0.5, shadowS: 99, clear: 1 });
  // le belvédère : un muret de pierre et un garde-corps, au bord du vide
  const P = [], stone = '#b39e80', cap = '#c9b99b', iron = '#3a3634';
  const wy = (x) => 1.1 + 0.012 * x * x;
  for (let x = -14; x < 14; x += 1.2) {
    const y0 = wy(x), y1 = wy(x + 1.2), a = Math.atan2(y1 - y0, 1.2);
    P.push(bx(stone, x + 0.6, 0.35, -(y0 + y1) / 2, 1.24, 0.7, 0.42, 0, a, 0), bx(cap, x + 0.6, 0.73, -(y0 + y1) / 2, 1.26, 0.07, 0.5, 0, a, 0));
    if (Math.round(x / 1.2) % 2 === 0) P.push(bx(iron, x, 0.86, -y0, 0.05, 0.26, 0.05));
    P.push(bx(iron, x + 0.6, 0.98, -(y0 + y1) / 2, 1.24, 0.04, 0.04, 0, a, 0));
  }
  // un banc et un panneau d'orientation
  P.push(bx('#7a5a3e', 0, 0.45, 4.5, 1.8, 0.06, 0.4), bx('#5a4a3a', -0.75, 0.22, 4.5, 0.08, 0.44, 0.35), bx('#5a4a3a', 0.75, 0.22, 4.5, 0.08, 0.44, 0.35));
  P.push(bx('#4a4440', 4, 0.45, -3.6, 0.08, 0.9, 0.08), bx('#6b5a48', 4, 0.95, -3.6, 1.1, 0.04, 0.6, -0.5, 0, 0));
  putH(mesh(P), 0, 0, 0, G.H);
}

// ---------- Bretagne ----------
function bretagne({ S, G, forest, SH, putH, rand }) {
  const top = (x, y, r) => r.d > 10 && r.stack < 0.05;
  forest(SH.shrub(['#c8b33a', '#5f7030', '#d6c23e']), 1100, { sMin: 5, sMax: 260, pow: 1.5, ok: (x, y, r) => top(x, y, r) && r.d < 400 && fbm(x / 15 + 4, y / 15, 3) > 0.56, size: (r) => 0.7 + r() * 1.1, w: 1.8, shadowS: 40, clear: 3 });
  forest(SH.shrub(['#7c5a7e', '#8e6a86', '#6a5468']), 1000, { sMin: 3, sMax: 200, pow: 1.6, ok: (x, y, r) => top(x, y, r) && r.d < 300 && fbm(x / 22, y / 22, 3) > 0.47, size: (r) => 0.3 + r() * 0.4, w: 2.2, shadowS: 30, clear: 3 });
  forest(SH.tuft(['#6f8f40', '#86a050', '#9aa868']), 1000, { sMin: 2, sMax: 70, pow: 1.5, ok: (x, y, r) => r.d > 6, size: (r) => 0.25 + r() * 0.35, w: 1.3, tilt: 0.3, shadowS: 20 });
  forest(SH.rock('#a8a398'), 110, { sMin: 3, sMax: 160, ok: (x, y, r) => r.d > 7, size: (r) => 0.4 + r() * 1.6, w: 1.7, tilt: 0.6, shadowS: 60, clear: 1.5 });
  forest(SH.rock('#7d7a72'), 220, { sMin: 20, sMax: 400, ok: (x, y, r) => r.d < -3 && r.h > -1, size: (r) => 1 + r() * 3, w: 1.7, tilt: 0.7, shadowS: 0 });
  // le bocage : arbres des haies, chênes et châtaigniers
  const hedge = (x, y, r) => {
    if (r.d < 330) return false;
    const f = fbm(x / 260, y / 260, 2), fx = x / 170 + 2 * f, fy = y / 140 - 1.5 * f;
    return Math.min(Math.abs(fx - Math.round(fx)), Math.abs(fy - Math.round(fy))) < 0.035;
  };
  forest(SH.broad(['#3f5a2c', '#4a6631', '#36502a'], '#5a4632', 4), 3200, { sMin: 200, sMax: 1100, pow: 1.3, ok: hedge, size: (r) => 9 + r() * 6, w: 1, shadowS: 0, tries: 14 });
  forest(SH.fir('#2a4430'), 300, { sMin: 250, sMax: 1100, ok: (x, y, r) => r.d > 400 && fbm(x / 500, y / 500, 2) > 0.62, size: (r) => 12 + r() * 6, w: 0.45, shadowS: 0 });
  // le phare, sur la pointe nord ; son faisceau tourne la nuit
  const ly = 640, lx = bzhCoast(ly) + 40;
  const L = [cy('#f2f0ea', 0, 15, 0, 2.9, 3.6, 30, 16), cy('#1d1d22', 0, 22, 0, 3.05, 3.2, 3, 16), cy('#2a2a2e', 0, 30.6, 0, 3.6, 3.6, 0.5, 16),
    cy('#3a4652', 0, 32.2, 0, 2.2, 2.2, 2.6, 12), dome('#b8302a', 0, 33.5, 0, 2.4, 0.8, 12), bx('#f2f0ea', -7, 3, 0, 9, 6, 7), gableG('#4a5058', -7, 6, 0, 9.6, 7.6, 3)];
  const ph = putH(mesh(L), lx, ly, 0.4);
  const beam = beamMesh(S, 650, 22, [0.6, 0.57, 0.45], 0.4); beam.position.y = 32.5;
  beam.userData.w = 0.7;
  ph.children[0].add(beam); ph.userData.beam = [beam];
  const lamp = S._lightPoints([0, 32.5, 0], rand); ph.children[0].add(lamp);
  // un banc face à la mer, un calvaire de granit
  const B = [bx('#6b5a44', 0, 0.45, 0, 0.4, 0.06, 1.8), bx('#4a4038', 0, 0.22, -0.75, 0.35, 0.44, 0.08), bx('#4a4038', 0, 0.22, 0.75, 0.35, 0.44, 0.08)];
  putH(mesh(B), 4, 2.5, 0);
  putH(mesh([bx('#8f8a80', 0, 0.4, 0, 1.2, 0.8, 1.2), bx('#9a958a', 0, 2.2, 0, 0.28, 3, 0.28), bx('#9a958a', 0, 3, 0, 1.3, 0.26, 0.26)]), 14, -30, 0.3);
  // des voiliers au large
  for (const [x, y, sc] of [[-900, -300, 1], [-1600, 600, 1.2], [-2600, -1400, 1.4]]) {
    const sail = new THREE.BufferGeometry();
    sail.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.8, 2, 0, 9, 0.2, 0, 0.8, -1.6], 3));
    sail.computeVertexNormals();
    const g = new THREE.Group();
    g.add(new THREE.Mesh(sail, new THREE.MeshLambertMaterial({ color: '#f4f2ec', side: THREE.DoubleSide })));
    const h = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.8, 6), new THREE.MeshLambertMaterial({ color: '#f0f0ec' })); h.position.y = 0.3; g.add(h);
    g.scale.setScalar(sc);
    putH(g, x, y, rand() * 3, 0, false);
  }
  S._buildSurf(G, 'BZH', bzhCoast, [-34, -16, -2.5, -0.2]);
}

// ---------- Paris ----------
// façade haussmannienne dessinée (jour) et ses fenêtres allumées (nuit)
const FAC = new Map();
function facadeTex(floors, cols, night, seed) {
  const key = [floors, cols, night, seed].join('|');
  if (FAC.has(key)) return FAC.get(key);
  const W = 256, H = 256, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), r = rng(seed);
  const gF = 0.2, fh = (1 - gF) / (floors - 1);
  if (night) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); } else {
    g.fillStyle = '#dccfb3'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(120,100,70,0.08)';
    for (let y = 0; y < H; y += 5) g.fillRect(0, y, W, 1);
  }
  const cw = W / cols;
  for (let f = 0; f < floors; f++) {
    const yb = f === 0 ? 0 : gF + (f - 1) * fh, hh = f === 0 ? gF : fh, py = H * (1 - yb - hh), ph = H * hh;
    for (let c = 0; c < cols; c++) {
      const cx = (c + 0.5) * cw;
      if (f === 0) {
        const w = 0.72 * cw, h = 0.72 * ph, x = cx - w / 2, y = py + ph - h;
        if (night) { if (r() < 0.55) { g.fillStyle = r() < 0.5 ? '#ffd08a' : '#ffe2b0'; g.fillRect(x, y, w, h * 0.85); } }
        else { g.fillStyle = '#2c2e33'; g.fillRect(x, y, w, h); g.fillStyle = ['#7a2a2a', '#2f4a3a', '#2d3b55', '#6b5a3a'][Math.floor(r() * 4)]; g.fillRect(x - 2, y - 5, w + 4, 6); }
        continue;
      }
      const w = 0.36 * cw, h = 0.64 * ph, x = cx - w / 2, y = py + 0.2 * ph;
      if (night) {
        if (r() < 0.36) { const t = r(); g.fillStyle = t < 0.6 ? '#ffc879' : t < 0.85 ? '#ffe0a8' : '#dfe6ff'; g.globalAlpha = 0.65 + 0.35 * r(); g.fillRect(x, y, w, h); g.globalAlpha = 1; }
        continue;
      }
      g.fillStyle = '#efe7d6'; g.fillRect(x - 2, y - 2, w + 4, h + 3);
      g.fillStyle = '#3d444e'; g.fillRect(x, y, w, h);
      g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(x + 1, y + 1, w / 2 - 1, h - 2);
      g.fillStyle = '#1c1c1f';
      if (f === 2 || f === floors - 1) {
        g.fillRect(0, y + h - 2, W, 2); g.fillRect(0, y + h * 0.72, W, 1);
        for (let bxp = 0; bxp < W; bxp += 3) g.fillRect(bxp, y + h * 0.72, 1, h * 0.28);
      } else { g.fillRect(x - 2, y + h * 0.66, w + 4, 2); for (let bxp = x - 2; bxp < x + w + 2; bxp += 3) g.fillRect(bxp, y + h * 0.66, 1, h * 0.34); }
    }
    if (!night) { g.fillStyle = '#c3b494'; g.fillRect(0, py + ph - 2, W, 3); }
  }
  if (!night) { g.fillStyle = '#c3b494'; g.fillRect(0, 0, W, 5); }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  FAC.set(key, t);
  return t;
}
// l'immeuble type (corps + combles de zinc), hauteur et emprise 1
function buildingGeo(detail = true) {
  const body = new THREE.BoxGeometry(1, 0.8, 1).translate(0, 0.4, 0).toNonIndexed();
  body.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(body.attributes.position.count * 3).fill(1), 3));
  const R = [paint(new THREE.CylinderGeometry(0.72 * Math.SQRT1_2, Math.SQRT1_2 * 1.03, 0.2, 4, 1).rotateY(Math.PI / 4).translate(0, 0.9, 0), '#66707c'),
    ...(detail ? [bx('#c9bea6', 0, 0.805, 0, 1.03, 0.012, 1.03)] : [])];
  if (detail) {
    for (const sx of [-0.3, -0.1, 0.1, 0.3]) for (const sz of [-1, 1]) R.push(bx('#e1d9c6', sx, 0.885, sz * 0.43, 0.08, 0.07, 0.07), gableG('#6f7780', sx, 0.92, sz * 0.43, 0.1, 0.1, 0.03, Math.PI / 2));
    R.push(bx('#b3a287', -0.24, 1.0, -0.14, 0.035, 0.09, 0.13), bx('#9a5c45', 0.27, 1.05, 0.1, 0.028, 0.015, 0.14));
  }
  if (detail !== 0) R.push(bx('#b3a287', 0.27, 1.0, 0.1, 0.035, 0.09, 0.16));
  const roof = mergeGeometries(R.map((g) => (g.index ? g.toNonIndexed() : g)));
  roof.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(roof.attributes.position.count * 2), 2));
  return mergeGeometries([body, roof], true);
}
// la tour Eiffel (en mètres, base au sol)
function eiffelGeo() {
  const c = '#5e4c3d', P = [];
  const w = (y) => 4.4 + 57.6 * Math.exp(-y / 76), sz = (y) => Math.max(2.6, 0.4 * w(y));
  const lv = [0, 14, 28, 42, 57, 64, 80, 97, 115, 119, 140, 165, 190, 215, 240, 262, 276];
  for (let i = 0; i < lv.length - 1; i++) {
    const y0 = lv[i], y1 = lv[i + 1];
    if ((y0 === 57) || (y0 === 115)) continue; // les plateformes
    for (const [sx, sz2] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const c0 = w(y0) - sz(y0) / 2, c1 = w(y1) - sz(y1) / 2;
      P.push(seg4(c, sx * c0, sz2 * c0, sz(y0), y0, sx * c1, sz2 * c1, sz(y1), y1));
    }
  }
  // les arcs entre les piliers
  for (const [ax, rot] of [[0, 0], [0, Math.PI / 2]]) for (const side of [-1, 1]) {
    const zc = side * (w(34) - sz(34) * 0.3), R = w(30) - sz(30), n = 12;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI, a1 = ((i + 1) / n) * Math.PI;
      const x0 = R * Math.cos(a0), y0 = 24 + 31 * Math.sin(a0), x1 = R * Math.cos(a1), y1 = 24 + 31 * Math.sin(a1);
      const g = bx(c, (x0 + x1) / 2, (y0 + y1) / 2, zc, Math.hypot(x1 - x0, y1 - y0) + 0.5, 1.6, 1.2, 0, 0, Math.atan2(y1 - y0, x1 - x0));
      if (rot) g.rotateY(rot);
      P.push(g);
    }
  }
  // plateformes, ceintures de treillis, sommet, antenne
  P.push(bx(c, 0, 60.5, 0, 2 * w(60) + 6, 7, 2 * w(60) + 6), bx('#5a4a3c', 0, 64.3, 0, 2 * w(60) + 7, 0.8, 2 * w(60) + 7));
  P.push(bx(c, 0, 117, 0, 2 * w(117) + 5, 4.5, 2 * w(117) + 5), bx(c, 0, 278, 0, 2 * w(278) + 4, 5, 2 * w(278) + 4));
  for (const y of [82, 100, 135, 155, 175, 200, 225, 250]) for (const r of [0, Math.PI / 2]) for (const s of [-1, 1]) {
    const g = bx(c, 0, y, s * (w(y) - 0.4), 2 * w(y), 0.9, 0.5); if (r) g.rotateY(r); P.push(g);
  }
  P.push(bx(c, 0, 288, 0, 7, 16, 7), cy(c, 0, 299, 0, 1.6, 2.6, 6, 8), cy('#8a8a8a', 0, 315, 0, 0.5, 1.1, 28, 6));
  return mergeGeometries(P.map((g) => (g.index ? g.toNonIndexed() : g)));
}
function notreDameGeo() {
  const st = '#cbbfa6', st2 = '#b9ad94', lead = '#5c636b', dk = '#3a3940', P = [];
  P.push(bx(st, 3, 16, 0, 110, 32, 32), bx(st2, 0, 10, 0, 104, 20, 50), gableG(lead, 3, 32, 0, 110, 33, 12));
  P.push(bx(st, 7, 16, 0, 14, 32, 50), gableG(lead, 7, 32, 0, 50, 15, 12, Math.PI / 2));
  P.push(cy(st, 58, 16, 0, 16, 16, 32, 14), paint(T(new THREE.ConeGeometry(16.5, 12, 14), 58, 38, 0), lead), cy(st2, 58, 10, 0, 24, 24, 20, 14));
  for (let x = -44; x <= 50; x += 11) for (const s of [-1, 1]) P.push(bx(st2, x, 24, s * 22, 1.2, 1.4, 14, s * 0.55, 0, 0), bx(st2, x, 12, s * 27, 1.8, 24, 2.4));
  P.push(bx(st, -58, 22.5, 0, 12, 45, 44));
  for (const s of [-1, 1]) P.push(bx(st, -58, 57, s * 14.5, 13, 24, 13), bx(st2, -58, 69.3, s * 14.5, 13.6, 0.8, 13.6), bx(dk, -64.1, 56, s * 14.5, 0.3, 14, 2.4));
  P.push(paint(T(new THREE.CylinderGeometry(5.2, 5.2, 0.4, 20), -64.2, 31, 0, 1, 1, 1, 0, 0, Math.PI / 2), dk), bx(dk, -64.1, 6, 0, 0.3, 11, 5.5), bx(dk, -64.1, 5, -13, 0.3, 9, 4.5), bx(dk, -64.1, 5, 13, 0.3, 9, 4.5));
  P.push(bx(st2, -64.1, 42, 0, 0.5, 1.2, 44));
  P.push(cy(lead, 7, 48, 0, 2.6, 3.4, 8, 8), paint(T(new THREE.ConeGeometry(2.6, 44, 8), 7, 74, 0), lead));
  return mergeGeometries(P.map((g) => (g.index ? g.toNonIndexed() : g)));
}
function domeGeo(base, drumR, drumH, domeR, domeSy, lantH, spireH, col, domeCol, extra = []) {
  const P = [...extra], y0 = base;
  P.push(cy(col, 0, y0 + drumH / 2, 0, drumR, drumR, drumH, 20));
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; P.push(cy(col, Math.cos(a) * (drumR + 1.2), y0 + drumH * 0.45, Math.sin(a) * (drumR + 1.2), 0.7, 0.8, drumH * 0.8, 6)); }
  P.push(cy(col, 0, y0 + drumH + 1, 0, drumR + 1.8, drumR + 1.8, 2, 20), cy(col, 0, y0 + drumH + 4, 0, domeR, domeR, 4, 20));
  P.push(dome(domeCol, 0, y0 + drumH + 6, 0, domeR, domeSy, 20));
  const top = y0 + drumH + 6 + domeR * domeSy;
  P.push(cy(col, 0, top + lantH / 2, 0, domeR * 0.2, domeR * 0.22, lantH, 10), dome(domeCol, 0, top + lantH, 0, domeR * 0.22, 1, 10));
  if (spireH) P.push(paint(T(new THREE.ConeGeometry(domeR * 0.12, spireH, 8), 0, top + lantH + spireH / 2, 0), domeCol));
  return mergeGeometries(P.map((g) => (g.index ? g.toNonIndexed() : g)));
}

function paris({ S, G, out, rand, putH, forest, merged, Lm, wrap, SH, hi, eco, qd }) {
  const nightMats = (S.nightMats ||= []);
  const glowMat = (k) => { const m = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: new THREE.Color(0, 0, 0) }); nightMats.push([m, k]); return m; };
  const H = G.H, yOf = G.yOf;
  const nearOwn = (u, v) => u > -2.5 && u < 32 && v > -1.5 && v < 18;
  const clearAt = (x, y, f = 1) => PAR_CLEAR.some(([cx, cy2, cr]) => Math.hypot(x - cx, y - cy2) < cr * f);
  // ---- les immeubles autour (îlots haussmanniens) ----
  const Rmax = 790, list = [];
  for (let iu = Math.floor((-Rmax - 250) / PAR_BU); iu <= Math.ceil((Rmax + 250) / PAR_BU); iu++) {
    for (let iv = Math.floor((-Rmax - 250) / PAR_BV); iv <= Math.ceil((Rmax + 250) / PAR_BV); iv++) {
      const u0 = PAR_U0 + iu * PAR_BU, u1 = u0 + PAR_BU - PAR_SU, v0 = PAR_V0 + iv * PAR_BV, v1 = v0 + PAR_BV - PAR_SV;
      const [cx, cy2] = parXY((u0 + u1) / 2, (v0 + v1) / 2);
      if (Math.hypot(cx, cy2) > Rmax + 150) continue;
      const dep = 13 + rand() * 4;
      const edge = (a0, a1, fn) => { for (let t = a0; t < a1 - 4;) { let wd = 11 + rand() * 10; if (a1 - (t + wd) < 7) wd = a1 - t; fn(t + wd / 2, wd); t += wd; } };
      edge(u0, u1, (uc, wd) => { list.push([uc, v0 + dep / 2, wd, dep]); list.push([uc, v1 - dep / 2, wd, dep]); });
      edge(v0 + dep, v1 - dep, (vc, wd) => { list.push([u0 + dep / 2, vc, dep, wd]); list.push([u1 - dep / 2, vc, dep, wd]); });
    }
  }
  const near = [], mid = [], far = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, PAR_A, 0)), vp = new THREE.Vector3(), vs = new THREE.Vector3();
  const lit = [];
  for (const [uc, vc, wd, dp] of list) {
    if (nearOwn(uc, vc)) continue;
    const [xr, yr] = parXY(uc, vc), D = Math.hypot(xr, yr);
    if (D > Rmax || parSeineD(xr, yr) < 47 || parPark(xr, yr)[0] > 0.3 || clearAt(xr, yr, 0.85)) continue;
    const h = D < 150 ? 19.5 + rand() * 3 : D < 300 ? 20 + rand() * 5 : 20 + rand() * 6 + (rand() < 0.05 ? 8 : 0);
    const s = G.scene(D), k = D > 1e-6 ? D / s : 1;
    vp.set(xr / k, yOf(xr, yr, parGround(xr, yr) - 0.4), -yr / k);
    m4.compose(vp, q, vs.set(wd / k, h / k, dp / k));
    (D < 170 ? near : D < (eco ? 0 : hi ? 420 : 260) ? mid : far).push([m4.clone(), rand()]);
  }
  const bgeo = buildingGeo(!eco), bgeoS = buildingGeo(eco ? 0 : false);
  const facMat = new THREE.MeshLambertMaterial({ map: facadeTex(6, 4, false, 7), emissiveMap: facadeTex(6, 4, true, 7), emissive: new THREE.Color(0, 0, 0) });
  nightMats.push([facMat, [1, 0.8, 0.55]]);
  const roofMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const c = new THREE.Color();
  for (const [L, sh, geo] of [[near, true, bgeo], [mid, false, bgeo], [far, false, bgeoS]]) {
    if (!L.length) continue;
    const im = new THREE.InstancedMesh(geo, [facMat, roofMat], L.length);
    L.forEach(([m, r], i) => { im.setMatrixAt(i, m); const t = 0.9 + 0.12 * r; im.setColorAt(i, c.setRGB(t, t * (0.97 + 0.03 * r), t * (0.92 + 0.06 * r))); });
    im.castShadow = sh; im.receiveShadow = true;
    const g = new THREE.Group(); g.add(im); wrap(g, 1);
  }
  // ---- notre immeuble, et le balcon ----
  const own = new THREE.Group();
  const gy = parGround(15, 8) - H;
  const ownFac = new THREE.MeshLambertMaterial({ map: facadeTex(7, 8, false, 3), emissiveMap: facadeTex(7, 8, true, 3), emissive: new THREE.Color(0, 0, 0) });
  nightMats.push([ownFac, [1, 0.8, 0.55]]);
  const bodyH = 3.3 - gy, body = new THREE.Mesh(new THREE.BoxGeometry(29, bodyH, 15.2), ownFac);
  body.position.set(15.5, gy + bodyH / 2, -8.4); own.add(body);
  const R = [bx('#c9bea6', 15.5, 3.45, -8.4, 29.6, 0.3, 15.8), paint(new THREE.CylinderGeometry(0.7 * Math.SQRT1_2, Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4).scale(29.2, 4.6, 15.4).translate(15.5, 5.9, -8.4), '#66707c')];
  for (let x = 3.5; x < 29; x += 3.6) R.push(bx('#e6dfcf', x, 5.2, -0.9, 1.4, 1.8, 1.2), gableG('#6f7780', x, 6.1, -0.9, 1.6, 1.4, 0.7, Math.PI / 2), bx('#3d444e', x, 5.1, -1.52, 0.8, 1.1, 0.05));
  for (const x of [6, 14, 24]) R.push(bx('#bba68a', x, 8.6, -8.4, 1, 1.6, 3.4), bx('#a8644a', x, 9.5, -8.4, 0.6, 0.3, 2.8));
  own.add(mesh(R));
  // le balcon : dalle, garde-corps en fer forgé, pots de fleurs, table de bistrot
  const B = [bx('#d8cfba', 4.35, -0.12, -0.1, 11.3, 0.24, 1.4), bx('#d8cfba', -0.15, -0.12, -3.4, 2.3, 0.24, 5.2)];
  const iron = '#1b1b1d', rail = [];
  const railRun = (x0, z0, x1, z1) => {
    const L = Math.hypot(x1 - x0, z1 - z0), a = -Math.atan2(z1 - z0, x1 - x0), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    rail.push(bx(iron, mx, 1.0, mz, L, 0.05, 0.06, 0, a, 0), bx(iron, mx, 0.1, mz, L, 0.04, 0.04, 0, a, 0), bx(iron, mx, 0.85, mz, L, 0.025, 0.025, 0, a, 0));
    const n = Math.floor(L / 0.12);
    for (let i = 0; i <= n; i++) { const t = i / n; rail.push(bx(iron, x0 + (x1 - x0) * t, 0.55, z0 + (z1 - z0) * t, 0.018, 0.9, 0.018)); }
    for (let i = 0; i < Math.floor(L / 0.3); i++) {
      const t = (i + 0.5) / Math.floor(L / 0.3), tor = new THREE.TorusGeometry(0.085, 0.011, 4, 12);
      rail.push(paint(T(tor, x0 + (x1 - x0) * t, 0.6, z0 + (z1 - z0) * t, 1, 1, 1, 0, a, 0), iron));
    }
  };
  railRun(-1.25, 0.55, 10, 0.55); railRun(-1.25, 0.55, -1.25, -6); railRun(10, 0.55, 10, -0.8); railRun(-1.25, -6, 1, -6);
  B.push(...rail);
  for (const [x, z] of [[3.2, 0.3], [6.5, 0.3], [9.2, 0.3], [-0.9, -2.5]]) {
    B.push(bx('#a8644a', x, 0.15, z, 0.7, 0.3, 0.32));
    for (let i = 0; i < 5; i++) B.push(paint(T(new THREE.IcosahedronGeometry(1, 0), x - 0.25 + i * 0.12, 0.38 + rand() * 0.08, z, 0.1, 0.08, 0.1), i % 2 ? '#3f6a2c' : '#c8323a'));
  }
  B.push(cy('#2a2a2a', 2, 0.36, -0.35, 0.025, 0.04, 0.72, 8), cy('#d8d2c2', 2, 0.73, -0.35, 0.32, 0.32, 0.03, 18), cy('#2a2a2a', 2, 0.02, -0.35, 0.22, 0.22, 0.03, 12));
  B.push(bx('#3a3a3c', 2.9, 0.45, -0.4, 0.42, 0.04, 0.42), bx('#3a3a3c', 2.9, 0.7, -0.6, 0.42, 0.5, 0.03), cy('#c9c2b0', 1.85, 0.77, -0.3, 0.04, 0.035, 0.09, 10));
  own.add(mesh(B));
  own.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  own.rotation.y = PAR_A; wrap(own, 1);
  // ---- le quai : parapet, bouquinistes, réverbères, voitures ----
  const Q = [], lampsP = [];
  const crossings = (u) => {
    const res = [];
    let prev = parSeineD(...parXY(u, -20)) - 13.8;
    for (let v = -22; v > -520; v -= 2) {
      const d = parSeineD(...parXY(u, v)) - 13.8;
      if (Math.sign(d) !== Math.sign(prev)) res.push(v + 1);
      prev = d;
    }
    return res;
  };
  for (let u = -700; u <= 700; u += eco ? 5 : 2.5) {
    for (const v of crossings(u)) {
      const [xr, yr] = parXY(u, v), D = Math.hypot(xr, yr); if (D > 750) continue;
      const g = parGround(xr, yr), y = yOf(xr, yr, g);
      // le côté rue du parapet
      const vv = parSeineD(...parXY(u, v + 0.6)) > parSeineD(...parXY(u, v - 0.6)) ? 1 : -1;
      const [x2, y2] = parXY(u, v + vv * 0.6);
      Q.push(bx('#c2b59a', xr, y + 0.5, -yr, 2.6, 1, 0.55, 0, PAR_A, 0));
      if (vv > 0 && D < 520 && Math.floor(u / 2.5) % 9 < 5) Q.push(bx('#2f4a35', x2, y + 1.35, -y2, 2.2, 0.7, 0.75, 0, PAR_A, 0));
      if (Math.round(u / 2.5) % 10 === 0 || (eco && Math.round(u / 5) % 5 === 0)) {
        const [x3, y3] = parXY(u, v + vv * 2.2);
        if (D < 600) Q.push(bx('#24302a', x3, y + 2.4, -y3, 0.16, 4.8, 0.16), bx('#24302a', x3, y + 4.9, -y3, 0.4, 0.5, 0.4), bx('#e8d9a8', x3, y + 4.95, -y3, 0.3, 0.3, 0.3));
        lampsP.push([x3, y3, g + 5]);
      }
    }
  }
  if (Q.length) merged(Q, VC());
  // les voitures sur le quai
  const cars = [];
  for (let i = 0; i < Math.round(36 * Math.max(0.4, qd)); i++) {
    const u = -380 + rand() * 760, lane = [-13, -16.5, -21, -24.5][Math.floor(rand() * 4)];
    if (u > -18 && u < 4) continue;
    const [xr, yr] = parXY(u, lane), y = yOf(xr, yr, parGround(xr, yr));
    const col = ['#e8e8e8', '#202226', '#8a8f96', '#a52a2a', '#2b3f6b', '#d8d2c4', '#3c4a3e'][Math.floor(rand() * 7)];
    cars.push(bx(col, xr, y + 0.55, -yr, 4.3, 0.7, 1.8, 0, PAR_A, 0), bx('#2a3038', xr - Math.cos(PAR_A) * 0.2, y + 1.15, -yr + Math.sin(PAR_A) * 0.2, 2.2, 0.55, 1.6, 0, PAR_A, 0));
  }
  merged(cars, VC());
  // ---- les arbres : platanes des quais, jardins et bois ----
  const plane = SH.broad(['#4f6e2e', '#5b7a36', '#46632a'], '#8a7d66', 6);
  forest(plane, 1000, { sMin: 12, sMax: 1400, pow: 1.4, ok: (x, y) => { const d = parSeineD(x, y); return d > 15.5 && d < 20 && Math.hypot(x, y) > 55 && noise2(x / 9, y / 9) > 0.35; }, size: (r) => 12 + r() * 5, w: 0.62, shadowS: 60, tries: 25, lodS: hi ? 400 : 260 });
  forest(SH.broad(['#476a2c', '#557832', '#3e5f28'], '#5d4a36', 5), 2600, { sMin: 30, sMax: 2000, pow: 1.3, ok: (x, y) => { const [p, wd] = parPark(x, y); return p > 0.6 && (wd > 0.2 || fbm(x / 60, y / 60, 2) > 0.5); }, size: (r) => 12 + r() * 8, w: 0.85, shadowS: 0, tries: 12 });
  // ---- les ponts ----
  const bridges = [[48.8535, 2.3575], [48.8545, 2.3532], [48.8557, 2.3497], [48.8564, 2.3474], [48.8570, 2.3458], [48.8505, 2.3555], [48.8515, 2.3512], [48.8530, 2.3472], [48.8546, 2.3443],
    [48.8576, 2.3410], [48.8583, 2.3375], [48.8590, 2.3330], [48.8600, 2.3290], [48.8615, 2.3240], [48.8638, 2.3135], [48.8640, 2.3170], [48.8635, 2.3100], [48.8641, 2.3013],
    [48.8603, 2.2928], [48.8556, 2.2874], [48.8510, 2.3610], [48.8440, 2.3670], [48.8385, 2.3770], [48.8330, 2.3820]];
  for (const [la, lo] of bridges) {
    let [xr, yr] = parLL(la, lo);
    // recentré sur le bras le plus proche, perpendiculaire au courant
    let best = null;
    for (const P of [PAR_SEINE, PAR_SEINE2]) for (let i = 0; i < P.length - 1; i++) {
      const [ax, ay, aw] = P[i], [bx2, by, bw] = P[i + 1], dx = bx2 - ax, dy = by - ay;
      const t = Math.max(0, Math.min(1, ((xr - ax) * dx + (yr - ay) * dy) / (dx * dx + dy * dy))), px = ax + t * dx, py = ay + t * dy, d = Math.hypot(xr - px, yr - py);
      if (!best || d < best.d) best = { d, px, py, a: Math.atan2(dy, dx), hw: aw + (bw - aw) * t };
    }
    const len = 2 * best.hw + 30, P = [], col = '#c9bc9f', dk = '#a99c82', gr = parGround(best.px, best.py);
    P.push(bx(col, 0, -0.9, 0, 20, 1.8, len), bx(dk, 0, 0.5, len / 2 * 0, 0.6, 1, len).translate(9.7, 0, 0), bx(dk, 0, 0.5, 0, 0.6, 1, len).translate(-9.7, 0, 0));
    const np = Math.max(1, Math.round(len / 45));
    for (let i = 1; i < np + 1; i++) { const z = -len / 2 + (i * len) / (np + 1); P.push(bx(dk, 0, -6, z, 22, 10, 4.5)); }
    putH(mesh(P), best.px, best.py, best.a, gr - 0.2, Math.hypot(best.px, best.py) < 900);
  }
  // ---- des bateaux ----
  const boat = (len, hull, cab, glass) => mesh([bx(hull, 0, 0.6, 0, len, 1.8, len * 0.17), bx(cab, 0, 2.1, 0, len * 0.8, 1.4, len * 0.15), bx(glass, 0, 2.95, 0, len * 0.78, 0.3, len * 0.15)]);
  { const [xr, yr] = parXY(70, -72); putH(boat(38, '#1f2a30', '#3a5a48', '#2f3b40'), xr, yr, PAR_A, 27.2); }
  { const [xr, yr] = parLL(48.8590, 2.3352); putH(boat(55, '#eeeeea', '#e8e8e4', '#7d97a8'), xr, yr, PAR_A + 0.3, 27.2); }
  { const [xr, yr] = parXY(-220, -100); putH(boat(30, '#2b2b30', '#7a2a24', '#2f3b40'), xr, yr, PAR_A + 0.05, 27.2); }
  // ---- les monuments ----
  const stoneMat = glowMat([0.13, 0.1, 0.06]);
  const LM = (geo, lat, lon, ry, mat = stoneMat, hr = null) => { const [xr, yr] = parLL(lat, lon); return putH(new THREE.Mesh(geo, mat), xr, yr, ry, hr ?? parGround(xr, yr) - 0.5, Math.hypot(xr, yr) < 900); };
  // la tour Eiffel, dorée la nuit, et son phare qui tourne
  const eMat = glowMat([0.95, 0.58, 0.2]);
  const et = LM(eiffelGeo(), 48.8584, 2.2945, 0.35, eMat);
  const beam = beamMesh(S, 2500, 55, [0.4, 0.38, 0.3], 0.25); beam.position.y = 300;
  beam.userData.w = 0.45;
  et.children[0].add(beam); et.userData.beam = [beam];
  LM(notreDameGeo(), 48.8530, 2.3499, -0.37);
  // Panthéon, Invalides, Sacré-Cœur
  LM(domeGeo(28, 16, 22, 14.5, 1.05, 8, 4, '#d9cdb2', '#8796a0', [bx('#d9cdb2', 0, 14, 0, 100, 28, 40), bx('#d9cdb2', 0, 14, 0, 40, 28, 82), bx('#d9cdb2', -56, 12, 0, 12, 24, 36), gableG('#cfc2a6', -56, 24, 0, 12, 36, 6, Math.PI / 2)]), 48.8462, 2.3464, 0);
  LM(domeGeo(26, 14, 20, 13.5, 1.35, 11, 22, '#d6caae', '#c9a24a', [bx('#d6caae', 0, 13, 0, 60, 26, 60), bx('#cfc2a6', 0, 9, -125, 200, 18, 20), bx('#cfc2a6', -95, 9, -70, 20, 18, 120), bx('#cfc2a6', 95, 9, -70, 20, 18, 120)]), 48.8550, 2.3125, 0);
  LM(domeGeo(30, 10, 18, 10.5, 1.5, 7, 3, '#efe9dc', '#ece6d8', [bx('#efe9dc', 0, 15, 0, 35, 30, 85), ...[[-12, -30], [12, -30], [-12, 26], [12, 26]].flatMap(([x, z]) => [cy('#efe9dc', x, 34, z, 4, 4, 8, 12), dome('#ece6d8', x, 38, z, 4, 1.3, 12)]), bx('#efe9dc', 0, 42, 40, 12, 84, 12), dome('#ece6d8', 0, 84, 40, 5, 1.3, 12)]), 48.8867, 2.3431, Math.PI / 2);
  // tour Saint-Jacques, tour Montparnasse
  LM(mergeGeometries([bx('#ddd6c6', 0, 25, 0, 10, 50, 10), ...[[-4.5, -4.5], [4.5, -4.5], [-4.5, 4.5], [4.5, 4.5]].map(([x, z]) => paint(T(new THREE.ConeGeometry(0.8, 6, 6), x, 53, z), '#ddd6c6')), bx('#cfc8b8', 0, 53, 0, 2, 6, 2)].map((g) => g.toNonIndexed ? (g.index ? g.toNonIndexed() : g) : g)), 48.8580, 2.3489, 0);
  const mont = mergeGeometries([paint(new THREE.CylinderGeometry(1, 1, 1, 8, 1).scale(25, 210, 16).translate(0, 105, 0), '#2f343b'), paint(new THREE.CylinderGeometry(1.01, 1.01, 1, 8, 1).scale(25, 6, 16).translate(0, 200, 0), '#5d636a')].map((g) => (g.index ? g.toNonIndexed() : g)));
  LM(mont, 48.8421, 2.3219, 0.5, VC());
  // l'Arc de Triomphe, le Grand Palais
  const axis = Math.atan2(-0.899, -0.438);
  LM(mergeGeometries([bx('#d8cdb5', -15.5, 15, 0, 14, 30, 22), bx('#d8cdb5', 15.5, 15, 0, 14, 30, 22), bx('#d8cdb5', 0, 40, 0, 45, 20, 22), bx('#cdbf9f', 0, 49.5, 0, 46, 1.2, 23)].map((g) => (g.index ? g.toNonIndexed() : g))), 48.8738, 2.2950, axis);
  LM(mergeGeometries([bx('#cfc4ab', 0, 10, 0, 190, 20, 56), paint(T(new THREE.CylinderGeometry(24, 24, 186, 16, 1), 0, 20, 0, 1, 1, 1, 0, 0, Math.PI / 2), '#8fa3a1'), dome('#8fa3a1', 0, 26, 0, 26, 1.1, 16)].map((g) => (g.index ? g.toNonIndexed() : g))), 48.8661, 2.3125, 1.45);
  // l'Hôtel de Ville, tout près, derrière les toits
  { const HV = [bx('#d9cdb3', 0, 12, 0, 140, 24, 80)];
    for (const [x, z, s] of [[-62, -32, 1], [62, -32, 1], [-62, 32, 1], [62, 32, 1], [0, -36, 0.8]]) HV.push(paint(new THREE.CylinderGeometry(0, Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4).scale(18 * s, 14 * s, 16 * s).translate(x, 24, z), '#596069'));
    HV.push(gableG('#596069', 0, 24, 0, 110, 60, 10), bx('#d9cdb3', 0, 30, -36, 8, 14, 8), paint(T(new THREE.ConeGeometry(4, 14, 4), 0, 44, -36), '#596069'));
    LM(mergeGeometries(HV.map((g) => (g.index ? g.toNonIndexed() : g))), 48.8565, 2.3522, PAR_A); }
  // la Défense : les tours et la Grande Arche
  const def = [], dr = rng(77), [dx0, dy0] = parLL(48.8905, 2.2405);
  const [ax0, ay0] = parLL(48.8926, 2.2360);
  for (let i = 0, n = 0; i < 80 && n < 16; i++) {
    const a = dr() * 6.28, rr = 120 + dr() * 420, x = dx0 + Math.cos(a) * rr, y = dy0 + Math.sin(a) * rr * 0.6;
    if (Math.hypot(x - ax0, y - ay0) < 150) continue;
    const h = 90 + dr() * dr() * 150, w = 28 + dr() * 22, d = 22 + dr() * 20;
    const [lx, lz] = [x - dx0, -(y - dy0)];
    def.push(bx(['#6f8396', '#8c9aa6', '#5a6b7c', '#a7b0b6', '#4d5d6c'][n % 5], lx, h / 2, lz, w, h, d, 0, dr() * 3, 0), bx('#3b4652', lx, h + 2, lz, w * 0.6, 4, d * 0.6, 0, 0, 0));
    n++;
  }
  LM(mergeGeometries(def.map((g) => (g.index ? g.toNonIndexed() : g))), 48.8905, 2.2405, 0, VC());
  LM(mergeGeometries([bx('#eceef0', -46, 55, 0, 18, 110, 100), bx('#eceef0', 46, 55, 0, 18, 110, 100), bx('#eceef0', 0, 101, 0, 110, 18, 100), bx('#e4e6e8', 0, 4, 0, 110, 8, 100)].map((g) => (g.index ? g.toNonIndexed() : g))), 48.8926, 2.2360, axis, VC());
  // d'autres tours (Beaugrenelle, les Olympiades), des clochers et des dômes dans la mer de toits
  const tw = [], tr = rng(5);
  for (const [la, lo, n, hmax] of [[48.8490, 2.2830, 7, 100], [48.8270, 2.3660, 8, 104], [48.8300, 2.3560, 4, 90], [48.8950, 2.3950, 4, 70]]) {
    const [cx, cy2] = parLL(la, lo);
    for (let i = 0; i < n; i++) { const x = cx + (tr() - 0.5) * 300, y = cy2 + (tr() - 0.5) * 300, h = hmax * (0.75 + tr() * 0.25), D = Math.hypot(x, y), k = D / G.scene(D); tw.push(T(bx(['#b8b4aa', '#9fa3a6', '#c9c2b4'][i % 3], 0, 0.5, 0, 1, 1, 1), x / k, yOf(x, y, parGround(x, y)), -y / k, 26 / k, h / k, 26 / k, 0, tr() * 3, 0)); }
  }
  for (let i = 0, n = 0; i < 400 && n < 30; i++) {
    const a = tr() * 6.28, D = 700 + tr() * 4800, x = Math.sin(a) * D, y = Math.cos(a) * D, r = G.real(x, y);
    if (r.built < 0.8) continue;
    const k = D / G.scene(D), g0 = yOf(x, y, r.g + r.roof - 2);
    const h = 25 + tr() * 30;
    if (tr() < 0.6) tw.push(T(paint(new THREE.ConeGeometry(1, 1, 8).translate(0, 0.5, 0), '#5e656d'), x / k, g0, -y / k, 4 / k, h / k, 4 / k), T(bx('#cbbfa6', 0, 0.5, 0, 1, 1, 1), x / k, g0, -y / k, 7 / k, 10 / k, 7 / k));
    else tw.push(T(dome('#7d8a92', 0, 0, 0, 1, 1.2, 10), x / k, g0 + 6 / k, -y / k, 10 / k, 10 / k, 10 / k), T(cy('#cbbfa6', 0, 0.5, 0, 1, 1, 1, 12), x / k, g0, -y / k, 10 / k, 6 / k, 10 / k));
    n++;
  }
  merged(tw, VC(), false);
  // ---- la nuit : fenêtres de toute la ville, réverbères des quais ----
  const P = [], lr = rng(31);
  const nW = Math.round((eco ? 3000 : hi ? 15000 : 8000));
  for (let t = 0; t < nW * 4 && P.length / 3 < nW; t++) {
    const D = 560 + Math.pow(lr(), 1.7) * 11000, a = lr() * 6.28, x = Math.sin(a) * D, y = Math.cos(a) * D, r = G.real(x, y);
    if (r.built < 0.5 || lr() > r.built) continue;
    const k = D / G.scene(D);
    P.push(x / k, yOf(x, y, r.h + 0.6), -y / k);
  }
  for (const L of [PAR_SEINE, PAR_SEINE2]) for (let i = 0; i < L.length - 1; i++) {
    const [ax, ay, aw] = L[i], [bx2, by] = L[i + 1], len = Math.hypot(bx2 - ax, by - ay), nx = -(by - ay) / len, ny = (bx2 - ax) / len;
    for (let s = 0; s < len; s += 28) for (const sd of [-1, 1]) {
      const x = ax + ((bx2 - ax) * s) / len + sd * nx * (aw + 16), y = ay + ((by - ay) * s) / len + sd * ny * (aw + 16), D = Math.hypot(x, y);
      if (D < 30 || parSeineD(x, y) < 10) continue;
      const k = D / G.scene(D);
      P.push(x / k, yOf(x, y, parGround(x, y) + 5), -y / k);
    }
  }
  for (const [x, y, h] of lampsP) { const D = Math.hypot(x, y), k = D / G.scene(D); P.push(x / k, yOf(x, y, h), -y / k); }
  const pl = S._lightPoints(P, lr);
  pl.userData = { base: 1, domeK: 1 }; out.push(pl);
}
