// Vue « Système solaire » : le Soleil au centre, les planètes sur des orbites également espacées,
// vues du dessus (pôle nord de l'écliptique) ; on peut basculer, tourner et zoomer (gestes, inertie).
// Touche une planète : sa petite fiche. Une barre de temps sur 12 ans.
import { PLANETS, helio, visiblePlanets } from './planets.js';
import { moonEcliptic } from './moon.js';
import { tzOffsetMinutes, directionName } from './astro.js';

const MONTHS_SHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const DAY = 86400000;
const SPEEDS = [{ label: '1 sem./s', d: 7 }, { label: '1 mois/s', d: 30.44 }, { label: '6 mois/s', d: 182.6 }, { label: '2 ans/s', d: 730.5 }];

export function initSolar({ getPlace, onExit }) {
  const $ = (s) => document.querySelector(s);
  const view = $('#sysView'), cv = $('#sysCanvas'), g = cv.getContext('2d');
  const top = $('#sysTop'), panel = $('#sysPanel'), track = $('#sysTrack'), thumb = $('#sysThumb');
  const trackBg = $('#sysTrackBg'), tg = trackBg.getContext('2d');
  const nowY = new Date().getFullYear();
  const t0 = Date.UTC(nowY - 6, 0, 1), t1 = Date.UTC(nowY + 6, 0, 1);
  const S = { on: false, t: Date.now(), playing: false, speed: 1, dirty: true, visKey: '', visT: 0, W: 0, H: 0, dpr: 1, bg: null, visible: new Set() };

  // ---- heure locale du lieu ----
  const offMin = (t) => { const p = getPlace(); return p.tz ? tzOffsetMinutes(p.tz, t) : Math.round(p.lon / 15) * 60; };
  const localDate = (t) => { const d = new Date(t + offMin(t) * 60000); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() }; };

  // ---- barre de temps « univers » ----
  function drawTrack() {
    const w = track.clientWidth, h = track.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    trackBg.width = Math.round(w * dpr); trackBg.height = Math.round(h * dpr);
    tg.setTransform(dpr, 0, 0, dpr, 0, 0);
    const lg = tg.createLinearGradient(0, 0, w, 0);
    lg.addColorStop(0, '#0a1030'); lg.addColorStop(0.35, '#17123d'); lg.addColorStop(0.6, '#0d1838'); lg.addColorStop(1, '#1a0f33');
    tg.fillStyle = lg; tg.fillRect(0, 0, w, h);
    // nébuleuses très légères
    let s = 11;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 5; i++) {
      const x = rnd() * w, y = rnd() * h, r = 20 + rnd() * 40;
      const ng = tg.createRadialGradient(x, y, 0, x, y, r);
      const c = i % 2 ? '120,80,200' : '60,110,210';
      ng.addColorStop(0, `rgba(${c},.28)`); ng.addColorStop(1, `rgba(${c},0)`);
      tg.fillStyle = ng; tg.fillRect(0, 0, w, h);
    }
    // étoiles
    const n = Math.round(w * 0.9);
    for (let i = 0; i < n; i++) {
      const x = rnd() * w, y = rnd() * h, big = rnd() < 0.06;
      tg.fillStyle = `rgba(255,255,255,${(big ? 0.75 : 0.25) + rnd() * 0.35})`;
      tg.beginPath(); tg.arc(x, y, big ? 0.9 + rnd() * 0.5 : 0.35 + rnd() * 0.35, 0, 7); tg.fill();
    }
    // années : traits fins ; aujourd'hui : petit trait doré
    for (let y = nowY - 6; y <= nowY + 6; y++) {
      const x = ((Date.UTC(y, 0, 1) - t0) / (t1 - t0)) * w;
      tg.fillStyle = 'rgba(255,255,255,.18)'; tg.fillRect(x - 0.5, 0, 1, y % 2 ? h * 0.25 : h * 0.45);
    }
    const xn = ((Date.now() - t0) / (t1 - t0)) * w;
    tg.fillStyle = '#ffd27a'; tg.fillRect(xn - 1, 0, 2, h);
    // repères des années sous la barre
    const ticks = $('#sysTicks');
    let html = '';
    for (let y = nowY - 4; y <= nowY + 4; y += 2) {
      const f = (Date.UTC(y, 0, 1) - t0) / (t1 - t0);
      html += `<span style="left:${(f * 100).toFixed(2)}%">${y}</span>`;
    }
    ticks.innerHTML = html;
  }
  function placeThumb() {
    const f = (S.t - t0) / (t1 - t0);
    thumb.style.left = (Math.max(0, Math.min(1, f)) * 100).toFixed(3) + '%';
  }
  const setT = (t) => { S.t = Math.max(t0, Math.min(t1, t)); S.dirty = true; };
  {
    let drag = null;
    const at = (e) => { const r = track.getBoundingClientRect(); return t0 + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (t1 - t0); };
    track.addEventListener('pointerdown', (e) => {
      drag = e.pointerId;
      try { track.setPointerCapture(e.pointerId); } catch (_) {}
      thumb.classList.add('drag');
      setT(at(e));
    });
    track.addEventListener('pointermove', (e) => { if (drag === e.pointerId) setT(at(e)); });
    const end = (e) => { if (drag !== e.pointerId) return; drag = null; thumb.classList.remove('drag'); S.visT = 0; S.dirty = true; };
    track.addEventListener('pointerup', end);
    track.addEventListener('pointercancel', end);
  }

  // ---- lecture ----
  const playBtn = $('#sysPlay'), speedBtn = $('#sysSpeed');
  function setPlaying(p) {
    S.playing = p;
    playBtn.classList.toggle('playing', p);
    playBtn.setAttribute('aria-label', p ? 'Pause' : 'Lecture');
    if (!p) { S.visT = 0; S.dirty = true; }
  }
  playBtn.onclick = () => {
    if (!cal.hidden) closeCal();
    if (!S.playing && S.t >= t1 - DAY) setT(t0); // au bout : on repart du début
    setPlaying(!S.playing);
  };
  speedBtn.onclick = () => { S.speed = (S.speed + 1) % SPEEDS.length; speedBtn.textContent = SPEEDS[S.speed].label; };
  speedBtn.textContent = SPEEDS[S.speed].label;
  // ---- calendrier : choisir précisément un jour ----
  const cal = $('#sysCal');
  const C = { y: nowY, m: 1 };
  const yMin = nowY - 6, yMax = nowY + 5;
  const WD = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const MONTHS_CAP = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];
  function renderCal() {
    const sel = localDate(S.t), today = localDate(Date.now());
    $('#calYear').textContent = C.y;
    $('#calPrevY').disabled = C.y <= yMin;
    $('#calNextY').disabled = C.y >= yMax;
    $('#calMonths').innerHTML = MONTHS_CAP.map((n, i) => `<button data-m="${i + 1}" class="${i + 1 === C.m ? 'on' : ''}">${n}</button>`).join('');
    const first = (new Date(Date.UTC(C.y, C.m - 1, 1)).getUTCDay() + 6) % 7; // lundi = 0
    const n = new Date(Date.UTC(C.y, C.m, 0)).getUTCDate();
    let h = WD.map((d) => `<span>${d}</span>`).join('') + '<span></span>'.repeat(first);
    for (let d = 1; d <= n; d++) {
      const on = sel.y === C.y && sel.m === C.m && sel.d === d, td = today.y === C.y && today.m === C.m && today.d === d;
      h += `<button data-d="${d}" class="${on ? 'on' : ''}${td ? ' today' : ''}">${d}</button>`;
    }
    $('#calDays').innerHTML = h;
  }
  function openCal() {
    setPlaying(false);
    const ld = localDate(S.t);
    C.y = Math.max(yMin, Math.min(yMax, ld.y)); C.m = ld.m;
    renderCal();
    if (innerWidth <= innerHeight) cal.style.bottom = (innerHeight - panel.offsetTop + 10) + 'px';
    else cal.style.bottom = '';
    cal.hidden = false;
    requestAnimationFrame(() => cal.classList.add('show'));
  }
  function closeCal() {
    cal.classList.remove('show');
    setTimeout(() => { if (!cal.classList.contains('show')) cal.hidden = true; }, 220);
  }
  // le jour choisi, à midi heure locale
  const pick = (y, m, d) => { const u = Date.UTC(y, m - 1, d, 12); setT(u - offMin(u) * 60000); };
  $('#sysDate').onclick = () => (cal.hidden || !cal.classList.contains('show') ? openCal() : closeCal());
  $('#calClose').onclick = closeCal;
  $('#calPrevY').onclick = () => { if (C.y > yMin) { C.y--; renderCal(); } };
  $('#calNextY').onclick = () => { if (C.y < yMax) { C.y++; renderCal(); } };
  $('#calMonths').onclick = (e) => { const b = e.target.closest('button'); if (b) { C.m = +b.dataset.m; renderCal(); } };
  $('#calDays').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; pick(C.y, C.m, +b.dataset.d); renderCal(); setTimeout(closeCal, 120); };
  $('#calToday').onclick = () => { setT(Date.now()); closeCal(); };
  $('#sysClose').onclick = () => onExit();
  // réglage fin : un appui = un jour ; en restant appuyé, les jours défilent doucement puis un peu plus vite
  for (const [id, dir] of [['#sysPrev', -1], ['#sysNext', 1]]) {
    const b = $(id);
    let timer = 0, t0h = 0;
    const step = () => setT(S.t + dir * DAY);
    const stop = () => { clearTimeout(timer); timer = 0; b.classList.remove('hold'); };
    const loop = () => {
      step();
      const held = performance.now() - t0h;
      timer = setTimeout(loop, held > 2500 ? 45 : held > 1200 ? 90 : 160);
    };
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      try { b.setPointerCapture(e.pointerId); } catch (_) {}
      setPlaying(false);
      stop();
      b.classList.add('hold');
      t0h = performance.now();
      step();
      timer = setTimeout(loop, 450);
    });
    b.addEventListener('pointerup', stop);
    b.addEventListener('pointercancel', stop);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  // ---- planètes visibles cette nuit-là, depuis le lieu choisi ----
  function updateVisible(force) {
    const ld = localDate(S.t);
    const p = getPlace();
    const key = ld.y + '-' + ld.m + '-' + ld.d + '|' + p.lat + ',' + p.lon;
    const now = performance.now();
    if (key === S.visKey) return;
    if (!force && now - S.visT < 180) return; // pendant la lecture : quelques fois par seconde suffisent
    S.visKey = key; S.visT = now;
    const res = visiblePlanets(ld.y, ld.m, ld.d, p);
    S.visible = new Set(res.list.map((x) => x.id));
    S.visList = res.list;
    $('#sysWhere').textContent = `à l’œil nu, la nuit du ${ld.d} ${MONTHS_SHORT[ld.m - 1]} ${ld.y} · ${p.name || 'lieu choisi'}`;
    const ul = $('#sysList');
    if (res.noNight) ul.innerHTML = '<li class="none">Pas de nuit noire ce jour-là à cet endroit</li>';
    else if (!res.list.length) ul.innerHTML = '<li class="none">Aucune planète visible cette nuit-là</li>';
    else ul.innerHTML = res.list.map((x) => `<li><i style="background:${x.color}"></i><b>${x.name}</b><span>${x.when} · ${directionName(x.az).toLowerCase()}</span><em>${x.single ? 'vers ' + x.from : x.from + '–' + x.to}</em></li>`).join('');
  }

  // ---- dessin ----
  function resize() {
    const W = window.innerWidth, H = window.innerHeight, dpr = Math.min(3, window.devicePixelRatio || 1);
    if (W === S.W && H === S.H && dpr === S.dpr) return;
    S.W = W; S.H = H; S.dpr = dpr;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    // fond étoilé, calculé une fois
    const bg = document.createElement('canvas');
    bg.width = cv.width; bg.height = cv.height;
    const b = bg.getContext('2d');
    b.setTransform(dpr, 0, 0, dpr, 0, 0);
    b.fillStyle = '#03050b'; b.fillRect(0, 0, W, H);
    let s = 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const n = Math.round((W * H) / 900);
    for (let i = 0; i < n; i++) {
      b.fillStyle = `rgba(255,255,255,${0.12 + rnd() * 0.45})`;
      b.beginPath(); b.arc(rnd() * W, rnd() * H, 0.25 + rnd() * 0.7, 0, 7); b.fill();
    }
    S.bg = bg;
    drawTrack();
    // place du système : calculée une fois, comme si la liste était pleine (5 planètes),
    // pour qu'il reste parfaitement immobile quand la liste change de longueur
    const ul = $('#sysList'), keep = ul.innerHTML;
    ul.innerHTML = '<li><i></i><b>Saturne</b><span>x</span><em>00h00</em></li>'.repeat(5);
    const tr = top.getBoundingClientRect(), pr = panel.getBoundingClientRect();
    ul.innerHTML = keep;
    if (pr.right < W * 0.6 && tr.right < W * 0.6) {
      // paysage : les cadres à gauche, le système solaire à droite sur toute la hauteur
      const x0 = Math.max(tr.right, pr.right);
      S.lay = { cx: (x0 + W) / 2, cy: H / 2, rMax: Math.max(60, Math.min((W - x0) / 2 - 22, H / 2 - 14)) };
    } else {
      S.lay = { cx: W / 2, cy: (tr.bottom + pr.top) / 2, rMax: Math.max(60, Math.min(W / 2 - 22, (pr.top - tr.bottom) / 2 - 14)) };
    }
    S.dirty = true;
  }
  const shade = (hex, k) => {
    const n = parseInt(hex.slice(1), 16);
    const f = (v) => Math.round(Math.min(255, k >= 0 ? v + (255 - v) * k : v * (1 + k)));
    return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
  };
  // ---- vue 3D : rotation (az), bascule (tilt), zoom ; inertie ----
  const V = { az: 0, tilt: 0, zoom: 1, vaz: 0, vtilt: 0, anim: null, sel: null, hits: [] };
  const viewChanged = () => Math.abs(((V.az + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI) > 0.02 || V.tilt > 0.02 || Math.abs(V.zoom - 1) > 0.03;
  function proj(X, Y, Z = 0) {
    const { cx, cy, rMax } = S.lay;
    const ca = Math.cos(V.az), sa = Math.sin(V.az), ct = Math.cos(V.tilt), st = Math.sin(V.tilt);
    const X1 = X * ca - Y * sa, Y1 = X * sa + Y * ca;
    const back = Y1 * st - Z * ct; // plus loin de l'œil : plus petit
    const sy = Y1 * ct + Z * st;
    const D = rMax * 3.2 / V.zoom;
    const f = D / Math.max(D * 0.25, D + back);
    return { x: cx + X1 * V.zoom * f, y: cy - sy * V.zoom * f, f, back };
  }
  function draw() {
    const { W, H, dpr } = S;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(S.bg, 0, 0);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const { cx, cy, rMax } = S.lay;
    const k = Math.min(1.25, rMax / 170);
    const sunR = 9 * k, r0 = sunR + 15 * k;
    const R = (i) => r0 + (i * (rMax - r0)) / (PLANETS.length - 1);
    const ang = (p) => Math.atan2(p.y, p.x);
    const zs = Math.pow(V.zoom, 0.6);
    // orbites
    g.lineWidth = 1;
    PLANETS.forEach((p, i) => {
      g.strokeStyle = V.sel === p.id ? 'rgba(255,210,122,.55)' : p.id === 'earth' ? 'rgba(110,160,255,.28)' : 'rgba(160,180,230,.15)';
      g.beginPath();
      for (let j = 0; j <= 120; j++) { const a = (j / 120) * Math.PI * 2, q = proj(R(i) * Math.cos(a), R(i) * Math.sin(a)); if (j) g.lineTo(q.x, q.y); else g.moveTo(q.x, q.y); }
      g.stroke();
    });
    // traînées : le chemin parcouru ces derniers mois
    const pos = PLANETS.map((p) => helio(p.id, S.t));
    PLANETS.forEach((p, i) => {
      const period = 365.25 * Math.pow(Math.hypot(pos[i].x, pos[i].y), 1.5);
      const span = Math.min(150, period * 0.45) * DAY, N = 28;
      g.lineWidth = 2 * Math.min(1.2, k);
      g.strokeStyle = p.color;
      let a0 = ang(pos[i]);
      for (let j = 1; j <= N; j++) {
        let a1 = ang(helio(p.id, S.t - (span * j) / N));
        if (a1 > a0) a1 -= Math.PI * 2;
        if (a0 - a1 > Math.PI) break;
        g.globalAlpha = 0.55 * (1 - j / N);
        g.beginPath();
        for (let m = 0; m <= 4; m++) { const a = a0 + (a1 - a0) * (m / 4), q = proj(R(i) * Math.cos(a), R(i) * Math.sin(a)); if (m) g.lineTo(q.x, q.y); else g.moveTo(q.x, q.y); }
        g.stroke();
        a0 = a1;
      }
      g.globalAlpha = 1;
    });
    // corps à dessiner, du plus lointain au plus proche
    const bodies = [{ id: 'sun', q: proj(0, 0) }];
    PLANETS.forEach((p, i) => { const a = ang(pos[i]); bodies.push({ id: p.id, p, i, a, q: proj(R(i) * Math.cos(a), R(i) * Math.sin(a)) }); });
    bodies.sort((u, v) => v.q.back - u.q.back);
    V.hits = [];
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `600 ${Math.round(10.5 + k)}px -apple-system, system-ui, sans-serif`;
    const ring = (x, y, r) => { g.strokeStyle = 'rgba(255,210,122,.95)'; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); };
    for (const B of bodies) {
      const { x, y, f } = B.q;
      if (B.id === 'sun') {
        const sr = sunR * f * zs;
        const halo = g.createRadialGradient(x, y, 0, x, y, sr * 3.4);
        halo.addColorStop(0, 'rgba(255,236,170,.9)'); halo.addColorStop(0.3, 'rgba(255,190,80,.45)'); halo.addColorStop(1, 'rgba(255,150,40,0)');
        g.fillStyle = halo; g.beginPath(); g.arc(x, y, sr * 3.4, 0, 7); g.fill();
        const sg = g.createRadialGradient(x - sr * 0.3, y - sr * 0.3, 0, x, y, sr);
        sg.addColorStop(0, '#fffbe8'); sg.addColorStop(0.6, '#ffd65e'); sg.addColorStop(1, '#ffaa33');
        g.fillStyle = sg; g.beginPath(); g.arc(x, y, sr, 0, 7); g.fill();
        if (V.sel === 'sun') ring(x, y, sr + 6);
        V.hits.push({ id: 'sun', x, y, r: Math.max(22, sr + 8) });
        continue;
      }
      const p = B.p, r = p.size * k * f * zs;
      // lumière : du côté du Soleil, à l'écran
      const sx = bodies.find((u) => u.id === 'sun').q;
      let ux = x - sx.x, uy = y - sx.y; const ul = Math.hypot(ux, uy) || 1; ux /= ul; uy /= ul;
      if (p.id === 'saturn') {
        g.strokeStyle = 'rgba(235,220,170,.75)'; g.lineWidth = 1.6 * k * f * zs;
        g.beginPath(); g.ellipse(x, y, r * 2.1, r * 0.75, -0.45, Math.PI, Math.PI * 2); g.stroke();
      }
      const pg = g.createRadialGradient(x - ux * r * 0.55, y - uy * r * 0.55, r * 0.1, x, y, r * 1.15);
      pg.addColorStop(0, shade(p.color, 0.35)); pg.addColorStop(0.55, p.color); pg.addColorStop(1, shade(p.color, -0.8));
      g.fillStyle = pg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      if (p.id === 'saturn') { g.beginPath(); g.ellipse(x, y, r * 2.1, r * 0.75, -0.45, 0, Math.PI); g.stroke(); }
      if (p.id === 'jupiter') {
        g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip();
        g.fillStyle = 'rgba(150,100,60,.35)'; g.fillRect(x - r, y - r * 0.35, 2 * r, r * 0.22); g.fillRect(x - r, y + r * 0.2, 2 * r, r * 0.18);
        g.restore();
      }
      if (V.sel === p.id) ring(x, y, (p.id === 'saturn' ? r * 2.2 : r) + 6);
      V.hits.push({ id: p.id, x, y, r: Math.max(20, r + 10) });
      if (p.id === 'earth') { // la Lune, toute petite
        const ml = moonEcliptic(S.t).lon * Math.PI / 180, d = (r + 5 * k * zs) / (f * V.zoom);
        const R0 = R(B.i);
        const mq = proj(R0 * Math.cos(B.a) + d * Math.cos(ml), R0 * Math.sin(B.a) + d * Math.sin(ml));
        const mr = 1.5 * Math.max(1, k) * Math.max(1, zs * 0.8);
        g.fillStyle = '#d9d9d9'; g.beginPath(); g.arc(mq.x, mq.y, mr, 0, 7); g.fill();
        if (V.sel === 'moon') ring(mq.x, mq.y, mr + 5);
        V.hits.push({ id: 'moon', x: mq.x, y: mq.y, r: Math.max(12, mr + 6), pri: 1 });
      }
      // nom : vers l'extérieur ; doré si on peut la voir cette nuit-là
      const lo = p.id === 'saturn' ? r * 1.5 + 8 * k : r + 9 * k;
      const tw = g.measureText(p.name).width;
      const clampX = (v) => Math.max(tw / 2 + 6, Math.min(W - tw / 2 - 6, v));
      const want = x + ux * (lo + Math.abs(ux) * tw * 0.35);
      let lx = clampX(want), ly = y + uy * lo;
      if (Math.abs(lx - want) > 2) { lx = clampX(x); ly = y - (p.id === 'saturn' ? r * 1.2 : r) - 9 * k; }
      g.fillStyle = V.sel === p.id ? '#ffd27a' : p.id === 'earth' ? '#8fb8ff' : S.visible.has(p.id) ? '#ffd27a' : 'rgba(255,255,255,.82)';
      g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 4;
      g.fillText(p.name, lx, ly);
      g.shadowBlur = 0;
    }
    const rb = $('#sysReset'), show = viewChanged() || !!V.anim;
    if (show && rb.hidden) {
      // juste au-dessus du système, centré (sous le cadre du haut)
      const tr = top.getBoundingClientRect();
      rb.style.left = cx + 'px';
      rb.style.top = (tr.right > cx - 60 && tr.left < cx + 60 ? tr.bottom + 10 : tr.top) + 'px';
    }
    rb.hidden = !show;
    const ld = localDate(S.t);
    $('#sysDateT').textContent = `${ld.d} ${MONTHS_SHORT[ld.m - 1]} ${ld.y}`;
    const today = localDate(Date.now());
    $('#sysDateS').textContent = ld.y === today.y && ld.m === today.m && ld.d === today.d ? 'Aujourd’hui · touche pour choisir un jour' : 'Touche pour choisir un jour';
    placeThumb();
  }

  // ---- gestes : un doigt tourne et bascule, deux doigts aussi, et pincer zoome ----
  const ptr = new Map();
  let G = null, lastMove = 0, tap = null;
  const TMAX = 1.2;
  cv.addEventListener('pointerdown', (e) => {
    try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
    V.vaz = V.vtilt = 0; V.anim = null;
    tap = ptr.size === 1 ? { x: e.clientX, y: e.clientY, t: performance.now() } : null;
    if (ptr.size === 2) { const [a, b] = [...ptr.values()]; G = { d: Math.hypot(a.x - b.x, a.y - b.y), z: V.zoom, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; }
  });
  cv.addEventListener('pointermove', (e) => {
    const p = ptr.get(e.pointerId);
    if (!p) return;
    const now = performance.now(), dt = Math.max(1, now - lastMove) / 1000;
    let dx = 0, dy = 0;
    if (ptr.size === 1) { dx = e.clientX - p.x; dy = e.clientY - p.y; }
    p.x = e.clientX; p.y = e.clientY;
    if (ptr.size === 2 && G) {
      const [a, b] = [...ptr.values()];
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      dx = mx - G.mx; dy = my - G.my; G.mx = mx; G.my = my;
      V.zoom = Math.max(0.6, Math.min(5, G.z * Math.hypot(a.x - b.x, a.y - b.y) / Math.max(1, G.d)));
    }
    if (ptr.size > 2) return;
    const daz = dx * 0.006, dtl = dy * 0.005;
    V.az += daz; V.tilt = Math.max(0, Math.min(TMAX, V.tilt + dtl));
    // vitesse lissée pour l'inertie
    V.vaz = V.vaz * 0.6 + (daz / dt) * 0.4; V.vtilt = V.vtilt * 0.6 + (dtl / dt) * 0.4;
    lastMove = now;
    if (tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 8) tap = null;
    S.dirty = true;
  });
  const up = (e) => {
    ptr.delete(e.pointerId);
    if (ptr.size < 2) G = null;
    if (performance.now() - lastMove > 80) { V.vaz = V.vtilt = 0; }
    if (e.type === 'pointerup' && tap && ptr.size === 0 && performance.now() - tap.t < 400) {
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      let best = null, bd = 1e9;
      for (const h of V.hits) { const d = Math.hypot(h.x - x, h.y - y) - (h.pri ? 6 : 0); if (d < h.r && d < bd) { bd = d; best = h.id; } }
      if (best) openCard(best); else closeCard();
    }
    tap = null;
  };
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', (e) => { e.preventDefault(); V.zoom = Math.max(0.6, Math.min(5, V.zoom * Math.exp(-e.deltaY * 0.0015))); S.dirty = true; }, { passive: false });
  $('#sysReset').onclick = () => { V.vaz = V.vtilt = 0; const a = ((V.az + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; V.anim = { t0: performance.now(), az: a, tilt: V.tilt, zoom: V.zoom }; S.dirty = true; };
  function stepView(dt) {
    let moving = false;
    if (V.anim) {
      const k = Math.min(1, (performance.now() - V.anim.t0) / 650), e = 1 - Math.pow(1 - k, 3);
      V.az = V.anim.az * (1 - e); V.tilt = V.anim.tilt * (1 - e); V.zoom = V.anim.zoom + (1 - V.anim.zoom) * e;
      if (k >= 1) V.anim = null;
      moving = true;
    } else if (ptr.size === 0 && (Math.abs(V.vaz) > 0.002 || Math.abs(V.vtilt) > 0.002)) {
      V.az += V.vaz * dt; V.tilt = Math.max(0, Math.min(TMAX, V.tilt + V.vtilt * dt));
      const d = Math.exp(-dt * 3.2); V.vaz *= d; V.vtilt *= d;
      moving = true;
    }
    if (moving) S.dirty = true;
  }

  // ---- fiche d'une planète ----
  const INFO = {
    sun: ['Le Soleil', 'Notre étoile : une immense boule de gaz brûlant qui éclaire et chauffe tout le système.', [['Taille', '109 × la Terre'], ['Surface', '5 500 °C'], ['Âge', '4,6 milliards d’années'], ['Rotation', '≈ 25 jours']], 'Il contient à lui seul 99,8 % de toute la matière du système solaire.'],
    mercury: ['Mercure', 'La plus petite planète, et la plus proche du Soleil.', [['Distance au Soleil', '58 millions de km'], ['Taille', '0,38 × la Terre'], ['Une année', '88 jours'], ['Un jour', '176 jours'], ['Lunes', 'aucune']], 'Un jour y dure deux années : le Soleil met 176 jours à revenir au même endroit du ciel.'],
    venus: ['Vénus', 'Une planète rocheuse cachée sous d’épais nuages acides.', [['Distance au Soleil', '108 millions de km'], ['Taille', '0,95 × la Terre'], ['Une année', '225 jours'], ['Un jour', '117 jours'], ['Lunes', 'aucune']], 'La plus chaude des planètes (465 °C), plus que Mercure : et elle tourne à l’envers.'],
    earth: ['La Terre', 'Notre planète, la seule où l’on connaît la vie.', [['Distance au Soleil', '150 millions de km'], ['Taille', '12 742 km de large'], ['Une année', '365,25 jours'], ['Un jour', '24 heures'], ['Lunes', '1']], '71 % de sa surface est couverte d’océans.'],
    moon: ['La Lune', 'Notre satellite naturel, qui nous montre toujours la même face.', [['Distance à la Terre', '384 400 km'], ['Taille', '0,27 × la Terre'], ['Un tour de la Terre', '27,3 jours'], ['Cycle des phases', '29,5 jours']], 'Elle s’éloigne de la Terre d’environ 3,8 cm chaque année.'],
    mars: ['Mars', 'La planète rouge, couverte d’une poussière de rouille.', [['Distance au Soleil', '228 millions de km'], ['Taille', '0,53 × la Terre'], ['Une année', '687 jours'], ['Un jour', '24 h 40'], ['Lunes', '2']], 'On y trouve Olympus Mons, le plus haut volcan connu : 22 km de haut.'],
    jupiter: ['Jupiter', 'La plus grande planète : une géante de gaz.', [['Distance au Soleil', '778 millions de km'], ['Taille', '11 × la Terre'], ['Une année', '11,9 ans'], ['Un jour', '9 h 56'], ['Lunes', '95']], 'Sa Grande Tache rouge est une tempête plus grande que la Terre, qui souffle depuis des siècles.'],
    saturn: ['Saturne', 'La géante aux anneaux de glace et de roche.', [['Distance au Soleil', '1,4 milliard de km'], ['Taille', '9,4 × la Terre'], ['Une année', '29,5 ans'], ['Un jour', '10 h 34'], ['Lunes', '146']], 'Elle est si légère pour sa taille qu’elle flotterait sur l’eau.'],
    uranus: ['Uranus', 'Une géante de glace, couchée sur le côté.', [['Distance au Soleil', '2,9 milliards de km'], ['Taille', '4 × la Terre'], ['Une année', '84 ans'], ['Un jour', '17 h 14'], ['Lunes', '28']], 'Son axe est penché de 98° : elle roule autour du Soleil comme une bille.'],
    neptune: ['Neptune', 'La planète la plus lointaine, d’un bleu profond.', [['Distance au Soleil', '4,5 milliards de km'], ['Taille', '3,9 × la Terre'], ['Une année', '165 ans'], ['Un jour', '16 h 06'], ['Lunes', '16']], 'Les vents les plus rapides du système solaire y soufflent à plus de 2 000 km/h.'],
  };
  const card = $('#sysCard');
  window.__sysHits = () => V.hits.map((h) => { const r = cv.getBoundingClientRect(); return { id: h.id, x: h.x + r.left, y: h.y + r.top }; });
  function openCard(id) {
    const I = INFO[id];
    if (!I) return;
    V.sel = id; S.dirty = true;
    const ld = localDate(S.t);
    let vis;
    if (id === 'earth') vis = 'C’est d’ici que tu regardes le ciel.';
    else if (id === 'sun') vis = 'Ne le regarde jamais directement, même avec des lunettes de soleil.';
    else if (id === 'moon') vis = 'Visible presque toutes les nuits : regarde la vue Lune pour sa phase.';
    else {
      const x = (S.visList || []).find((q) => q.id === id);
      vis = x ? `Visible la nuit du ${ld.d} ${MONTHS_SHORT[ld.m - 1]} : ${x.when}, ${directionName(x.az).toLowerCase()} (${x.single ? 'vers ' + x.from : x.from + '–' + x.to}).` : (PLANETS.find((p) => p.id === id).eye ? `Pas visible à l’œil nu la nuit du ${ld.d} ${MONTHS_SHORT[ld.m - 1]}.` : 'Trop faible pour l’œil nu : il faut un télescope.');
    }
    const col = id === 'sun' ? '#ffd65e' : id === 'moon' ? '#d9d9d9' : PLANETS.find((p) => p.id === id).color;
    card.innerHTML = `<div class="grab"></div><div class="sc-h"><i style="background:${col}"></i><b>${I[0]}</b><button class="sc-x" aria-label="Fermer">✕</button></div><p class="sc-i">${I[1]}</p><div class="sc-n">${I[2].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div><p class="sc-f">${I[3]}</p><p class="sc-v">${vis}</p>`;
    card.style.transform = '';
    card.hidden = false;
    requestAnimationFrame(() => card.classList.add('open'));
  }
  function closeCard() {
    if (card.hidden) return;
    V.sel = null; S.dirty = true;
    card.classList.remove('open'); card.style.transform = '';
    setTimeout(() => { if (!card.classList.contains('open')) card.hidden = true; }, 260);
  }
  card.addEventListener('click', (e) => { if (e.target.closest('.sc-x')) closeCard(); });
  {
    let y0 = null, dy = 0;
    card.addEventListener('pointerdown', (e) => { if (e.target.closest('.sc-x')) return; y0 = e.clientY; dy = 0; card.style.transition = 'none'; try { card.setPointerCapture(e.pointerId); } catch (_) {} });
    card.addEventListener('pointermove', (e) => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); card.style.transform = `translateY(${dy}px)`; });
    const end = () => { if (y0 == null) return; y0 = null; card.style.transition = ''; if (dy > 60) closeCard(); else card.style.transform = ''; };
    card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end);
  }

  return {
    get on() { return S.on; },
    get time() { return S.t; },
    get layout() { return S.lay; },
    localDate,
    enter(t) {
      S.on = true;
      view.hidden = false;
      setPlaying(false);
      setT(t);
      S.visKey = '';
      resize();
      updateVisible(true);
      S.dirty = true;
    },
    exit() {
      S.on = false;
      cal.hidden = true; cal.classList.remove('show');
      card.hidden = true; card.classList.remove('open'); V.sel = null;
      setPlaying(false);
      view.hidden = true;
    },
    resize() { if (S.on) { S.W = 0; resize(); } },
    frame(dt) {
      if (!S.on) return;
      stepView(dt);
      if (S.playing) {
        const t = S.t + dt * SPEEDS[S.speed].d * DAY;
        if (t >= t1) { setT(t1); setPlaying(false); } else setT(t);
      }
      if (S.dirty) {
        S.dirty = false;
        updateVisible(!S.playing);
        draw();
      }
    },
  };
}
