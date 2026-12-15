// Dessin 2D de la Lune (icône du bouton, panneau) : vraie carte de la surface,
// phase et orientation exactes telles qu'on la voit depuis le lieu choisi.
import { surgeFactor } from './moon.js';

export function loadMoonImage(url, onReady) {
  const out = { ready: false, w: 0, h: 0, data: null };
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data;
    const a = new Float32Array(c.width * c.height);
    for (let i = 0; i < a.length; i++) a[i] = d[i * 4] / 255 / 0.59;
    Object.assign(out, { ready: true, w: c.width, h: c.height, data: a });
    onReady && onReady();
  };
  img.src = url;
  return out;
}

// frame : { light: [lx, ly, lz] dans le repère (droite, haut, vers l'observateur), rotN }
export function drawMoon(canvas, frame, phaseAngle, tex) {
  if (!tex.ready) return;
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  const css = canvas.clientWidth || canvas.width;
  const N = Math.max(8, Math.round(css * dpr));
  if (canvas.width !== N) { canvas.width = N; canvas.height = N; }
  const g = canvas.getContext('2d');
  const im = g.createImageData(N, N);
  const px = im.data;
  const [lx, ly, lz] = frame.light;
  const c = Math.cos(frame.rotN), s = Math.sin(frame.rotN);
  const surge = surgeFactor(phaseAngle);
  // réglage d'affichage : le côté éclairé bien lisible, la lumière cendrée discrète
  const gain = 0.78 / Math.min(1.25, surge * (1 + 0.5 * Math.sin((phaseAngle * Math.PI) / 180)));
  const es = 0.035 * Math.pow((1 - Math.cos((phaseAngle * Math.PI) / 180)) / 2, 1.5);
  const rad = N / 2 - 0.5;
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const x = (i + 0.5 - N / 2) / rad, y = -(j + 0.5 - N / 2) / rad;
      const r2 = x * x + y * y;
      const r = Math.sqrt(r2);
      const edge = Math.min(1, Math.max(0, (1 - r) * rad + 0.5));
      if (edge <= 0) continue;
      const z = Math.sqrt(Math.max(0, 1 - Math.min(r2, 0.9999)));
      const bx = c * x + s * y, by = -s * x + c * y;
      const lat = Math.asin(Math.max(-1, Math.min(1, by)));
      const lon = Math.atan2(bx, z);
      const u = 0.5 + lon / (2 * Math.PI), v = 0.5 - lat / Math.PI;
      const ti = Math.min(tex.w - 1, Math.max(0, Math.floor(u * tex.w)));
      const tj = Math.min(tex.h - 1, Math.max(0, Math.floor(v * tex.h)));
      const alb = tex.data[tj * tex.w + ti];
      const mu0 = x * lx + y * ly + z * lz;
      const ls = mu0 > 0 ? (2 * mu0) / (mu0 + z) : 0;
      let b = alb * (ls * surge * gain + es);
      b = 1 - Math.exp(-b * 1.6); // compression douce
      const k = (j * N + i) * 4;
      const sr = Math.pow(b, 1 / 2.2);
      px[k] = Math.min(255, sr * 255 * 1.02);
      px[k + 1] = Math.min(255, sr * 255);
      px[k + 2] = Math.min(255, sr * 255 * 0.94);
      px[k + 3] = Math.round(edge * 255 * Math.max(0.35, Math.min(1, 0.35 + sr * 4)));
    }
  }
  g.putImageData(im, 0, 0);
}
