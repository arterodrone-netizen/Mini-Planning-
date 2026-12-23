// Mode Photo : fenêtre à onglets (Lumières, Alignement, Mon horizon, Ciel) et visée dans le ciel
import { dayLights, findAlignments, findEclipses, showersAhead, milkyWayWindows, constData, constVisibility, finishHorizon, horizonAlt, icsEvent, localYMD } from './photo.js';
import { DEEP, objectImage } from './deepsky.js';
import { CONST_NAMES } from './skydata.js';
import { ICONS } from './icons.js';
import { toolsTab } from './phototools.js';
import { greenFlash, CHANCE } from './greenflash.js';

const DAY = 86400000;
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const DIRS = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'];
const dirOf = (az) => DIRS[Math.round((((az % 360) + 360) % 360) / 45) % 8];
const pct = (x) => Math.round(x * 100) + ' %';
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const nb = (s) => s.replace(/ /g, '\u00a0');

export function initPhoto(api) {
  const { $, state, sky } = api;
  const wrap = $('#photoSheet'), sh = $('#photoSheet .sheet'), body = $('#phBody');
  let tab = 'light', skySub = null, dayOff = 0;
  let target = null, alignRes = null, alignBusy = false, alignFilter = 'all';
  let skyCache = null;
  const place = () => state.place;
  const hm = (t) => api.fmtMin(localYMD(place(), t).min);
  const dateLong = (t, withYear) => { const p = localYMD(place(), t); const y = withYear || p.y !== new Date().getFullYear() ? ' ' + p.y : ''; return `${JOURS[p.wd]} ${p.d} ${MOIS[p.m - 1]}${y}`; };

  // ---------- Horizon enregistré (par lieu) ----------
  const hzKey = () => 'sunvisualizer:hz:' + place().lat.toFixed(3) + ',' + place().lon.toFixed(3);
  const hzGet = () => { try { const v = JSON.parse(localStorage.getItem(hzKey()) || 'null'); return v && Array.isArray(v.p) ? v : null; } catch (e) { return null; } };
  const hzSet = (v) => { try { if (v) localStorage.setItem(hzKey(), JSON.stringify(v)); else localStorage.removeItem(hzKey()); } catch (e) { /* stockage plein */ } skyCache = null; };

  // ---------- Rappel (.ics, alerte 30 min avant) ----------
  function remind(title, t0, t1, desc) {
    const txt = icsEvent(title, t0, t1, place().name, desc);
    const blob = new Blob([txt], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = title.replace(/[^\p{L}\p{N} -]/gu, '').trim().replace(/\s+/g, '-').toLowerCase() + '.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    api.toast('Rappel prêt : à ajouter au calendrier (alerte 30 min avant)');
  }

  // ---------- Fenêtre ----------
  function open(t = tab, sub = null) {
    api.beforeOpen();
    tab = t; skySub = sub;
    render();
    sh.scrollTop = 0;
    api.showSheet(wrap);
  }
  function close() { api.hideSheet(wrap, sh); }
  $('#photoSheet .close').onclick = close;
  wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
  api.attachSheetDrag(wrap, sh, [$('#photoSheet .grab'), $('#photoSheet header')], close);
  $('#phTabs').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-t]');
    if (!b || b.dataset.t === tab) return;
    tab = b.dataset.t; skySub = null;
    render(); sh.scrollTop = 0;
  });

  function render() {
    $('#phTabs').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === tab)));
    if (tab === 'light') renderLight();
    else if (tab === 'align') renderAlign();
    else if (tab === 'hz') renderHz();
    else if (tab === 'tools') renderTools();
    else renderSky();
  }

  // ---------- Outils : cadre, calculs, carte ----------
  let tools = null;
  function renderTools() {
    if (!tools) tools = toolsTab({ place, hm, curUtc: api.curUtc, dateLong: (t) => dateLong(t) });
    body.innerHTML = tools.html();
    tools.bind(body, (fov) => { close(); api.showFov(fov); });
  }

  // ---------- Lumières ----------
  function lightDay() {
    const t = api.curUtc() + dayOff * DAY;
    return localYMD(place(), t);
  }
  function tile(cls, icon, title, t0, t1, az, rem) {
    if (t0 == null && t1 == null) return '';
    const when = t0 != null && t1 != null ? `${hm(t0)} – ${hm(t1)}` : hm(t0 ?? t1);
    const mid = t0 != null && t1 != null ? (t0 + t1) / 2 : (t0 ?? t1);
    return `<div class="phtile ${cls}"><button class="go" data-t="${mid}" data-az="${az ?? ''}"><span class="ic2">${icon}</span><b>${title}</b><em>${when}</em><small>${az != null ? 'vers le ' + dirOf(az) : ''}${rem || ''}</small></button><button class="bell" aria-label="Rappel" data-r="${title}|${t0 ?? t1}|${t1 ?? ''}">${ICONS.bell}<span>Rappel</span></button></div>`;
  }
  function renderLight() {
    const L = lightDay(), hz = hzGet();
    const D = dayLights(L.y, L.m, L.d, place(), hz && hz.p);
    const t0 = Date.UTC(L.y, L.m - 1, L.d);
    const lab = dayOff === 0 ? 'Jour affiché' : dayOff === 1 ? 'Le lendemain' : dayOff === -1 ? 'La veille' : '';
    let h = `<div class="phday"><button data-d="-1" aria-label="Jour précédent">${ICONS.chevL}</button><div><b>${cap(JOURS[new Date(t0).getUTCDay()])} ${L.d} ${MOIS[L.m - 1]}${L.y !== new Date().getFullYear() ? ' ' + L.y : ''}</b><small>${lab || '&nbsp;'}</small></div><button data-d="1" aria-label="Jour suivant">${ICONS.chevR}</button></div>`;
    if (D.polarNight) h += '<p class="phnote">Le Soleil ne se lève pas ce jour-là.</p>';
    h += '<div class="phgrid">';
    h += tile('blue', ICONS.sunUp, 'Heure bleue du matin', D.blueAm[0], D.blueAm[1], D.blueAmAz);
    h += tile('gold', ICONS.sunUp, 'Heure dorée du matin', D.goldAm[0], D.goldAm[1], D.goldAmAz);
    h += tile('gold', ICONS.sunDown, 'Heure dorée du soir', D.goldPm[0], D.goldPm[1], D.goldPmAz);
    h += tile('blue', ICONS.sunDown, 'Heure bleue du soir', D.bluePm[0], D.bluePm[1], D.bluePmAz);
    const ill = D.moonIllum != null ? ' · ' + pct(D.moonIllum) : '';
    h += tile('moon', ICONS.moonRise, 'Lever de Lune', D.moonrise, null, D.moonRiseAz, ill);
    h += tile('moon', ICONS.moonSet, 'Coucher de Lune', D.moonset, null, D.moonSetAz, ill);
    h += '</div>';
    if (hz) {
      const f = (a, b) => (a != null ? hm(a) : '—') + (b != null && a != null ? ` <span>(${Math.round((a - b) / 60000) >= 0 ? '+' : ''}${Math.round((a - b) / 60000)} min)</span>` : '');
      h += `<div class="phhz"><b>Avec l’horizon enregistré</b><span>Le Soleil apparaît à ${f(D.realRise, D.sunrise)} et disparaît à ${f(D.realSet, D.sunset)}.</span></div>`;
    }
    h += '<div id="phGreen"></div>';
    h += '<p class="phnote">Toucher une case pour voir le ciel à ce moment-là, tourné dans la bonne direction.</p>';
    body.innerHTML = h;
    // rayon vert possible ce jour-là (côtes avec horizon marin)
    greenFlash(place()).then((G) => {
      const el = body.querySelector('#phGreen');
      if (!el || !G.coast) return;
      const ev = G.events.filter((e) => e.t >= t0 - 6 * 3600000 && e.t < t0 + 30 * 3600000 && localYMD(place(), e.t).d === L.d);
      if (!ev.length) return;
      el.innerHTML = ev.map((e) => `<div class="phgf"><span class="sk-gdot c${e.chance || 0}"></span><span><b>Rayon vert ${e.chance ? '· chance ' + CHANCE[e.chance] : ''}</b>${e.kind === 'set' ? 'Coucher' : 'Lever'} sur la mer à ${hm(e.t + 30000)}${e.chance ? '' : ' · prévision disponible jusqu’à 7 jours'}</span></div>`).join('');
    }).catch(() => {});
  }

  // ---------- Alignement ----------
  function renderAlign() {
    let h = '<div class="phintro"><b>Le Soleil ou la Lune derrière un repère</b><span>Viser un clocher, un sommet ou un monument : l’app cherche les jours des 12 prochains mois où le Soleil ou la Lune se lève ou se couche juste derrière.</span></div>';
    h += `<button class="phbig" id="phAimBtn">${ICONS.target}<span>${target ? 'Viser un autre repère' : 'Viser un repère'}</span></button>`;
    if (target) {
      h += `<div class="phtarget">${ICONS.target}<span>Repère visé : <b>${Math.round(target.az)}°</b> (${dirOf(target.az)}), à <b>${target.alt.toFixed(1).replace('.', ',')}°</b> de haut</span></div>`;
      if (alignBusy) h += '<div class="phwait"><i></i>Recherche sur 12 mois…</div>';
      else if (alignRes) {
        const has = { sun: alignRes.some((r) => r.body === 'sun'), moon: alignRes.some((r) => r.body === 'moon') };
        h += `<div class="dchips" id="phAF">${[['all', 'Tout'], ['sun', 'Soleil'], ['moon', 'Lune']].filter(([k]) => k === 'all' || has[k]).map(([k, n]) => `<button data-f="${k}" aria-pressed="${alignFilter === k}">${n}</button>`).join('')}</div>`;
        const list = alignRes.filter((r) => alignFilter === 'all' || r.body === alignFilter);
        if (!list.length) h += '<div class="passempty">Ni le Soleil ni la Lune ne passent dans cette direction cette année. Un repère plus à l’est ou à l’ouest peut convenir.</div>';
        h += '<div class="phlist">' + list.map((r, i) => {
          const what = (r.body === 'sun' ? 'Soleil' : 'Lune') + (r.rising ? ' qui se lève' : ' qui se couche');
          const extra = r.body === 'moon' ? ` · ${pct(r.illum)}` : '';
          return `<div class="phrow ${r.body}"><button class="go" data-i="${alignRes.indexOf(r)}"><span class="ic2">${r.body === 'sun' ? (r.rising ? ICONS.sunUp : ICONS.sunDown) : (r.rising ? ICONS.moonRise : ICONS.moonSet)}</span><span class="tx"><b>${cap(dateLong(r.t))} · ${hm(r.t)}</b><small>${what}${extra} · écart ${Math.abs(r.dAz).toFixed(1).replace('.', ',')}°</small></span></button><button class="bell" aria-label="Rappel" data-ai="${i}">${ICONS.bell}</button></div>`;
        }).join('') + '</div>';
        h += '<p class="phnote">Toucher une date pour la voir dans le ciel. L’écart est la distance entre l’astre et le repère (le Soleil mesure 0,5°).</p>';
      }
    }
    body.innerHTML = h;
  }
  function runAlign() {
    alignBusy = true; alignRes = null; alignFilter = 'all';
    if (tab === 'align') renderAlign();
    setTimeout(() => {
      try { alignRes = findAlignments(place(), target.az, target.alt, Date.now() - 3600000); } catch (e) { alignRes = []; }
      alignBusy = false;
      if (tab === 'align') renderAlign();
    }, 60);
  }

  // ---------- Mon horizon ----------
  function hzCanvas(p) {
    const c = document.createElement('canvas'), W = 720, H = 120;
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    const max = Math.max(8, ...p.map((v) => v + 2)), y = (v) => H - 18 - Math.max(-2, v) / max * (H - 30);
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1d2a52'); gr.addColorStop(1, '#f0a46c');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.beginPath(); g.moveTo(0, H);
    p.forEach((v, i) => g.lineTo((i + 0.5) / p.length * W, y(v)));
    g.lineTo(W, H); g.closePath(); g.fillStyle = '#0b0f1c'; g.fill();
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.setLineDash([4, 5]); g.beginPath(); g.moveTo(0, y(0)); g.lineTo(W, y(0)); g.stroke(); g.setLineDash([]);
    g.fillStyle = 'rgba(255,255,255,.75)'; g.font = '600 18px system-ui'; g.textAlign = 'center';
    ['N', 'E', 'S', 'O'].forEach((n, k) => g.fillText(n, (k * 90 / 360) * W + (k ? 0 : 10), H - 2));
    return c.toDataURL();
  }
  function renderHz() {
    const hz = hzGet();
    let h = '<div class="phintro"><b>Le vrai horizon</b><span>Montagnes, toits, arbres : la ligne d’horizon réelle peut être enregistrée tout autour du lieu. Les heures de lever et de coucher et les alignements en tiendront compte.</span></div>';
    if (hz) {
      h += `<img class="phhzimg" src="${hzCanvas(hz.p)}" alt="Profil de l’horizon"><p class="phnote">Enregistré le ${dateLong(hz.d, true)} pour ${place().name}. Le pointillé est l’horizon plat.</p>`;
      h += `<div class="phbtns"><button class="phbig" id="phHzRec">${ICONS.horizon}<span>Refaire</span></button><button class="phbig ghost" id="phHzDel">Effacer</button></div>`;
    } else h += `<button class="phbig" id="phHzRec">${ICONS.horizon}<span>Enregistrer l’horizon</span></button><p class="phnote">Il suffit de pivoter lentement sur place en suivant la ligne d’horizon avec le centre de l’écran.</p>`;
    body.innerHTML = h;
  }

  // ---------- Ciel ----------
  function ensureSky() {
    if (skyCache && skyCache.place === place() && Date.now() - skyCache.at < 3600000) return skyCache;
    const now = Date.now();
    skyCache = { place: place(), at: now, ecl: findEclipses(place(), now, 24), sh: showersAhead(place(), now), mw: milkyWayWindows(place(), now) };
    return skyCache;
  }
  const ECL = { total: 'totale', partial: 'partielle', annular: 'annulaire', penumbral: 'par la pénombre' };
  function renderSky() {
    if (skySub === 'const') return renderConst();
    const S = ensureSky();
    let h = `<button class="phconst" id="phConstBtn"><span class="cimg">${ICONS.constel}</span><span class="tx"><b>Constellations</b><small>Les 40 plus connues : trouve-les dans le ciel</small></span>${ICONS.chevR}</button>`;
    h += '<div class="dsec">Éclipses · 2 prochaines années</div><div class="phlist">';
    for (const e of S.ecl) {
      const sol = e.type === 'solar', vis = e.vis !== 'none';
      const name = `Éclipse ${ECL[e.kind]} ${sol ? 'de Soleil' : 'de Lune'}`;
      let sub;
      if (!vis) sub = 'Pas visible d’ici';
      else if (sol) sub = `${pct(e.mag)} du Soleil caché · max ${hm(e.t)}${e.alt < 3 ? ' · très bas' : ''}`;
      else sub = `${e.kind === 'penumbral' ? 'Lune à peine assombrie' : e.kind === 'total' ? 'Lune rouge' : 'Lune entamée à ' + pct(Math.min(1, e.mag))} · max ${hm(e.t)}${e.vis === 'part' ? ' · en partie' : e.alt < 8 ? ' · Lune basse' : ''}`;
      h += `<div class="phrow ${sol ? 'sun' : 'moon'}${vis ? '' : ' off'}"><button class="go" data-e="${S.ecl.indexOf(e)}"${vis ? '' : ' disabled'}><span class="ic2">${sol ? ICONS.sun : ICONS.moon}</span><span class="tx"><b>${name}</b><small>${cap(dateLong(e.t))}${vis ? ' · ' + sub : ' · ' + sub}</small></span></button>${vis ? `<button class="bell" aria-label="Rappel" data-ei="${S.ecl.indexOf(e)}">${ICONS.bell}</button>` : ''}</div>`;
    }
    h += '</div><div class="dsec">Étoiles filantes · pics des 12 prochains mois</div><div class="phlist">';
    const MOONW = ['Sans Lune', 'Un peu de Lune', 'Lune gênante'];
    for (const s of S.sh) {
      const p = localYMD(place(), s.t);
      h += `<div class="phrow met${s.visible ? '' : ' off'}"><button class="go" data-s="${S.sh.indexOf(s)}"${s.visible ? '' : ' disabled'}><span class="ic2">${ICONS.meteor}</span><span class="tx"><b>${s.name}</b><small>${s.visible ? `Pic ${cap(dateLong(s.t))} · vers ${hm(s.t)} · ≈ ${s.rate} / h` : 'Radiant trop bas d’ici'}</small></span><em class="mk m${s.moon}">${MOONW[s.moon]}</em></button>${s.visible ? `<button class="bell" aria-label="Rappel" data-si="${S.sh.indexOf(s)}">${ICONS.bell}</button>` : ''}</div>`;
      void p;
    }
    h += '</div><div class="dsec">Voie lactée · cœur bien visible, sans Lune</div><div class="phlist">';
    if (!S.mw.length) h += '<div class="passempty">Le cœur de la Voie lactée reste trop bas d’ici cette année.</div>';
    for (const w of S.mw.slice(0, 8)) {
      const a = localYMD(place(), w.first.t0), b = localYMD(place(), w.last.t0);
      const per = w.n === 1 ? `Nuit du ${a.d} ${MOIS[a.m - 1]}` : a.m === b.m ? `Du ${a.d} au ${b.d} ${MOIS[a.m - 1]}` : `Du ${a.d} ${MOIS[a.m - 1]} au ${b.d} ${MOIS[b.m - 1]}`;
      h += `<div class="phrow mw"><button class="go" data-w="${S.mw.indexOf(w)}"><span class="ic2">${ICONS.galaxy}</span><span class="tx"><b>${per}</b><small>${hm(w.best.a)} → ${hm(w.best.b)} · jusqu’à ${Math.round(w.best.maxAlt)}° de haut, au ${dirOf(198)}</small></span></button><button class="bell" aria-label="Rappel" data-wi="${S.mw.indexOf(w)}">${ICONS.bell}</button></div>`;
    }
    h += '</div><p class="phnote">Toucher une ligne pour la voir dans le ciel. Calculs pour un ciel dégagé.</p>';
    body.innerHTML = h;
  }
  let constList = null;
  function constItems() {
    const now = Date.now();
    if (constList && constList.place === place() && now - constList.at < 1800000) return constList.items;
    const items = constData(CONST_NAMES).map((c) => {
      const v = constVisibility(c, place(), now);
      return { ...c, tonight: v.tonight, best: v.best, never: v.never, low: v.low, season: v.season, visible: v.tonight.f > 0 };
    });
    items.sort((a, b) => (b.visible - a.visible) || (a.visible ? a.tonight.t - b.tonight.t : 0) || a.name.localeCompare(b.name, 'fr'));
    constList = { place: place(), at: now, items };
    return items;
  }
  function renderConst() {
    const items = constItems();
    let h = `<button class="phback" id="phBack">${ICONS.chevL}<span>Ciel</span></button><div class="phintro"><b>Constellations</b><span>Toucher une constellation pour savoir où la trouver. Avec le téléphone, il suffit de viser le ciel.</span></div><div class="phclist">`;
    for (const c of items) {
      const sub = c.never ? 'Jamais visible d’ici' : c.visible ? (c.tonight.edge === 'start' ? `Ce soir · en début de nuit` : c.tonight.edge === 'end' ? `Avant l’aube · vers ${hm(c.tonight.t)}` : `Ce soir · au plus haut vers ${hm(c.tonight.t)}`) : `Visible ${c.season}`;
      h += `<button class="phc${c.visible ? ' on' : ''}${c.never ? ' never' : ''}" data-c="${c.abbr}"><img src="${objectImage(c, 96)}" alt=""><span class="tx"><b>${c.visible ? '<i class="vis">★</i>' : ''}${c.name}</b><small>${sub}</small></span></button>`;
    }
    body.innerHTML = h + '</div>';
  }

  // ---------- Clics dans la fenêtre ----------
  body.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.d) { dayOff += +b.dataset.d; renderLight(); return; }
    if (b.dataset.r) { const [ti, a, z] = b.dataset.r.split('|'); remind(ti + ' · ' + place().name, +a, z ? +z : null, 'Sun Visualizer'); return; }
    if (b.classList.contains('go') && b.dataset.t) {
      const az = b.dataset.az === '' ? null : +b.dataset.az;
      close(); api.jumpTo(+b.dataset.t, az, 6); return;
    }
    if (b.id === 'phAimBtn') { startAim('align'); return; }
    if (b.id === 'phHzRec') { startAim('hz'); return; }
    if (b.id === 'phHzDel') { hzSet(null); api.toast('Horizon effacé'); renderHz(); return; }
    if (b.id === 'phConstBtn') { skySub = 'const'; renderConst(); sh.scrollTop = 0; return; }
    if (b.id === 'phBack') { skySub = null; renderSky(); sh.scrollTop = 0; return; }
    if (b.dataset.f) { alignFilter = b.dataset.f; renderAlign(); return; }
    if (b.dataset.i != null) { const r = alignRes[+b.dataset.i]; close(); api.jumpTo(r.t, r.az, Math.max(2, target.alt + 1)); return; }
    if (b.dataset.ai != null) {
      const list = alignRes.filter((r) => alignFilter === 'all' || r.body === alignFilter), r = list[+b.dataset.ai];
      remind(`${r.body === 'sun' ? 'Soleil' : 'Lune'} derrière le repère`, r.t - 10 * 60000, r.t + 10 * 60000, `${r.rising ? 'Lever' : 'Coucher'} à ${hm(r.t)}, vers le ${dirOf(r.az)}`);
      return;
    }
    const S = skyCache;
    if (b.dataset.e != null && S) { const ev = S.ecl[+b.dataset.e]; close(); api.simulateEclipse(ev); return; }
    if (b.dataset.ei != null && S) { const ev = S.ecl[+b.dataset.ei]; remind(`Éclipse ${ECL[ev.kind]} ${ev.type === 'solar' ? 'de Soleil' : 'de Lune'}`, (ev.t0 || ev.t - 3600000), (ev.t1 || ev.t + 3600000), `Maximum à ${hm(ev.t)}`); return; }
    if (b.dataset.s != null && S) { const s = S.sh[+b.dataset.s]; close(); api.observe({ ...s, peakDay: Math.round((s.t - Date.now()) / DAY), tonight: { f: 0 }, best: { f: 0.8, ...s.best } }, true); return; }
    if (b.dataset.si != null && S) { const s = S.sh[+b.dataset.si]; remind(`Étoiles filantes : ${s.name}`, s.t - 2 * 3600000, s.t + 3600000, `Environ ${s.rate} par heure, radiant vers le ${dirOf(s.best.az)}`); return; }
    if (b.dataset.w != null && S) {
      const w = S.mw[+b.dataset.w], MW = DEEP.find((o) => o.id === 'MW');
      close(); api.observe({ ...MW, tonight: { f: 0 }, best: { f: 0.8, t: w.best.bestT, alt: w.best.maxAlt, az: 0 } }, true); return;
    }
    if (b.dataset.wi != null && S) { const w = S.mw[+b.dataset.wi]; remind('Voie lactée', w.best.a, w.best.b, `Le cœur de la Voie lactée, jusqu’à ${Math.round(w.best.maxAlt)}° de haut`); return; }
    if (b.dataset.c) {
      const c = constItems().find((x) => x.abbr === b.dataset.c);
      if (c.never) { api.toast(c.name + ' ne se lève jamais depuis ' + place().name); return; }
      close(); api.observe(c, !c.visible); return;
    }
  });

  // ---------- Visée (repère ou horizon) ----------
  const aimEl = $('#phAim'), cross = $('#phCross');
  let AIM = null;
  function startAim(kind) {
    close();
    AIM = { kind, raw: new Array(180).fill(null), rec: false, last: 0 };
    api.enterAim();
    document.body.classList.add('aimmode');
    aimEl.hidden = false;
    $('#phAimT').textContent = kind === 'align' ? 'Viser le repère' : 'Enregistrer l’horizon';
    $('#phAimHelp').innerHTML = kind === 'align'
      ? 'Placer le <b>centre de la cible</b> sur le haut du repère (clocher, sommet…), puis toucher « C’est ici ».'
      : 'Placer le <b>centre de la cible</b> sur la ligne d’horizon, toucher « Commencer », puis pivoter lentement sur place en la suivant.';
    $('#phAimGo').textContent = kind === 'align' ? 'C’est ici' : 'Commencer';
    $('#phHzBar').hidden = kind !== 'hz';
    $('#phAimSensor').hidden = !matchMedia('(pointer: coarse)').matches || sky.sensorMode;
    if (matchMedia('(pointer: coarse)').matches && !sky.sensorMode) api.startSensor().then(() => { $('#phAimSensor').hidden = sky.sensorMode; });
    syncAim();
  }
  function endAim() {
    if (!AIM) return;
    AIM = null;
    document.body.classList.remove('aimmode');
    aimEl.hidden = true;
    api.exitAim();
  }
  $('#phAimX').onclick = () => { const k = AIM && AIM.kind; endAim(); open(k === 'align' ? 'align' : 'hz'); };
  $('#phAimSensor').onclick = () => api.startSensor().then(() => { $('#phAimSensor').hidden = sky.sensorMode; });
  $('#phAimGo').onclick = () => {
    if (!AIM) return;
    const L = sky.look;
    if (AIM.kind === 'align') {
      target = { az: (L.yaw + 360) % 360, alt: Math.max(-1, L.pitch) };
      const hz = hzGet();
      if (hz && target.alt < horizonAlt(hz.p, target.az)) target.alt = horizonAlt(hz.p, target.az);
      endAim();
      open('align');
      runAlign();
      return;
    }
    if (!AIM.rec) { AIM.rec = true; $('#phAimGo').textContent = 'Terminer'; syncAim(); return; }
    const filled = AIM.raw.filter((v) => v != null).length;
    if (filled < 10) { api.toast('Continuer à pivoter en suivant l’horizon'); return; }
    const p = finishHorizon(AIM.raw);
    hzSet({ p, d: Date.now() });
    endAim();
    api.toast('Horizon enregistré');
    open('hz');
  };
  function syncAim() {
    if (!AIM) return;
    const L = sky.look, az = (L.yaw + 360) % 360;
    $('#phAimS').textContent = `${Math.round(az)}° · ${dirOf(az)} · ${L.pitch.toFixed(1).replace('.', ',')}° de haut`;
    if (AIM.kind === 'hz') {
      const n = AIM.raw.filter((v) => v != null).length;
      $('#phHzFill').style.width = Math.round(n / 180 * 100) + '%';
      $('#phHzTxt').textContent = AIM.rec ? (n >= 170 ? 'Tour complet !' : `${Math.round(n / 180 * 100)} % du tour`) : 'Prêt';
    }
  }
  // à chaque image : la cible suit le centre de la vue, l'horizon s'enregistre
  function frame(now) {
    if (!AIM) return;
    const L = sky.look, W = innerWidth, H = innerHeight;
    const p = sky.skyPointScreen(L.pitch, L.yaw, 0.97);
    cross.style.transform = `translate(${(p.x * W).toFixed(1)}px,${(p.y * H).toFixed(1)}px)`;
    if (AIM.kind === 'hz' && AIM.rec) {
      const i = Math.floor((((L.yaw % 360) + 360) % 360) / 2) % 180;
      AIM.raw[i] = AIM.raw[i] == null ? L.pitch : AIM.raw[i] * 0.5 + L.pitch * 0.5;
    }
    if (now - AIM.last > 120) { AIM.last = now; syncAim(); }
  }
  return {
    open, close, frame, get aiming() { return !!AIM; }, endAim,
    horizon: () => { const h = hzGet(); return h && h.p; },
  };
}
