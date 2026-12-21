// Guide de l'appli : chapitres courts, une bulle à la fois (toucher l'écran = bulle suivante).
// Les gestes sont seulement montrés (doigt animé) : l'utilisateur n'a rien à faire.
import { ICONS } from './icons.js';

const KEY = 'sunvisualizer:guide';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function initGuide(g) {
  const $ = (s) => document.querySelector(s);
  const store = (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* plein */ } };
  store.seen = store.seen || [];

  // ---------- chapitres ----------
  // target : sélecteur (ou liste), fonction → élément/rectangle, ou null (bulle au centre)
  // gesture : 'swipe' | 'drag' | 'pinch' | 'tap' ; at : point du doigt (sinon centre de la cible / de l'écran)
  const CH = [
    {
      id: 'time', ic: 'sun', title: 'Le temps et le Soleil', dur: '30 s',
      steps: [
        { before: () => g.reset(), target: ['#trackwrap', '#trackwrapMini'], title: 'La barre du temps', text: 'Fais glisser le rond le long de la barre : l’heure change et le Soleil se déplace dans le ciel.', gesture: 'swipe', demo: () => g.demoTime() },
        { target: ['#btnPlay', '#btnPlayMini'], title: 'Lecture', text: 'Lance le défilement de la journée. Le petit bouton ×1 à côté change la vitesse.', gesture: 'tap' },
        { target: '.datebox', title: 'La date', text: 'Les flèches passent au jour d’avant ou d’après. Touche la date pour ouvrir le calendrier.' },
        { target: ['#time', '#timeMini'], title: 'Revenir à maintenant', text: 'Touche l’heure pour revenir tout de suite à l’instant présent.', gesture: 'tap' },
        { target: '#btnSun', title: 'Trouver le Soleil', text: 'Ce bouton tourne la vue vers le Soleil, où qu’il soit, même sous l’horizon.', gesture: 'tap' },
        { target: '.search', title: 'Changer de lieu', text: 'Cherche une ville : le ciel, le paysage et les heures s’adaptent à cet endroit.' },
      ],
    },
    {
      id: 'views', ic: 'phone', title: 'Les vues', dur: '30 s',
      steps: [
        { before: () => g.reset(), target: '#seg', title: 'Trois vues', text: 'Champ : comme si tu y étais. Dôme : tout le ciel vu d’en haut. Lune : sa phase et ses heures.' },
        { target: null, title: 'Regarder autour', text: 'Fais glisser un doigt sur le ciel pour tourner la tête, comme si tu regardais autour de toi.', gesture: 'drag', demo: () => g.demoLook() },
        { target: null, title: 'Zoomer', text: 'Écarte deux doigts pour zoomer sur le ciel, pince-les pour reculer.', gesture: 'pinch', demo: () => g.demoZoom(70, 35) },
        { before: () => g.menu(true, '#btnOrient'), target: '#btnOrient', title: 'Suivi réaliste', text: 'Le ciel suit ton téléphone : lève-le vers le ciel pour voir ce qu’il y a dans cette direction.', wait: 380 },
        { before: () => { g.menu(false); g.view('dome'); }, target: null, title: 'Le Dôme', text: 'Tout le ciel vu d’en haut, avec le trajet complet du Soleil sur la journée.', gesture: 'drag', wait: 500 },
      ],
    },
    {
      id: 'night', ic: 'constel', title: 'Le ciel de nuit', dur: '30 s',
      steps: [
        { before: () => { g.reset(); g.night(); }, target: null, title: 'Les étoiles', text: 'La nuit, les vraies étoiles apparaissent à leur place. Les traits dessinent les constellations.', wait: 500 },
        { before: () => g.menu(true, '#btnPlanets'), target: '#btnPlanets', title: 'Afficher ou cacher', text: 'Planètes, étoiles, constellations, trajet du Soleil : tout s’allume ou s’éteint dans ce menu.', wait: 380 },
        { before: () => g.menu(false), target: null, title: 'Zoom profond', text: 'Zoome fort : des milliers d’étoiles en plus, des galaxies et des nébuleuses. Touche-les pour lire leur fiche.', gesture: 'pinch', demo: () => g.demoZoom(60, 9) },
        { before: () => g.night(), target: '#btnDeep', title: 'À observer', text: 'Les plus beaux objets visibles ces prochaines nuits, avec le meilleur moment pour les voir.', gesture: 'tap' },
      ],
    },
    {
      id: 'moon', ic: 'moon', title: 'La Lune', dur: '20 s',
      steps: [
        { before: () => g.reset(), target: '#viewMoon', title: 'La vue Lune', text: 'Touche « Lune » pour voir la Lune de près.', gesture: 'tap' },
        { before: () => g.view('moon'), target: null, title: 'Sa phase exacte', text: 'La Lune telle qu’elle est ce jour-là, éclairée comme dans le vrai ciel.', wait: 600 },
        { target: ['#trackwrap', '#trackwrapMini'], title: 'Le cycle de la Lune', text: 'Fais glisser le rond pour parcourir le mois : nouvelle Lune, premier quartier, pleine Lune…', gesture: 'swipe' },
        { before: () => g.menu(true, '#btnTint'), target: '#btnTint', title: 'Couleurs réalistes', text: 'Ajoute l’atmosphère et la lumière cendrée, comme à l’œil nu.', wait: 380 },
      ],
    },
    {
      id: 'system', ic: 'system', title: 'Le système solaire', dur: '30 s',
      steps: [
        { before: () => g.reset(), target: '#btnSystem', title: 'Le système solaire', text: 'Ce bouton ouvre les planètes autour du Soleil, à leur vraie place.', gesture: 'tap' },
        { before: () => g.system(true), target: null, title: 'Tourner et zoomer', text: 'Fais glisser pour tourner autour du Soleil, pince pour zoomer. « Vue du dessus » remet tout droit.', gesture: 'drag', wait: 500 },
        { target: null, title: 'Les fiches', text: 'Touche une planète pour ouvrir sa fiche : taille, distance, durée d’une année…', gesture: 'tap' },
        { target: '#sysTop', title: 'Planètes visibles', text: 'Celles que tu peux voir chez toi, et à quel moment de la nuit.' },
        { target: '#sysPanel', title: 'Voyager dans le temps', text: 'Lance la lecture ou fais glisser la barre : les planètes avancent sur leur orbite.', gesture: 'swipe', at: '#sysTrack' },
        { target: '#sysClose', title: 'Revenir au ciel', text: 'La croix te ramène à la vue normale.' },
      ],
    },
    {
      id: 'photo', ic: 'camera', title: 'Le mode Photo', dur: '30 s',
      steps: [
        { before: () => g.reset(), target: '#btnPhoto', title: 'Le mode Photo', text: 'Tout pour préparer une photo du ciel : lumières, alignements, éclipses, étoiles.', gesture: 'tap' },
        { before: () => g.photo('light'), target: '#phTabs button[data-t="light"]', title: 'Lumières', text: 'Les heures dorées et les heures bleues de chaque jour, au bon moment pour photographier.', wait: 420 },
        { before: () => g.photo('align'), target: '#phTabs button[data-t="align"]', title: 'Alignement', text: 'Trouve le jour où le Soleil ou la Lune se placent juste derrière un monument ou une montagne.', wait: 200 },
        { before: () => g.photo('hz'), target: '#phTabs button[data-t="hz"]', title: 'Mon horizon', text: 'Enregistre ton vrai horizon (collines, immeubles) avec le téléphone : les heures deviennent exactes.', wait: 200 },
        { before: () => g.photo('sky'), target: '#phTabs button[data-t="sky"]', title: 'Ciel', text: 'Éclipses, étoiles filantes, Voie lactée et constellations. La cloche crée un rappel dans ton calendrier.', wait: 200 },
      ],
    },
    {
      id: 'sats', ic: 'sat', title: 'Les satellites', dur: '20 s',
      steps: [
        { before: () => { g.reset(); g.menu(true, '#btnSats'); }, target: '#btnSats', title: 'Satellites', text: 'Affiche la Station spatiale (ISS) et les satellites brillants qui passent dans le ciel.', wait: 380 },
        { before: () => g.menu(true, '#btnPasses'), target: '#btnPasses', title: 'Passages de l’ISS', text: 'La liste des prochains passages visibles chez toi.', wait: 200 },
        { before: () => { g.menu(false); g.passes(true); }, target: '#passSheet .sheet', title: 'Le voir passer', text: 'Touche un passage pour le revivre dans le ciel : d’où l’ISS arrive, où elle disparaît.', wait: 450 },
      ],
    },
    {
      id: 'tides', ic: 'wave', title: 'Les marées', dur: '40 s',
      steps: [
        { before: () => { g.reset(); g.menu(true, '#btnTides'); }, target: '#btnTides', title: 'Le mode Marées', text: 'Pour toutes les côtes françaises : Manche, Atlantique et Méditerranée. Touche le nom du port en haut pour en choisir un autre.', wait: 380 },
        { before: () => { g.menu(false); g.tides(true); g.tideTab('now'); }, target: '#tdHero', title: 'La mer maintenant', text: 'La hauteur d’eau, si elle monte ou descend, et la jauge : où en est la marée entre la basse et la pleine mer.', wait: 320 },
        { target: '#tdStats', title: 'Les chiffres clés', text: 'Vitesse de l’eau, courant, durée de la montée, marnage, niveau moyen, effet de la pression. Touche une case pour son explication.', scroll: true },
        { target: '#tdCurve', title: 'La courbe du jour', text: 'Glisse le doigt dessus pour lire la marée à toute heure. Le fond sombre montre la nuit, les pointillés le niveau moyen.', gesture: 'swipe', scroll: true },
        { target: '.td-coef', title: 'Le coefficient', text: 'De 20 à 120, il dit la force de la marée. Au-dessus de 100 : grande marée, quelques jours après la pleine ou la nouvelle Lune.', scroll: true },
        { before: () => g.tideTab('prev'), target: '#tdTabs button[data-t="prev"]', title: 'Prévisions', text: 'Le deuxième onglet regarde plus loin : 7 jours, 30 jours, grandes marées, pêche à pied et records.', gesture: 'tap', wait: 250 },
        { target: '.td-c30', title: '30 jours d’un coup d’œil', text: 'Un bâton par jour, en doré les grandes marées. Les ronds montrent pleines et nouvelles Lunes. Touche un jour pour sa courbe.', scroll: true },
        { target: '.td-fish', title: 'Pêche à pied', text: 'Les plus basses mers de jour des trois prochains mois, avec un fort coefficient. La cloche crée un rappel.', scroll: true },
        { before: () => g.tides(false), target: '#tidePill', title: 'Au bord de la mer', text: 'Près de la côte, cette pastille donne la prochaine marée. Touche-la pour ouvrir ce mode.', optional: true, wait: 300 },
      ],
    },
  ];

  // ---------- éléments ----------
  const root = document.createElement('div');
  root.id = 'guide';
  root.hidden = true;
  root.innerHTML = `<div class="gd-spot" id="gdSpot"></div><svg class="gd-arrow" id="gdArrow" viewBox="0 0 24 40" aria-hidden="true"><path d="M12 38V6M4 14l8-9 8 9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div class="gd-finger" id="gdFinger"><i></i><i></i></div>
    <div class="gd-bub" id="gdBub"><button class="gd-x" id="gdX" aria-label="Quitter le guide">${ICONS.close}</button><small id="gdCh"></small><b id="gdT"></b><p id="gdP"></p><div class="gd-foot"><span class="gd-dots" id="gdDots"></span><em id="gdHint"></em></div></div>`;
  document.body.appendChild(root);
  const home = document.createElement('div');
  home.id = 'guideHome';
  home.hidden = true;
  document.body.appendChild(home);
  const offer = document.createElement('div');
  offer.id = 'guideOffer';
  offer.className = 'glass';
  offer.hidden = true;
  offer.innerHTML = `<span class="go-ic">${ICONS.guide}</span><div><b>Nouveau ? Découvre l’appli en 1 minute</b><div class="go-btns"><button id="goYes">C’est parti</button><button id="goNo">Plus tard</button></div></div>`;
  document.body.appendChild(offer);

  let C = null, idx = 0, snap = null, stopDemo = null, busy = false, token = 0;

  // ---------- fenêtre d'accueil du guide ----------
  function openHome() {
    offer.hidden = true;
    home.innerHTML = `<div class="gh-card glass"><div class="gh-head"><span class="gh-ic">${ICONS.guide}</span><div><b>Guide de l’appli</b><small>Choisis un thème. Touche l’écran pour passer à la bulle suivante.</small></div><button class="gh-x" id="ghX" aria-label="Fermer">${ICONS.close}</button></div>
      <div class="gh-grid">${CH.map((c, i) => `<button class="gh-tile${store.seen.includes(c.id) ? ' seen' : ''}" data-i="${i}"><span class="ic-w">${ICONS[c.ic] || ''}</span><b>${c.title}</b><small>${c.dur}${store.seen.includes(c.id) ? ' · <i>✓ vu</i>' : ''}</small></button>`).join('')}</div></div>`;
    home.hidden = false;
    requestAnimationFrame(() => home.classList.add('open'));
    home.querySelector('#ghX').onclick = closeHome;
    home.onclick = (e) => { if (e.target === home) closeHome(); };
    home.querySelectorAll('.gh-tile').forEach((b) => (b.onclick = () => { closeHome(true); start(+b.dataset.i); }));
  }
  function closeHome(fast) {
    home.classList.remove('open');
    if (fast) home.hidden = true; else setTimeout(() => { if (!home.classList.contains('open')) home.hidden = true; }, 250);
  }

  // ---------- chapitre ----------
  async function start(i) {
    g.prepare();
    snap = g.snapshot();
    C = CH[i]; idx = 0;
    root.hidden = false;
    document.body.classList.add('guiding');
    requestAnimationFrame(() => root.classList.add('on'));
    await show();
  }
  function resolveTarget(t) {
    if (!t) return null;
    const list = Array.isArray(t) ? t : [t];
    for (const s of list) {
      const el = typeof s === 'function' ? s() : document.querySelector(s);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < innerHeight) return { el, r };
    }
    return null;
  }
  async function show() {
    const my = ++token;
    busy = true;
    if (stopDemo) { stopDemo(); stopDemo = null; }
    const st = C.steps[idx];
    root.classList.add('moving');
    if (st.before) await st.before();
    await sleep(st.wait || 60);
    if (my !== token) return;
    if (st.scroll && typeof st.target === 'string') {
      // la cible peut être plus bas dans la page : on la fait venir à l'écran d'abord
      const el = document.querySelector(st.target);
      if (el) { el.scrollIntoView({ block: 'center', behavior: 'instant' }); await sleep(80); }
    }
    let tg = resolveTarget(st.target);
    if (st.target && !tg) {
      // cible absente (ex. pastille des marées loin de la mer) : on passe
      if (idx < C.steps.length - 1) { idx++; return show(); }
      return end(true);
    }
    place(st, tg);
    root.classList.remove('moving');
    if (st.demo) stopDemo = st.demo();
    // les éléments animés peuvent bouger encore un peu
    setTimeout(() => { if (my === token && C) { const t2 = resolveTarget(st.target); if (t2 || !st.target) place(st, t2); } }, 380);
    setTimeout(() => { if (my === token) busy = false; }, 250);
  }
  function place(st, tg) {
    const spot = $('#gdSpot'), bub = $('#gdBub'), arr = $('#gdArrow'), fin = $('#gdFinger');
    const vw = innerWidth, vh = innerHeight;
    $('#gdCh').textContent = C.title;
    $('#gdT').textContent = st.title;
    $('#gdP').textContent = st.text;
    $('#gdDots').innerHTML = C.steps.map((_, k) => `<i class="${k === idx ? 'on' : k < idx ? 'past' : ''}"></i>`).join('');
    $('#gdHint').textContent = idx === C.steps.length - 1 ? 'Touche pour terminer' : idx === 0 ? 'Touche l’écran pour continuer' : '';
    const bw = Math.min(340, vw - 24);
    bub.style.width = bw + 'px';
    const bh = bub.offsetHeight;
    let bx, by, r = null;
    if (tg) {
      const p = 6;
      r = { left: tg.r.left - p, top: tg.r.top - p, width: tg.r.width + 2 * p, height: tg.r.height + 2 * p };
      r.right = r.left + r.width; r.bottom = r.top + r.height; r.cx = r.left + r.width / 2; r.cy = r.top + r.height / 2;
      spot.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${Math.min(18, r.height / 2)}px`;
      root.classList.remove('nospot');
      const below = vh - r.bottom, above = r.top;
      bx = Math.max(12, Math.min(vw - 12 - bw, r.cx - bw / 2));
      // à côté si la cible est haute et étroite (ex. barre d'outils), sinon dessus / dessous
      if (below >= bh + 56) { by = r.bottom + 48; setArrow(arr, r.cx, r.bottom + 4, 0, bx, bw); }
      else if (above >= bh + 56) { by = r.top - 48 - bh; setArrow(arr, r.cx, r.top - 44, 180, bx, bw); }
      else {
        // grande cible : la bulle se pose dessus, sans flèche
        by = Math.max(12, Math.min(vh - bh - 12, (below > above ? r.bottom - bh - 16 : r.top + 16)));
        arr.style.opacity = 0;
      }
    } else {
      spot.style.cssText = `left:${vw / 2}px;top:${vh / 2}px;width:0;height:0`;
      root.classList.add('nospot');
      bx = (vw - bw) / 2;
      by = Math.min(vh - bh - 24, vh * 0.6);
      arr.style.opacity = 0;
    }
    bub.style.transform = `translate(${Math.round(bx)}px,${Math.round(by)}px)`;
    // doigt
    fin.className = 'gd-finger';
    if (st.gesture) {
      let fx = vw / 2, fy = vh * 0.38;
      const at = st.at ? resolveTarget(st.at) : null;
      if (at) { fx = at.r.left + at.r.width / 2; fy = at.r.top + at.r.height / 2; }
      else if (r) { fx = r.cx; fy = r.cy; }
      fin.style.left = fx + 'px'; fin.style.top = fy + 'px';
      void fin.offsetWidth;
      fin.classList.add('g-' + st.gesture, 'on');
    }
  }
  function setArrow(arr, x, y, rot, bx, bw) {
    // flèche entre la bulle et la cible ; pointe vers la cible
    const ax = Math.max(bx + 22, Math.min(bx + bw - 22, x));
    arr.style.opacity = 1;
    arr.style.transform = `translate(${Math.round(ax - 12)}px,${Math.round(y)}px) rotate(${rot}deg)`;
  }
  function next() {
    if (!C || busy) return;
    if (idx < C.steps.length - 1) { idx++; show(); } else end(true);
  }
  async function end(done) {
    token++;
    if (stopDemo) { stopDemo(); stopDemo = null; }
    const id = C && C.id;
    if (done && id && !store.seen.includes(id)) { store.seen.push(id); save(); }
    C = null;
    root.classList.remove('on');
    document.body.classList.remove('guiding');
    $('#gdFinger').className = 'gd-finger';
    if (snap) { g.restore(snap); snap = null; }
    setTimeout(() => { if (!C) root.hidden = true; }, 250);
    if (done) { await sleep(320); openHome(); }
  }
  root.addEventListener('click', (e) => {
    if (e.target.closest('#gdX')) { end(false); return; }
    next();
  });
  // les gestes ne passent pas à l'appli pendant le guide
  for (const ev of ['pointerdown', 'pointermove', 'pointerup', 'wheel', 'touchstart', 'touchmove']) root.addEventListener(ev, (e) => { e.stopPropagation(); if (ev === 'touchmove' || ev === 'wheel') e.preventDefault(); }, { passive: false });
  addEventListener('resize', () => { if (C && !busy) { const st = C.steps[idx]; place(st, resolveTarget(st.target)); } });

  // ---------- proposition au premier lancement ----------
  function maybeOffer() {
    if (store.offered) return;
    if (navigator.webdriver && !/[?&]guide/.test(location.search)) return;
    const wait = setInterval(() => {
      if (document.getElementById('welcome')) return;
      clearInterval(wait);
      setTimeout(() => {
        if (store.offered || C || !home.hidden) return;
        store.offered = true; save();
        // au-dessus du panneau du bas (ou en bas si le panneau est sur le côté)
        const pn = document.querySelector('.panel'), r = pn && pn.getBoundingClientRect();
        offer.style.bottom = r && r.width > innerWidth * 0.6 && r.top > innerHeight * 0.3 ? Math.round(innerHeight - r.top + 12) + 'px' : '';
        offer.hidden = false;
        requestAnimationFrame(() => offer.classList.add('open'));
      }, 1200);
    }, 400);
  }
  const hideOffer = () => { offer.classList.remove('open'); setTimeout(() => (offer.hidden = true), 300); };
  offer.querySelector('#goYes').onclick = () => { hideOffer(); g.prepare(); openHome(); };
  offer.querySelector('#goNo').onclick = () => { hideOffer(); g.toast('Le guide reste dans le menu ☰'); };
  maybeOffer();

  return { open: () => { g.prepare(); openHome(); }, get on() { return !!C; }, chapters: CH, start, next, end };
}
