// Mode Marées : vue à part (comme le Système solaire), sans toucher au décor 3D
// Deux onglets : « Maintenant » (la marée en cours, la journée) et « Prévisions » (30 jours, grandes marées, pêche à pied…)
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
const PKEY = 'sunvisualizer:tideport';

// explications des cases (touche une case)
const EXPL = {
  speed: 'La mer ne monte pas à vitesse constante : selon la « règle des douzièmes », elle monte de 1/12 de la marée la 1re heure, 2/12 la 2e, 3/12 la 3e et la 4e, 2/12 la 5e, 1/12 la 6e. Au milieu de la marée, l’eau va le plus vite.',
  current: 'Le courant de marée est faible autour de la pleine et de la basse mer (l’étale : il s’inverse) et le plus fort à mi-marée. Indication générale : près des caps, des goulets et des estuaires, il peut être bien plus fort.',
  range: 'Le marnage est la différence de hauteur entre une pleine mer et la basse mer qui suit. Il est grand en vives-eaux (fort coefficient) et petit en mortes-eaux.',
  dur: 'Durée de la montée (flot) ou de la descente (jusant) en cours, de la dernière basse ou pleine mer à la suivante. Une marée dure en moyenne 6 h 12.',
  level: 'Hauteur d’eau comparée au niveau moyen de la mer dans ce port. Les hauteurs sont comptées depuis le zéro des cartes marines, proche des plus basses mers.',
  press: 'Une pression de l’air basse fait monter la mer d’environ 1 cm par hPa sous 1013 hPa (et la fait baisser quand elle est haute). Le vent peut ajouter ou retirer bien plus. Prévision météo Open-Meteo.',
};

export function initTides(api) {
  const $ = (s) => document.querySelector(s);
  const view = $('#tideView'), body = $('#tdBody'), cv = () => $('#tdCurve');
  let override = null;
  const place = () => override || api.getPlace();
  const off = (p) => Math.round(p.lon / 15) * 60;
  const L = (t) => localYMD(place(), t);
  const dayStart = (y, m, d) => localToUtc(y, m, d, 0, place().tz, off(place()));
  const fmtH = (h, med) => (med ? Math.round(h * 100) + ' cm' : h.toFixed(2).replace('.', ',') + ' m');
  const fmtD = (d, med) => (med ? (d >= 0 ? '+' : '−') + Math.round(Math.abs(d) * 100) + ' cm' : (d >= 0 ? '+' : '−') + Math.abs(d).toFixed(2).replace('.', ',') + ' m');
  const dayLabel = (t) => { const p = L(t); return JOURS[p.wd] + ' ' + p.d + ' ' + MOIS[p.m - 1]; };
  const timeOf = (t) => hm(L(t).min);
  const S = { on: false, t: 0, port: null, km: 0, day0: 0, curve: null, ext: [], drag: false, tab: 'now', expl: null, auto: true };
  const cache = new Map();
  const memo = (k, f) => { if (!cache.has(k)) { if (cache.size > 40) cache.clear(); cache.set(k, f()); } return cache.get(k); };

  // ---------- port ----------
  const pkey = (p) => p.lat.toFixed(2) + ',' + p.lon.toFixed(2);
  const readSel = () => { try { return JSON.parse(localStorage.getItem(PKEY) || '{}'); } catch (e) { return {}; } };
  function info(lat, lon) {
    const { port, km } = nearestPort(lat, lon);
    const ok = inFrance(lat, lon) && km < 160;
    return { port, km, ok };
  }
  // port choisi par l'utilisateur pour ce lieu (sinon le plus proche)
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

  // ---------- calculs ----------
  function nextExt(port, t) { return extremes(port, t, t + 15 * HOUR)[0] || null; }
  function around(port, t) {
    const e = extremes(port, t - 14 * HOUR, t + 14 * HOUR);
    let prev = null, next = null;
    for (const x of e) { if (x.t <= t) prev = x; else if (!next) next = x; }
    return { prev, next };
  }
  const hAt = (port, t) => predictRange(port, t, 1, 1)[0];
  // marnage moyen du port (sur un mois lunaire)
  function meanRange(port) {
    return memo('mr' + port.name, () => {
      const t0 = Date.UTC(2026, 0, 1), e = extremes(port, t0, t0 + 29.53 * DAY);
      let s = 0, n = 0;
      for (let i = 1; i < e.length; i++) if (e[i].high !== e[i - 1].high) { s += Math.abs(e[i].h - e[i - 1].h); n++; }
      return n ? s / n : 0;
    });
  }
  // jours à venir : pleines mers (avec coefficient) et basses mers, par tranches de 30 jours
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
  // texte court pour la pastille du décor
  function pill(t) {
    const p = api.getPlace();
    const { port, km, ok } = portFor(p);
    if (!ok || km > 20) return null;
    const e = nextExt(port, t);
    if (!e) return null;
    return { high: e.high, text: (e.high ? 'Pleine mer ' : 'Basse mer ') + timeOf(e.t), port };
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
        if (S.on && S.tab === 'now' && S.port === port) stats();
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
    api.toast('Rappel prêt : ajoute-le à ton calendrier (alerte 30 min avant)');
  }

  // ---------- rendu ----------
  function build() {
    const p = place();
    const { port, km, ok, auto } = portFor(p);
    S.port = port; S.km = km; S.auto = auto;
    $('#tdWhere').innerHTML = ok ? esc(port.name) + (km < 3 ? '' : ' · ' + Math.round(km) + ' km') + (auto ? '' : ' · <i>choisi</i>') + ' <span class="td-chg">changer</span>' : esc(p.name || '');
    $('#tdTopBtn').disabled = !ok;
    if (!ok) {
      body.innerHTML = `<div class="td-card td-out">${ICONS.wave}<b>Marées disponibles sur les côtes françaises</b><p>Choisis une ville au bord de la Manche, de l’Atlantique ou de la Méditerranée (Corse comprise) pour voir la marée.</p></div>`;
      return;
    }
    const lp = L(S.t);
    S.day0 = dayStart(lp.y, lp.m, lp.d);
    const tabs = `<div class="td-tabs" id="tdTabs" role="tablist"><button data-t="now" aria-pressed="${S.tab === 'now'}">Maintenant</button><button data-t="prev" aria-pressed="${S.tab === 'prev'}">Prévisions</button></div>`;
    const foot = `<p class="td-foot">Calcul hors ligne à partir des mesures des marégraphes du SHOM. Hauteurs au-dessus du zéro des cartes. <b>Indicatif, ne pas utiliser pour la navigation.</b></p>`;
    body.innerHTML = tabs + (S.tab === 'now' ? nowHtml(lp) : prevHtml(lp)) + foot;
    body.querySelectorAll('#tdTabs button').forEach((b) => (b.onclick = () => { if (S.tab === b.dataset.t) return; S.tab = b.dataset.t; S.expl = null; build(); body.scrollTop = 0; }));
    body.querySelectorAll('[data-day]').forEach((b) => (b.onclick = () => goDay(+b.dataset.day)));
    body.querySelectorAll('[data-bell]').forEach((b) => (b.onclick = (ev) => { ev.stopPropagation(); remind(JSON.parse(b.dataset.bell)); }));
    if (S.tab === 'now') {
      $('#tdPrev').onclick = () => { S.t -= DAY; build(); };
      $('#tdNext').onclick = () => { S.t += DAY; build(); };
      $('#tdNow').onclick = () => { S.t = Date.now(); build(); };
      bindCurve();
      draw();
      loadPressure(port);
    } else {
      const di = $('#tdDate');
      if (di) di.onchange = () => { const [y, m, d] = di.value.split('-').map(Number); if (y) { S.t = localToUtc(y, m, d, 12 * 60, place().tz, off(place())); S.tab = 'now'; build(); body.scrollTop = 0; } };
      drawCoefs();
    }
  }
  function goDay(t) { S.t = t; S.tab = 'now'; S.expl = null; build(); body.scrollTo({ top: 0, behavior: 'smooth' }); }
  const sameDay = (a, b) => { const x = L(a), y = L(b); return x.y === y.y && x.m === y.m && x.d === y.d; };
  function ymdNext(p, k) { const d = new Date(Date.UTC(p.y, p.m - 1, p.d + k)); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()]; }
  const bellBtn = (e) => `<button class="td-bell" data-bell='${JSON.stringify({ t: e.t, h: e.h, high: e.high })}' aria-label="Me rappeler">${ICONS.bell}</button>`;

  // ----- onglet Maintenant -----
  function nowHtml(lp) {
    const port = S.port, med = port.med;
    const dayEnd = dayStart(...ymdNext(lp, 1));
    S.ext = extremes(port, S.day0, dayEnd);
    const n = Math.round((dayEnd - S.day0) / (5 * MIN)) + 1;
    S.curve = { t0: S.day0, t1: dayEnd, step: 5 * MIN, h: predictRange(port, S.day0, 5, n), sun: null };
    const rows = S.ext.map((e) => `<li class="${e.high ? 'hi' : 'lo'}"><i>${e.high ? '↑' : '↓'}</i><span>${e.high ? 'Pleine mer' : 'Basse mer'}</span><b>${timeOf(e.t)}</b><em>${fmtH(e.h, med)}</em>${e.high && !med ? `<small class="cf">${coefficient(e.t)}</small>` : '<small></small>'}${bellBtn(e)}</li>`).join('');
    let coefHtml = '';
    if (!med) {
      const cs = S.ext.filter((e) => e.high).map((e) => coefficient(e.t));
      const c = cs.length ? Math.max(...cs) : coefficient(S.day0 + DAY / 2);
      coefHtml = `<div class="td-card td-coef c2"><div class="td-cn"><b>${c}</b><span><em>Coefficient</em>${coefWord(c)}</span></div>
        <div class="td-gauge"><i style="left:${((c - 20) / 100 * 100).toFixed(1)}%"></i></div><div class="td-gl"><span>20</span><span>45</span><span>70</span><span>100</span><span>120</span></div>
        <p class="td-moon">${moonText()}</p></div>`;
    }
    return `
      <div class="td-card td-hero c1" id="tdHero"></div>
      <div class="td-card td-stats c2" id="tdStats"></div>
      <div class="td-card td-graph c1">
        <div class="td-nav"><button id="tdPrev" aria-label="Jour précédent">${ICONS.chevL}</button><b id="tdDay">${sameDay(S.day0 + HOUR, Date.now()) ? 'Aujourd’hui · ' : ''}${dayLabel(S.day0 + HOUR)}</b><button id="tdNext" aria-label="Jour suivant">${ICONS.chevR}</button></div>
        <canvas id="tdCurve" aria-label="Courbe de marée de la journée"></canvas>
        <div class="td-leg"><span><i class="n"></i>nuit</span><span><i class="m"></i>niveau moyen</span></div>
        <ul class="td-list">${rows}</ul>
        <button id="tdNow" class="td-nowb">Maintenant</button>
      </div>
      ${coefHtml}
      ${med ? `<div class="td-card td-med c2"><b>Méditerranée : une marée très faible</b><p>Ici la mer ne monte et ne descend que de quelques centimètres (une vingtaine au plus). Le vent et la pression de l’air changent souvent bien plus le niveau de l’eau que la marée.</p></div>` : ''}`;
  }

  function moonText() {
    const t = S.day0 - 3 * DAY;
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
    const { prev, next } = around(port, t);
    const h = hAt(port, t);
    const rate = (hAt(port, t + 5 * MIN) - hAt(port, t - 5 * MIN)); // m par 10 min
    const rising = next ? next.high : rate > 0;
    let frac = null, twelfth = null, maxRate = null;
    if (prev && next) {
      frac = Math.max(0, Math.min(1, (t - prev.t) / (next.t - prev.t)));
      twelfth = Math.min(6, Math.floor(frac * 6) + 1);
      // vitesse maximale de cette demi-marée (vers le milieu)
      const mid = (prev.t + next.t) / 2;
      maxRate = Math.abs(hAt(port, mid + 5 * MIN) - hAt(port, mid - 5 * MIN)) || 1e-6;
    }
    // heure de marée : écart à la pleine mer la plus proche
    const e = extremes(port, t - 8 * HOUR, t + 8 * HOUR).filter((x) => x.high);
    let pm = null;
    for (const x of e) if (!pm || Math.abs(x.t - t) < Math.abs(pm.t - t)) pm = x;
    return { h, rate, rising, prev, next, frac, twelfth, maxRate, pm };
  }

  function hero() {
    const el = $('#tdHero');
    if (!el || !S.curve) return;
    const med = S.port.med, st = nowState();
    const isNow = Math.abs(S.t - Date.now()) < 90 * MIN;
    let when = '';
    if (st.next) when = `${st.next.high ? 'Pleine mer' : 'Basse mer'}${sameDay(st.next.t, S.t) ? '' : ' demain'} à <b>${timeOf(st.next.t)}</b> <span>(dans ${dur(st.next.t - S.t)})</span>`;
    let gauge = '';
    if (st.prev && st.next) {
      const pct = Math.round(st.frac * 100);
      const pmTxt = st.pm ? (Math.abs(st.pm.t - S.t) < 10 * MIN ? 'pleine mer' : 'PM ' + (S.t > st.pm.t ? '+' : '−') + dur(S.t - st.pm.t)) : '';
      gauge = `<div class="td-prog"><div class="td-pt"><i style="width:${pct}%"></i><b style="left:${pct}%"></b></div>
        <div class="td-pl"><span>${st.prev.high ? 'PM' : 'BM'} ${timeOf(st.prev.t)}</span><em>${pct} % de la ${st.rising ? 'montée' : 'descente'}${pmTxt ? ' · ' + pmTxt : ''}</em><span>${st.next.high ? 'PM' : 'BM'} ${timeOf(st.next.t)}</span></div></div>`;
    }
    el.innerHTML = `<div class="td-hl"><small>${isNow ? 'Maintenant' : 'À ' + timeOf(S.t)}</small><b>${fmtH(st.h, med)}</b><span class="${st.rising ? 'up' : 'dn'}">${st.rising ? '↑ Marée montante' : '↓ Marée descendante'}</span></div><p>${when}</p>${gauge}`;
  }

  function stats() {
    const el = $('#tdStats');
    if (!el) return;
    const port = S.port, med = port.med, st = nowState();
    const cells = [];
    // vitesse
    const r = st.rate, tw = st.twelfth;
    const pace = tw == null ? '' : tw === 3 || tw === 4 ? 'eau rapide' : tw === 1 || tw === 6 ? 'eau lente' : 'eau moyenne';
    const rc = Math.round(Math.abs(r) * 100);
    cells.push(['speed', 'Vitesse', (rc ? (r >= 0 ? '+' : '−') : '') + rc + ' cm', 'en 10 min' + (tw ? ' · ' + tw + (tw === 1 ? 're' : 'e') + ' heure, ' + pace : '')]);
    // courant (indicatif)
    if (st.prev && st.next) {
      const k = Math.abs(r) / st.maxRate;
      const nearEt = Math.min(S.t - st.prev.t, st.next.t - S.t) < 35 * MIN;
      const word = nearEt ? 'Étale' : k > 0.72 ? 'Fort' : k > 0.38 ? 'Modéré' : 'Faible';
      cells.push(['current', 'Courant', word, (st.rising ? 'flot' : 'jusant') + ' · étale vers ' + timeOf(st.next.t)]);
      // durée de la demi-marée
      cells.push(['dur', st.rising ? 'Montée' : 'Descente', dur(st.next.t - st.prev.t), 'de ' + timeOf(st.prev.t) + ' à ' + timeOf(st.next.t)]);
      // marnage
      const mr = meanRange(port), rg = Math.abs(st.next.h - st.prev.h);
      cells.push(['range', 'Marnage', fmtH(rg, med), 'moyenne ' + fmtH(mr, med) + (rg > mr * 1.15 ? ' · fort' : rg < mr * 0.85 ? ' · faible' : '')]);
    }
    // niveau moyen
    cells.push(['level', 'Niveau', fmtD(st.h - port.z0, med), (st.h >= port.z0 ? 'au-dessus' : 'en dessous') + ' du niveau moyen (' + fmtH(port.z0, med) + ')']);
    // pression
    const pr = pressureAt(port, S.t);
    if (pr) { const d = (1013 - pr) / 100; cells.push(['press', 'Pression', (d >= 0 ? '+' : '−') + Math.round(Math.abs(d) * 100) + ' cm', Math.round(pr) + ' hPa · ' + (Math.abs(d) < 0.04 ? 'effet faible' : d > 0 ? 'mer un peu plus haute' : 'mer un peu plus basse')]); }
    el.innerHTML = `<div class="td-grid">${cells.map(([k, a, b, c]) => `<button class="td-cell${S.expl === k ? ' on' : ''}" data-x="${k}"><small>${a}</small><b>${b}</b><span>${c}</span></button>`).join('')}</div>${S.expl && EXPL[S.expl] ? `<p class="td-expl">${EXPL[S.expl]}</p>` : '<p class="td-tip">Touche une case pour l’explication.</p>'}`;
    el.querySelectorAll('.td-cell').forEach((b) => (b.onclick = () => { S.expl = S.expl === b.dataset.x ? null : b.dataset.x; stats(); }));
  }

  // ----- onglet Prévisions -----
  function prevHtml(lp) {
    const port = S.port, med = port.med;
    const today = dayStart(...ymdNext(L(Date.now()), 0));
    // 7 jours à partir du jour affiché
    let week = '';
    for (let k = 0; k < 7; k++) {
      const a = dayStart(...ymdNext(lp, k)), b = dayStart(...ymdNext(lp, k + 1));
      const ex = extremes(port, a, b), his = ex.filter((e) => e.high);
      const cf = med ? 0 : Math.max(0, ...his.map((e) => coefficient(e.t)));
      const rg = ex.length > 1 ? Math.max(...ex.slice(1).map((e, i) => Math.abs(e.h - ex[i].h))) : 0;
      const big = cf >= 100;
      week += `<button class="td-day${big ? ' big' : ''}" data-day="${a + 12 * HOUR}"><span class="d">${sameDay(a + HOUR, Date.now()) ? 'Aujourd’hui' : dayLabel(a + HOUR)}</span>${med ? `<span class="c"><b>${Math.round(rg * 100)} cm</b></span>` : `<span class="c"><i style="width:${Math.max(6, (cf - 20))}%"></i><b>${cf}</b></span>`}<span class="p">${his.map((e) => timeOf(e.t)).join(' · ')}</span>${big ? '<em>Grande marée</em>' : ''}</button>`;
    }
    let html = `<div class="td-card td-week c1"><h4>7 jours</h4>${week}</div>`;
    html += `<div class="td-card td-c30 c2"><h4>${med ? 'Marnage sur 30 jours' : 'Coefficients sur 30 jours'}</h4><canvas id="tdCoefs" aria-label="Courbe des 30 prochains jours"></canvas><div class="td-leg"><span><i class="fm"></i>pleine Lune</span><span><i class="nm"></i>nouvelle Lune</span>${med ? '' : '<span><i class="gm"></i>grande marée (100)</span>'}</div></div>`;
    if (!med) {
      // grandes marées des 12 prochains mois
      const yr = scan(port, today, 365);
      const pms = yr.filter((e) => e.high);
      const ep = [];
      for (const e of pms) {
        if (e.c < 100) continue;
        const last = ep[ep.length - 1];
        if (last && e.t - last.t1 < 1.6 * DAY) { last.t1 = e.t; if (e.c > last.c) { last.c = e.c; last.tm = e.t; } } else ep.push({ t0: e.t, t1: e.t, c: e.c, tm: e.t });
      }
      const top = ep.reduce((a, b) => (!a || b.c > a.c ? b : a), null);
      const range = (x) => (sameDay(x.t0, x.t1) ? dayLabel(x.t0) : dayLabel(x.t0) + ' → ' + dayLabel(x.t1));
      html += `<div class="td-card td-big c2"><h4>Grandes marées</h4>${top ? `<p class="td-top1">La plus forte des 12 prochains mois : <b>coef ${top.c}</b> le ${dayLabel(top.tm)}</p>` : ''}
        ${(ep.indexOf(top) > 4 ? ep.slice(0, 4).concat([top]) : ep.slice(0, 5)).map((x) => `<button class="td-ep${x === top ? ' best' : ''}" data-day="${x.tm}"><span>${range(x)}</span><b>${x.c}</b></button>`).join('') || '<p class="td-none">Aucune grande marée (coef ≥ 100) dans les 12 prochains mois.</p>'}</div>`;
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
      html += `<div class="td-card td-fish c1"><h4>Pêche à pied</h4><p class="td-sub">Les plus basses mers de jour des 3 prochains mois, avec un fort coefficient.</p>${fish.map((e) => `<div class="td-fr" data-day="${e.t}"><span class="d">${dayLabel(e.t)}</span><b>${timeOf(e.t)}</b><em>${fmtH(e.h, false)}</em><small class="cf">${e.c}</small>${bellBtn(e)}</div>`).join('') || '<p class="td-none">Pas de très basse mer de jour dans les 3 prochains mois.</p>'}<p class="td-sub">Sois sur l’estran 1 à 2 h avant la basse mer et remonte dès que la mer remonte.</p></div>`;
    }
    // records des 12 prochains mois
    const yr = scan(port, today, 365);
    let hi = null, lo = null;
    for (const e of yr) { if (e.high && (!hi || e.h > hi.h)) hi = e; if (!e.high && (!lo || e.h < lo.h)) lo = e; }
    html += `<div class="td-card td-rec c2"><h4>Records des 12 prochains mois</h4>
      ${hi ? `<button class="td-ep" data-day="${hi.t}"><span>↑ Plus haute mer · ${dayLabel(hi.t)} ${timeOf(hi.t)}</span><b>${fmtH(hi.h, med)}</b></button>` : ''}
      ${lo ? `<button class="td-ep" data-day="${lo.t}"><span>↓ Plus basse mer · ${dayLabel(lo.t)} ${timeOf(lo.t)}</span><b>${fmtH(lo.h, med)}</b></button>` : ''}</div>`;
    const d = L(S.t);
    html += `<div class="td-card td-pick c1"><h4>Un jour précis</h4><label class="td-date"><span>Choisir une date</span><input type="date" id="tdDate" value="${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}"></label></div>`;
    return html;
  }

  function drawCoefs() {
    const c = $('#tdCoefs');
    if (!c) return;
    const port = S.port, med = port.med;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = c.clientWidth, H = c.clientHeight;
    if (!W) return;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const t0 = dayStart(...ymdNext(L(Date.now()), 0));
    const sc = scan(port, t0, 31);
    // valeur par jour : coefficient maximal (ou marnage maximal en Méditerranée)
    const vals = [];
    for (let k = 0; k < 30; k++) {
      const a = t0 + k * DAY, b = a + DAY;
      const ex = sc.filter((e) => e.t >= a && e.t < b);
      if (med) { let m = 0; for (let i = 1; i < ex.length; i++) m = Math.max(m, Math.abs(ex[i].h - ex[i - 1].h)); vals.push(m * 100); } else vals.push(Math.max(0, ...ex.filter((e) => e.high).map((e) => e.c)));
    }
    const lo = med ? 0 : 20, hi = med ? Math.max(10, ...vals) * 1.1 : 120;
    const top = 22, bot = H - 20, X = (k) => 8 + (k + 0.5) * (W - 16) / 30, Y = (v) => bot - (v - lo) / (hi - lo) * (bot - top);
    g.font = '600 10px -apple-system,system-ui,sans-serif'; g.textAlign = 'center';
    if (!med) { g.strokeStyle = 'rgba(255,210,122,.45)'; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(0, Y(100)); g.lineTo(W, Y(100)); g.stroke(); g.setLineDash([]); }
    // barres
    const bw = Math.max(3, (W - 16) / 30 - 3);
    vals.forEach((v, k) => {
      g.fillStyle = !med && v >= 100 ? '#ffd27a' : k === 0 ? '#bff7f2' : 'rgba(70,214,205,.75)';
      const y = Y(v);
      g.beginPath(); g.roundRect ? g.roundRect(X(k) - bw / 2, y, bw, bot - y, 2) : g.rect(X(k) - bw / 2, y, bw, bot - y); g.fill();
    });
    // étiquettes de dates
    g.fillStyle = 'rgba(255,255,255,.5)';
    for (let k = 0; k < 30; k += 7) { const p = L(t0 + k * DAY + HOUR); g.fillText(p.d + ' ' + MOIS[p.m - 1], Math.max(18, X(k)), H - 5); }
    // pleines et nouvelles Lunes
    for (const [ph, full] of [[180, true], [0, false]]) {
      let t = findPhase(t0 - DAY, ph, 1);
      while (t && t < t0 + 30 * DAY) {
        const k = (t - t0) / DAY - 0.5;
        g.beginPath(); g.arc(X(k), 10, 5, 0, 7);
        if (full) { g.fillStyle = '#eef1f8'; g.fill(); } else { g.strokeStyle = '#a9c4ff'; g.lineWidth = 1.4; g.stroke(); }
        t = findPhase(t + 2 * DAY, ph, 1);
      }
    }
    if (!med) { g.fillStyle = 'rgba(255,255,255,.85)'; const m = Math.max(...vals), k = vals.indexOf(m); g.fillText(String(m), X(k), Y(m) - 4); }
    // toucher un jour → l'onglet Maintenant
    c.onclick = (e) => { const r = c.getBoundingClientRect(); const k = Math.max(0, Math.min(29, Math.floor((e.clientX - r.left - 8) / ((W - 16) / 30)))); goDay(t0 + k * DAY + 12 * HOUR); };
  }

  // ---------- courbe du jour ----------
  function draw() {
    const c = cv();
    if (!c || !S.curve) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = c.clientWidth, H = c.clientHeight;
    if (!W) return;
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const { h, t0, t1, step } = S.curve;
    const port = S.port;
    let lo = Infinity, hi = -Infinity;
    for (const v of h) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    const span = Math.max(hi - lo, port.med ? 0.08 : 0.6);
    const mid = (hi + lo) / 2; lo = mid - span / 2; hi = mid + span / 2;
    const top = 26, bot = H - 22;
    const X = (t) => ((t - t0) / (t1 - t0)) * W;
    const Y = (v) => bot - ((v - lo) / (hi - lo)) * (bot - top);
    // nuit (Soleil couché) et crépuscule en fond
    if (!S.curve.sun) { const a = []; for (let t = t0; t <= t1; t += 10 * MIN) a.push(sunHorizontal(t, port.lat, port.lon).alt); S.curve.sun = a; }
    // regroupe les périodes de nuit (Soleil sous −6°) et de crépuscule en bandes continues
    const sun = S.curve.sun, band = (test, col) => {
      let a = -1;
      for (let i = 0; i <= sun.length; i++) {
        const on = i < sun.length && test(sun[i]);
        if (on && a < 0) a = i;
        if (!on && a >= 0) {
          const x0 = Math.max(0, X(t0 + (a - 0.5) * 10 * MIN)), x1 = Math.min(W, X(t0 + (i - 0.5) * 10 * MIN));
          g.fillStyle = col; g.fillRect(Math.round(x0), top - 8, Math.round(x1) - Math.round(x0), bot - top + 8);
          a = -1;
        }
      }
    };
    band((v) => v < -0.8, 'rgba(0,4,16,.22)');
    band((v) => v < -6, 'rgba(0,4,16,.3)');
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
    // niveau moyen
    if (port.z0 > lo && port.z0 < hi) { g.strokeStyle = 'rgba(255,255,255,.35)'; g.setLineDash([4, 5]); g.lineWidth = 1; g.beginPath(); g.moveTo(0, Y(port.z0)); g.lineTo(W, Y(port.z0)); g.stroke(); g.setLineDash([]); }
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
      const v = hAt(port, S.t);
      const x = X(S.t), y = Y(v);
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x - 0.5, top - 6, 1, bot - top + 6);
      g.beginPath(); g.arc(x, y, 7, 0, 7); g.fillStyle = 'rgba(255,255,255,.22)'; g.fill();
      g.beginPath(); g.arc(x, y, 4.6, 0, 7); g.fillStyle = '#fff'; g.fill();
    }
    hero();
    stats();
  }
  function bindCurve() {
    const c = cv();
    const at = (e) => { const r = c.getBoundingClientRect(); const f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); S.t = S.curve.t0 + f * (S.curve.t1 - S.curve.t0 - MIN); draw(); };
    c.onpointerdown = (e) => { S.drag = true; c.setPointerCapture(e.pointerId); at(e); };
    c.onpointermove = (e) => { if (S.drag) at(e); };
    c.onpointerup = c.onpointercancel = () => { S.drag = false; };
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
    S.tab = 'now'; S.expl = null;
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
    $('#tdPorts').hidden = true;
    document.body.classList.remove('tidemode');
    api.onExit && api.onExit();
  }
  function setTab(t) { if (S.on && S.tab !== t) { S.tab = t; S.expl = null; build(); body.scrollTop = 0; } }
  $('#tdClose').onclick = () => exit();
  window.addEventListener('resize', () => { if (!S.on) return; if (S.tab === 'now') draw(); else drawCoefs(); });
  return { enter, exit, get on() { return S.on; }, pill, info: (lat, lon) => portFor({ lat, lon }), state: S, draw, setTab };
}
