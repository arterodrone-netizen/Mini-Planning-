// Fiche détaillée d'une planète, du Soleil ou de la Lune : un globe 3D qui tourne (texture réelle),
// puis l'identité, l'orbite, les caractéristiques physiques, le climat, les satellites (position des lunes
// de Jupiter et de Saturne à la date choisie), l'exploration, l'observation depuis le lieu choisi et un fait marquant.
import * as THREE from 'three';
import { positions as saturnMoons } from 'astronomia/saturnmoons';
import { ring as saturnRing } from 'astronomia/saturnring';
import { PINFO, TEX_CREDIT } from './planetinfo.js';
import { AE, time as aeTime, geoEq, magnitude, horizontal, KM_PER_AU } from './bodies.js';
import { sunHorizontal, localToUtc } from './astro.js';
import { localYMD } from './photo.js';
import { moonHorizontal } from './moon.js';
import { ICONS } from './icons.js';

const DAY = 86400000, MIN = 60000;
const D2R = Math.PI / 180;
const JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const DIR = ['nord', 'nord-nord-est', 'nord-est', 'est-nord-est', 'est', 'est-sud-est', 'sud-est', 'sud-sud-est', 'sud', 'sud-sud-ouest', 'sud-ouest', 'ouest-sud-ouest', 'ouest', 'ouest-nord-ouest', 'nord-ouest', 'nord-nord-ouest'];
const auDir = (az) => { const d = DIR[Math.round((((az % 360) + 360) % 360) / 22.5) % 16]; return (/^(est|ouest)/.test(d) ? 'à l’' : 'au ') + d; };
const num = (x, d = 1) => x.toFixed(d).replace('.', ',').replace('-', '−');
const COL = { sun: '#ffd65e', moon: '#d9d9d9', mercury: '#b8b1a6', venus: '#f1d9a6', earth: '#4f93f0', mars: '#d96a45', ceres: '#a8a8a8', jupiter: '#dcc29b', saturn: '#e6d197', uranus: '#9fdfe6', neptune: '#6688ee', pluto: '#d9c2a8' };

export function initPlanetCard(api) {
  const el = document.createElement('div');
  el.id = 'pcard';
  el.hidden = true;
  el.innerHTML = `<div class="pc-sheet"><div class="pc-grab"></div><button class="pc-x" aria-label="Fermer">${ICONS.close}</button>
    <div class="pc-globe"><canvas id="pcGl"></canvas><span class="pc-hint">Faire glisser pour tourner</span></div>
    <div class="pc-body" id="pcBody"></div></div>`;
  document.body.appendChild(el);
  const sheet = el.querySelector('.pc-sheet'), cv = el.querySelector('#pcGl'), body = el.querySelector('#pcBody');
  const C = { id: null, t: 0, renderer: null, scene: null, cam: null, globe: null, tilt: null, ringM: null, raf: 0, rotY: 0, vel: 0.004, drag: null, tex: new Map(), last: 0 };

  // ---------- globe 3D ----------
  function ensureGL() {
    if (C.renderer) return true;
    try {
      C.renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    } catch (e) { return false; }
    C.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    if ('outputColorSpace' in C.renderer) C.renderer.outputColorSpace = THREE.SRGBColorSpace;
    C.scene = new THREE.Scene();
    C.cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    C.cam.position.set(0, 0, 4.4);
    C.sun = new THREE.DirectionalLight(0xffffff, 2.6);
    C.sun.position.set(-3, 1.2, 2.4);
    C.scene.add(C.sun, new THREE.AmbientLight(0xffffff, 0.12));
    C.tilt = new THREE.Group();
    C.scene.add(C.tilt);
    C.globe = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }));
    C.tilt.add(C.globe);
    // anneaux de Saturne : texture radiale (du bord intérieur au bord extérieur)
    const rg = new THREE.RingGeometry(1.24, 2.27, 128, 1);
    const pos = rg.attributes.position, uv = rg.attributes.uv;
    for (let i = 0; i < pos.count; i++) { const r = Math.hypot(pos.getX(i), pos.getY(i)); uv.setXY(i, (r - 1.24) / (2.27 - 1.24), 0.5); }
    C.ringM = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ transparent: true, side: THREE.DoubleSide, roughness: 1, metalness: 0, depthWrite: false }));
    C.ringM.rotation.x = -Math.PI / 2;
    C.tilt.add(C.ringM);
    // halo du Soleil
    const hc = document.createElement('canvas'); hc.width = hc.height = 128;
    const hg = hc.getContext('2d'), gr = hg.createRadialGradient(64, 64, 20, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,200,90,.65)'); gr.addColorStop(1, 'rgba(255,140,40,0)');
    hg.fillStyle = gr; hg.fillRect(0, 0, 128, 128);
    C.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(hc), transparent: true, depthWrite: false }));
    C.halo.scale.set(3.4, 3.4, 1);
    C.scene.add(C.halo);
    return true;
  }
  function texture(name) {
    if (C.tex.has(name)) return C.tex.get(name);
    const url = name === 'moon' ? './assets/moon.jpg' : name === 'ring' ? './assets/planets/saturn_ring.png' : './assets/planets/' + name + '.jpg';
    const t = new THREE.TextureLoader().load(url, () => { C.dirty = true; });
    if ('colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    C.tex.set(name, t);
    return t;
  }
  function setupGlobe(id) {
    if (!ensureGL()) { cv.style.display = 'none'; return; }
    cv.style.display = '';
    const I = PINFO[id];
    const m = C.globe.material;
    m.map = texture(I.tex);
    m.emissive = new THREE.Color(I.glow ? 0xffffff : 0x000000);
    m.emissiveMap = I.glow ? m.map : null;
    m.emissiveIntensity = I.glow ? 1.15 : 0;
    m.needsUpdate = true;
    C.halo.visible = !!I.glow;
    C.ringM.visible = !!I.ring;
    if (I.ring) { C.ringM.material.map = texture('ring'); C.ringM.material.needsUpdate = true; }
    const tilt = Math.min(I.tilt, 180 - I.tilt);
    C.tilt.rotation.z = -(I.tilt > 90 ? 180 - I.tilt : I.tilt) * D2R;
    C.tilt.rotation.x = I.ring ? 0.32 : 0.12;
    C.cam.position.z = I.ring ? 7.2 : 4.4;
    C.rotY = 0; C.vel = 0.0035 * (I.rot || 1); C.dir = I.rot || 1;
    void tilt;
    resizeGL();
  }
  function resizeGL() {
    if (!C.renderer) return;
    const w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    C.renderer.setSize(w, h, false);
    C.cam.aspect = w / h;
    C.cam.updateProjectionMatrix();
  }
  function loop(now) {
    if (!C.id) return;
    C.raf = requestAnimationFrame(loop);
    const dt = Math.min(50, now - (C.last || now)); C.last = now;
    if (!C.drag) { C.vel += (0.0035 * C.dir - C.vel) * 0.02; }
    C.rotY += C.vel * dt / 16;
    if (C.globe) C.globe.rotation.y = C.rotY;
    if (C.renderer) C.renderer.render(C.scene, C.cam);
  }
  cv.addEventListener('pointerdown', (e) => { C.drag = { x: e.clientX, t: performance.now() }; try { cv.setPointerCapture(e.pointerId); } catch (er) { /* */ } el.querySelector('.pc-hint').classList.add('off'); });
  cv.addEventListener('pointermove', (e) => { if (!C.drag) return; const dx = e.clientX - C.drag.x, now = performance.now(); C.vel = dx * 0.012 / Math.max(1, (now - C.drag.t) / 16); C.rotY += dx * 0.012; C.drag.x = e.clientX; C.drag.t = now; });
  const endDrag = () => { C.drag = null; };
  cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', endDrag);

  // ---------- lunes de Jupiter et de Saturne ----------
  const fakePlanet = (b) => ({ position(jde) { const t = AE.MakeTime(new Date((jde - 2440587.5) * DAY)); const v = AE.RotateVector(AE.Rotation_EQJ_ECT(t), AE.HelioVector(b, t)); const r = Math.hypot(v.x, v.y, v.z); return { lon: Math.atan2(v.y, v.x), lat: Math.asin(v.z / r), range: r }; } });
  function moonsOf(id, utc) {
    if (id === 'jupiter') {
      const t = aeTime(utc), jm = AE.JupiterMoons(t), q = geoEq('jupiter', utc);
      const ra = q.ra * D2R, dec = q.dec * D2R, RJ = 71492 / KM_PER_AU;
      const e = [-Math.sin(ra), Math.cos(ra), 0], n = [-Math.sin(dec) * Math.cos(ra), -Math.sin(dec) * Math.sin(ra), Math.cos(dec)], d = [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)];
      return [['io', 'Io'], ['europa', 'Europe'], ['ganymede', 'Ganymède'], ['callisto', 'Callisto']].map(([k, name]) => {
        const v = jm[k];
        const x = v.x * e[0] + v.y * e[1] + v.z * e[2], y = v.x * n[0] + v.y * n[1] + v.z * n[2], z = v.x * d[0] + v.y * d[1] + v.z * d[2];
        return { name, x: -x / RJ, y: y / RJ, front: z < 0 };
      });
    }
    if (id === 'saturn') {
      const jde = utc / DAY + 2440587.5 + 69 / 86400;
      const E = fakePlanet(AE.Body.Earth), S = fakePlanet(AE.Body.Saturn);
      const p = saturnMoons(jde, E, S);
      const names = ['Mimas', 'Encelade', 'Téthys', 'Dioné', 'Rhéa', 'Titan', 'Hypérion', 'Japet'];
      const B = saturnRing(jde, E, S)[0];
      return { B, list: p.slice(0, 8).map((q, i) => ({ name: names[i], x: q.x, y: -q.y, front: q.z > 0, major: i === 4 || i === 5 || i === 7 })) };
    }
    return null;
  }
  function drawMoons(id, utc) {
    const c = body.querySelector('#pcMoons');
    if (!c) return;
    const W = c.clientWidth, H = c.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!W) return;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    let list, B = 0;
    if (id === 'jupiter') list = moonsOf(id, utc);
    else { const r = moonsOf(id, utc); list = r.list; B = r.B; }
    // échelle : jusqu'à l'orbite de Callisto (Jupiter) ou de Titan (Saturne) ; les plus lointaines sont signalées au bord
    const maxX = id === 'jupiter' ? Math.max(14, ...list.map((m) => Math.abs(m.x))) : 22;
    const k = (W / 2 - 34) / maxX, cx = W / 2, cy = H / 2 - 4;
    const rP = Math.max(4, k);
    // planète (et anneaux)
    if (id === 'saturn') {
      g.strokeStyle = 'rgba(230,215,170,.75)'; g.lineWidth = Math.max(1.2, rP * 0.35);
      g.beginPath(); g.ellipse(cx, cy, rP * 2.1, Math.max(0.6, rP * 2.1 * Math.abs(Math.sin(B))), 0, 0, 7); g.stroke();
    }
    const pg = g.createRadialGradient(cx - rP * 0.3, cy - rP * 0.3, 0, cx, cy, rP);
    pg.addColorStop(0, '#fff6e2'); pg.addColorStop(1, COL[id]);
    g.fillStyle = pg; g.beginPath(); g.arc(cx, cy, rP, 0, 7); g.fill();
    g.font = '600 10.5px -apple-system,system-ui,sans-serif'; g.textAlign = 'center';
    // les étiquettes ne se chevauchent pas : les grosses lunes d'abord, sinon l'étiquette est omise
    const boxes = [[cx - rP * 2.2, cy - rP, cx + rP * 2.2, cy + rP]];
    const free = (x0, y0, x1, y1) => x0 > 0 && x1 < W && y0 > 0 && y1 < H && !boxes.some((q) => x0 < q[2] && x1 > q[0] && y0 < q[3] && y1 > q[1]);
    const order = [...list].sort((a, b) => (b.major ? 1 : 0) - (a.major ? 1 : 0) || Math.abs(b.x) - Math.abs(a.x));
    let edgeL = 0, edgeR = 0;
    for (const m of order) {
      const x = cx + m.x * k, y = cy + m.y * k;
      const hidden = !m.front && Math.hypot(m.x, m.y) < 1;
      if (x < 6 || x > W - 6) {
        const left = x < 6, n = left ? edgeL++ : edgeR++;
        g.fillStyle = 'rgba(255,255,255,.55)'; g.textAlign = left ? 'left' : 'right';
        g.fillText((left ? '← ' : '') + m.name + (left ? '' : ' →'), left ? 6 : W - 6, 14 + n * 13);
        g.textAlign = 'center';
        continue;
      }
      g.fillStyle = hidden ? 'rgba(255,255,255,.25)' : '#fff';
      g.beginPath(); g.arc(x, y, m.major || id === 'jupiter' ? 2.6 : 1.8, 0, 7); g.fill();
      boxes.push([x - 3, y - 3, x + 3, y + 3]);
    }
    for (const m of order) {
      const x = cx + m.x * k, y = cy + m.y * k;
      if (x < 6 || x > W - 6) continue;
      const w = g.measureText(m.name).width + 4;
      for (const [dx, dy] of [[0, 15], [0, -8], [w / 2 + 5, 4], [-w / 2 - 5, 4], [0, 27], [0, -20]]) {
        const lx = x + dx, ly = y + dy;
        if (free(lx - w / 2, ly - 10, lx + w / 2, ly + 2)) {
          boxes.push([lx - w / 2, ly - 10, lx + w / 2, ly + 2]);
          g.fillStyle = 'rgba(255,255,255,.75)'; g.fillText(m.name, lx, ly);
          break;
        }
      }
    }
  }

  // ---------- observation depuis le lieu choisi ----------
  function observation(id, utc) {
    const p = api.getPlace();
    if (id === 'earth') return { lines: [['Depuis', 'le lieu choisi : ' + (p.name || '')]] };
    const lines = [];
    const L = (t) => localYMD(p, t);
    const hm = (t) => { const m = L(t).min; return String(Math.floor(m / 60)).padStart(2, '0') + 'h' + String(Math.floor(m % 60)).padStart(2, '0'); };
    const ld = L(utc), dl = JOURS[ld.wd] + ' ' + ld.d + ' ' + MOIS[ld.m - 1];
    if (id === 'sun') {
      lines.push(['Hauteur à midi', '…']);
      let mx = -90, tm = utc;
      const t0 = localToUtc(ld.y, ld.m, ld.d, 0, p.tz, Math.round(p.lon / 15) * 60);
      for (let t = t0; t < t0 + DAY; t += 10 * MIN) { const a = sunHorizontal(t, p.lat, p.lon).alt; if (a > mx) { mx = a; tm = t; } }
      lines[0] = ['Plus haut le ' + dl, num(mx, 0) + '° à ' + hm(tm)];
      lines.push(['Avertissement', 'ne jamais regarder le Soleil directement, même avec des lunettes de soleil']);
      return { lines };
    }
    const q = geoEq(id, utc);
    const m = id === 'moon' ? null : magnitude(id, utc);
    // nuit du jour choisi : de midi à midi
    const t0 = localToUtc(ld.y, ld.m, ld.d, 12 * 60, p.tz, Math.round(p.lon / 15) * 60);
    let first = null, last = null, best = null;
    for (let t = t0; t <= t0 + DAY; t += 15 * MIN) {
      if (sunHorizontal(t, p.lat, p.lon).alt > -6) continue;
      const h = id === 'moon' ? moonHorizontal(t, p.lat, p.lon) : horizontal(id, t, p.lat, p.lon);
      if (h.alt > 5) { if (!first) first = t; last = t; if (!best || h.alt > best.alt) best = { alt: h.alt, az: h.az, t }; }
    }
    const eye = m == null || m < 6;
    if (best) lines.push(['Nuit du ' + dl, (eye ? '' : 'au télescope ou aux jumelles · ') + 'de ' + hm(first) + ' à ' + hm(last) + ' · plus haut vers ' + hm(best.t) + ', ' + auDir(best.az) + ' (' + Math.round(best.alt) + '°)']);
    else lines.push(['Nuit du ' + dl, 'sous l’horizon pendant la nuit noire']);
    if (m != null) lines.push(['Éclat', 'magnitude ' + num(m) + (m < -3 ? ' · très brillante' : m < 1 ? ' · brillante, facile à l’œil nu' : m < 6 ? ' · visible à l’œil nu' : m < 9 ? ' · jumelles' : ' · télescope')]);
    else { const mh = moonHorizontal(utc, p.lat, p.lon); lines.push(['Phase', 'éclairée à ' + Math.round(mh.illum * 100) + ' %']); }
    lines.push(['Distance à la Terre', q.dist < 0.01 ? Math.round(q.dist * KM_PER_AU).toLocaleString('fr-FR') + ' km' : num(q.dist, 2) + ' UA · ' + Math.round(q.dist * KM_PER_AU / 1e6).toLocaleString('fr-FR') + ' millions de km']);
    if (id !== 'moon') { const lt = q.dist * 499.005; lines.push(['Temps de trajet de la lumière', lt < 3600 ? Math.round(lt / 60) + ' min' : Math.floor(lt / 3600) + ' h ' + String(Math.round((lt % 3600) / 60)).padStart(2, '0')]); }
    return { lines, best };
  }

  // ---------- Soleil en direct : images du satellite SDO (NASA) et activité (NOAA) ----------
  const LIVE = [['HMIIF', 'Visible', 'La surface telle qu’on la verrait avec un filtre solaire : les taches sombres sont des zones plus froides, liées au champ magnétique.'],
    ['0171', 'Couronne', 'L’atmosphère du Soleil à environ un million de degrés : boucles magnétiques au-dessus des taches.'],
    ['0304', 'Chromosphère', 'La couche juste au-dessus de la surface : filaments et protubérances au bord du disque.']];
  let liveK = 0, act = null, actT = 0;
  const liveHtml = () => `<section class="pc-live"><h4>Le Soleil en direct</h4>
      <div class="pt-seg pc-lseg">${LIVE.map((L, i) => `<button data-k="${i}" aria-pressed="${i === liveK}">${L[1]}</button>`).join('')}</div>
      <div class="pc-limg"><img id="pcLiveImg" alt="Le Soleil aujourd’hui" src="https://sdo.gsfc.nasa.gov/assets/img/latest/latest_512_${LIVE[liveK][0]}.jpg"><span id="pcLiveOff" hidden>Image indisponible hors connexion</span></div>
      <p class="pc-lcap" id="pcLiveCap">${LIVE[liveK][2]}</p>
      <dl id="pcAct"><div><dt>Activité</dt><dd>…</dd></div></dl>
      <small class="pc-lsrc">Image du jour : satellite SDO (NASA), mise à jour toutes les 15 min environ · activité : NOAA</small></section>`;
  const flareTxt = (c) => { const k = c[0]; return k === 'X' ? 'éruption majeure (classe ' + c + ')' : k === 'M' ? 'éruption moyenne (classe ' + c + ')' : k === 'C' ? 'petite éruption (classe ' + c + ')' : 'calme (classe ' + c + ')'; };
  async function loadActivity() {
    if (act && Date.now() - actT < 10 * 60000) return act;
    const [fl, xr] = await Promise.all([
      fetch('https://services.swpc.noaa.gov/json/goes/primary/xray-flares-7-day.json').then((r) => r.json()).catch(() => null),
      fetch('https://services.swpc.noaa.gov/json/goes/primary/xrays-6-hour.json').then((r) => r.json()).catch(() => null),
    ]);
    const cls = (f) => (f >= 1e-4 ? 'X' + (f / 1e-4).toFixed(1) : f >= 1e-5 ? 'M' + (f / 1e-5).toFixed(1) : f >= 1e-6 ? 'C' + (f / 1e-6).toFixed(1) : f >= 1e-7 ? 'B' + (f / 1e-7).toFixed(1) : 'A' + (f / 1e-8).toFixed(1));
    const out = {};
    if (Array.isArray(xr)) { const L = xr.filter((x) => x.energy === '0.1-0.8nm' && x.flux > 0).pop(); if (L) out.now = cls(L.flux); }
    if (Array.isArray(fl) && fl.length) {
      const day = Date.now() - 86400000;
      const best = (list) => list.reduce((a, b) => (!a || (b.max_xrlong || 0) > (a.max_xrlong || 0) ? b : a), null);
      const b24 = best(fl.filter((x) => Date.parse(x.max_time) > day)), b7 = best(fl);
      if (b24) out.d1 = b24.max_class;
      if (b7) out.d7 = b7.max_class, out.d7t = Date.parse(b7.max_time);
    }
    if (!out.now && !out.d7) throw new Error('act');
    act = out; actT = Date.now();
    return out;
  }
  function bindLive() {
    const seg = body.querySelector('.pc-lseg');
    if (!seg) return;
    const img = body.querySelector('#pcLiveImg'), off = body.querySelector('#pcLiveOff');
    img.onerror = () => { off.hidden = false; img.style.visibility = 'hidden'; };
    img.onload = () => { off.hidden = true; img.style.visibility = ''; };
    seg.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      liveK = +b.dataset.k;
      seg.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      img.src = 'https://sdo.gsfc.nasa.gov/assets/img/latest/latest_512_' + LIVE[liveK][0] + '.jpg';
      body.querySelector('#pcLiveCap').textContent = LIVE[liveK][2];
    };
    loadActivity().then((a) => {
      const dl = body.querySelector('#pcAct'); if (!dl) return;
      const rows = [];
      if (a.now) rows.push(['En ce moment', flareTxt(a.now)]);
      if (a.d1) rows.push(['Dernières 24 h', 'la plus forte : ' + flareTxt(a.d1)]);
      if (a.d7) rows.push(['7 derniers jours', 'la plus forte : ' + flareTxt(a.d7)]);
      dl.innerHTML = rows.map(([x, y]) => `<div><dt>${x}</dt><dd>${y}</dd></div>`).join('');
    }).catch(() => { const dl = body.querySelector('#pcAct'); if (dl) dl.innerHTML = '<div><dt>Activité</dt><dd>indisponible hors connexion</dd></div>'; });
  }

  const sec = (title, rows) => `<section><h4>${title}</h4><dl>${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>`;
  function render() {
    const id = C.id, I = PINFO[id], utc = C.t;
    const o = observation(id, utc);
    let moons = '';
    if (I.moons) moons = `<div class="pc-moons"><canvas id="pcMoons"></canvas><small>Position des principaux satellites le ${(() => { const L = localYMD(api.getPlace(), utc); return L.d + ' ' + MOIS[L.m - 1] + ' à ' + String(Math.floor(L.min / 60)).padStart(2, '0') + 'h' + String(Math.floor(L.min % 60)).padStart(2, '0'); })()} · vue comme aux jumelles, nord en haut</small></div>`;
    body.innerHTML = `<header class="pc-h"><i style="background:${COL[id]}"></i><div><h3>${I.name}</h3><small>${I.type}</small></div></header>
      <p class="pc-rank">${I.rank}</p>
      ${sec('Observation', o.lines)}
      ${id === 'sun' ? liveHtml() : ''}
      ${api.canObserve && id !== 'earth' && id !== 'sun' ? `<button class="pc-see" id="pcSee">${ICONS.target}Voir dans le ciel</button>` : ''}
      ${sec('Orbite', I.orbit)}
      ${sec('Caractéristiques physiques', I.phys)}
      ${sec(id === 'sun' ? 'Températures et composition' : 'Climat et atmosphère', I.clim)}
      <section><h4>Satellites</h4><p>${I.sats}</p>${moons}</section>
      <section><h4>Exploration</h4><ul>${I.missions.map((m) => `<li>${m}</li>`).join('')}</ul></section>
      <p class="pc-fact"><b>À retenir</b>${I.fact}</p>
      <p class="pc-cred">${TEX_CREDIT} Données : NASA, ESA, JPL.</p>`;
    const see = body.querySelector('#pcSee');
    if (see) see.onclick = () => { const id2 = C.id; close(); api.observe(id2); };
    if (I.moons) requestAnimationFrame(() => drawMoons(id, utc));
    if (id === 'sun') bindLive();
  }

  function open(id, utc) {
    if (!PINFO[id]) return;
    C.id = id; C.t = utc || Date.now();
    el.hidden = false;
    sheet.scrollTop = 0;
    el.querySelector('.pc-hint').classList.remove('off');
    requestAnimationFrame(() => { el.classList.add('open'); setupGlobe(id); resizeGL(); });
    setupGlobe(id);
    render();
    cancelAnimationFrame(C.raf); C.last = 0;
    C.raf = requestAnimationFrame(loop);
  }
  function close() {
    if (el.hidden) return;
    el.classList.remove('open');
    cancelAnimationFrame(C.raf);
    const id = C.id; C.id = null;
    setTimeout(() => { if (!C.id) el.hidden = true; }, 280);
    api.onClose && api.onClose(id);
  }
  el.querySelector('.pc-x').onclick = close;
  el.addEventListener('click', (e) => { if (e.target === el) close(); });
  // glisser la poignée vers le bas pour fermer (téléphone)
  {
    const grab = el.querySelector('.pc-grab');
    let y0 = null, dy = 0;
    grab.addEventListener('pointerdown', (e) => { y0 = e.clientY; dy = 0; sheet.style.transition = 'none'; try { grab.setPointerCapture(e.pointerId); } catch (er) { /* */ } });
    grab.addEventListener('pointermove', (e) => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); sheet.style.transform = `translateY(${dy}px)`; });
    const end = () => { if (y0 == null) return; y0 = null; sheet.style.transition = ''; sheet.style.transform = ''; if (dy > 80) close(); };
    grab.addEventListener('pointerup', end); grab.addEventListener('pointercancel', end);
  }
  window.addEventListener('resize', () => { if (C.id) { resizeGL(); if (PINFO[C.id].moons) drawMoons(C.id, C.t); } });
  return { open, close, get on() { return !!C.id; }, get id() { return C.id; } };
}
