// Mode Marées : vue à part (comme le Système solaire), sans toucher au décor 3D
// Une seule page : une grande courbe continue que l'on fait glisser dans le temps (curseur fixe au centre),
// un bloc qui suit le curseur, des cases expliquées, 30 jours de coefficients, puis les sections utiles.
import { nearestPort, ports, distKm, inFrance, extremes, predictRange, coefficient, coefWord } from './tides.js';
import { localYMD, icsEvent } from './photo.js';
import { localToUtc, sunHorizontal } from './astro.js';
import { findPhase } from './moon.js';
import { ICONS } from './icons.js';

const DAY = 86400000, MIN = 60000, HOUR = 3600000;
const JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const hm = (min) => String(Math.floor(min / 60) % 24).padStart(2, '0') + 'h' + String(Math.round(min) % 60).padStart(2, '0');
const dur = (ms) => { const m = Math.round(Math.abs(ms) / MIN); return m >= 60 ? Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0') : m + ' min'; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PKEY = 'sunvisualizer:tideport', HKEY = 'sunvisualizer:tidehint';
const SPAN_MIN = 8 * HOUR, SPAN_MAX = 7 * DAY;
const COEF_SENSE = { 'mortes-eaux': 'mortes-eaux : faible marée', 'marée moyenne': 'marée moyenne (échelle 20 à 120)', 'vives-eaux': 'vives-eaux : forte marée', 'grande marée': 'grande marée : très forte' };

// explications détaillées (toucher une case)
const EXPL = {
  coef: 'Le coefficient mesure la force de la marée, de 20 (très faible) à 120 (exceptionnelle). Il est calculé pour Brest et vaut pour toute la côte Manche-Atlantique. Il est le plus fort un à deux jours après la nouvelle et la pleine Lune.',
  speed: 'La mer ne monte pas à vitesse constante. Selon la « règle des douzièmes », elle monte de 1/12 de la marée la 1re heure, 2/12 la 2e, 3/12 la 3e et la 4e, 2/12 la 5e et 1/12 la 6e. Au milieu de la marée, l’eau va le plus vite.',
  current: 'Le courant de marée est faible autour de la pleine et de la basse mer (l’étale, quand il s’inverse) et le plus fort à mi-marée. Le flot accompagne la montée, le jusant la descente. Près des caps, des goulets et des estuaires, il peut être bien plus fort : indication générale seulement.',
  range: 'Le marnage est la différence de hauteur entre une pleine mer et la basse mer voisine. Il est grand en vives-eaux (fort coefficient) et petit en mortes-eaux.',
  dur: 'Durée de la montée (flot) ou de la descente (jusant) en cours, de la dernière basse ou pleine mer à la suivante. Une marée dure en moyenne 6 h 12.',
  level: 'Hauteur d’eau comparée au niveau moyen de la mer dans ce port. Les hauteurs sont comptées depuis le zéro des cartes marines, proche des plus basses mers.',
  press: 'Une pression de l’air basse fait monter la mer d’environ 1 cm par hPa sous 1013 hPa ; une pression haute la fait baisser. Le vent peut ajouter ou retirer bien plus. Prévision météo Open-Meteo.',
};

export function initTides(api) {
  const $ = (s) => document.querySelector(s);
  const view = $('#tideView'), body = $('#tdBody');
  let override = null;
  const place = () => override || api.getPlace();
  const off = (p) => Math.round(p.lon / 15) * 60;
  const L = (t) => localYMD(place(), t);
  const dayStart = (y, m, d) => localToUtc(y, m, d, 0, place().tz, off(place()));
  const fmtH = (h, med) => (med ? Math.round(h * 100) + ' cm' : h.toFixed(2).replace('.', ',') + ' m');
  const fmtD = (d, med) => (med ? (d >= 0 ? '+' : '−') + Math.round(Math.abs(d) * 100) + ' cm' : (d >= 0 ? '+' : '−') + Math.abs(d).toFixed(2).replace('.', ',') + ' m');
  const dayLabel = (t) => { const p = L(t); return JOURS[p.wd] + ' ' + p.d + ' ' + MOIS[p.m - 1]; };
  const timeOf = (t) => hm(L(t).min);
  const S = { on: false, t: 0, span: DAY, port: null, km: 0, auto: true, expl: null, anim: 0, raf: 0, hint: false };
  const cache = new Map();
  const memo = (k, f) => { if (!cache.has(k)) { if (cache.size > 160) cache.clear(); cache.set(k, f()); } return cache.get(k); };
  const sameDay = (a, b) => { const x = L(a), y = L(b); return x.y === y.y && x.m === y.m && x.d === y.d; };
  function ymdNext(p, k) { const d = new Date(Date.UTC(p.y, p.m - 1, p.d + k)); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()]; }
  const todayStart = () => dayStart(...ymdNext(L(Date.now()), 0));
  const clampT = (t) => Math.max(Date.now() - 3 * DAY, Math.min(Date.now() + 400 * DAY, t));

  // ---------- port ----------
  const pkey = (p) => p.lat.toFixed(2) + ',' + p.lon.toFixed(2);
  const readSel = () => { try { return JSON.parse(localStorage.getItem(PKEY) || '{}'); } catch (e) { return {}; } };
  function info(lat, lon) {
    const { port, km } = nearestPort(lat, lon);
    return { port, km, ok: inFrance(lat, lon) && km < 160 };
  }
  // port choisi pour ce lieu (sinon le plus proche)
  function portFor(p) {
    const base = info(p.lat, p.lon);
    if (override) return { ...base, auto: true };
    const name = readSel()[pkey(p)];
    const sel = name && ports().find((x) => x.name === name);
    if (!sel) return { ...base, auto: true };
    return { port: sel, km: distKm(p.lat, p.lon, sel.lat, sel.lon), ok: true, auto: false };
  }
  function setPort(name) {
    const sel = readSel(), k = pkey(place());
    if (name) sel[k] = name; else delete sel[k];
    try { localStorage.setItem(PKEY, JSON.stringify(sel)); } catch (e) { /* plein */ }
    build();
  }

  // ---------- calculs (par tranches de 24 h, mémorisées) ----------
  const STEP = 5 * MIN;
  function chunk(port, k) {
    return memo('ck' + port.name + '_' + k, () => {
      const a = k * DAY;
      const h = predictRange(port, a, 5, DAY / STEP + 1);
      const ext = extremes(port, a, a + DAY).map((e) => (e.high && !port.med ? { ...e, c: coefficient(e.t) } : e));
      const sun = [];
      for (let t = a; t <= a + DAY; t += 10 * MIN) sun.push(sunHorizontal(t, port.lat, port.lon).alt);
      return { a, h, ext, sun };
    });
  }
  const chunksFor = (port, t0, t1) => { const out = []; for (let k = Math.floor(t0 / DAY); k * DAY <= t1; k++) out.push(chunk(port, k)); return out; };
  function extIn(port, t0, t1) { const out = []; for (const c of chunksFor(port, t0, t1)) for (const e of c.ext) if (e.t >= t0 && e.t < t1) out.push(e); return out; }
  const hAt = (port, t) => predictRange(port, t, 1, 1)[0];
  function around(port, t) {
    const e = extIn(port, t - 14 * HOUR, t + 14 * HOUR);
    let prev = null, next = null;
    for (const x of e) { if (x.t <= t) prev = x; else if (!next) next = x; }
    return { prev, next, all: e };
  }
  // amplitude stable du port (échelle verticale fixe pendant le glissement)
  function portSpan(port) {
    return memo('ps' + port.name, () => {
      const t0 = Date.UTC(2026, 0, 1), e = extremes(port, t0, t0 + 60 * DAY);
      let lo = Infinity, hi = -Infinity, s = 0, n = 0;
      for (let i = 0; i < e.length; i++) {
        lo = Math.min(lo, e[i].h); hi = Math.max(hi, e[i].h);
        if (i && e[i].high !== e[i - 1].high) { s += Math.abs(e[i].h - e[i - 1].h); n++; }
      }
      const pad = Math.max(0.04, (hi - lo) * 0.08);
      return { lo: lo - pad, hi: hi + pad, mean: n ? s / n : 0 };
    });
  }
  // jours à venir : pleines mers (avec coefficient) et basses mers
  function scan(port, from, days) {
    return memo('sc' + port.name + from + '_' + days, () => {
      const out = [];
      for (let a = from; a < from + days * DAY; a += 30 * DAY) {
        const b = Math.min(from + days * DAY, a + 30 * DAY);
        for (const e of extremes(port, a, b)) out.push(e.high && !port.med ? { ...e, c: coefficient(e.t) } : e);
      }
      return out;
    });
  }

  // ---------- pression (Open-Meteo, si connecté) ----------
  const PR = { key: '', t: null, p: null, busy: false, fetched: 0 };
  function pressureAt(port, t) {
    if (PR.key !== port.name || !PR.t) return null;
    const T = PR.t;
    if (t < T[0] || t > T[T.length - 1]) return null;
    let i = 0;
    while (i < T.length - 2 && T[i + 1] <= t) i++;
    const f = (t - T[i]) / (T[i + 1] - T[i]), a = PR.p[i], b = PR.p[i + 1];
    return a == null || b == null ? null : a + (b - a) * f;
  }
  async function loadPressure(port) {
    if (PR.busy || (PR.key === port.name && Date.now() - PR.fetched < HOUR) || (navigator.onLine === false)) return;
    PR.busy = true;
    try {
      const ctl = typeof AbortController === 'function' ? new AbortController() : null;
      const tm = setTimeout(() => ctl && ctl.abort(), 9000);
      const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + port.lat.toFixed(3) + '&longitude=' + port.lon.toFixed(3) + '&hourly=pressure_msl&past_days=1&forecast_days=7&timezone=GMT&timeformat=unixtime', ctl ? { signal: ctl.signal } : undefined);
      clearTimeout(tm);
      const j = await r.json();
      if (j && j.hourly && j.hourly.time && j.hourly.pressure_msl) {
        PR.key = port.name; PR.t = j.hourly.time.map((s) => s * 1000); PR.p = j.hourly.pressure_msl; PR.fetched = Date.now();
        if (S.on && S.port === port) { S.lastStats = ''; stats(); }
      }
    } catch (e) { /* hors connexion : la case n'apparaît pas */ } finally { PR.busy = false; }
  }

  // ---------- rappels ----------
  function remind(e) {
    const title = (e.high ? 'Pleine mer' : 'Basse mer') + ' à ' + S.port.name;
    const c = !S.port.med ? coefficient(e.t) : 0;
    const desc = (e.high ? 'Pleine mer' : 'Basse mer') + ' ' + timeOf(e.t) + ' · ' + fmtH(e.h, S.port.med) + (c ? ' · coef ' + c : '') + '\nIndicatif, ne pas utiliser pour la navigation.';
    const blob = new Blob([icsEvent(title, e.t, e.t + 15 * MIN, S.port.name, desc)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = (e.high ? 'pleine-mer' : 'basse-mer') + '-' + S.port.name.normalize('NFD').replace(/[^\w]+/g, '-').toLowerCase() + '.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    api.toast('Rappel prêt : à ajouter au calendrier (alerte 30 min avant)');
  }
  const bellBtn = (e) => `<button class="td-bell" data-bell='${JSON.stringify({ t: e.t, h: e.h, high: e.high })}' aria-label="Rappel">${ICONS.bell}</button>`;

  // ---------- page ----------
  function build() {
    const p = place();
    const { port, km, ok, auto } = portFor(p);
    S.port = port; S.km = km; S.auto = auto; S.lastStats = ''; S.lastHero = ''; S.coefDay = null; S.moonKey = '';
    $('#tdWhere').innerHTML = ok ? esc(port.name) + (km < 3 ? '' : ' · ' + Math.round(km) + ' km') + (auto ? '' : ' · <i>choisi</i>') + ' <span class="td-chg">changer</span>' : esc(p.name || '');
    $('#tdTopBtn').disabled = !ok;
    if (!ok) {
      S.port = null;
      body.innerHTML = `<div class="td-card td-out">${ICONS.wave}<b>Marées disponibles sur les côtes françaises</b><p>Choisir une ville au bord de la Manche, de l’Atlantique ou de la Méditerranée (Corse comprise) pour afficher la marée.</p></div>`;
      return;
    }
    const med = port.med;
    const zoomBtns = [[DAY, 'Jour'], [3 * DAY, '3 jours'], [7 * DAY, 'Semaine']].map(([v, l]) => `<button data-z="${v}">${l}</button>`).join('');
    body.innerHTML = `
      <div class="td-card td-hero c1" id="tdHero"></div>
      <div class="td-card td-graph full" id="tdGraph">
        <div class="td-gh"><b id="tdDay"></b><div class="td-zoom" id="tdZoom">${zoomBtns}</div><label class="td-cal" aria-label="Choisir une date">${ICONS.calendar}<input type="date" id="tdDate"></label></div>
        <div class="td-cw"><canvas id="tdCurve" aria-label="Courbe de marée : faire glisser pour avancer dans le temps"></canvas><div class="td-hint" id="tdHint" hidden><i></i>Faire glisser la courbe pour avancer dans le temps</div></div>
        <div class="td-gf"><div class="td-leg"><span><i class="n"></i>nuit</span><span><i class="m"></i>niveau moyen</span>${med ? '' : '<span><i class="cf">95</i>coefficient</span>'}</div><button id="tdNow" class="td-nowb">Maintenant</button></div>
      </div>
      <div class="td-card td-stats c2" id="tdStats"></div>
      <div class="td-card td-c30 c1"><h4>${med ? 'Marnage sur 30 jours' : 'Coefficients sur 30 jours'}</h4><p class="td-sub">Toucher ou faire glisser sur un jour pour y amener la courbe.</p><canvas id="tdCoefs" aria-label="30 prochains jours"></canvas><div class="td-leg"><span><i class="fm"></i>pleine Lune</span><span><i class="nm"></i>nouvelle Lune</span>${med ? '' : '<span><i class="gm"></i>grande marée (100)</span>'}</div></div>
      ${med ? `<div class="td-card td-med c2"><b>Méditerranée : une marée très faible</b><p>Ici, la mer ne monte et ne descend que de quelques centimètres (une vingtaine au plus). Le vent et la pression de l’air changent souvent bien plus le niveau de l’eau que la marée.</p></div>` : `<div class="td-card td-moonc c2"><h4>La Lune et la marée</h4><p class="td-moon" id="tdMoon"></p></div>`}
      ${sectionsHtml()}
      <p class="td-foot">Calcul hors ligne à partir des mesures des marégraphes du SHOM. Hauteurs au-dessus du zéro des cartes. <b>Indicatif, ne pas utiliser pour la navigation.</b></p>`;
    body.querySelectorAll('[data-day]').forEach((b) => (b.onclick = (ev) => { if (ev.target.closest('.td-bell')) return; goTo(+b.dataset.day, true); }));
    body.querySelectorAll('[data-bell]').forEach((b) => (b.onclick = (ev) => { ev.stopPropagation(); remind(JSON.parse(b.dataset.bell)); }));
    body.querySelectorAll('#tdZoom button').forEach((b) => (b.onclick = () => zoomTo(+b.dataset.z)));
    $('#tdNow').onclick = () => goTo(Date.now());
    const di = $('#tdDate');
    di.onchange = () => { const [y, m, d] = di.value.split('-').map(Number); if (y) { const x = L(S.t); goTo(localToUtc(y, m, d, x.min, place().tz, off(place())), false, true); } };
    bindCurve();
    bindCoefs();
    showHint();
    render();
    loadPressure(port);
  }

  // ----- sections compactes -----
  function sectionsHtml() {
    const port = S.port, med = port.med, today = todayStart();
    let html = '';
    if (!med) {
      // grandes marées des 12 prochains mois
      const pms = scan(port, today, 365).filter((e) => e.high);
      const ep = [];
      for (const e of pms) {
        if (e.c < 100) continue;
        const last = ep[ep.length - 1];
        if (last && e.t - last.t1 < 1.6 * DAY) { last.t1 = e.t; if (e.c > last.c) { last.c = e.c; last.tm = e.t; } } else ep.push({ t0: e.t, t1: e.t, c: e.c, tm: e.t });
      }
      const top = ep.reduce((a, b) => (!a || b.c > a.c ? b : a), null);
      const range = (x) => (sameDay(x.t0, x.t1) ? dayLabel(x.t0) : dayLabel(x.t0) + ' → ' + dayLabel(x.t1));
      html += `<div class="td-card td-big c1"><h4>Grandes marées</h4>${top ? `<p class="td-top1">La plus forte des 12 prochains mois : <b>coef ${top.c}</b> le ${dayLabel(top.tm)}</p>` : ''}
        ${(ep.indexOf(top) > 3 ? ep.slice(0, 3).concat([top]) : ep.slice(0, 4)).map((x) => `<button class="td-ep${x === top ? ' best' : ''}" data-day="${x.tm}"><span>${range(x)}</span><b>${x.c}</b></button>`).join('') || '<p class="td-none">Aucune grande marée (coef ≥ 100) dans les 12 prochains mois.</p>'}</div>`;
      // pêche à pied : basses mers de jour, fort coefficient ; les 2 meilleures de chaque période de vives-eaux (3 mois)
      const three = scan(port, today, 92);
      const cand = [];
      for (let i = 0; i < three.length; i++) {
        const e = three[i];
        if (e.high || e.t < Date.now()) continue;
        const pm = [three[i - 1], three[i + 1]].filter((x) => x && x.high).sort((a, b) => b.c - a.c)[0];
        if (!pm || pm.c < 85) continue;
        if (sunHorizontal(e.t, port.lat, port.lon).alt < 3) continue;
        cand.push({ ...e, c: pm.c });
      }
      const groups = [];
      for (const e of cand) { const gr = groups[groups.length - 1]; if (gr && e.t - gr[gr.length - 1].t < 4 * DAY) gr.push(e); else groups.push([e]); }
      const best3 = groups.map((gr) => ({ gr, m: Math.min(...gr.map((e) => e.h)) })).sort((a, b) => a.m - b.m).slice(0, 3).map((x) => x.gr).sort((a, b) => a[0].t - b[0].t);
      const fish = best3.flatMap((gr) => gr.slice().sort((a, b) => a.h - b.h).slice(0, 2).sort((a, b) => a.t - b.t));
      html += `<div class="td-card td-fish c2"><h4>Pêche à pied</h4><p class="td-sub">Les plus basses mers de jour des 3 prochains mois, avec un fort coefficient.</p>${fish.map((e) => `<div class="td-fr" data-day="${e.t}"><span class="d">${dayLabel(e.t)}</span><b>${timeOf(e.t)}</b><em>${fmtH(e.h, false)}</em><small class="cf">${e.c}</small>${bellBtn(e)}</div>`).join('') || '<p class="td-none">Pas de très basse mer de jour dans les 3 prochains mois.</p>'}<p class="td-sub">Arriver sur l’estran 1 à 2 h avant la basse mer et remonter dès que la mer remonte.</p></div>`;
    }
    // records des 12 prochains mois
    let hi = null, lo = null;
    for (const e of scan(port, today, 365)) { if (e.high && (!hi || e.h > hi.h)) hi = e; if (!e.high && (!lo || e.h < lo.h)) lo = e; }
    html += `<div class="td-card td-rec c1"><h4>Records des 12 prochains mois</h4>
      ${hi ? `<button class="td-ep" data-day="${hi.t}"><span>↑ Plus haute mer · ${dayLabel(hi.t)} ${timeOf(hi.t)}</span><b>${fmtH(hi.h, med)}</b></button>` : ''}
      ${lo ? `<button class="td-ep" data-day="${lo.t}"><span>↓ Plus basse mer · ${dayLabel(lo.t)} ${timeOf(lo.t)}</span><b>${fmtH(lo.h, med)}</b></button>` : ''}</div>`;
    return html;
  }

  function moonText(t0) {
    const t = t0 - 3 * DAY;
    const nm = findPhase(t, 0, 1), fm = findPhase(t, 180, 1);
    const sy = Math.min(nm || 1e15, fm || 1e15), full = sy === fm;
    let best = 0, bt = sy;
    for (let x = sy; x < sy + 4 * DAY; x += 3 * HOUR) { const c = coefficient(x); if (c > best) { best = c; bt = x; } }
    const a = L(sy), b = L(bt);
    const lag = Math.round((Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / DAY);
    return `<b>${full ? 'Pleine Lune' : 'Nouvelle Lune'} le ${dayLabel(sy)}</b> → plus fortes marées ${lag <= 0 ? 'le jour même' : lag === 1 ? 'le lendemain' : lag + ' jours après'}, le ${dayLabel(bt)} (coef ${best}).<br>La marée suit la Lune : forte à la nouvelle et à la pleine Lune, faible aux quartiers.`;
  }

  // état de la marée à l'instant S.t
  function nowState() {
    const port = S.port, t = S.t;
    const { prev, next, all } = around(port, t);
    const h = hAt(port, t);
    const rate = hAt(port, t + 5 * MIN) - hAt(port, t - 5 * MIN); // m par 10 min
    const rising = next ? next.high : rate > 0;
    let frac = null, twelfth = null, maxRate = null;
    if (prev && next) {
      frac = Math.max(0, Math.min(1, (t - prev.t) / (next.t - prev.t)));
      twelfth = Math.min(6, Math.floor(frac * 6) + 1);
      const mid = (prev.t + next.t) / 2;
      maxRate = Math.abs(hAt(port, mid + 5 * MIN) - hAt(port, mid - 5 * MIN)) || 1e-6;
    }
    let pm = null;
    for (const x of all) if (x.high && (!pm || Math.abs(x.t - t) < Math.abs(pm.t - t))) pm = x;
    return { h, rate, rising, prev, next, frac, twelfth, maxRate, pm };
  }

  // ---------- bloc du haut : suit le curseur ----------
  function hero(st) {
    const el = $('#tdHero');
    if (!el) return;
    const med = S.port.med;
    const isNow = Math.abs(S.t - Date.now()) < 5 * MIN;
    const head = isNow ? 'Maintenant' : (sameDay(S.t, Date.now()) ? 'Aujourd’hui' : dayLabel(S.t)) + ' · ' + timeOf(S.t);
    let when = '';
    if (st.next) when = `${st.next.high ? 'Pleine mer' : 'Basse mer'} à <b>${timeOf(st.next.t)}</b>${sameDay(st.next.t, S.t) ? '' : ' (lendemain)'} <span>· dans ${dur(st.next.t - S.t)}</span>`;
    let gauge = '';
    if (st.prev && st.next) {
      const pct = Math.round(st.frac * 100);
      gauge = `<div class="td-prog"><div class="td-pt"><i style="width:${pct}%"></i><b style="left:${pct}%"></b></div>
        <div class="td-pl"><span>${st.prev.high ? 'PM' : 'BM'} ${timeOf(st.prev.t)}</span><em>${pct} % de la ${st.rising ? 'montée' : 'descente'}</em><span>${st.next.high ? 'PM' : 'BM'} ${timeOf(st.next.t)}</span></div></div>`;
    }
    const html = `<div class="td-hl"><small>${head}</small><b>${fmtH(st.h, med)}</b><span class="${st.rising ? 'up' : 'dn'}">${st.rising ? '↑ Marée montante' : '↓ Marée descendante'}</span></div><div class="td-nx"><p>${when}</p>${st.next ? bellBtn(st.next) : ''}</div>${gauge}`;
    if (html === S.lastHero) return;
    S.lastHero = html;
    el.innerHTML = html;
    const b = el.querySelector('.td-bell');
    if (b) b.onclick = () => remind(JSON.parse(b.dataset.bell));
  }

  // ---------- cases : chacune avec sa ligne d'explication ----------
  function stats(st) {
    const el = $('#tdStats');
    if (!el || !S.port) return;
    st = st || nowState();
    const port = S.port, med = port.med;
    const cells = [];
    if (!med && st.pm) {
      const c = st.pm.c || coefficient(st.pm.t), w = coefWord(c);
      cells.push(['coef', 'Coefficient', String(c), COEF_SENSE[w]]);
    }
    if (st.prev && st.next) {
      const mr = portSpan(port).mean, rg = Math.abs(st.next.h - st.prev.h);
      cells.push(['range', 'Marnage', fmtH(rg, med), 'écart haute/basse mer · ' + (rg > mr * 1.15 ? 'plus fort que' : rg < mr * 0.85 ? 'plus faible que' : 'proche de') + ' la moyenne (' + fmtH(mr, med) + ')']);
      const k = Math.abs(st.rate) / st.maxRate;
      const nearEt = Math.min(S.t - st.prev.t, st.next.t - S.t) < 35 * MIN;
      const word = nearEt ? 'Étale' : k > 0.72 ? 'Fort' : k > 0.38 ? 'Modéré' : 'Faible';
      cells.push(['current', 'Courant', word, (st.rising ? 'flot (mer qui monte)' : 'jusant (mer qui descend)') + ' · étale vers ' + timeOf(st.next.t)]);
    }
    const r = st.rate, tw = st.twelfth, rc = Math.round(Math.abs(r) * 100);
    const pace = tw == null ? '' : tw === 3 || tw === 4 ? 'eau rapide' : tw === 1 || tw === 6 ? 'eau lente' : 'eau moyenne';
    const rv = med ? (Math.abs(r) * 100).toFixed(1).replace('.', ',') : String(rc);
    cells.push(['speed', 'Vitesse', (+rv.replace(',', '.') ? (r >= 0 ? '+' : '−') : '') + rv + ' cm', 'en 10 min' + (tw ? ' · ' + tw + (tw === 1 ? 're' : 'e') + ' heure de marée, ' + pace : '')]);
    if (st.prev && st.next) cells.push(['dur', st.rising ? 'Durée de la montée' : 'Durée de la descente', dur(st.next.t - st.prev.t), 'de ' + timeOf(st.prev.t) + ' à ' + timeOf(st.next.t) + ' · moyenne 6 h 12']);
    cells.push(['level', 'Niveau', fmtD(st.h - port.z0, med), (st.h >= port.z0 ? 'au-dessus' : 'en dessous') + ' du niveau moyen du port']);
    const pr = pressureAt(port, S.t);
    if (pr) { const d = (1013 - pr) / 100; cells.push(['press', 'Pression', (d >= 0 ? '+' : '−') + Math.round(Math.abs(d) * 100) + ' cm', Math.round(pr) + ' hPa · ' + (Math.abs(d) < 0.04 ? 'effet faible' : d > 0 ? 'mer un peu plus haute' : 'mer un peu plus basse')]); }
    const html = `<div class="td-grid">${cells.map(([k, a, b, c]) => `<button class="td-cell${S.expl === k ? ' on' : ''}" data-x="${k}"><small>${a}</small><b>${b}</b><span>${c}</span></button>`).join('')}</div>${S.expl && EXPL[S.expl] ? `<p class="td-expl">${EXPL[S.expl]}</p>` : '<p class="td-tip">Toucher une case pour le détail.</p>'}`;
    if (html === S.lastStats) return;
    S.lastStats = html;
    el.innerHTML = html;
    el.querySelectorAll('.td-cell').forEach((b) => (b.onclick = () => { S.expl = S.expl === b.dataset.x ? null : b.dataset.x; S.lastStats = ''; stats(); }));
  }

  // ---------- rendu groupé (une fois par image) ----------
  function render() {
    if (!S.on || !S.port || !$('#tdCurve')) return;
    draw();
    const st = nowState();
    hero(st);
    stats(st);
    const dl = sameDay(S.t, Date.now()) ? 'Aujourd’hui' : dayLabel(S.t);
    const d = $('#tdDay'); if (d && d.textContent !== dl) d.textContent = dl;
    const nb = $('#tdNow'); if (nb) nb.classList.toggle('off', Math.abs(S.t - Date.now()) < 5 * MIN);
    body.querySelectorAll('#tdZoom button').forEach((b) => b.setAttribute('aria-pressed', String(Math.abs(+b.dataset.z - S.span) < HOUR)));
    const di = $('#tdDate'); if (di && document.activeElement !== di) { const x = L(S.t); di.value = x.y + '-' + String(x.m).padStart(2, '0') + '-' + String(x.d).padStart(2, '0'); }
    const k = Math.floor((S.t - todayStart()) / DAY);
    if (k !== S.coefDay) { S.coefDay = k; drawCoefs(); }
    if (!S.port.med) { const x = L(S.t), mk = x.y + '-' + x.m + '-' + x.d; if (mk !== S.moonKey) { S.moonKey = mk; const m = $('#tdMoon'); if (m) m.innerHTML = moonText(S.t); } }
  }
  const schedule = () => { if (!S.raf) S.raf = requestAnimationFrame(() => { S.raf = 0; render(); }); };

  // ---------- la grande courbe ----------
  function draw() {
    const c = $('#tdCurve');
    if (!c) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = c.clientWidth, H = c.clientHeight;
    if (!W) return;
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const port = S.port;
    const t0 = S.t - S.span / 2, t1 = S.t + S.span / 2;
    const { lo, hi } = portSpan(port);
    const top = 46, bot = H - 22;
    const X = (t) => ((t - t0) / (t1 - t0)) * W;
    const Y = (v) => bot - ((v - lo) / (hi - lo)) * (bot - top);
    const cks = chunksFor(port, t0 - HOUR, t1 + HOUR);
    // nuit (Soleil couché) et crépuscule : bandes continues
    const band = (test, col) => {
      g.fillStyle = col;
      for (const ck of cks) {
        let a = -1;
        for (let i = 0; i <= ck.sun.length; i++) {
          const on = i < ck.sun.length && test(ck.sun[i]);
          if (on && a < 0) a = i;
          if (!on && a >= 0) {
            const x0 = Math.max(0, X(ck.a + (a - 0.5) * 10 * MIN)), x1 = Math.min(W, X(ck.a + (i - 0.5) * 10 * MIN));
            if (x1 > x0) g.fillRect(Math.floor(x0), 20, Math.ceil(x1) - Math.floor(x0), bot - 20);
            a = -1;
          }
        }
      }
    };
    band((v) => v < -0.8, 'rgba(0,4,16,.22)');
    band((v) => v < -6, 'rgba(0,4,16,.3)');
    // jours (minuit local) et heures
    g.font = '600 10.5px -apple-system,system-ui,sans-serif';
    g.textAlign = 'center';
    const hstep = S.span <= 1.6 * DAY ? 3 : S.span <= 3.6 * DAY ? 6 : 12;
    const p0 = L(t0);
    let day = dayStart(p0.y, p0.m, p0.d);
    for (let guard = 0; day < t1 && guard < 12; guard++) {
      const q = L(day + HOUR), next = dayStart(...ymdNext(q, 1));
      for (let hh = 0; hh < 24; hh += hstep) {
        const t = day + hh * HOUR, x = X(t);
        if (x < -20 || x > W + 20) continue;
        if (hh === 0) { g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(Math.round(x), 18, 1, bot - 18); }
        else { g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(Math.round(x), top - 8, 1, bot - top + 8); }
        if (x > 10 && x < W - 10) { g.fillStyle = 'rgba(255,255,255,.45)'; g.fillText(hh + 'h', x, H - 6); }
      }
      // nom du jour, centré sur la partie visible de la journée
      const xa = Math.max(0, X(day)), xb = Math.min(W, X(next));
      const today = sameDay(day + HOUR, Date.now());
      const labs = today ? ['Aujourd’hui', 'auj.'] : [JOURS[q.wd] + ' ' + q.d + ' ' + MOIS[q.m - 1], JOURS[q.wd] + ' ' + q.d, String(q.d)];
      const lab = labs.find((l) => g.measureText(l).width < xb - xa - 8);
      if (lab) { g.fillStyle = today ? '#ffd27a' : 'rgba(255,255,255,.75)'; g.fillText(lab, (xa + xb) / 2, 12); }
      day = next;
    }
    // aire et courbe
    const pts = [];
    for (const ck of cks) for (let i = 0; i < ck.h.length; i++) { const t = ck.a + i * STEP; if (t >= t0 - STEP && t <= t1 + STEP) pts.push([X(t), Y(ck.h[i])]); }
    const grd = g.createLinearGradient(0, top, 0, bot);
    grd.addColorStop(0, 'rgba(70,214,205,.5)'); grd.addColorStop(1, 'rgba(40,120,200,.04)');
    if (pts.length) {
      g.beginPath(); g.moveTo(pts[0][0], bot);
      for (const [x, y] of pts) g.lineTo(x, y);
      g.lineTo(pts[pts.length - 1][0], bot); g.closePath(); g.fillStyle = grd; g.fill();
      g.beginPath();
      pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.strokeStyle = '#7fe9e0'; g.lineWidth = 2.2; g.lineJoin = 'round'; g.stroke();
    }
    // niveau moyen
    if (port.z0 > lo && port.z0 < hi) { g.strokeStyle = 'rgba(255,255,255,.3)'; g.setLineDash([4, 5]); g.lineWidth = 1; g.beginPath(); g.moveTo(0, Y(port.z0)); g.lineTo(W, Y(port.z0)); g.stroke(); g.setLineDash([]); }
    // pleines et basses mers : heure, et coefficient au-dessus des pleines mers
    const showTime = S.span <= 3.6 * DAY;
    let lastHi = -99, lastLo = -99;
    for (const ck of cks) for (const e of ck.ext) {
      const x = X(e.t);
      if (x < -10 || x > W + 10) continue;
      const y = Y(e.h);
      g.beginPath(); g.arc(x, y, 3.4, 0, 7); g.fillStyle = e.high ? '#bff7f2' : '#5aa8e6'; g.fill();
      const lx = Math.min(W - 18, Math.max(18, x));
      if (e.high) {
        if (x - lastHi < (showTime ? 40 : 30)) continue;
        lastHi = x;
        if (showTime) { g.fillStyle = 'rgba(255,255,255,.88)'; g.fillText(timeOf(e.t), lx, y - 8); }
        if (e.c) {
          const cy = showTime ? y - 24 : y - 10, big = e.c >= 100;
          g.fillStyle = big ? 'rgba(255,210,122,.22)' : 'rgba(255,255,255,.1)';
          g.beginPath(); g.roundRect ? g.roundRect(lx - 13, cy - 10, 26, 14, 6) : g.rect(lx - 13, cy - 10, 26, 14); g.fill();
          g.fillStyle = big ? '#ffd27a' : 'rgba(255,255,255,.8)'; g.fillText(String(e.c), lx, cy + 1);
        }
      } else if (showTime) {
        if (x - lastLo < 40) continue;
        lastLo = x;
        g.fillStyle = 'rgba(190,220,255,.85)'; g.fillText(timeOf(e.t), lx, Math.min(bot + 12, y + 15));
      }
    }
    // repère « maintenant » s'il est visible ailleurs qu'au centre
    const x = W / 2, xn = X(Date.now());
    if (xn > 4 && xn < W - 4 && Math.abs(xn - x) > 6) {
      g.strokeStyle = 'rgba(255,210,122,.75)'; g.setLineDash([2, 3]); g.lineWidth = 1; g.beginPath(); g.moveTo(xn, 20); g.lineTo(xn, bot); g.stroke(); g.setLineDash([]);
    }
    // curseur fixe au centre : l'instant étudié
    const y = Y(hAt(port, S.t));
    g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x - 0.75, 18, 1.5, bot - 18);
    g.beginPath(); g.arc(x, y, 8, 0, 7); g.fillStyle = 'rgba(255,255,255,.22)'; g.fill();
    g.beginPath(); g.arc(x, y, 5, 0, 7); g.fillStyle = '#fff'; g.fill();
  }

  // ---------- gestes sur la courbe ----------
  function stopAnim() { if (S.anim) cancelAnimationFrame(S.anim); S.anim = 0; }
  // glissement animé vers un instant
  function goTo(t, scrollUp, instant) {
    stopAnim();
    t = clampT(t);
    if (scrollUp) body.scrollTo({ top: 0, behavior: 'smooth' });
    if (instant || Math.abs(t - S.t) > 20 * DAY) { S.t = t; schedule(); return; }
    const a = S.t, t00 = performance.now(), d = Math.min(700, 250 + Math.abs(t - a) / DAY * 120);
    const step = (now) => {
      const f = Math.min(1, (now - t00) / d), e = 1 - Math.pow(1 - f, 3);
      S.t = a + (t - a) * e; render();
      S.anim = f < 1 ? requestAnimationFrame(step) : 0;
    };
    S.anim = requestAnimationFrame(step);
  }
  function zoomTo(span) {
    stopAnim();
    const a = S.span, t00 = performance.now();
    const step = (now) => {
      const f = Math.min(1, (now - t00) / 320), e = 1 - Math.pow(1 - f, 3);
      S.span = Math.exp(Math.log(a) + (Math.log(span) - Math.log(a)) * e); render();
      S.anim = f < 1 ? requestAnimationFrame(step) : 0;
    };
    S.anim = requestAnimationFrame(step);
  }
  function showHint() {
    let seen = false;
    try { seen = localStorage.getItem(HKEY) === '1'; } catch (e) { /* */ }
    const h = $('#tdHint');
    if (h) h.hidden = seen;
    S.hint = !seen;
  }
  function hideHint() {
    if (!S.hint) return;
    S.hint = false;
    try { localStorage.setItem(HKEY, '1'); } catch (e) { /* */ }
    const h = $('#tdHint'); if (h) { h.classList.add('out'); setTimeout(() => (h.hidden = true), 300); }
  }
  function bindCurve() {
    const c = $('#tdCurve');
    const P = new Map();
    let g0 = null, vel = 0, lastX = 0, lastT = 0, moved = false;
    const dist = () => { const [a, b] = [...P.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; };
    const start = () => {
      const v = [...P.values()];
      g0 = { t: S.t, span: S.span, x: v[0].x, d: v.length > 1 ? dist() : 0, cx: v.length > 1 ? (v[0].x + v[1].x) / 2 : v[0].x };
    };
    c.onpointerdown = (e) => {
      stopAnim();
      try { c.setPointerCapture(e.pointerId); } catch (er) { /* */ }
      P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (P.size === 1) { moved = false; vel = 0; lastX = e.clientX; lastT = performance.now(); }
      start();
    };
    c.onpointermove = (e) => {
      if (!P.has(e.pointerId) || !g0) return;
      P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const W = c.clientWidth || 1;
      if (P.size >= 2) {
        const v = [...P.values()], cx = (v[0].x + v[1].x) / 2;
        S.span = Math.max(SPAN_MIN, Math.min(SPAN_MAX, g0.span * g0.d / dist()));
        S.t = clampT(g0.t - (cx - g0.cx) * S.span / W);
        moved = true;
      } else {
        const dx = e.clientX - g0.x;
        if (Math.abs(dx) > 4) moved = true;
        S.t = clampT(g0.t - dx * S.span / W);
        const now = performance.now(), dt = now - lastT;
        if (dt > 0) vel = 0.7 * vel + 0.3 * ((e.clientX - lastX) / dt);
        lastX = e.clientX; lastT = now;
      }
      if (moved) hideHint();
      schedule();
    };
    const up = (e) => {
      if (!P.has(e.pointerId)) return;
      const multi = P.size > 1;
      P.delete(e.pointerId);
      if (P.size) { start(); vel = 0; return; }
      const W = c.clientWidth || 1;
      if (!moved) {
        // toucher : la courbe glisse jusqu'à l'instant touché
        const r = c.getBoundingClientRect();
        goTo(S.t + ((e.clientX - r.left) / W - 0.5) * S.span);
        return;
      }
      // élan après un glissement rapide
      if (!multi && performance.now() - lastT < 80 && Math.abs(vel) > 0.25) {
        let v = vel, prev = performance.now();
        const step = (now) => {
          const dt = now - prev; prev = now;
          S.t = clampT(S.t - v * dt * S.span / W); v *= Math.pow(0.992, dt);
          render();
          S.anim = Math.abs(v) > 0.02 ? requestAnimationFrame(step) : 0;
        };
        S.anim = requestAnimationFrame(step);
      }
    };
    c.onpointerup = up;
    c.onpointercancel = up;
    c.onwheel = (e) => {
      e.preventDefault(); stopAnim();
      const W = c.clientWidth || 1;
      if (e.ctrlKey || Math.abs(e.deltaY) > Math.abs(e.deltaX)) S.span = Math.max(SPAN_MIN, Math.min(SPAN_MAX, S.span * Math.exp(e.deltaY * 0.004)));
      else S.t = clampT(S.t + e.deltaX * S.span / W);
      hideHint(); schedule();
    };
  }

  // ---------- 30 jours de coefficients ----------
  function coefVals() {
    const port = S.port, med = port.med, t0 = todayStart();
    return memo('cv' + port.name + t0, () => {
      const sc = scan(port, t0, 31), vals = [];
      for (let k = 0; k < 30; k++) {
        const a = t0 + k * DAY, b = a + DAY;
        const ex = sc.filter((e) => e.t >= a && e.t < b);
        if (med) { let m = 0; for (let i = 1; i < ex.length; i++) m = Math.max(m, Math.abs(ex[i].h - ex[i - 1].h)); vals.push(m * 100); } else vals.push(Math.max(0, ...ex.filter((e) => e.high).map((e) => e.c)));
      }
      const moons = [];
      for (const [ph, full] of [[180, true], [0, false]]) {
        let t = findPhase(t0 - DAY, ph, 1);
        while (t && t < t0 + 30 * DAY) { moons.push({ k: (t - t0) / DAY - 0.5, full }); t = findPhase(t + 2 * DAY, ph, 1); }
      }
      return { t0, vals, moons };
    });
  }
  function drawCoefs() {
    const c = $('#tdCoefs');
    if (!c) return;
    const med = S.port.med;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = c.clientWidth, H = c.clientHeight;
    if (!W) return;
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const { t0, vals, moons } = coefVals();
    const lo = med ? 0 : 20, hi = med ? Math.max(10, ...vals) * 1.1 : 120;
    const top = 22, bot = H - 20, cw = (W - 16) / 30, X = (k) => 8 + (k + 0.5) * cw, Y = (v) => bot - (v - lo) / (hi - lo) * (bot - top);
    g.font = '600 10px -apple-system,system-ui,sans-serif'; g.textAlign = 'center';
    if (!med) { g.strokeStyle = 'rgba(255,210,122,.45)'; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(0, Y(100)); g.lineTo(W, Y(100)); g.stroke(); g.setLineDash([]); }
    const sel = Math.floor((S.t - t0) / DAY);
    if (sel >= 0 && sel < 30) { g.fillStyle = 'rgba(255,255,255,.1)'; g.beginPath(); g.roundRect ? g.roundRect(X(sel) - cw / 2, top - 6, cw, bot - top + 6, 4) : g.rect(X(sel) - cw / 2, top - 6, cw, bot - top + 6); g.fill(); }
    const bw = Math.max(3, cw - 3);
    vals.forEach((v, k) => {
      g.fillStyle = k === sel ? '#fff' : !med && v >= 100 ? '#ffd27a' : 'rgba(70,214,205,.75)';
      const y = Y(v);
      g.beginPath(); g.roundRect ? g.roundRect(X(k) - bw / 2, y, bw, bot - y, 2) : g.rect(X(k) - bw / 2, y, bw, bot - y); g.fill();
    });
    g.fillStyle = 'rgba(255,255,255,.5)';
    for (let k = 0; k < 30; k += 7) { const p = L(t0 + k * DAY + HOUR); g.fillText(k === 0 ? 'auj.' : p.d + ' ' + MOIS[p.m - 1], Math.max(18, X(k)), H - 5); }
    for (const m of moons) {
      g.beginPath(); g.arc(X(m.k), 10, 5, 0, 7);
      if (m.full) { g.fillStyle = '#eef1f8'; g.fill(); } else { g.strokeStyle = '#a9c4ff'; g.lineWidth = 1.4; g.stroke(); }
    }
    if (sel >= 0 && sel < 30) { g.fillStyle = '#fff'; g.fillText(med ? Math.round(vals[sel]) + ' cm' : String(vals[sel]), Math.min(W - 14, Math.max(14, X(sel))), Y(vals[sel]) - 4); }
  }
  function bindCoefs() {
    const c = $('#tdCoefs');
    let down = false;
    const at = (e) => {
      const r = c.getBoundingClientRect(), W = r.width;
      const k = Math.max(0, Math.min(29, Math.floor((e.clientX - r.left - 8) / ((W - 16) / 30))));
      const t0 = todayStart(), tod = S.t - (t0 + Math.floor((S.t - t0) / DAY) * DAY);
      return t0 + k * DAY + (tod >= 0 && tod < DAY ? tod : 12 * HOUR);
    };
    c.onpointerdown = (e) => { down = true; try { c.setPointerCapture(e.pointerId); } catch (er) { /* */ } goTo(at(e)); };
    c.onpointermove = (e) => { if (down) { const t = clampT(at(e)); if (Math.abs(t - S.t) > HOUR) { stopAnim(); S.t = t; schedule(); } } };
    c.onpointerup = c.onpointercancel = () => { down = false; };
  }

  // ---------- choix du port ----------
  function openPorts() {
    const p = place();
    const list = ports().map((x) => ({ x, km: distKm(p.lat, p.lon, x.lat, x.lon) })).sort((a, b) => a.km - b.km);
    const box = $('#tdPorts');
    box.innerHTML = `<div class="tp-card"><div class="tp-h"><b>Port de référence</b><button class="tp-x" aria-label="Fermer">${ICONS.close}</button></div>
      <button class="tp-row${S.auto ? ' on' : ''}" data-n=""><span>Automatique</span><small>le plus proche : ${esc(list[0].x.name)}</small></button>
      ${list.map(({ x, km }) => `<button class="tp-row${!S.auto && S.port === x ? ' on' : ''}" data-n="${esc(x.name)}"><span>${esc(x.name)}</span><small>${Math.round(km)} km${x.med ? ' · Méditerranée' : ''}</small></button>`).join('')}</div>`;
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add('open'));
    const close = () => { box.classList.remove('open'); setTimeout(() => (box.hidden = true), 220); };
    box.onclick = (e) => {
      if (e.target === box || e.target.closest('.tp-x')) return close();
      const r = e.target.closest('.tp-row');
      if (r) { close(); setPort(r.dataset.n || null); }
    };
  }
  $('#tdTopBtn').onclick = () => { if (!$('#tdTopBtn').disabled) openPorts(); };

  function enter(t, demo) {
    override = demo || null;
    S.on = true;
    S.t = t || Date.now();
    S.span = DAY; S.expl = null;
    view.hidden = false;
    document.body.classList.add('tidemode');
    body.scrollTop = 0;
    build();
    requestAnimationFrame(() => { S.coefDay = null; render(); });
  }
  function exit() {
    if (!S.on) return;
    stopAnim();
    S.on = false;
    override = null;
    view.hidden = true;
    $('#tdPorts').hidden = true;
    document.body.classList.remove('tidemode');
    api.onExit && api.onExit();
  }
  // démonstration pour le guide : la courbe avance puis revient (aucun geste demandé)
  function demoPan() {
    const a = S.t, t00 = performance.now();
    let id = 0;
    const step = (now) => {
      const f = ((now - t00) % 4000) / 4000;
      S.t = a + Math.sin(f * Math.PI * 2) * 5 * HOUR; render();
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(id); S.t = a; schedule(); };
  }
  $('#tdClose').onclick = () => exit();
  window.addEventListener('resize', () => { if (!S.on) return; S.coefDay = null; schedule(); });
  return { enter, exit, get on() { return S.on; }, info: (lat, lon) => portFor({ lat, lon }), state: S, draw: render, goTo, zoomTo, demoPan };
}
