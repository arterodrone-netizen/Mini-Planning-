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
import { renderPorts, portListHTML, distKm } from './ports.js';
import { dayStart, addDays, hm, dayLong, dayShort, duration, meters, num, parts, sameDay, weekdayLetter, HOUR } from './time.js';

// ——— Données ———
const ports = DATA.ports;
for (const p of ports) p.tz = p.id.startsWith('st_helier') ? 'Europe/Jersey' : 'Europe/Paris';
T.prepare(ports);

// ——— État ———
const st = {
  profile: store.get('profile', null),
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
  const coefs = T.coefficients(new Date(day - 864e5), new Date(end + 864e5));
  const longCoefs = T.coefficients(new Date(Math.min(app.now, day) - 864e5), new Date(Math.max(app.now, day) + 32 * 864e5));
  const all = coefs.concat(longCoefs);
  const coefAt = t => T.coefAt(t, all);
  const exDay = ex.filter(e => e.t >= day && e.t < end);
  const sun = A.sunEvents(day, port.lat, port.lon);
  const r = port.ram;
  const ymin = Math.min(0, ...tl.map(p => p.h)) , ymax = Math.max(r ? r.phma : 0, ...tl.map(p => p.h)) + 0.2;
  const coefDay = Math.max(...coefs.filter(c => c.t >= day && c.t < end).map(c => c.c));
  let upCache = null;
  X = {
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
function updateHero() {
  const x = X, t = x.cursor, live = app.cursor == null && app.now >= x.day && app.now < x.end;
  const tl = x.tl;
  const h = interp(tl, t);
  const rate = (interp(tl, t + HOUR / 4) - interp(tl, t - HOUR / 4)) * 2;
  const { next } = around(x.ex, t);
  hero.set({ h, ymin: x.ymin, ymax: x.ymax, sunAlt: A.sunAltitude(t, x.port.lat, x.port.lon), elong: A.elongation(t) });
  countTo($('#heroH'), h, v => num(v));
  $('#whenLab').textContent = live ? 'Maintenant' : `${sameDay(x.tz, t, app.now) ? 'Aujourd\'hui' : dayShort(x.tz, t)} · ${hm(x.tz, t)}`;
  $('#nowBtn').classList.toggle('live', live);
  const up = rate > 0.02, down = rate < -0.02;
  $('#heroTrend').innerHTML = `<i class="${up ? 'u' : down ? 'd' : 'e'}">${up ? I.up : down ? I.down : I.clock}</i>${up ? 'La mer monte' : down ? 'La mer descend' : 'Étale'} <span>${up || down ? `${rate > 0 ? '+' : '−'}${Math.abs(Math.round(rate * 100))} cm/h` : ''}</span>`;
  $('#heroNext').innerHTML = next ? `${next.high ? 'Pleine mer' : 'Basse mer'} dans <b>${duration(next.t - t)}</b> · ${hm(x.tz, next.t)} · ${meters(next.h)}` : '';
  const c = x.coefAt(t);
  const cb = $('#coefBadge');
  cb.className = 'coef-badge ' + coefClass(c);
  countTo(cb.querySelector('b'), c, v => Math.round(v));
  cb.querySelector('span').textContent = coefLabel(c);
}

// ——— Page Marée ———
let chartApi = null;
function dayStrip(x) {
  const tz = x.tz, today = dayStart(tz, app.now);
  let a = addDays(tz, today, -2);
  if (x.day < a || x.day > addDays(tz, today, 27)) a = addDays(tz, x.day, -2);
  const cs = T.coefficients(new Date(a), new Date(addDays(tz, a, 31)));
  let h = '';
  for (let i = 0; i < 30; i++) {
    const d = addDays(tz, a, i), e = addDays(tz, d, 1);
    const c = Math.max(...cs.filter(v => v.t >= d && v.t < e).map(v => v.c));
    const p = parts(tz, d + 12 * HOUR);
    h += `<button class="dchip press${d === x.day ? ' sel' : ''}${d === today ? ' today' : ''}" data-day="${d}" aria-label="${dayLong(tz, d + 12 * HOUR)}, coefficient ${c}">
      <span class="dc-w">${d === today ? 'Auj.' : weekdayLetter(tz, d + 12 * HOUR)}</span><span class="dc-d">${p.d}</span><span class="dc-c ${coefClass(c)}">${isFinite(c) ? c : ''}</span></button>`;
  }
  return h;
}

function renderTide(animate = true) {
  const x = compute();
  const prof = profileById(st.profile), mod = MODULES[prof.id];
  const today = dayStart(x.tz, app.now);
  const body = $('#tideBody');
  const sun = x.sun, elong = A.elongation(x.day + 12 * HOUR);
  body.innerHTML = `
  <div class="daybar">
    <button class="icon-btn press" data-shift="-1" aria-label="Jour précédent">${I.chevronLeft}</button>
    <div class="days" id="dayStrip">${dayStrip(x)}</div>
    <button class="icon-btn press" data-shift="1" aria-label="Jour suivant">${I.chevronRight}</button>
  </div>
  <section class="card chart-card">
    <div class="chart-head"><h2>${x.day === today ? 'Aujourd\'hui' : dayLong(x.tz, x.day + 12 * HOUR)}</h2><span class="muted small">${x.day === today ? dayLong(x.tz, x.day + 12 * HOUR) : ''}</span></div>
    <svg id="chart" class="chart" role="img" aria-label="Courbe de marée de la journée"></svg>
    <p class="chart-help">${I.tide}<span>Fais glisser ton doigt sur la courbe pour voir la hauteur d'eau à chaque instant.</span></p>
  </section>
  <div class="extremes">${x.exDay.map(e => { const c = x.coefAt(e.t); return `<div class="ext-tile ${e.high ? 'hi' : 'lo'}"><span class="et-k">${e.high ? 'Pleine mer' : 'Basse mer'}</span><b>${hm(x.tz, e.t)}</b><span class="et-h">${meters(e.h)}</span>${e.high ? `<span class="pill ${coefClass(c)}">coef ${c}</span>` : ''}</div>`; }).join('')}</div>
  <div id="profileArea">${mod.render(x)}</div>
  <section class="card sunmoon">
    <div><span class="sm-i">${I.sunrise}</span><span class="sm-k">Lever</span><b>${sun.rise ? hm(x.tz, sun.rise) : '–'}</b></div>
    <div><span class="sm-i">${I.sunset}</span><span class="sm-k">Coucher</span><b>${sun.set ? hm(x.tz, sun.set) : '–'}</b></div>
    <div><span class="sm-i moon">${moonSVG(elong, 22)}</span><span class="sm-k">Lune</span><b>${A.phaseName(x.day + 12 * HOUR)}</b></div>
  </section>
  <p class="disclaimer">${I.info}<span>Prédictions astronomiques pour une pression normale, sans vent. Hauteurs au-dessus du zéro des cartes. ${x.port.datumComputed ? 'Zéro des cartes estimé pour ce port. ' : ''}Ne remplace pas les documents officiels pour la navigation.</span></p>`;
  drawChart(animate);
  mod.bind?.(body, x, rerenderProfile);
  updateHero();
  const sel = body.querySelector('.dchip.sel');
  if (sel) { const s = $('#dayStrip'); s.scrollLeft = sel.offsetLeft - s.clientWidth / 2 + sel.clientWidth / 2; }
  if (animate) stagger(body);
}
function drawChart(animate) {
  const x = X, prof = profileById(st.profile), mod = MODULES[prof.id];
  chartApi = tideChart($('#chart'), {
    tz: x.tz, start: x.day, end: x.end, tl: x.tl, ex: x.ex, ymin: x.ymin, ymax: x.ymax, sun: x.sun, now: app.now,
    cursor: app.cursor, bands: mod.bands(x), threshold: mod.threshold?.(x) ?? null, animate,
    onScrub: t => { app.cursor = t; updateHero(); },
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
  $('meta[name=theme-color]')?.setAttribute('content', '#0B2545');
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

// ——— Accueil (premier lancement) ———
function onboarding() {
  const o = $('#onb');
  o.hidden = false;
  o.innerHTML = `
  <div class="onb-step" id="onb1">
    <img src="icons/icon.svg" alt="" class="onb-logo" width="88" height="88">
    <h1>Les marées,<br>enfin lisibles.</h1>
    <p class="muted">Dis-nous ce que tu fais au bord de l'eau : l'appli mettra en avant ce qui compte pour toi.</p>
    <div class="prof-grid">${profileCards(null)}</div>
  </div>
  <div class="onb-step" id="onb2" hidden>
    <h1>Ton port</h1>
    <p class="muted">Tu pourras en changer à tout moment.</p>
    <button class="btn ghost press" data-locate-onb>${I.locate} Me localiser</button>
    <div class="search"><span>${I.search}</span><input id="onbSearch" type="search" placeholder="Rechercher un port" aria-label="Rechercher un port"></div>
    <div id="onbList">${portListHTML(app)}</div>
  </div>`;
  o.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
  stagger(o, '.onb-logo, h1, p, .prof-card');
  o.addEventListener('click', e => {
    const pc = e.target.closest('[data-profile]');
    if (pc) {
      st.profile = pc.dataset.profile; save(); renderHeader();
      pc.classList.add('on');
      setTimeout(() => {
        swapViews($('#onb1'), $('#onb2'), 1);
        stagger($('#onb2'), '.group-t, .port-row');
      }, reduced() ? 0 : 260);
      return;
    }
    if (e.target.closest('[data-locate-onb]')) { locate(() => { $('#onbList').innerHTML = portListHTML(app); }); return; }
    const pp = e.target.closest('[data-port]');
    if (pp) {
      e.stopPropagation();
      st.port = pp.dataset.port; save();
      app.day = dayStart(app.port.tz, app.now);
      renderHeader(); go('maree');
      o.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(1.04)' }], { duration: reduced() ? 1 : 380, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => { o.hidden = true; o.innerHTML = ''; };
    }
  });
  o.addEventListener('input', e => { if (e.target.id === 'onbSearch') $('#onbList').innerHTML = portListHTML(app, e.target.value); });
}

// ——— Événements ———
function bind() {
  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('#onb')) return;
    let b;
    if ((b = t.closest('.tab'))) return go(b.dataset.tab);
    if ((b = t.closest('[data-tab]'))) return go(b.dataset.tab);
    if (t.closest('#portBtn')) { $('#sheetPortList').innerHTML = portListHTML(app); $('#sheetSearch').value = ''; return showSheet($('#sheetPort')); }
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
    if ((b = t.closest('[data-locate]'))) return locate(() => { const l = $('#portList') ; if (l) l.innerHTML = portListHTML(app); });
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
    if (t.closest('#nowBtn')) { app.cursor = null; app.day = dayStart(app.port.tz, app.now); return app.tab === 'maree' ? renderTide(true) : go('maree'); }
  });
  $('#sheetSearch').addEventListener('input', e => { $('#sheetPortList').innerHTML = portListHTML(app, e.target.value); });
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

// ——— Démarrage ———
function start() {
  $('#tabs').innerHTML = `<span id="tabInd" class="tab-ind"></span>` + [['maree', 'Marée', I.tide], ['calendrier', 'Calendrier', I.calendar], ['comprendre', 'Comprendre', I.learn], ['ports', 'Ports', I.ports]]
    .map(([id, l, ic]) => `<button class="tab press" data-tab="${id}">${ic}<span>${l}</span></button>`).join('');
  $('#portBtn .chev').innerHTML = I.chevronDown;
  $$('[data-close]').forEach(b => b.innerHTML = I.close);
  $('#sheetPort .search span').innerHTML = I.search;
  installPress(); installSheets(); bind();
  hero = new Hero($('#heroCanvas'));
  app.day = dayStart(app.port.tz, app.now);
  renderHeader();
  const tab = location.hash.slice(1);
  app.tab = TABS.includes(tab) ? tab : 'maree';
  $$('.view').forEach(v => v.hidden = v.id !== 'view-' + app.tab);
  go(app.tab, false);
  requestAnimationFrame(moveIndicator);
  document.fonts?.ready.then(moveIndicator);
  if (!st.profile) onboarding();
  if ('serviceWorker' in navigator && location.protocol === 'https:' && !location.hostname.endsWith('claude.ai') && !location.hostname.endsWith('claudeusercontent.com')) {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
}
start();
