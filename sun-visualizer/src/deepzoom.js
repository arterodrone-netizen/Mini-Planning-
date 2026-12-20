// Zoom profond (vue Champ) : 36 000 étoiles faibles (jusqu'à la magnitude 8), chargées au premier grand zoom,
// et les galaxies, nébuleuses et amas à leur vraie taille, dans le bon sens, avec leur nom.
import * as THREE from 'three';
import { dirFromAltAz, R } from './scene.js';
import { equToHorizontal } from './astro.js';
import { DEEP, objectImage } from './deepsky.js';

const D2R = Math.PI / 180;

export class DeepZoom {
  constructor(sky) {
    this.sky = sky;
    this.stars = null;
    this.loading = false;
    this.group = new THREE.Group();
    this.group.visible = false;
    this.group.renderOrder = -4;
    sky.scene.add(this.group);
    this.objs = DEEP.filter((o) => o.type !== 'vl').map((o) => {
      const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0, fog: false, side: THREE.DoubleSide });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
      m.frustumCulled = false;
      m.renderOrder = -4;
      m.matrixAutoUpdate = false;
      this.group.add(m);
      return { o, m, mat, tex: null, scr: null };
    });
    this.k = 0;
  }
  // étoiles faibles : fichier binaire (6 octets par étoile), mis en cache hors ligne par le service worker
  _load() {
    if (this.loading || this.stars) return;
    this.loading = true;
    fetch('assets/sky/stars8.bin').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then((buf) => {
      const dv = new DataView(buf), n = Math.floor(buf.byteLength / 6), a = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) {
        a[i * 4] = (dv.getUint16(i * 6, true) / 65535) * 360;
        a[i * 4 + 1] = (dv.getInt16(i * 6 + 2, true) / 32767) * 90;
        a[i * 4 + 2] = 6 + dv.getUint8(i * 6 + 4) / 100;
        a[i * 4 + 3] = dv.getInt8(i * 6 + 5) / 60;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('star', new THREE.Float32BufferAttribute(a, 4));
      geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
      this.stars = new THREE.Points(geo, this.sky.stars.material);
      this.stars.frustumCulled = false;
      this.stars.renderOrder = -5;
      this.sky.scene.add(this.stars);
      this.count = n;
      this.sky.needsFrame = true;
    }).catch(() => { this.loading = false; });
  }
  // à chaque image (vue Champ) : renvoie true tant qu'une image de plus est utile
  frame(view, fov, lst, lat, lim) {
    const field = view === 'field';
    if (this.stars) this.stars.visible = field;
    if (field && fov < 22) this._load();
    // les objets apparaissent en zoomant, seulement quand le ciel est assez sombre
    const k = field ? Math.max(0, Math.min(1, (40 - fov) / 18)) * Math.max(0, Math.min(1, (lim - 2.5) / 2)) : 0;
    this.k = k;
    this.group.visible = k > 0.01;
    if (!this.group.visible) { for (const q of this.objs) q.scr = null; return false; }
    const base = this.sky.sky.position;
    const v = new THREE.Vector3(), n = new THREE.Vector3(), e = new THREE.Vector3(), mat = new THREE.Matrix4();
    for (const q of this.objs) {
      const o = q.o;
      const h = equToHorizontal(o.ra, o.dec, lst, lat);
      if (h.alt < -2) { q.m.visible = false; q.scr = null; continue; }
      if (!q.tex) {
        q.tex = new THREE.TextureLoader().load(objectImage(o, 256));
        q.tex.colorSpace = THREE.SRGBColorSpace;
        q.mat.map = q.tex; q.mat.needsUpdate = true;
      }
      dirFromAltAz(h.alt, h.az, v);
      // nord et est sur la sphère, à l'endroit de l'objet
      const hn = equToHorizontal(o.ra, Math.min(89.99, o.dec + 0.05), lst, lat);
      dirFromAltAz(hn.alt, hn.az, n).sub(v).normalize();
      e.crossVectors(v, n).normalize(); // vers l'est (vu de l'intérieur de la sphère)
      // taille réelle (minutes d'arc), avec un minimum lisible
      const rad = R * 0.98;
      const W = Math.max(o.size[0] / 60, fov * 0.035) * D2R * rad, Hh = Math.max(o.size[1] / 60, fov * 0.025) * D2R * rad;
      const big = Math.max(o.size[0], o.size[1]) / 60;
      const s = Math.max(W, Hh);
      // l'image a son grand axe vers le nord, tournée de « pa » par le dessin lui-même : carré de côté s
      const ex = e.clone().multiplyScalar(-s), ny = n.clone().multiplyScalar(s);
      const zz = v.clone();
      const c = v.clone().multiplyScalar(rad).add(base);
      mat.set(ex.x, ny.x, zz.x, c.x, ex.y, ny.y, zz.y, c.y, ex.z, ny.z, zz.z, c.z, 0, 0, 0, 1);
      q.m.matrix.copy(mat);
      q.m.matrixWorldNeedsUpdate = true;
      q.m.visible = true;
      // les très grands objets (Nuages de Magellan) restent discrets, les petits s'allument en zoomant
      const fit = Math.min(1, fov / Math.max(big * 1.2, 0.3));
      q.mat.opacity = k * (0.35 + 0.65 * Math.min(1, fit * 2)) * (big > 20 ? 0.5 : 1) * (o.type === 'amas' ? 0.35 : 1) * Math.max(0, Math.min(1, (h.alt + 2) / 4));
      q.alt = h.alt; q.az = h.az;
    }
    return false;
  }
  // noms à l'écran (appelé par la mise en place des étiquettes)
  labels(put) {
    if (!this.group.visible || this.k < 0.3) return;
    for (const q of this.objs) {
      q.scr = null;
      if (!q.m.visible || q.alt < 0) continue;
      const p = this.sky.skyPointScreen(q.alt, q.az, 0.97);
      if (!(p.visible && p.x > 0.02 && p.x < 0.98 && p.y > 0.03 && p.y < 0.97)) continue;
      q.scr = p;
      const H = this.sky.canvas.clientHeight || 600, fov = this.sky.look.fov;
      const rpx = Math.max(q.o.size[0], q.o.size[1]) / 120 / fov * H;
      put(p.x, p.y + (Math.min(rpx * 0.75, H * 0.3) + 16) / H, q.o.name, 'dso');
    }
  }
  // objet touché (coordonnées 0..1)
  hit(x, y, w, h) {
    let best = null, bd = 34;
    for (const q of this.objs) {
      if (!q.scr) continue;
      const d = Math.hypot((q.scr.x - x) * w, (q.scr.y - y) * h);
      if (d < bd) { bd = d; best = q.o; }
    }
    return best;
  }
}
