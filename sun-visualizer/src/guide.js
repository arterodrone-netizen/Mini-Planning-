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
        { before: () => g.reset(), target: ['#trackwrap', '#trackwrapMini'], title: 'La barre du temps', text: 'Faire glisser le rond le long de la barre : l’heure change et le Soleil se déplace dans le ciel.', gesture: 'swipe', demo: () => g.demoTime() },
        { target: ['#btnPlay', '#btnPlayMini'], title: 'Lecture', text: 'Fait défiler la journée. Le petit bouton ×1 à côté règle la vitesse.', gesture: 'tap' },
        { target: '.datebox', title: 'La date', text: 'Les flèches passent au jour précédent ou suivant ; un toucher sur la date ouvre le calendrier.' },
        { target: ['#time', '#timeMini'], title: 'Revenir à maintenant', text: 'Un toucher sur l’heure ramène à l’instant présent.', gesture: 'tap' },
        { target: '#btnSun', title: 'Trouver le Soleil', text: 'Tourne la vue vers le Soleil, où qu’il soit, même sous l’horizon.', gesture: 'tap' },
        { target: '.search', title: 'Changer de lieu', text: 'Recherche d’une ville : le ciel, le paysage et les heures s’adaptent à cet endroit.' },
      ],
    },
    {
      id: 'views', ic: 'phone', title: 'Les vues', dur: '40 s',
      steps: [
        { before: () => g.reset(), target: '#seg', title: 'Trois vues', text: 'Champ : le ciel vu depuis le sol. Dôme : tout le ciel vu d’en haut. Lune : sa phase et ses heures.' },
        { target: null, title: 'Regarder autour', text: 'Faire glisser un doigt sur le ciel pour tourner la vue dans toutes les directions.', gesture: 'drag', demo: () => g.demoLook() },
        { target: null, title: 'Zoomer', text: 'Écarter deux doigts pour zoomer, les rapprocher pour élargir la vue.', gesture: 'pinch', demo: () => g.demoZoom(70, 35) },
        { before: () => g.menu(false), target: '#btnOrient', title: 'Suivi réaliste', text: 'Le ciel suit les mouvements du téléphone : il suffit de le pointer dans une direction, jusqu’au zénith, pour voir ce qui s’y trouve. Toucher à nouveau ce bouton pour arrêter.', gesture: 'tap' },
        { before: () => g.orientBar(true), target: '#orientCam', title: 'Caméra', text: 'Pendant le suivi réaliste, ce bouton affiche l’image de l’appareil photo derrière les étoiles, les planètes et les constellations.', wait: 300 },
        { before: () => { g.orientBar(false); g.view('dome'); }, target: null, title: 'Le Dôme', text: 'Tout le ciel vu d’en haut, avec le trajet complet du Soleil sur la journée.', gesture: 'drag', wait: 500 },
      ],
    },
    {
      id: 'night', ic: 'constel', title: 'Le ciel de nuit', dur: '40 s',
      steps: [
        { before: () => { g.reset(); g.night(); }, target: null, title: 'Les étoiles', text: 'La nuit, les vraies étoiles apparaissent à leur place ; les traits dessinent les constellations.', wait: 500 },
        { before: () => g.starCard(), target: '#dsoCard', title: 'Toucher une étoile', text: 'Un toucher sur une étoile brillante ouvre sa fiche : distance, couleur, taille comparée au Soleil. Sur une planète, sa fiche détaillée s’ouvre.', wait: 420 },
        { before: () => { g.hideCards(); }, target: null, title: 'Zoom profond', text: 'En zoomant fort apparaissent des milliers d’étoiles en plus, des galaxies et des nébuleuses, chacune avec sa fiche.', gesture: 'pinch', demo: () => g.demoZoom(60, 9) },
        { before: () => g.menu(true, '#btnGuides'), target: '#btnGuides', title: 'Repères', text: 'Grille de hauteur, écliptique (chemin du Soleil et des planètes), méridien et équateur céleste, à afficher séparément.', wait: 380 },
        { before: () => g.menu(true, '#btnNight'), target: '#btnNight', title: 'Vision nocturne', text: 'Tout l’écran passe en rouge : les yeux gardent leur adaptation au noir pendant l’observation.', wait: 300 },
      ],
    },
    {
      id: 'sky', ic: 'galaxy', title: 'Le panneau Ciel', dur: '40 s',
      steps: [
        { before: () => g.reset(), target: '#btnDeep', title: 'Le panneau Ciel', text: 'Tout ce qui concerne l’observation : recherche, conditions du soir, calendrier des événements et objets à voir.', gesture: 'tap' },
        { before: () => g.sky('tonight'), target: '.sk-search', title: 'Recherche', text: 'Une étoile, une planète, une constellation ou une galaxie : le résultat montre où et quand la voir.', wait: 450 },
        { target: '#skTonight .sk-score', title: 'Ce soir', text: 'Une note sur 10 qui combine nuages, Lune et pollution lumineuse, avec le meilleur créneau de la nuit.', optional: true },
        { target: '#skGreen', title: 'Rayon vert', text: 'Sur une côte où le Soleil se couche sur la mer : les prochains couchers avec la chance de voir le rayon vert, d’après les nuages prévus au-dessus de l’eau.', scroll: true, optional: true },
        { target: '#skAur', title: 'Aurores polaires', text: 'Indice d’activité du Soleil sur trois jours et chances d’aurores depuis le lieu choisi.', scroll: true, optional: true },
        { before: () => g.sky('events'), target: '#skTabs button[data-t="events"]', title: 'Événements', text: 'Éclipses, super-Lunes, rapprochements de planètes, étoiles filantes… Un toucher amène le ciel au bon moment ; la cloche crée un rappel.', wait: 300 },
        { before: () => g.sky('objects'), target: '#skTabs button[data-t="objects"]', title: 'Objets', text: 'Les plus beaux objets visibles ces prochaines nuits, avec le meilleur moment pour les voir.', wait: 300 },
      ],
    },
    {
      id: 'moon', ic: 'moon', title: 'La Lune', dur: '20 s',
      steps: [
        { before: () => g.reset(), target: '#viewMoon', title: 'La vue Lune', text: 'Le bouton « Lune » montre la Lune de près.', gesture: 'tap' },
        { before: () => g.view('moon'), target: null, title: 'Sa phase exacte', text: 'La Lune telle qu’elle est ce jour-là, éclairée comme dans le vrai ciel.', wait: 600 },
        { target: ['#trackwrap', '#trackwrapMini'], title: 'Le cycle de la Lune', text: 'Faire glisser le rond pour parcourir le mois : nouvelle Lune, premier quartier, pleine Lune…', gesture: 'swipe' },
        { before: () => g.menu(true, '#btnMoonNames'), target: '#btnMoonNames', title: 'Noms sur la Lune', text: 'Mers, cratères et sites des missions Apollo. En zoomant, des noms plus petits apparaissent ; un toucher sur un nom ouvre sa fiche.', wait: 380 },
        { before: () => g.menu(true, '#btnTint'), target: '#btnTint', title: 'Couleurs réalistes', text: 'Ajoute l’atmosphère et la lumière cendrée, comme à l’œil nu.', wait: 380 },
      ],
    },
    {
      id: 'system', ic: 'system', title: 'Le système solaire', dur: '40 s',
      steps: [
        { before: () => g.reset(), target: '#btnSystem', title: 'Le système solaire', text: 'Les planètes autour du Soleil, à leur vraie place, avec Cérès et Pluton.', gesture: 'tap' },
        { before: () => g.system(true), target: null, title: 'Tourner et zoomer', text: 'Faire glisser pour tourner autour du Soleil, deux doigts pour zoomer. « Vue du dessus » remet la vue droite.', gesture: 'drag', wait: 500 },
        { before: () => g.card('saturn'), target: '#pcard .pc-sheet', title: 'La fiche d’une planète', text: 'Un toucher sur une planète ouvre sa fiche : globe en 3D à faire tourner, orbite, climat, satellites, missions et visibilité depuis le lieu choisi.', wait: 700 },
        { target: '#pcSee', title: 'Voir dans le ciel', text: 'Ce bouton tourne la vue vers la planète et guide jusqu’à elle.', optional: true },
        { before: () => g.card(null), target: '#sysTop', title: 'Planètes visibles', text: 'Celles qui sont visibles depuis le lieu choisi, et à quel moment de la nuit.', wait: 300 },
        { target: '#sysPanel', title: 'Voyager dans le temps', text: 'La lecture ou la barre font avancer les planètes sur leur orbite.', gesture: 'swipe', at: '#sysTrack' },
        { target: '#sysClose', title: 'Revenir au ciel', text: 'La croix ramène à la vue normale.' },
      ],
    },
    {
      id: 'photo', ic: 'camera', title: 'Le mode Photo', dur: '40 s',
      steps: [
        { before: () => { g.reset(); g.menu(true, '#btnPhoto'); }, target: '#btnPhoto', title: 'Le mode Photo', text: 'Dans le menu : tout pour préparer une photo du ciel, avec lumières, alignements, éclipses et étoiles.', wait: 380 },
        { before: () => g.photo('light'), target: '#phTabs button[data-t="light"]', title: 'Lumières', text: 'Les heures dorées et les heures bleues de chaque jour.', wait: 420 },
        { before: () => g.photo('align'), target: '#phTabs button[data-t="align"]', title: 'Alignement', text: 'Les jours où le Soleil ou la Lune se placent juste derrière un monument ou une montagne.', wait: 200 },
        { before: () => g.photo('hz'), target: '#phTabs button[data-t="hz"]', title: 'Horizon', text: 'L’horizon réel (collines, immeubles) s’enregistre avec le téléphone : les heures deviennent exactes.', wait: 200 },
        { before: () => g.photo('sky'), target: '#phTabs button[data-t="sky"]', title: 'Ciel', text: 'Éclipses, étoiles filantes, Voie lactée et constellations. La cloche crée un rappel dans le calendrier.', wait: 200 },
        { before: () => g.photo('tools'), target: '#phTabs button[data-t="tools"]', title: 'Outils', text: 'Cadre d’un objectif ou de jumelles affiché dans le ciel, temps de pose maximal, filé d’étoiles, time-lapse et carte des directions de lever et de coucher.', wait: 300 },
      ],
    },
    {
      id: 'daylight', ic: 'daylight', title: 'Lumière du jour', dur: '30 s',
      steps: [
        { before: () => { g.reset(); g.menu(true, '#btnDayLight'); }, target: '#btnDayLight', title: 'Lumière du jour', text: 'Dans le menu : l’ombre portée, le soleil reçu par un balcon ou un jardin, l’indice UV et la durée du jour.', wait: 380 },
        { before: () => g.dayLight('shadow'), target: '#dlTabs button[data-t="shadow"]', title: 'Ombre', text: 'Longueur et direction de l’ombre d’une personne, d’un arbre ou d’un immeuble, heure par heure, vue du dessus.', wait: 420 },
        { before: () => g.dayLight('sun'), target: '#dlTabs button[data-t="sun"]', title: 'Soleil reçu', text: 'Heures de soleil du jour et de chaque mois. Avec l’horizon relevé au téléphone, immeubles et arbres sont pris en compte.', wait: 300 },
        { before: () => g.dayLight('uv'), target: '#dlTabs button[data-t="uv"]', title: 'Indice UV', text: 'Prévision heure par heure, nuages compris, et protection conseillée.', wait: 300 },
        { before: () => g.dayLight('len'), target: '#dlTabs button[data-t="len"]', title: 'Durée du jour', text: 'La courbe de l’année et ce que le jour gagne ou perd chaque jour en ce moment.', wait: 300 },
      ],
    },
    {
      id: 'sats', ic: 'sat', title: 'Les satellites', dur: '20 s',
      steps: [
        { before: () => { g.reset(); g.menu(true, '#btnSats'); }, target: '#btnSats', title: 'Satellites', text: 'Affiche la Station spatiale (ISS) et les satellites brillants qui passent dans le ciel.', wait: 380 },
        { before: () => g.menu(true, '#btnPasses'), target: '#btnPasses', title: 'Passages de l’ISS', text: 'La liste des prochains passages visibles depuis le lieu choisi.', wait: 200 },
        { before: () => { g.menu(false); g.passes(true); }, target: '#passSheet .sheet', title: 'Le voir passer', text: 'Un toucher sur un passage le rejoue dans le ciel : d’où l’ISS arrive, où elle disparaît.', wait: 450 },
      ],
    },
    {
      id: 'tides', ic: 'wave', title: 'Les marées', dur: '40 s',
      steps: [
        { before: () => { g.reset(); g.menu(true, '#btnTides'); }, target: '#btnTides', title: 'Le mode Marées', text: 'Pour toutes les côtes françaises : Manche, Atlantique et Méditerranée. Le nom du port, en haut, permet d’en choisir un autre.', wait: 380 },
        { before: () => { g.menu(false); g.tides(true); }, target: '#tdGraph', title: 'La courbe', text: 'Faire glisser la courbe vers la gauche pour avancer dans le temps. Le trait central marque l’instant étudié. Heures des pleines et basses mers, coefficient au-dessus, nuit en sombre.', gesture: 'swipe', at: '#tdCurve', demo: () => g.tideDemo(), wait: 320 },
        { target: '#tdZoom', title: 'Jour ou semaine', text: 'Ces boutons, ou deux doigts écartés ou rapprochés, changent l’échelle : d’une journée à une semaine. « Maintenant » revient à l’instant présent.', gesture: 'tap' },
        { target: '#tdHero', title: 'L’instant étudié', text: 'Hauteur d’eau, sens de la marée, prochaine pleine ou basse mer et temps restant. Ce bloc suit le curseur. La cloche prépare un rappel.', scroll: true },
        { target: '#tdStats', title: 'Les chiffres clés', text: 'Coefficient, marnage, courant, vitesse de l’eau, durée de la montée ou de la descente. Chaque case porte sa ligne d’explication ; un toucher donne le détail.', scroll: true },
        { target: '.td-c30', title: '30 jours d’un coup d’œil', text: 'Un bâton par jour, en doré les grandes marées. Toucher ou faire glisser sur un jour y amène la courbe.', gesture: 'swipe', scroll: true },
        { target: '.td-fish', title: 'Pêche à pied et grandes marées', text: 'Plus bas : grandes marées de l’année, plus basses mers de jour pour la pêche à pied, records. Toucher une ligne affiche ce jour sur la courbe.', scroll: true, optional: true },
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
  offer.innerHTML = `<span class="go-ic">${ICONS.guide}</span><div><b>Première visite ? L’appli en 1 minute</b><div class="go-btns"><button id="goYes">C’est parti</button><button id="goNo">Plus tard</button></div></div>`;
  document.body.appendChild(offer);

  let C = null, idx = 0, snap = null, stopDemo = null, busy = false, token = 0;

  // ---------- fenêtre d'accueil du guide ----------
  function openHome() {
    offer.hidden = true;
    home.innerHTML = `<div class="gh-card glass"><div class="gh-head"><span class="gh-ic">${ICONS.guide}</span><div><b>Guide de l’appli</b><small>Choisir un thème. Un toucher sur l’écran passe à la bulle suivante.</small></div><button class="gh-x" id="ghX" aria-label="Fermer">${ICONS.close}</button></div>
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
    $('#gdHint').textContent = idx === C.steps.length - 1 ? 'Toucher pour terminer' : idx === 0 ? 'Toucher l’écran pour continuer' : '';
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
      else if (r.left >= bw + 28 || vw - r.right >= bw + 28) {
        // paysage : à côté de la cible, du côté le plus large
        bx = r.left >= vw - r.right ? r.left - 16 - bw : r.right + 16;
        by = Math.max(12, Math.min(vh - bh - 12, r.cy - bh / 2));
        arr.style.opacity = 0;
      } else {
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
