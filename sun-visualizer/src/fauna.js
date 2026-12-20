// Oiseaux qui traversent le ciel (vue Champ, de jour) et chant des cigales (Web Audio, sans fichier)
import * as THREE from 'three';

const D2R = Math.PI / 180;

// ---------- Oiseaux ----------
// une aile : triangle articulé au corps (battement par rotation autour de l'axe du corps)
function wingGeo(span, chord, sweep) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([
    0, 0, -chord * 0.5, 0, 0, chord * 0.5, span, 0, sweep,
    0, 0, chord * 0.5, 0, 0, -chord * 0.5, span, 0, sweep,
  ], 3));
  return g;
}

export class Birds {
  constructor(scene) {
    this.group = new THREE.Group();
    this.group.visible = false;
    scene.add(this.group);
    this.mat = new THREE.MeshBasicMaterial({ color: 0x15120f, side: THREE.DoubleSide, fog: true });
    this.matGull = new THREE.MeshBasicMaterial({ color: 0x3a3835, side: THREE.DoubleSide, fog: true });
    this.geo = { L: wingGeo(0.62, 0.32, 0.12), body: new THREE.BoxGeometry(0.12, 0.09, 0.5) };
    this.geoGull = { L: wingGeo(0.95, 0.26, 0.22), body: new THREE.BoxGeometry(0.12, 0.1, 0.55) };
    this.flock = null;
    this.next = 4 + Math.random() * 10; // premier passage assez tôt
    this.enabled = true;
    this.allowed = false;
  }
  // conditions : réglage, vue, décor, jour
  setAllowed(ok) {
    this.allowed = ok;
    if (!ok && this.flock) this._clear();
  }
  get active() { return !!this.flock; }
  _clear() {
    for (const b of this.flock.birds) this.group.remove(b.obj);
    this.flock = null;
    this.group.visible = false;
  }
  _make(gull) {
    const G = gull ? this.geoGull : this.geo, m = gull ? this.matGull : this.mat;
    const o = new THREE.Group();
    o.add(new THREE.Mesh(G.body, m));
    const l = new THREE.Mesh(G.L, m), r = new THREE.Mesh(G.L, m);
    r.scale.x = -1;
    o.add(l, r);
    o.scale.setScalar(1.4);
    return { obj: o, l, r };
  }
  // look : direction actuelle de la caméra (lacet en degrés), pour passer de temps en temps dans le champ
  spawn(yaw, sea, camPos) {
    const n = Math.random() < 0.45 ? 1 : 3 + Math.floor(Math.random() * 6);
    const gull = sea && Math.random() < 0.7;
    const dist = 45 + Math.random() * 70;
    const az = (yaw + (Math.random() - 0.5) * 70) * D2R; // centre du passage, près du regard
    const alt = (6 + Math.random() * 22) * D2R;
    const dir = Math.random() < 0.5 ? 1 : -1;
    const head = az + dir * (Math.PI / 2 + (Math.random() - 0.5) * 0.7); // traverse la vue
    const speed = 6 + Math.random() * 5;
    const half = 85;
    const c = new THREE.Vector3(Math.sin(az) * Math.cos(alt) * dist, Math.sin(alt) * dist, -Math.cos(az) * Math.cos(alt) * dist).add(camPos);
    const v = new THREE.Vector3(Math.sin(head), 0, -Math.cos(head)).multiplyScalar(speed);
    const start = c.clone().addScaledVector(v, -half / speed);
    const birds = [];
    for (let i = 0; i < n; i++) {
      const b = this._make(gull);
      // vol en V approximatif, chacun son rythme
      const row = Math.ceil(i / 2), side = i % 2 ? 1 : -1;
      b.off = new THREE.Vector3(side * row * 1.4 * Math.cos(head), (Math.random() - 0.5) * 0.6, side * row * 1.4 * Math.sin(head)).addScaledVector(v.clone().normalize(), -row * 1.3);
      b.off.add(new THREE.Vector3((Math.random() - 0.5), 0, (Math.random() - 0.5)).multiplyScalar(0.8));
      b.ph = Math.random() * 6.28;
      b.f = (gull ? 3.2 : 6.5) * (0.85 + Math.random() * 0.3);
      b.glide = Math.random() * 10;
      b.obj.rotation.y = -head;
      this.group.add(b.obj);
      birds.push(b);
    }
    this.flock = { birds, start, v, t: 0, life: (2 * half) / speed, gull };
    this.group.visible = true;
  }
  // renvoie true si une image doit être redessinée
  step(dt, yaw, sea, camPos) {
    if (!this.enabled || !this.allowed) { if (this.flock) this._clear(); return false; }
    if (!this.flock) {
      this.next -= dt;
      if (this.next <= 0) { this.spawn(yaw, sea, camPos); this.next = 25 + Math.random() * 45; } else return false;
    }
    const F = this.flock;
    F.t += dt;
    if (F.t > F.life) { this._clear(); return true; }
    const p = F.start.clone().addScaledVector(F.v, F.t);
    for (const b of F.birds) {
      b.obj.position.copy(p).add(b.off);
      b.obj.position.y += Math.sin(F.t * 0.7 + b.ph) * 0.3;
      // battements, entrecoupés de planés
      const gl = Math.sin(F.t * 0.35 + b.glide) > (F.gull ? 0.1 : 0.55);
      const a = gl ? 0.08 : Math.sin(F.t * b.f + b.ph) * 0.65;
      b.l.rotation.z = a;
      b.r.rotation.z = -a;
    }
    return true;
  }
}

// ---------- Cigales ----------
export class Cicadas {
  constructor() {
    this.ctx = null;
    this.on = false;
    this.want = false;
    this.voices = [];
  }
  // à appeler pendant un geste de l'utilisateur (iOS)
  unlock() {
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (navigator.audioSession) { try { navigator.audioSession.type = 'ambient'; } catch (e) { /* facultatif */ } }
        this.ctx = new AC();
        this._build();
        if (!this.want) this.ctx.suspend().catch(() => {});
      }
      if (this.ctx.state === 'suspended' && this.want) this.ctx.resume();
    } catch (e) { this.ctx = null; }
  }
  _build() {
    const c = this.ctx;
    // bruit blanc partagé
    const len = c.sampleRate * 2;
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.master = c.createGain();
    this.master.gain.value = 0;
    this.master.connect(c.destination);
    // trois cigales à des distances et rythmes différents
    const spec = [[5200, 0.9, -0.6, 48], [6100, 0.55, 0.5, 62], [4700, 0.35, 0.05, 41]];
    for (const [f, vol, pan, rate] of spec) {
      const src = c.createBufferSource();
      src.buffer = buf; src.loop = true;
      src.loopStart = Math.random();
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 7;
      const bp2 = c.createBiquadFilter(); bp2.type = 'bandpass'; bp2.frequency.value = f * 1.02; bp2.Q.value = 4;
      // pulsations rapides (cymbales) : un oscillateur module le volume
      const am = c.createGain(); am.gain.value = 0.5;
      const lfo = c.createOscillator(); lfo.type = 'square'; lfo.frequency.value = rate;
      const lg = c.createGain(); lg.gain.value = 0.5;
      lfo.connect(lg).connect(am.gain);
      // phrase : le chant monte, tient, puis s'arrête
      const env = c.createGain(); env.gain.value = 0;
      const pn = c.createStereoPanner ? c.createStereoPanner() : null;
      src.connect(bp).connect(bp2).connect(am).connect(env);
      if (pn) { pn.pan.value = pan; env.connect(pn).connect(this.master); } else env.connect(this.master);
      src.start(); lfo.start();
      this.voices.push({ env, vol: vol * 3.2, next: c.currentTime + Math.random() * 2, lfo, rate });
    }
    this._timer = setInterval(() => this._schedule(), 500);
  }
  _schedule() {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const t = c.currentTime;
    for (const v of this.voices) {
      if (t + 1 < v.next) continue;
      const s = Math.max(t, v.next);
      const up = 0.6 + Math.random() * 1.5, hold = 2 + Math.random() * 7, down = 0.3 + Math.random() * 0.8, rest = 0.5 + Math.random() * 4;
      const g = v.env.gain;
      g.cancelScheduledValues(s);
      g.setValueAtTime(0, s);
      g.linearRampToValueAtTime(v.vol, s + up);
      g.setValueAtTime(v.vol * (0.85 + Math.random() * 0.15), s + up + hold);
      g.linearRampToValueAtTime(0, s + up + hold + down);
      v.lfo.frequency.setValueAtTime(v.rate * (0.92 + Math.random() * 0.16), s);
      v.next = s + up + hold + down + rest;
    }
  }
  // active ou coupe le chant (fondu doux)
  set(want) {
    this.want = want;
    const c = this.ctx;
    if (!c) return;
    if (want && c.state === 'suspended') c.resume().catch(() => {});
    if (want === this.on) return;
    this.on = want;
    const g = this.master.gain, t = c.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(want ? 0.12 : 0, t + 1.5);
    clearTimeout(this._sus);
    if (!want) this._sus = setTimeout(() => { if (!this.want && c.state === 'running') c.suspend(); }, 1800);
  }
}
