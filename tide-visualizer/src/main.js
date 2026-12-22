import DATA from '../data/ports.json';
import * as T from './tide.js';
import * as A from './astro.js';
import { I, PI, moonSVG } from './icons.js';
import { $, $$, esc, installPress, installSheets, showSheet, hideSheet, swapViews, stagger, countTo, toast, store, reduced } from './ui.js';
import { tideChart, interp } from './chart.js';
import { Hero } from './hero.js';
import { PROFILES, profileById, MODULES, FACTS, coefLabel, coefClass, around } from './profiles.js';
import { renderCalendar } from './calendar.js';
import { renderLearn } from './learn.js';
import { renderPorts, portListHTML, hydrate } from './ports.js';
import { weatherFor, weatherAt, sector, knots, windWord, seaWord } from './weather.js';
import { dayStart, addDays, hm, dayLong, dayShort, duration, meters, num, parts, sameDay, weekdayLetter, HOUR } from './time.js';

// ——— Données ———
const ports = DATA.ports;
T.prepare(ports);

// ——— État ———
const st = {
  profile: store.get('profile', 'decouverte'),
  port: store.get('port', 'brest'),
  favs: store.get('favs', []),
  voile: store.get('voile', { draft: 1.5, pilot: 0.5, sonde: 0 }),
  surf: store.get('surf', ['montante']),
};
const save = () => { for (const k of ['profile', 'port', 'favs', 'voile', 'surf']) store.set(k, st[k]); };

const app = {
  ports, st, here: null,
  get port() { return ports.find(p => p.id === st.port) || ports.find(p => p.id === 'brest'); },
  now: Date.now(),
  day: null,          // début du jour affiché (UTC)
  cursor: null,       // instant choisi sur la courbe (null = maintenant)
  calMonth: null,
  tab: 'maree',
  bigCache: null,
  bigTides() {
    if (this.bigCache && this.bigCache.k === dayStart('Europe/Paris', this.now)) return this.bigCache.v;
    const cs = T.coefficients(new Date(this.now), new Date(this.now + 366 * 864e5)).filter(c => c.c >= 100);
    const byDay = new Map();
    for (const c of cs) { const k = dayStart('Europe/Paris', c.t); if (!byDay.has(k) || byDay.get(k).c < c.c) byDay.set(k, c); }
    const v = [...byDay.values()];
    this.bigCache = { k: dayStart('Europe/Paris', this.now), v };
    return v;
  },
};

// ——— Calculs du jour ———
let X = null;
function compute() {
  const port = app.port, tz = port.tz, day = app.day, end = addDays(tz, day, 1);
  const tl = T.timeline(port, new Date(day - 2 * HOUR), new Date(end + 2 * HOUR), 300);
  const ex = T.extremes(port, new Date(day - 864e5), new Date(end + 864e5));
  const CF = port.coef ? T.coefficients : (a, b) => T.localStrength(port, a, b);
  const coefs = CF(new Date(day - 864e5), new Date(end + 864e5));
  const longCoefs = CF(new Date(Math.min(app.now, day) - 864e5), new Date(Math.max(app.now, day) + 32 * 864e5));
  const all = coefs.concat(longCoefs);
  const coefAt = t => T.coefAt(t, all);
  const exDay = ex.filter(e => e.t >= day && e.t < end);
  const sun = A.sunEvents(day, port.lat, port.lon);
  const r = port.ram;
  const ymin = Math.min(0, ...tl.map(p => p.h)) , ymax = Math.max(r ? r.phma : 0, ...tl.map(p => p.h)) + 0.2;
  const coefDay = Math.max(...coefs.filter(c => c.t >= day && c.t < end).map(c => c.c));
  const dh = tl.filter(p => p.t >= day && p.t < end).map(p => p.h);
  const dlo = Math.min(...dh), dhi = Math.max(...dh);
  const hy = dhi - dlo < 1.2
    ? [Math.floor((dlo - 0.25) * 10) / 10, Math.ceil((dhi + 0.2) * 10) / 10]
    : [Math.max(Math.floor(ymin), Math.floor(dlo - 0.8)), Math.ceil(dhi + 0.6)];
  let upCache = null;
  X = {
    hy,
    port, tz, day, end, tl, ex, exDay, coefAt, sun, ymin: Math.floor(ymin), ymax, st, save, now: app.now,
    get cursor() { return app.cursor ?? (app.now >= day && app.now < end ? app.now : day + 12 * HOUR); },
    coefDay: isFinite(coefDay) ? coefDay : coefAt(day + 12 * HOUR),
    fact: FACTS[Math.floor(day / 864e5) % FACTS.length],
    upcoming(n) {
      if (!upCache) upCache = T.extremes(port, new Date(app.now), new Date(app.now + n * 864e5));
      return upCache;
    },
  };
  return X;
}

// ——— Bandeau ———
let hero;
const ORD = ['1re', '2e', '3e', '4e', '5e', '6e'];
function updateHero(fast = false) {
  const x = X, t = x.cursor, live = app.cursor == null && app.now >= x.day && app.now < x.end;
  const tl = x.tl;
  const h = interp(tl, t);
  const rate = (interp(tl, t + HOUR / 4) - interp(tl, t - HOUR / 4)) * 2;
  const { prev, next } = around(x.ex, t);
  hero.set({ h, ymin: x.hy[0], ymax: x.hy[1], sunAlt: A.sunAltitude(t, x.port.lat, x.port.lon), elong: A.elongation(t),
    marks: dayMarks(x), textBottom: $('#heroTrend').offsetTop + $('#heroTrend').offsetHeight });
  if (fast) { $('#heroH').textContent = num(h); $('#heroH')._v = h; } else countTo($('#heroH'), h, v => num(v));
  $('#whenTime').textContent = hm(x.tz, t);
  $('#whenLab').textContent = playing ? 'lecture' : live ? 'maintenant' : sameDay(x.tz, t, app.now) ? 'aujourd\'hui · ↺' : `${dayShort(x.tz, t)} · ↺`;
  $('#nowBtn').classList.toggle('live', live);
  const up = rate > 0.02, down = rate < -0.02;
  $('#heroTrend').innerHTML = `<i class="${up ? 'u' : down ? 'd' : 'e'}">${up ? I.up : down ? I.down : I.clock}</i><span>${up ? 'Monte' : down ? 'Descend' : 'Étale'}${next ? ` · ${next.high ? 'Pleine mer' : 'Basse mer'} <b>${hm(x.tz, next.t)}</b>` : ''}</span>`;
  // Blocs « l'essentiel » sous la courbe : suivent l'heure choisie
  const en = $('#essNext');
  if (en) {
    const after = next ? x.ex.find(e => e.t > next.t) : null;
    en.innerHTML = next ? `<span class="k-k">${next.high ? 'Prochaine pleine mer' : 'Prochaine basse mer'}</span><b>${hm(x.tz, next.t)}</b><span class="k-v">${meters(next.h)} · dans ${duration(next.t - t)}</span>${after ? `<span class="k-s">puis ${after.high ? 'pleine mer' : 'basse mer'} à ${hm(x.tz, after.t)} · ${meters(after.h)}</span>` : ''}` : '';
    en.className = 'ess-tile wide ' + (next?.high ? 'hi' : 'lo');
  }
  const eh = $('#essHour');
  if (eh && prev && next) {
    const k = (t - prev.t) / (next.t - prev.t), n = Math.min(5, Math.floor(k * 6));
    const strong = n === 2 || n === 3, weak = n === 0 || n === 5;
    eh.innerHTML = `<span class="k-k">Heure de marée</span><span class="hh-bar ${next.high ? 'up' : 'dn'}">${[0, 1, 2, 3, 4, 5].map(i => `<i class="${i < n ? 'f' : i === n ? 'c' : ''}" style="--w:${[1, 2, 3, 3, 2, 1][i]}"></i>`).join('')}</span><span class="k-v">${ORD[n]} heure de ${next.high ? 'montée' : 'descente'}</span><span class="k-s">${up || down ? `${rate > 0 ? '+' : '−'}${Math.abs(Math.round(rate * 100))} cm/h · ` : ''}${strong ? '<em class="hot">l\'eau bouge le plus vite</em>' : weak ? 'l\'eau bouge peu' : 'l\'eau bouge vite'}</span>`;
  }
  const cb = $('#coefBadge');
  if (x.port.coef) {
    const c = x.coefAt(t);
    cb.className = 'coef-badge ' + coefClass(c);
    if (fast) { cb.querySelector('b').textContent = c; cb.querySelector('b')._v = c; } else countTo(cb.querySelector('b'), c, v => Math.round(v));
    cb.querySelector('span').textContent = coefLabel(c);
  } else {
    const rg = prev && next ? Math.abs(next.h - prev.h) : 0;
    cb.className = 'coef-badge nocoef';
    cb.querySelector('b').textContent = rg < 1 ? Math.round(rg * 100) : num(rg, 1);
    cb.querySelector('span').textContent = rg < 1 ? 'cm de marnage' : 'm de marnage';
  }
  updateWx(t);
}

// ——— Météo marine ———
function loadWx(port) {
  if (app.wxPort !== port.id) { app.wxPort = port.id; app.wx = null; }
  const d = weatherFor(port, nd => { app.wxLoading = false; if (app.wxPort === port.id) { if (nd) app.wx = nd; if (X && app.tab === 'maree') updateHero(true); } });
  if (d) app.wx = d;
  app.wxLoading = !d;
}
// Unité du vent selon l'activité : nœuds pour la mer, km/h pour les autres
const wUnit = () => st.profile === 'voile' || st.profile === 'surf' ? 'nds' : 'km/h';
const wVal = kmh => Math.round(wUnit() === 'nds' ? knots(kmh) : kmh);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function updateWx(t) {
  const w = weatherAt(app.wx, t), pill = $('#wxPill'), tile = $('#essWx');
  hero.setWx(w);
  const setAvoid = () => { hero.s.avoid = pill.hidden ? null : { x: pill.offsetLeft, y: pill.offsetTop }; };
  if (!w) {
    pill.hidden = true; setAvoid();
    if (tile) {
      const last = app.wx ? app.wx.t0 + (app.wx.n - 1) * HOUR : null;
      tile.hidden = !app.wx && !app.wxLoading;
      tile.classList.add('off');
      tile.innerHTML = `<span class="k-k">${I.wind} Mer et vent</span><span class="k-s">${app.wx ? (t > last ? `Prévisions météo disponibles jusqu'au ${dayLong(X.tz, last)}.` : 'Pas de météo pour ce moment.') : 'Chargement de la météo…'}</span>`;
    }
    return;
  }
  const arrow = `<i class="wx-ar" style="--rot:${(w.dir + 180) % 360}deg">${I.arrowN}</i>`;
  pill.hidden = false;
  pill.innerHTML = `${arrow}<b>${wVal(w.wind)}</b><small>${wUnit()}</small>${w.wave != null ? `<span class="wx-sep"></span>${I.wave}<b>${num(w.wave, 1)}</b><small>m</small>` : ''}`;
  setAvoid();
  pill.setAttribute('aria-label', `Vent ${wVal(w.wind)} ${wUnit()} de ${sector(w.dir)}${w.wave != null ? `, vagues ${num(w.wave, 1)} m` : ''}. Voir la météo marine.`);
  if (!tile) return;
  tile.hidden = false; tile.classList.remove('off');
  const sea = w.wave != null ? `, mer ${seaWord(w.wave)}` : '';
  const sw = w.swell != null && w.swell >= 0.2 ? w.swell : null;
  const surge = w.surge != null && Math.abs(w.surge) >= 5
    ? `<span class="wx-surge ${w.surge > 0 ? 'up' : 'dn'}">Pression ${Math.round(w.p)} hPa : la mer devrait être environ <b>${Math.abs(w.surge)} cm plus ${w.surge > 0 ? 'haute' : 'basse'}</b> que prévu.</span>`
    : `<span class="wx-surge">Pression ${Math.round(w.p)} hPa : pas d'effet notable sur la hauteur d'eau.</span>`;
  tile.innerHTML = `<span class="k-k">${I.wind} Mer et vent<em>${cap(windWord(w.wind))} de ${sector(w.dir)}${sea}</em></span>
    <div class="wx-cols">
      <div>${arrow}<b>${wVal(w.wind)}<small> ${wUnit()}</small></b><span>de ${sector(w.dir)} · rafales ${wVal(w.gust)}</span></div>
      ${w.wave != null ? `<div>${I.wave}<b>${num(w.wave, 1)}<small> m</small></b><span>${sw != null ? `houle ${num(sw, 1)} m · ${Math.round(w.sper)} s` : `vagues · ${Math.round(w.wper)} s`}</span></div>` : ''}
      ${w.sst != null ? `<div>${I.thermo}<b>${Math.round(w.sst)}<small> °C</small></b><span>dans l'eau</span></div>` : ''}
    </div>
    ${surge}
    <span class="wx-src">Prévisions Open-Meteo</span>`;
}

// Repères sur la mer : la plus haute et la plus basse eau du jour
function dayMarks(x) {
  const hi = x.exDay.filter(e => e.high), lo = x.exDay.filter(e => !e.high);
  const out = [];
  if (hi.length) { const e = hi.reduce((a, b) => b.h > a.h ? b : a); out.push({ h: e.h, high: true, label: `Pleine mer ${num(e.h)} m` }); }
  if (lo.length) { const e = lo.reduce((a, b) => b.h < a.h ? b : a); out.push({ h: e.h, high: false, label: `Basse mer ${num(e.h)} m` }); }
  return out;
}

// Lecture accélérée de la journée : 24 h en 12 s
let playing = null;
function setCursorAll(t, fast) {
  app.cursor = t;
  chartApi?.setCursor(t);
  updateHero(fast);
}
function stopPlay() {
  if (!playing) return;
  cancelAnimationFrame(playing.raf); playing = null;
  $('#playBtn').innerHTML = I.play; $('#playBtn').classList.remove('on');
  rerenderProfile(false); updateHero();
}
function togglePlay() {
  if (playing) return stopPlay();
  const x = X;
  let t = x.cursor;
  if (t >= x.end - 15 * 6e4) t = x.day;
  playing = { last: performance.now() };
  $('#playBtn').innerHTML = I.pause; $('#playBtn').classList.add('on');
  const step = now => {
    const dt = now - playing.last; playing.last = now;
    t += dt * (24 * HOUR / 12000);
    if (t >= X.end - 6e4) { setCursorAll(X.end - 6e4, true); return stopPlay(); }
    setCursorAll(t, true);
    playing.raf = requestAnimationFrame(step);
  };
  playing.raf = requestAnimationFrame(step);
}
// Glisser horizontalement sur la mer : toute la largeur = 12 h
function installHeroDrag() {
  const el = $('#hero');
  let s = null;
  el.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    s = { x: e.clientX, y: e.clientY, t: X.cursor, on: false, id: e.pointerId };
  });
  el.addEventListener('pointermove', e => {
    if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (!s.on) {
      if (Math.abs(dx) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) { s = null; return; }
      s.on = true; stopPlay(); el.setPointerCapture(s.id); el.classList.add('dragging');
    }
    let t = s.t + dx / el.clientWidth * 12 * HOUR;
    t = Math.round(Math.max(X.day, Math.min(X.end - 6e4, t)) / 6e4) * 6e4;
    setCursorAll(t, true);
  });
  const end = () => { if (s?.on) { el.classList.remove('dragging'); rerenderProfile(false); updateHero(); } s = null; };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}

// ——— Page Marée ———
let chartApi = null;
function dayStrip(x) {
  const tz = x.tz, today = dayStart(tz, app.now);
  let a = addDays(tz, today, -2);
  if (x.day < a || x.day > addDays(tz, today, 27)) a = addDays(tz, x.day, -2);
  const cs = x.port.coef ? T.coefficients(new Date(a), new Date(addDays(tz, a, 31))) : [];
  let h = '';
  for (let i = 0; i < 30; i++) {
    const d = addDays(tz, a, i), e = addDays(tz, d, 1);
    const c = Math.max(...cs.filter(v => v.t >= d && v.t < e).map(v => v.c));
    const p = parts(tz, d + 12 * HOUR);
    h += `<button class="dchip press${d === x.day ? ' sel' : ''}${d === today ? ' today' : ''}" data-day="${d}" aria-label="${dayLong(tz, d + 12 * HOUR)}, coefficient ${c}">
      <span class="dc-w">${d === today ? 'Auj.' : weekdayLetter(tz, d + 12 * HOUR)}</span><span class="dc-d">${p.d}</span>${isFinite(c) ? `<span class="dc-c ${coefClass(c)}">${c}</span>` : ''}</button>`;
  }
  return h;
}

function renderTide(animate = true) {
  stopPlay();
  const x = compute();
  loadWx(x.port);
  const prof = profileById(st.profile), mod = MODULES[prof.id];
  const today = dayStart(x.tz, app.now);
  const body = $('#tideBody');
  const sun = x.sun, elong = A.elongation(x.day + 12 * HOUR);
  const hs = x.tl.filter(p => p.t >= x.day && p.t < x.end);
  let vmax = { r: 0, t: x.day };
  for (let i = 3; i < hs.length - 3; i++) { const r = (hs[i + 3].h - hs[i - 3].h) * 2; if (Math.abs(r) > Math.abs(vmax.r)) vmax = { r, t: hs[i].t }; }
  const hiH = Math.max(...hs.map(p => p.h)), loH = Math.min(...hs.map(p => p.h));
  $('#chartTop').innerHTML = `
  <section class="card chart-card">
    <div class="chart-head">
      <button class="icon-btn sm press" data-shift="-1" aria-label="Jour précédent">${I.chevronLeft}</button>
      <h2>${x.day === today ? 'Aujourd\'hui' : dayLong(x.tz, x.day + 12 * HOUR)}</h2>
      ${x.port.coef ? `<span class="ch-coef pill ${coefClass(x.coefDay)}">coef ${x.coefDay}</span>` : ''}
      <button class="icon-btn sm press" data-shift="1" aria-label="Jour suivant">${I.chevronRight}</button>
    </div>
    <svg id="chart" class="chart" role="img" aria-label="Courbe de marée de la journée : fais glisser le doigt pour changer l'heure"></svg>
  </section>`;
  const FORM = { semi: ['Semi-diurne', '2 pleines mers par jour'], 'mixte-semi': ['Mixte', '2 marées par jour, inégales'], 'mixte-diurne': ['Mixte diurne', 'souvent 1 seule marée par jour'], diurne: ['Diurne', '1 pleine mer par jour'] }[x.port.form];
  body.innerHTML = `
  <h3 class="ess-t">${I.tide} L'essentiel</h3>
  <div class="ess">
    <div id="essNext" class="ess-tile wide"></div>
    <div id="essWx" class="ess-tile wx" hidden></div>
    <div id="essHour" class="ess-tile"></div>
    ${x.port.coef
      ? `<div class="ess-tile ${coefClass(x.coefDay)}"><span class="k-k">Coefficient du jour</span><b class="kc">${x.coefDay}</b><span class="k-s">${coefLabel(x.coefDay).toLowerCase()}</span></div>`
      : `<div class="ess-tile"><span class="k-k">Type de marée</span><b class="sm">${FORM[0]}</b><span class="k-s">${FORM[1]}</span></div>`}
    <div class="ess-tile"><span class="k-k">Marnage du jour</span><b>${hiH - loH < 1 ? Math.round((hiH - loH) * 100) + '<small> cm</small>' : num(hiH - loH) + '<small> m</small>'}</b><span class="k-s">de ${meters(loH)} à ${meters(hiH)}</span></div>
    <div class="ess-tile"><span class="k-k">Variation la plus rapide</span><b>${Math.abs(Math.round(vmax.r * 100))}<small> cm/h</small></b><span class="k-s">${vmax.r > 0 ? 'en montée' : 'en descente'}, vers ${hm(x.tz, vmax.t)}</span></div>
  </div>
  <div id="profileArea">${mod.render(x)}</div>
  <h3 class="ess-t">${I.clock} Pleines et basses mers du jour</h3>
  <div class="extremes">${x.exDay.map(e => { const c = x.coefAt(e.t); return `<div class="ext-tile ${e.high ? 'hi' : 'lo'}"><span class="et-k">${e.high ? 'Pleine mer' : 'Basse mer'}</span><b>${hm(x.tz, e.t)}</b><span class="et-h">${meters(e.h)}</span>${e.high && x.port.coef ? `<span class="pill ${coefClass(c)}">coef ${c}</span>` : ''}</div>`; }).join('')}</div>
  <h3 class="days-t">${I.calendar} Les autres jours</h3>
  <div class="daybar">
    <button class="icon-btn press" data-shift="-1" aria-label="Jour précédent">${I.chevronLeft}</button>
    <div class="days" id="dayStrip">${dayStrip(x)}</div>
    <button class="icon-btn press" data-shift="1" aria-label="Jour suivant">${I.chevronRight}</button>
  </div>

  <section class="card sunmoon">
    <div><span class="sm-i">${I.sunrise}</span><span class="sm-k">Lever</span><b>${sun.rise ? hm(x.tz, sun.rise) : '–'}</b></div>
    <div><span class="sm-i">${I.sunset}</span><span class="sm-k">Coucher</span><b>${sun.set ? hm(x.tz, sun.set) : '–'}</b></div>
    <div><span class="sm-i moon">${moonSVG(elong, 22)}</span><span class="sm-k">Lune</span><b>${A.phaseName(x.day + 12 * HOUR)}</b></div>
  </section>
  <p class="disclaimer">${I.info}<span>Prédictions astronomiques pour une pression normale, sans vent. Hauteurs au-dessus du zéro des cartes. ${x.port.datumComputed ? 'Zéro des cartes estimé pour ce port. ' : ''}${x.port.kind === 'sec' ? `Ce port n'a pas de marégraphe : sa marée est calculée à partir de ${x.port.from.map(f => esc(ports.find(p => p.id === f[0])?.name || f[0])).join(' et ')}, avec les niveaux officiels du SHOM. Heures à ± ${x.port.unc} min environ. ` : ''}${!x.port.coef ? 'Le coefficient de marée ne concerne que la Manche et l\'Atlantique. ' : ''}Ne remplace pas les documents officiels pour la navigation.</span></p>`;
  drawChart(animate);
  mod.bind?.(body, x, rerenderProfile);
  updateHero();
  const sel = $('#dayStrip .dchip.sel');
  if (sel) { const s = $('#dayStrip'); s.scrollLeft = sel.offsetLeft - s.clientWidth / 2 + sel.clientWidth / 2; }
  if (animate) stagger(body);
}
// Petites marées : la courbe zoome sur la journée pour rester lisible.
function chartRange(x) {
  if (x.hy[1] - x.hy[0] >= 2.5) return { ymin: x.ymin, ymax: x.ymax };
  const hs = x.tl.filter(p => p.t >= x.day && p.t < x.end).map(p => p.h);
  const lo = Math.min(...hs), hi = Math.max(...hs), r = Math.max(0.1, hi - lo);
  return { ymin: lo - 0.35 * r, ymax: hi + 0.5 * r };
}
function drawChart(animate) {
  const x = X, prof = profileById(st.profile), mod = MODULES[prof.id];
  chartApi = tideChart($('#chart'), {
    tz: x.tz, start: x.day, end: x.end, tl: x.tl, ex: x.ex, ...chartRange(x), sun: x.sun, now: app.now,
    cursor: app.cursor, bands: mod.bands(x), threshold: mod.threshold?.(x) ?? null, animate,
    onScrub: t => { stopPlay(); app.cursor = t; updateHero(true); },
    onScrubEnd: () => rerenderProfile(false),
  });
}
function rerenderProfile(full = true) {
  const x = X, mod = MODULES[profileById(st.profile).id];
  const area = $('#profileArea');
  area.innerHTML = mod.render(x);
  mod.bind?.(area, x, rerenderProfile);
  if (full) drawChart(false);
}

// ——— Navigation entre pages ———
const TABS = ['maree', 'calendrier', 'comprendre', 'ports'];
function renderTab(tab) {
  const root = $(`#view-${tab}`);
  if (tab === 'maree') renderTide(true);
  else if (tab === 'calendrier') { app.calMonth ??= app.day; renderCalendar(root, app); stagger(root); }
  else if (tab === 'comprendre') { if (!root.dataset.done) { renderLearn(root, app); root.dataset.done = 1; } stagger(root); }
  else if (tab === 'ports') { renderPorts(root, app); stagger(root, '.view-head, .search, .btn, .group-t, .port-row'); }
}
function go(tab, push = true) {
  stopPlay();
  if (!TABS.includes(tab)) tab = 'maree';
  const prev = app.tab;
  const from = $(`#view-${prev}`), to = $(`#view-${tab}`);
  app.tab = tab;
  $$('.tab').forEach(b => { const on = b.dataset.tab === tab; b.classList.toggle('on', on); b.setAttribute('aria-current', on ? 'page' : 'false'); });
  moveIndicator();
  document.body.dataset.view = tab;
  if (prev !== tab) {
    swapViews(from, to, TABS.indexOf(tab) > TABS.indexOf(prev) ? 1 : -1);
    to.scrollTo(0, 0);
  }
  renderTab(tab);
  if (push && location.hash !== '#' + tab) history.replaceState(null, '', '#' + tab);
}
function moveIndicator() {
  const on = $('.tab.on'), ind = $('#tabInd');
  if (!on) return;
  ind.style.width = on.offsetWidth + 'px';
  ind.style.transform = `translateX(${on.offsetLeft}px)`;
}

// ——— En-tête, profils, ports ———
function renderHeader() {
  const p = app.port, prof = profileById(st.profile);
  $('#portZone').textContent = p.zone;
  $('#portName').textContent = p.name;
  $('#profileBtn').innerHTML = `${PI[prof.id]}<span>${esc(prof.name)}</span>`;
  document.documentElement.style.setProperty('--acc', prof.color);
  document.body.dataset.prof = prof.id;
}
function profileCards(sel) {
  return PROFILES.map(p => `<button class="prof-card press${p.id === sel ? ' on' : ''}" data-profile="${p.id}" style="--pc:${p.color}" aria-pressed="${p.id === sel}">
    <span class="pc-i">${PI[p.id]}</span><span class="pc-t"><b>${p.name}</b><span>${p.desc}</span></span><span class="pc-c">${I.check}</span></button>`).join('');
}
function setProfile(id) {
  st.profile = id; save();
  renderHeader();
  $$('[data-profile]').forEach(b => { const on = b.dataset.profile === id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  if (app.tab === 'maree') renderTide(true);
}
function setPort(id) {
  const same = st.port === id;
  st.port = id; save();
  app.cursor = null;
  app.day = dayStart(app.port.tz, app.now);
  renderHeader();
  if (!same) toast(`Port choisi : ${app.port.name}`);
  go('maree');
}
function setDay(d) {
  app.day = d; app.cursor = null;
  if (app.tab !== 'maree') go('maree'); else renderTide(true);
}
function locate(cb) {
  if (!navigator.geolocation) { toast('La localisation n\'est pas disponible ici.'); return; }
  navigator.geolocation.getCurrentPosition(pos => {
    app.here = { lat: pos.coords.latitude, lon: pos.coords.longitude };
    cb?.();
  }, () => toast('Localisation refusée ou indisponible.'), { timeout: 10000, maximumAge: 600000 });
}

// ——— Événements ———
function bind() {
  document.addEventListener('click', e => {
    const t = e.target;
    let b;
    if ((b = t.closest('.tab'))) return go(b.dataset.tab);
    if ((b = t.closest('[data-tab]'))) return go(b.dataset.tab);
    if (t.closest('#portBtn')) { $('#sheetPortList').innerHTML = portListHTML(app); hydrate($('#sheetPortList'), app); $('#sheetSearch').value = ''; return showSheet($('#sheetPort')); }
    if (t.closest('#profileBtn')) { $('#profList').innerHTML = profileCards(st.profile); return showSheet($('#sheetProfile')); }
    if ((b = t.closest('[data-close]'))) return hideSheet();
    if ((b = t.closest('[data-profile]'))) { setProfile(b.dataset.profile); setTimeout(() => hideSheet(), reduced() ? 0 : 220); return; }
    if ((b = t.closest('[data-fav]'))) {
      const id = b.dataset.fav;
      st.favs = st.favs.includes(id) ? st.favs.filter(v => v !== id) : [...st.favs, id]; save();
      const on = st.favs.includes(id);
      $$(`[data-fav="${id}"]`).forEach(f => { f.classList.toggle('on', on); f.innerHTML = on ? I.starFill : I.star; f.setAttribute('aria-pressed', on); });
      if (on && !reduced()) b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'cubic-bezier(.3,1.6,.5,1)' });
      toast(on ? 'Ajouté aux favoris' : 'Retiré des favoris');
      return;
    }
    if ((b = t.closest('[data-port]'))) { hideSheet(); return setPort(b.dataset.port); }
    if ((b = t.closest('[data-reg]'))) {
      app.portReg = b.dataset.reg;
      for (const l of [$('#portList'), $('#sheetPortList')]) if (l && l.offsetParent) { l.innerHTML = portListHTML(app); hydrate(l, app); stagger(l, '.group-t, .port-row'); centerChip(l); }
      return;
    }
    if ((b = t.closest('[data-locate]'))) return locate(() => { const l = $('#portList') ; if (l) { l.innerHTML = portListHTML(app); hydrate(l, app); } });
    if ((b = t.closest('[data-day]'))) return setDay(+b.dataset.day);
    if ((b = t.closest('[data-goto]'))) { const tt = +b.dataset.goto; app.day = dayStart(app.port.tz, tt); app.cursor = tt; return app.tab === 'maree' ? renderTide(true) : go('maree'); }
    if ((b = t.closest('[data-shift]'))) return setDay(addDays(app.port.tz, app.day, +b.dataset.shift));
    if ((b = t.closest('[data-month]'))) {
      const tz = app.port.tz, p = parts(tz, app.calMonth + 12 * HOUR);
      app.calMonth = dayStart(tz, Date.UTC(p.y, p.m - 1 + +b.dataset.month, 15));
      const root = $('#view-calendrier'); renderCalendar(root, app);
      if (!reduced()) root.querySelector('.coefwrap').animate([{ opacity: 0, transform: `translateX(${+b.dataset.month * 24}px)` }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.9,.25,1)' });
      return;
    }
    if (t.closest('#playBtn')) return togglePlay();
    if (t.closest('#wxPill')) { const el = $('#essWx'); if (el) el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' }); return; }
    if (t.closest('#nowBtn')) { app.cursor = null; app.day = dayStart(app.port.tz, app.now); return app.tab === 'maree' ? renderTide(true) : go('maree'); }
  });
  $('#sheetSearch').addEventListener('input', e => { $('#sheetPortList').innerHTML = portListHTML(app, e.target.value); hydrate($('#sheetPortList'), app); });
  addEventListener('hashchange', () => go(location.hash.slice(1) || 'maree', false));
  addEventListener('resize', () => { moveIndicator(); if (app.tab === 'maree' && X) drawChart(false); });
  // Mise à jour toutes les 30 s
  setInterval(() => {
    const before = app.now;
    app.now = Date.now();
    if (app.tab === 'maree' && X) {
      if (app.cursor == null) updateHero();
      if (Math.floor(before / 3e5) !== Math.floor(app.now / 3e5)) drawChart(false);
    }
  }, 30000);
}

// Garde la puce de région choisie visible dans sa rangée défilante
function centerChip(root) {
  const c = root.querySelector('.reg-chip.on'), row = c?.parentElement; if (!row) return;
  const a = row.getBoundingClientRect(), b = c.getBoundingClientRect();
  row.scrollLeft += (b.left + b.width / 2) - (a.left + a.width / 2);
}

// ——— Démarrage ———
function start() {
  $('#tabs').innerHTML = `<span id="tabInd" class="tab-ind"></span>` + [['maree', 'Marée', I.tide], ['calendrier', 'Calendrier', I.calendar], ['comprendre', 'Comprendre', I.learn], ['ports', 'Ports', I.ports]]
    .map(([id, l, ic]) => `<button class="tab press" data-tab="${id}">${ic}<span>${l}</span></button>`).join('');
  $('#portBtn .chev').innerHTML = I.chevronDown;
  $$('[data-close]').forEach(b => b.innerHTML = I.close);
  $('#sheetPort .search span').innerHTML = I.search;
  installPress(); installSheets(); bind();
  hero = new Hero($('#heroCanvas'));
  $('#playBtn').innerHTML = I.play;
  installHeroDrag();
  app.day = dayStart(app.port.tz, app.now);
  renderHeader();
  const tab = location.hash.slice(1);
  app.tab = TABS.includes(tab) ? tab : 'maree';
  $$('.view').forEach(v => v.hidden = v.id !== 'view-' + app.tab);
  go(app.tab, false);
  requestAnimationFrame(moveIndicator);
  document.fonts?.ready.then(moveIndicator);
  if ('serviceWorker' in navigator && location.protocol === 'https:' && !location.hostname.endsWith('claude.ai') && !location.hostname.endsWith('claudeusercontent.com')) {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
}
start();
