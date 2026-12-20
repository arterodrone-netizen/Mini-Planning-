// Mode Marées : vue à part (comme le Système solaire), sans toucher au décor 3D
import { nearestPort, inFrance, extremes, predictRange, coefficient, coefWord } from './tides.js';
import { localYMD, icsEvent } from './photo.js';
import { localToUtc } from './astro.js';
import { findPhase } from './moon.js';
import { ICONS } from './icons.js';

const DAY = 86400000, MIN = 60000;
const JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const hm = (min) => String(Math.floor(min / 60) % 24).padStart(2, '0') + 'h' + String(Math.round(min) % 60).padStart(2, '0');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function initTides(api) {
  const $ = (s) => document.querySelector(s);
  const view = $('#tideView'), body = $('#tdBody'), cv = () => $('#tdCurve');
  let override = null;
  const place = () => override || api.getPlace();
  const off = (p) => Math.round(p.lon / 15) * 60;
  const L = (t) => localYMD(place(), t);
  const dayStart = (y, m, d) => localToUtc(y, m, d, 0, place().tz, off(place()));
  const fmtH = (h, med) => (med ? Math.round(h * 100) + ' cm' : h.toFixed(2).replace('.', ',') + ' m');
  const dayLabel = (t) => { const p = L(t); return JOURS[p.wd] + ' ' + p.d + ' ' + MOIS[p.m - 1]; };
  const timeOf = (t) => hm(L(t).min);
  const S = { on: false, t: 0, port: null, km: 0, day0: 0, curve: null, ext: [], drag: false };

  // ---------- données ----------
  function info(lat, lon) {
    const { port, km } = nearestPort(lat, lon);
    const ok = inFrance(lat, lon) && km < 160;
    return { port, km, ok };
  }
  // prochaine pleine ou basse mer après t
  function nextExt(port, t) {
    const e = extremes(port, t, t + 15 * 3600000);
    return e[0] || null;
  }
  // texte court pour la pastille du décor
  function pill(t) {
    const p = api.getPlace();
    const { port, km, ok } = info(p.lat, p.lon);
    if (!ok || km > 20) return null;
    const e = nextExt(port, t);
    if (!e) return null;
    return { high: e.high, text: (e.high ? 'Pleine mer ' : 'Basse mer ') + timeOf(e.t), port };
  }

  // ---------- rappels ----------
  function remind(e) {
    const title = (e.high ? 'Pleine mer' : 'Basse mer') + ' à ' + S.port.name;
    const desc = (e.high ? 'Pleine mer' : 'Basse mer') + ' ' + timeOf(e.t) + ' · ' + fmtH(e.h, S.port.med) + (e.high && !S.port.med ? ' · coef ' + coefficient(e.t) : '') + '\nIndicatif, ne pas utiliser pour la navigation.';
    const blob = new Blob([icsEvent(title, e.t, e.t + 15 * MIN, S.port.name, desc)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = (e.high ? 'pleine-mer' : 'basse-mer') + '-' + S.port.name.normalize('NFD').replace(/[^\w]+/g, '-').toLowerCase() + '.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    api.toast('Rappel prêt : ajoute-le à ton calendrier (alerte 30 min avant)');
  }

  // ---------- rendu ----------
  function build() {
    const p = place();
    const { port, km, ok } = info(p.lat, p.lon);
    S.port = port; S.km = km;
    $('#tdWhere').textContent = ok ? 'Port de référence : ' + port.name + (km < 3 ? '' : ' · ' + Math.round(km) + ' km') : p.name || '';
    if (!ok) {
      body.innerHTML = `<div class="td-card td-out">${ICONS.wave}<b>Marées disponibles sur les côtes françaises</b><p>Choisis une ville au bord de la Manche, de l’Atlantique ou de la Méditerranée (Corse comprise) pour voir la marée.</p></div>`;
      return;
    }
    const lp = L(S.t);
    S.day0 = dayStart(lp.y, lp.m, lp.d);
    const dayEnd = dayStart(...ymdNext(lp, 1));
    S.ext = extremes(port, S.day0, dayEnd);
    const med = port.med;
    const n = Math.round((dayEnd - S.day0) / (5 * MIN)) + 1;
    S.curve = { t0: S.day0, t1: dayEnd, step: 5 * MIN, h: predictRange(port, S.day0, 5, n) };

    // carte du jour
    const rows = S.ext.map((e, i) => `<li class="${e.high ? 'hi' : 'lo'}"><i>${e.high ? '↑' : '↓'}</i><span>${e.high ? 'Pleine mer' : 'Basse mer'}</span><b>${timeOf(e.t)}</b><em>${fmtH(e.h, med)}</em>${e.high && !med ? `<small class="cf">${coefficient(e.t)}</small>` : '<small></small>'}<button class="td-bell" data-i="${i}" aria-label="Me rappeler">${ICONS.bell}</button></li>`).join('');

    // coefficient + Lune
    let coefHtml = '';
    if (!med) {
      const cs = S.ext.filter((e) => e.high).map((e) => coefficient(e.t));
      const c = cs.length ? Math.max(...cs) : coefficient(S.day0 + DAY / 2);
      coefHtml = `<div class="td-card td-coef"><div class="td-cn"><b>${c}</b><span><em>Coefficient</em>${coefWord(c)}</span></div>
        <div class="td-gauge"><i style="left:${((c - 20) / 100 * 100).toFixed(1)}%"></i></div><div class="td-gl"><span>20</span><span>45</span><span>70</span><span>100</span><span>120</span></div>
        <p class="td-moon">${moonText()}</p></div>`;
    }
    // 7 jours
    let week = '';
    for (let k = 0; k < 7; k++) {
      const a = dayStart(...ymdNext(lp, k)), b = dayStart(...ymdNext(lp, k + 1));
      const ex = extremes(port, a, b), his = ex.filter((e) => e.high);
      const cf = med ? 0 : Math.max(0, ...his.map((e) => coefficient(e.t)));
      const big = cf >= 100;
      week += `<button class="td-day${big ? ' big' : ''}${k === 0 ? ' on' : ''}" data-k="${k}"><span class="d">${k === 0 ? (sameDay(a, Date.now()) ? 'Aujourd’hui' : dayLabel(a + 3600000)) : dayLabel(a + 3600000)}</span>${med ? '' : `<span class="c"><i style="width:${Math.max(6, (cf - 20))}%"></i><b>${cf}</b></span>`}<span class="p">${his.map((e) => timeOf(e.t)).join(' · ')}</span>${big ? '<em>Grande marée</em>' : ''}</button>`;
    }

    body.innerHTML = `
      <div class="td-card td-hero" id="tdHero"></div>
      <div class="td-card td-graph">
        <div class="td-nav"><button id="tdPrev" aria-label="Jour précédent">${ICONS.chevL || '‹'}</button><b id="tdDay">${sameDay(S.day0 + 3600000, Date.now()) ? 'Aujourd’hui · ' : ''}${dayLabel(S.day0 + 3600000)}</b><button id="tdNext" aria-label="Jour suivant">${ICONS.chevR || '›'}</button></div>
        <canvas id="tdCurve" aria-label="Courbe de marée de la journée"></canvas>
        <ul class="td-list">${rows}</ul>
        <button id="tdNow" class="td-nowb">Maintenant</button>
      </div>
      ${coefHtml}
      ${med ? `<div class="td-card td-med"><b>Méditerranée : une marée très faible</b><p>Ici la mer ne monte et ne descend que de quelques centimètres (une vingtaine au plus). Le vent et la pression de l’air changent souvent bien plus le niveau de l’eau que la marée.</p></div>` : ''}
      <div class="td-card td-week"><h4>7 prochains jours</h4>${week}</div>
      <p class="td-foot">Calcul hors ligne à partir des mesures des marégraphes du SHOM. Hauteurs au-dessus du zéro des cartes. <b>Indicatif, ne pas utiliser pour la navigation.</b></p>`;
    body.querySelectorAll('.td-bell').forEach((b) => (b.onclick = () => remind(S.ext[+b.dataset.i])));
    body.querySelectorAll('.td-day').forEach((b) => (b.onclick = () => { const k = +b.dataset.k; if (!k) return; S.t += k * DAY; build(); body.scrollTo({ top: 0, behavior: 'smooth' }); }));
    $('#tdPrev').onclick = () => { S.t -= DAY; build(); };
    $('#tdNext').onclick = () => { S.t += DAY; build(); };
    $('#tdNow').onclick = () => { S.t = Date.now(); build(); };
    bindCurve();
    draw();
  }
  const sameDay = (a, b) => { const x = L(a), y = L(b); return x.y === y.y && x.m === y.m && x.d === y.d; };
  function ymdNext(p, k) { const d = new Date(Date.UTC(p.y, p.m - 1, p.d + k)); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()]; }

  function moonText() {
    // prochaine (ou récente) nouvelle / pleine Lune, et le pic de coefficient qui suit
    const t = S.day0 - 3 * DAY;
    const nm = findPhase(t, 0, 1), fm = findPhase(t, 180, 1);
    const sy = Math.min(nm || 1e15, fm || 1e15), full = sy === fm;
    let best = 0, bt = sy;
    for (let x = sy; x < sy + 4 * DAY; x += 3 * 3600000) { const c = coefficient(x); if (c > best) { best = c; bt = x; } }
    const a = L(sy), b = L(bt);
    const lag = Math.round((Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / DAY);
    return `<b>${full ? 'Pleine Lune' : 'Nouvelle Lune'} le ${dayLabel(sy)}</b> → plus fortes marées ${lag <= 0 ? 'le jour même' : lag === 1 ? 'le lendemain' : lag + ' jours après'}, le ${dayLabel(bt)} (coef ${best}).<br>La marée suit la Lune : forte à la nouvelle et à la pleine Lune, faible aux quartiers.`;
  }

  function hero() {
    const el = $('#tdHero');
    if (!el || !S.curve) return;
    const med = S.port.med;
    const h = predictRange(S.port, S.t, 1, 2), rising = h[1] > h[0];
    const ne = nextExt(S.port, S.t);
    const isNow = Math.abs(S.t - Date.now()) < 90 * MIN;
    let when = '';
    if (ne) {
      const dm = Math.round((ne.t - S.t) / MIN);
      when = `${ne.high ? 'Pleine mer' : 'Basse mer'}${sameDay(ne.t, S.t) ? '' : ' demain'} à <b>${timeOf(ne.t)}</b>${isNow ? ` <span>(dans ${dm >= 60 ? Math.floor(dm / 60) + ' h ' + String(dm % 60).padStart(2, '0') : dm + ' min'})</span>` : ''}`;
    }
    el.innerHTML = `<div class="td-hl"><small>${isNow ? 'Maintenant' : 'À ' + timeOf(S.t)}</small><b>${fmtH(h[0], med)}</b><span class="${rising ? 'up' : 'dn'}">${rising ? '↑ Marée montante' : '↓ Marée descendante'}</span></div><p>${when}</p>`;
  }

  // ---------- courbe ----------
  function draw() {
    const c = cv();
    if (!c || !S.curve) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = c.clientWidth, H = c.clientHeight;
    if (!W) return;
    if (c.width !== Math.round(W * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const { h, t0, t1, step } = S.curve;
    let lo = Infinity, hi = -Infinity;
    for (const v of h) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    const span = Math.max(hi - lo, S.port.med ? 0.08 : 0.6);
    const mid = (hi + lo) / 2; lo = mid - span / 2; hi = mid + span / 2;
    const top = 26, bot = H - 22;
    const X = (t) => ((t - t0) / (t1 - t0)) * W;
    const Y = (v) => bot - ((v - lo) / (hi - lo)) * (bot - top);
    // grille horaire
    g.font = '600 10.5px -apple-system,system-ui,sans-serif';
    g.textAlign = 'center';
    for (let k = 0; k <= 24; k += 6) {
      const x = Math.min(W - 10, Math.max(10, (k / 24) * W));
      g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(Math.round((k / 24) * W), top - 6, 1, bot - top + 6);
      g.fillStyle = 'rgba(255,255,255,.5)'; g.fillText(k + 'h', x, H - 6);
    }
    // aire
    const grd = g.createLinearGradient(0, top, 0, bot);
    grd.addColorStop(0, 'rgba(70,214,205,.55)'); grd.addColorStop(1, 'rgba(40,120,200,.04)');
    g.beginPath(); g.moveTo(0, bot);
    for (let i = 0; i < h.length; i++) g.lineTo(X(t0 + i * step), Y(h[i]));
    g.lineTo(W, bot); g.closePath(); g.fillStyle = grd; g.fill();
    g.beginPath();
    for (let i = 0; i < h.length; i++) { const x = X(t0 + i * step), y = Y(h[i]); i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.strokeStyle = '#7fe9e0'; g.lineWidth = 2.2; g.lineJoin = 'round'; g.stroke();
    // pleines et basses mers
    for (const e of S.ext) {
      const x = X(e.t), y = Y(e.h);
      g.beginPath(); g.arc(x, y, 3.6, 0, 7); g.fillStyle = e.high ? '#bff7f2' : '#5aa8e6'; g.fill();
      g.fillStyle = 'rgba(255,255,255,.85)';
      g.fillText(timeOf(e.t), Math.min(W - 18, Math.max(18, x)), e.high ? y - 9 : Math.min(bot + 13, y + 16));
    }
    // instant affiché
    if (S.t >= t0 && S.t <= t1) {
      const v = predictRange(S.port, S.t, 1, 1)[0];
      const x = X(S.t), y = Y(v);
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x - 0.5, top - 6, 1, bot - top + 6);
      g.beginPath(); g.arc(x, y, 7, 0, 7); g.fillStyle = 'rgba(255,255,255,.22)'; g.fill();
      g.beginPath(); g.arc(x, y, 4.6, 0, 7); g.fillStyle = '#fff'; g.fill();
    }
    hero();
  }
  function bindCurve() {
    const c = cv();
    const at = (e) => { const r = c.getBoundingClientRect(); const f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); S.t = S.curve.t0 + f * (S.curve.t1 - S.curve.t0 - MIN); draw(); };
    c.onpointerdown = (e) => { S.drag = true; c.setPointerCapture(e.pointerId); at(e); };
    c.onpointermove = (e) => { if (S.drag) at(e); };
    c.onpointerup = c.onpointercancel = () => { S.drag = false; };
  }

  function enter(t, demo) {
    override = demo || null;
    S.on = true;
    S.t = t || Date.now();
    view.hidden = false;
    document.body.classList.add('tidemode');
    body.scrollTop = 0;
    build();
    requestAnimationFrame(draw);
  }
  function exit() {
    if (!S.on) return;
    S.on = false;
    override = null;
    view.hidden = true;
    document.body.classList.remove('tidemode');
    api.onExit && api.onExit();
  }
  $('#tdClose').onclick = () => exit();
  window.addEventListener('resize', () => { if (S.on) draw(); });
  return { enter, exit, get on() { return S.on; }, pill, info, state: S, draw };
}
