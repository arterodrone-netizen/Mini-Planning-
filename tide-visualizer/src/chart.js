// Courbe de marée interactive (SVG) : nuit, créneaux, ligne de hauteur, curseur à faire glisser.
import { hm, num, parts, HOUR } from './time.js';
import { reduced } from './ui.js';

export function interp(tl, t) {
  if (!tl.length) return 0;
  if (t <= tl[0].t) return tl[0].h;
  const step = tl[1].t - tl[0].t;
  const i = Math.min(tl.length - 2, Math.floor((t - tl[0].t) / step));
  const a = tl[i], b = tl[i + 1];
  return a.h + (b.h - a.h) * Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t)));
}

export function tideChart(svg, o) {
  const W = svg.clientWidth || 340, Hh = svg.clientHeight || 240;
  const m = { l: 30, r: 8, t: o.bands?.length ? 34 : 24, b: 26 };
  const iw = W - m.l - m.r, ih = Hh - m.t - m.b;
  const X = t => m.l + (t - o.start) / (o.end - o.start) * iw;
  const Y = h => m.t + (1 - (h - o.ymin) / (o.ymax - o.ymin)) * ih;
  const pts = o.tl.filter(p => p.t >= o.start - 6e5 && p.t <= o.end + 6e5);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)},${Y(p.h).toFixed(1)}`).join('');
  const area = `${line}L${X(pts.at(-1).t).toFixed(1)},${Y(o.ymin)}L${X(pts[0].t).toFixed(1)},${Y(o.ymin)}Z`;
  let g = '';
  // Nuit
  const nights = [];
  if (o.sun?.rise) nights.push([o.start, o.sun.rise]);
  if (o.sun?.set) nights.push([o.sun.set, o.end]);
  if (!o.sun?.rise && !o.sun?.set && o.sun?.polarNight) nights.push([o.start, o.end]);
  for (const [a, b] of nights) g += `<rect class="night" x="${X(a)}" y="${m.t - 8}" width="${Math.max(0, X(b) - X(a))}" height="${ih + 8}" rx="8"/>`;
  // Grille des hauteurs
  const span = o.ymax - o.ymin, px = ih / span;
  const stepH = [0.1, 0.2, 0.5, 1, 2, 4, 5].find(v => v * px >= 26) || 5;
  for (let h = Math.ceil(o.ymin / stepH) * stepH; h <= o.ymax + 1e-9; h += stepH) {
    const lab = stepH < 1 ? (Math.round(h * 10) / 10).toFixed(1).replace('.', ',') : Math.round(h);
    g += `<line class="grid" x1="${m.l}" x2="${W - m.r}" y1="${Y(h)}" y2="${Y(h)}"/><text class="ylab" x="${m.l - 7}" y="${Y(h) + 4}" text-anchor="end">${lab}</text>`;
  }
  g += `<text class="ylab unit" x="${m.l - 7}" y="${m.t - 10}" text-anchor="end">m</text>`;
  // Heures (pas de 6 h si le graphique est étroit)
  const hs = iw < 300 ? 6 : 3;
  for (let k = 0; k <= 24; k += 3) {
    const t = o.start + k * HOUR;
    if (t > o.end) break;
    const x = X(t);
    g += `<line class="grid v" x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t + ih}"/>`;
    if (k < 24 && k % hs === 0) g += `<text class="xlab" x="${x + (k === 0 ? 2 : 0)}" y="${Hh - 7}" text-anchor="${k === 0 ? 'start' : 'middle'}">${k}h</text>`;
  }
  // Créneaux (bandes du profil)
  for (const b of o.bands || []) {
    const a = Math.max(b.a, o.start), z = Math.min(b.b, o.end);
    if (z <= a) continue;
    g += `<rect class="band-fill ${b.cls || ''}" x="${X(a)}" y="${m.t}" width="${X(z) - X(a)}" height="${ih}"/>`;
    g += `<rect class="band ${b.cls || ''}" x="${X(a)}" y="${m.t - 22}" width="${Math.max(4, X(z) - X(a))}" height="7" rx="3.5"/>`;
    if (b.label && X(z) - X(a) > 40) g += `<text class="band-lab" x="${(X(a) + X(z)) / 2}" y="${m.t - 26}" text-anchor="middle">${b.label}</text>`;
  }
  g += `<path class="area" d="${area}"/>`;
  // Ligne de hauteur choisie
  if (o.threshold != null && o.threshold > o.ymin && o.threshold < o.ymax) {
    const y = Y(o.threshold);
    g += `<line class="thr" x1="${m.l}" x2="${W - m.r}" y1="${y}" y2="${y}"/><text class="thr-lab" x="${m.l + 4}" y="${y - 5}" text-anchor="start">${num(o.threshold)} m</text>`;
  }
  g += `<path class="curve" d="${line}" pathLength="1000"/>`;
  // Pleines et basses mers : étiquette dans le graphique, du côté où il y a la place, sans toucher le point
  for (const e of o.ex) {
    if (e.t < o.start || e.t > o.end) continue;
    const x = X(e.t), y = Y(e.h);
    const tx = Math.min(W - m.r - 24, Math.max(m.l + 24, x));
    const LH = 24, gap = 9; // hauteur des deux lignes, écart au point
    const roomUp = y - gap - LH >= m.t - 2, roomDn = y + gap + LH <= m.t + ih + 2;
    const above = e.high ? (roomUp || !roomDn) : (!roomDn && roomUp);
    const top = above ? y - gap - LH : y + gap; // haut du bloc texte
    g += `<circle class="ext ${e.high ? 'hi' : 'lo'}" cx="${x}" cy="${y}" r="4.5"/>`;
    g += `<text class="ext-lab" x="${tx}" y="${top + 10}" text-anchor="middle"><tspan class="ext-t">${hm(o.tz, e.t)}</tspan><tspan class="ext-h" x="${tx}" dy="12">${num(e.h)} m</tspan></text>`;
  }
  // Maintenant
  if (o.now >= o.start && o.now <= o.end) {
    const x = X(o.now);
    g += `<line class="nowline" x1="${x}" x2="${x}" y1="${m.t - 4}" y2="${m.t + ih}"/><circle class="nowdot" cx="${x}" cy="${Y(interp(o.tl, o.now))}" r="5.5"/>`;
  }
  g += `<g class="cursor" opacity="0"><line class="cur-line" y1="${m.t - 4}" y2="${m.t + ih}"/><circle class="cur-dot" r="7"/><g class="cur-bub"><rect rx="9" height="24" y="${m.t - 32}"/><text y="${m.t - 15.5}" text-anchor="middle"></text></g></g>`;
  g += `<rect class="hit" x="${m.l}" y="0" width="${iw}" height="${Hh}" fill="transparent"/>`;
  svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`);
  svg.innerHTML = g;

  if (o.animate && !reduced()) {
    svg.querySelector('.curve').animate([{ strokeDashoffset: 1000 }, { strokeDashoffset: 0 }], { duration: 900, easing: 'cubic-bezier(.4,.1,.2,1)' });
    svg.querySelector('.curve').style.strokeDasharray = '1000';
    svg.querySelector('.area').animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.2,.9,.25,1)' });
  }

  const cur = svg.querySelector('.cursor');
  const setCursor = t => {
    if (t == null || t < o.start || t > o.end) { cur.setAttribute('opacity', 0); return; }
    const x = X(t), h = interp(o.tl, t);
    cur.setAttribute('opacity', 1);
    cur.querySelector('.cur-line').setAttribute('x1', x); cur.querySelector('.cur-line').setAttribute('x2', x);
    const d = cur.querySelector('.cur-dot'); d.setAttribute('cx', x); d.setAttribute('cy', Y(h));
    const txt = cur.querySelector('text'); txt.textContent = `${hm(o.tz, t)} · ${num(h)} m`;
    const bw = 98, bx = Math.min(W - m.r - bw, Math.max(m.l, x - bw / 2));
    const r = cur.querySelector('rect'); r.setAttribute('x', bx); r.setAttribute('width', bw);
    txt.setAttribute('x', bx + bw / 2);
  };
  setCursor(o.cursor);
  const hit = svg.querySelector('.hit');
  const toT = e => {
    const r = svg.getBoundingClientRect();
    const x = (e.clientX - r.left) * W / r.width;
    let t = o.start + (x - m.l) / iw * (o.end - o.start);
    t = Math.round(t / 6e4) * 6e4;
    return Math.max(o.start, Math.min(o.end - 6e4, t));
  };
  let drag = false;
  hit.addEventListener('pointerdown', e => { drag = true; hit.setPointerCapture(e.pointerId); const t = toT(e); setCursor(t); o.onScrub?.(t, true); });
  hit.addEventListener('pointermove', e => { if (!drag) return; const t = toT(e); setCursor(t); o.onScrub?.(t, false); });
  const end = () => { if (drag) { drag = false; o.onScrubEnd?.(); } };
  hit.addEventListener('pointerup', end); hit.addEventListener('pointercancel', end);
  return { setCursor };
}

// Petite courbe (liste des ports).
export function sparkline(tl, w = 96, h = 30, nowT) {
  const min = Math.min(...tl.map(p => p.h)), max = Math.max(...tl.map(p => p.h));
  const X = t => (t - tl[0].t) / (tl.at(-1).t - tl[0].t) * w;
  const Y = v => 3 + (1 - (v - min) / (max - min || 1)) * (h - 6);
  const d = tl.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)},${Y(p.h).toFixed(1)}`).join('');
  const nx = nowT != null ? X(nowT) : null;
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path d="${d}L${w},${h}L0,${h}Z" class="sp-a"/><path d="${d}" class="sp-l"/>${nx != null ? `<circle cx="${nx}" cy="${Y(interp(tl, nowT))}" r="3" class="sp-d"/>` : ''}</svg>`;
}
