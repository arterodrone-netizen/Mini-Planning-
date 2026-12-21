// Mode Photo, onglet « Outils » : cadre de l'objectif dans le ciel, calculs de pose,
// filé d'étoiles, time-lapse et carte du lieu avec les directions de lever et de coucher
import { AE } from './bodies.js';
import { ICONS } from './icons.js';
import { localYMD } from './photo.js';

const KEY = 'sunvisualizer:phtools';
const SENSORS = {
  ff: { name: 'Plein format', w: 36, h: 24 },
  apsc: { name: 'APS-C', w: 23.5, h: 15.6 },
  m43: { name: 'Micro 4/3', w: 17.3, h: 13 },
  phone: { name: 'Smartphone', w: 9.8, h: 7.3 },
};
const BINO = [['8x42', 'Jumelles 8×42', 7.5], ['10x50', 'Jumelles 10×50', 6.5], ['7x50', 'Jumelles 7×50', 7.1], ['15x70', 'Jumelles 15×70', 4.4]];
const R2D = 180 / Math.PI;
const DIRS = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'];
const dirOf = (az) => DIRS[Math.round((((az % 360) + 360) % 360) / 45) % 8];
const n1 = (x) => (Math.round(x * 10) / 10).toLocaleString('fr-FR');
const n0 = (x) => Math.round(x).toLocaleString('fr-FR');

function loadCfg() {
  const d = { kind: 'cam', sensor: 'ff', focal: 24, ap: 2.8, mp: 24, orient: 'land', bino: '8x42', trail: 60, trailPose: 30, tlDur: 60, tlInt: 5, tlFps: 25 };
  try { return Object.assign(d, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return d; }
}
function saveCfg(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) { /* plein */ } }

// champ (degrés) d'un capteur et d'une focale
export function fovOf(cfg) {
  if (cfg.kind === 'bino') { const b = BINO.find((x) => x[0] === cfg.bino) || BINO[0]; return { w: b[2], h: b[2], circle: true, label: b[1] + ' · champ ' + n1(b[2]) + '°' }; }
  const s = SENSORS[cfg.sensor] || SENSORS.ff;
  const f = Math.max(1, cfg.focal);
  let w = 2 * Math.atan(s.w / (2 * f)) * R2D, h = 2 * Math.atan(s.h / (2 * f)) * R2D;
  if (cfg.orient === 'port') [w, h] = [h, w];
  return { w, h, circle: false, label: f + ' mm · ' + s.name + ' · ' + n0(w) + '° × ' + n0(h) + '°' };
}

// ---------- cadre de l'objectif, centré sur la vue ----------
export function initFovFrame({ sky, onClose }) {
  const el = document.createElement('div');
  el.id = 'fovFrame'; el.hidden = true;
  el.innerHTML = '<div class="fv-box"><span class="fv-lab"></span></div><button class="fv-x glass" aria-label="Retirer le cadre">' + ICONS.close + '<span>Retirer le cadre</span></button>';
  document.body.appendChild(el);
  const box = el.querySelector('.fv-box'), lab = el.querySelector('.fv-lab');
  let F = null;
  el.querySelector('.fv-x').onclick = () => { hide(); onClose && onClose(); };
  function show(fov) {
    F = fov; el.hidden = false;
    lab.textContent = fov.label;
    box.classList.toggle('circle', !!fov.circle);
    // la vue s'élargit pour que le cadre tienne à l'écran
    const need = Math.max(fov.h * 1.5, fov.w * 1.5 * innerHeight / innerWidth);
    if (sky.look.fov < need || sky.look.fov > need * 3) sky.look.fov = Math.max(2, Math.min(100, need * 1.15));
    update();
  }
  function hide() { F = null; el.hidden = true; }
  function update() {
    if (!F) return;
    el.hidden = sky.view !== 'field';
    const L = sky.look, H = innerHeight, W = innerWidth;
    const p = sky.skyPointScreen(L.pitch, L.yaw, 0.97);
    const k = H / (2 * Math.tan((L.fov * Math.PI) / 360));
    const w = 2 * k * Math.tan((F.w * Math.PI) / 360), h = 2 * k * Math.tan((F.h * Math.PI) / 360);
    box.style.width = w.toFixed(1) + 'px'; box.style.height = h.toFixed(1) + 'px';
    box.style.transform = `translate(${(p.x * W - w / 2).toFixed(1)}px,${(p.y * H - h / 2).toFixed(1)}px)`;
    lab.classList.toggle('in', h < 60);
  }
  return { show, hide, update, get on() { return !!F; } };
}

// ---------- directions de lever et de coucher du jour ----------
function riseSet(body, utc, place) {
  const ob = new AE.Observer(place.lat, place.lon, 0);
  // à partir de minuit (heure du lieu) du jour affiché
  const t0 = AE.MakeTime(new Date(utc - localYMD(place, utc).min * 60000));
  const out = {};
  for (const [k, dir] of [['rise', 1], ['set', -1]]) {
    try {
      const r = AE.SearchRiseSet(body, ob, dir, t0, 1);
      if (r) {
        const eq = AE.Equator(body, r, ob, true, true);
        const hz = AE.Horizon(r, ob, eq.ra, eq.dec, 'normal');
        out[k] = { t: r.date.getTime(), az: hz.azimuth };
      }
    } catch (e) { /* pas d'événement */ }
  }
  return out;
}

// ---------- onglet ----------
export function toolsTab(api) {
  const cfg = loadCfg();
  const place = () => api.place();
  const hm = (t) => api.hm(t);

  function html() {
    const fov = fovOf(cfg);
    const sensorOpts = Object.entries(SENSORS).map(([k, s]) => `<option value="${k}"${cfg.sensor === k ? ' selected' : ''}>${s.name}</option>`).join('');
    const binoOpts = BINO.map((b) => `<option value="${b[0]}"${cfg.bino === b[0] ? ' selected' : ''}>${b[1]}</option>`).join('');
    let h = '';
    // cadre
    h += `<section class="pt-card"><h4>${ICONS.camera}Cadre dans le ciel</h4>
      <p class="pt-sub">Affiche le champ réel d’un objectif ou de jumelles au centre de la vue, pour préparer un cadrage.</p>
      <div class="pt-seg" id="ptKind"><button data-k="cam" aria-pressed="${cfg.kind === 'cam'}">Appareil photo</button><button data-k="bino" aria-pressed="${cfg.kind === 'bino'}">Jumelles</button></div>
      ${cfg.kind === 'cam' ? `
      <div class="pt-row"><label>Capteur</label><select id="ptSensor">${sensorOpts}</select></div>
      <div class="pt-row"><label>Focale <b id="ptFocalV">${cfg.focal} mm</b></label><input type="range" id="ptFocal" min="0" max="100" step="1" value="${focalToSlider(cfg.focal)}"></div>
      <div class="pt-seg sm" id="ptOrient"><button data-o="land" aria-pressed="${cfg.orient === 'land'}">Paysage</button><button data-o="port" aria-pressed="${cfg.orient === 'port'}">Portrait</button></div>` : `
      <div class="pt-row"><label>Modèle</label><select id="ptBino">${binoOpts}</select></div>`}
      <div class="pt-res" id="ptFovRes">${fov.label}</div>
      <button class="phbig" id="ptShow">${ICONS.target}<span>Afficher le cadre dans le ciel</span></button>
    </section>`;
    // pose
    h += `<section class="pt-card"><h4>${ICONS.constel}Temps de pose maximal</h4>
      <p class="pt-sub">Au-delà, la rotation de la Terre étire les étoiles en petits traits.</p>
      <div class="pt-row"><label>Ouverture</label><select id="ptAp">${[1.4, 1.8, 2, 2.8, 4, 5.6].map((a) => `<option value="${a}"${cfg.ap == a ? ' selected' : ''}>f/${String(a).replace('.', ',')}</option>`).join('')}</select></div>
      <div class="pt-row"><label>Définition</label><select id="ptMp">${[12, 16, 20, 24, 33, 45, 61].map((m) => `<option value="${m}"${cfg.mp == m ? ' selected' : ''}>${m} Mpx</option>`).join('')}</select></div>
      <div class="pt-out" id="ptPose"></div>
    </section>`;
    // filé d'étoiles
    h += `<section class="pt-card"><h4>${ICONS.pass}Filé d’étoiles</h4>
      <p class="pt-sub">Une série de photos empilées trace l’arc parcouru par les étoiles.</p>
      <div class="pt-row"><label>Durée totale <b id="ptTrailV"></b></label><input type="range" id="ptTrail" min="10" max="360" step="10" value="${cfg.trail}"></div>
      <div class="pt-out" id="ptTrailOut"></div>
    </section>`;
    // time-lapse
    h += `<section class="pt-card"><h4>${ICONS.calendar}Time-lapse</h4>
      <div class="pt-row"><label>Durée de la prise <b id="ptTlDurV"></b></label><input type="range" id="ptTlDur" min="5" max="480" step="5" value="${cfg.tlDur}"></div>
      <div class="pt-row"><label>Intervalle <b id="ptTlIntV"></b></label><input type="range" id="ptTlInt" min="1" max="60" step="1" value="${cfg.tlInt}"></div>
      <div class="pt-seg sm" id="ptFps">${[24, 25, 30].map((f) => `<button data-f="${f}" aria-pressed="${cfg.tlFps == f}">${f} images/s</button>`).join('')}</div>
      <div class="pt-out" id="ptTlOut"></div>
    </section>`;
    // carte
    h += `<section class="pt-card"><h4>${ICONS.horizon}Carte du lieu</h4>
      <p class="pt-sub" id="ptMapSub"></p>
      <div class="pt-map"><canvas id="ptMap"></canvas><div class="pt-mapleg" id="ptMapLeg"></div></div>
      <small class="pt-attr">Fond de carte © OpenStreetMap, © CARTO</small>
    </section>`;
    return h;
  }

  // focale sur une échelle logarithmique (8 à 800 mm)
  function focalToSlider(f) { return Math.round((Math.log(f / 8) / Math.log(100)) * 100); }
  function sliderToFocal(v) { const f = 8 * Math.pow(100, v / 100); const steps = [8, 10, 12, 14, 16, 18, 20, 24, 28, 35, 40, 50, 70, 85, 100, 135, 200, 300, 400, 500, 600, 800]; return steps.reduce((a, b) => (Math.abs(b - f) < Math.abs(a - f) ? b : a)); }

  function compute(root) {
    const $ = (s) => root.querySelector(s);
    const fov = fovOf(cfg);
    const fr = $('#ptFovRes'); if (fr) fr.textContent = fov.label;
    const fv = $('#ptFocalV'); if (fv) fv.textContent = cfg.focal + ' mm';
    // pose : règle des 500 et règle NPF simplifiée
    const s = SENSORS[cfg.sensor] || SENSORS.ff;
    const crop = 43.27 / Math.hypot(s.w, s.h);
    const pitch = (s.w * 1000) / Math.sqrt(cfg.mp * 1e6 * (s.w / s.h)); // µm
    const f = cfg.kind === 'cam' ? cfg.focal : 50;
    const r500 = 500 / (f * crop);
    const npf = (35 * cfg.ap + 30 * pitch) / f;
    $('#ptPose').innerHTML = cfg.kind === 'cam'
      ? `<div><span>Règle des 500</span><b>${r500 >= 10 ? n0(r500) : n1(r500)} s</b></div><div><span>Règle NPF (plus exigeante)</span><b>${npf >= 10 ? n0(npf) : n1(npf)} s</b></div><p>Pour la Voie lactée : environ ISO ${cfg.ap <= 2 ? '1600 à 3200' : cfg.ap <= 2.8 ? '3200 à 6400' : '6400 et plus'} à f/${String(cfg.ap).replace('.', ',')}, mise au point manuelle sur une étoile brillante. Pixel d’environ ${n1(pitch)} µm.</p>`
      : '<p>Choisir « Appareil photo » ci-dessus pour ce calcul.</p>';
    // filé : 15° par heure près de l'équateur céleste
    const mins = cfg.trail;
    $('#ptTrailV').textContent = mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + String(mins % 60).padStart(2, '0') : '');
    const pose = Math.max(5, Math.min(30, Math.round(npf)));
    const shots = Math.ceil((mins * 60) / (pose + 1));
    $('#ptTrailOut').innerHTML = `<div><span>Arc tracé (vers le sud)</span><b>${n0(mins / 4)}°</b></div><div><span>Autour de l’étoile Polaire</span><b>${n0(mins / 4)}° sur 360°</b></div><div><span>Série conseillée</span><b>${n0(shots)} photos de ${pose} s</b></div><p>Cadrer l’étoile Polaire (au nord) donne des cercles concentriques ; vers l’est ou l’ouest, des traits obliques.</p>`;
    // time-lapse
    $('#ptTlDurV').textContent = cfg.tlDur < 60 ? cfg.tlDur + ' min' : Math.floor(cfg.tlDur / 60) + ' h' + (cfg.tlDur % 60 ? ' ' + String(cfg.tlDur % 60).padStart(2, '0') : '');
    $('#ptTlIntV').textContent = cfg.tlInt + ' s';
    const n = Math.floor((cfg.tlDur * 60) / cfg.tlInt), vid = n / cfg.tlFps;
    $('#ptTlOut').innerHTML = `<div><span>Nombre de photos</span><b>${n0(n)}</b></div><div><span>Durée de la vidéo</span><b>${vid < 60 ? n1(vid) + ' s' : Math.floor(vid / 60) + ' min ' + String(Math.round(vid % 60)).padStart(2, '0') + ' s'}</b></div><div><span>Accélération</span><b>× ${n0(cfg.tlInt * cfg.tlFps)}</b></div>`;
    saveCfg(cfg);
  }

  // ---------- carte ----------
  const tileCache = new Map();
  function tile(z, x, y, done) {
    const k = z + '/' + x + '/' + y;
    if (tileCache.has(k)) { const im = tileCache.get(k); if (im.complete && im.naturalWidth) return im; return null; }
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = done;
    im.onerror = () => {};
    im.src = `https://${'abcd'[(x + y) % 4]}.basemaps.cartocdn.com/dark_all/${z}/${x}/${y}@2x.png`;
    tileCache.set(k, im);
    return null;
  }
  function drawMap(root) {
    const c = root.querySelector('#ptMap');
    if (!c) return;
    const W = c.clientWidth, H = c.clientHeight;
    if (!W) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#0e1320'; g.fillRect(0, 0, W, H);
    const p = place(), z = 15;
    const n = Math.pow(2, z);
    const X = ((p.lon + 180) / 360) * n, la = (p.lat * Math.PI) / 180;
    const Y = ((1 - Math.log(Math.tan(la) + 1 / Math.cos(la)) / Math.PI) / 2) * n;
    const T = 256; // px par tuile à l'écran (tuiles @2x)
    const x0 = Math.floor(X - W / 2 / T), x1 = Math.floor(X + W / 2 / T), y0 = Math.floor(Y - H / 2 / T), y1 = Math.floor(Y + H / 2 / T);
    let missing = false;
    for (let tx = x0; tx <= x1; tx++) for (let ty = y0; ty <= y1; ty++) {
      const im = tile(z, ((tx % n) + n) % n, ty, () => drawMap(root));
      if (im) g.drawImage(im, W / 2 + (tx - X) * T, H / 2 + (ty - Y) * T, T, T);
      else missing = true;
    }
    if (missing) { g.fillStyle = 'rgba(255,255,255,.04)'; for (let r = 40; r < Math.max(W, H); r += 40) { g.beginPath(); g.arc(W / 2, H / 2, r, 0, 7); g.strokeStyle = 'rgba(255,255,255,.06)'; g.stroke(); } }
    // directions
    const utc = api.curUtc();
    const sun = riseSet(AE.Body.Sun, utc, p), moon = riseSet(AE.Body.Moon, utc, p);
    const L = Math.hypot(W, H);
    const ray = (az, col, dash, label) => {
      const a = (az * Math.PI) / 180, dx = Math.sin(a), dy = -Math.cos(a);
      g.save(); g.strokeStyle = col; g.lineWidth = 2.5; g.setLineDash(dash); g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 4;
      g.beginPath(); g.moveTo(W / 2, H / 2); g.lineTo(W / 2 + dx * L, H / 2 + dy * L); g.stroke(); g.restore();
      const r = Math.min(W, H) * 0.42, lx = W / 2 + dx * r, ly = H / 2 + dy * r;
      g.font = '700 11px -apple-system,system-ui,sans-serif'; g.textAlign = 'center';
      const tw = g.measureText(label).width + 10;
      g.fillStyle = 'rgba(0,0,0,.6)'; g.beginPath(); g.roundRect ? g.roundRect(lx - tw / 2, ly - 9, tw, 18, 9) : g.rect(lx - tw / 2, ly - 9, tw, 18); g.fill();
      g.fillStyle = col; g.fillText(label, lx, ly + 4);
    };
    const legs = [];
    if (sun.rise) { ray(sun.rise.az, '#ffc24a', [], 'Lever ' + hm(sun.rise.t)); legs.push(`<span><i style="background:#ffc24a"></i>Lever du Soleil ${hm(sun.rise.t)} · ${n0(sun.rise.az)}° (${dirOf(sun.rise.az)})</span>`); }
    if (sun.set) { ray(sun.set.az, '#ff8a3d', [], 'Coucher ' + hm(sun.set.t)); legs.push(`<span><i style="background:#ff8a3d"></i>Coucher du Soleil ${hm(sun.set.t)} · ${n0(sun.set.az)}° (${dirOf(sun.set.az)})</span>`); }
    if (moon.rise) { ray(moon.rise.az, '#bcd3ff', [6, 5], 'Lune ↑ ' + hm(moon.rise.t)); legs.push(`<span><i class="d" style="background:#bcd3ff"></i>Lever de la Lune ${hm(moon.rise.t)} · ${n0(moon.rise.az)}°</span>`); }
    if (moon.set) { ray(moon.set.az, '#8fa9d8', [6, 5], 'Lune ↓ ' + hm(moon.set.t)); legs.push(`<span><i class="d" style="background:#8fa9d8"></i>Coucher de la Lune ${hm(moon.set.t)} · ${n0(moon.set.az)}°</span>`); }
    // lieu et nord
    g.fillStyle = '#fff'; g.beginPath(); g.arc(W / 2, H / 2, 5, 0, 7); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = 2; g.stroke();
    g.font = '800 12px -apple-system,system-ui,sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('N ↑', W - 22, 20);
    root.querySelector('#ptMapLeg').innerHTML = legs.join('') || '<span>Pas de lever ni de coucher ce jour-là.</span>';
    root.querySelector('#ptMapSub').textContent = 'Directions du lever et du coucher le ' + api.dateLong(utc) + ', vues du lieu choisi (point blanc).';
  }

  function bind(root, onShow) {
    const $ = (s) => root.querySelector(s);
    const rerender = () => { root.innerHTML = html(); bind(root, onShow); };
    root.querySelectorAll('#ptKind button').forEach((b) => (b.onclick = () => { cfg.kind = b.dataset.k; saveCfg(cfg); rerender(); }));
    root.querySelectorAll('#ptOrient button').forEach((b) => (b.onclick = () => { cfg.orient = b.dataset.o; root.querySelectorAll('#ptOrient button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); compute(root); }));
    root.querySelectorAll('#ptFps button').forEach((b) => (b.onclick = () => { cfg.tlFps = +b.dataset.f; root.querySelectorAll('#ptFps button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); compute(root); }));
    const on = (id, ev, fn) => { const e = $(id); if (e) e.addEventListener(ev, fn); };
    on('#ptSensor', 'change', (e) => { cfg.sensor = e.target.value; compute(root); });
    on('#ptBino', 'change', (e) => { cfg.bino = e.target.value; compute(root); });
    on('#ptFocal', 'input', (e) => { cfg.focal = sliderToFocal(+e.target.value); compute(root); });
    on('#ptAp', 'change', (e) => { cfg.ap = +e.target.value; compute(root); });
    on('#ptMp', 'change', (e) => { cfg.mp = +e.target.value; compute(root); });
    on('#ptTrail', 'input', (e) => { cfg.trail = +e.target.value; compute(root); });
    on('#ptTlDur', 'input', (e) => { cfg.tlDur = +e.target.value; compute(root); });
    on('#ptTlInt', 'input', (e) => { cfg.tlInt = +e.target.value; compute(root); });
    on('#ptShow', 'click', () => onShow(fovOf(cfg)));
    compute(root);
    requestAnimationFrame(() => drawMap(root));
  }
  return { html, bind, cfg };
}
