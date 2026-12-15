// Panneau du bas qu'on déroule : geste fluide avec ressort, et détails de la journée.
import { fmtMin, fmtDuration, directionName } from './astro.js';

// ---------- Tiroir ----------
export function initDrawer(panel, grab, main, more, mini, topLimit, onHeight) {
  // trois positions : réduit (mini), normal, déroulé (open)
  let hMini = 0, hMin = 0, hMax = 0, h = 0, mode = 'normal';
  let anim = null, drag = null;

  const gap = () => parseFloat(getComputedStyle(panel).bottom) || 0;
  const setH = (v) => {
    h = v;
    panel.style.height = v.toFixed(1) + 'px';
    // fondu entre la ligne compacte et le panneau complet
    const t = Math.min(1, Math.max(0, (v - hMini) / Math.max(1, hMin - hMini)));
    main.style.opacity = t.toFixed(3);
    mini.style.opacity = (1 - t).toFixed(3);
    main.style.pointerEvents = t > 0.5 ? '' : 'none';
    mini.style.pointerEvents = t > 0.5 ? 'none' : 'auto';
    mini.setAttribute('aria-hidden', t > 0.5);
    if (onHeight) onHeight(Math.min(v, hMin), mode);
  };
  const target = (m) => (m === 'open' ? hMax : m === 'mini' ? hMini : hMin);
  const setMode = (m) => {
    mode = m;
    panel.classList.toggle('open', m === 'open');
    panel.classList.toggle('mini', m === 'mini');
    grab.setAttribute('aria-expanded', m === 'open');
    grab.setAttribute('aria-label', m === 'open' ? 'Replier le panneau' : 'Déplier le panneau');
    if (m !== 'open') more.scrollTop = 0;
    try { localStorage.setItem('sunvisualizer:drawer', m === 'mini' ? 'mini' : 'normal'); } catch (e) { /* rien */ }
  };
  try { if (localStorage.getItem('sunvisualizer:drawer') === 'mini') setMode('mini'); } catch (e) { /* rien */ }

  function measure() {
    const border = panel.offsetHeight - panel.clientHeight;
    hMin = grab.offsetHeight + main.offsetHeight + border;
    const pad = parseFloat(getComputedStyle(main).paddingBottom) || 0;
    hMini = grab.offsetHeight + mini.offsetHeight + pad + border;
    const avail = innerHeight - gap() - (topLimit() + 10);
    hMax = Math.max(hMin, Math.min(innerHeight * 0.86, avail));
    if (!drag && !anim) setH(target(mode));
    return hMin;
  }

  // ressort légèrement amorti : suit la vitesse du doigt et rebondit un peu
  function springTo(target, v0) {
    cancelAnimationFrame(anim);
    let x = h, v = v0 || 0, last = performance.now();
    const k = 380, c = 2 * Math.sqrt(k) * 0.72;
    const step = (now) => {
      let dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      while (dt > 0) {
        const s = Math.min(dt, 0.008);
        const a = -k * (x - target) - c * v;
        v += a * s;
        x += v * s;
        dt -= s;
      }
      if (Math.abs(x - target) < 0.4 && Math.abs(v) < 6) {
        setH(target);
        anim = null;
        return;
      }
      setH(x);
      anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }

  function go(m, v0) {
    setMode(m);
    springTo(target(m), v0 || 0);
  }
  function toggle(o) { go(o ? 'open' : 'normal'); }

  // --- geste ---
  function startDrag(y) {
    cancelAnimationFrame(anim);
    anim = null;
    drag = { y0: y, h0: h, lastY: y, lastT: performance.now(), v: 0, moved: false };
    panel.classList.add('dragging');
  }
  function moveDrag(y) {
    if (!drag) return;
    const now = performance.now();
    const dt = Math.max(1, now - drag.lastT);
    // vitesse lissée (px/s, positive vers le haut)
    drag.v = drag.v * 0.6 + (((drag.lastY - y) / dt) * 1000) * 0.4;
    drag.lastY = y;
    drag.lastT = now;
    if (Math.abs(y - drag.y0) > 4) drag.moved = true;
    let v = drag.h0 + (drag.y0 - y);
    // résistance élastique au-delà des limites
    if (v > hMax) v = hMax + (v - hMax) * 0.22;
    if (v < hMini) v = hMini - (hMini - v) * 0.22;
    setH(v);
  }
  function endDrag(tap) {
    if (!drag) return;
    const d = drag;
    drag = null;
    panel.classList.remove('dragging');
    if (!d.moved) {
      if (tap) go(mode === 'mini' ? 'normal' : mode === 'normal' ? 'open' : 'normal');
      else springTo(target(mode), 0);
      return;
    }
    // position la plus proche de l'endroit où le geste emmène le panneau
    const proj = h + Math.max(-1, Math.min(1, d.v / 1500)) * 160;
    const opts = [['mini', hMini], ['normal', hMin], ['open', hMax]];
    let best = opts[0];
    for (const o of opts) if (Math.abs(o[1] - proj) < Math.abs(best[1] - proj)) best = o;
    // un geste franc passe au moins à la position suivante
    const order = ['mini', 'normal', 'open'];
    const i0 = order.indexOf(mode);
    if (Math.abs(d.v) > 450 && best[0] === mode) {
      const j = Math.max(0, Math.min(2, i0 + (d.v > 0 ? 1 : -1)));
      best = opts[j];
    }
    go(best[0], d.v);
  }

  grab.addEventListener('pointerdown', (e) => {
    grab.setPointerCapture(e.pointerId);
    startDrag(e.clientY);
  });
  grab.addEventListener('pointermove', (e) => moveDrag(e.clientY));
  grab.addEventListener('pointerup', () => endDrag(true));
  grab.addEventListener('pointercancel', () => endDrag(false));
  grab.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(!open); }
  });
  grab.tabIndex = 0;

  // glisser vers le haut depuis le panneau replié (hors curseur et boutons)
  for (const el of [main, mini]) {
    el.addEventListener('touchstart', (e) => {
      if (e.target.closest('button, input, .seg, .trackwrap')) return;
      startDrag(e.touches[0].clientY);
    }, { passive: true });
    el.addEventListener('touchmove', (e) => {
      if (!drag) return;
      e.preventDefault();
      moveDrag(e.touches[0].clientY);
    }, { passive: false });
    el.addEventListener('touchend', () => endDrag(false));
    el.addEventListener('touchcancel', () => endDrag(false));
  }

  // glisser vers le bas depuis le contenu déroulé, quand il est en haut
  let pending = null;
  more.addEventListener('touchstart', (e) => {
    pending = more.scrollTop <= 0 ? e.touches[0].clientY : null;
  }, { passive: true });
  more.addEventListener('touchmove', (e) => {
    const y = e.touches[0].clientY;
    if (!drag && pending !== null) {
      if (y - pending > 6 && more.scrollTop <= 0) startDrag(pending);
      else if (pending - y > 6) pending = null;
    }
    if (drag) {
      e.preventDefault();
      moveDrag(y);
    }
  }, { passive: false });
  more.addEventListener('touchend', () => { pending = null; endDrag(false); });
  more.addEventListener('touchcancel', () => { pending = null; endDrag(false); });

  return { measure, gap, toggle, go, mode: () => mode, normalHeight: () => hMin };
}

// ---------- Contenu détaillé ----------
const BANDS = [
  // [hauteur min, hauteur max, couleur]
  [-90, -18, '#0a0f2a'],
  [-18, -12, '#151d4a'],
  [-12, -6, '#25356e'],
  [-6, -4, '#3d5fb8'],
  [-4, -0.833, '#b8668e'],
  [-0.833, 6, '#ee9a4c'],
  [6, 90, '#5b97dd'],
];
const W = 340, Hc = 150;
let chartRange = { lo: -30, hi: 70 };
const yOf = (alt) => Hc - ((alt - chartRange.lo) / (chartRange.hi - chartRange.lo)) * Hc;

export function renderDetails(d, prev, md) {
  // --- graphique ---
  const top = Math.max(d.maxAlt, md ? md.maxAlt : -90);
  const hi = Math.min(90, Math.max(30, Math.ceil((top + 8) / 10) * 10));
  const lo = Math.max(-90, Math.min(-24, Math.floor((Math.min(...d.alts) - 4) / 10) * 10));
  chartRange = { lo, hi };
  let svg = '';
  for (const [a, b, c] of BANDS) {
    const y0 = yOf(Math.min(hi, b)), y1 = yOf(Math.max(lo, a));
    if (y1 > y0) svg += `<rect x="0" y="${y0.toFixed(1)}" width="${W}" height="${(y1 - y0).toFixed(1)}" fill="${c}" opacity=".75"/>`;
  }
  for (let hgt = 6; hgt < 24; hgt += 6) svg += `<line x1="${(hgt / 24) * W}" y1="0" x2="${(hgt / 24) * W}" y2="${Hc}" stroke="#fff" stroke-opacity=".12" vector-effect="non-scaling-stroke"/>`;
  svg += `<line x1="0" y1="${yOf(0)}" x2="${W}" y2="${yOf(0)}" stroke="#fff" stroke-opacity=".7" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`;
  const pts = [];
  for (let i = 0; i < d.alts.length; i += 2) pts.push(`${((i * d.step) / 1440 * W).toFixed(1)},${yOf(d.alts[i]).toFixed(1)}`);
  if (md) {
    // hauteur de la Lune, en pointillés argentés
    const mp = [];
    for (let i = 0; i < md.alts.length; i++) mp.push(`${((i * md.step) / 1440 * W).toFixed(1)},${yOf(Math.max(lo, md.alts[i])).toFixed(1)}`);
    svg += `<polyline points="${mp.join(' ')}" fill="none" stroke="#cfd8ee" stroke-opacity=".85" stroke-width="1.6" stroke-dasharray="3 4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
  }
  svg += `<polyline points="${pts.join(' ')}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
  document.getElementById('chart').innerHTML = svg;
  const yl = document.getElementById('chartY');
  const lab = (alt, t) => `<span style="top:${((yOf(alt) / Hc) * 100).toFixed(1)}%">${t}</span>`;
  yl.innerHTML = lab(0, 'horizon') + (d.maxAlt > 8 ? lab(d.maxAlt, Math.round(d.maxAlt) + '°') : '') + (lo <= -18 ? lab(-18, '−18°') : '') + '<i id="chartDot"></i>';

  // --- chronologies ---
  const row = (color, label, sub, time, key) =>
    `<div class="r${key ? ' key' : ''}"><i style="background:${color}"></i><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><b>${time}</b></div>`;
  const t = (m) => (m == null ? 'n’a pas lieu' : fmtMin(m));
  const range = (a, b) => (a == null || b == null ? 'n’a pas lieu' : `${fmtMin(a)} → ${fmtMin(b)}`);
  const dir = (az) => (az == null ? '' : `vers ${directionName(az).toLowerCase()} · ${Math.round(az)}°`);

  let morning = '', day = '', evening = '';
  if (d.polarDay) {
    morning = row('#ee9a4c', 'Soleil de minuit', 'Le Soleil ne se couche pas ce jour-là', '24h/24', true);
  } else if (d.polarNight) {
    morning = row('#25356e', 'Nuit polaire', 'Le Soleil ne se lève pas ce jour-là', '—', true);
  }
  if (!d.polarDay) {
    morning +=
      row('#151d4a', 'Aube astronomique', 'Les premières lueurs, invisibles à l’œil', t(d.astroDawn)) +
      row('#25356e', 'Aube nautique', 'L’horizon redevient visible', t(d.nauticalDawn)) +
      row('#b8668e', 'Aube civile', 'Assez clair pour se passer d’éclairage', t(d.civilDawn)) +
      row('#3d5fb8', 'Heure bleue', 'Le ciel prend une teinte bleu profond', range(d.civilDawn, d.blueStartMorning));
  }
  if (!d.polarDay && !d.polarNight) {
    morning +=
      row('#ffc24a', 'Lever du Soleil', dir(d.sunriseAz), t(d.sunrise), true) +
      row('#ee9a4c', 'Heure dorée', 'Lumière chaude et ombres longues', range(d.sunrise, d.goldenEndMorning));
  }

  day += row('#ffe08a', 'Midi solaire', `Soleil au plus haut : ${String((Math.round(d.maxAlt * 10) / 10).toFixed(1)).replace('.', ',')}°`, fmtMin(d.noon), true);
  let diff = '';
  if (prev && !d.polarDay && !d.polarNight && !prev.polarDay && !prev.polarNight) {
    const sec = Math.round((d.dayLength - prev.dayLength) * 60);
    const a = Math.abs(sec);
    const txt = a >= 60 ? `${Math.floor(a / 60)} min ${String(a % 60).padStart(2, '0')} s` : `${a} s`;
    diff = sec === 0 ? 'Identique à la veille' : `${sec > 0 ? '+' : '−'}${txt} par rapport à la veille`;
  }
  day += row('#5b97dd', 'Durée du jour', diff, fmtDuration(d.dayLength));

  if (!d.polarDay && !d.polarNight) {
    evening +=
      row('#ee9a4c', 'Heure dorée', 'Lumière chaude et ombres longues', range(d.goldenStartEvening, d.sunset)) +
      row('#ff8a3d', 'Coucher du Soleil', dir(d.sunsetAz), t(d.sunset), true);
  }
  if (!d.polarDay) {
    evening +=
      row('#3d5fb8', 'Heure bleue', 'Le ciel prend une teinte bleu profond', range(d.blueEndEvening, d.civilDusk)) +
      row('#25356e', 'Fin du crépuscule nautique', 'L’horizon disparaît dans la nuit', t(d.nauticalDusk)) +
      row('#0a0f2a', 'Nuit noire', 'Fin du crépuscule astronomique', t(d.astroDusk));
  } else {
    evening = row('#ee9a4c', 'Pas de coucher', 'Le Soleil reste au-dessus de l’horizon', '—');
  }
  document.getElementById('tlMorning').innerHTML = morning;
  document.getElementById('tlDay').innerHTML = day;
  document.getElementById('tlEvening').innerHTML = evening;
}

export function updateChartDot(d, minutes, alt) {
  const dot = document.getElementById('chartDot');
  if (!dot) return;
  dot.style.left = ((minutes / 1440) * 100).toFixed(2) + '%';
  dot.style.top = ((yOf(alt) / Hc) * 100).toFixed(2) + '%';
}

// ---------- Hauteur de la Lune au fil de la journée (vue Lune) ----------
let mRange = { lo: -30, hi: 60 };
const myOf = (alt) => Hc - ((alt - mRange.lo) / (mRange.hi - mRange.lo)) * Hc;
export function renderMoonChart(md) {
  const amax = Math.max(...md.alts), amin = Math.min(...md.alts);
  const hi = Math.min(90, Math.max(30, Math.ceil((amax + 8) / 10) * 10));
  const lo = Math.max(-90, Math.min(-20, Math.floor((amin - 4) / 10) * 10));
  mRange = { lo, hi };
  let svg = `<defs><linearGradient id="mcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3352"/><stop offset="1" stop-color="#151a2c"/></linearGradient></defs>`;
  svg += `<rect x="0" y="0" width="${W}" height="${myOf(0).toFixed(1)}" fill="url(#mcg)"/>`;
  svg += `<rect x="0" y="${myOf(0).toFixed(1)}" width="${W}" height="${(Hc - myOf(0)).toFixed(1)}" fill="#0b0e18"/>`;
  for (let hgt = 6; hgt < 24; hgt += 6) svg += `<line x1="${(hgt / 24) * W}" y1="0" x2="${(hgt / 24) * W}" y2="${Hc}" stroke="#fff" stroke-opacity=".1" vector-effect="non-scaling-stroke"/>`;
  svg += `<line x1="0" y1="${myOf(0)}" x2="${W}" y2="${myOf(0)}" stroke="#fff" stroke-opacity=".6" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`;
  const pts = [];
  for (let i = 0; i < md.alts.length; i++) pts.push(`${((i * md.step) / 1440 * W).toFixed(1)},${myOf(Math.max(lo, md.alts[i])).toFixed(1)}`);
  // partie visible (au-dessus de l'horizon) mise en valeur
  svg += `<clipPath id="mup"><rect x="0" y="0" width="${W}" height="${myOf(0).toFixed(1)}"/></clipPath>`;
  svg += `<polyline points="${pts.join(' ')}" fill="none" stroke="#8d97b3" stroke-width="1.6" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>`;
  svg += `<polyline points="${pts.join(' ')}" fill="none" stroke="#eef1f8" stroke-width="2.4" stroke-linejoin="round" clip-path="url(#mup)" vector-effect="non-scaling-stroke"/>`;
  document.getElementById('mchart').innerHTML = svg;
  const lab = (alt, t) => `<span style="top:${((myOf(alt) / Hc) * 100).toFixed(1)}%">${t}</span>`;
  document.getElementById('mchartY').innerHTML = lab(0, 'horizon') + (amax > 8 ? lab(amax, Math.round(amax) + '°') : '') + '<i id="mchartDot"></i>';
}
export function updateMoonChartDot(minutes, alt) {
  const dot = document.getElementById('mchartDot');
  if (!dot) return;
  dot.style.left = ((minutes / 1440) * 100).toFixed(2) + '%';
  dot.style.top = ((myOf(Math.max(mRange.lo, alt)) / Hc) * 100).toFixed(2) + '%';
}
