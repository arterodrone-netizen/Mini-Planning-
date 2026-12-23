// Lumière du jour : ombre portée, ensoleillement réel d'un lieu (avec l'horizon relevé), indice UV, durée du jour.
import { sunHorizontal, sunEquatorial, localToUtc, analyseDay } from './astro.js';
import { horizonAlt, localYMD } from './photo.js';

const DAY = 86400000, D2R = Math.PI / 180;
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const MOISL = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const DIRS = ['nord', 'nord-nord-est', 'nord-est', 'est-nord-est', 'est', 'est-sud-est', 'sud-est', 'sud-sud-est', 'sud', 'sud-sud-ouest', 'sud-ouest', 'ouest-sud-ouest', 'ouest', 'ouest-nord-ouest', 'nord-ouest', 'nord-nord-ouest'];
const dirOf = (az) => DIRS[Math.round((((az % 360) + 360) % 360) / 22.5) % 16];
const fr = (x, d = 1) => x.toFixed(d).replace('.', ',');
const dur = (m) => { m = Math.round(m); return Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0'); };

export function initDayLight(api) {
  const { $, state } = api;
  const wrap = $('#dlSheet'), sh = $('#dlSheet .sheet'), body = $('#dlBody');
  let tab = 'shadow', objH = 1.75, uv = null, uvKey = '';
  const place = () => state.place;
  const off = () => Math.round(place().lon / 15) * 60;
  const utcOf = (min, y = api.year(), m = state.month, d = state.day) => localToUtc(y, m, d, min, place().tz, off());
  const hm = (t) => api.fmtMin(localYMD(place(), t).min);
  const hzProf = () => { try { const v = JSON.parse(localStorage.getItem('sunvisualizer:hz:' + place().lat.toFixed(3) + ',' + place().lon.toFixed(3)) || 'null'); return v && Array.isArray(v.p) ? v.p : null; } catch (e) { return null; } };
  const dateLbl = () => state.day + ' ' + MOIS[state.month - 1];

  function open(t = tab) {
    api.beforeOpen();
    tab = t;
    api.showSheet(wrap);
    render(); // après l'ouverture : les dessins prennent la vraie largeur
    sh.scrollTop = 0;
  }
  function close() { api.hideSheet(wrap, sh); }
  $('#dlSheet .close').onclick = close;
  wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
  api.attachSheetDrag(wrap, sh, [$('#dlSheet .grab'), $('#dlSheet header')], close);
  $('#dlTabs').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-t]');
    if (!b || b.dataset.t === tab) return;
    tab = b.dataset.t; render(); sh.scrollTop = 0;
  });
  function render() {
    $('#dlTabs').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === tab)));
    ({ shadow: renderShadow, sun: renderSunshine, uv: renderUV, len: renderLength })[tab]();
  }

  // course du Soleil du jour affiché, minute par minute (pas de 5 min)
  function dayPath(y, m, d, step = 5) {
    const out = [];
    for (let min = 0; min <= 1440; min += step) { const t = utcOf(min, y, m, d); const s = sunHorizontal(t, place().lat, place().lon); out.push({ min, t, alt: s.alt, az: s.az }); }
    return out;
  }

  // ---------- Ombre portée ----------
  function renderShadow() {
    const P = dayPath(api.year(), state.month, state.day, 60).filter((x) => x.alt > 2);
    const presets = [['Personne', 1.75], ['Arbre', 10], ['Maison', 7], ['Immeuble', 30]];
    let h = `<div class="dlintro"><b>Ombre d’un objet le ${dateLbl()}</b><span>Longueur et direction de l’ombre, heure par heure. Le dessin est vu du dessus, nord en haut.</span></div>
      <div class="pt-seg dlpre">${presets.map(([n, v]) => `<button data-h="${v}" aria-pressed="${v === objH}">${n}</button>`).join('')}</div>
      <label class="dlh"><span>Hauteur</span><input type="range" id="dlH" min="0" max="100" step="0.5" value="${Math.round(Math.log(objH / 0.5) / Math.log(200) * 200) / 2}"><b id="dlHv">${fr(objH, objH < 10 ? 2 : 0)} m</b></label>
      <canvas id="dlShadow" class="dlcv"></canvas>`;
    if (!P.length) h += '<p class="phnote">Le Soleil reste trop bas ce jour-là pour donner une ombre nette.</p>';
    else {
      h += '<div class="dllist">' + P.map((x) => {
        const L = objH / Math.tan(Math.max(0.5, x.alt) * D2R);
        return `<div><span>${hm(x.t)}</span><b>${L >= 100 ? Math.round(L) : fr(L, L < 10 ? 1 : 0)} m</b><small>vers le ${dirOf(x.az + 180)} · Soleil à ${Math.round(x.alt)}°</small></div>`;
      }).join('') + '</div>';
    }
    body.innerHTML = h;
    body.querySelector('.dlpre').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; objH = +b.dataset.h; renderShadow(); };
    const sl = body.querySelector('#dlH');
    sl.oninput = () => { objH = Math.max(0.5, Math.round(0.5 * Math.pow(200, sl.value / 100) * 4) / 4); body.querySelector('#dlHv').textContent = fr(objH, objH < 10 ? 2 : 0) + ' m'; };
    sl.onchange = () => renderShadow();
    drawShadow(P);
  }
  function drawShadow(P) {
    const c = body.querySelector('#dlShadow');
    const dpr = Math.min(3, devicePixelRatio || 1), W = c.clientWidth || 320, H = Math.round(Math.min(W * 0.8, 300));
    c.width = W * dpr; c.height = H * dpr; c.style.height = H + 'px';
    const x = c.getContext('2d'); x.scale(dpr, dpr);
    const cx = W / 2, cy = H / 2, R = Math.min(W, H) / 2 - 18;
    x.strokeStyle = 'rgba(255,255,255,.1)'; x.lineWidth = 1;
    for (const r of [R / 3, (2 * R) / 3, R]) { x.beginPath(); x.arc(cx, cy, r, 0, 6.29); x.stroke(); }
    x.fillStyle = 'rgba(255,255,255,.55)'; x.font = '600 11px -apple-system,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('N', cx, cy - R - 9); x.fillText('S', cx, cy + R + 9); x.fillText('E', cx + R + 9, cy); x.fillText('O', cx - R - 9, cy);
    if (!P.length) return;
    const Ls = P.map((p) => objH / Math.tan(Math.max(0.5, p.alt) * D2R));
    const Lmax = Math.min(Math.max(...Ls), objH * 12), k = R / Lmax;
    const now = api.curUtc();
    const lab = []; // étiquettes sans chevauchement : les plus longues ombres d'abord, puis l'heure actuelle
    P.forEach((p, i) => {
      const L = Math.min(Ls[i], Lmax), a = (p.az + 180) * D2R;
      const ex = cx + Math.sin(a) * L * k, ey = cy - Math.cos(a) * L * k;
      const cur = Math.abs(p.t - now) < 30 * 60000;
      x.strokeStyle = cur ? '#FF9F0A' : 'rgba(150,170,255,.55)'; x.lineWidth = cur ? 3 : 1.6;
      x.beginPath(); x.moveTo(cx, cy); x.lineTo(ex, ey); x.stroke();
      if (Ls[i] <= Lmax) lab.push({ cur, L: L * k, lx: cx + Math.sin(a) * (L * k + 11), ly: cy - Math.cos(a) * (L * k + 11), s: api.fmtMin(localYMD(place(), p.t).min).replace(/h00$/, 'h') });
    });
    lab.sort((a, b) => (b.cur - a.cur) || (b.L - a.L));
    const put = [];
    x.font = '500 10px -apple-system,system-ui,sans-serif';
    for (const l of lab) {
      if (put.some((q) => Math.abs(q.lx - l.lx) < 26 && Math.abs(q.ly - l.ly) < 13)) continue;
      put.push(l);
      x.fillStyle = l.cur ? '#FF9F0A' : 'rgba(200,210,255,.8)';
      x.fillText(l.s, l.lx, l.ly);
    }
    x.fillStyle = '#fff'; x.beginPath(); x.arc(cx, cy, 4, 0, 6.29); x.fill();
  }

  // ---------- Ensoleillement réel (horizon relevé avec le téléphone) ----------
  function sunMinutes(y, m, d, prof) {
    let mins = 0, first = null, last = null;
    for (const p of dayPath(y, m, d, 5)) {
      const lim = Math.max(prof ? horizonAlt(prof, p.az) : 0, -0.833) + 0.27;
      if (p.alt > lim) { mins += 5; if (first == null) first = p.t - 150000; last = p.t + 150000; }
    }
    return { mins, first, last };
  }
  function renderSunshine() {
    const prof = hzProf(), y = api.year();
    const today = sunMinutes(y, state.month, state.day, prof), flat = sunMinutes(y, state.month, state.day, null);
    const months = Array.from({ length: 12 }, (_, i) => ({ m: i, real: sunMinutes(y, i + 1, 21, prof).mins, flat: sunMinutes(y, i + 1, 21, null).mins }));
    let h = `<div class="dlintro"><b>Heures de soleil ${prof ? 'ici, avec l’horizon relevé' : 'sur un horizon dégagé'}</b><span>${prof ? 'Collines, immeubles et arbres relevés avec le téléphone sont pris en compte.' : 'Pour tenir compte des immeubles, arbres et collines autour d’un balcon ou d’un jardin, relever l’horizon avec le téléphone.'}</span></div>
      <div class="dlbig"><b>${dur(today.mins)}</b><span>de soleil le ${dateLbl()}${today.first ? ' · de ' + hm(today.first) + ' à ' + hm(today.last) : ''}${prof && flat.mins - today.mins > 4 ? ' · ' + dur(flat.mins - today.mins) + ' masquées par l’horizon' : ''}</span></div>
      <canvas id="dlYear" class="dlcv"></canvas>
      <p class="phnote">Heures de soleil le 21 de chaque mois${prof ? ' : en orange avec l’horizon réel, en gris sur un horizon dégagé' : ''}.</p>
      <button class="phbig" id="dlHz">${prof ? 'Relever l’horizon à nouveau' : 'Relever l’horizon avec le téléphone'}</button>`;
    body.innerHTML = h;
    body.querySelector('#dlHz').onclick = () => { close(); setTimeout(() => api.openHorizon(), 260); };
    const c = body.querySelector('#dlYear');
    const dpr = Math.min(3, devicePixelRatio || 1), W = c.clientWidth || 320, H = 150;
    c.width = W * dpr; c.height = H * dpr; c.style.height = H + 'px';
    const x = c.getContext('2d'); x.scale(dpr, dpr);
    const mx = Math.max(...months.map((q) => q.flat), 60), bw = (W - 8) / 12;
    months.forEach((q, i) => {
      const hf = (q.flat / mx) * (H - 34), hr = (q.real / mx) * (H - 34), bx = 4 + i * bw + bw * 0.18, w = bw * 0.64;
      x.fillStyle = 'rgba(255,255,255,.14)'; round(x, bx, H - 18 - hf, w, hf, 4);
      if (prof) { x.fillStyle = '#FF9F0A'; round(x, bx, H - 18 - hr, w, hr, 4); }
      else { x.fillStyle = i === state.month - 1 ? '#FF9F0A' : 'rgba(255,159,10,.55)'; round(x, bx, H - 18 - hf, w, hf, 4); }
      x.fillStyle = i === state.month - 1 ? '#fff' : 'rgba(255,255,255,.55)'; x.font = '500 10px -apple-system,system-ui,sans-serif'; x.textAlign = 'center';
      x.fillText(MOISL[i][0].toUpperCase(), bx + w / 2, H - 5);
      x.fillText(Math.round((prof ? q.real : q.flat) / 60) + 'h', bx + w / 2, H - 22 - (prof ? hr : hf));
    });
  }
  function round(x, X, Y, w, h, r) { if (h <= 0) return; r = Math.min(r, h / 2, w / 2); x.beginPath(); x.moveTo(X, Y + h); x.lineTo(X, Y + r); x.quadraticCurveTo(X, Y, X + r, Y); x.lineTo(X + w - r, Y); x.quadraticCurveTo(X + w, Y, X + w, Y + r); x.lineTo(X + w, Y + h); x.fill(); }

  // ---------- Indice UV ----------
  // ciel clair : formule simple selon la hauteur du Soleil (et l'altitude), quand la prévision n'est pas disponible
  const uvClear = (alt) => (alt <= 0 ? 0 : 12.5 * Math.pow(Math.sin(alt * D2R), 2.42));
  async function loadUV() {
    const p = place(), k = p.lat.toFixed(2) + ',' + p.lon.toFixed(2);
    if (uv && uvKey === k && Date.now() - uv.at < 30 * 60000) return uv;
    const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + p.lat.toFixed(3) + '&longitude=' + p.lon.toFixed(3) + '&hourly=uv_index,uv_index_clear_sky&forecast_days=7&timezone=UTC');
    if (!r.ok) throw new Error('uv');
    const j = await r.json();
    uv = { at: Date.now(), list: j.hourly.time.map((t, i) => ({ t: Date.parse(t + 'Z'), v: j.hourly.uv_index[i], c: j.hourly.uv_index_clear_sky[i] })) };
    uvKey = k;
    return uv;
  }
  const uvWord = (v) => (v < 3 ? ['faible', '#30d158'] : v < 6 ? ['modéré', '#ffd60a'] : v < 8 ? ['élevé', '#ff9f0a'] : v < 11 ? ['très élevé', '#ff453a'] : ['extrême', '#bf5af2']);
  function renderUV() {
    const P = dayPath(api.year(), state.month, state.day, 60).filter((x) => x.min >= 0 && x.min <= 1440);
    const draw = (src) => {
      const rows = P.map((p) => {
        let v = uvClear(p.alt), real = false;
        if (src) { const q = src.list.find((z) => Math.abs(z.t - p.t) < 31 * 60000); if (q && q.v != null) { v = q.v; real = true; } }
        return { ...p, v, real };
      }).filter((r) => r.alt > 0 || r.v > 0.05);
      const mx = rows.reduce((a, b) => (b.v > a.v ? b : a), { v: 0 });
      const [w, col] = uvWord(mx.v);
      const burn = mx.v >= 1 ? Math.round(167 / mx.v) : null;
      const anyReal = rows.some((r) => r.real);
      let h = `<div class="dlintro"><b>Indice UV le ${dateLbl()}</b><span>${anyReal ? 'Prévision Open-Meteo, nuages compris.' : 'Estimation par ciel clair (prévision indisponible : hors connexion ou date lointaine).'}</span></div>
        <div class="dlbig"><b style="color:${col}">${fr(mx.v, mx.v < 10 ? 1 : 0)}</b><span>maximum vers ${mx.t ? hm(mx.t) : '—'} · ${w}${burn ? ' · peau claire non protégée : coup de soleil en ' + burn + ' min environ' : ''}</span></div>
        <div class="dluv">${rows.map((r) => { const [, c] = uvWord(r.v); return `<div><i style="height:${Math.max(3, (r.v / Math.max(8, mx.v)) * 100)}%;background:${c}"></i><span>${api.fmtMin(localYMD(place(), r.t).min).replace(/h00$/, 'h')}</span></div>`; }).join('')}</div>
        <ul class="dltips"><li><b>0 à 2</b> pas de protection particulière</li><li><b>3 à 5</b> lunettes, crème solaire, chapeau</li><li><b>6 à 7</b> rester à l’ombre entre midi et 16 h</li><li><b>8 et plus</b> éviter le soleil aux heures centrales</li></ul>
        <p class="phnote">L’indice augmente d’environ 10 % tous les 1 000 m d’altitude, et la neige ou le sable le renforcent.</p>`;
      body.innerHTML = h;
    };
    draw(null);
    loadUV().then((s) => { if (tab === 'uv' && !wrap.hidden) draw(s); }).catch(() => {});
  }

  // ---------- Durée du jour sur l'année ----------
  function dayLen(t) {
    const p = place(), dec = sunEquatorial(t).dec * D2R, lat = p.lat * D2R;
    const c = (Math.sin(-0.833 * D2R) - Math.sin(lat) * Math.sin(dec)) / (Math.cos(lat) * Math.cos(dec));
    return c <= -1 ? 1440 : c >= 1 ? 0 : (2 * Math.acos(c) / D2R / 15) * 60;
  }
  function renderLength() {
    const y = api.year(), noon = (m, d) => utcOf(12 * 60 - off() + (place().lon / 15) * 60 * 0, y, m, d);
    const t0 = Date.UTC(y, 0, 1, 12), N = (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1)) / DAY;
    const L = Array.from({ length: N }, (_, i) => dayLen(t0 + i * DAY));
    const ti = Math.round((Date.UTC(y, state.month - 1, state.day, 12) - t0) / DAY);
    const A0 = analyseDay(y, state.month, state.day, place()), pd = new Date(Date.UTC(y, state.month - 1, state.day) - DAY);
    const A1 = analyseDay(pd.getUTCFullYear(), pd.getUTCMonth() + 1, pd.getUTCDate(), place());
    const cur = A0.dayLength, dlt = (A0.dayLength - A1.dayLength) * 60; // secondes gagnées depuis la veille
    const mx = Math.max(...L), mn = Math.min(...L), imx = L.indexOf(mx), imn = L.indexOf(mn);
    const dOf = (i) => { const d = new Date(t0 + i * DAY); return d.getUTCDate() + ' ' + MOIS[d.getUTCMonth()]; };
    const trend = Math.abs(dlt) < 5 ? 'durée presque stable' : (dlt > 0 ? '+' : '−') + (Math.abs(dlt) >= 60 ? Math.floor(Math.abs(dlt) / 60) + ' min ' + String(Math.round(Math.abs(dlt) % 60)).padStart(2, '0') + ' s' : Math.round(Math.abs(dlt)) + ' s') + ' par rapport à la veille';
    body.innerHTML = `<div class="dlintro"><b>Durée du jour en ${y}</b><span>Du lever au coucher du Soleil, ici.</span></div>
      <div class="dlbig"><b>${dur(cur)}</b><span>le ${dateLbl()} · ${trend}</span></div>
      <canvas id="dlLen" class="dlcv"></canvas>
      <div class="dllist two"><div><span>Jour le plus long</span><b>${dur(mx)}</b><small>${dOf(imx)}</small></div><div><span>Jour le plus court</span><b>${dur(mn)}</b><small>${dOf(imn)}</small></div></div>`;
    const c = body.querySelector('#dlLen');
    const dpr = Math.min(3, devicePixelRatio || 1), W = c.clientWidth || 320, H = 160;
    c.width = W * dpr; c.height = H * dpr; c.style.height = H + 'px';
    const x = c.getContext('2d'); x.scale(dpr, dpr);
    const pad = 6, top = 10, bot = 20, sy = (v) => top + (1 - v / 1440) * (H - top - bot), sx = (i) => pad + (i / (N - 1)) * (W - 2 * pad);
    x.strokeStyle = 'rgba(255,255,255,.08)'; x.lineWidth = 1;
    for (const hh of [6, 12, 18]) { x.beginPath(); x.moveTo(pad, sy(hh * 60)); x.lineTo(W - pad, sy(hh * 60)); x.stroke(); x.fillStyle = 'rgba(255,255,255,.4)'; x.font = '500 9.5px -apple-system,system-ui,sans-serif'; x.fillText(hh + ' h', pad + 2, sy(hh * 60) - 3); }
    const g = x.createLinearGradient(0, top, 0, H - bot); g.addColorStop(0, 'rgba(255,159,10,.45)'); g.addColorStop(1, 'rgba(255,159,10,.02)');
    x.beginPath(); x.moveTo(sx(0), H - bot); L.forEach((v, i) => x.lineTo(sx(i), sy(v))); x.lineTo(sx(N - 1), H - bot); x.fillStyle = g; x.fill();
    x.beginPath(); L.forEach((v, i) => (i ? x.lineTo(sx(i), sy(v)) : x.moveTo(sx(i), sy(v)))); x.strokeStyle = '#FF9F0A'; x.lineWidth = 2; x.stroke();
    x.fillStyle = '#fff'; x.beginPath(); x.arc(sx(ti), sy(cur), 4.5, 0, 6.29); x.fill();
    x.fillStyle = 'rgba(255,255,255,.55)'; x.textAlign = 'center';
    for (let mth = 0; mth < 12; mth++) { const i = Math.round((Date.UTC(y, mth, 15, 12) - t0) / DAY); x.fillText(MOISL[mth][0].toUpperCase(), sx(i), H - 6); }
    void noon;
  }

  return { open, close, render, get open_() { return !wrap.hidden; } };
}
