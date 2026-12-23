// Le hub « Ciel » : recherche d'un astre, la soirée (conditions, aurores, planètes) et le calendrier des événements.
// Les objets du ciel profond (onglet « Objets ») restent gérés par main.js.
import { STARCAT } from './starcat.js';
import { greenFlash, CHANCE } from './greenflash.js';
import { CONST_NAMES } from './skydata.js';
import { CLINES } from './constlines.js';
import { CONSTS, icsEvent, findEclipses, localYMD } from './photo.js';
import { DEEP, SHOWERS, rateItem } from './deepsky.js';
import { geoEq, magnitude, horizontal, sepDeg, topoEq, AE, time as aeTime, KM_PER_AU } from './bodies.js';
import { sunHorizontal, localToUtc } from './astro.js';
import { moonHorizontal } from './moon.js';
import { bortle } from './lightpol.js';
import { ICONS } from './icons.js';

const DAY = 86400000, HOUR = 3600000, MIN = 60000;
const D2R = Math.PI / 180, R2D = 180 / Math.PI;
const JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const MOISL = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const DIR = ['nord', 'nord-nord-est', 'nord-est', 'est-nord-est', 'est', 'est-sud-est', 'sud-est', 'sud-sud-est', 'sud', 'sud-sud-ouest', 'sud-ouest', 'ouest-sud-ouest', 'ouest', 'ouest-nord-ouest', 'nord-ouest', 'nord-nord-ouest'];
const dirName = (az) => DIR[Math.round((((az % 360) + 360) % 360) / 22.5) % 16];
// « au sud-est », « à l’est-nord-est »
const auDir = (az) => { const d = dirName(az); return (/^(est|ouest)/.test(d) ? 'à l’' : 'au ') + d; };
const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').toLowerCase();
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = (x, d = 1) => x.toFixed(d).replace('.', ',').replace('-', '−');

// ---------- Planètes et petits corps ----------
export const SOLAR = [
  { id: 'mercury', name: 'Mercure', rgb: '200,190,175', alias: 'mercury' },
  { id: 'venus', name: 'Vénus', rgb: '255,240,200', alias: 'venus' },
  { id: 'mars', name: 'Mars', rgb: '255,150,110', alias: 'mars planete rouge' },
  { id: 'jupiter', name: 'Jupiter', rgb: '255,230,190', alias: 'jupiter' },
  { id: 'saturn', name: 'Saturne', rgb: '255,230,170', alias: 'saturn' },
  { id: 'uranus', name: 'Uranus', rgb: '170,230,240', alias: 'uranus' },
  { id: 'neptune', name: 'Neptune', rgb: '140,170,255', alias: 'neptune' },
  { id: 'pluto', name: 'Pluton', rgb: '230,210,190', alias: 'pluto planete naine' },
  { id: 'ceres', name: 'Cérès', rgb: '210,210,210', alias: 'ceres planete naine asteroide' },
];
const PNAME = Object.fromEntries(SOLAR.map((p) => [p.id, p.name]));
// « de Vénus », « d’Antarès », « des Pléiades »
const deName = (n) => (/^les /.test(n) ? 'des ' + n.slice(4) : /^l’/.test(n) ? 'de ' + n : /^[AEIOUÉÈ]/.test(n) ? 'd’' + n : 'de ' + n);
PNAME.moon = 'la Lune'; PNAME.sun = 'le Soleil';

// couleur d'une étoile depuis son indice B-V
function bvRgb(bv) {
  const t = Math.max(-0.3, Math.min(1.8, bv));
  const r = t < 0.4 ? 170 + (t + 0.3) * 120 : 255;
  const g = t < 0.4 ? 200 + (t + 0.3) * 70 : 250 - (t - 0.4) * 75;
  const b = t < 0.2 ? 255 : Math.max(120, 255 - (t - 0.2) * 110);
  return Math.round(r) + ',' + Math.round(g) + ',' + Math.round(b);
}
const GREEKN = { Alp: 'alpha', Bet: 'beta', Gam: 'gamma', Del: 'delta', Eps: 'epsilon', Zet: 'zeta', Eta: 'eta', The: 'theta', Iot: 'iota', Kap: 'kappa', Lam: 'lambda', Mu: 'mu', Nu: 'nu', Xi: 'xi', Omi: 'omicron', Pi: 'pi', Rho: 'rho', Sig: 'sigma', Tau: 'tau', Ups: 'upsilon', Phi: 'phi', Chi: 'chi', Psi: 'psi', Ome: 'omega' };
const GREEK = { Alp: 'α', Bet: 'β', Gam: 'γ', Del: 'δ', Eps: 'ε', Zet: 'ζ', Eta: 'η', The: 'θ', Iot: 'ι', Kap: 'κ', Lam: 'λ', Mu: 'μ', Nu: 'ν', Xi: 'ξ', Omi: 'ο', Pi: 'π', Rho: 'ρ', Sig: 'σ', Tau: 'τ', Ups: 'υ', Phi: 'φ', Chi: 'χ', Psi: 'ψ', Ome: 'ω' };
const CON_FR = Object.fromEntries(CONST_NAMES.map((c) => [c[0], c[1]]));
export function bayerName(s) {
  const b = s[4], con = s[6];
  if (!con) return '';
  const g = b ? (GREEK[b.replace(/[0-9]+$/, '')] || b) + (b.match(/[0-9]+$/) ? b.match(/[0-9]+$/)[0].replace(/./g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]) : '') : s[5] ? s[5] : '';
  return g ? g + ' ' + (CON_FR[con] || con) : '';
}
// type spectral en mots
export function spectralWords(sp) {
  const c = (sp || '').charAt(0).toUpperCase();
  const col = { O: 'bleue', B: 'bleu-blanc', A: 'blanche', F: 'jaune-blanc', G: 'jaune', K: 'orangée', M: 'rouge' }[c] || '';
  const lum = /Ia|Ib|I(?![IV])/.test(sp) && !/III|IV|II/.test(sp) ? 'supergéante' : /II(?!I)/.test(sp) ? 'géante lumineuse' : /III/.test(sp) ? 'géante' : /IV/.test(sp) ? 'sous-géante' : /V/.test(sp) ? 'naine (séquence principale)' : '';
  return { col, lum };
}

// ---------- objets pour le mode « observer » (flèche, meilleur moment, viser) ----------
export function starObject(s) {
  const name = s[3] || bayerName(s);
  const { col, lum } = spectralWords(s[7]);
  const parts = [];
  if (col || lum) parts.push('Étoile ' + [col, lum].filter(Boolean).join(', '));
  if (s[8]) parts.push('à ' + (s[8] < 100 ? num(s[8]) : Math.round(s[8]).toLocaleString('fr-FR')) + ' années-lumière');
  if (s[9] > 1.5) { const L = s[9] >= 100 ? Math.round(s[9] / Math.pow(10, Math.floor(Math.log10(s[9])) - 1)) * Math.pow(10, Math.floor(Math.log10(s[9])) - 1) : Math.round(s[9]); parts.push((s[9] >= 100 ? 'environ ' : '') + L.toLocaleString('fr-FR') + ' fois plus lumineuse que le Soleil'); }
  return { id: 'S' + (s[11] || name), name, type: 'star', con: CON_FR[s[6]] || '', ra: s[0], dec: s[1], mag: s[2], size: [30, 30], pa: 0, how: s[2] < 5 ? 0 : 1, look: 'star', rgb: bvRgb(s[10]), desc: parts.join(' · ') + '. Magnitude ' + num(s[2]) + '.', star: s };
}
export function planetObject(id, utc) {
  const p = SOLAR.find((x) => x.id === id);
  const q = geoEq(id, utc), m = magnitude(id, utc);
  const how = m < 5.5 ? 0 : m < 9 ? 1 : 2;
  const dist = q.dist < 0.1 ? Math.round(q.dist * KM_PER_AU).toLocaleString('fr-FR') + ' km' : num(q.dist, 2) + ' UA (' + Math.round(q.dist * KM_PER_AU / 1e6).toLocaleString('fr-FR') + ' millions de km)';
  return { id: 'P' + id, pid: id, name: p.name, type: 'planet', con: id === 'pluto' || id === 'ceres' ? 'Planète naine' : 'Planète', ra: q.ra, dec: q.dec, mag: m, size: [20, 20], pa: 0, how, look: 'planet', rgb: p.rgb, desc: (id === 'pluto' || id === 'ceres' ? 'Planète naine' : 'Planète') + ' · magnitude ' + num(m) + ' · à ' + dist + ' de la Terre.' };
}
let CONSTOBJ = null;
function constObjects() {
  if (CONSTOBJ) return CONSTOBJ;
  const myth = Object.fromEntries(CONSTS.map((c) => [c[0], c]));
  CONSTOBJ = CONST_NAMES.map(([abbr, name]) => {
    const lines = CLINES[abbr] || [];
    let x = 0, y = 0, z = 0;
    const pts = [];
    for (const pl of lines) for (let i = 0; i < pl.length; i += 2) pts.push([pl[i], pl[i + 1]]);
    if (!pts.length) return null;
    for (const [r, d] of pts) { x += Math.cos(d * D2R) * Math.cos(r * D2R); y += Math.cos(d * D2R) * Math.sin(r * D2R); z += Math.sin(d * D2R); }
    const ra = ((Math.atan2(y, x) * R2D) + 360) % 360, dec = Math.atan2(z, Math.hypot(x, y)) * R2D;
    let rad = 2;
    for (const [r, d] of pts) rad = Math.max(rad, sepDeg(ra, dec, r, d));
    const m = myth[abbr];
    return { id: 'C' + abbr, abbr, name, type: 'const', con: name, ra, dec, mag: 2, size: [rad * 2.3 * 60, rad * 2.3 * 60], pa: 0, how: 0, look: 'const', lines, desc: m ? 'Étoile la plus brillante : ' + m[2] + '. ' + m[3] : 'Constellation.' };
  }).filter(Boolean);
  return CONSTOBJ;
}

// ---------- recherche ----------
let INDEX = null;
function buildIndex() {
  if (INDEX) return INDEX;
  const out = [];
  out.push({ k: norm('Soleil sun'), name: 'Soleil', sub: 'Étoile du système solaire', kind: 'sun', rank: 0 });
  out.push({ k: norm('Lune moon'), name: 'Lune', sub: 'Satellite de la Terre', kind: 'moon', rank: 0 });
  for (const p of SOLAR) out.push({ k: norm(p.name + ' ' + p.alias), name: p.name, sub: p.id === 'pluto' || p.id === 'ceres' ? 'Planète naine' : 'Planète', kind: 'planet', id: p.id, rank: 1 });
  for (const s of STARCAT) {
    const b = bayerName(s);
    if (!s[3] && !b) continue;
    const nm = s[3] || b;
    out.push({ k: norm(nm + ' ' + b + ' ' + (s[4] || '') + ' ' + (GREEKN[(s[4] || '').replace(/[0-9]+$/, '')] || '') + ' ' + (s[6] || '')), name: nm, sub: (s[3] && b ? b + ' · ' : '') + 'Étoile · magnitude ' + num(s[2]), kind: 'star', s, rank: s[3] ? 2 + s[2] / 10 : 4 + s[2] / 10 });
  }
  for (const c of constObjects()) out.push({ k: norm(c.name + ' constellation ' + c.abbr), name: c.name, sub: 'Constellation', kind: 'const', o: c, rank: 1.5 });
  for (const o of DEEP) out.push({ k: norm(o.name + ' ' + o.id + ' ' + o.con), name: o.name, sub: o.id.replace(/^NGC/, 'NGC ') + ' · ' + o.con, kind: 'deep', o, rank: 1.8 });
  for (const o of SHOWERS) out.push({ k: norm(o.name + ' etoiles filantes pluie meteores'), name: o.name, sub: 'Étoiles filantes · pic le ' + o.peak[1] + ' ' + MOISL[o.peak[0] - 1], kind: 'shower', o, rank: 2 });
  INDEX = out;
  return out;
}
export function search(q) {
  const n = norm(q).trim();
  if (n.length < 1) return [];
  const words = n.split(/\s+/);
  const res = [];
  for (const e of buildIndex()) {
    const nk = norm(e.name);
    let sc;
    if (nk === n) sc = 0;
    else if (nk.startsWith(n)) sc = 1;
    else if (nk.split(/[\s(’-]+/).some((w) => w.startsWith(words[0])) && words.every((w) => e.k.includes(w))) sc = 2;
    else if (words.every((w) => e.k.includes(w))) sc = 3;
    else continue;
    res.push([sc + e.rank / 10, e]);
  }
  return res.sort((a, b) => a[0] - b[0]).slice(0, 12).map((x) => x[1]);
}

// ---------- géomagnétisme : latitude magnétique (dipôle, pôle nord 80,8° N 72,6° O) ----------
function geomagLat(lat, lon) {
  const pl = 80.8 * D2R, plo = -72.6 * D2R, p = lat * D2R, l = lon * D2R;
  return Math.asin(Math.sin(p) * Math.sin(pl) + Math.cos(p) * Math.cos(pl) * Math.cos(l - plo)) * R2D;
}

export function initSkyHub(api) {
  const $ = (s) => document.querySelector(s);
  const place = () => api.getPlace();
  const L = (t) => localYMD(place(), t);
  const off = (p) => Math.round(p.lon / 15) * 60;
  const hm = (t) => { const m = L(t).min; return String(Math.floor(m / 60)).padStart(2, '0') + 'h' + String(Math.floor(m % 60)).padStart(2, '0'); };
  const dayLabel = (t) => { const p = L(t); return JOURS[p.wd] + ' ' + p.d + ' ' + MOIS[p.m - 1]; };
  const H = { tab: 'tonight', ev: null, evKey: '', evMore: false, aur: null, aurAt: 0, aurBusy: false, wxAsked: '' };

  // ---------- recherche ----------
  const input = $('#skQ'), box = $('#skRes');
  function showResults() {
    const q = input.value;
    const list = search(q);
    $('#skClr').hidden = !q;
    if (!q.trim()) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    box.innerHTML = list.length ? list.map((e, i) => `<button class="sk-r" data-i="${i}"><span class="sk-ri k-${e.kind}">${ICONS[{ sun: 'sun', moon: 'moon', planet: 'system', star: 'target', const: 'constel', deep: 'galaxy', shower: 'meteor' }[e.kind]]}</span><span class="sk-rt"><b>${esc(e.name)}</b><small>${esc(e.sub)}</small></span></button>`).join('') : '<p class="sk-none">Aucun astre trouvé.</p>';
    box.querySelectorAll('.sk-r').forEach((b) => (b.onclick = () => pick(list[+b.dataset.i])));
  }
  function pick(e) {
    input.value = ''; input.blur(); showResults();
    if (e.kind === 'sun') return api.lookSun();
    if (e.kind === 'moon') return api.lookMoon();
    if (e.kind === 'planet' && api.card) return api.card(e.id);
    let o;
    if (e.kind === 'planet') o = planetObject(e.id, Date.now());
    else if (e.kind === 'star') o = starObject(e.s);
    else o = { ...e.o };
    if (e.kind !== 'deep' && e.kind !== 'shower') rateItem(o, place());
    else if (!o.nights) rateItem(o, place());
    api.observe(o);
  }
  input.addEventListener('input', showResults);
  input.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { const l = search(input.value); if (l[0]) pick(l[0]); } else if (ev.key === 'Escape') { input.value = ''; showResults(); } });
  $('#skClr').onclick = () => { input.value = ''; showResults(); input.focus(); };

  // ---------- onglets ----------
  function setTab(t) {
    H.tab = t;
    document.querySelectorAll('#skTabs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === t)));
    $('#skTonight').hidden = t !== 'tonight'; $('#skEvents').hidden = t !== 'events'; $('#skObjects').hidden = t !== 'objects';
    if (t === 'tonight') renderTonight();
    if (t === 'events') renderEvents();
    if (t === 'objects') api.renderObjects();
  }
  document.querySelectorAll('#skTabs button').forEach((b) => (b.onclick = () => setTab(b.dataset.t)));

  // ---------- Ce soir ----------
  function nightSamples() {
    const p = place(), now = Date.now();
    // la nuit qui vient (ou la nuit en cours avant 9 h du matin)
    const sample = (t0) => { const S = []; for (let t = t0; t <= t0 + DAY; t += 15 * MIN) S.push({ t, sun: sunHorizontal(t, p.lat, p.lon).alt }); return S; };
    const limOf = (S) => (S.some((q) => q.sun < -12) ? -12 : S.some((q) => q.sun < -6) ? -6 : 0);
    // la nuit en cours si elle n'est pas finie, sinon la nuit qui vient
    const lp = L(now);
    let t0 = localToUtc(lp.y, lp.m, lp.d, 12 * 60, p.tz, off(p));
    if (t0 > now) {
      const prev = t0 - DAY, S0 = sample(prev), l0 = limOf(S0);
      if (S0.some((q) => q.sun < l0 && q.t > now)) t0 = prev;
    }
    const S = sample(t0), lim = limOf(S);
    const dark = S.filter((q) => q.sun < lim && q.t > now - 15 * MIN);
    for (const q of dark) {
      const m = moonHorizontal(q.t, p.lat, p.lon);
      q.moon = m.alt > 0 ? m.illum * Math.min(1, 0.4 + m.alt / 40) : 0;
      q.moonUp = m.alt > 0; q.illum = m.illum;
      const w = api.weatherAt(q.t, p.lat, p.lon);
      q.cloud = w && !w.outside ? w.cover : null;
    }
    return { S, dark, lim, t0 };
  }
  function conditions() {
    const p = place(), N = nightSamples(), b = bortle(p);
    const BF = [1, 1, 0.98, 0.94, 0.88, 0.78, 0.68, 0.58, 0.48, 0.4][b.b];
    if (!N.dark.length) return { none: true, b, N };
    const hasWx = N.dark.some((q) => q.cloud != null);
    for (const q of N.dark) q.s = Math.pow(1 - (q.cloud ?? 30) / 100, 1.3) * (1 - 0.6 * q.moon);
    // meilleure fenêtre de 2 h
    const w = Math.min(8, N.dark.length);
    let best = -1, bi = 0;
    for (let i = 0; i + w <= N.dark.length; i++) { let s = 0; for (let k = 0; k < w; k++) s += N.dark[i + k].s; if (s > best) { best = s; bi = i; } }
    const mean = N.dark.reduce((a, q) => a + q.s, 0) / N.dark.length;
    const score = Math.max(0, Math.min(10, Math.round(10 * BF * (0.6 * best / w + 0.4 * mean))));
    const cl = hasWx ? N.dark.filter((q) => q.cloud != null).reduce((a, q) => a + q.cloud, 0) / N.dark.filter((q) => q.cloud != null).length : null;
    const up = N.dark.filter((q) => q.moonUp).length / N.dark.length;
    return { score, b, cl, hasWx, illum: N.dark[0].illum, up, win: [N.dark[bi].t, N.dark[bi + w - 1].t + 15 * MIN], from: N.dark[0].t, to: N.dark[N.dark.length - 1].t, lim: N.lim, N };
  }
  const WORD = (s) => (s >= 8 ? 'Excellente soirée' : s >= 6 ? 'Bonne soirée' : s >= 4 ? 'Soirée moyenne' : s >= 2 ? 'Soirée médiocre' : 'Soirée défavorable');
  function renderTonight() {
    const el = $('#skTonight');
    const p = place();
    if (!H.wxAsked || H.wxAsked !== p.lat + ',' + p.lon) { H.wxAsked = p.lat + ',' + p.lon; api.loadWeather().then(() => { if (H.tab === 'tonight' && !$('#skTonight').hidden) renderTonight(); }).catch(() => {}); }
    loadAurora();
    const c = conditions();
    let html = '';
    if (c.none) {
      html += `<div class="sk-card"><b>Pas de nuit noire ce soir</b><p class="sk-sub">Le Soleil ne descend pas assez sous l’horizon à cette date.</p></div>`;
    } else {
      const moonTxt = c.up < 0.05 ? 'absente pendant la nuit' : (c.up > 0.9 ? 'présente toute la nuit' : 'présente ' + Math.round(c.up * 100) + ' % de la nuit') + ' · éclairée à ' + Math.round(c.illum * 100) + ' %';
      const cloudTxt = c.hasWx ? Math.round(c.cl) + ' % de nuages · ' + (c.cl < 20 ? 'ciel dégagé' : c.cl < 50 ? 'éclaircies' : c.cl < 80 ? 'nuageux' : 'couvert') : 'prévision météo indisponible (hors connexion)';
      html += `<div class="sk-card sk-score"><div class="sk-sc"><b>${c.score}<small>/10</small></b><span><em>Ce soir</em>${WORD(c.score)}</span></div>
        <div class="sk-bar"><i style="width:${c.score * 10}%"></i></div>
        <ul class="sk-facts">
          <li><span>Nuages</span><b>${cloudTxt}</b></li>
          <li><span>Lune</span><b>${moonTxt}</b></li>
          <li><span>Pollution lumineuse</span><b>Bortle ${c.b.b} · ${c.b.word}${c.b.near ? ' (lueur de ' + esc(c.b.near) + ')' : ''}</b></li>
          <li><span>Nuit ${c.lim <= -12 ? 'noire' : 'claire'}</span><b>de ${hm(c.from)} à ${hm(c.to + 15 * MIN)}</b></li>
          <li class="best"><span>Meilleur créneau</span><b>${hm(c.win[0])} – ${hm(c.win[1])}</b></li>
        </ul>
        <p class="sk-sub">Note sur 10 : nuages (Open-Meteo), Lune et pollution lumineuse estimée d’après la distance aux grandes villes (échelle de Bortle, de 1 : ciel parfaitement noir, à 9 : centre-ville).</p></div>`;
    }
    html += `<div class="sk-card" id="skGreen" hidden></div>`;
    html += `<div class="sk-card" id="skAur">${auroraHtml()}</div>`;
    // planètes visibles cette nuit
    const pl = visiblePlanetsTonight(c.N);
    html += `<div class="sk-card"><h4>Planètes visibles cette nuit</h4>${pl.length ? pl.map((x) => `<button class="sk-row" data-p="${x.id}"><span class="sk-dot" style="background:rgb(${x.rgb})"></span><span class="sk-rt"><b>${x.name}</b><small>${x.when} · ${x.dir} · magnitude ${num(x.mag)}</small></span><i class="sk-go">${ICONS.target}</i></button>`).join('') : '<p class="sk-sub">Aucune planète brillante au-dessus de l’horizon cette nuit.</p>'}</div>`;
    el.innerHTML = html;
    el.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => { const o = planetObject(b.dataset.p, Date.now()); rateItem(o, place()); api.observe(o); }));
    renderGreen();
  }
  // ---------- rayon vert : seulement sur une côte, quand le Soleil se couche (ou se lève) sur la mer ----------
  function renderGreen() {
    const p = place();
    greenFlash(p).then((G) => {
      const el = $('#skGreen');
      if (!el || !G.coast || !G.events.length) return;
      const rows = G.events.slice(0, 5).map((e, i) => {
        const c = e.chance, w = c ? CHANCE[c] : 'prévision indisponible';
        return `<button class="sk-row" data-gf="${i}"><span class="sk-gdot c${c || 0}"></span><span class="sk-rt"><b>${dayLabel(e.t)} · ${e.kind === 'set' ? 'coucher' : 'lever'} à ${hm(e.t + 30000)}</b><small>Chance ${w} · direction ${dirName(e.az)} (${Math.round(e.az)}°)</small></span><i class="sk-go">${ICONS.target}</i></button>`;
      }).join('');
      el.innerHTML = `<h4>Rayon vert</h4><p class="sk-sub">Ici, le Soleil ${G.events.some((e) => e.kind === 'set') ? 'se couche' : 'se lève'} sur la mer. Le rayon vert dure une à deux secondes, juste au moment où le dernier point du Soleil disparaît, si l’horizon est net.</p>${rows}<p class="sk-sub">Chance estimée d’après les nuages bas et moyens et la visibilité prévus au-dessus de la mer (Open-Meteo). Ne jamais regarder le Soleil avant qu’il ne touche l’horizon.</p>`;
      el.hidden = false;
      el.querySelectorAll('[data-gf]').forEach((b) => (b.onclick = () => { const e = G.events[+b.dataset.gf]; api.jumpTo(e.t + (e.kind === 'set' ? -60000 : 60000), e.az, 0.6, 8); }));
    }).catch(() => {});
  }
  function visiblePlanetsTonight(N) {
    if (!N || !N.dark.length) return [];
    const p = place(), out = [];
    for (const s of SOLAR) {
      if (s.id === 'pluto' || s.id === 'ceres') continue;
      let first = null, last = null, best = null;
      for (let i = 0; i < N.dark.length; i += 2) {
        const q = N.dark[i], h = horizontal(s.id, q.t, p.lat, p.lon);
        if (h.alt > 8) { if (!first) first = q.t; last = q.t; if (!best || h.alt > best.alt) best = { ...h, t: q.t }; }
      }
      if (!best) continue;
      const m = magnitude(s.id, best.t);
      if (m > 6.5) continue;
      const span = N.dark[N.dark.length - 1].t - N.dark[0].t || 1, a = (first - N.dark[0].t) / span, b = (last - N.dark[0].t) / span;
      const when = a < 0.08 && b > 0.92 ? 'toute la nuit' : b < 0.4 ? 'le soir jusqu’à ' + hm(last) : a > 0.6 ? 'le matin dès ' + hm(first) : 'de ' + hm(first) + ' à ' + hm(last);
      out.push({ id: s.id, name: s.name, rgb: s.rgb, mag: m, when, dir: auDir(best.az) + ' (' + hm(best.t) + ')' });
    }
    return out.sort((a, b) => a.mag - b.mag);
  }

  // ---------- aurores : indice Kp prévu (NOAA SWPC) ----------
  async function loadAurora(force) {
    if (H.aurBusy || (!force && H.aur && Date.now() - H.aurAt < 30 * MIN)) return;
    if (navigator.onLine === false) { H.aur = { err: true }; return; }
    H.aurBusy = true;
    try {
      const ctl = typeof AbortController === 'function' ? new AbortController() : null;
      const tm = setTimeout(() => ctl && ctl.abort(), 9000);
      const r = await fetch('https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json', ctl ? { signal: ctl.signal } : undefined);
      clearTimeout(tm);
      const j = await r.json();
      let rows = [];
      if (Array.isArray(j) && Array.isArray(j[0])) { const h = j[0]; const it = h.indexOf('time_tag'), ik = h.indexOf('kp'); rows = j.slice(1).map((x) => ({ t: Date.parse(String(x[it]).replace(' ', 'T') + 'Z'), kp: parseFloat(x[ik]) })); }
      else if (Array.isArray(j)) rows = j.map((x) => ({ t: Date.parse(String(x.time_tag).replace(' ', 'T') + (/Z$/.test(x.time_tag) ? '' : 'Z')), kp: parseFloat(x.kp) }));
      const now = Date.now();
      const fut = rows.filter((x) => isFinite(x.kp) && x.t > now - 3 * HOUR && x.t < now + 3 * DAY);
      if (!fut.length) throw new Error('vide');
      const mx = fut.reduce((a, b) => (b.kp > a.kp ? b : a));
      const cur = rows.filter((x) => isFinite(x.kp) && x.t <= now).pop();
      H.aur = { max: mx.kp, at: mx.t, cur: cur ? cur.kp : null };
      H.aurAt = Date.now();
    } catch (e) { H.aur = { err: true }; H.aurAt = Date.now() - 25 * MIN; } finally { H.aurBusy = false; }
    const el = $('#skAur'); if (el) el.innerHTML = auroraHtml();
  }
  function auroraHtml() {
    const p = place(), gm = Math.abs(geomagLat(p.lat, p.lon));
    const need = Math.max(0, Math.min(9, Math.round((66.5 - gm) / 2.2)));
    let body;
    if (!H.aur) body = '<p class="sk-sub">Chargement de l’activité géomagnétique…</p>';
    else if (H.aur.err) body = '<p class="sk-sub">Indice d’activité indisponible (hors connexion).</p>';
    else {
      const k = H.aur.max, ok = k >= need, good = k >= need + 1.5;
      const verdict = need >= 9 ? 'trop près de l’équateur magnétique : aurores quasi impossibles ici' : good ? 'aurores probables, bas sur l’horizon ' + (p.lat >= 0 ? 'nord' : 'sud') : ok ? 'aurores possibles très bas sur l’horizon ' + (p.lat >= 0 ? 'nord' : 'sud') + ', surtout en photo' : 'aurores improbables ici (il faudrait Kp ' + need + ')';
      body = `<div class="sk-kp"><b class="${good ? 'g' : ok ? 'o' : ''}">Kp ${num(k, k % 1 ? 1 : 0)}</b><span>maximum prévu sur 3 jours (${dayLabel(H.aur.at)}, ${hm(H.aur.at)})</span></div>
        <div class="sk-kpbar">${Array.from({ length: 9 }, (_, i) => `<i class="${i + 1 <= k ? 'on' : ''}${i + 1 === need ? ' need' : ''}"></i>`).join('')}</div>
        <p class="sk-sub"><b>${verdict.charAt(0).toUpperCase() + verdict.slice(1)}.</b> Indice Kp de 0 (calme) à 9 (tempête) ; NOAA SWPC.</p>
        ${ok ? `<button class="sk-btn" id="skAurBell">${ICONS.bell}Rappel</button>` : ''}`;
    }
    setTimeout(() => { const b = document.getElementById('skAurBell'); if (b && H.aur && !H.aur.err) b.onclick = () => remind('Aurores possibles', H.aur.at - HOUR, H.aur.at + 2 * HOUR, 'Indice Kp ' + H.aur.max + ' prévu. Regarder vers le nord, loin des lumières.'); }, 0);
    return `<h4>Aurores polaires</h4>${body}`;
  }

  // ---------- rappels (.ics) ----------
  function remind(title, t0, t1, desc) {
    const blob = new Blob([icsEvent(title, t0, t1, place().name || '', desc + '\n' + 'Sun Visualizer')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = norm(title).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    api.toast('Rappel prêt : à ajouter au calendrier (alerte 30 min avant)');
  }

  // ---------- Événements ----------
  // meilleur moment pour voir une scène autour d'un instant : nuit, astre le plus haut (±12 h)
  function bestView(t, id, ra, dec) {
    const p = place();
    let best = null;
    for (let x = t - 12 * HOUR; x <= t + 12 * HOUR; x += 20 * MIN) {
      const s = sunHorizontal(x, p.lat, p.lon).alt;
      if (s > -6) continue;
      const h = id ? horizontal(id, x, p.lat, p.lon) : radecHor(ra, dec, x);
      if (h.alt < 6) continue;
      const sc = h.alt - Math.abs(x - t) / HOUR * 1.5;
      if (!best || sc > best.sc) best = { t: x, alt: h.alt, az: h.az, sc };
    }
    return best;
  }
  function radecHor(ra, dec, t) {
    const p = place(), at = aeTime(t), ob = new AE.Observer(p.lat, p.lon, 0);
    const v = AE.RotateVector(AE.Rotation_EQJ_HOR(at, ob), AE.VectorFromSphere(new AE.Spherical(dec, ra, 1), at));
    const h = AE.HorizonFromVector(v, 'normal');
    return { alt: h.lat, az: h.lon };
  }
  const MOONSTARS = [['Régulus', 152.093, 11.967], ['l’Épi', 201.298, -11.161], ['Antarès', 247.352, -26.432], ['Aldébaran', 68.98, 16.509], ['les Pléiades', 56.75, 24.12]];
  function computeEvents() {
    const p = place(), t0 = Date.now() - DAY, t1 = t0 + 366 * DAY, ev = [];
    const add = (e) => { if (e.t >= t0 && e.t < t1) ev.push(e); };
    // saisons
    for (const y of [L(t0).y, L(t0).y + 1]) {
      const s = AE.Seasons(y);
      add({ t: s.mar_equinox.date.getTime(), ic: 'sun', title: p.lat >= 0 ? 'Équinoxe de printemps' : 'Équinoxe d’automne', sub: 'Jour et nuit de même durée partout sur Terre', kind: 'season' });
      add({ t: s.jun_solstice.date.getTime(), ic: 'sun', title: p.lat >= 0 ? 'Solstice d’été' : 'Solstice d’hiver', sub: p.lat >= 0 ? 'Le jour le plus long de l’année' : 'Le jour le plus court de l’année', kind: 'season' });
      add({ t: s.sep_equinox.date.getTime(), ic: 'sun', title: p.lat >= 0 ? 'Équinoxe d’automne' : 'Équinoxe de printemps', sub: 'Jour et nuit de même durée partout sur Terre', kind: 'season' });
      add({ t: s.dec_solstice.date.getTime(), ic: 'sun', title: p.lat >= 0 ? 'Solstice d’hiver' : 'Solstice d’été', sub: p.lat >= 0 ? 'Le jour le plus court de l’année' : 'Le jour le plus long de l’année', kind: 'season' });
    }
    // super-Lunes (pleine Lune proche du périgée)
    let mt = aeTime(t0);
    for (let k = 0; k < 14; k++) {
      const fm = AE.SearchMoonPhase(180, mt, 40);
      if (!fm) break;
      const d = AE.GeoMoon(fm).Length() * KM_PER_AU;
      if (d < 361500) {
        const h = moonHorizontal(fm.date.getTime(), p.lat, p.lon), b = bestView(fm.date.getTime(), 'moon');
        add({ t: fm.date.getTime(), ic: 'moon', title: 'Super-Lune', sub: 'Pleine Lune à ' + Math.round(d).toLocaleString('fr-FR') + ' km, un peu plus grande et plus brillante', look: b || (h.alt > 0 ? { t: fm.date.getTime(), alt: h.alt, az: h.az } : null), kind: 'moon' });
      }
      mt = fm.AddDays(5);
    }
    // éclipses
    try {
      for (const e of findEclipses(p, t0, 13)) {
        const solar = e.type === 'solar';
        const kn = { total: 'totale', partial: 'partielle', annular: 'annulaire', penumbral: 'par la pénombre' }[e.kind];
        const vis = e.vis !== 'none';
        const localPart = solar && vis && e.mag < 0.995 && e.kind !== 'partial';
        add({ t: e.t, ic: solar ? 'sun' : 'moon', title: 'Éclipse ' + (localPart ? 'partielle' : kn) + (solar ? ' de Soleil' : ' de Lune'), sub: vis ? (solar ? Math.round(e.mag * 100) + ' % du Soleil caché d’ici' + (localPart ? ' · ' + kn + ' sur une bande étroite du globe' : '') : e.vis === 'max' ? 'Visible d’ici' : 'En partie visible d’ici') : 'Pas visible d’ici', look: vis && e.az != null ? { t: e.t, alt: Math.max(4, e.alt), az: e.az, fov: solar ? 12 : 30 } : null, kind: 'eclipse', dim: !vis });
      }
    } catch (e) { /* calcul indisponible */ }
    // oppositions
    for (const id of ['mars', 'jupiter', 'saturn', 'uranus', 'neptune']) {
      try {
        const r = AE.SearchRelativeLongitude(AE.Body[id.charAt(0).toUpperCase() + id.slice(1)], 0, aeTime(t0));
        if (!r) continue;
        const t = r.date.getTime(), b = bestView(t, id);
        add({ t, ic: 'system', title: 'Opposition ' + deName(PNAME[id]), sub: 'Au plus près de la Terre et visible toute la nuit · magnitude ' + num(magnitude(id, t)), look: b, kind: 'planet', body: id });
      } catch (e) { /* */ }
    }
    // plus grandes élongations de Mercure et Vénus
    for (const id of ['mercury', 'venus']) {
      let st = aeTime(t0);
      for (let k = 0; k < 8; k++) {
        try {
          const e = AE.SearchMaxElongation(AE.Body[id === 'mercury' ? 'Mercury' : 'Venus'], st);
          if (!e || e.time.date.getTime() > t1) break;
          const t = e.time.date.getTime(), b = bestView(t, id);
          add({ t, ic: 'system', title: PNAME[id] + ' au plus loin du Soleil', sub: (e.visibility === 'morning' ? 'Visible le matin avant l’aube' : 'Visible le soir après le coucher du Soleil') + ' · ' + Math.round(e.elongation) + '° du Soleil', look: b, kind: 'planet', body: id });
          st = e.time.AddDays(20);
        } catch (er) { break; }
      }
    }
    // rapprochements entre planètes (écart < 3°)
    const PL = ['mercury', 'venus', 'mars', 'jupiter', 'saturn'];
    const daily = [];
    for (let t = t0; t < t1; t += DAY) daily.push({ t, q: Object.fromEntries(PL.map((id) => [id, geoEq(id, t)])), sun: geoEq('sun', t) });
    for (let a = 0; a < PL.length; a++) for (let b = a + 1; b < PL.length; b++) {
      const sep = daily.map((d) => sepDeg(d.q[PL[a]].ra, d.q[PL[a]].dec, d.q[PL[b]].ra, d.q[PL[b]].dec));
      for (let i = 1; i < sep.length - 1; i++) {
        if (!(sep[i] <= sep[i - 1] && sep[i] < sep[i + 1] && sep[i] < 3)) continue;
        const d = daily[i], el = sepDeg(d.q[PL[a]].ra, d.q[PL[a]].dec, d.sun.ra, d.sun.dec);
        if (el < 14) continue;
        const b2 = bestView(d.t, null, (d.q[PL[a]].ra + d.q[PL[b]].ra) / 2, (d.q[PL[a]].dec + d.q[PL[b]].dec) / 2);
        if (!b2) continue;
        add({ t: d.t, ic: 'system', title: cap(PNAME[PL[a]]) + ' et ' + PNAME[PL[b]] + ' rapprochées', sub: num(sep[i]) + '° d’écart · ' + auDir(b2.az) + ' vers ' + hm(b2.t), look: b2 ? { ...b2, fov: 25 } : null, kind: 'conj' });
      }
    }
    // la Lune près des planètes et des étoiles brillantes ; occultations vues d'ici
    const targets = PL.map((id) => ({ id, name: PNAME[id] })).concat(MOONSTARS.map(([name, ra, dec]) => ({ name, ra, dec })));
    const step = 2 * HOUR, mo = [];
    for (let t = t0; t < t1; t += step) mo.push({ t, m: geoEq('moon', t) });
    const qt = (tg, t) => (tg.id ? geoEq(tg.id, t) : { ra: tg.ra, dec: tg.dec });
    for (const tg of targets) {
      let prev2 = 1e9, prev = 1e9, pq = null;
      for (let i = 0; i < mo.length; i++) {
        const q = tg.id ? (i % 6 === 0 || !pq ? (pq = qt(tg, mo[i].t)) : pq) : tg;
        const s = sepDeg(mo[i].m.ra, mo[i].m.dec, q.ra, q.dec);
        if (i >= 2 && prev < prev2 && prev <= s && prev < 4) {
          // affinage vu d'ici (parallaxe de la Lune)
          let bt = mo[i - 1].t, bs = 1e9;
          for (let x = mo[i - 1].t - 3 * HOUR; x <= mo[i - 1].t + 3 * HOUR; x += 10 * MIN) {
            const m = topoEq('moon', x, p.lat, p.lon), qq = qt(tg, x), ss = sepDeg(m.ra, m.dec, qq.ra, qq.dec);
            if (ss < bs) { bs = ss; bt = x; }
          }
          const occ = bs < 0.26;
          const hm2 = moonHorizontal(bt, p.lat, p.lon), sun = sunHorizontal(bt, p.lat, p.lon).alt;
          const bright = tg.id === 'venus' || tg.id === 'jupiter';
          if (occ && hm2.alt > 3 && (sun < -6 || (bright && sun < 10))) {
            add({ t: bt, ic: 'moon', title: 'Occultation ' + deName(tg.name) + ' par la Lune', sub: 'Vue d’ici : ' + cap(tg.name) + (/^les /.test(tg.name) ? ' passent' : ' passe') + ' derrière la Lune vers ' + hm(bt) + ' · ' + auDir(hm2.az), look: { t: bt, alt: hm2.alt, az: hm2.az, fov: 6 }, kind: 'occ' });
          } else if (bs < 2.5 && (tg.id ? ['venus', 'mars', 'jupiter', 'saturn'].includes(tg.id) : true)) {
            const b2 = bestView(bt, 'moon');
            if (b2 && Math.abs(b2.t - bt) < 8 * HOUR) {
              const m2 = topoEq('moon', b2.t, p.lat, p.lon), q2 = qt(tg, b2.t);
              const sv = sepDeg(m2.ra, m2.dec, q2.ra, q2.dec);
              if (sv < 3) add({ t: b2.t, ic: 'moon', title: 'La Lune près ' + deName(tg.name), sub: num(sv) + '° d’écart · ' + auDir(b2.az) + ' vers ' + hm(b2.t), look: { ...b2, fov: 20 }, kind: 'conj' });
            }
          }
        }
        prev2 = prev; prev = s;
      }
    }
    // étoiles filantes
    for (const s of SHOWERS) for (const y of [L(t0).y, L(t0).y + 1]) {
      const t = localToUtc(y, s.peak[0], s.peak[1], 2 * 60, p.tz, off(p)) + DAY;
      add({ t, ic: 'meteor', title: s.name + ' : pic d’étoiles filantes', sub: 'Jusqu’à ' + s.zhr + ' par heure sous un ciel noir, surtout après minuit', look: { t, alt: 50, az: radecHor(s.ra, s.dec, t).az, fov: 90 }, kind: 'meteor' });
    }
    return ev.filter((e) => e.t > Date.now() - 12 * HOUR).sort((a, b) => a.t - b.t);
  }
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  function renderEvents() {
    const el = $('#skEvents'), p = place();
    const key = p.lat + ',' + p.lon + '/' + L(Date.now()).d;
    if (!H.ev || H.evKey !== key) {
      el.innerHTML = '<p class="sk-sub sk-wait">Calcul des événements des 12 prochains mois…</p>';
      setTimeout(() => {
        try { H.ev = computeEvents(); } catch (e) { H.ev = []; }
        H.evKey = key;
        if (H.tab === 'events') renderEvents();
      }, 30);
      return;
    }
    const list = H.evMore ? H.ev : H.ev.slice(0, 30);
    let html = '<p class="sk-sub">Toucher un événement pour le voir dans le ciel ; la cloche prépare un rappel.</p>';
    let mk = '';
    list.forEach((e, i) => {
      const lp = L(e.t), m = lp.y + '-' + lp.m;
      if (m !== mk) { mk = m; html += `<div class="sk-mon">${cap(MOISL[lp.m - 1])} ${lp.y}</div>`; }
      html += `<div class="sk-ev${e.dim ? ' dim' : ''}" data-i="${i}"><span class="sk-ei">${ICONS[e.ic] || ''}</span><span class="sk-rt"><small>${dayLabel(e.t)}${e.kind === 'season' || e.kind === 'meteor' ? '' : ' · ' + hm(e.look ? e.look.t : e.t)}</small><b>${esc(e.title)}</b><span>${esc(e.sub)}</span></span><button class="sk-bell" data-b="${i}" aria-label="Rappel">${ICONS.bell}</button></div>`;
    });
    if (!H.evMore && H.ev.length > 30) html += '<button class="sk-more" id="skMore">Afficher toute l’année</button>';
    el.innerHTML = html;
    el.querySelectorAll('.sk-ev').forEach((r) => (r.onclick = (ev) => {
      const e = list[+r.dataset.i];
      if (ev.target.closest('.sk-bell')) { const t = e.look ? e.look.t : e.t; return remind(e.title, t, t + HOUR, e.sub); }
      if (e.look) api.jumpTo(e.look.t, e.look.az, e.look.alt, e.look.fov || 40);
      else { api.jumpTo(e.t); api.toast(e.title + ' · ' + e.sub); }
    }));
    const mb = $('#skMore'); if (mb) mb.onclick = () => { H.evMore = true; renderEvents(); };
  }

  function open(tab) {
    input.value = ''; showResults();
    setTab(tab || H.tab || 'tonight');
  }
  return { open, setTab, search, get tab() { return H.tab; }, events: () => H.ev, conditions, loadAurora, renderEvents };
}
