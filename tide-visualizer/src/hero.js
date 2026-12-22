// Bandeau animé : le ciel réel du moment (jour, crépuscule, nuit, Lune) et la mer à sa vraie hauteur.
import { reduced } from './ui.js';

const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
// Palettes du ciel selon la hauteur du Soleil (degrés) : haut du ciel → horizon.
const SKY = [
  [-90, ['#040C20', '#071A36', '#0B2545', '#10305A']],
  [-12, ['#060F2A', '#0D1F48', '#1B2B5E', '#2A3570']],
  [-7, ['#0E1A45', '#26306E', '#55407F', '#8A4E86']],
  [-3, ['#1A2560', '#4B3A85', '#B0548A', '#F2795F']],
  [0, ['#24357A', '#7A4C99', '#E8678A', '#FF9A55']],
  [3, ['#2E4F96', '#9A6BAA', '#FF8E72', '#FFC266']],
  [7, ['#3270B0', '#7FA6D2', '#FFC9A0', '#FFDFA0']],
  [14, ['#2A78B6', '#5FA3D4', '#A9D3EA', '#D8EDF0']],
  [90, ['#1766A6', '#4C97CF', '#94CCE6', '#C6E6EE']],
].map(([a, c]) => [a, c.map(hex)]);
function skyAt(alt) {
  let i = 0;
  while (i < SKY.length - 2 && alt > SKY[i + 1][0]) i++;
  const [a0, c0] = SKY[i], [a1, c1] = SKY[i + 1];
  const k = Math.max(0, Math.min(1, (alt - a0) / (a1 - a0)));
  return c0.map((c, j) => mix(c, c1[j], k));
}
// Couleur du disque solaire : rouge orangé à l'horizon, blanc doré en hauteur.
function sunColor(alt) {
  const k = Math.max(0, Math.min(1, alt / 18));
  return mix([255, 106, 61], [255, 246, 220], k);
}
const CLOUDS = [[0.12, 0.2, 1.1], [0.55, 0.12, 0.8], [0.78, 0.3, 1.3], [0.32, 0.38, 0.9], [0.95, 0.16, 1.0], [0.42, 0.24, 1.2], [0.68, 0.06, 0.9], [0.2, 0.31, 1.25]];
const lerp = (a, b, k) => a + (b - a) * k;

export class Hero {
  constructor(canvas) {
    this.c = canvas; this.ctx = canvas.getContext('2d');
    this.level = null; this.target = 0.5;
    this.s = { ymin: 0, ymax: 8, h: 4, sunAlt: 20, elong: 90, rising: true, marks: [] };
    this.stars = Array.from({ length: 70 }, () => [Math.random(), Math.random() * 0.55, Math.random() * 1.2 + 0.3, Math.random() * 6]);
    this.t0 = performance.now();
    // Météo : valeurs visées et valeurs affichées (qui glissent doucement vers les visées)
    this.wx = { wave: 0.7, wind: 12, dx: 1, cloud: 35, rain: 0 }; this.wxs = { ...this.wx }; this.cph = 0; this.last = null;
    this.drops = Array.from({ length: 90 }, () => [Math.random(), Math.random(), 0.6 + Math.random() * 0.8]);
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(canvas);
    this.resize();
    const vis = () => { this.visible = !document.hidden; if (this.visible) this.loop(); };
    document.addEventListener('visibilitychange', vis); vis();
  }
  resize() {
    const r = this.c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    this.w = r.width; this.h = r.height;
    this.c.width = Math.max(1, r.width * d); this.c.height = Math.max(1, r.height * d);
    this.ctx.setTransform(d, 0, 0, d, 0, 0);
    this.draw(performance.now());
  }
  set(s) {
    Object.assign(this.s, s);
    this.target = (s.h - this.s.ymin) / (this.s.ymax - this.s.ymin);
    if (this.level == null || reduced()) this.level = this.target;
    if (reduced()) this.draw(performance.now());
  }
  setWx(w) {
    if (!w) { this.wx = { wave: 0.7, wind: 12, dx: this.wx.dx, cloud: 35, rain: 0 }; return; }
    this.wx = { wave: w.wave ?? 0.7, wind: w.wind, dx: Math.sin((w.dir + 180) * Math.PI / 180), cloud: w.cloud ?? 35, rain: w.rain ?? 0 };
    if (reduced()) { this.wxs = { ...this.wx }; this.draw(performance.now()); }
  }
  yOf(frac) { const top = Math.max(this.h * 0.36, Math.min(this.h - 120, (this.s.textBottom || this.h * 0.47) + 26)), bot = this.h - 14; return bot - frac * (bot - top); }
  loop() {
    if (this.raf || reduced()) { this.draw(performance.now()); return; }
    const f = now => {
      this.raf = null;
      if (!this.visible) return;
      this.draw(now);
      this.raf = requestAnimationFrame(f);
    };
    this.raf = requestAnimationFrame(f);
  }
  draw(now) {
    const { ctx, w, h, s } = this;
    if (!w) return;
    const t = Math.max(0, now - this.t0) / 1000;
    if (this.level == null) this.level = this.target;
    this.level += (this.target - this.level) * 0.08;
    const dt = this.last == null ? 0 : Math.min(100, now - this.last); this.last = now;
    const X = this.wxs; for (const k in this.wx) X[k] = lerp(X[k], this.wx[k], 0.04);
    this.cph += dt / 1000 * 0.004 * (0.35 + X.wind / 18) * (X.dx >= 0 ? 1 : -1) * (0.4 + 0.6 * Math.abs(X.dx));
    const fw = Math.max(0.5, Math.min(2.4, 0.5 + X.wave * 0.62)); // force des vagues
    const nCl = Math.round(Math.max(1, Math.min(8, 1 + X.cloud / 100 * 7))), grey = Math.max(0, (X.cloud - 60) / 40);
    // Ciel
    const a = s.sunAlt, sky = skyAt(a);
    const night = Math.max(0, Math.min(1, (-a - 4) / 8));
    const ly0 = this.yOf(this.level);
    const g = ctx.createLinearGradient(0, 0, 0, ly0 + 10);
    g.addColorStop(0, rgb(sky[0])); g.addColorStop(0.42, rgb(sky[1])); g.addColorStop(0.78, rgb(sky[2])); g.addColorStop(1, rgb(sky[3]));
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    if (night > 0) {
      for (const [x, y, r, ph] of this.stars) {
        ctx.globalAlpha = night * (0.45 + 0.4 * Math.sin(t * 1.3 + ph));
        ctx.fillStyle = '#F4F1E8';
        ctx.beginPath(); ctx.arc(x * w, y * ly0 * 0.95, r, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    // Soleil : il monte au-dessus de la mer et plonge derrière l'horizon
    const warm = Math.max(0, 1 - Math.abs(a - 1) / 10);
    const sunX = w * 0.8, sunY = ly0 - 6 - Math.max(-30, Math.min(a, 40)) / 40 * (ly0 - h * 0.34);
    this._sun = { x: sunX, y: sunY, a, warm };
    if (a > -4) {
      ctx.globalAlpha = 1 - grey * 0.65;
      const col = sunColor(a), R = 15 + warm * 5;
      const glow = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, 90 + warm * 110);
      glow.addColorStop(0, `rgba(${col},${0.75})`); glow.addColorStop(0.25, `rgba(${col},${0.28 + warm * 0.2})`); glow.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = rgb(mix(col, [255, 255, 240], 0.35)); ctx.beginPath(); ctx.arc(sunX, sunY, R, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
    }
    // Nuages, éclairés en rose et orange au lever et au coucher
    const cTop = mix(mix([255, 255, 255], [255, 170, 140], warm), [176, 184, 196], grey * 0.8), cBot = mix(mix([225, 236, 244], [190, 90, 120], warm), [112, 122, 140], grey * 0.8);
    const cAlpha = (night > 0.5 ? 0.1 : 0.32 + warm * 0.3) * (1 + grey * 0.6);
    for (const [cx, cy, sc] of CLOUDS.slice(0, nCl)) {
      const x = (((cx + this.cph * sc) % 1.3 + 1.3) % 1.3 - 0.15) * w, y = cy * ly0, r = 22 * sc;
      const cg = ctx.createLinearGradient(0, y - r, 0, y + r * 0.6);
      cg.addColorStop(0, `rgba(${night > 0.5 ? '120,135,170' : cTop},${cAlpha})`); cg.addColorStop(1, `rgba(${night > 0.5 ? '60,70,110' : cBot},${cAlpha * 0.8})`);
      ctx.fillStyle = cg; ctx.beginPath();
      ctx.ellipse(x, y, r * 2.4, r * 0.55, 0, 0, 7); ctx.ellipse(x - r * 0.8, y - r * 0.35, r * 1.1, r * 0.6, 0, 0, 7); ctx.ellipse(x + r * 0.6, y - r * 0.45, r * 0.9, r * 0.7, 0, 0, 7);
      ctx.fill();
    }
    if (night > 0) this.moon(w * 0.62, Math.min(h * 0.36, ly0 - 40), Math.min(18, h * 0.04), night);
    const span = s.ymax - s.ymin, fr = v => (v - s.ymin) / span;
    const ly = this.yOf(this.level);
    // Estran : plage en pente et rochers, recouverts ou découverts selon la hauteur d'eau
    const sh = this.shore();
    const sg = ctx.createLinearGradient(0, sh.top, 0, h);
    sg.addColorStop(0, '#D9C49A'); sg.addColorStop(1, '#8C7651');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(0, h);
    sh.pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(sh.pts.at(-1)[0], h); ctx.fill();
    ctx.fillStyle = 'rgba(60,48,30,.35)';
    for (const [x, y, r] of sh.ripples) { ctx.fillRect(x, y, r, 1.5); }
    for (const [x, y, rx, ry] of sh.rocks) {
      ctx.fillStyle = '#3A4650'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(x - rx * .25, y - ry * .55, rx * .35, ry * .22, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#2F6B4F'; ctx.fillRect(x - rx, y - 2, rx * 2, 3);
    }
    // Échelle de marée (poteau gradué)
    const px = w - 30, pTop = this.yOf(fr(s.ymax)) - 6, pBot = h;
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(px + 2, pTop + 2, 14, pBot - pTop);
    ctx.fillStyle = '#F4F1E8'; ctx.fillRect(px, pTop, 14, pBot - pTop);
    ctx.font = '700 11px -apple-system, BlinkMacSystemFont, InterVar, system-ui, sans-serif'; ctx.textAlign = 'right';
    // Pas des graduations : le plus fin qui laisse au moins 20 px entre deux repères
    const pxm = Math.abs(this.yOf(fr(s.ymin)) - this.yOf(fr(s.ymin + 1)));
    const st = [0.1, 0.2, 0.5, 1, 2, 5].find(v => v * pxm >= 20) || 5;
    for (let v = Math.ceil(s.ymin / st) * st; v <= s.ymax + 1e-9; v += st) {
      const y0 = this.yOf(fr(v)), y1 = this.yOf(fr(v + st / 2));
      ctx.fillStyle = '#E4573D'; ctx.fillRect(px, y1, 14, y0 - y1);
      ctx.fillStyle = 'rgba(7,26,51,.85)'; ctx.fillRect(px - 4, y0 - 1, 22, 2);
      ctx.fillStyle = 'rgba(244,241,232,.9)'; ctx.fillText((st < 1 ? (Math.round(v * 10) / 10).toFixed(1).replace('.', ',') : Math.round(v)) + ' m', px - 7, y0 + 4);
    }
    // Mer
    const layers = [
      { c: 'rgba(27,127,158,.55)', amp: 5, k: 0.018, sp: 0.55, dy: -7 },
      { c: 'rgba(19,196,163,.55)', amp: 4, k: 0.026, sp: -0.8, dy: -2 },
    ];
    for (const L of layers) {
      ctx.fillStyle = L.c; ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 6) ctx.lineTo(x, ly + L.dy * fw + Math.sin(x * L.k + t * L.sp * 2) * L.amp * fw + Math.sin(x * L.k * 2.3 - t * 0.7) * L.amp * 0.4 * fw);
      ctx.lineTo(w, h); ctx.fill();
    }
    const wy = x => ly + 4 + Math.sin(x * 0.021 - t * (1.3 + fw * 0.3)) * 3.5 * fw + Math.sin(x * 0.047 + t) * 1.5 * fw;
    const fg = ctx.createLinearGradient(0, ly, 0, h);
    fg.addColorStop(0, 'rgba(19,196,163,.88)'); fg.addColorStop(0.35, 'rgba(27,127,158,.92)'); fg.addColorStop(1, '#0B2545');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(0, h);
    const surf = [];
    for (let x = 0; x <= w; x += 5) { const y = wy(x); surf.push([x, y]); ctx.lineTo(x, y); }
    ctx.lineTo(w, h); ctx.fill();
    ctx.strokeStyle = 'rgba(244,241,232,.75)'; ctx.lineWidth = 2; ctx.beginPath();
    surf.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    // Moutons : petites crêtes blanches quand le vent forcit
    const caps = Math.max(0, Math.min(14, Math.round((X.wind - 22) / 3)));
    if (caps) {
      ctx.fillStyle = 'rgba(244,241,232,.7)';
      for (let i = 0; i < caps; i++) {
        const ph = (t * 0.35 + i * 0.618) % 1, x = ((i * 0.37 + t * 0.02 * (X.dx >= 0 ? 1 : -1)) % 1 + 1) % 1 * w;
        const y = ly + 14 + (i % 5) * 16; if (y > h - 6) continue;
        ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.fillRect(x, y, 6 + (i % 3) * 4, 2); ctx.globalAlpha = 1;
      }
    }
    // Reflet du Soleil sur l'eau et teinte chaude au crépuscule
    const S = this._sun;
    if (S.a > -3 && S.a < 25) {
      const k = Math.max(0, 1 - Math.max(0, S.a) / 25), col = sunColor(S.a);
      const tint = ctx.createLinearGradient(0, ly, 0, h);
      tint.addColorStop(0, `rgba(${col},${0.35 * S.warm})`); tint.addColorStop(0.5, `rgba(${col},${0.1 * S.warm})`); tint.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = tint; ctx.fillRect(0, ly, w, h - ly);
      for (let i = 0; i < 14; i++) {
        const yy = ly + 8 + i * 7; if (yy > h) break;
        const ww = (34 - i * 1.6) * (0.6 + 0.4 * Math.sin(t * 2.2 + i * 1.7)) * (0.5 + k * 0.7);
        ctx.fillStyle = `rgba(${mix(col, [255, 255, 255], 0.3)},${(0.75 - i * 0.045) * k})`;
        ctx.fillRect(S.x - ww / 2 + Math.sin(t * 1.4 + i) * 4, yy, ww, 2.2);
      }
    }
    // Écume là où la mer touche la plage
    const sx = this.shoreX(ly);
    if (sx != null) {
      ctx.fillStyle = 'rgba(244,241,232,.55)';
      for (let i = 0; i < 6; i++) { const r = 2 + ((i * 7 + t * 3) % 5); ctx.beginPath(); ctx.arc(sx + i * 7 - 10 + Math.sin(t * 2 + i) * 3, wy(sx) - 1, r, 0, 7); ctx.fill(); }
    }
    // Reflets
    ctx.fillStyle = 'rgba(244,241,232,.10)';
    for (let i = 0; i < 9; i++) {
      const x = ((i * 0.13 + t * 0.012 * (i % 3 + 1)) % 1) * w, y = ly + 22 + (i % 4) * 18;
      if (y < h - 4) ctx.fillRect(x, y, 26 + (i % 3) * 14, 2);
    }
    // Voilier qui flotte à la hauteur d'eau
    const bx = Math.max((sx ?? 0) + 40, w * 0.58), by = wy(bx) - 1, slope = (wy(bx + 6) - wy(bx - 6)) / 12;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(Math.atan(slope) * 0.8);
    ctx.fillStyle = '#F4F1E8';
    ctx.beginPath(); ctx.moveTo(-18, -4); ctx.lineTo(18, -4); ctx.lineTo(12, 4); ctx.lineTo(-13, 4); ctx.fill();
    ctx.fillStyle = '#FF7A59'; ctx.fillRect(-18, -4, 36, 2.5);
    ctx.fillStyle = '#F4F1E8'; ctx.fillRect(-1, -36, 2, 32);
    ctx.beginPath(); ctx.moveTo(1.5, -34); ctx.lineTo(16, -7); ctx.lineTo(1.5, -7); ctx.fill();
    ctx.fillStyle = 'rgba(244,241,232,.8)'; ctx.beginPath(); ctx.moveTo(-1.5, -30); ctx.lineTo(-13, -7); ctx.lineTo(-1.5, -7); ctx.fill();
    ctx.restore();
    // Pluie, penchée par le vent
    const nDrops = X.rain < 0.08 ? 0 : Math.min(this.drops.length, Math.round(12 + X.rain * 35));
    if (nDrops) {
      const lean = X.dx * Math.min(1, X.wind / 40) * 0.5;
      ctx.strokeStyle = 'rgba(214,228,240,.42)'; ctx.lineWidth = 1.2; ctx.beginPath();
      for (let i = 0; i < nDrops; i++) {
        const [rx, ry, v] = this.drops[i], y = ((ry + t * 0.9 * v) % 1) * h, x = ((rx + lean * y / h) % 1 + 1) % 1 * w;
        ctx.moveTo(x, y); ctx.lineTo(x + lean * 14, y + 14);
      }
      ctx.stroke();
    }
    // Niveaux de pleine et basse mer du jour
    ctx.setLineDash([5, 6]); ctx.lineWidth = 1.5;
    ctx.textAlign = 'left'; ctx.font = '800 10.5px -apple-system, BlinkMacSystemFont, InterVar, system-ui, sans-serif';
    const placed = [];
    for (const m of s.marks || []) {
      const y = this.yOf(fr(m.h));
      ctx.strokeStyle = m.high ? 'rgba(19,196,163,.9)' : 'rgba(255,122,89,.9)';
      ctx.beginPath(); ctx.moveTo(12, y); ctx.lineTo(px - 8, y); ctx.stroke();
      const tw = ctx.measureText(m.label).width + 12;
      let lx = px - 52 - tw;
      // deux étiquettes trop proches en hauteur : on décale la suivante vers la gauche
      for (const q of placed) if (Math.abs(q.y - y) < 20 && lx + tw > q.lx - 6) lx = q.lx - 8 - tw;
      // la pastille météo occupe le coin en bas à droite : l'étiquette passe à sa gauche
      const av = s.avoid; if (av && y + 10 > av.y - 4 && lx + tw > av.x - 6) lx = av.x - 8 - tw;
      lx = Math.max(8, lx); placed.push({ y, lx });
      ctx.setLineDash([]);
      ctx.fillStyle = m.high ? 'rgba(19,196,163,.95)' : 'rgba(255,122,89,.95)';
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(lx, y - 9, tw, 18, 9) : ctx.rect(lx, y - 9, tw, 18); ctx.fill();
      ctx.fillStyle = '#071A33'; ctx.fillText(m.label, lx + 6, y + 4);
      ctx.setLineDash([5, 6]);
    }
    ctx.setLineDash([]);
    // Repère « niveau actuel » sur l'échelle
    ctx.fillStyle = '#FF7A59'; ctx.beginPath(); ctx.moveTo(px + 16, ly); ctx.lineTo(px + 25, ly - 6); ctx.lineTo(px + 25, ly + 6); ctx.fill();
  }
  // Profil de la plage : du haut de l'estran (à gauche) jusque sous la basse mer.
  shore() {
    const { w, h, s } = this;
    const key = [w, h, s.ymin, s.ymax, s.textBottom].join();
    if (this._sh?.key === key) return this._sh;
    const span = s.ymax - s.ymin, top = this.yOf((s.ymax - 0.3 - s.ymin) / span) - 6;
    const x1 = w * 0.62, pts = [];
    for (let x = 0; x <= x1; x += 6) {
      const k = x / x1, y = top + (h - top) * (0.06 + 0.94 * Math.pow(k, 1.25)) + Math.sin(x * 0.09) * 1.6;
      pts.push([x, Math.min(h + 2, y)]);
    }
    const yAt = x => pts[Math.min(pts.length - 1, Math.round(x / 6))][1];
    const rocks = [[w * 0.19, 12, 7], [w * 0.31, 16, 9], [w * 0.43, 11, 6], [w * 0.49, 18, 10]].map(([x, rx, ry]) => [x, yAt(x) + 2, rx, ry]);
    const ripples = [];
    for (let i = 0; i < 18; i++) { const x = (i * 37) % x1; ripples.push([x, yAt(x) + 6 + (i % 4) * 7, 8 + (i % 3) * 4]); }
    this._sh = { key, top, pts, rocks, ripples, x1 };
    return this._sh;
  }
  shoreX(ly) {
    const { pts } = this.shore();
    for (const [x, y] of pts) if (y >= ly + 4) return x;
    return null;
  }
  moon(x, y, r, alpha) {
    const { ctx } = this;
    const e = ((this.s.elong % 360) + 360) % 360, k = Math.cos(e * Math.PI / 180), wax = e < 180;
    ctx.globalAlpha = alpha;
    const halo = ctx.createRadialGradient(x, y, r * 0.8, x, y, r * 3);
    halo.addColorStop(0, `rgba(244,241,232,${0.18 * (1 - k) / 2})`); halo.addColorStop(1, 'rgba(244,241,232,0)');
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(244,241,232,.12)'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.fillStyle = '#F4F1E8'; ctx.beginPath();
    if (wax) ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2, false); else ctx.arc(x, y, r, Math.PI / 2, -Math.PI / 2, false);
    ctx.ellipse(x, y, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, (k > 0) === wax);
    ctx.fill(); ctx.globalAlpha = 1;
  }
}
