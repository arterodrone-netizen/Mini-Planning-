// Bandeau animé : le ciel réel du moment (jour, crépuscule, nuit, Lune) et la mer à sa vraie hauteur.
import { reduced } from './ui.js';

const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;
const SKY = {
  night: [[5, 16, 38], [11, 37, 69]],
  dusk: [[24, 38, 82], [232, 128, 104]],
  day: [[22, 92, 140], [120, 196, 214]],
};

export class Hero {
  constructor(canvas) {
    this.c = canvas; this.ctx = canvas.getContext('2d');
    this.level = null; this.target = 0.5;
    this.s = { ymin: 0, ymax: 8, h: 4, sunAlt: 20, elong: 90, rising: true, marks: [] };
    this.stars = Array.from({ length: 70 }, () => [Math.random(), Math.random() * 0.55, Math.random() * 1.2 + 0.3, Math.random() * 6]);
    this.t0 = performance.now();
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
  yOf(frac) { const top = this.h * 0.34, bot = this.h * 0.97; return bot - frac * (bot - top); }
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
    const t = (now - this.t0) / 1000;
    if (this.level == null) this.level = this.target;
    this.level += (this.target - this.level) * 0.08;
    // Ciel
    const a = s.sunAlt;
    let top, bot, night;
    if (a < -8) { [top, bot] = SKY.night; night = 1; }
    else if (a < 0) { const k = (a + 8) / 8; top = mix(SKY.night[0], SKY.dusk[0], k); bot = mix(SKY.night[1], SKY.dusk[1], k); night = 1 - k; }
    else if (a < 10) { const k = a / 10; top = mix(SKY.dusk[0], SKY.day[0], k); bot = mix(SKY.dusk[1], SKY.day[1], k); night = 0; }
    else { [top, bot] = SKY.day; night = 0; }
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, rgb(top)); g.addColorStop(0.75, rgb(bot)); g.addColorStop(1, rgb(bot));
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    if (night > 0) {
      for (const [x, y, r, ph] of this.stars) {
        ctx.globalAlpha = night * (0.45 + 0.4 * Math.sin(t * 1.3 + ph));
        ctx.fillStyle = '#F4F1E8';
        ctx.beginPath(); ctx.arc(x * w, y * h, r, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      this.moon(w * 0.8, h * 0.2, Math.min(26, h * 0.08), night);
    } else {
      const sx = w * 0.82, sy = h * (0.32 - Math.min(a, 40) / 40 * 0.16);
      const halo = ctx.createRadialGradient(sx, sy, 2, sx, sy, 70);
      halo.addColorStop(0, 'rgba(255,240,200,.85)'); halo.addColorStop(1, 'rgba(255,240,200,0)');
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(sx, sy, 70, 0, 7); ctx.fill();
      ctx.fillStyle = '#FFF4D6'; ctx.beginPath(); ctx.arc(sx, sy, 15, 0, 7); ctx.fill();
    }
    // Graduations
    ctx.font = '600 11px Manrope, system-ui, sans-serif'; ctx.textAlign = 'right';
    const span = s.ymax - s.ymin, step = span > 7 ? 2 : 1;
    for (let v = Math.ceil(s.ymin); v <= s.ymax; v += step) {
      const y = this.yOf((v - s.ymin) / span);
      ctx.fillStyle = 'rgba(244,241,232,.55)'; ctx.fillRect(w - 16, y, 10, 1.5);
      ctx.fillText(v + ' m', w - 21, y + 4);
    }
    // Mer
    const ly = this.yOf(this.level);
    const layers = [
      { c: 'rgba(27,127,158,.55)', amp: 5, k: 0.018, sp: 0.55, dy: -7 },
      { c: 'rgba(19,196,163,.55)', amp: 4, k: 0.026, sp: -0.8, dy: -2 },
    ];
    for (const L of layers) {
      ctx.fillStyle = L.c; ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 6) ctx.lineTo(x, ly + L.dy + Math.sin(x * L.k + t * L.sp * 2) * L.amp + Math.sin(x * L.k * 2.3 - t * 0.7) * L.amp * 0.4);
      ctx.lineTo(w, h); ctx.fill();
    }
    const fg = ctx.createLinearGradient(0, ly, 0, h);
    fg.addColorStop(0, '#13C4A3'); fg.addColorStop(0.35, '#1B7F9E'); fg.addColorStop(1, '#0B2545');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(0, h);
    const surf = [];
    for (let x = 0; x <= w; x += 5) { const y = ly + 4 + Math.sin(x * 0.021 - t * 1.6) * 3.5 + Math.sin(x * 0.047 + t) * 1.5; surf.push([x, y]); ctx.lineTo(x, y); }
    ctx.lineTo(w, h); ctx.fill();
    ctx.strokeStyle = 'rgba(244,241,232,.75)'; ctx.lineWidth = 2; ctx.beginPath();
    surf.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    // Reflets
    ctx.fillStyle = 'rgba(244,241,232,.10)';
    for (let i = 0; i < 9; i++) {
      const x = ((i * 0.13 + t * 0.012 * (i % 3 + 1)) % 1) * w, y = ly + 22 + (i % 4) * 18;
      if (y < h - 4) ctx.fillRect(x, y, 26 + (i % 3) * 14, 2);
    }
    // Repère « niveau actuel » sur l'échelle
    ctx.fillStyle = '#FF7A59'; ctx.beginPath(); ctx.moveTo(w - 4, ly); ctx.lineTo(w - 12, ly - 5); ctx.lineTo(w - 12, ly + 5); ctx.fill();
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
