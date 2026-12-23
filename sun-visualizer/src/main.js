// Sun Visualizer : interface et boucle principale
import { SkyScene, displayColor, R } from './scene.js';
import {
  analyseDay, sunHorizontal, localToUtc, tzOffsetMinutes, equToHorizontal,
  phaseName, directionName, fmtMin, fmtDuration,
} from './astro.js';
import { initDrawer, renderDetails, updateChartDot, renderMoonChart, updateMoonChartDot } from './details.js';
import { biomeAt } from './biome.js';
import { ENV_LIST, ENV_NAMES, tdcLoad, tdcReady } from './envs.js';
import { ICONS, moonPhaseSVG, fillIcons } from './icons.js';
import { CLOUD_ALL } from './clouds.js';
import { exposureFor, lighting, skyRadiance, skyLum, sunTransmittance, NIGHT_GLOW } from './atmosphere.js';
import {
  moonHorizontal, eclipticPoleHorizontal, moonIrradianceRatio, surgeFactor, MOON_TINT, analyseMoon,
  lunation, findPhase, moonPhaseName, moonFrame,
} from './moon.js';
import { drawMoon, loadMoonImage } from './moondraw.js';
import { CONST_NAMES } from './skydata.js';
import { CITIES } from './cities.js';
import { initSolar } from './solar.js';
import { skyPlanets } from './planets.js';
import { loadUltra, ultraReady, freeUltra, purgeUltra } from './ultra.js';
import { initMoonLabels, moonFeatureInfo } from './moonlabels.js';
import { initDayLight } from './daylight.js';
import * as AE from 'astronomy-engine';
import { initOrientation } from './orient.js';
import { initWeather, wxClouds, wxEffects, wxText } from './weather.js';
import { initWxFx } from './wxfx.js';
import { initSats, ISS } from './sats.js';
import { initWelcome } from './welcome.js';
import { Birds, Cicadas } from './fauna.js';
import { initPhoto } from './photoui.js';
import { initFovFrame } from './phototools.js';
import { initTides } from './tideui.js';
import { initSkyHub, planetObject, starObject } from './skyhub.js';
import { initPlanetCard } from './planetcard.js';
import { STARCAT } from './starcat.js';
import { initGuide } from './guide.js';
import { obscuration, lunarAt } from './photo.js';
import { DeepZoom } from './deepzoom.js';
import { planNights, objectImage, where, nextRise, TYPE_NAMES, HOW_NAMES, QUALITY, rateItem } from './deepsky.js';

const $ = (s) => document.querySelector(s);
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MONTHS_SHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const SPEEDS = [{ label: '×1', mps: 6 }, { label: '×5', mps: 30 }, { label: '×20', mps: 120 }];
const STORE = 'sunvisualizer:v1';
// année affichée : l'année en cours, ou une autre (dates trouvées par le mode Photo)
let YEAR = new Date().getFullYear();
const realYear = () => new Date().getFullYear();
const dateText = () => state.day + ' ' + MONTHS_SHORT[state.month - 1] + (YEAR !== realYear() ? ' ' + YEAR : '');

// ---------- État ----------
const state = {
  place: { name: 'Paris', detail: 'Île-de-France, France', lat: 48.8566, lon: 2.3522, tz: 'Europe/Paris' },
  month: 1, day: 1, minutes: 720,
  view: 'field', stars: true, lines: true, path: true, planets: true, sats: false, wx: false, sunOff: false,
  playing: false, speed: 0,
  clouds: {}, cloudAmt: 0.5,
  ghost: true, nightPath: true, env: 'auto', cloudQ: 'normal', birds: true, cicadas: true, moonNames: true,
};

function nowInPlace() {
  const now = Date.now();
  const off = state.place.tz ? tzOffsetMinutes(state.place.tz, now) : Math.round(state.place.lon / 15) * 60;
  const d = new Date(now + off * 60000);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), minutes: d.getUTCHours() * 60 + d.getUTCMinutes() };
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) || 'null');
    if (s && s.place && Number.isFinite(s.place.lat) && Number.isFinite(s.place.lon)) {
      // données enregistrées vérifiées une à une : une valeur abîmée ne doit jamais bloquer l'app
      let tz = typeof s.place.tz === 'string' ? s.place.tz : null;
      if (tz) try { new Intl.DateTimeFormat('fr-FR', { timeZone: tz }); } catch (e) { tz = null; }
      const place = { name: String(s.place.name || 'Lieu'), detail: String(s.place.detail || ''), lat: Math.max(-90, Math.min(90, s.place.lat)), lon: ((s.place.lon + 180) % 360 + 360) % 360 - 180, tz };
      const clouds = {};
      if (s.clouds && typeof s.clouds === 'object' && !Array.isArray(s.clouds)) for (const c of CLOUD_ALL) if (s.clouds[c.id] === true) clouds[c.id] = true;
      Object.assign(state, { place, view: ['field', 'dome', 'moon'].includes(s.view) ? s.view : 'field', stars: s.stars !== false, lines: s.lines !== false, path: s.path !== false, speed: Number.isInteger(s.speed) && s.speed >= 0 && s.speed < SPEEDS.length ? s.speed : 0, clouds, cloudAmt: Number.isFinite(s.cloudAmt) ? Math.max(0, Math.min(1, s.cloudAmt)) : 0.5, ghost: s.ghost !== false, nightPath: s.nightPath !== false, env: ENV_NAMES[s.env] || s.env === 'auto' ? s.env : s.biomeOn === false ? 'M' : 'auto', planets: s.planets !== false, sats: s.sats === true, wx: s.wx === true, cloudQ: 'normal' /* à chaque ouverture : qualité Normale */, birds: s.birds !== false, cicadas: s.cicadas !== false, night: s.night === true, moonNames: s.moonNames !== false, guides: s.guides && typeof s.guides === 'object' ? { grid: s.guides.grid === true, ecl: s.guides.ecl === true, mer: s.guides.mer === true, equ: s.guides.equ === true } : {} });
    }
  } catch (e) { /* rien */ }
  const n = nowInPlace();
  state.month = n.month; state.day = n.day; state.minutes = n.minutes;
}
function save() {
  try {
    localStorage.setItem(STORE, JSON.stringify({ place: state.place, view: state.view, stars: state.stars, lines: state.lines, path: state.path, speed: state.speed, clouds: state.clouds, cloudAmt: state.cloudAmt, ghost: state.ghost, nightPath: state.nightPath, env: state.env, cloudQ: state.cloudQ, planets: state.planets, sats: !!state.sats, wx: !!state.wx, birds: state.birds, cicadas: state.cicadas, night: !!state.night, moonNames: state.moonNames !== false, guides: state.guides || {} }));
  } catch (e) { /* rien */ }
}

const daysIn = (m) => new Date(Date.UTC(YEAR, m, 0)).getUTCDate();

// ---------- Météo réaliste ----------
const weather = initWeather({ onData: () => { needUpdate = true; if (typeof syncWxRow === 'function') syncWxRow(); } });
const wxFx = initWxFx($('#wxFx'));
let wxLoading = false;
async function loadWeather(force) {
  if (!state.wx) return;
  wxLoading = true; syncWxRow();
  const r = await weather.load(state.place.lat, state.place.lon, force);
  wxLoading = false; syncWxRow();
  needUpdate = true;
  if (r === 'error' && !weather.hasFor(state.place.lat, state.place.lon) && state.wx) toast('Météo indisponible : pas de connexion');
}
function syncWxRow() {
  const el = $('#wxSub');
  if (!el) return;
  let t = '';
  if (!state.wx) t = 'Le temps qu’il fait ici';
  else if (wxLoading && !weather.hasFor(state.place.lat, state.place.lon)) t = 'Chargement…';
  else if (!weather.hasFor(state.place.lat, state.place.lon)) t = 'Hors connexion';
  else if (cur && cur.wx && cur.wx.outside) t = 'Pas de prévision pour cette date';
  else {
    const m = Math.round((Date.now() - weather.fetched) / 60000);
    t = 'Open-Meteo · ' + (m < 2 ? 'à l’instant' : m < 60 ? 'il y a ' + m + ' min' : 'il y a ' + Math.round(m / 60) + ' h');
  }
  el.textContent = t;
}
let lastWxPill = '';
function updateWxUI(w, useWx) {
  const pill = $('#wxPill');
  let key = '';
  if (useWx) {
    if (!w) key = weather.hasFor(state.place.lat, state.place.lon) ? '' : (wxLoading ? '⏳||Météo…' : '');
    else if (w.outside) key = '📅||Pas de prévision ce jour-là';
    else { const t = wxText(w, cur && cur.alt < -6); key = t.icon + '|' + t.temp + '°|' + t.desc; }
  }
  if (key === lastWxPill) return;
  lastWxPill = key;
  pill.hidden = !key;
  document.body.classList.toggle('wxshow', !!key);
  if (key) {
    const [a, b, c] = key.split('|');
    $('#wxIc').textContent = a; $('#wxT').textContent = b; $('#wxD').textContent = c;
  }
}

// ---------- Écran d'accueil (au démarrage, avant de préparer la 3D) ----------
load();
try { initWelcome(() => state.place); } catch (e) { const w = $('#welcome'); if (w) w.remove(); }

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

// Lumière du ciel selon la hauteur de l'astre : table précalculée (tous les 0,25°), interpolée.
// Glisser le curseur ne demande ainsi presque aucun calcul.
const TAB_LO = -24, TAB_HI = 90, TAB_STEP = 0.25;
const TAB_N = Math.round((TAB_HI - TAB_LO) / TAB_STEP) + 1;
const tab = new Array(TAB_N);
function tabEntry(i) {
  let e = tab[i];
  if (!e) {
    const a = TAB_LO + i * TAB_STEP;
    const light = lighting(a);
    const ng = (v) => v.map((x, k) => Math.max(0, x - NIGHT_GLOW[k]));
    e = { sunL: skyLum(a), light, ng: { sun: light.sun, sinE: light.sinE, sky: ng(light.sky), horizonSun: ng(light.horizonSun), horizonAnti: ng(light.horizonAnti) } };
    tab[i] = e;
  }
  return e;
}
const lerpA = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
const lerpLight = (a, b, f) => ({
  sun: lerpA(a.sun, b.sun, f), sinE: a.sinE + (b.sinE - a.sinE) * f, sky: lerpA(a.sky, b.sky, f),
  horizonSun: lerpA(a.horizonSun, b.horizonSun, f), horizonAnti: lerpA(a.horizonAnti, b.horizonAnti, f),
});
function tabAt(alt) {
  const x = (Math.max(TAB_LO, Math.min(TAB_HI, alt)) - TAB_LO) / TAB_STEP;
  const i = Math.min(TAB_N - 2, Math.floor(x)), f = x - i;
  return [tabEntry(i), tabEntry(i + 1), f];
}
function skyState(alt) {
  const [a, b, f] = tabAt(alt);
  const sunL = a.sunL + (b.sunL - a.sunL) * f;
  const ex = exposureFor(alt, 0, sunL);
  return { sunL, exposure: ex.exposure, La: ex.La, light: lerpLight(a.light, b.light, f) };
}
function moonState(alt) {
  const [a, b, f] = tabAt(alt);
  return { skyL: a.sunL + (b.sunL - a.sunL) * f, light: lerpLight(a.ng, b.ng, f) };
}
// remplissage de la table en tâche de fond, sans gêner les gestes
{
  let i = 0;
  const order = [];
  for (let k = 0; k < TAB_N; k++) order.push(k);
  // d'abord autour de l'horizon (couleurs du lever / coucher)
  order.sort((p, q) => Math.abs(TAB_LO + p * TAB_STEP + 2) - Math.abs(TAB_LO + q * TAB_STEP + 2));
  const step = () => {
    if (i >= order.length) return;
    if (!scrub && !state.playing) for (let n = 0; n < 6 && i < order.length; n++) tabEntry(order[i++]);
    setTimeout(step, 40);
  };
  setTimeout(step, 1500);
}

// Magnitude limite à l'œil nu d'après la luminosité du ciel (formule de Schaefer)
function limitingMag(La) {
  const mu = 12.58 - 2.5 * Math.log10(Math.max(La * 0.2, 1e-7));
  const m = 7.93 - 5 * Math.log10(Math.pow(10, 4.316 - mu / 5) + 1);
  return Math.max(-5, Math.min(6.3, m));
}

let prevDayInfo = null;
let moonDay = null;
function recomputeDay() {
  dayInfo = analyseDay(YEAR, state.month, state.day, state.place);
  moonDay = analyseMoon(YEAR, state.month, state.day, state.place);
  sky.setMoonPath(moonDay.alts, moonDay.azs);
  const noonUtc = localToUtc(YEAR, state.month, state.day, 720, state.place.tz, Math.round(state.place.lon / 15) * 60);
  moonDay.nextFull = findPhase(noonUtc - 43200000, 180, 1);
  moonDay.nextNew = findPhase(noonUtc - 43200000, 0, 1);
  const pd = new Date(Date.UTC(YEAR, state.month - 1, state.day - 1));
  prevDayInfo = analyseDay(pd.getUTCFullYear(), pd.getUTCMonth() + 1, pd.getUTCDate(), state.place);
  sky.setPath(dayInfo.alts, dayInfo.azs, dayInfo.step);
  buildTrack();
  updateDayStats();
}

function update() {
  const utc = localToUtc(YEAR, state.month, state.day, state.minutes, state.place.tz, Math.round(state.place.lon / 15) * 60);
  const s = sunHorizontal(utc, state.place.lat, state.place.lon);
  // « Éteindre le Soleil » (vue Champ) : le ciel est éclairé comme en pleine nuit, le Soleil garde sa vraie place
  const sunOff = !!state.sunOff && state.view === 'field';
  const la = sunOff ? Math.min(s.alt, -24) : s.alt;
  const ss = skyState(la);
  // la Lune : position, phase et clair de Lune
  const mp = moonHorizontal(utc, state.place.lat, state.place.lon);
  const pole = eclipticPoleHorizontal(utc, state.place.lat, state.place.lon);
  let irr = moonIrradianceRatio(mp.phaseAngle, mp.dist);
  // éclipses : part du Soleil cachée par la Lune, ou Lune dans l'ombre de la Terre
  let solarObs = 0, lunar = null;
  if (mp.elong < 3 || mp.elong > 357) {
    const D = Math.PI / 180, a1 = s.alt * D, a2 = mp.alt * D;
    const sep = Math.acos(Math.min(1, Math.sin(a1) * Math.sin(a2) + Math.cos(a1) * Math.cos(a2) * Math.cos((s.az - mp.az) * D))) / D;
    if (s.alt > -1) solarObs = obscuration(0.2666, mp.semi, sep);
  } else if (Math.abs(mp.elong - 180) < 4) {
    const g = lunarAt(utc);
    if (g.pm > 0) {
      lunar = { x: g.dl / g.sm, y: -g.db / g.sm, ru: g.ru / g.sm, rp: g.rp / g.sm };
      irr *= g.um >= 1 ? 0.004 : 1 - 0.95 * Math.max(0, Math.min(1, g.um)) - 0.3 * Math.max(0, Math.min(1, g.pm)) * (g.um > 0 ? 0 : 1);
    }
  }
  let moonL = 0, ml = null;
  if (mp.geoAlt > -14) {
    const ms = moonState(mp.alt);
    moonL = irr * ms.skyL;
    ml = ms.light;
  }
  const ex = moonL > 0 ? exposureFor(la, moonL, ss.sunL) : ss;
  let { exposure, La } = ex;
  // éclipse de Soleil : la lumière baisse (fortement près de la totalité)
  if (solarObs > 0) { const k = solarObs >= 0.999 ? 0.0015 : Math.pow(1 - solarObs, 0.75); exposure *= k; La *= k; }
  const lim = limitingMag(La);
  const moon = {
    alt: mp.alt, geoAlt: mp.geoAlt, az: mp.az, dist: mp.dist, semi: mp.semi, phaseAngle: mp.phaseAngle,
    irr, tint: MOON_TINT, surge: surgeFactor(mp.phaseAngle), light: ml,
    trans: ml ? ml.sun : sunTransmittance(Math.max(mp.alt, 3)),
    // couleur seule (vue Lune, « Couleurs du ciel ») : sous l'horizon on garde la teinte du lever
    tintT: state.view === 'moon' && state.moonTint ? sunTransmittance(Math.max(mp.alt, 0.5)) : null,
    poleAlt: pole.alt, poleAz: pole.az, solarObs, lunar,
  };
  sky.moonTint = !!state.moonTint;
  const doy = Math.round((Date.UTC(YEAR, state.month - 1, state.day) - Date.UTC(YEAR, 0, 1)) / 86400000);
  // météo réaliste (vue Champ) : les nuages et les effets suivent les prévisions de l'heure affichée
  const useWx = !!state.wx && state.view === 'field';
  const wxw = useWx ? weather.at(utc, state.place.lat, state.place.lon) : null;
  if (useWx) {
    const wc = wxClouds(wxw);
    sky.setClouds(wc.sel, 0.5, doy * 1440 + state.minutes, wc.amts);
  } else sky.setClouds(state.clouds, state.cloudAmt, doy * 1440 + state.minutes);
  // planètes : positions vues de la Terre, et hauteur / direction pour leurs noms
  const pl = skyPlanets(utc);
  sky.setPlanets(pl);
  for (const q of pl) Object.assign(q, equToHorizontal(q.ra, q.dec, s.lst, state.place.lat));
  sky.setSky({ sunAlt: la, sunAz: s.az, lst: s.lst, lat: state.place.lat, exposure, La, light: ss.light, limMag: lim, starsOn: state.stars, linesOn: state.lines && state.stars, planetsOn: state.planets !== false, moon });
  sky.pathOn = state.path;
  sky.ghostOn = state.ghost && !sunOff;
  sky.nightPathOn = state.nightPath;
  cur = { ...s, lim, moon: mp, pole, planets: pl, sunOff, wx: wxw, satLabels: cur ? cur.satLabels : null };
  satNext = 0; // les satellites suivent tout de suite l'heure affichée
  // pluie, neige, brouillard
  const fx = useWx ? wxEffects(wxw) : null;
  if (fx) {
    fx.wind = wxw && !wxw.outside ? wxw.wind : 0;
    fx.dim = la > 0 ? 1 : la > -8 ? 0.75 : 0.45;
    fx.look = sky.look.pitch;
  }
  wxFx.set(fx);
  const fog = $('#wxFog');
  if (fx && fx.fog > 0.02) {
    const fc = sky.fog.color, g = (v) => Math.round(255 * Math.min(1, Math.pow(Math.max(0, v), 1 / 2.2)));
    fog.style.background = `linear-gradient(to bottom, rgba(${g(fc.r)},${g(fc.g)},${g(fc.b)},${(fx.fog * 0.55).toFixed(3)}) 0%, rgba(${g(fc.r)},${g(fc.g)},${g(fc.b)},${(fx.fog * 0.95).toFixed(3)}) 55%, rgba(${g(fc.r)},${g(fc.g)},${g(fc.b)},${(fx.fog * 0.8).toFixed(3)}) 100%)`;
    fog.hidden = false;
  } else fog.hidden = true;
  updateWxUI(wxw, useWx);
  try { updateTideSub(); } catch (e) { /* pas encore prêt */ }
  updateLive();
  noonPass();
  dirty = true;
}

// --- passage au midi et au minuit solaires : le curseur s'allume (et vibre sous le doigt) ---
let passPrev = null, passTimer = 0;
function noonPass() {
  const key = state.month * 40 + state.day;
  const m = state.minutes, p = passPrev;
  passPrev = { key, m };
  if (!p || state.view === 'moon' || !dayInfo || dayInfo.noon == null) return;
  let pm = p.m;
  if (p.key !== key) {
    // changement de jour pendant la lecture ou le glissement : on raccorde les minutes
    if (!state.playing && !scrub) return;
    pm = m < 720 ? p.m - 1440 : p.m + 1440;
  }
  if (Math.abs(m - pm) > 240 && !state.playing) return; // un saut, pas un passage
  if (m === pm) return;
  const N = dayInfo.noon, M = N >= 720 ? N - 720 : N + 720;
  const lo = Math.min(m, pm), hi = Math.max(m, pm);
  const hit = x => [x - 1440, x, x + 1440].some(v => v > lo && v <= hi);
  const kind = hit(N) ? 'noon' : hit(M) ? 'mid' : null;
  if (!kind) return;
  for (const id of ['#thumb', '#thumbMini']) {
    const t = $(id);
    t.classList.remove('pass-noon', 'pass-mid');
    void t.offsetWidth;
    t.classList.add('pass-' + kind);
  }
  clearTimeout(passTimer);
  passTimer = setTimeout(() => { $('#thumb').classList.remove('pass-noon', 'pass-mid'); $('#thumbMini').classList.remove('pass-noon', 'pass-mid'); }, 900);
  if (scrub && !state.playing) haptic();
}
// Safari iPhone n'a pas navigator.vibrate : depuis iOS 18, basculer un interrupteur « switch » donne un petit retour haptique
let hapticEl = null;
function haptic() {
  try {
    if (navigator.vibrate) { navigator.vibrate(12); return; }
    if (!hapticEl) {
      hapticEl = document.createElement('label');
      hapticEl.setAttribute('aria-hidden', 'true');
      hapticEl.style.cssText = 'position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden';
      const i = document.createElement('input');
      i.type = 'checkbox'; i.setAttribute('switch', ''); i.tabIndex = -1;
      hapticEl.appendChild(i);
      document.body.appendChild(hapticEl);
    }
    hapticEl.click();
  } catch (e) { /* pas de vibration possible */ }
}

// ---------- Affichage ----------
function fmtDeg(x) {
  return (Math.round(x * 10) / 10).toFixed(1).replace('.', ',') + '°';
}
function updateLive() {
  const m = Math.min(1439, Math.round(state.minutes));
  const mv = state.view === 'moon';
  const mo = cur.moon;
  const dateTxt = state.day + ' ' + MONTHS_SHORT[state.month - 1];
  $('#time').textContent = mv ? dateTxt : fmtMin(m);
  $('#timeMini').textContent = mv ? dateTxt : fmtMin(m);
  $('#clockSub').textContent = mv ? 'à ' + fmtMin(m) : 'heure locale';
  const D = dom();
  const sv = Math.round((D.get() / D.len) * 1439);
  $('#slider').value = sv;
  $('#sliderMini').value = sv;
  const ph = phaseName(cur.geoAlt);
  if (mv) {
    $('#phase').innerHTML = moonPhaseSVG(mo.elong) + moonPhaseName(mo.elong);
    $('#phaseDot').dataset.phase = 'moon';
    $('#phaseV').innerHTML = mo.alt > -0.3 ? `${Math.round(mo.illum * 100)} % · hauteur <b>${fmtDeg(mo.alt)}</b>` : `${Math.round(mo.illum * 100)} % · sous l’horizon`;
    $('#moonBit').hidden = true;
  } else {
    $('#phase').textContent = ph;
    $('#phaseDot').dataset.phase = ph;
    $('#phaseV').innerHTML = `hauteur <b>${fmtDeg(cur.alt)}</b>`;
    const showMoon = mo.alt > 0 && cur.geoAlt < -0.833;
    $('#moonBit').hidden = !showMoon;
    if (showMoon) $('#moonBitT').innerHTML = moonPhaseSVG(mo.elong) + Math.round(mo.illum * 100) + ' %';
  }
  $('#dir').textContent = directionName(cur.az) + ' · ' + Math.round(cur.az) + '°';
  placeThumbs();
  if (scrub) showTip(scrub.t);
  updateMoonLive();
  updateNowBadge();
  if (dayInfo) {
    let c = trackColors[Math.min(trackColors.length - 1, Math.round(m / 30))];
    if (mv) c = '#c9d2e3';
    if (c) { $('#thumb').style.background = c; $('#thumbMini').style.background = c; }
    updateChartDot(dayInfo, m, cur.alt);
    if (mv) updateMoonChartDot(m, mo.alt);
  }
}

function updateDayStats() {
  const d = dayInfo;
  $('#rise').textContent = d.polarDay ? 'Soleil de minuit' : d.polarNight ? 'Nuit polaire' : fmtMin(d.sunrise);
  $('#set').textContent = d.polarDay || d.polarNight ? '—' : fmtMin(d.sunset);
  $('#len').textContent = fmtDuration(d.dayLength);
  $('#noon').textContent = fmtMin(d.noon) + ' · ' + fmtDeg(d.maxAlt);
  $('#dateLabel').textContent = dateText();
  $('#placeName').value = state.place.name;
  $('#placeDetail').textContent = state.place.detail || '';
  renderDetails(d, prevDayInfo, moonDay);
  renderMoonSection();
  applyTrack();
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
    void La;
    const z = skyRadiance(35, 90, alt, 16, 6);
    const h = skyRadiance(4, 30, alt, 16, 6);
    let c = displayColor([0, 1, 2].map((k) => 0.5 * z[k] + 0.5 * h[k]), exposure, La);
    // journée : dégradé doré, plus jaune et lumineux vers midi (le lever et le coucher gardent leurs couleurs)
    if (alt > 0) {
      const t = Math.min(1, alt / 45);
      const gold = [1, 0.8 + 0.1 * t, 0.42 + 0.14 * t];
      const w = Math.min(1, alt / 5) * (0.5 + 0.12 * t);
      c = c.map((v, k) => v * (1 - w) + gold[k] * w);
    }
    const css = `rgb(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)})`;
    trackColors.push(css);
    stops.push(`${css} ${((min / 1439) * 100).toFixed(2)}%`);
  }
  sunTrackBg = `linear-gradient(90deg, ${stops.join(',')})`;
  applyTrack();
}
let sunTrackBg = '';
// Piste et repères selon la vue : la journée (Soleil, lever / coucher de Lune) ou le cycle lunaire
function applyTrack() {
  const marks = $('#marks');
  const ticks = $('#ticks');
  marks.innerHTML = '';
  const add = (f, cls, title) => {
    if (f == null || f < 0 || f > 1) return;
    const el = document.createElement('div');
    el.className = 'mark ' + cls;
    el.style.left = (f * 100).toFixed(2) + '%';
    el.title = title;
    marks.appendChild(el);
  };
  if (state.view === 'moon') {
    if (!lun) ensureLunation();
    const stops = [];
    for (let i = 0; i <= 40; i++) {
      const u = lun.start + ((lun.end - lun.start) * i) / 40;
      const k = moonHorizontal(u, 0, 0).illum;
      const c = Math.round(26 + (226 - 26) * Math.pow(k, 0.8));
      stops.push(`rgb(${c},${Math.round(c * 1.02 + 6)},${Math.round(c * 1.06 + 22)}) ${(i * 2.5).toFixed(1)}%`);
    }
    const bg = `linear-gradient(90deg, ${stops.join(',')})`;
    $('#track').style.background = bg;
    $('#trackMini').style.background = bg;
    const fr = (t) => (t - lun.start) / (lun.end - lun.start);
    const fmtD = (t) => {
      const off = state.place.tz ? tzOffsetMinutes(state.place.tz, t) : Math.round(state.place.lon / 15) * 60;
      const d = new Date(t + off * 60000);
      return d.getUTCDate() + ' ' + MONTHS_SHORT[d.getUTCMonth()];
    };
    const ev = [[lun.start, moonPhaseSVG(0), 'Nouvelle Lune'], [lun.q1, moonPhaseSVG(90), 'Premier quartier'], [lun.full, moonPhaseSVG(180), 'Pleine Lune'], [lun.q3, moonPhaseSVG(270), 'Dernier quartier'], [lun.end, moonPhaseSVG(0), 'Nouvelle Lune']];
    for (const [t, , title] of ev) add(fr(t), 'phase', title);
    ticks.innerHTML = ev.map(([t, e]) => `<span class="pt" style="left:${(fr(t) * 100).toFixed(2)}%"><i>${e}</i>${fmtD(t)}</span>`).join('');
    ticks.classList.add('moon');
  } else {
    $('#track').style.background = sunTrackBg;
    $('#trackMini').style.background = sunTrackBg;
    const d = dayInfo;
    if (d) {
      add(d.sunrise != null ? d.sunrise / 1439 : null, 'rise', 'Lever du Soleil');
      add(d.sunset != null ? d.sunset / 1439 : null, 'set', 'Coucher du Soleil');
      add(d.noon / 1439, 'noon', 'Midi solaire');
    }
    if (moonDay) {
      add(moonDay.rise != null ? moonDay.rise / 1439 : null, 'moon', 'Lever de la Lune');
      add(moonDay.set != null ? moonDay.set / 1439 : null, 'moon', 'Coucher de la Lune');
    }
    ticks.classList.remove('moon');
    ticks.innerHTML = '<span>0h</span><span>3h</span><span>6h</span><span>9h</span><span>12h</span><span>15h</span><span>18h</span><span>21h</span><span>24h</span>';
  }
}

// ---------- Étiquettes (points cardinaux, heures, constellations) ----------
const labelLayer = $('#labels');
const labelPool = [];
function placeLabels() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  let n = 0;
  const put = (x, y, text, cls, html) => {
    let el = labelPool[n];
    if (!el) {
      el = document.createElement('div');
      labelLayer.appendChild(el);
      labelPool.push(el);
    }
    el.className = 'lbl ' + cls;
    if (html) el.innerHTML = text; else el.textContent = text;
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
  // repères : noms des lignes et hauteurs de la grille
  if (field && cur && state.guides) {
    const G = state.guides, eps = 23.44 * Math.PI / 180;
    const best = (pts, name, color) => {
      let b = null, bs = 1e9;
      for (const [alt, az] of pts) {
        if (alt < 3) continue;
        const p = sky.skyPointScreen(alt, az, 0.97);
        if (!p.visible || p.x < 0.08 || p.x > 0.92 || p.y < 0.12 || p.y > 0.78) continue;
        const sc = Math.abs(p.x - 0.68) + Math.abs(p.y - 0.4) * 0.5;
        if (sc < bs) { bs = sc; b = p; }
      }
      if (b) { put(b.x, b.y - 0.014, name, 'guide'); const el = labelPool[n - 1]; if (el) el.style.setProperty('--gc', color); }
    };
    const radec = (ra, dec) => { const hz = equToHorizontal(ra, dec, cur.lst, state.place.lat); return [hz.alt, hz.az]; };
    if (G.ecl) { const pts = []; for (let l = 0; l < 360; l += 4) { const L = l * Math.PI / 180; pts.push(radec(((Math.atan2(Math.sin(L) * Math.cos(eps), Math.cos(L)) * 180 / Math.PI) + 360) % 360, Math.asin(Math.sin(L) * Math.sin(eps)) * 180 / Math.PI)); } best(pts, 'Écliptique', '#ffbf4d'); }
    if (G.equ) { const pts = []; for (let r = 0; r < 360; r += 4) pts.push(radec(r, 0)); best(pts, 'Équateur céleste', '#59d9ff'); }
    if (G.mer) { const pts = []; for (let a = 6; a < 88; a += 4) { pts.push([a, 180]); pts.push([a, 0]); } best(pts, 'Méridien', '#ff7388'); }
    if (G.grid) {
      const az = Math.round(sky.look.yaw / 15) * 15 + 7.5;
      for (let a = 10; a < 90; a += 10) {
        const p = sky.skyPointScreen(a, az, 0.97);
        if (p.visible && p.x > 0.03 && p.x < 0.97 && p.y > 0.08 && p.y < 0.9) put(p.x, p.y - 0.01, a + '°', 'guide alt');
      }
    }
  }
  // zoom profond : noms des galaxies, nébuleuses et amas
  if (state.view === 'field' && state.stars) deep.labels(put);
  // noms des planètes visibles, juste au-dessus d'elles
  if (state.planets !== false && cur && cur.planets && state.view !== 'moon') {
    for (const q of cur.planets) {
      if (q.alt < 0.5 || q.mag > cur.lim - 0.3) continue;
      const p = sky.skyPointScreen(q.alt, q.az, 0.985);
      if (p.visible && p.x > 0.02 && p.x < 0.98 && p.y > 0.03 && p.y < 1) put(p.x, p.y - 14 / Math.max(1, canvas.clientHeight), q.name, 'planet');
    }
  }
  // satellites nommés (ISS, Tiangong, Hubble)
  if (cur && cur.satLabels && state.view !== 'moon') {
    let minor = 0;
    for (const q of cur.satLabels) {
      if (q.minor && minor >= 6) continue;
      const p = sky.skyPointScreen(q.alt, q.az, 0.98);
      if (!(p.visible && p.x > 0.02 && p.x < 0.98 && p.y > 0.03 && p.y < 1)) continue;
      if (q.minor) minor++;
      put(p.x, p.y - (q.minor ? 11 : 14) / Math.max(1, canvas.clientHeight), q.off ? q.name + ' · ' + q.why : q.name, q.off ? 'sat off' : q.minor ? 'sat minor' : 'sat');
    }
  }
  // mode passage : l'endroit où l'ISS entre dans l'ombre de la Terre
  if (PM && PM.shadow && PM.shadow.alt > 0.5) {
    const p = sky.skyPointScreen(PM.shadow.alt, PM.shadow.az, 0.98);
    if (p.visible && p.x > 0.02 && p.x < 0.98 && p.y > 0.03 && p.y < 1) put(p.x, p.y, '<i></i><span>' + (PM.shadow.enter ? 'entre dans l’ombre' : 'sort de l’ombre') + '</span>', 'pmshadow', true);
  }
  // Soleil éteint : un petit disque doré marque sa vraie place
  if (cur && cur.sunOff && cur.alt > -1) {
    const p = sky.skyPointScreen(cur.alt, cur.az, 0.985);
    if (p.visible && p.x > -0.05 && p.x < 1.05 && p.y > -0.05 && p.y < 1.05) put(p.x, p.y, '<i></i><span>Soleil</span>', 'sunoff', true);
  }
  // étiquette du Soleil fantôme (en bas de l'écran s'il est très bas)
  const gs = sky.ghostScreen && sky.ghostScreen();
  if (gs && gs.front && cur) {
    const deg = Math.round(-cur.alt);
    const e = sunEventText();
    const freeBot = Math.min(0.97, (h - (sky.bottomInset || 0)) / h - 0.03);
    const gx0 = Math.max(0.22, (sky.leftInset || 0) / Math.max(1, canvas.clientWidth) + 0.12);
    if (gs.y > freeBot) {
      if (gs.x > 0.02 && gs.x < 0.98) put(Math.min(0.78, Math.max(gx0, gs.x)), freeBot - 0.02, `Soleil · ${deg}° sous l’horizon<small>${e}</small>${ICONS.down}`, 'ghost', true);
    } else if (gs.x > -0.05 && gs.x < 1.05 && gs.y > 0) put(Math.min(0.78, Math.max(gx0, gs.x)), gs.y + 0.045, `Soleil · ${deg}° sous l’horizon<small>${e}</small>`, 'ghost', true);
  }
  for (let i = n; i < labelPool.length; i++) labelPool[i].style.display = 'none';
  obsPlace();
  labelLayer.style.setProperty('--constA', cur ? Math.max(0, Math.min(1, (cur.lim - 2.2) / 2)) : 0);
}

// ---------- Contrôles caméra ----------
const FOV_MIN = 2.5; // zoom profond : jusqu'à 2,5° de champ
const deep = new DeepZoom(sky);
const pointers = new Map();
let pinchStart = null;
let tapStart = null;
canvas.addEventListener('pointerdown', (e) => {
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  tapStart = pointers.size === 1 ? { x: e.clientX, y: e.clientY, t: performance.now() } : null;
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    pinchStart = { d: Math.hypot(a.x - b.x, a.y - b.y), fov: sky.look.fov, zoom: sky.orbit.zoom, mz: sky.moonZoom };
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
    if (sky.view === 'field') sky.look.fov = Math.max(FOV_MIN, Math.min(PM ? 120 : 100, pinchStart.fov * k));
    else if (sky.view === 'moon') sky.moonZoom = Math.max(0.6, Math.min(4, pinchStart.mz / k));
    else sky.orbit.zoom = Math.max(0.45, Math.min(1.6, pinchStart.zoom * k));
  } else if (pointers.size === 1) {
    if (sky.view === 'moon') {
      // rien à faire pivoter : la Lune reste au centre
    } else if (sky.view === 'field') {
      if (sky.sensorMode) return; // le téléphone pilote la vue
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
  // un toucher sur une galaxie, une nébuleuse ou un amas : sa petite fiche
  if (e.type === 'pointerup' && tapStart && pointers.size === 0 && state.view === 'field' &&
      Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y) < 8 && performance.now() - tapStart.t < 450) {
    const r = canvas.getBoundingClientRect();
    const o = deep.hit((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, r.width, r.height);
    if (o) { showDso(o); tapStart = null; return; }
    const b = skyHit(e.clientX - r.left, e.clientY - r.top, r.width, r.height);
    if (b && b.planet) { pcard.open(b.planet, curUtc()); tapStart = null; return; }
    if (b && b.star) { showDso(starCard(b.star)); tapStart = null; return; }
  }
  // vue Lune : un toucher sur un nom ouvre sa fiche
  if (e.type === 'pointerup' && tapStart && pointers.size === 0 && state.view === 'moon' &&
      Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y) < 8 && performance.now() - tapStart.t < 450) {
    const f = moonNames.hit(e.clientX, e.clientY);
    if (f) { showMoonFeat(f); tapStart = null; return; }
  }
  // un simple toucher sur la Lune ouvre la vue Lune
  if (e.type === 'pointerup' && tapStart && pointers.size === 0 && state.view !== 'moon' &&
      Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y) < 8 && performance.now() - tapStart.t < 450 && sky.moonMesh.visible) {
    const p = sky.project(sky.moonUniforms.center.value, {});
    const r = canvas.getBoundingClientRect();
    if (p.visible && Math.hypot(p.x * r.width - (e.clientX - r.left), p.y * r.height - (e.clientY - r.top)) < 36) setView('moon');
  }
  tapStart = null;
};
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  const k = Math.exp(e.deltaY * 0.001);
  if (sky.view === 'field') sky.look.fov = Math.max(FOV_MIN, Math.min(PM ? 120 : 100, sky.look.fov * k));
  else if (sky.view === 'moon') sky.moonZoom = Math.max(0.6, Math.min(4, sky.moonZoom / k));
  else sky.orbit.zoom = Math.max(0.45, Math.min(1.6, sky.orbit.zoom * k));
  dirty = true;
}, { passive: false });

let nextDayCache = {};
function sunEventText() {
  const d = dayInfo;
  if (!d || d.polarNight) return 'pas de lever ce jour-là';
  if (d.sunrise != null && state.minutes < d.sunrise) return 'lever à ' + fmtMin(d.sunrise);
  // après le coucher : lever du lendemain
  const key = YEAR + '/' + state.month + '/' + state.day + '/' + state.place.lat + ',' + state.place.lon;
  if (nextDayCache.key !== key) {
    const t = new Date(YEAR, state.month - 1, state.day + 1);
    nextDayCache = { key, d: analyseDay(t.getFullYear(), t.getMonth() + 1, t.getDate(), state.place) };
  }
  const n = nextDayCache.d;
  if (n && n.sunrise != null) return 'lever demain à ' + fmtMin(n.sunrise);
  if (d.sunset != null) return 'couché à ' + fmtMin(d.sunset);
  return '';
}
function lookAtSun() {
  if (!cur) return;
  if (sky.view === 'moon') { setView('field'); }
  const below = cur.alt < -0.833;
  if (sky.view === 'field') {
    sky.look.yaw = cur.az;
    // la nuit, avec le Soleil fantôme : on montre à la fois l'horizon et le Soleil sous la terre
    sky.look.pitch = below && state.ghost ? Math.max(-15, cur.alt * 0.5) : Math.max(5, Math.min(30, cur.alt * 0.45));
  } else {
    sky.orbit.az = (cur.az + 180 + 25) % 360;
  }
  if (below && !state.ghost) {
    const e = sunEventText();
    toast(ICONS.sun + 'Le Soleil est sous l’horizon' + (e ? ' · ' + e : ''));
  }
  dirty = true;
}

function lookAtMoon() {
  if (!cur) return;
  const mo = cur.moon;
  if (sky.view === 'moon') { setView('field'); }
  if (sky.view === 'field') {
    sky.look.yaw = mo.az;
    sky.look.pitch = Math.max(5, Math.min(60, mo.alt * 0.7));
    if (sky.look.fov > 60) sky.look.fov = 60;
  } else {
    sky.orbit.az = (mo.az + 180 + 25) % 360;
  }
  if (mo.alt < 0) {
    const r = moonDay && moonDay.rise != null ? ' · lever à ' + fmtMin(moonDay.rise) : '';
    toast(ICONS.moon + 'La Lune est sous l’horizon' + r);
  }
  dirty = true;
}
$('#btnMoon').onclick = () => { setMenu(false); lookAtMoon(); };
$('#mSun').onclick = () => { setMenu(false); lookAtSun(); };

function hideHint() {
  const h = $('#hint');
  if (h && !h.hidden) { h.classList.add('gone'); setTimeout(() => (h.hidden = true), 400); }
}

// ---------- Boutons ----------
const VIEWS = ['field', 'dome', 'moon'];
function setView(v) {
  const prev = state.view;
  state.view = v;
  sky.setView(v);
  document.body.dataset.view = v;
  VIEWS.forEach((name, i) => segBtns[i].setAttribute('aria-pressed', v === name));
  setPill(VIEWS.indexOf(v), 1);
  if (v === 'moon' && prev !== 'moon') { state.moonTint = false; syncToggles(); } // la Lune nette, sans voile, à chaque arrivée
  if (v === 'moon') { ensureLunation(); hideHint(); renderMoonPage(); }
  if (prev === 'moon' || v === 'moon') { flushDay(); applyTrack(); }
  if (prev !== v) requestAnimationFrame(resize);
  applyOrientUI();
  syncMoreDot();
  save();
  needUpdate = true;
  dirty = true;
}
let suppressSegClick = false;

// ---------- Sélecteur Champ / Dôme / Lune qu'on fait glisser ----------
const seg = $('#seg'), pill = $('#segPill');
const segBtns = [$('#viewField'), $('#viewDome'), $('#viewMoon')];
segBtns.forEach((b, i) => { b.onclick = () => { if (suppressSegClick) { suppressSegClick = false; return; } setView(VIEWS[i]); }; });
let pillT = 0;
const INK = [20, 26, 46, 1], SOFT = [255, 255, 255, 0.72];
const mixc = (a, b, t) => `rgba(${a.map((v, i) => (i < 3 ? Math.round(v + (b[i] - v) * t) : (v + (b[i] - v) * t).toFixed(3))).join(',')})`;
function setPill(t, scale) {
  pillT = t;
  const tc = Math.min(2, Math.max(0, t));
  const i0 = Math.min(1, Math.floor(tc)), f = tc - i0;
  const b0 = segBtns[i0], b1 = segBtns[i0 + 1];
  const x = b0.offsetLeft + (b1.offsetLeft - b0.offsetLeft) * f + (t - tc) * 40;
  const w = b0.offsetWidth + (b1.offsetWidth - b0.offsetWidth) * f;
  pill.style.width = w + 'px';
  pill.style.setProperty('--x', (x - 3) + 'px');
  pill.style.setProperty('--s', scale);
  segBtns.forEach((b, i) => { b.style.color = mixc(SOFT, INK, Math.max(0, 1 - Math.abs(tc - i))); });
}
{
  let start = null;
  const span = () => Math.max(1, (segBtns[2].offsetLeft - segBtns[0].offsetLeft) / 2);
  seg.addEventListener('pointerdown', (e) => {
    seg.setPointerCapture(e.pointerId);
    start = { x: e.clientX, t: VIEWS.indexOf(state.view), moved: false, lastX: e.clientX, lastT: performance.now(), v: 0 };
  });
  seg.addEventListener('pointermove', (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    if (!start.moved && Math.abs(dx) < 5) return;
    if (!start.moved) { start.moved = true; seg.classList.add('drag'); }
    const now = performance.now();
    start.v = (e.clientX - start.lastX) / Math.max(1, now - start.lastT);
    start.lastX = e.clientX; start.lastT = now;
    let t = start.t + dx / span();
    if (t < 0) t = t * 0.25; else if (t > 2) t = 2 + (t - 2) * 0.25;
    setPill(t, 1.08);
  });
  const end = (e) => {
    if (!start) return;
    if (!start.moved && e && e.type === 'pointerup') {
      // simple toucher : l'option sous le doigt
      let idx = 0;
      segBtns.forEach((b, i) => { if (e.clientX >= b.getBoundingClientRect().left) idx = i; });
      suppressSegClick = true;
      setTimeout(() => (suppressSegClick = false), 350);
      if (VIEWS[idx] !== state.view) setView(VIEWS[idx]);
    } else if (start.moved) {
      seg.classList.remove('drag');
      let target = Math.round(Math.min(2, Math.max(0, pillT)));
      if (start.v > 0.3) target = Math.min(2, Math.max(target, Math.floor(pillT) + 1));
      else if (start.v < -0.3) target = Math.max(0, Math.min(target, Math.ceil(pillT) - 1));
      suppressSegClick = true;
      setTimeout(() => (suppressSegClick = false), 350);
      const v = VIEWS[target];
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
  $('#btnPlanets').setAttribute('aria-pressed', state.planets !== false);
  $('#btnTint').setAttribute('aria-pressed', !!state.moonTint);
  $('#btnMoonNames').setAttribute('aria-pressed', state.moonNames !== false);
  $('#btnLines').disabled = !state.stars;
  $('#btnSats').setAttribute('aria-pressed', !!state.sats);
  $('#btnSunOff').setAttribute('aria-pressed', !!state.sunOff);
  $('#orientSun').setAttribute('aria-pressed', !!state.sunOff);
  $('#btnWx').setAttribute('aria-pressed', !!state.wx);
  document.body.classList.toggle('wx', !!state.wx);
  syncMoreDot();
}
$('#btnStars').onclick = () => { state.stars = !state.stars; syncToggles(); save(); update(); };
$('#btnLines').onclick = () => { state.lines = !state.lines; syncToggles(); save(); update(); };
$('#btnPath').onclick = () => { state.path = !state.path; syncToggles(); save(); update(); };
$('#btnPlanets').onclick = () => { state.planets = !state.planets; syncToggles(); save(); update(); };
// vision nocturne : tout l'écran passe en rouge (l'œil garde son adaptation au noir)
function setNight(on) {
  state.night = !!on;
  $('#nightRed').hidden = !state.night;
  document.body.classList.toggle('night', state.night);
  $('#btnNight').setAttribute('aria-pressed', String(state.night));
  const mc = document.querySelector('meta[name="theme-color"]');
  if (mc) mc.content = state.night ? '#000000' : mc.dataset.c || mc.content;
}
$('#btnNight').onclick = () => { setNight(!state.night); save(); };
// repères : grille, écliptique, méridien, équateur céleste
const GUIDE_IDS = { grid: 'gGrid', ecl: 'gEcl', mer: 'gMer', equ: 'gEqu' };
const GUIDE_NAMES = { grid: 'grille', ecl: 'écliptique', mer: 'méridien', equ: 'équateur' };
function syncGuides() {
  const g = state.guides || (state.guides = {});
  sky.setGuides(g);
  for (const k in GUIDE_IDS) $('#' + GUIDE_IDS[k]).checked = !!g[k];
  const on = Object.keys(GUIDE_NAMES).filter((k) => g[k]).map((k) => GUIDE_NAMES[k]);
  $('#guidesSub').textContent = on.length ? 'Affichés : ' + on.join(', ') : 'Grille, écliptique, méridien…';
  dirty = true;
}
for (const k in GUIDE_IDS) $('#' + GUIDE_IDS[k]).onchange = (e) => { state.guides[k] = e.target.checked; syncGuides(); save(); };
const guidesWrap = $('#guidesSheet'), guidesSh = $('#guidesSheet .sheet');
function closeGuides() { hideSheet(guidesWrap, guidesSh); }
$('#btnGuides').onclick = () => { setMenu(false); showSheet(guidesWrap); };
$('#guidesSheet .close').onclick = closeGuides;
guidesWrap.addEventListener('click', (e) => { if (e.target === guidesWrap) closeGuides(); });
attachSheetDrag(guidesWrap, guidesSh, [$('#guidesSheet .grab'), $('#guidesSheet header')], closeGuides);
// Soleil éteint : pas enregistré, il se rallume au prochain lancement
function setSunOff(on, quiet) {
  state.sunOff = on;
  syncToggles();
  update();
  if (on && !quiet && cur && cur.alt < -12) toast('Il fait déjà nuit : le ciel est le même');
}
$('#btnSunOff').onclick = () => setSunOff(!state.sunOff);
$('#btnWx').onclick = () => {
  state.wx = !state.wx;
  save(); syncToggles(); syncWxRow();
  if (state.wx) loadWeather(); else wxFx.set(null);
  update();
};
$('#orientSun').onclick = () => setSunOff(!state.sunOff);
// ---------- Menu « + » de la colonne de droite ----------
const toolsEl = $('.tools'), btnMore = $('#btnMore');
btnMore.innerHTML = '<span class="hb"><i></i><i></i><i></i></span><span class="dot"></span>';
function setMenu(open) {
  if (open) {
    syncMenu();
    $('#menuCard').scrollTop = 0;
    toolsEl.style.setProperty('--mt', btnMore.offsetTop + 'px'); // la carte part du bouton ☰
    // cascade : chaque ligne visible apparaît un peu après la précédente
    let i = 0;
    for (const el of $('#menuCard').children) if (el.offsetParent !== null || el.getClientRects().length) el.style.setProperty('--i', i++);
  }
  toolsEl.classList.toggle('open', open);
  btnMore.setAttribute('aria-expanded', open);
  btnMore.setAttribute('aria-label', open ? 'Fermer le menu' : 'Menu');
}
function syncMenu() {
  syncToggles();
  syncCloudBtn();
  if (typeof syncWxRow === 'function') syncWxRow();
  lastIcon = null;
  requestAnimationFrame(updateMoonLive); // la petite Lune, une fois le menu affiché
}
btnMore.onclick = () => setMenu(!toolsEl.classList.contains('open'));
// toucher ailleurs referme le menu (sauf dans les fenêtres ouvertes depuis le menu)
document.addEventListener('pointerdown', (e) => {
  if (!toolsEl.classList.contains('open')) return;
  if (e.target.closest('.tools, .sheetwrap')) return;
  setMenu(false);
}, true);
// point doré : une option du menu n'est pas dans son état habituel
function syncMoreDot() {
  const v = state.view;
  const has = (v === 'field' && (cloudsOn() || state.sunOff || state.wx)) || (v !== 'moon' && state.sats) || (v !== 'moon' && (!state.path || !state.stars || (state.stars && !state.lines) || state.planets === false)) || !state.ghost || !state.nightPath;
  btnMore.classList.toggle('has', has);
}

// ---------- Feuilles (date, nuages, réglages) ----------
// pendant la fermeture, le fond devient transparent aux appuis : sinon il avale les appuis rapides qui suivent
function showSheet(wrap) {
  clearTimeout(wrap._ct);
  wrap._want = true;
  wrap.classList.remove('closing');
  wrap.hidden = false;
  requestAnimationFrame(() => { if (wrap._want) wrap.classList.add('open'); });
}
function hideSheet(wrap, sh) {
  sh.style.transform = '';
  sh.style.transition = '';
  sh.classList.remove('dragging');
  wrap.style.background = '';
  wrap.classList.remove('open');
  if (!wrap._want) return; // déjà en train de se fermer
  wrap._want = false;
  wrap.classList.add('closing');
  clearTimeout(wrap._ct);
  wrap._ct = setTimeout(() => { wrap.hidden = true; wrap.classList.remove('closing'); }, 260);
}

// ---------- Vue Système solaire (bouton du menu « + ») ----------
const solar = initSolar({ getPlace: () => state.place, onExit: (v) => exitSystem(v), onCard: (id, t) => pcard.open(id, t) });
// fiche détaillée d'un astre du système solaire (depuis le système solaire, le ciel ou la recherche)
const pcard = initPlanetCard({
  getPlace: () => state.place,
  canObserve: true,
  observe: (id) => observeBody(id),
  onClose: () => { if (solar.on) solar.clearSel(); },
});
function observeBody(id) {
  if (solar.on) exitSystem();
  if (id === 'sun') { if (state.view === 'moon') setView('field'); lookAtSun(); dirty = true; return; }
  if (id === 'moon') { if (state.view === 'moon') setView('field'); lookAtMoon(); dirty = true; return; }
  const o = planetObject(id, Date.now());
  if (!o) return;
  try { rateItem(o, state.place, Date.now()); } catch (e) {}
  enterObs(o);
}
function enterSystem() {
  if (solar.on) return;
  togglePlay(false);
  setMenu(false);
  hideHint();
  // on part de la date et de l'heure affichées dans l'appli
  solar.enter(localToUtc(YEAR, state.month, state.day, state.minutes, state.place.tz, Math.round(state.place.lon / 15) * 60));
  document.body.classList.add('sys');
  $('#btnSystem').setAttribute('aria-pressed', 'true');
  applyOrientUI();
}
function exitSystem(v) {
  if (!solar.on) return;
  pcard.close();
  // la date choisie revient dans les autres vues si elle est dans l'année affichée
  const d = solar.localDate(solar.time);
  solar.exit();
  document.body.classList.remove('sys');
  $('#btnSystem').setAttribute('aria-pressed', 'false');
  setMenu(false);
  if (d.y !== YEAR || d.m !== state.month || d.d !== state.day) setDate(d.m, d.d, true, d.y);
  if (v && v !== state.view) setView(v);
  applyOrientUI();
  resize();
  needUpdate = true;
  dirty = true;
}
$('#btnSystem').onclick = () => (solar.on ? exitSystem() : enterSystem());
// ---------- Mode Marées (vue à part, le décor 3D est en pause) ----------
const tide = initTides({ getPlace: () => state.place, toast: (t) => toast(t), onExit: () => exitTides(true) });
function enterTides() {
  if (tide.on) return;
  if (solar.on) exitSystem();
  if (typeof PM !== 'undefined' && PM) exitPass();
  if (document.body.classList.contains('obsmode')) exitObs();
  togglePlay(false);
  setMenu(false);
  hideHint();
  tide.enter(curUtc());
  applyOrientUI();
}
function exitTides(fromView) {
  if (!fromView && tide.on) { tide.exit(); return; }
  setMenu(false);
  applyOrientUI();
  resize();
  needUpdate = true;
  dirty = true;
}
$('#btnTides').onclick = () => enterTides();
// sous-titre de la ligne « Marées » du menu : le port de référence
let tideKey = '';
function updateTideSub() {
  const k = state.place.lat.toFixed(3) + ',' + state.place.lon.toFixed(3);
  if (k === tideKey) return;
  tideKey = k;
  const sub = $('#tideSub');
  if (sub) { const i = tide.info(state.place.lat, state.place.lon); sub.textContent = i.ok ? i.port.name + (i.km < 3 ? '' : ' · ' + Math.round(i.km) + ' km') : 'Côtes françaises'; }
}


// ---------- Suivi réaliste (vue Champ) : le ciel suit l'orientation du téléphone ----------
const orient = initOrientation();
function applyOrientUI() {
  const act = !!state.orient && state.view === 'field' && !solar.on;
  $('#orientBar').hidden = !act;
  document.body.classList.toggle('orientbar', !!act);
  $('#btnOrient').setAttribute('aria-pressed', String(act));
  if (!act && AR) stopAR();
  $('#aim').hidden = !act;
  if (sky.sensorMode !== act) {
    sky.sensorMode = act;
    sky.resetSensor();
    if (!act) { sky.look.roll = 0; sky.look.pitch = Math.max(-15, Math.min(89, sky.look.pitch)); }
    dirty = true;
  }
}
// caméra AR : la vidéo de l'appareil photo derrière les astres (pendant le suivi réaliste)
var AR = null;
async function startAR() {
  if (AR) return;
  const v = $('#arVid');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast('Caméra indisponible sur cet appareil'); return; }
  $('#orientCam').setAttribute('aria-pressed', 'true');
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
    if (!state.orient) { stream.getTracks().forEach((t) => t.stop()); $('#orientCam').setAttribute('aria-pressed', 'false'); return; }
    AR = { stream, fov: sky.look.fov, sunOff: state.sunOff };
    v.srcObject = stream; v.hidden = false;
    try { await v.play(); } catch (e) {}
    document.body.classList.add('ar');
    sky.arMode = true;
    sky.look.fov = matchMedia('(orientation: portrait)').matches ? 64 : 48; // champ de l'objectif principal (environ)
    if (!state.sunOff) setSunOff(true, true);
    toast('Caméra active : les astres se superposent à l’image réelle');
    dirty = true;
  } catch (e) {
    $('#orientCam').setAttribute('aria-pressed', 'false');
    toast(e && e.name === 'NotAllowedError' ? 'Accès à la caméra refusé (réglages de Safari)' : 'Caméra indisponible');
  }
}
function stopAR() {
  if (!AR) return;
  AR.stream.getTracks().forEach((t) => t.stop());
  const v = $('#arVid'); v.srcObject = null; v.hidden = true;
  document.body.classList.remove('ar');
  sky.arMode = false;
  sky.look.fov = AR.fov;
  if (!AR.sunOff && state.sunOff) setSunOff(false);
  AR = null;
  $('#orientCam').setAttribute('aria-pressed', 'false');
  dirty = true;
}
$('#orientCam').onclick = () => (AR ? stopAR() : startAR());
function stopOrient() {
  stopAR();
  state.orient = false;
  orient.stop();
  $('#btnOrient').setAttribute('aria-pressed', 'false');
  applyOrientUI();
}
let orientBusy = false;
$('#btnOrient').onclick = async () => {
  if (state.orient && sky.sensorMode) { stopOrient(); return; }
  if (state.orient) { if (solar.on) exitSystem(); if (state.view !== 'field') setView('field'); applyOrientUI(); setMenu(false); return; }
  if (orientBusy) return;
  orientBusy = true;
  const r = await orient.start(); // l'iPhone demande l'autorisation ici (il faut un appui)
  orientBusy = false;
  if (r !== 'ok') {
    toast(r === 'denied' ? 'Accès aux capteurs refusé : autoriser « Mouvement et orientation » dans les réglages de Safari' : 'Ce téléphone ne donne pas son orientation');
    return;
  }
  state.orient = true;
  togglePlay(false);
  snapNow();
  if (solar.on) exitSystem();
  if (state.view !== 'field') setView('field');
  $('#btnOrient').setAttribute('aria-pressed', 'true');
  applyOrientUI();
  setMenu(false);
  toast('Orienter le téléphone vers le ciel');
  setTimeout(() => { if (state.orient && !orient.fresh) toast('Aucun capteur ne répond sur cet appareil'); }, 2500);
};
$('#orientOff').onclick = stopOrient;
$('#orientCal').onclick = () => {
  if (!cur) return;
  let t = null;
  if (cur.alt > -2) t = { az: cur.az, name: 'le Soleil' };
  else if (cur.moon && cur.moon.alt > 0) t = { az: cur.moon.az, name: 'la Lune' };
  else if (cur.planets) {
    const b = cur.planets.filter((q) => q.alt > 5).sort((a, b) => a.mag - b.mag)[0];
    if (b) t = { az: b.az, name: b.name };
  }
  if (!t) { toast('Rien à viser pour caler : ni Soleil, ni Lune, ni planète au-dessus de l’horizon'); return; }
  if (!orient.calibrate(t.az)) { toast('Les capteurs ne répondent pas encore'); return; }
  dirty = true;
  toast('Calé sur ' + t.name + ' ✓');
};

// ---------- Satellites (ISS, Tiangong, Hubble et ~150 satellites brillants) ----------
const sats = initSats({ onData: () => { satKey = ''; syncSatRow(); } });
let satKey = '', satNext = 0, satShown = false, satPathCache = null, satLoading = false, satVisible = 0;
function satUtcNow() {
  if (PM) return PM.t;
  const u = curUtc();
  // en direct : à la seconde près (l'ISS parcourt 4° par seconde quand elle passe haut)
  return !state.playing && !scrub && !tween && Math.abs(u - Date.now()) < 90000 ? Date.now() : u;
}
async function loadSats(force) {
  satLoading = true; syncSatRow();
  const r = await sats.load(force);
  satLoading = false; syncSatRow();
  if (r === 'error' && !sats.count && state.sats) toast('Satellites indisponibles : pas de connexion');
}
function syncSatRow() {
  const el = $('#satSub');
  if (!el) return;
  let t;
  if (!state.sats) t = 'ISS, Tiangong, Hubble…';
  else if (!sats.count) t = satLoading ? 'Chargement…' : 'Hors connexion';
  else if (!sats.knownAt(satUtcNow())) t = 'Positions inconnues à cette date';
  else if (cur && !(cur.alt < -6 || cur.sunOff)) t = 'Visibles quand le ciel est sombre';
  else t = satVisible ? satVisible + ' visible' + (satVisible > 1 ? 's' : '') + ' en ce moment' : 'Aucun visible en ce moment';
  el.textContent = t;
}
function clearSats() {
  if (!satShown) return;
  sky.setSats([]); sky.setSatPath(null);
  if (cur) cur.satLabels = null;
  satShown = false; satPathCache = null; satVisible = 0;
  dirty = true;
}
// appelée à chaque image : positions recalculées 15 fois par seconde
function satTick(now) {
  if (!state.sats || state.view === 'moon' || !cur || !sats.count) { clearSats(); return; }
  if (now < satNext) return;
  satNext = now + 66;
  const utc = satUtcNow();
  if (!sats.knownAt(utc)) { clearSats(); return; }
  const place = state.place;
  const dark = cur.alt < -6 || cur.sunOff;
  const list = sats.observe(utc, place);
  const draw = [], labels = [];
  let iss = null, nv = 0;
  for (const r of list) {
    const vis = r.lit && dark && r.alt > 0.5 && r.mag <= cur.lim + (r.named ? 1 : 0.3);
    if (vis) { draw.push(r); nv++; labels.push(r.named ? r : { ...r, minor: true }); }
    else if (r.id === ISS && r.alt > 0) {
      // l'ISS reste repérable même quand on ne peut pas la voir
      draw.push({ alt: r.alt, az: r.az, mag: 0, show: 'ghost' });
      labels.push({ ...r, off: true, why: !r.lit ? 'dans l’ombre' : !dark ? 'invisible de jour' : 'encore trop pâle' });
    }
    if (r.id === ISS) iss = r;
  }
  sky.setSats(draw);
  // trace du passage de l'ISS
  if (PM) {
    if (satPathCache !== PM.path) { satPathCache = PM.path; sky.setSatPath(PM.path.pts); }
  } else if (iss && iss.alt > 0) {
    if (!satPathCache || utc < satPathCache.t0 - 20000 || utc > satPathCache.t1 + 20000) {
      satPathCache = sats.passPath(ISS, utc, place);
      sky.setSatPath(satPathCache && satPathCache.pts);
    }
  } else if (satPathCache) { satPathCache = null; sky.setSatPath(null); }
  // les noms des autres satellites : les plus brillants d'abord (6 au plus à l'écran)
  labels.sort((a, b) => (a.minor ? 1 : 0) - (b.minor ? 1 : 0) || a.mag - b.mag);
  cur.satLabels = labels;
  const k = draw.length ? 'on' : '';
  if (draw.length || satShown) dirty = true;
  satShown = !!k || !!satPathCache;
  if (nv !== satVisible) { satVisible = nv; syncSatRow(); }
}
$('#btnSats').onclick = () => {
  state.sats = !state.sats;
  save(); syncToggles(); syncSatRow();
  if (state.sats) loadSats(); else clearSats();
};

// fenêtre « Passages de l'ISS »
const passWrap = $('#passSheet'), passSh = $('#passSheet .sheet');
const DAYS_SHORT = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
function localParts(t) {
  const off = state.place.tz ? tzOffsetMinutes(state.place.tz, t) : Math.round(state.place.lon / 15) * 60;
  const d = new Date(t + off * 60000);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), wd: d.getUTCDay(), min: d.getUTCHours() * 60 + d.getUTCMinutes(), sec: d.getUTCSeconds() };
}
function dayLabel(p, today) {
  const a = Date.UTC(p.y, p.m - 1, p.d), b = Date.UTC(today.y, today.m - 1, today.d);
  const k = Math.round((a - b) / 86400000);
  const ev = p.min >= 17 * 60 ? 'Ce soir' : p.min < 5 * 60 ? 'Cette nuit' : 'Aujourd’hui';
  if (k === 0) return ev;
  if (k === 1) return p.min < 5 * 60 ? 'Cette nuit' : p.min >= 17 * 60 ? 'Demain soir' : 'Demain matin';
  return DAYS_SHORT[p.wd].charAt(0).toUpperCase() + DAYS_SHORT[p.wd].slice(1) + ' ' + p.d + ' ' + MONTHS_SHORT[p.m - 1];
}
const brightWord = (m) => (m < -3 ? 'éclatante' : m < -2 ? 'très brillante' : m < -0.5 ? 'brillante' : 'discrète');
const DIR8 = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'];
const dirShort = (az) => DIR8[Math.round((((az % 360) + 360) % 360) / 45) % 8].replace('-', '\u2011'); // trait d'union insécable
const vowel = (n) => n[0] === 'e' || n[0] === 'o';
const fromW = (az) => { const n = dirShort(az); return vowel(n) ? 'de l’' + n : 'du ' + n; };
const toW = (az) => { const n = dirShort(az); return vowel(n) ? 'vers l’' + n : 'vers le ' + n; };
let passData = [];
function renderPasses() {
  const list = $('#passList');
  $('#passIntro').textContent = 'Depuis ' + state.place.name + ', ces 4 prochains jours';
  if (!sats.count) { list.innerHTML = `<div class="passempty">${satLoading ? 'Chargement des orbites…' : 'Orbites indisponibles : connexion à vérifier'}</div>`; return; }
  const from = Date.now() - 5 * 60000;
  if (!sats.knownAt(from)) { list.innerHTML = '<div class="passempty">Orbites trop anciennes : une connexion est nécessaire pour les mettre à jour</div>'; return; }
  passData = sats.passes(ISS, from, state.place, (u) => sunHorizontal(u, state.place.lat, state.place.lon).alt, 4);
  if (!passData.length) { list.innerHTML = '<div class="passempty">Aucun passage visible ces 4 prochains jours.<br>L’ISS ne se voit que le soir ou le matin, quand elle est éclairée et que le ciel est sombre.</div>'; return; }
  const today = localParts(Date.now());
  const best = passData.reduce((a, b) => (b.mag < a.mag ? b : a), passData[0]);
  list.innerHTML = passData.map((p, i) => {
    const a = localParts(p.start), b = localParts(p.end);
    const dur = Math.max(1, Math.round((p.end - p.start) / 60000));
    return `<div class="pass${p === best ? ' best' : ''}"><div class="pt"><b>${dayLabel(a, today)} · <em>${fmtMin(a.min)}</em></b><small>${dur} min · monte à ${Math.round(p.maxAlt)}° · ${fromW(p.from)} ${toW(p.to)}<br>${brightWord(p.mag)} (${p.mag.toFixed(1).replace('.', ',').replace('-', '−')})${p === best ? ' · le plus beau' : ''}</small></div><button class="go" data-i="${i}">Voir</button></div>`;
  }).join('');
}
function openPasses() {
  setMenu(false);
  renderPasses();
  showSheet(passWrap);
  if (!sats.count || Date.now() - sats.fetched > 12 * 3600000) loadSats().then(() => { if (!passWrap.hidden) renderPasses(); });
}
function closePasses() { hideSheet(passWrap, passSh); }
$('#btnPasses').onclick = openPasses;
$('#passSheet .close').onclick = closePasses;
passWrap.addEventListener('click', (e) => { if (e.target === passWrap) closePasses(); });
attachSheetDrag(passWrap, passSh, [$('#passSheet .grab'), $('#passSheet header')], closePasses);
$('#passList').addEventListener('click', (e) => {
  const b = e.target.closest('.go');
  if (!b) return;
  const p = passData[+b.dataset.i];
  if (!p) return;
  closePasses();
  enterPass(p);
});

// ---------- Mode « Passage de l'ISS » : un écran épuré pour regarder un passage à la seconde près ----------
let PM = null;
const PM_SPEEDS = [1, 5, 20];
const pmEl = $('#passMode');
const D2R = Math.PI / 180;
const pad2 = (n) => String(n).padStart(2, '0');
// unités ENU : est, nord, haut
const enu = (alt, az) => { const a = alt * D2R, z = az * D2R; return [Math.cos(a) * Math.sin(z), Math.cos(a) * Math.cos(z), Math.sin(a)]; };
const cross3 = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const dot3 = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
const norm3 = (u) => { const l = Math.hypot(u[0], u[1], u[2]) || 1; return [u[0] / l, u[1] / l, u[2] / l]; };
// cadrage large : la direction moyenne de l'arc visible, et le plus petit champ où il tient
function pmFrame() {
  const P = PM.pass;
  const pts = PM.path.pts.filter((q) => q.alt > 3);
  if (!pts.length) return { yaw: P.maxAz, pitch: 20, fov: 100 };
  // la partie visible à l'œil nu compte double
  const W8 = pts.map((q) => (q.t >= P.start && q.t <= P.end ? 2 : 1));
  // le moment où elle devient visible doit être dans le cadre
  let i0 = 0;
  pts.forEach((q, i) => { if (Math.abs(q.t - P.start) < Math.abs(pts[i0].t - P.start)) i0 = i; });
  W8[i0] += 40;
  const V = pts.map((q) => enu(q.alt, q.az));
  let m = [0, 0, 0];
  V.forEach((v, i) => { m = [m[0] + v[0] * W8[i], m[1] + v[1] * W8[i], m[2] + v[2] * W8[i]]; });
  m = norm3(m);
  const yaw0 = (Math.atan2(m[0], m[1]) / D2R + 360) % 360;
  const W = canvas.clientWidth, H = canvas.clientHeight, asp = W / Math.max(1, H);
  // place utile : sous l'étiquette du haut et au-dessus des commandes
  const useV = Math.max(0.35, (H - (sky.topInset || 0) - (sky.bottomInset || 0)) / H);
  let best = null;
  for (let fov = 60; fov <= 120; fov += 10) {
    const tv = Math.tan((fov * D2R) / 2), th = tv * asp;
    for (let dy = -60; dy <= 60; dy += 10) {
      const yaw = (yaw0 + dy + 360) % 360;
      for (let pitch = 6; pitch <= 72; pitch += 6) {
        const f = enu(pitch, yaw), r = norm3(cross3(f, [0, 0, 1])), u = cross3(r, f);
        let sc = 0;
        V.forEach((d, i) => {
          const z = dot3(d, f), mg = i === i0 ? 0.7 : 0.88;
          if (z > 0.1 && Math.abs(dot3(d, r) / z) < th * mg && Math.abs(dot3(d, u) / z) < tv * useV * mg) sc += W8[i];
        });
        // à couverture égale : le champ le plus serré, puis le moins de rotation
        const key = sc * 1000 - fov * 2 - Math.abs(dy) * 0.1;
        if (!best || key > best.key) best = { key, yaw, pitch, fov };
      }
    }
  }
  return best;
}
// l'heure du passage devient l'heure de l'appli (à la seconde près)
function pmApplyTime() {
  const t = localParts(PM.t);
  const min = t.min + (t.sec + (PM.t % 1000) / 1000) / 60;
  if (t.y !== YEAR || t.m !== state.month || t.d !== state.day) { state.minutes = min; setDate(t.m, t.d, true, t.y); }
  else { state.minutes = min; needUpdate = true; }
  satNext = 0;
}
function pmLabelTime(t) { const p = localParts(t); return pad2(Math.floor(p.min / 60)) + ':' + pad2(p.min % 60) + ':' + pad2(p.sec); }
function pmSync() {
  if (!PM) return;
  const { t0, t1 } = PM.path;
  const k = Math.max(0, Math.min(1, (PM.t - t0) / (t1 - t0)));
  $('#pmThumb').style.left = (k * 100) + '%';
  $('#pmFill').style.width = (k * 100) + '%';
  $('#pmTime').textContent = pmLabelTime(PM.t);
  const r = sats.at(ISS, PM.t, state.place);
  if (r) {
    PM.cur = r;
    $('#pmAlt').textContent = r.alt > 0 ? Math.round(r.alt) + '°' : 'sous l’horizon';
    $('#pmDir').textContent = dirShort(r.az);
    const dark = cur && (cur.alt < -6 || cur.sunOff);
    const vis = r.lit && dark && r.alt > 0.5 && cur && r.mag <= cur.lim + 1;
    const mg = r.mag.toFixed(1).replace('.', ',').replace('-', '−');
    $('#pmMagL').textContent = r.alt > 0 && r.lit ? 'éclat ' + mg : 'éclat';
    $('#pmMag').textContent = r.alt <= 0 ? '—' : !r.lit ? 'dans l’ombre' : !dark ? 'ciel clair' : !vis ? 'trop pâle' : brightWord(r.mag);
  }
  $('#pmPlay').textContent = PM.playing ? '⏸' : '▶';
  $('#pmPlay').setAttribute('aria-label', PM.playing ? 'Pause' : 'Lecture');
}
function enterPass(p) {
  if (PM) exitPass();
  const t = localParts(p.start);
  const path = sats.passPath(ISS, p.maxT, state.place);
  if (!path) { toast('Passage introuvable'); return; }
  if (sky.sensorMode) stopOrient();
  setMenu(false);
  PM = {
    pass: p, path, t: path.t0, playing: false, speed: 1, follow: false, cur: null, last: 0,
    prev: { year: YEAR, month: state.month, day: state.day, minutes: state.minutes, view: state.view, look: { ...sky.look }, playing: state.playing, sats: state.sats },
  };
  // où l'ISS entre dans l'ombre de la Terre (ou en sort), à la seconde près
  PM.shadow = null;
  const pts = path.pts;
  for (let i = 1; i < pts.length; i++) {
    if (pts[i - 1].lit !== pts[i].lit && pts[i].alt > 0) {
      let lo = pts[i - 1].t, hi = pts[i].t;
      const litA = pts[i - 1].lit;
      while (hi - lo > 1000) { const m = (lo + hi) / 2; const q = sats.at(ISS, m, state.place); if (q && q.lit === litA) lo = m; else hi = m; }
      const q = sats.at(ISS, hi, state.place);
      if (q) PM.shadow = { t: hi, alt: q.alt, az: q.az, enter: litA };
      break;
    }
  }
  if (state.playing) togglePlay(false);
  if (!state.sats) { state.sats = true; save(); syncToggles(); }
  if (state.view !== 'field') setView('field');
  document.body.classList.add('passmode');
  pmEl.hidden = false;
  const a = localParts(p.start);
  $('#pmWhen').textContent = dayLabel(a, localParts(Date.now())).toLowerCase() + ' · ' + fmtMin(a.min) + ' · ' + brightWord(p.mag);
  $('#pmT0').textContent = 'lever ' + pmLabelTime(path.t0).slice(0, 5);
  $('#pmT1').textContent = 'coucher ' + pmLabelTime(path.t1).slice(0, 5);
  // partie visible à l'œil nu sur la barre
  const span = path.t1 - path.t0;
  const lit = $('#pmLit');
  lit.style.left = ((p.start - path.t0) / span * 100) + '%';
  lit.style.width = ((p.end - p.start) / span * 100) + '%';
  const sh = $('#pmShadow');
  sh.hidden = !PM.shadow;
  if (PM.shadow) { sh.style.left = ((PM.shadow.t - path.t0) / span * 100) + '%'; sh.setAttribute('data-k', PM.shadow.enter ? 'in' : 'out'); }
  $('#pmSpeed').textContent = '×' + PM_SPEEDS[PM.speed];
  $('#pmFollow').setAttribute('aria-pressed', 'false');
  resize();
  const F = pmFrame();
  sky.look.yaw = F.yaw; sky.look.pitch = F.pitch; sky.look.fov = F.fov; sky.look.roll = 0;
  PM.wide = F;
  satKey = ''; satNext = 0; satPathCache = null;
  pmApplyTime();
  pmSync();
  dirty = true;
}
function exitPass() {
  if (!PM) return;
  const P = PM.prev;
  PM = null;
  document.body.classList.remove('passmode');
  pmEl.hidden = true;
  state.sats = P.sats; save(); syncToggles(); syncSatRow();
  if (!state.sats) clearSats();
  state.minutes = P.minutes;
  setDate(P.month, P.day, true, P.year);
  if (state.view !== P.view) setView(P.view);
  Object.assign(sky.look, P.look);
  satKey = ''; satNext = 0; satPathCache = null;
  resize();
  if (P.playing) togglePlay(true);
  needUpdate = true; dirty = true;
}
function pmSetT(t) {
  PM.t = Math.max(PM.path.t0, Math.min(PM.path.t1, t));
  pmApplyTime(); pmSync();
}
function pmPlay(on) {
  if (!PM) return;
  PM.playing = on;
  if (on && PM.t >= PM.path.t1 - 500) pmSetT(PM.path.t0);
  pmSync();
}
// une image du mode passage (appelée par la boucle principale)
function pmFrameStep(dt) {
  if (!PM) return;
  if (PM.playing) {
    const t = PM.t + dt * 1000 * PM_SPEEDS[PM.speed];
    if (t >= PM.path.t1) { pmSetT(PM.path.t1); PM.playing = false; pmSync(); }
    else { PM.t = t; pmApplyTime(); if (performance.now() - PM.last > 90) { PM.last = performance.now(); pmSync(); } }
  }
  // vue large : si l'ISS va sortir du cadre, la vue la rattrape doucement
  if (!PM.follow && PM.playing && PM.cur && PM.cur.alt > 0 && performance.now() - sky.lastInput > 2500) {
    const L = sky.look, H = canvas.clientHeight, W = canvas.clientWidth;
    const f = enu(L.pitch, L.yaw), r = norm3(cross3(f, [0, 0, 1])), u = cross3(r, f), d = enu(PM.cur.alt, PM.cur.az);
    const z = dot3(d, f), tv = Math.tan((L.fov * D2R) / 2), useV = Math.max(0.35, (H - (sky.topInset || 0) - (sky.bottomInset || 0)) / H);
    const x = z > 0 ? dot3(d, r) / z / (tv * W / H) : 9, y = z > 0 ? dot3(d, u) / z / (tv * useV) : 9;
    const out = Math.max(Math.abs(x), Math.abs(y));
    if (out > 0.82) PM.chase = true; else if (out < 0.55) PM.chase = false;
    if (PM.chase) {
      const k = 1 - Math.exp(-dt * 2.2);
      const dy = ((PM.cur.az - L.yaw + 540) % 360) - 180;
      L.yaw = (L.yaw + dy * k + 360) % 360; L.pitch += (Math.max(6, Math.min(72, PM.cur.alt)) - L.pitch) * k;
      dirty = true;
    }
  }
  // « Suivre » : la vue glisse doucement pour garder l'ISS au centre
  if (PM.follow && PM.cur && PM.cur.alt > -2) {
    const L = sky.look, k = 1 - Math.exp(-dt * 6);
    const dy = ((PM.cur.az - L.yaw + 540) % 360) - 180;
    const tp = Math.max(4, Math.min(80, PM.cur.alt));
    if (Math.abs(dy) > 0.01 || Math.abs(tp - L.pitch) > 0.01) {
      L.yaw = (L.yaw + dy * k + 360) % 360; L.pitch += (tp - L.pitch) * k;
      if (L.fov > 60) L.fov += (60 - L.fov) * k;
      dirty = true;
    }
  }
}
$('#pmClose').onclick = exitPass;
$('#pmPlay').onclick = () => pmPlay(!PM.playing);
$('#pmRestart').onclick = () => { if (!PM) return; pmSetT(PM.path.t0); };
$('#pmSpeed').onclick = () => { if (!PM) return; PM.speed = (PM.speed + 1) % PM_SPEEDS.length; $('#pmSpeed').textContent = '×' + PM_SPEEDS[PM.speed]; };
$('#pmFollow').onclick = () => {
  if (!PM) return;
  PM.follow = !PM.follow;
  $('#pmFollow').setAttribute('aria-pressed', String(PM.follow));
  if (!PM.follow && PM.wide) { tweenLook(PM.wide); }
  satNext = 0; pmSync();
};
// retour au cadrage large, en douceur
function tweenLook(to) {
  const L = sky.look, from = { yaw: L.yaw, pitch: L.pitch, fov: L.fov }, t0 = performance.now();
  const dy = ((to.yaw - from.yaw + 540) % 360) - 180;
  const step = (now) => {
    if (!PM || PM.follow) return;
    const k = Math.min(1, (now - t0) / 450), e = 1 - Math.pow(1 - k, 3);
    L.yaw = (from.yaw + dy * e + 360) % 360; L.pitch = from.pitch + (to.pitch - from.pitch) * e; L.fov = from.fov + (to.fov - from.fov) * e;
    dirty = true;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
// barre du passage : glisser pour aller où l'on veut, à la seconde
{
  const tr = $('#pmTrack');
  let drag = false, wasPlaying = false;
  const at = (e) => { const r = tr.getBoundingClientRect(); const k = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); pmSetT(PM.path.t0 + k * (PM.path.t1 - PM.path.t0)); };
  tr.addEventListener('pointerdown', (e) => { if (!PM) return; drag = true; wasPlaying = PM.playing; PM.playing = false; tr.setPointerCapture(e.pointerId); at(e); });
  tr.addEventListener('pointermove', (e) => { if (drag && PM) at(e); });
  const up = () => { if (!drag) return; drag = false; if (PM && wasPlaying) pmPlay(true); };
  tr.addEventListener('pointerup', up); tr.addEventListener('pointercancel', up);
}
// toucher le ciel pour regarder ailleurs arrête le suivi
canvas.addEventListener('pointerdown', () => { if (PM && PM.follow) { PM.follow = false; $('#pmFollow').setAttribute('aria-pressed', 'false'); } });

// ---------- À observer : galaxies, nébuleuses, amas, Voie lactée, étoiles filantes ----------
const deepWrap = $('#deepSheet'), deepSh = $('#deepSheet .sheet');
let deepPlan = null, deepKey = '', deepFilter = 'all', deepShown = [];
const DCHIPS = [['all', 'Tout'], ['gal', 'Galaxies'], ['neb', 'Nébuleuses'], ['amas', 'Amas'], ['vl', 'Voie lactée'], ['filante', 'Étoiles filantes']];
const QCOL = { 3: '#7ee2a0', 2: '#bfe07e', 1: '#ffd27a', 0: '#ff9b7a', '-1': 'rgba(255,255,255,.16)' };
const DAY1 = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
const DIRL = ['au nord', 'au nord-est', 'à l’est', 'au sud-est', 'au sud', 'au sud-ouest', 'à l’ouest', 'au nord-ouest'];
const dirLong = (az) => DIRL[Math.round((((az % 360) + 360) % 360) / 45) % 8];
function nightText(n) {
  const p = localParts(n.t);
  return { day: dayLabel(p, localParts(Date.now())), time: fmtMin(p.min) };
}
function peakText(o) {
  const d = o.peakDay;
  return d === 0 ? 'Pic cette nuit' : d === 1 ? 'Pic demain' : d > 1 ? `Pic dans ${d} jours` : d === -1 ? 'Pic hier' : `Pic il y a ${-d} jours`;
}
function deepCard(o, i, top) {
  const q = QUALITY(o.tonight.f), qb = QUALITY(o.best.f);
  let wh;
  if (q.k >= 0) { const w = nightText(o.tonight); wh = `<span>${w.day} <b>${w.time}</b></span>`; }
  else if (qb.k >= 0) { const w = nightText(o.best); wh = `<span>${w.day} <b>${w.time}</b></span>`; }
  else wh = 'Trop bas ces prochaines nuits';
  const sub = o.type === 'filante' ? `<span class="ty">${peakText(o)}</span> · jusqu’à ${o.zhr}/h` : `<span class="ty">${TYPE_NAMES[o.type]}</span> · ${o.con}`;
  const bars = o.nights.map((n) => { const k = QUALITY(n.f).k; return `<i style="--v:${Math.max(0, Math.min(1, n.f)).toFixed(2)};--c:${QCOL[k]}">${DAY1[new Date(Date.UTC(n.y, n.m - 1, n.d)).getUTCDay()]}</i>`; }).join('');
  const inner = `<span class="th" style="background-image:url(${objectImage(o, 128)})"></span><span class="tx"><b>${o.name}</b><small>${sub}</small><span class="wh"><span class="dhow h${o.how}">${HOW_NAMES[o.how]}</span>${wh}</span></span><span class="dq"><em class="k${q.k}">${q.k >= 0 ? q.w : 'Pas ce soir'}</em><span class="dbars">${bars}</span></span>`;
  if (top) return `<button class="dcard dtop t-${o.type}" data-i="${i}"><span class="hero" style="background-image:url(${objectImage(o, 256)})"><span class="hb">★ Le plus beau ce soir</span></span><span class="row">${inner}</span></button>`;
  return `<button class="dcard t-${o.type}" data-i="${i}">${inner}</button>`;
}
function ensureDeepPlan() {
  const key = state.place.lat + ',' + state.place.lon + '/' + Math.floor(Date.now() / 1800000);
  if (key !== deepKey || !deepPlan) { deepPlan = planNights(state.place); deepKey = key; }
}
// préparé en arrière-plan après le démarrage : la fenêtre s'ouvre tout de suite
setTimeout(() => (window.requestIdleCallback || ((f) => setTimeout(f, 50)))(() => {
  try { ensureDeepPlan(); for (const o of deepPlan.items) if (o.visible) objectImage(o, 128); } catch (e) { /* rien */ }
}), 6000);
function renderDeep() {
  ensureDeepPlan();
  $('#deepIntro').textContent = 'Depuis ' + state.place.name + ' · ces 7 prochaines nuits';
  const types = new Set(deepPlan.items.filter((o) => o.visible).map((o) => o.type));
  if (deepFilter !== 'all' && !types.has(deepFilter)) deepFilter = 'all';
  $('#deepChips').innerHTML = DCHIPS.filter(([k]) => k === 'all' || types.has(k)).map(([k, n]) => `<button data-f="${k}"${k === 'all' ? '' : ` class="t-${k}"`} aria-pressed="${deepFilter === k}">${n}</button>`).join('');
  const list = deepPlan.items.filter((o) => deepFilter === 'all' || o.type === deepFilter);
  deepShown = list.filter((o) => o.visible);
  const hid = list.filter((o) => !o.visible);
  let html = deepShown.map((o, i) => deepCard(o, i, i === 0 && o.tonight.f > 0.5)).join('');
  if (!deepShown.length) html = '<div class="passempty">Rien de visible d’ici ces prochaines nuits dans cette catégorie.</div>';
  if (hid.length) html += `<div class="dsec">Pas visibles d’ici ces prochaines nuits</div><div class="dhidden">${hid.map((o) => o.name).join(' · ')}</div>`;
  $('#deepList').innerHTML = html;
}
// le hub « Ciel » : recherche, ce soir, événements, objets
const hub = initSkyHub({
  getPlace: () => state.place,
  observe: (o) => enterObs(o),
  jumpTo: (t, az, alt, fov) => { closeDeep(); jumpTo(t, az, alt, fov); },
  lookSun: () => { closeDeep(); if (state.view === 'moon') setView('field'); lookAtSun(); dirty = true; },
  lookMoon: () => { closeDeep(); if (state.view === 'moon') setView('field'); lookAtMoon(); dirty = true; },
  toast: (m) => toast(m),
  weatherAt: (t, lat, lon) => weather.at(t, lat, lon),
  loadWeather: () => weather.load(state.place.lat, state.place.lon),
  renderObjects: () => renderDeep(),
});
function openDeep(tab) {
  setMenu(false);
  hub.open(typeof tab === 'string' ? tab : undefined);
  deepSh.scrollTop = 0;
  showSheet(deepWrap);
}
function closeDeep() { hideSheet(deepWrap, deepSh); }
$('#btnDeep').onclick = () => openDeep();
$('#deepSheet .close').onclick = closeDeep;
deepWrap.addEventListener('click', (e) => { if (e.target === deepWrap) closeDeep(); });
attachSheetDrag(deepWrap, deepSh, [$('#deepSheet .grab'), $('#deepSheet header')], closeDeep);
$('#deepChips').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || b.dataset.f === deepFilter) return;
  deepFilter = b.dataset.f;
  renderDeep();
});
$('#deepList').addEventListener('click', (e) => {
  const b = e.target.closest('.dcard');
  if (!b) return;
  const o = deepShown[+b.dataset.i];
  if (o) enterObs(o);
});

// ---------- Fiche d'un objet du ciel profond (zoom) ----------
// toucher le ciel : la planète ou l'étoile brillante la plus proche du doigt
function skyHit(x, y, w, h) {
  if (!cur || OB) return null;
  let best = null, bd = 30;
  if (state.planets !== false && cur.planets) for (const q of cur.planets) {
    if (q.alt < -1) continue;
    const p = sky.skyPointScreen(q.alt, q.az, 0.97);
    if (!p.visible) continue;
    const d = Math.hypot(p.x * w - x, p.y * h - y);
    if (d < bd + 8) { bd = d - 8; best = { planet: q.id }; }
  }
  if (best || !state.stars || cur.lim == null) return best;
  const fov = sky.look.fov, lim = Math.min(cur.lim, fov > 70 ? 2.6 : fov > 40 ? 3.4 : fov > 20 ? 4.1 : 4.6);
  bd = 24;
  for (const st of STARCAT) {
    if (st[2] > lim) continue;
    const hz = equToHorizontal(st[0], st[1], cur.lst, state.place.lat);
    if (hz.alt < 0) continue;
    const p = sky.skyPointScreen(hz.alt, hz.az, 0.97);
    if (!p.visible) continue;
    const d = Math.hypot(p.x * w - x, p.y * h - y) + st[2] * 1.5; // à égalité, la plus brillante
    if (d < bd) { bd = d; best = { star: st }; }
  }
  return best;
}
function starCard(st) {
  const o = starObject(st);
  const T = st[10] != null ? 4600 * (1 / (0.92 * st[10] + 1.7) + 1 / (0.92 * st[10] + 0.62)) : 0;
  const parts = [o.desc];
  if (T > 2000 && st[9] > 0) {
    const rad = Math.sqrt(st[9]) / Math.pow(T / 5772, 2);
    parts.push('Température de surface d’environ ' + (Math.round((T - 273) / 100) * 100).toLocaleString('fr-FR') + ' °C' + (rad > 1.3 || rad < 0.8 ? ', rayon d’environ ' + (rad >= 10 ? Math.round(rad) : rad.toFixed(1).replace('.', ',')) + ' fois celui du Soleil.' : ', taille proche de celle du Soleil.'));
  }
  if (st[8]) {
    const y = new Date().getFullYear() - Math.round(st[8]);
    if (st[8] > 4 && st[8] < 3000) parts.push('La lumière visible aujourd’hui est partie de l’étoile vers ' + (y < 0 ? -y + ' av. J.-C.' : 'l’an ' + y) + '.');
  }
  o.desc = parts.join(' ');
  return o;
}
function showDso(o) {
  const el = $('#dsoCard');
  $('#dsoImg').src = objectImage(o, 128);
  $('#dsoName').textContent = o.name;
  $('#dsoType').textContent = TYPE_NAMES[o.type] + ' · ' + o.con;
  $('#dsoHow').textContent = HOW_NAMES[o.how];
  $('#dsoHow').className = 'dhow h' + o.how;
  $('#dsoDesc').textContent = o.desc;
  el.hidden = false;
  requestAnimationFrame(() => el.classList.add('open'));
}
// ---------- Lune : noms des formations ----------
const moonNames = initMoonLabels({ sky, layer: $('#moonLabels') });
let moonMap = null;
function moonCrop(f) {
  // vignette : la région de la formation, découpée dans la carte de la Lune
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const draw = () => {
    const W = moonMap.naturalWidth, H = moonMap.naturalHeight;
    const span = Math.max(14, Math.min(60, (f[3] || 120) / 30.3 * 2.6)); // degrés couverts
    const cx = (0.5 + f[2] / 360) * W, cy = (0.5 - f[1] / 180) * H, sx = span / 360 * W / Math.max(0.25, Math.cos(f[1] * Math.PI / 180)), sy = span / 180 * H;
    x.fillStyle = '#000'; x.fillRect(0, 0, 128, 128);
    x.drawImage(moonMap, cx - sx / 2, cy - sy / 2, sx, sy, 0, 0, 128, 128);
    x.fillStyle = 'rgba(255,159,10,.9)'; x.beginPath(); x.arc(64, 64, 3, 0, 6.29); x.fill();
  };
  if (moonMap && moonMap.complete) { draw(); return c.toDataURL('image/jpeg', 0.85); }
  return 'assets/moon-small.jpg';
}
function showMoonFeat(f) {
  if (!moonMap) { moonMap = new Image(); moonMap.src = 'assets/moon.jpg'; moonMap.onload = () => { if (!$('#dsoCard').hidden && $('#dsoName').textContent === f[0]) $('#dsoImg').src = moonCrop(f); }; }
  const I = moonFeatureInfo(f, AE, curUtc());
  $('#dsoImg').src = moonCrop(f);
  $('#dsoName').textContent = f[0];
  $('#dsoType').textContent = I.kind + (I.size ? ' · ' + I.size : '') + ' · ' + Math.abs(f[1]).toFixed(0) + '° ' + (f[1] >= 0 ? 'N' : 'S') + ', ' + Math.abs(f[2]).toFixed(0) + '° ' + (f[2] >= 0 ? 'E' : 'O');
  const how = $('#dsoHow');
  if (I.best) {
    const d = I.best;
    how.textContent = 'Relief le plus marqué : ' + d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', timeZone: state.place.tz });
    how.className = 'dhow h1';
  } else { how.textContent = ''; how.className = 'dhow'; }
  $('#dsoDesc').textContent = I.note;
  const el = $('#dsoCard');
  el.hidden = false;
  requestAnimationFrame(() => el.classList.add('open'));
}
$('#btnMoonNames').onclick = () => { state.moonNames = !state.moonNames; moonNames.set(state.moonNames); syncToggles(); save(); dirty = true; };
function hideDso() { const el = $('#dsoCard'); el.classList.remove('open'); setTimeout(() => { if (!el.classList.contains('open')) el.hidden = true; }, 250); }
$('#dsoClose').onclick = hideDso;
canvas.addEventListener('pointerdown', () => { if (!$('#dsoCard').hidden) hideDso(); });

// ---------- Mode Photo (lumières, alignements, horizon, ciel, constellations) ----------
// la vue se tourne doucement vers une direction
function lookTween(ty, tp, fov) {
  if (sky.sensorMode) return;
  const L = sky.look, from = { yaw: L.yaw, pitch: L.pitch, fov: L.fov }, t0 = performance.now();
  const dy = ((ty - from.yaw + 540) % 360) - 180, tf = fov || from.fov;
  const step = (now) => {
    const k = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - k, 3);
    L.yaw = (from.yaw + dy * e + 360) % 360; L.pitch = from.pitch + (tp - from.pitch) * e; L.fov = from.fov + (tf - from.fov) * e;
    dirty = true;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
// aller à un instant (et regarder dans une direction)
function jumpTo(t, az, alt, fov) {
  if (OB) exitObs();
  if (PM) exitPass();
  if (solar.on) exitSystem();
  setMenu(false);
  if (state.playing) togglePlay(false);
  if (state.view !== 'field') setView('field');
  const p = localParts(t);
  state.minutes = p.min + p.sec / 60;
  setDate(p.m, p.d, true, p.y);
  if (az != null) lookTween(az, Math.max(-5, Math.min(70, alt ?? 6)), fov);
  dirty = true;
}
function observe(o, jumpBest) {
  enterObs(o);
  if (jumpBest && OB) { OB.live = false; obSetTime(obTarget().t); update(); obSync(); obLook(); }
}
// éclipse : on se place au maximum, la vue tournée vers le Soleil ou la Lune
function simulateEclipse(e) {
  jumpTo(e.t, e.az, Math.max(4, e.alt ?? 10), e.type === 'solar' ? 12 : 30);
  toast(e.type === 'solar' ? 'Maximum de l’éclipse : ' + Math.round(e.mag * 100) + ' % du Soleil caché' : 'Maximum de l’éclipse de Lune');
}
async function startSensor() {
  if (state.orient) return 'ok';
  const r = await orient.start();
  if (r === 'ok') { state.orient = true; $('#btnOrient').setAttribute('aria-pressed', 'true'); applyOrientUI(); dirty = true; }
  else toast(r === 'denied' ? 'Accès aux capteurs refusé : faire glisser le ciel pour viser' : 'Ce téléphone ne donne pas son orientation : faire glisser le ciel');
  return r;
}
let aimPrev = null;
const fovFrame = initFovFrame({ sky, onClose: () => { dirty = true; } });
function showFov(fov) {
  if (OB) exitObs();
  if (PM) exitPass();
  if (solar.on) exitSystem();
  if (state.view !== 'field') setView('field');
  fovFrame.show(fov);
  dirty = true;
}
const photo = initPhoto({
  $, state, sky, showSheet, hideSheet, attachSheetDrag, toast, fmtMin, curUtc: () => curUtc(), showFov, jumpTo, observe: (o, j) => observe(o, j), simulateEclipse, startSensor,
  beforeOpen: () => setMenu(false),
  enterAim: () => {
    if (OB) exitObs();
    if (PM) exitPass();
    if (solar.on) exitSystem();
    if (state.playing) togglePlay(false);
    if (state.view !== 'field') setView('field');
    aimPrev = { path: state.path, orient: !!state.orient };
    state.path = false; syncToggles();
    resize(); update();
  },
  exitAim: () => {
    if (aimPrev) { state.path = aimPrev.path; if (state.orient && !aimPrev.orient) stopOrient(); syncToggles(); }
    aimPrev = null;
    resize(); needUpdate = true; dirty = true;
  },
});
$('#btnPhoto').onclick = () => photo.open();
const dayLight = initDayLight({ $, state, showSheet, hideSheet, attachSheetDrag, fmtMin, curUtc: () => curUtc(), year: () => YEAR, beforeOpen: () => setMenu(false), openHorizon: () => photo.open('hz') });
$('#btnDayLight').onclick = () => dayLight.open();
$('#setConst').onclick = () => { closeSettings(); photo.open('sky', 'const'); };

// ---------- Mode « Observer » : le ciel de nuit, et l'objet montré du doigt ----------
let OB = null;
const obEl = $('#obsMode');
function obTarget() { return OB.o.tonight.f > 0.05 ? OB.o.tonight : OB.o.best; }
function obSetTime(t) {
  const p = localParts(t);
  state.minutes = p.min + p.sec / 60;
  if (p.y !== YEAR || p.m !== state.month || p.d !== state.day) setDate(p.m, p.d, true, p.y); else needUpdate = true;
}
// la vue se tourne doucement vers l'objet (sauf si c'est le téléphone qui vise)
function obLook() {
  if (!OB || sky.sensorMode) return;
  const h = where(OB.o, curUtc(), state.place);
  const big = OB.o.type === 'vl' || OB.o.type === 'filante' || OB.o.size[0] > 300;
  const to = { yaw: h.az, pitch: Math.max(8, Math.min(70, h.alt)), fov: big ? 85 : 62 };
  const L = sky.look, from = { yaw: L.yaw, pitch: L.pitch, fov: L.fov }, t0 = performance.now();
  const dy = ((to.yaw - from.yaw + 540) % 360) - 180;
  const step = (now) => {
    if (!OB || sky.sensorMode) return;
    const k = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - k, 3);
    L.yaw = (from.yaw + dy * e + 360) % 360; L.pitch = from.pitch + (to.pitch - from.pitch) * e; L.fov = from.fov + (to.fov - from.fov) * e;
    dirty = true;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
async function obSensor(on) {
  if (!OB) return;
  if (!on) { if (state.orient) stopOrient(); obSync(); obLook(); return; }
  if (state.orient) return;
  const r = await orient.start();
  if (!OB) { if (r === 'ok' && !state.orient) orient.stop(); return; }
  if (r !== 'ok') { toast(r === 'denied' ? 'Accès aux capteurs refusé : faire glisser le ciel pour regarder' : 'Ce téléphone ne donne pas son orientation : faire glisser le ciel'); obSync(); return; }
  state.orient = true;
  $('#btnOrient').setAttribute('aria-pressed', 'true');
  applyOrientUI();
  toast('Orienter le téléphone vers la flèche');
  obSync();
}
function enterObs(o) {
  // l'iPhone ne donne ses capteurs qu'après un appui : on les demande tout de suite
  const touch = matchMedia('(pointer: coarse)').matches;
  const sensorP = touch && !state.orient ? orient.start() : null;
  closeDeep();
  if (PM) exitPass();
  if (solar.on) exitSystem();
  setMenu(false);
  OB = { o, live: true, last: 0, lastSnap: performance.now(), prev: { year: YEAR, month: state.month, day: state.day, minutes: state.minutes, view: state.view, look: { ...sky.look }, playing: state.playing, sunOff: state.sunOff, path: state.path, stars: state.stars, orient: !!state.orient } };
  if (state.playing) togglePlay(false);
  if (state.view !== 'field') setView('field');
  state.sunOff = true; state.path = false; state.stars = true;
  syncToggles();
  snapNow();
  document.body.classList.add('obsmode');
  obEl.hidden = false;
  const img = objectImage(o, 256);
  $('#obImg').src = img; $('#obThumb').src = objectImage(o, 128);
  $('#obTitle').textContent = o.name;
  $('#obName').textContent = o.name;
  $('#obHow').textContent = HOW_NAMES[o.how];
  $('#obHow').className = 'ob-how dhow h' + o.how;
  $('#obDesc').textContent = o.desc;
  resize();
  update();
  obLook();
  obSync();
  if (sensorP) sensorP.then((r) => {
    if (!OB) { if (r === 'ok' && !state.orient) orient.stop(); return; }
    if (r === 'ok') { state.orient = true; $('#btnOrient').setAttribute('aria-pressed', 'true'); applyOrientUI(); toast('Orienter le téléphone vers la flèche'); }
    obSync();
  });
}
function exitObs() {
  if (!OB) return;
  const P = OB.prev;
  OB = null;
  document.body.classList.remove('obsmode');
  obEl.hidden = true;
  if (state.orient && !P.orient) stopOrient();
  state.sunOff = P.sunOff; state.path = P.path; state.stars = P.stars;
  syncToggles();
  state.minutes = P.minutes;
  setDate(P.month, P.day, true, P.year);
  if (state.view !== P.view) setView(P.view);
  if (!sky.sensorMode) Object.assign(sky.look, P.look);
  resize();
  if (P.playing) togglePlay(true);
  needUpdate = true; dirty = true;
}
function obSync() {
  if (!OB) return;
  const o = OB.o, u = curUtc(), h = where(o, u, state.place);
  const tg = obTarget(), q = QUALITY(o.tonight.f);
  if (h.alt > 0) $('#obWhere').textContent = `${dirLong(h.az).replace(/^(au|à l’) ?/, '').replace(/^./, (c) => c.toUpperCase())} · ${Math.round(h.alt)}° de haut`;
  else { const r = nextRise(o, u, state.place); $('#obWhere').textContent = r ? 'Sous l’horizon · se lève vers ' + fmtMin(localParts(r).min) : 'Sous l’horizon'; }
  $('#obQ').textContent = q.k >= 0 ? (o.type === 'filante' ? peakText(o) + ' · ' : '') + q.w + ' nuit ce soir' : 'Pas visible ce soir';
  $('#obQ').style.color = QCOL[q.k];
  const p = localParts(u), w = nightText(tg);
  $('#obWhen').innerHTML = OB.live
    ? `Maintenant · <b>${fmtMin(p.min)}</b> · meilleur moment : ${w.day.toLowerCase()} à <b>${w.time}</b>, ${dirLong(tg.az)}`
    : `${w.day} · <b>${w.time}</b> · ${Math.round(tg.alt)}° de haut, ${dirLong(tg.az)}`;
  $('#obNow').setAttribute('aria-pressed', String(OB.live));
  $('#obBest').setAttribute('aria-pressed', String(!OB.live));
  $('#obBest').textContent = w.time;
  $('#obAim').setAttribute('aria-pressed', String(!!sky.sensorMode));
}
$('#obClose').onclick = exitObs;
$('#obNow').onclick = () => { if (!OB) return; OB.live = true; snapNow(); OB.lastSnap = performance.now(); obSync(); obLook(); };
$('#obBest').onclick = () => { if (!OB) return; OB.live = false; obSetTime(obTarget().t); update(); obSync(); obLook(); };
$('#obAim').onclick = () => obSensor(!sky.sensorMode);
function obsStep(now) {
  if (!OB) return;
  if (OB.live && now - OB.lastSnap > 15000) { OB.lastSnap = now; snapNow(); }
  if (now - OB.last > 1000) { OB.last = now; obSync(); }
}
// l'image de l'objet, à sa vraie place et dans le bon sens ; une flèche s'il est hors de l'écran
function obsPlace() {
  if (!OB || !cur) return;
  const o = OB.o, lat = state.place.lat, W = canvas.clientWidth, H = canvas.clientHeight;
  const hz = (ra, dec) => equToHorizontal(ra, dec, cur.lst, lat);
  const h = hz(o.ra, o.dec);
  const cam = sky.skyDirCamera(h.alt, h.az);
  const p = sky.skyPointScreen(h.alt, h.az, 0.97);
  const objEl = $('#obObj'), ring = $('#obRing'), arrow = $('#obArrow');
  const topY = 70, botY = H - ($('.ob-bar').offsetHeight || 200) - 24;
  const onScreen = cam.z < 0 && p.x > 0.02 && p.x < 0.98 && p.y * H > topY && p.y * H < botY;
  if (cam.z < 0 && p.visible) {
    const dd = 0.5;
    const qn = hz(o.ra, Math.min(89.9, o.dec + dd)), qe = hz(o.ra + dd / Math.max(0.05, Math.cos(o.dec * D2R)), o.dec);
    const pn = sky.skyPointScreen(qn.alt, qn.az, 0.97), pe = sky.skyPointScreen(qe.alt, qe.az, 0.97);
    const N = [(pn.x - p.x) * W, (pn.y - p.y) * H], E = [(pe.x - p.x) * W, (pe.y - p.y) * H];
    const ln = Math.hypot(N[0], N[1]) || 1, le = Math.hypot(E[0], E[1]) || 1;
    const pxDeg = ln / dd;
    const minPx = o.type === 'filante' ? Math.min(W, H) * 0.55 : o.type === 'vl' ? Math.min(W, H) * 0.7 : 96;
    const disp = Math.min(Math.max(W, H) * 1.2, Math.max(minPx, (o.size[0] / 60) * pxDeg));
    const s = disp / 100;
    const x = p.x * W, y = p.y * H;
    const fl = o.look === 'const' ? -1 : 1; // constellations : dessinées comme dans le ciel (est à gauche)
    objEl.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) matrix(${(fl * E[0] / le * s).toFixed(4)},${(fl * E[1] / le * s).toFixed(4)},${(-N[0] / ln * s).toFixed(4)},${(-N[1] / ln * s).toFixed(4)},0,0) translate(-50px,-50px)`;
    objEl.style.opacity = h.alt > 0 ? '0.95' : '0.3';
    objEl.style.display = '';
    const r = Math.max(34, Math.min(disp * (o.type === 'filante' || o.type === 'vl' ? 0.12 : 0.42), 120));
    ring.style.setProperty('--r', r + 'px');
    ring.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    ring.style.display = '';
    $('#obName').innerHTML = o.name + (h.alt <= 0 ? '<small>sous l’horizon</small>' : '');
  } else { objEl.style.display = 'none'; ring.style.display = 'none'; }
  if (onScreen) { arrow.style.display = 'none'; return; }
  // flèche au bord de l'écran, dans la direction de l'objet
  // derrière soi : la flèche indique de tourner à gauche ou à droite
  let ax = cam.x, ay = -cam.y;
  if (cam.z > 0) { ax = cam.x >= 0 ? 1 : -1; ay = -cam.y * 0.4; }
  const a = Math.atan2(ay, ax);
  const cx = W / 2, cy = (topY + botY) / 2, rx = W / 2 - 42, ry = Math.max(40, (botY - topY) / 2 - 40);
  arrow.style.transform = `translate(${(cx + Math.cos(a) * rx).toFixed(1)}px,${(cy + Math.sin(a) * ry).toFixed(1)}px)`;
  arrow.style.setProperty('--a', (a * 180 / Math.PI) + 'deg');
  const horiz = Math.abs(Math.cos(a)) > 0.6;
  const verb = sky.sensorMode ? 'Pivoter ' : 'Glisser ';
  $('#obArrowT').textContent = horiz ? (sky.sensorMode ? verb : 'Plus ') + (Math.cos(a) > 0 ? 'à droite' : 'à gauche') : Math.sin(a) < 0 ? (sky.sensorMode ? 'Lever le téléphone' : 'Plus haut') : h.alt < 0 ? 'Sous l’horizon' : (sky.sensorMode ? 'Baisser le téléphone' : 'Plus bas');
  arrow.style.display = '';
}

// ---------- Réglages ----------
const setWrap = $('#setSheet'), setSh = $('#setSheet .sheet');
function openSettings() {
  $('#setGhost').checked = state.ghost;
  $('#setNightPath').checked = state.nightPath;
  $('#setBirds').checked = state.birds;
  $('#setCicadas').checked = state.cicadas;
  syncSettings();
  showSheet(setWrap);
}
function closeSettings() { hideSheet(setWrap, setSh); }
$('#btnSettings').onclick = () => { setMenu(false); openSettings(); };
$('#setSheet .close').onclick = closeSettings;
setWrap.addEventListener('click', (e) => { if (e.target === setWrap) closeSettings(); });
$('#setGhost').onchange = (e) => { state.ghost = e.target.checked; save(); syncMoreDot(); update(); };
$('#setNightPath').onchange = (e) => { state.nightPath = e.target.checked; save(); syncMoreDot(); update(); };
$('#setBirds').onchange = (e) => { state.birds = e.target.checked; save(); dirty = true; };
$('#setCicadas').onchange = (e) => { state.cicadas = e.target.checked; save(); cicadas.unlock(); faunaTick(true); };
let ultraBusy = false;
function applyQuality(q) {
  const was = sky.ultra;
  sky.setQuality(q);
  if (was && !sky.ultra) { sky._ultraTemperate(false); freeUltra(); }
  syncSettings(); dirty = true; update();
}
$('#cloudQ').onclick = (e) => {
  const q = e.target.closest('button')?.dataset.q;
  if (!q || q === state.cloudQ) return;
  state.cloudQ = q; save();
  if (q !== 'ultra' || ultraReady()) { applyQuality(q); return; }
  // Ultra : téléchargement en mémoire seulement (rien n'est gardé après la fermeture)
  syncSettings();
  if (ultraBusy) return;
  ultraBusy = true;
  const bar = $('#cqBar'); bar.hidden = false; bar.firstElementChild.style.width = '4%';
  $('#cqSub').textContent = 'Téléchargement des textures et des arbres…';
  loadUltra(sky.renderer, (k) => { bar.firstElementChild.style.width = Math.round(4 + k * 96) + '%'; $('#cqSub').textContent = 'Téléchargement des textures et des arbres… ' + Math.round(k * 100) + ' %'; })
    .then(() => { ultraBusy = false; bar.hidden = true; if (state.cloudQ === 'ultra') applyQuality('ultra'); else syncSettings(); })
    .catch(() => {
      ultraBusy = false; bar.hidden = true;
      if (state.cloudQ === 'ultra') { state.cloudQ = 'high'; save(); applyQuality('high'); }
      toast('Ultra indisponible sans connexion : qualité Haute');
    });
};
const CQ_SUB = { eco: 'Rendu léger : décors simplifiés, sans ombres, 30 images/s, pour ménager la batterie', normal: 'Équilibre entre beauté et batterie', high: 'Décors très détaillés, ombres fines, nuages riches : l’appareil peut chauffer en lecture prolongée', ultra: 'Sol photographique, arbres détaillés, végétation dense (Tempéré, Sud de la France, Tête de Chien, Plage) : plus de batterie et de mémoire' };
function syncSettings() {
  $('#cloudQ').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.q === state.cloudQ)));
  $('#cqSub').textContent = CQ_SUB[state.cloudQ];
  const auto = biomeAt(state.place.lat, state.place.lon);
  $('#envSub').textContent = state.env === 'auto' ? 'Automatique · ici : ' + ENV_NAMES[auto].toLowerCase() : ENV_NAMES[state.env];
  $('#envThumb').src = envThumb(envKey());
}
// ---------- Environnement (décor du mode Champ et du Dôme) ----------
const envKey = () => (state.env === 'auto' ? biomeAt(state.place.lat, state.place.lon) : state.env);
const envThumb = (k) => 'assets/env/' + k + '.jpg';
// décors marins : la vue se tourne vers la mer (Tête de Chien : Monaco en bas à gauche)
const ENV_FACE = { PLG: [268, 3], PRV: [180, 8], TDC: [112, -8], ALP: [200, -4], PAR: [252, 2], BZH: [268, -7], CNY: [2, -21] };
const SEA_ENVS = Object.keys(ENV_FACE);
// Tête de Chien : le relief réel est chargé la première fois (environ 450 ko)
let tdcWait = false;
function applyBiome() {
  const k = envKey();
  if (k === 'TDC' && !tdcReady()) {
    if (tdcWait) return;
    tdcWait = true;
    const t = setTimeout(() => toast('Chargement du relief de la Côte d’Azur…'), 400);
    tdcLoad().then(() => { tdcWait = false; clearTimeout(t); if (envKey() === 'TDC') { sky.setBiome('TDC'); dirty = true; needUpdate = true; } })
      .catch(() => { tdcWait = false; clearTimeout(t); toast('Relief indisponible : connexion à vérifier'); });
    return;
  }
  sky.setBiome(k);
  dirty = true;
}
const envWrap = $('#envSheet'), envSh = $('#envSheet .sheet');
function renderEnv() {
  const auto = biomeAt(state.place.lat, state.place.lon);
  const card = (k, name, sub, img) => `<button data-e="${k}" class="${state.env === k ? 'on' : ''}"><img src="${img}" alt="" loading="lazy"><span>${name}${sub ? `<small>${sub}</small>` : ''}</span></button>`;
  let h = card('auto', 'Automatique', 'Selon le lieu · ici : ' + ENV_NAMES[auto].toLowerCase(), envThumb(auto));
  h += '<div class="sec">Lieux</div>';
  h += ['PAR', 'BZH', 'CNY', 'ALP', 'PLG', 'PRV', 'TDC', 'NRD'].map((k) => card(k, ENV_NAMES[k], '', envThumb(k))).join('');
  h += '<div class="sec">Paysages du monde</div>';
  h += ENV_LIST.filter(([k]) => k.length === 1).map(([k, n]) => card(k, n, '', envThumb(k))).join('');
  $('#envGrid').innerHTML = h;
}
// la vue se tourne doucement vers la mer (au sud)
function faceSouth() {
  if (state.view !== 'field' || sky.sensorMode || PM) return;
  const [ty, tp] = ENV_FACE[envKey()] || [180, 8];
  const L = sky.look, from = L.yaw, dy = ((ty - from + 540) % 360) - 180, p0 = L.pitch, t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / 600), e = 1 - Math.pow(1 - k, 3);
    L.yaw = (from + dy * e + 360) % 360; L.pitch = p0 + (tp - p0) * e; dirty = true;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
$('#setEnv').onclick = () => { renderEnv(); showSheet(envWrap); envSh.querySelector('.envgrid').scrollTop = 0; };
$('#envSheet .close').onclick = () => hideSheet(envWrap, envSh);
attachSheetDrag(envWrap, envSh, [$('#envSheet .grab'), $('#envSheet header')], () => hideSheet(envWrap, envSh));
envWrap.addEventListener('click', (e) => { if (e.target === envWrap) hideSheet(envWrap, envSh); });
$('#envGrid').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-e]');
  if (!b) return;
  state.env = b.dataset.e;
  save();
  renderEnv();
  applyBiome();
  syncSettings();
  if (SEA_ENVS.includes(envKey())) faceSouth();
  // on referme pour voir tout de suite le nouveau décor
  setTimeout(() => { hideSheet(envWrap, envSh); closeSettings(); }, 180);
});

$('#btnTint').onclick = () => { state.moonTint = !state.moonTint; syncToggles(); save(); update(); };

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
// Deux domaines pour la même barre : les minutes de la journée, ou le cycle lunaire (vue Lune)
const dayDom = {
  len: 1439, lo: 0, hi: 1439, slow: 1,
  get: () => state.minutes,
  set: (v) => { state.minutes = v; },
  fmt: (v) => fmtMin(Math.min(1439, Math.round(v))),
};
const moonDom = {
  len: 42524, lo: 0, hi: 42524, slow: 12,
  get: () => moonPosNow(),
  set: (v) => setMoonTime(v),
  fmt: () => state.day + ' ' + MONTHS_SHORT[state.month - 1] + ' · ' + fmtMin(Math.round(state.minutes)),
};
const dom = () => (state.view === 'moon' ? moonDom : dayDom);
function measureTracks() {
  for (const t of tracks) { const r = t.tw.getBoundingClientRect(); t.w = r.width; t.left = r.left; }
}
function placeThumbs() {
  const D = dom();
  const f = Math.max(0, Math.min(1, D.get() / D.len));
  for (const t of tracks) {
    if (!t.w) measureTracks();
    t.pos.style.transform = 'translate3d(' + (f * t.w).toFixed(2) + 'px,0,0)';
  }
}
let tween = null; // animation douce quand on touche ailleurs que sur le curseur
function tweenTo(target, ms = 260) {
  tween = { from: dom().get(), target, t0: performance.now(), ms, D: dom() };
}
function stepTween(now) {
  if (!tween) return;
  // l'horodatage de l'image peut précéder la création de l'animation : progression bornée à [0, 1]
  const k = Math.max(0, Math.min(1, (now - tween.t0) / tween.ms));
  const e = 1 - Math.pow(1 - k, 3);
  tween.D.set(clampD(tween.D, tween.from + (tween.target - tween.from) * e));
  needUpdate = true;
  if (k >= 1) {
    tween.D.set(Math.round(tween.target));
    tween = null;
    if (!scrub) { save(); flushDay(); }
  }
}
let scrub = null;
const clampD = (D, v) => Math.max(D.lo, Math.min(D.hi, v));
function showTip(t) {
  const D = dom();
  scrubTime.textContent = D.fmt(D.get());
  const r = t.wrap.getBoundingClientRect();
  const x = t.left + Math.max(0, Math.min(1, D.get() / D.len)) * t.w;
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
    const D = dom();
    const thumbX = t.left + (D.get() / D.len) * t.w;
    const onThumb = Math.abs(e.clientX - thumbX) <= 24;
    // off : écart (px) entre le curseur et le doigt ; il se résorbe en douceur
    scrub = { t, D, id: e.pointerId, x: e.clientX, fy: e.clientY, y0: e.clientY, fine: 1, moved: false, off: onThumb ? thumbX - e.clientX : 0 };
    t.tw.classList.add('holding');
    if (!onThumb) {
      // on touche ailleurs : le curseur glisse en douceur jusqu'au doigt
      tweenTo(clampD(D, ((e.clientX - t.left) / t.w) * D.len));
    } else tween = null;
    scrubFine.textContent = '';
    showTip(t);
    scrubTip.classList.add('on');
  });
  t.wrap.addEventListener('pointermove', (e) => {
    if (!scrub || scrub.id !== e.pointerId) return;
    const D = scrub.D;
    const dx = e.clientX - scrub.x;
    scrub.x = e.clientX;
    if (e.clientY !== scrub.fy) { scrub.fy = e.clientY; needUpdate = true; }
    if (!dx && !scrub.moved) return;
    scrub.moved = true;
    if (tween) { D.set(tween.target); tween = null; scrub.off = t.left + (D.get() / D.len) * t.w - scrub.x; }
    // réglage fin : doigt monté au-dessus de la barre
    const up = scrub.y0 - e.clientY;
    const fine = up > 190 ? 0.125 : up > 120 ? 0.25 : up > 55 ? 0.5 : 1;
    if (fine !== scrub.fine) {
      scrub.fine = fine;
      scrubFine.textContent = fine === 1 ? '' : fine === 0.5 ? 'Réglage fin ×½' : fine === 0.25 ? 'Réglage très fin ×¼' : 'Réglage extra-fin ×⅛';
    }
    let v;
    if (fine < 1) {
      // réglage fin : déplacement relatif, démultiplié
      v = D.get() + (dx / t.w) * D.len * fine;
      scrub.off = t.left + (v / D.len) * t.w - e.clientX;
    } else {
      // le curseur suit le doigt ; un éventuel écart se résorbe progressivement en bougeant
      scrub.off -= scrub.off * Math.min(1, Math.abs(dx) / 70);
      // près d'une extrémité l'écart se referme : le curseur atteint toujours le bout en même temps que le doigt
      if (scrub.off < 0) scrub.off = Math.max(scrub.off, -Math.max(0, t.left + t.w - e.clientX));
      else if (scrub.off > 0) scrub.off = Math.min(scrub.off, Math.max(0, e.clientX - t.left));
      if (Math.abs(scrub.off) < 0.3) scrub.off = 0;
      v =((e.clientX + scrub.off - t.left) / t.w) * D.len;
    }
    D.set(clampD(D, v));
    needUpdate = true;
  });
  const end = (e) => {
    if (!scrub || scrub.id !== e.pointerId) return;
    const D = scrub.D;
    t.tw.classList.remove('holding');
    scrubTip.classList.remove('on');
    scrub = null;
    if (tween) return; // l'animation finit et arrondit à la minute
    D.set(Math.round(D.get()));
    needUpdate = true;
    save();
    flushDay();
  };
  t.wrap.addEventListener('pointerup', end);
  t.wrap.addEventListener('pointercancel', end);
  t.wrap.addEventListener('lostpointercapture', end);
  // clavier / lecteurs d'écran : le champ natif reste utilisable
  t.input.addEventListener('input', () => {
    const D = dom();
    D.set(clampD(D, (+t.input.value / 1439) * D.len));
    if (state.playing) togglePlay(false);
    flushDay();
    update();
  });
}

// ---------- Cycle lunaire (vue Lune) ----------
let lun = null;
function curUtc() {
  return localToUtc(YEAR, state.month, state.day, state.minutes, state.place.tz, Math.round(state.place.lon / 15) * 60);
}
function ensureLunation() {
  const u = curUtc();
  if (lun && lun.place === state.place && u >= lun.start && u < lun.end) return false;
  const L = lunation(u);
  L.place = state.place;
  L.len = (L.end - L.start) / 60000;
  const off = Math.round(state.place.lon / 15) * 60;
  const y0 = localToUtc(YEAR, 1, 1, 0, state.place.tz, off), y1 = localToUtc(YEAR, 12, 31, 1439, state.place.tz, off);
  moonDom.len = L.len;
  moonDom.lo = Math.max(0, (y0 - L.start) / 60000);
  moonDom.hi = Math.min(L.len, (y1 - L.start) / 60000);
  lun = L;
  if (state.view === 'moon') applyTrack();
  return true;
}
function moonPosNow() {
  if (!lun) ensureLunation();
  return (curUtc() - lun.start) / 60000;
}
let dayStale = false, dayTimer = 0;
function setMoonTime(v) {
  if (!lun) ensureLunation();
  const u = lun.start + v * 60000;
  const off = state.place.tz ? tzOffsetMinutes(state.place.tz, u) : Math.round(state.place.lon / 15) * 60;
  const d = new Date(u + off * 60000);
  const m = d.getUTCMonth() + 1, day = d.getUTCDate();
  state.minutes = (u + off * 60000 - Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())) / 60000;
  if (m !== state.month || day !== state.day) {
    state.month = m; state.day = day;
    $('#dateLabel').textContent = dateText();
    dayStale = true;
    // la courbe de hauteur de la Lune suit le jour en direct
    if (state.view === 'moon') {
      const prevMd = moonDay;
      moonDay = analyseMoon(YEAR, state.month, state.day, state.place);
      if (prevMd) { moonDay.nextFull = prevMd.nextFull; moonDay.nextNew = prevMd.nextNew; }
      renderMoonSection(true);
    }
    clearTimeout(dayTimer);
    // la journée complète est recalculée quand le geste se calme
    dayTimer = setTimeout(() => { if (!scrub && !state.playing) flushDay(); }, 220);
  }
}
// ---------- Retour à maintenant ----------
function isNow() {
  return Math.abs(curUtc() - Date.now()) < 90000;
}
function updateNowBadge() {
  const away = !isNow();
  $('#nowBadge').hidden = !away;
  $('.clock').classList.toggle('away', away);
}
function goNow() {
  if (state.playing) togglePlay(false);
  const n = nowInPlace();
  if (n.year !== YEAR) { YEAR = n.year; lun = null; state.month = 0; } // force le recalcul de la journée
  if (state.view === 'moon') {
    // le curseur du cycle lunaire glisse jusqu'à maintenant
    const t = Date.now();
    if (lun && t >= lun.start && t < lun.end && n.month === state.month) {
      tweenTo(clampD(moonDom, (t - lun.start) / 60000), 420);
    } else {
      state.month = n.month; state.day = n.day; state.minutes = n.minutes;
      lun = null;
      ensureLunation();
      recomputeDay();
      applyTrack();
      needUpdate = true;
    }
  } else {
    if (n.month !== state.month || n.day !== state.day) {
      state.month = n.month; state.day = n.day;
      recomputeDay();
    }
    tweenTo(n.minutes, 420);
  }
  save();
}
$('#time').onclick = goNow;
$('#nowBadge').onclick = goNow;
// tant qu'on regarde « maintenant », l'app suit l'horloge (aussi au retour dans l'app)
function snapNow() {
  const n = nowInPlace();
  const yearChanged = n.year !== YEAR;
  if (yearChanged) { YEAR = n.year; lun = null; }
  const dayChanged = yearChanged || n.month !== state.month || n.day !== state.day;
  state.month = n.month; state.day = n.day; state.minutes = n.minutes;
  if (dayChanged) recomputeDay();
  if (state.view === 'moon') { ensureLunation(); applyTrack(); }
  needUpdate = true;
}
setInterval(() => {
  if (!state.playing && !scrub && !tween && isNow()) snapNow();
  updateNowBadge();
}, 15000);
let liveAtHide = false;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { liveAtHide = isNow(); if (state.playing) togglePlay(false); return; }
  if (liveAtHide && !scrub) snapNow();
  updateNowBadge();
  if (state.wx) loadWeather();
});

function flushDay() {
  clearTimeout(dayTimer);
  if (!dayStale) return;
  dayStale = false;
  recomputeDay();
  needUpdate = true;
}
function togglePlay(force) {
  state.playing = typeof force === 'boolean' ? force : !state.playing;
  if (!state.playing) setTimeout(flushDay, 0);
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

// ---------- Lune : icône, statistiques, section du panneau ----------
const altAzVec = (alt, az) => {
  const h = alt * Math.PI / 180, a = az * Math.PI / 180;
  return [Math.sin(a) * Math.cos(h), Math.sin(h), -Math.cos(a) * Math.cos(h)];
};
function moonDrawFrame() {
  const mo = cur.moon;
  return moonFrame(altAzVec(mo.alt, mo.az), altAzVec(cur.alt, cur.az), altAzVec(cur.pole.alt, cur.pole.az), mo.dist);
}
let lastIcon = null, lastHero = null, lastHeroT = 0;
function heroOnScreen() {
  const r = $('#moonBig').getBoundingClientRect(), m = $('#more').getBoundingClientRect();
  return r.height > 0 && r.bottom > m.top && r.top < m.bottom;
}
function updateMoonLive() {
  if (!cur || !cur.moon || !moonImg.ready) return;
  const mo = cur.moon;
  const fr = moonDrawFrame();
  const sig = Math.round(mo.elong * 2) + ':' + Math.round(fr.rotN * 30);
  // la petite Lune du menu : dessinée seulement quand le menu est ouvert
  if (sig !== lastIcon && state.view !== 'moon' && document.querySelector('.tools.open')) {
    lastIcon = sig;
    drawMoon($('#moonIcon'), fr, mo.phaseAngle, moonImg);
  }
  // statistiques de la vue Lune
  if (state.view === 'moon') {
    $('#mPhase').textContent = moonPhaseName(mo.elong);
    $('#mIllum').textContent = Math.round(mo.illum * 100) + ' %';
    const age = mo.age;
    $('#mAge').textContent = (Math.round(age * 10) / 10).toFixed(1).replace('.', ',') + ' j';
    $('#mDist').textContent = Math.round(mo.dist).toLocaleString('fr-FR') + ' km' + (mo.dist < 362000 && Math.abs(mo.elong - 180) < 25 ? ' · Super Lune' : '');
    updateMoonPageLive();
    const note = $('#moonNote');
    if (state.moonTint && mo.alt < -0.3) {
      note.hidden = false;
      note.textContent = 'sous l’horizon' + (moonDay && moonDay.rise != null ? ' · lever à ' + fmtMin(moonDay.rise) : '');
    } else note.hidden = true;
  } else $('#moonNote').hidden = true;
  // dessin du panneau déplié
  // (dessin lourd, pixel par pixel : pendant qu'on glisse l'heure, 4 fois par seconde au plus, et seulement s'il est à l'écran)
  if (drawer.mode() === 'open' || !lastHero) {
    const hs = Math.round(mo.elong * 2) + ':' + Math.round(fr.rotN * 20);
    const busy = scrub || state.playing || tween;
    const nowT = performance.now();
    if (hs !== lastHero && (!busy || nowT - lastHeroT > 250) && (!lastHero || heroOnScreen())) {
      lastHeroT = nowT;
      lastHero = hs;
      drawMoon($('#moonBig'), fr, mo.phaseAngle, moonImg);
      $('#mhName').textContent = moonPhaseName(mo.elong);
      $('#mhSub').textContent = `Éclairée à ${Math.round(mo.illum * 100)} % · ${(Math.round(mo.age * 10) / 10).toFixed(1).replace('.', ',')} jours`;
    }
  }
}
let heroRaf = 0;
$('#more').addEventListener('scroll', () => { if (!heroRaf) heroRaf = requestAnimationFrame(() => { heroRaf = 0; updateMoonLive(); }); }, { passive: true });
const moonImg = loadMoonImage('assets/moon-small.jpg', () => { lastIcon = lastHero = null; updateMoonLive(); dirty = true; });
function fmtUtcDate(t, withTime = true) {
  if (t == null) return '—';
  const off = state.place.tz ? tzOffsetMinutes(state.place.tz, t) : Math.round(state.place.lon / 15) * 60;
  const d = new Date(t + off * 60000);
  const s = d.getUTCDate() + ' ' + MONTHS_SHORT[d.getUTCMonth()];
  return withTime ? s + ' · ' + fmtMin(d.getUTCHours() * 60 + d.getUTCMinutes()) : s;
}
function renderMoonSection(light) {
  const md = moonDay;
  if (!md) return;
  const row = (color, label, sub, time, key, cls) =>
    `<div class="r${key ? ' key' : ''}${cls ? ' ' + cls : ''}"><i style="background:${color}"></i><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><b>${time}</b></div>`;
  const dir = (az) => (az == null ? '' : `vers ${directionName(az).toLowerCase()} · ${Math.round(az)}°`);
  let h = '';
  if (md.alwaysUp) h += row('#dfe6f5', 'Lune visible toute la journée', 'Elle ne se couche pas ce jour-là', '24h/24', true);
  else if (md.neverUp) h += row('#5b6584', 'Pas de Lune ce jour-là', 'Elle reste sous l’horizon', '—', true);
  const ev = [];
  if (md.rise != null) ev.push([md.rise, row('#dfe6f5', 'Lever de la Lune', dir(md.riseAz), fmtMin(md.rise), true)]);
  if (md.set != null) ev.push([md.set, row('#8a93ad', 'Coucher de la Lune', dir(md.setAz), fmtMin(md.set), true)]);
  if (md.maxAlt > 0 && md.maxMin != null) ev.push([md.maxMin, row('#b9c4dc', 'Lune au plus haut', `${fmtDeg(md.maxAlt).replace('°', '')}° au-dessus de l’horizon`, fmtMin(md.maxMin))]);
  ev.sort((a, b) => a[0] - b[0]);
  h += ev.map((e) => e[1]).join('');
  h += row('#f3f0e0', 'Prochaine pleine Lune', '', fmtUtcDate(md.nextFull), false, 'sunonly');
  h += row('#3a4260', 'Prochaine nouvelle Lune', '', fmtUtcDate(md.nextNew), false, 'sunonly');
  $('#tlMoon').innerHTML = h;
  if (light) {
    renderMoonChart(md);
    $('#mRise').textContent = md.rise != null ? fmtMin(md.rise) : '—';
    $('#mSet').textContent = md.set != null ? fmtMin(md.set) : '—';
    return;
  }
  renderMoonPage();
  lastHero = null;
  // statistiques de la vue Lune (journée)
  $('#mRise').textContent = md.rise != null ? fmtMin(md.rise) : '—';
  $('#mSet').textContent = md.set != null ? fmtMin(md.set) : '—';
}
$('#moonHero').onclick = () => { if (state.view !== 'moon') setView('moon'); };

// Page Lune du panneau déplié : uniquement des données lunaires
const MEAN_DIAM = 31.08; // diamètre apparent moyen (minutes d'arc)
const fr1 = (x) => (Math.round(x * 10) / 10).toFixed(1).replace('.', ',');
function fmtDays(ms) {
  const m = Math.round(ms / 60000);
  return `${Math.floor(m / 1440)} j ${Math.floor((m % 1440) / 60)} h ${String(m % 60).padStart(2, '0')} min`;
}
function renderMoonPage() {
  if (!moonDay) return;
  renderMoonChart(moonDay);
  if (!lun) ensureLunation();
  const prow = (svgIcon, label, sub, time, key) =>
    `<div class="r${key ? ' key' : ''}"><i class="ph">${svgIcon}</i><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><b>${time}</b></div>`;
  const row = (color, label, sub, time) =>
    `<div class="r"><i style="background:${color}"></i><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><b>${time}</b></div>`;
  // les quatre prochaines phases
  const t0 = curUtc();
  const names = { 0: 'Nouvelle Lune', 90: 'Premier quartier', 180: 'Pleine Lune', 270: 'Dernier quartier' };
  const ph = [0, 90, 180, 270].map((a) => [findPhase(t0, a, 1), a]).sort((x, y) => x[0] - y[0]);
  $('#tlPhases').innerHTML = ph.map(([t, a], i) => {
    const dd = moonHorizontal(t, state.place.lat, state.place.lon).dist;
    const hh = (t - t0) / 3600000, nd = Math.round(hh / 24);
    let sub = hh < 20 ? (hh < 1.5 ? 'dans moins de 2 h' : 'dans ' + Math.round(hh) + ' h') : nd === 1 ? 'dans 1 jour' : `dans ${nd} jours`;
    if (a === 180 && dd < 362000) sub += ' · Super Lune';
    else if (a === 180 && dd > 405000) sub += ' · Micro Lune';
    return prow(moonPhaseSVG(a), names[a], sub, fmtUtcDate(t), i === 0);
  }).join('');
  // lunaison en cours
  $('#tlLun').innerHTML =
    prow(moonPhaseSVG(0), 'Début', 'Nouvelle Lune', fmtUtcDate(lun.start)) +
    prow(moonPhaseSVG(180), 'Pleine Lune', '', fmtUtcDate(lun.full)) +
    prow(moonPhaseSVG(0), 'Fin', 'Nouvelle Lune suivante', fmtUtcDate(lun.end)) +
    row('#b9c4dc', 'Durée de cette lunaison', 'Moyenne : 29 j 12 h 44 min', fmtDays(lun.end - lun.start)) +
    row('#eef1f8', 'Âge de la Lune', 'Depuis la nouvelle Lune', '<span id="lunAge">—</span>');
  lastMoonLive = null;
  updateMoonPageLive();
}
let lastMoonLive = null;
function updateMoonPageLive() {
  if (!cur || !cur.moon || state.view !== 'moon') return;
  const mo = cur.moon;
  const sig = Math.round(mo.dist / 50) + ':' + Math.round(mo.age * 20);
  if (sig === lastMoonLive) return;
  lastMoonLive = sig;
  const diam = 2 * mo.semi * 60;
  const pct = Math.round((diam / MEAN_DIAM - 1) * 100);
  const fullD = lun ? moonHorizontal(lun.full, state.place.lat, state.place.lon).dist : null;
  const tag = fullD == null ? '' : fullD < 362000 ? ' · Super Lune' : fullD > 405000 ? ' · Micro Lune' : '';
  const row = (color, label, sub, time) =>
    `<div class="r"><i style="background:${color}"></i><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><b>${time}</b></div>`;
  $('#tlDist').innerHTML =
    row('#dfe6f5', 'Distance de la Terre', 'Moyenne : 384 400 km', Math.round(mo.dist).toLocaleString('fr-FR') + ' km') +
    row('#b9c4dc', 'Taille apparente', pct === 0 ? 'Comme en moyenne' : `${Math.abs(pct)} % plus ${pct > 0 ? 'grande' : 'petite'} que la moyenne`, fr1(diam) + '′') +
    (fullD == null ? '' : row('#f3f0e0', 'Pleine Lune de ce cycle', fmtUtcDate(lun.full, false) + tag, Math.round(fullD).toLocaleString('fr-FR') + ' km'));
  const a = $('#lunAge');
  if (a) a.textContent = fr1(mo.age) + ' j';
}

// ---------- Date ----------
const sheet = $('#dateSheet');
function openDate() {
  renderDateSheet();
  showSheet(sheet);
}
function closeDate() { hideSheet(sheet, $('#dateSheet .sheet')); }
// poignée d'une feuille : un appui ferme, un glissé vers le bas suit le doigt
function attachSheetDrag(wrap, sh, handles, close) {
  let d = null;
  const startDrag = (e) => {
    if (e.button > 0 || e.target.closest('button:not(.grab)')) return;
    const sx = SIDE.matches; // iPad en paysage : la fenêtre se ferme en la poussant vers la droite
    const P = (ev) => (sx ? ev.clientX : ev.clientY);
    d = { id: e.pointerId, y0: P(e), y: P(e), t: e.timeStamp, v: 0, moved: false, el: e.currentTarget, P, sx };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
  };
  const move = (e) => {
    if (!d || d.id !== e.pointerId) return;
    const dt = Math.max(1, e.timeStamp - d.t);
    const pos = d.P(e);
    d.v = d.v * 0.5 + ((pos - d.y) / dt) * 0.5;
    d.y = pos; d.t = e.timeStamp;
    let off = pos - d.y0;
    if (Math.abs(off) > 4) d.moved = true;
    if (!d.moved) return;
    off = off < 0 ? off * 0.2 : off; // petite résistance vers le haut
    sh.classList.add('dragging');
    sh.style.transform = d.sx ? 'translate3d(' + off + 'px,0,0)' : 'translate3d(0,' + off + 'px,0)';
    const k = Math.max(0, 1 - Math.max(0, off) / (d.sx ? sh.offsetWidth : sh.offsetHeight));
    wrap.style.background = 'rgba(5,8,16,' + ((d.sx ? 0.22 : 0.45) * k).toFixed(3) + ')';
  };
  const end = (e) => {
    if (!d || d.id !== e.pointerId) return;
    const off = d.P(e) - d.y0, tap = !d.moved, grab = d.el.classList.contains('grab'), size = d.sx ? sh.offsetWidth : sh.offsetHeight;
    const v = d.v;
    d = null;
    sh.classList.remove('dragging');
    if ((tap && grab) || off > Math.min(120, size * 0.3) || (off > 10 && v > 0.5)) {
      close();
    } else {
      sh.style.transform = '';
      wrap.style.background = '';
    }
  };
  for (const el of handles) {
    el.addEventListener('pointerdown', startDrag);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }
}
attachSheetDrag(sheet, $('#dateSheet .sheet'), [$('#sheetGrab'), $('#dateSheet .sheet header')], () => closeDate());

// ---------- Nuages : fenêtre de choix ----------
const cloudWrap = $('#cloudSheet'), cloudSh = $('#cloudSheet .sheet');
function openClouds() {
  renderCloudGrid();
  showSheet(cloudWrap);
}
function closeClouds() { hideSheet(cloudWrap, cloudSh); }
attachSheetDrag(cloudWrap, cloudSh, [$('#cloudSheet .grab'), $('#cloudSheet header')], closeClouds);
attachSheetDrag(setWrap, setSh, [$('#setSheet .grab'), $('#setSheet header')], closeSettings);
$('#cloudSheet .close').onclick = closeClouds;
cloudWrap.addEventListener('click', (e) => { if (e.target === cloudWrap) closeClouds(); });
$('#btnClouds').onclick = () => { setMenu(false); openClouds(); };
function cloudsOn() { return Object.keys(state.clouds || {}).some((k) => state.clouds[k]); }
function syncCloudBtn() {
  const on = cloudsOn();
  $('#btnClouds').classList.toggle('on', on);
  $('#cloudSub').textContent = on ? CLOUD_ALL.filter((c) => state.clouds[c.id]).map((c) => c.name).join(', ') : 'Ciel dégagé';
  syncMoreDot();
}
function renderCloudGrid() {
  const g = $('#cloudGrid');
  const none = !cloudsOn();
  let h = `<button class="ccard clear${none ? ' on' : ''}" data-c="none">${ICONS.clear}<span class="t"><b>Ciel dégagé</b><small>Aucun nuage</small></span><span class="chk"></span></button>`;
  for (const c of CLOUD_ALL) {
    h += `<button class="ccard${state.clouds[c.id] ? ' on' : ''}" data-c="${c.id}" aria-pressed="${!!state.clouds[c.id]}">${CLOUD_ART[c.id]}<span class="t"><b>${c.name}</b><small>${c.sub}</small><em>${c.alt} d’altitude</em></span><span class="chk"></span></button>`;
  }
  g.innerHTML = h;
  $('#cloudAmt').value = state.cloudAmt;
}
$('#cloudGrid').addEventListener('click', (e) => {
  const b = e.target.closest('.ccard');
  if (!b) return;
  const id = b.dataset.c;
  if (id === 'none') state.clouds = {};
  else state.clouds = { ...state.clouds, [id]: !state.clouds[id] };
  // on met juste à jour les cartes (reconstruire toutes les illustrations à chaque appui est lent)
  const none = !cloudsOn();
  $('#cloudGrid').querySelectorAll('.ccard').forEach((c) => {
    const on = c.dataset.c === 'none' ? none : !!state.clouds[c.dataset.c];
    c.classList.toggle('on', on);
    if (c.dataset.c !== 'none') c.setAttribute('aria-pressed', on);
  });
  syncCloudBtn();
  save();
  update();
});
$('#cloudAmt').addEventListener('input', (e) => { state.cloudAmt = +e.target.value; requestUpdate(); });
$('#cloudAmt').addEventListener('change', save);

// petites illustrations des types de nuages
const CLOUD_ART = (() => {
  const sky = (id, top, bot) => `<defs><linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect width="160" height="90" fill="url(#sk${id})"/>`;
  const puff = (x, y, s, fill = '#fff', shade = '#c9d3e6') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 6a10 10 0 0 1 4-15 12 12 0 0 1 21-6 11 11 0 0 1 17 6 9 9 0 0 1 2 15z" fill="${fill}"/><path d="M-22 6h44a9 9 0 0 1-3 4h-38a10 10 0 0 1-3-4z" fill="${shade}"/></g>`;
  const ground = '<path d="M0 82q40-6 80-2t80-1V90H0z" fill="#4d7a3c"/>';
  const wrap = (body) => `<svg class="scene" viewBox="0 0 160 90" aria-hidden="true">${body}</svg>`;
  return {
    st: wrap(sky('st', '#9aa3b2', '#c3c8d0') + '<rect y="8" width="160" height="34" fill="#8c95a5" opacity=".75"/><rect y="30" width="160" height="22" fill="#a3abb8" opacity=".8"/>' + ground),
    sc: wrap(sky('sc', '#6f9ee0', '#bcd3ef') + [[22, 30, 0.9], [62, 26, 1.1], [104, 31, 1], [142, 27, 0.9], [40, 48, 1.2], [88, 50, 1.3], [134, 49, 1.1]].map(([x, y, k]) => puff(x, y, k, '#eef1f6', '#a8b2c4')).join('') + ground),
    cu: wrap(sky('cu', '#4f8de0', '#a9caf2') + puff(40, 32, 1) + puff(112, 22, 0.75) + puff(128, 56, 0.8) + puff(70, 60, 0.6) + ground),
    cg: wrap(sky('cg', '#4f8de0', '#a9caf2') + '<path d="M50 74c-8 0-12-7-7-13-6-6-2-15 6-15-2-10 8-17 16-12 2-11 17-14 23-5 9-4 18 4 15 13 9 2 11 12 4 17 6 5 2 15-7 15z" fill="#fff"/><path d="M48 74h60c4 0 7-3 7-6H42c0 3 2 6 6 6z" fill="#b9c3d6"/>' + puff(136, 40, 0.7) + ground),
    ac: wrap(sky('ac', '#5a95e2', '#b3d0f3') + Array.from({ length: 18 }, (_, i) => { const x = 12 + (i % 6) * 27 + ((i / 6) | 0) * 7, y = 18 + ((i / 6) | 0) * 15; return `<ellipse cx="${x}" cy="${y}" rx="${9 - ((i / 6) | 0) * 1.5}" ry="${4.5 - ((i / 6) | 0) * 0.6}" fill="#fff" opacity=".92"/>`; }).join('') + ground),
    ci: wrap(sky('ci', '#3f83de', '#a7c8f1') + '<g stroke="#fff" stroke-linecap="round" fill="none" opacity=".9"><path d="M18 30c20-10 40-14 64-12" stroke-width="2.4"/><path d="M60 22c14 2 22 8 30 16" stroke-width="1.2"/><path d="M96 16c18-4 34-2 50 6" stroke-width="2"/><path d="M118 20c6 6 8 12 6 20" stroke-width="1.1"/><path d="M30 50c16-6 30-6 44 0" stroke-width="1.4"/></g>' + ground),
    cs: wrap(sky('cs', '#7da6dc', '#c6d6ea') + '<rect width="160" height="70" fill="#fff" opacity=".35"/><circle cx="80" cy="32" r="6" fill="#fff8df"/><circle cx="80" cy="32" r="22" fill="none" stroke="#fff" stroke-width="2.4" opacity=".75"/><circle cx="80" cy="32" r="20.6" fill="none" stroke="#ffb27a" stroke-width="1" opacity=".55"/>' + ground),
  };
})();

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

function setDate(m, d, keepClose, y) {
  if (y && y !== YEAR) { YEAR = y; lun = null; }
  state.month = m;
  state.day = Math.min(d, daysIn(m));
  recomputeDay();
  if (state.view === 'moon') ensureLunation(); // la barre de la Lune suit la nouvelle date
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
  setDate(n.month, n.day, false, n.year);
  closeDate();
};
$('#prevDay').onclick = () => stepDay(-1);
$('#nextDay').onclick = () => stepDay(1);
let stepTimer = 0;
function stepDay(k) {
  const t = new Date(Date.UTC(YEAR, state.month - 1, state.day + k));
  if (t.getUTCFullYear() !== YEAR) { YEAR = t.getUTCFullYear(); lun = null; }
  // appuis rapides : la date et le ciel suivent tout de suite, le calcul complet de la journée (courbes, trajectoire, tiroir) attend la fin des appuis
  state.month = t.getUTCMonth() + 1;
  state.day = Math.min(t.getUTCDate(), daysIn(state.month));
  $('#dateLabel').textContent = dateText();
  if (state.view === 'moon') ensureLunation();
  dayStale = true;
  needUpdate = true;
  clearTimeout(stepTimer);
  stepTimer = setTimeout(() => { flushDay(); save(); if (!sheet.hidden) renderDateSheet(); }, 160);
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
      lat: x.latitude, lon: x.longitude, tz: x.timezone, pop: x.population || 0,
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
  state.place = { name: c.name, detail: c.detail || '', lat: c.lat, lon: c.lon, tz: c.tz || null, pop: c.pop || 0 };
  save();
  input.value = c.name;
  results.hidden = true;
  input.blur();
  recomputeDay();
  if (state.view === 'moon') ensureLunation();
  applyBiome();
  syncSettings();
  update();
  if (state.wx) loadWeather();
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
  el.innerHTML = t;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

// ---------- Boucle ----------
const SIDE = matchMedia('(min-width: 1000px) and (min-height: 680px)');
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  wxFx.resize();
  applyEdge();
  drawer.measure();
  measureTracks();
  document.documentElement.style.setProperty('--dw', $('.datebox').offsetWidth + 'px');
  placeThumbs();
  const phase = $('.phasebar').getBoundingClientRect();
  // en portrait, les menus couvrent le haut et le bas : on centre la vue dans l'espace libre
  const portrait = w < h;
  const ph = parseFloat($('.panel').style.height) || drawer.normalHeight();
  if (!portrait) sky.bottomInset = 0;
  else sky.bottomInset = Math.min(ph, drawer.normalHeight()) + drawer.gap() + 6;
  sky.topInset = portrait ? phase.bottom + 6 : 0;
  // iPad en paysage : le panneau est une barre latérale, la vue se centre dans l'espace à droite
  const side = SIDE.matches && !document.body.classList.contains('passmode') && !document.body.classList.contains('obsmode');
  document.body.classList.toggle('side', SIDE.matches);
  sky.leftInset = side && !document.body.classList.contains('sidemini') ? $('.panel').getBoundingClientRect().right + 6 : 0;
  // iPhone en paysage : le panneau occupe la droite ; la vue Lune se centre à gauche
  sky.rightInset = !portrait && !SIDE.matches && innerHeight <= 500 ? Math.max(0, innerWidth - $('.panel').getBoundingClientRect().left + 6) : 0;
  if (SIDE.matches) $('#grab').setAttribute('aria-label', document.body.classList.contains('sidemini') ? 'Agrandir le panneau' : 'Réduire le panneau');
  if (PM) {
    // mode passage : seules l'étiquette du haut et les commandes du bas occupent l'écran
    const pb = $('.pm-bar').getBoundingClientRect(), pt = $('.pm-top').getBoundingClientRect();
    sky.bottomInset = portrait ? h - pb.top + 6 : 0;
    sky.topInset = portrait ? pt.bottom + 6 : 0;
  }
  sky.resize(w, h);
  solar.resize();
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
// iPad en paysage : la tirette du panneau latéral. Vers le bas, le panneau se réduit à une petite
// barre du temps en bas à droite (la vue se dégage) ; vers le haut ou d'une touche, il revient.
const sideGrab = { y0: 0, dy: 0, on: false, moved: false };
function setSideMini(on, anim = true) {
  const panel = $('.panel'), was = document.body.classList.contains('sidemini');
  if (on === was) { panel.style.transform = ''; return; }
  document.body.classList.toggle('sidemini', on);
  try { localStorage.setItem('sunvisualizer:sidemini', on ? '1' : '0'); } catch (e) { /* rien */ }
  $('#grab').setAttribute('aria-label', on ? 'Agrandir le panneau' : 'Réduire le panneau');
  panel.style.transform = '';
  if (anim && panel.animate) panel.animate([{ opacity: 0, transform: on ? 'translateY(30px) scale(.96)' : 'translateX(-30px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.9,.25,1)' });
  resize();
}
try { if (localStorage.getItem('sunvisualizer:sidemini') === '1') document.body.classList.add('sidemini'); } catch (e) { /* rien */ }
$('.panel').addEventListener('pointerdown', (e) => {
  if (!SIDE.matches || !e.target.closest('#grab')) return;
  e.stopPropagation(); e.preventDefault();
  $('#grab').setPointerCapture(e.pointerId);
  Object.assign(sideGrab, { y0: e.clientY, dy: 0, on: true, moved: false });
  $('.panel').classList.add('dragging');
}, true);
$('.panel').addEventListener('pointermove', (e) => {
  if (!sideGrab.on) return;
  e.stopPropagation();
  const mini = document.body.classList.contains('sidemini');
  sideGrab.dy = e.clientY - sideGrab.y0;
  if (Math.abs(sideGrab.dy) > 5) sideGrab.moved = true;
  // le panneau suit le doigt (vers le bas s'il est déplié, vers le haut s'il est réduit)
  const d = mini ? Math.min(0, sideGrab.dy) : Math.max(0, sideGrab.dy);
  $('.panel').style.transform = `translateY(${(mini ? d * 0.35 : d).toFixed(1)}px)`;
}, true);
const endSideGrab = (e) => {
  if (!sideGrab.on) return;
  e.stopPropagation();
  sideGrab.on = false;
  $('.panel').classList.remove('dragging');
  const mini = document.body.classList.contains('sidemini');
  if (!sideGrab.moved) setSideMini(!mini);
  else if (!mini && sideGrab.dy > 70) setSideMini(true);
  else if (mini && sideGrab.dy < -25) setSideMini(false);
  else { const p = $('.panel'); p.style.transition = 'transform .25s cubic-bezier(.2,.9,.25,1)'; p.style.transform = ''; setTimeout(() => { p.style.transition = ''; }, 260); }
};
$('.panel').addEventListener('pointerup', endSideGrab, true);
$('.panel').addEventListener('pointercancel', endSideGrab, true);
$('.panel').addEventListener('keydown', (e) => {
  if (SIDE.matches && e.target.closest('#grab') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); setSideMini(!document.body.classList.contains('sidemini')); }
}, true);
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
let lastMove = -1e9, lastSig = null, movedLast = false, frameMs = 16;
let lastRender = 0;
for (const ev of ['pointerdown', 'pointermove', 'keydown', 'wheel']) document.addEventListener(ev, (e) => { if (ev !== 'pointermove' || e.buttons || e.pointerType === 'touch') sky.lastInput = performance.now(); }, { capture: true, passive: true });
// ---------- Oiseaux et cigales ----------
const birds = new Birds(sky.scene);
const cicadas = new Cicadas();
// le son ne peut démarrer qu'après un geste (iOS) : premier toucher, ou le bouton Entrer
const unlockAudio = () => { if (state.cicadas) cicadas.unlock(); };
document.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => faunaTick(true));
const NO_BIRDS = ['D', 'P'];
// cigales : en été (juin à mi-septembre), de jour, en Provence et à Tête de Chien
const cicadaSeason = (m, d) => (m >= 6 && m <= 8) || (m === 9 && d <= 15);
let faunaT = 0;
function faunaTick(force) {
  const now = performance.now();
  if (!force && now - faunaT < 500) return;
  faunaT = now;
  const k = envKey(), field = state.view === 'field' && !solar.on && !PM, sunAlt = sky.sun.alt;
  birds.enabled = state.birds;
  birds.setAllowed(field && !NO_BIRDS.includes(k) && sunAlt > 3);
  cicadas.set(state.cicadas && field && !document.hidden && (k === 'PRV' || k === 'TDC') && sunAlt > 6 && cicadaSeason(state.month, state.day));
}
function frame(now) {
  const dt = Math.max(0, Math.min(0.1, (now - lastT) / 1000));
  lastT = now;
  if (solar.on) { solar.frame(dt); requestAnimationFrame(frame); return; } // la vue 3D est en pause
  if (tide.on) { requestAnimationFrame(frame); return; }
  stepTween(now);
  pmFrameStep(dt);
  obsStep(now);
  if (sky.sensorMode && orient.ready && sky.stepSensor(orient.basis(), dt)) dirty = true;
  if (state.playing) {
    if (state.view === 'moon') {
      // le cycle défile : ×1 ≈ une demi-journée par seconde
      const v = moonDom.get() + dt * SPEEDS[state.speed].mps * 120;
      if (v >= moonDom.hi) { moonDom.set(moonDom.hi); togglePlay(false); flushDay(); } else moonDom.set(v);
    } else state.minutes = (state.minutes + dt * SPEEDS[state.speed].mps) % 1440;
    needUpdate = true;
  }
  if (needUpdate) { needUpdate = false; update(); }
  if (sky.needsFrame) { sky.needsFrame = false; dirty = true; }
  faunaTick(false);
  // une fenêtre couvre presque tout le ciel (iPhone) : pas d'animation continue derrière
  const covered = innerWidth < 700 && document.querySelector('.sheetwrap.open') !== null;
  if (!covered && birds.step(dt, sky.look.yaw, SEA_ENVS.includes(envKey()) && envKey() !== 'CNY' && envKey() !== 'ALP', sky.camera.position) && now - lastRender > 32) dirty = true;
  // mouvement en cours (glisser, zoomer, lecture, suivi) : résolution un peu réduite, pleine netteté à l'arrêt
  const moving = movedLast || now - lastMove < Math.max(250, 3 * frameMs); // fenêtre plus longue si l'appareil peine
  if (sky.setMotion(moving)) dirty = true;
  // étoiles visibles : le scintillement demande de redessiner ; au repos 15 images/s suffisent (batterie)
  const starsShowing = !covered && state.stars && cur && cur.lim > -1 && state.view !== 'moon' && now - lastRender > (moving ? 32 : 66);
  const animShowing = !covered && sky.animating && now - lastRender > 66;
  // qualité Économie : jamais plus de 30 images/s
  const capOk = state.cloudQ !== 'eco' || now - lastRender > 31;
  if (capOk && (dirty || starsShowing || animShowing || sky.resky || sky.probePending || sky.refineReady()) && now >= renderPauseUntil) {
    frameMs += (Math.min(400, now - lastRender) - frameMs) * 0.1;
    lastRender = now;
    if (cur) deep.frame(state.view, sky.look.fov, cur.lst, state.place.lat, cur.lim);
    sky.render(now / 1000);
    // la caméra ou l'heure a changé depuis l'image précédente : c'est un mouvement
    const cq = sky.camera.quaternion, cp = sky.camera.position, sig = [cq.x, cq.y, cq.z, cq.w, cp.x, cp.y, cp.z, sky.camera.fov, state.minutes];
    movedLast = !!lastSig && sig.some((v, i) => Math.abs(v - lastSig[i]) > 1e-4);
    if (movedLast) lastMove = now;
    lastSig = sig;
    placeLabels();
    moonNames.update();
    dirty = false;
  }
  photo.frame(now);
  fovFrame.update();
  // après le démarrage : préparation des shaders, une étape par image quand l'écran est au repos
  wxFx.frame(dt); // pluie / neige (ne fait rien quand il n'y en a pas)
  satTick(now);
  if (now > warmAt && sky.warmStep()) dirty = true;
  requestAnimationFrame(frame);
}
const warmAt = performance.now() + 1200;

// ---------- Démarrage ----------
fillIcons();
purgeUltra(); // aucun reste du mode Ultra d’une session précédente
load();
syncCloudBtn();
syncToggles();
syncGuides();
setNight(state.night);
moonNames.set(state.moonNames !== false);
syncSpeed();
sky.setQuality(state.cloudQ);
applyBiome();
recomputeDay();
setView(state.view);
resize();
setTimeout(resize, 300);
setTimeout(() => setPill(Math.max(0, VIEWS.indexOf(state.view)), 1), 50);
update();
// à l'ouverture : face au sud (face au nord dans l'hémisphère sud), là où passe le Soleil
sky.look.yaw = ENV_FACE[envKey()] ? ENV_FACE[envKey()][0] : state.place.lat >= 0 ? 180 : 0;
sky.look.pitch = ENV_FACE[envKey()] ? ENV_FACE[envKey()][1] : 12;
if (state.wx) loadWeather();
if (state.sats) loadSats();
setInterval(() => { if (state.wx && !document.hidden) loadWeather(); }, 20 * 60000);
defaultOrbit();
document.body.classList.add('ready');
// premier affichage : les shaders se compilent en parallèle (l'écran ne se fige pas), 2,5 s d'attente au plus
if (sky.renderer.compileAsync) {
  renderPauseUntil = Infinity;
  const go = () => { if (renderPauseUntil === Infinity) { renderPauseUntil = 0; dirty = true; } };
  Promise.all([sky.renderer.compileAsync(sky.scene, sky.camera), sky.renderer.compileAsync(sky.postScene, sky.lutCam)]).then(go, go);
  setTimeout(go, 2500);
}
requestAnimationFrame(frame);

// accès pour les tests
// ---------- Guide de l'appli ----------
function guideTween(fn, ms) {
  // petite animation de démonstration pendant une bulle ; renvoie la fonction d'arrêt
  let raf = 0, t0 = performance.now(), stop = false;
  const step = (now) => { if (stop) return; fn(((now - t0) % ms) / ms, now - t0); dirty = true; raf = requestAnimationFrame(step); };
  raf = requestAnimationFrame(step);
  return () => { stop = true; cancelAnimationFrame(raf); };
}
const guide = initGuide({
  toast: (t) => toast(t),
  prepare() {
    setMenu(false); closeSettings(); closeDeep(); closePasses(); photo.close(); dayLight.close();
    if (photo.aiming) photo.endAim();
    togglePlay(false);
  },
  snapshot() {
    return { view: state.view, y: YEAR, m: state.month, d: state.day, min: state.minutes, look: { ...sky.look }, orbit: { ...sky.orbit }, tint: state.moonTint, place: state.place };
  },
  closeAll() {
    setMenu(false); closeSettings(); closeDeep(); closePasses(); photo.close(); dayLight.close();
    pcard.close(); closeGuides(); hideDso(); applyOrientUI();
    if (solar.on) exitSystem();
    if (tide.on) tide.exit();
  },
  reset() { this.closeAll(); },
  restore(s) {
    this.closeAll();
    togglePlay(false);
    if (state.view !== s.view) setView(s.view);
    if (s.y !== YEAR || s.m !== state.month || s.d !== state.day) setDate(s.m, s.d, true, s.y);
    state.minutes = s.min;
    Object.assign(sky.look, s.look); Object.assign(sky.orbit, s.orbit);
    if (state.moonTint !== s.tint) { state.moonTint = s.tint; syncToggles(); }
    hideDso();
    applyTrack && applyTrack();
    update();
    needUpdate = true; dirty = true;
  },
  menu(open, sel) {
    setMenu(open);
    if (open && sel) { const el = $(sel); if (el) el.scrollIntoView({ block: 'nearest' }); }
  },
  view(v) { if (state.view !== v) setView(v); },
  orientBar(on) { if (on) { if (state.view !== 'field') setView('field'); $('#orientBar').hidden = false; } else applyOrientUI(); },
  sky(tab) { if (deepWrap.hidden) openDeep(tab); else hub.setTab(tab); },
  card(id) { if (id) pcard.open(id, curUtc()); else pcard.close(); },
  hideCards() { hideDso(); pcard.close(); },
  starCard() {
    if (!cur) return;
    // l'étoile nommée la plus brillante assez haute dans le ciel
    let best = null;
    for (const st of STARCAT) {
      if (!st[3] || st[2] > 1.6) continue;
      const hz = equToHorizontal(st[0], st[1], cur.lst, state.place.lat);
      if (hz.alt < 15 || hz.alt > 70) continue;
      if (!best || st[2] < best.st[2]) best = { st, hz };
    }
    if (!best) return;
    Object.assign(sky.look, { yaw: best.hz.az, pitch: Math.max(5, best.hz.alt - 12), fov: 60 });
    dirty = true;
    showDso(starCard(best.st));
  },
  night() {
    if (state.view !== 'field') setView('field');
    state.minutes = 22 * 60 + 30; update();
    Object.assign(sky.look, { yaw: 180, pitch: 32, fov: 75 }); dirty = true;
  },
  demoTime() {
    const m0 = state.minutes;
    return guideTween((f) => { state.minutes = (m0 + Math.sin(f * Math.PI * 2) * 150 + 1440) % 1440; update(); }, 4000);
  },
  demoLook() {
    if (state.view !== 'field') return null;
    const y0 = sky.look.yaw;
    return guideTween((f) => { sky.look.yaw = y0 + Math.sin(f * Math.PI * 2) * 25; }, 5000);
  },
  demoZoom(a, b) {
    if (state.view !== 'field') return null;
    return guideTween((f) => { const k = 0.5 - 0.5 * Math.cos(f * Math.PI * 2); sky.look.fov = a * Math.pow(b / a, k); }, 5200);
  },
  system(on) { if (on && !solar.on) enterSystem(); if (!on && solar.on) exitSystem(); },
  photo(tab) { photo.open(tab); },
  dayLight(tab) { dayLight.open(tab); },
  passes(on) { if (on) openPasses(); else closePasses(); },
  tideDemo() { return tide.demoPan(); },
  tides(on) {
    if (!on) { if (tide.on) tide.exit(); return; }
    if (tide.on) return;
    // loin des côtes : démonstration à Brest
    const i = tide.info(state.place.lat, state.place.lon);
    togglePlay(false); setMenu(false);
    tide.enter(curUtc(), i.ok ? null : { name: 'Brest', lat: 48.383, lon: -4.495, tz: 'Europe/Paris' });
  },
});
$('#btnGuide').onclick = () => { setMenu(false); guide.open(); };
$('#setGuide').onclick = () => { closeSettings(); guide.open(); };

window.__sv = { dayLight, applyBiome: () => applyBiome(), pcard, skyHit, startAR, stopAR, applyOrientUI, guide, tide, deep, hub, openDeep, photo, jumpTo, solar, state, sky, birds, cicadas, faunaTick, update, setView, setDate, recomputeDay, lookAtSun, lookAtMoon, choosePlace, get cur() { return cur; }, get moonDay() { return moonDay; }, get lun() { return lun; } };

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
}
