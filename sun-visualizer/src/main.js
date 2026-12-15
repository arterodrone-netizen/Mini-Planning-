// Sun Visualizer : interface et boucle principale
import { SkyScene, displayColor, R } from './scene.js';
import {
  analyseDay, sunHorizontal, localToUtc, tzOffsetMinutes, equToHorizontal,
  phaseName, directionName, fmtMin, fmtDuration,
} from './astro.js';
import { initDrawer, renderDetails, updateChartDot } from './details.js';
import { exposureFor, lighting, skyRadiance } from './atmosphere.js';
import { CONST_NAMES } from './skydata.js';
import { CITIES } from './cities.js';

const $ = (s) => document.querySelector(s);
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MONTHS_SHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const SPEEDS = [{ label: '×1', mps: 6 }, { label: '×5', mps: 30 }, { label: '×20', mps: 120 }];
const STORE = 'sunvisualizer:v1';
const YEAR = new Date().getFullYear();

// ---------- État ----------
const state = {
  place: { name: 'Paris', detail: 'Île-de-France, France', lat: 48.8566, lon: 2.3522, tz: 'Europe/Paris' },
  month: 1, day: 1, minutes: 720,
  view: 'field', stars: true, lines: true, path: true,
  playing: false, speed: 0,
};

function nowInPlace() {
  const now = Date.now();
  const off = state.place.tz ? tzOffsetMinutes(state.place.tz, now) : Math.round(state.place.lon / 15) * 60;
  const d = new Date(now + off * 60000);
  return { month: d.getUTCMonth() + 1, day: d.getUTCDate(), minutes: d.getUTCHours() * 60 + d.getUTCMinutes() };
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) || 'null');
    if (s && s.place && typeof s.place.lat === 'number') {
      Object.assign(state, { place: s.place, view: s.view || 'field', stars: s.stars !== false, lines: s.lines !== false, path: s.path !== false, speed: s.speed || 0 });
    }
  } catch (e) { /* rien */ }
  const n = nowInPlace();
  state.month = n.month; state.day = n.day; state.minutes = n.minutes;
}
function save() {
  try {
    localStorage.setItem(STORE, JSON.stringify({ place: state.place, view: state.view, stars: state.stars, lines: state.lines, path: state.path, speed: state.speed }));
  } catch (e) { /* rien */ }
}

const daysIn = (m) => new Date(Date.UTC(YEAR, m, 0)).getUTCDate();

// ---------- Scène ----------
const canvas = $('#scene');
let sky;
try {
  sky = new SkyScene(canvas);
} catch (e) {
  $('#fatal').hidden = false;
  throw e;
}

let dayInfo = null;
let dirty = true;
let cur = null; // dernier calcul

// Mémoïsation des calculs de ciel (ne dépendent que de la hauteur du Soleil)
const lightCache = new Map();
function skyState(alt) {
  const key = Math.round(alt * 20) / 20;
  let v = lightCache.get(key);
  if (!v) {
    const ex = exposureFor(key);
    v = { exposure: ex.exposure, La: ex.La, light: lighting(key) };
    if (lightCache.size > 4000) lightCache.clear();
    lightCache.set(key, v);
  }
  return v;
}

function limitingMag(alt) {
  return Math.max(-5, Math.min(6.2, -1.5 + (-alt - 3) * 0.6));
}

let prevDayInfo = null;
function recomputeDay() {
  dayInfo = analyseDay(YEAR, state.month, state.day, state.place);
  const pd = new Date(Date.UTC(YEAR, state.month - 1, state.day - 1));
  prevDayInfo = analyseDay(pd.getUTCFullYear(), pd.getUTCMonth() + 1, pd.getUTCDate(), state.place);
  sky.setPath(dayInfo.alts, dayInfo.azs, dayInfo.step);
  buildTrack();
  updateDayStats();
}

function update() {
  const utc = localToUtc(YEAR, state.month, state.day, state.minutes, state.place.tz, Math.round(state.place.lon / 15) * 60);
  const s = sunHorizontal(utc, state.place.lat, state.place.lon);
  const { exposure, La, light } = skyState(s.alt);
  const lim = limitingMag(s.geoAlt);
  sky.setSky({ sunAlt: s.alt, sunAz: s.az, lst: s.lst, lat: state.place.lat, exposure, La, light, limMag: lim, starsOn: state.stars, linesOn: state.lines && state.stars });
  sky.path.visible = state.path;
  sky.hourDots.visible = state.path;
  cur = { ...s, lim };
  updateLive();
  dirty = true;
}

// ---------- Affichage ----------
function fmtDeg(x) {
  return (Math.round(x * 10) / 10).toFixed(1).replace('.', ',') + '°';
}
function updateLive() {
  const m = Math.min(1439, Math.round(state.minutes));
  $('#time').textContent = fmtMin(m);
  $('#timeMini').textContent = fmtMin(m);
  $('#slider').value = m;
  $('#sliderMini').value = m;
  const ph = phaseName(cur.geoAlt);
  $('#phase').textContent = ph;
  $('#phaseDot').dataset.phase = ph;
  $('#alt').textContent = fmtDeg(cur.alt);
  $('#dir').textContent = directionName(cur.az) + ' · ' + Math.round(cur.az) + '°';
  placeThumbs(state.minutes);
  if (scrub) showTip(scrub.t);
  if (dayInfo) {
    const c = trackColors[Math.min(trackColors.length - 1, Math.round(m / 30))];
    if (c) { $('#thumb').style.background = c; $('#thumbMini').style.background = c; }
    updateChartDot(dayInfo, m, cur.alt);
  }
}

function updateDayStats() {
  const d = dayInfo;
  $('#rise').textContent = d.polarDay ? 'Soleil de minuit' : d.polarNight ? 'Nuit polaire' : fmtMin(d.sunrise);
  $('#set').textContent = d.polarDay || d.polarNight ? '—' : fmtMin(d.sunset);
  $('#len').textContent = fmtDuration(d.dayLength);
  $('#noon').textContent = fmtMin(d.noon) + ' · ' + fmtDeg(d.maxAlt);
  $('#dateLabel').textContent = state.day + ' ' + MONTHS_SHORT[state.month - 1];
  $('#placeName').value = state.place.name;
  $('#placeDetail').textContent = state.place.detail || '';
  // repères sur la piste
  const marks = $('#marks');
  marks.innerHTML = '';
  const add = (min, cls, title) => {
    if (min == null) return;
    const el = document.createElement('div');
    el.className = 'mark ' + cls;
    el.style.left = (min / 1439) * 100 + '%';
    el.title = title;
    marks.appendChild(el);
  };
  add(d.sunrise, 'rise', 'Lever');
  add(d.sunset, 'set', 'Coucher');
  add(d.noon, 'noon', 'Midi solaire');
  renderDetails(d, prevDayInfo);
}

// Piste du curseur : couleurs réelles du ciel au fil de la journée
let trackColors = [];
function buildTrack() {
  const stops = [];
  trackColors = [];
  for (let i = 0; i <= 48; i++) {
    const min = Math.min(1439, i * 30);
    const idx = Math.min(dayInfo.alts.length - 1, Math.round(min / dayInfo.step));
    const alt = dayInfo.alts[idx];
    const { exposure, La } = skyState(alt);
    const z = skyRadiance(35, 90, alt, 16, 6);
    const h = skyRadiance(4, 30, alt, 16, 6);
    const c = displayColor([0, 1, 2].map((k) => 0.5 * z[k] + 0.5 * h[k]), exposure, La);
    const css = `rgb(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)})`;
    trackColors.push(css);
    stops.push(`${css} ${((min / 1439) * 100).toFixed(2)}%`);
  }
  $('#track').style.background = `linear-gradient(90deg, ${stops.join(',')})`;
  $('#trackMini').style.background = `linear-gradient(90deg, ${stops.join(',')})`;
}

// ---------- Étiquettes (points cardinaux, heures, constellations) ----------
const labelLayer = $('#labels');
const labelPool = [];
function placeLabels() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  let n = 0;
  const put = (x, y, text, cls) => {
    let el = labelPool[n];
    if (!el) {
      el = document.createElement('div');
      labelLayer.appendChild(el);
      labelPool.push(el);
    }
    el.className = 'lbl ' + cls;
    el.textContent = text;
    el.style.transform = `translate(${(x * w).toFixed(1)}px, ${(y * h).toFixed(1)}px) translate(-50%, -50%)`;
    el.style.display = '';
    n++;
  };
  const card = [['N', 0], ['NE', 45], ['E', 90], ['SE', 135], ['S', 180], ['SO', 225], ['O', 270], ['NO', 315]];
  const field = sky.view === 'field';
  for (const [t, az] of card) {
    const p = field ? sky.skyPointScreen(-0.4, az, 0.9) : sky.skyPointScreen(-2.5, az, 1.06);
    if (p.visible) put(p.x, p.y, t, t.length === 1 ? 'card main' : 'card');
  }
  if (state.path && sky.hourPoints) {
    for (const hp of sky.hourPoints) {
      const p = sky.project(hp.pos.clone().add(sky.sky.position), {});
      const fwd = sky.camera.getWorldDirection(hp.pos.clone());
      const front = hp.pos.clone().add(sky.sky.position).sub(sky.camera.position).dot(fwd) > 0;
      if (front && p.visible && p.x > -0.1 && p.x < 1.1 && p.y > -0.1 && p.y < 1.1) put(p.x, p.y - 0.022, hp.hour + 'h', 'hour');
    }
  }
  if (state.stars && state.lines && cur && cur.lim > 2.2) {
    for (const c of CONST_NAMES) {
      if (c[4] > 2) continue;
      const hz = equToHorizontal(c[2], c[3], cur.lst, state.place.lat);
      if (hz.alt < 4) continue;
      const p = sky.skyPointScreen(hz.alt, hz.az, 0.97);
      if (p.visible && p.x > 0 && p.x < 1 && p.y > 0 && p.y < 1) put(p.x, p.y, c[1], 'const');
    }
  }
  for (let i = n; i < labelPool.length; i++) labelPool[i].style.display = 'none';
  labelLayer.style.setProperty('--constA', cur ? Math.max(0, Math.min(1, (cur.lim - 2.2) / 2)) : 0);
}

// ---------- Contrôles caméra ----------
const pointers = new Map();
let pinchStart = null;
canvas.addEventListener('pointerdown', (e) => {
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    pinchStart = { d: Math.hypot(a.x - b.x, a.y - b.y), fov: sky.look.fov, zoom: sky.orbit.zoom };
  }
  hideHint();
});
canvas.addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX; p.y = e.clientY;
  if (pointers.size === 2 && pinchStart) {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    const k = pinchStart.d / Math.max(d, 1);
    if (sky.view === 'field') sky.look.fov = Math.max(25, Math.min(100, pinchStart.fov * k));
    else sky.orbit.zoom = Math.max(0.45, Math.min(1.6, pinchStart.zoom * k));
  } else if (pointers.size === 1) {
    if (sky.view === 'field') {
      const k = sky.look.fov / canvas.clientHeight;
      sky.look.yaw = (sky.look.yaw - dx * k + 360) % 360;
      sky.look.pitch = Math.max(-15, Math.min(89, sky.look.pitch + dy * k));
    } else {
      sky.orbit.az = (sky.orbit.az + dx * 0.35 + 360) % 360;
      sky.orbit.el = Math.max(3, Math.min(88, sky.orbit.el + dy * 0.3));
    }
  }
  dirty = true;
});
const endPointer = (e) => {
  pointers.delete(e.pointerId);
  if (pointers.size < 2) pinchStart = null;
};
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  const k = Math.exp(e.deltaY * 0.001);
  if (sky.view === 'field') sky.look.fov = Math.max(25, Math.min(100, sky.look.fov * k));
  else sky.orbit.zoom = Math.max(0.45, Math.min(1.6, sky.orbit.zoom * k));
  dirty = true;
}, { passive: false });

function lookAtSun() {
  if (!cur) return;
  if (sky.view === 'field') {
    sky.look.yaw = cur.az;
    sky.look.pitch = Math.max(5, Math.min(30, cur.alt * 0.45));
  } else {
    sky.orbit.az = (cur.az + 180 + 25) % 360;
  }
  dirty = true;
}

function hideHint() {
  const h = $('#hint');
  if (h && !h.hidden) { h.classList.add('gone'); setTimeout(() => (h.hidden = true), 400); }
}

// ---------- Boutons ----------
function setView(v) {
  state.view = v;
  sky.setView(v);
  document.body.dataset.view = v;
  $('#viewField').setAttribute('aria-pressed', v === 'field');
  $('#viewDome').setAttribute('aria-pressed', v === 'dome');
  setPill(v === 'dome' ? 1 : 0, 1);
  save();
  dirty = true;
}
let suppressSegClick = false;
$('#viewField').onclick = () => { if (suppressSegClick) { suppressSegClick = false; return; } setView('field'); };
$('#viewDome').onclick = () => { if (suppressSegClick) { suppressSegClick = false; return; } setView('dome'); };

// ---------- Sélecteur Champ / Dôme qu'on fait glisser ----------
const seg = $('#seg'), pill = $('#segPill'), bField = $('#viewField'), bDome = $('#viewDome');
let pillT = 0;
const INK = [20, 26, 46, 1], SOFT = [255, 255, 255, 0.72];
const mixc = (a, b, t) => `rgba(${a.map((v, i) => (i < 3 ? Math.round(v + (b[i] - v) * t) : (v + (b[i] - v) * t).toFixed(3))).join(',')})`;
function setPill(t, scale) {
  pillT = t;
  const x0 = bField.offsetLeft, x1 = bDome.offsetLeft;
  const w = bField.offsetWidth + (bDome.offsetWidth - bField.offsetWidth) * Math.min(1, Math.max(0, t));
  pill.style.width = w + 'px';
  pill.style.setProperty('--x', (x0 - 3 + (x1 - x0) * t) + 'px');
  pill.style.setProperty('--s', scale);
  const k = Math.min(1, Math.max(0, t));
  bField.style.color = mixc(INK, SOFT, k);
  bDome.style.color = mixc(SOFT, INK, k);
}
{
  let start = null;
  seg.addEventListener('pointerdown', (e) => {
    seg.setPointerCapture(e.pointerId);
    start = { x: e.clientX, t: state.view === 'dome' ? 1 : 0, moved: false, lastX: e.clientX, lastT: performance.now(), v: 0 };
  });
  seg.addEventListener('pointermove', (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    if (!start.moved && Math.abs(dx) < 5) return;
    if (!start.moved) { start.moved = true; seg.classList.add('drag'); }
    const now = performance.now();
    start.v = (e.clientX - start.lastX) / Math.max(1, now - start.lastT);
    start.lastX = e.clientX; start.lastT = now;
    const span = Math.max(1, bDome.offsetLeft - bField.offsetLeft);
    let t = start.t + dx / span;
    if (t < 0) t = t * 0.25; else if (t > 1) t = 1 + (t - 1) * 0.25;
    setPill(t, 1.08);
  });
  const end = (e) => {
    if (!start) return;
    if (!start.moved && e && e.type === 'pointerup') {
      // simple toucher : l'option sous le doigt
      const r = bDome.getBoundingClientRect();
      const v = e.clientX >= r.left ? 'dome' : 'field';
      suppressSegClick = true;
      setTimeout(() => (suppressSegClick = false), 350);
      if (v !== state.view) setView(v);
    } else if (start.moved) {
      seg.classList.remove('drag');
      let target = pillT > 0.5 ? 1 : 0;
      if (start.v > 0.3) target = 1; else if (start.v < -0.3) target = 0;
      suppressSegClick = true;
      setTimeout(() => (suppressSegClick = false), 350);
      const v = target ? 'dome' : 'field';
      if (v !== state.view) setView(v); else setPill(target, 1);
    }
    start = null;
  };
  seg.addEventListener('pointerup', end);
  seg.addEventListener('pointercancel', end);
}
$('#btnSun').onclick = lookAtSun;
function syncToggles() {
  $('#btnStars').setAttribute('aria-pressed', state.stars);
  $('#btnLines').setAttribute('aria-pressed', state.lines);
  $('#btnPath').setAttribute('aria-pressed', state.path);
  $('#btnLines').disabled = !state.stars;
}
$('#btnStars').onclick = () => { state.stars = !state.stars; syncToggles(); save(); update(); };
$('#btnLines').onclick = () => { state.lines = !state.lines; syncToggles(); save(); update(); };
$('#btnPath').onclick = () => { state.path = !state.path; syncToggles(); save(); update(); };

// ---------- Barre du temps (cœur de l'appli) ----------
// Glisser le curseur : précision à la minute quand on va lentement, déplacement rapide quand on va vite,
// réglage fin en montant le doigt au-dessus de la barre. Calculs regroupés une fois par image.
// active l'état :active des boutons sur iPhone
document.addEventListener('touchstart', () => {}, { passive: true });
let needUpdate = false;
function requestUpdate() { needUpdate = true; }
const scrubTip = $('#scrubTip'), scrubTime = $('#scrubTime'), scrubFine = $('#scrubFine');
const tracks = [
  { wrap: $('#trackwrap'), tw: $('#thumbWrap'), pos: $('#tpos'), input: $('#slider'), w: 0, left: 0 },
  { wrap: $('#trackwrapMini'), tw: $('#thumbWrapMini'), pos: $('#tposMini'), input: $('#sliderMini'), w: 0, left: 0 },
];
function measureTracks() {
  for (const t of tracks) { const r = t.tw.getBoundingClientRect(); t.w = r.width; t.left = r.left; }
}
function placeThumbs(m) {
  for (const t of tracks) {
    if (!t.w) measureTracks();
    t.pos.style.transform = 'translate3d(' + ((m / 1439) * t.w).toFixed(2) + 'px,0,0)';
  }
}
let tween = null; // animation douce quand on touche ailleurs que sur le curseur
function tweenTo(target, ms = 260) {
  const from = state.minutes, t0 = performance.now();
  tween = { from, target, t0, ms };
}
function stepTween(now) {
  if (!tween) return;
  const k = Math.min(1, (now - tween.t0) / tween.ms);
  const e = 1 - Math.pow(1 - k, 3);
  state.minutes = tween.from + (tween.target - tween.from) * e;
  needUpdate = true;
  if (k >= 1) {
    state.minutes = Math.round(tween.target);
    tween = null;
    if (!scrub) save();
  }
}
let scrub = null;
const clampM = (m) => Math.max(0, Math.min(1439, m));
function showTip(t) {
  const m = Math.min(1439, Math.round(state.minutes));
  scrubTime.textContent = fmtMin(m);
  const r = t.wrap.getBoundingClientRect();
  const x = t.left + (m / 1439) * t.w;
  const tw = scrubTip.offsetWidth || 70;
  const cx = Math.max(6, Math.min(innerWidth - tw - 6, x - tw / 2));
  scrubTip.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + (Math.min(r.top, scrub ? scrub.fy - 34 : r.top) - scrubTip.offsetHeight - 14).toFixed(1) + 'px,0)';
}
for (const t of tracks) {
  t.wrap.addEventListener('pointerdown', (e) => {
    if (e.button > 0 || scrub) return;
    e.preventDefault();
    measureTracks();
    try { t.wrap.setPointerCapture(e.pointerId); } catch (_) {}
    if (state.playing) togglePlay(false);
    const thumbX = t.left + (state.minutes / 1439) * t.w;
    const onThumb = Math.abs(e.clientX - thumbX) <= 24;
    scrub = { t, id: e.pointerId, x: e.clientX, fy: e.clientY, y0: e.clientY, lt: e.timeStamp, v: 0, fine: 1, moved: false };
    t.tw.classList.add('holding');
    if (!onThumb) {
      // on touche ailleurs : le curseur glisse en douceur jusqu'au doigt
      tweenTo(clampM(((e.clientX - t.left) / t.w) * 1439));
    } else tween = null;
    scrubFine.textContent = '';
    showTip(t);
    scrubTip.classList.add('on');
  });
  t.wrap.addEventListener('pointermove', (e) => {
    if (!scrub || scrub.id !== e.pointerId) return;
    const dx = e.clientX - scrub.x;
    const dt = Math.max(1, e.timeStamp - scrub.lt);
    scrub.x = e.clientX; scrub.lt = e.timeStamp;
    if (e.clientY !== scrub.fy) { scrub.fy = e.clientY; needUpdate = true; }
    if (!dx && !scrub.moved) return;
    scrub.moved = true;
    if (tween) { state.minutes = tween.target; tween = null; }
    // vitesse lissée (px/ms)
    scrub.v = scrub.v * 0.6 + (Math.abs(dx) / dt) * 0.4;
    // réglage fin : doigt monté au-dessus de la barre
    const up = scrub.y0 - e.clientY;
    const fine = up > 120 ? 0.25 : up > 55 ? 0.5 : 1;
    if (fine !== scrub.fine) {
      scrub.fine = fine;
      scrubFine.textContent = fine === 1 ? '' : fine === 0.5 ? 'Réglage fin ×½' : 'Réglage très fin ×¼';
    }
    const full = 1439 / t.w; // minutes par pixel en suivi direct
    // lent → 1 min/px ; rapide → suit le doigt
    const f = Math.max(0, Math.min(1, (scrub.v - 0.08) / 0.5));
    const gain = (Math.min(1, full) + (full - Math.min(1, full)) * f) * fine;
    let m = state.minutes + dx * gain;
    if (fine === 1 && f > 0) {
      // en mouvement rapide, le curseur se recale sous le doigt
      const abs = clampM(((e.clientX - t.left) / t.w) * 1439);
      m += (abs - m) * 0.25 * f;
    }
    // bords : le doigt au-delà de la barre amène au bout
    if (e.clientX <= t.left) m = Math.min(m, 0);
    if (e.clientX >= t.left + t.w) m = Math.max(m, 1439);
    state.minutes = clampM(m);
    needUpdate = true;
  });
  const end = (e) => {
    if (!scrub || scrub.id !== e.pointerId) return;
    t.tw.classList.remove('holding');
    scrubTip.classList.remove('on');
    scrub = null;
    if (tween) return; // l'animation finit et arrondit à la minute
    state.minutes = Math.round(state.minutes);
    needUpdate = true;
    save();
  };
  t.wrap.addEventListener('pointerup', end);
  t.wrap.addEventListener('pointercancel', end);
  t.wrap.addEventListener('lostpointercapture', end);
  // clavier / lecteurs d'écran : le champ natif reste utilisable
  t.input.addEventListener('input', () => {
    state.minutes = +t.input.value;
    if (state.playing) togglePlay(false);
    update();
  });
}
function togglePlay(force) {
  state.playing = typeof force === 'boolean' ? force : !state.playing;
  for (const b of [$('#btnPlay'), $('#btnPlayMini')]) {
    b.classList.toggle('playing', state.playing);
    b.setAttribute('aria-label', state.playing ? 'Pause' : 'Lecture');
  }
  lastT = performance.now();
}
$('#btnPlay').onclick = () => togglePlay();
$('#btnPlayMini').onclick = () => togglePlay();
function syncSpeed() { $('#btnSpeed').textContent = SPEEDS[state.speed].label; }
$('#btnSpeed').onclick = () => { state.speed = (state.speed + 1) % SPEEDS.length; syncSpeed(); save(); };

// ---------- Date ----------
const sheet = $('#dateSheet');
function openDate() {
  clearTimeout(closeTimer);
  renderDateSheet();
  sheet.hidden = false;
  requestAnimationFrame(() => sheet.classList.add('open'));
}
let closeTimer = 0;
function closeDate() {
  const sh = $('.sheet');
  sh.style.transform = '';
  sh.style.transition = '';
  sheet.classList.remove('open');
  sheet.style.background = '';
  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => (sheet.hidden = true), 260);
}
// poignée du calendrier : un appui ferme, un glissé vers le bas suit le doigt
{
  const sh = $('.sheet');
  let d = null;
  const startDrag = (e) => {
    if (e.button > 0 || e.target.closest('button:not(.grab)')) return;
    d = { id: e.pointerId, y0: e.clientY, y: e.clientY, t: e.timeStamp, v: 0, moved: false, el: e.currentTarget };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
  };
  const move = (e) => {
    if (!d || d.id !== e.pointerId) return;
    const dt = Math.max(1, e.timeStamp - d.t);
    d.v = d.v * 0.5 + ((e.clientY - d.y) / dt) * 0.5;
    d.y = e.clientY; d.t = e.timeStamp;
    let off = e.clientY - d.y0;
    if (Math.abs(off) > 4) d.moved = true;
    if (!d.moved) return;
    off = off < 0 ? off * 0.2 : off; // petite résistance vers le haut
    sh.classList.add('dragging');
    sh.style.transform = 'translate3d(0,' + off + 'px,0)';
    const k = Math.max(0, 1 - Math.max(0, off) / sh.offsetHeight);
    sheet.style.background = 'rgba(5,8,16,' + (0.45 * k).toFixed(3) + ')';
  };
  const end = (e) => {
    if (!d || d.id !== e.pointerId) return;
    const off = e.clientY - d.y0, tap = !d.moved, grab = d.el.classList.contains('grab');
    const v = d.v;
    d = null;
    sh.classList.remove('dragging');
    if ((tap && grab) || off > Math.min(120, sh.offsetHeight * 0.3) || (off > 10 && v > 0.5)) {
      closeDate();
    } else {
      sh.style.transform = '';
      sheet.style.background = '';
    }
  };
  for (const el of [$('#sheetGrab'), $('.sheet header')]) {
    el.addEventListener('pointerdown', startDrag);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }
}
// bouton date : tout le bloc s'enfonce, quel que soit l'endroit touché
{
  const box = $('.datebox');
  let tm = 0;
  box.addEventListener('pointerdown', () => { clearTimeout(tm); box.classList.add('press'); });
  const off = () => { clearTimeout(tm); tm = setTimeout(() => box.classList.remove('press'), 80); };
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) box.addEventListener(ev, off);
}
$('#btnDate').onclick = openDate;
$('#sheetClose').onclick = closeDate;
sheet.addEventListener('click', (e) => { if (e.target === sheet) closeDate(); });

function setDate(m, d, keepClose) {
  state.month = m;
  state.day = Math.min(d, daysIn(m));
  recomputeDay();
  update();
  if (!keepClose) renderDateSheet();
}
function renderDateSheet() {
  const months = $('#months');
  months.innerHTML = '';
  MONTHS.forEach((name, i) => {
    const b = document.createElement('button');
    b.className = 'chip' + (i + 1 === state.month ? ' on' : '');
    b.textContent = name.charAt(0).toUpperCase() + name.slice(1);
    b.onclick = () => setDate(i + 1, state.day);
    months.appendChild(b);
  });
  const days = $('#days');
  days.innerHTML = '';
  const n = daysIn(state.month);
  for (let d = 1; d <= n; d++) {
    const b = document.createElement('button');
    b.className = 'day' + (d === state.day ? ' on' : '');
    b.textContent = d;
    b.onclick = () => setDate(state.month, d);
    days.appendChild(b);
  }
  $('#sheetTitle').textContent = state.day + ' ' + MONTHS[state.month - 1];
}
document.querySelectorAll('[data-date]').forEach((b) => {
  b.onclick = () => {
    const [m, d] = b.dataset.date.split('-').map(Number);
    setDate(m, d);
  };
});
$('#btnNow').onclick = () => {
  const n = nowInPlace();
  state.minutes = n.minutes;
  setDate(n.month, n.day);
  closeDate();
};
$('#prevDay').onclick = () => stepDay(-1);
$('#nextDay').onclick = () => stepDay(1);
function stepDay(k) {
  const t = new Date(Date.UTC(YEAR, state.month - 1, state.day + k));
  if (t.getUTCFullYear() !== YEAR) t.setUTCFullYear(YEAR);
  setDate(t.getUTCMonth() + 1, t.getUTCDate(), true);
  if (!sheet.hidden) renderDateSheet();
}

// ---------- Recherche de ville ----------
const input = $('#placeName');
const results = $('#results');
let searchTimer = null, searchAbort = null;
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

input.addEventListener('focus', () => {
  // champ vidé, prêt à écrire (pas de sélection bleue)
  input.value = '';
  renderPauseUntil = performance.now() + 420;
  document.body.classList.add('searching');
});
{
  const box = $('.search');
  const off = () => setTimeout(() => box.classList.remove('pressed'), 90);
  box.addEventListener('pointerdown', () => box.classList.add('pressed'));
  box.addEventListener('pointerup', off);
  box.addEventListener('pointercancel', off);
  box.addEventListener('pointerleave', off);
}
input.addEventListener('blur', () => {
  setTimeout(() => {
    renderPauseUntil = performance.now() + 420;
    document.body.classList.remove('searching');
    results.hidden = true;
    if (!input.value.trim()) input.value = state.place.name;
  }, 180);
});
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const first = results.querySelector('button');
    if (first) first.click();
  } else if (e.key === 'Escape') input.blur();
});
input.addEventListener('input', () => {
  const q = input.value.trim();
  clearTimeout(searchTimer);
  if (q.length < 2) { results.hidden = true; return; }
  const local = CITIES.filter((c) => norm(c.name).startsWith(norm(q))).slice(0, 4);
  showResults(local, true);
  searchTimer = setTimeout(() => remoteSearch(q, local), 300);
});

async function remoteSearch(q, local) {
  if (searchAbort) searchAbort.abort();
  searchAbort = new AbortController();
  try {
    const url = 'https://geocoding-api.open-meteo.com/v1/search?count=8&language=fr&format=json&name=' + encodeURIComponent(q);
    const r = await fetch(url, { signal: searchAbort.signal });
    const j = await r.json();
    const list = (j.results || []).map((x) => ({
      name: x.name,
      detail: [x.admin1, x.country].filter(Boolean).join(', '),
      lat: x.latitude, lon: x.longitude, tz: x.timezone,
    }));
    const seen = new Set();
    const merged = [...local, ...list].filter((c) => {
      const k = c.name + '|' + Math.round(c.lat * 10) + '|' + Math.round(c.lon * 10);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    showResults(merged, false);
  } catch (e) {
    if (e.name !== 'AbortError') showResults(local, false, 'Recherche en ligne impossible (connexion ?)');
  }
}

function showResults(list, pending, error) {
  results.innerHTML = '';
  if (!list.length && !pending) {
    const d = document.createElement('div');
    d.className = 'empty';
    d.textContent = error || 'Aucun lieu trouvé';
    results.appendChild(d);
  }
  for (const c of list) {
    const b = document.createElement('button');
    b.innerHTML = `<b></b><span></span><small></small>`;
    b.querySelector('b').textContent = c.name;
    b.querySelector('span').textContent = c.detail || '';
    b.querySelector('small').textContent = `${Math.abs(c.lat).toFixed(2)}°${c.lat >= 0 ? 'N' : 'S'} ${Math.abs(c.lon).toFixed(2)}°${c.lon >= 0 ? 'E' : 'O'}`;
    b.onmousedown = (e) => e.preventDefault();
    b.onclick = () => choosePlace(c);
    results.appendChild(b);
  }
  if (error && list.length) {
    const d = document.createElement('div');
    d.className = 'empty';
    d.textContent = error;
    results.appendChild(d);
  }
  results.hidden = false;
}

function choosePlace(c) {
  state.place = { name: c.name, detail: c.detail || '', lat: c.lat, lon: c.lon, tz: c.tz || null };
  save();
  input.value = c.name;
  results.hidden = true;
  input.blur();
  recomputeDay();
  update();
  if (sky.view === 'dome') defaultOrbit();
  if (dayInfo.polarDay) toast(`${c.name} : soleil de minuit, il ne se couche pas ce jour-là`);
  else if (dayInfo.polarNight) toast(`${c.name} : nuit polaire, le Soleil ne se lève pas ce jour-là`);
  else toast(`${c.name} : lever ${fmtMin(dayInfo.sunrise)}, coucher ${fmtMin(dayInfo.sunset)}`);
}

function defaultOrbit() {
  // vue de trois quarts, côté où passe le Soleil à midi
  const noonAz = dayInfo ? dayInfo.azs[Math.round(dayInfo.noon / dayInfo.step)] : 180;
  sky.orbit.az = (noonAz + 30) % 360;
  sky.orbit.el = 24;
  sky.orbit.zoom = 1;
}

let toastTimer;
function toast(t) {
  const el = $('#toast');
  el.textContent = t;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

// ---------- Boucle ----------
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  applyEdge();
  drawer.measure();
  measureTracks();
  document.documentElement.style.setProperty('--dw', $('.datebox').offsetWidth + 'px');
  placeThumbs(state.minutes);
  const phase = $('.phasebar').getBoundingClientRect();
  // en portrait, les menus couvrent le haut et le bas : on centre la vue dans l'espace libre
  const portrait = w < h;
  const ph = parseFloat($('.panel').style.height) || drawer.normalHeight();
  if (!portrait) sky.bottomInset = 0;
  else sky.bottomInset = Math.min(ph, drawer.normalHeight()) + drawer.gap() + 6;
  sky.topInset = portrait ? phase.bottom + 6 : 0;
  sky.resize(w, h);
  dirty = true;
}
window.addEventListener('resize', resize);

// Arrondi de l'écran des iPhone (points) selon la taille de l'écran
const SCREEN_RADII = {
  '375x812': 44, '414x896': 41.5, '390x844': 47.33, '428x926': 53.33,
  '393x852': 55, '430x932': 55, '402x874': 62, '440x956': 62, '360x780': 44,
};
function applyEdge() {
  const sw = Math.min(screen.width, screen.height), sh = Math.max(screen.width, screen.height);
  const r = SCREEN_RADII[sw + 'x' + sh];
  const portrait = innerHeight > innerWidth;
  // le panneau touche-t-il vraiment le bas de l'écran ? (app sur l'écran d'accueil, ou Safari sans barre)
  const atBottom = portrait && Math.abs(innerHeight - sh) <= 2;
  const panel = $('.panel');
  if (r && atBottom) {
    document.body.classList.add('edge');
    panel.style.setProperty('--rb', (r - 4).toFixed(2) + 'px');
  } else {
    document.body.classList.remove('edge');
    panel.style.removeProperty('--rb');
  }
}
const drawer = initDrawer($('.panel'), $('#grab'), $('#panelMain'), $('#more'), $('#miniRow'),
  () => $('.top').getBoundingClientRect().bottom,
  (h) => {
    // la vue se recentre en douceur quand le panneau se réduit
    if (innerWidth < innerHeight) {
      sky.bottomInset = h + drawer.gap() + 6;
      dirty = true;
    }
  });

let lastT = performance.now();
let renderPauseUntil = 0;
function frame(now) {
  const dt = Math.min(0.1, (now - lastT) / 1000);
  lastT = now;
  stepTween(now);
  if (state.playing) {
    state.minutes = (state.minutes + dt * SPEEDS[state.speed].mps) % 1440;
    needUpdate = true;
  }
  if (needUpdate) { needUpdate = false; update(); }
  const starsShowing = state.stars && cur && cur.lim > -1;
  if ((dirty || starsShowing) && now >= renderPauseUntil) {
    sky.render(now / 1000);
    placeLabels();
    dirty = false;
  }
  requestAnimationFrame(frame);
}

// ---------- Démarrage ----------
load();
syncToggles();
syncSpeed();
recomputeDay();
setView(state.view);
resize();
setTimeout(resize, 300);
setTimeout(() => setPill(state.view === 'dome' ? 1 : 0, 1), 50);
update();
lookAtSun();
defaultOrbit();
document.body.classList.add('ready');
setTimeout(hideHint, 6000);
requestAnimationFrame(frame);

// accès pour les tests
window.__sv = { state, sky, update, setView, setDate, recomputeDay, lookAtSun, choosePlace };

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
}
