// Les quatre profils : ce qu'ils mettent en avant, les créneaux qu'ils dessinent sur la courbe.
import { I, PI, moonSVG } from './icons.js';
import { hm, num, meters, duration, dayShort, HOUR } from './time.js';
import { interp } from './chart.js';
import { esc } from './ui.js';
import * as A from './astro.js';
import * as T from './tide.js';

// Étiquettes du schéma de l'estran : jamais hors cadre, jamais l'une sur l'autre
function estranLabels(L, W, H) {
  for (const l of L) { l.bw = l.t.length * l.w; l.x = Math.min(W - 4 - l.bw / 2, Math.max(4 + l.bw / 2, l.x)); }
  for (let i = 1; i < L.length; i++) for (let k = 0; k < 6; k++) {
    const hit = L.slice(0, i).find(o => Math.abs(o.x - L[i].x) < (o.bw + L[i].bw) / 2 + 4 && Math.abs(o.y - L[i].y) < 13);
    if (!hit) break;
    L[i].y = hit.y + (hit.y + 26 < H ? 14 : -14);
  }
  return L.map(l => `<text x="${l.x}" y="${l.y}" text-anchor="middle" class="${l.cls}">${l.t}</text>`).join('');
}

export const PROFILES = [
  { id: 'peche', name: 'Pêche à pied', color: '#FF9500', desc: 'Basses mers, coefficients, créneaux de pêche et heure de retour.' },
  { id: 'voile', name: 'Navigation', color: '#0A84FF', desc: 'Hauteur d\'eau à l\'heure près, passage de seuils, règle des douzièmes.' },
  { id: 'surf', name: 'Surf & glisse', color: '#00C7BE', desc: 'Marée montante ou descendante, créneaux selon ton spot.' },
  { id: 'decouverte', name: 'Découverte', color: '#AF52DE', desc: 'Comprendre la marée du jour : Lune, Soleil, vives-eaux.' },
];
export const profileById = id => PROFILES.find(p => p.id === id) || PROFILES[3];

export function coefLabel(c) {
  if (c == null) return '';
  if (c >= 100) return 'Grande marée';
  if (c >= 85) return 'Vives-eaux fortes';
  if (c >= 70) return 'Vives-eaux';
  if (c >= 45) return 'Marée moyenne';
  return 'Mortes-eaux';
}
export const coefClass = c => c >= 100 ? 'c5' : c >= 85 ? 'c4' : c >= 70 ? 'c3' : c >= 45 ? 'c2' : 'c1';

// Pleine/basse mer qui encadrent un instant.
export function around(ex, t) {
  let prev = null, next = null;
  for (const e of ex) { if (e.t <= t) prev = e; else { next = e; break; } }
  return { prev, next };
}
function windows(tl, a, b, pred) {
  const out = []; let s = null;
  for (const p of tl) {
    if (p.t < a || p.t > b) continue;
    const ok = pred(p);
    if (ok && s == null) s = p.t;
    if (!ok && s != null) { out.push([s, p.t]); s = null; }
  }
  if (s != null) out.push([s, b]);
  return out.filter(([x, y]) => y - x >= 10 * 6e4);
}
const coefBar = c => `<span class="coefbar"><i class="${coefClass(c)}" style="width:${Math.max(4, Math.min(100, (c - 20)))}%"></i></span>`;

// ——— Pêche à pied ———
function fishRating(c) {
  if (c >= 100) return ['Exceptionnelle', 5];
  if (c >= 90) return ['Excellente', 4];
  if (c >= 75) return ['Bonne', 3];
  if (c >= 60) return ['Moyenne', 2];
  return ['Faible', 1];
}
const stars = n => `<span class="stars" aria-label="${n} sur 5">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(5 - n)}</span>`;

const peche = {
  bands(x) {
    return x.exDay.filter(e => !e.high).map(e => ({ a: e.t - 2 * HOUR, b: e.t + HOUR, cls: 'b-peche', label: 'Pêche' }));
  },
  render(x) {
    const lows = x.exDay.filter(e => !e.high);
    let h = `<section class="card"><h3>${I.tide} Tes créneaux de pêche</h3>`;
    if (!lows.length) h += '<p class="muted">Pas de basse mer ce jour-là.</p>';
    for (const e of lows) {
      const c = x.coefAt(e.t), [lab, n] = fishRating(c);
      const day = A.sunAltitude(e.t, x.port.lat, x.port.lon) > -2;
      h += `<div class="slot">
        <div class="slot-main"><div class="slot-time">${hm(x.tz, e.t)}</div><div class="slot-sub">Basse mer · ${meters(e.h)}</div></div>
        <div class="slot-rate">${stars(n)}<div class="slot-lab">${lab}${x.port.coef ? ` · coef ${c}` : ''}</div></div>
      </div>
      <div class="slot-bar"><span>Descendre vers ${hm(x.tz, e.t - 2 * HOUR)}</span><b>${I.arrowRight}</b><span class="warnc">Quitter l'estran avant ${hm(x.tz, e.t + HOUR)}</span></div>
      <p class="hint">${day ? `${I.sun} De jour` : `${I.moon} De nuit : lampe frontale indispensable`}${c < 60 ? ' · Petite marée : l\'estran découvre peu.' : c >= 95 ? ' · Grande marée : la mer remonte vite, surveille l\'heure.' : ''}</p>`;
    }
    h += '</section>';
    // Estran
    const r = x.port.ram;
    if (r && lows.length) {
      const bm = Math.min(...lows.map(e => e.h));
      const lo = Math.min(r.pbma, bm) - 0.3, hi = r.bmme + 1.3;
      const W = 320, H = 140, X = v => 20 + (hi - v) / (hi - lo) * (W - 40);
      const slopeY = xx => 24 + (xx - 20) / (W - 40) * (H - 44);
      const lines = [[r.bmme, 'Basse mer de mortes-eaux'], [r.bmve, 'Basse mer de vives-eaux']];
      const wx = X(bm);
      h += `<section class="card"><h3>${I.ruler} Jusqu'où la mer se retire</h3>
      <p class="muted">La plage vue en coupe : plus la basse mer est basse, plus l'estran se découvre.</p>
      <svg class="estran" viewBox="0 0 ${W} ${H}" role="img" aria-label="Coupe de l'estran">
        <defs><linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9D7B3"/><stop offset="1" stop-color="#C9AE7C"/></linearGradient></defs>
        <path d="M0,${slopeY(0)} L${W},${slopeY(W)} L${W},${H} L0,${H}Z" fill="url(#sand)"/>
        <path d="M${wx},${slopeY(wx)} L${W},${slopeY(wx)} L${W},${slopeY(W)}Z" class="sea"/>
        <line x1="${wx}" x2="${W}" y1="${slopeY(wx)}" y2="${slopeY(wx)}" class="seal"/>
        ${lines.map(([v]) => `<line x1="${X(v)}" x2="${X(v)}" y1="${slopeY(X(v)) - 5}" y2="${slopeY(X(v)) + 5}" class="mk"/>`).join('')}
        <circle cx="${wx}" cy="${slopeY(wx)}" r="5.5" class="today"/>
        ${estranLabels([
          { x: wx, y: slopeY(wx) - 11, t: `Aujourd'hui : ${num(bm)} m`, cls: 'todayl', w: 7 },
          { x: X(r.bmme), y: slopeY(X(r.bmme)) - 11, t: lines[0][1], cls: 'mkl', w: 5.3 },
          { x: X(r.bmve), y: slopeY(X(r.bmve)) + 19, t: lines[1][1], cls: 'mkl', w: 5.3 },
        ], W, H)}
      </svg></section>`;
    }
    // Meilleures dates
    const best = x.upcoming(30).filter(e => !e.high && A.sunAltitude(e.t, x.port.lat, x.port.lon) > 0 && x.coefAt(e.t) >= 85).slice(0, 8);
    h += `<section class="card"><h3>${I.calendar} Les meilleures basses mers de jour</h3><p class="muted">Sur les 30 prochains jours, ${x.port.coef ? 'coefficient 85 ou plus' : 'les plus fortes marées du port'}.</p>`;
    h += best.length ? `<div class="list">${best.map(e => { const c = x.coefAt(e.t); return `<button class="row press" data-goto="${e.t}"><span class="row-d">${dayShort(x.tz, e.t)}</span><span class="row-t">${hm(x.tz, e.t)}</span><span class="pill ${coefClass(c)}">${x.port.coef ? c : coefLabel(c).split(' ')[0]}</span>${coefBar(c)}<span class="row-h">${num(e.h)} m</span></button>`; }).join('')}</div>` : '<p class="muted">Aucune grande basse mer de jour dans les 30 prochains jours.</p>';
    h += '</section>';
    h += `<p class="safety">${I.warn}<span>Sur l'estran, renseigne-toi sur les zones dangereuses (vasières, chenaux qui se remplissent en premier) et respecte les tailles minimales de capture.</span></p>`;
    return h;
  },
};

// ——— Navigation ———
const voile = {
  need: x => x.st.voile.draft + x.st.voile.pilot - x.st.voile.sonde,
  threshold(x) { return this.need(x); },
  bands(x) {
    const need = this.need(x);
    return windows(x.tl, x.day, x.end, p => p.h >= need).map(([a, b]) => ({ a, b, cls: 'b-voile', label: 'Passage' }));
  },
  render(x) {
    const v = x.st.voile, need = this.need(x);
    const w = windows(x.tl, x.day, x.end, p => p.h >= need);
    const hCur = interp(x.tl, x.cursor);
    let h = `<section class="card"><h3>${PI.voile} Passer un seuil</h3>
      <div class="inputs">
        <label for="v-draft">Tirant d'eau (m)<input id="v-draft" type="number" inputmode="decimal" step="0.1" min="0" value="${v.draft}"></label>
        <label for="v-pilot">Pied de pilote (m)<input id="v-pilot" type="number" inputmode="decimal" step="0.1" min="0" value="${v.pilot}"></label>
        <label for="v-sonde">Sonde (m)<input id="v-sonde" type="number" inputmode="decimal" step="0.1" value="${v.sonde}"></label>
      </div>
      <p class="hint">Sonde négative si le fond découvre (sonde soulignée sur la carte).</p>
      <div class="result"><div><span class="muted">Hauteur de marée nécessaire</span><b>${meters(need)}</b></div></div>
      ${w.length ? `<div class="wins">${w.map(([a, b]) => `<div class="win ok">${I.check}<span>Passage possible de <b>${hm(x.tz, a)}</b> à <b>${b >= x.end ? 'minuit' : hm(x.tz, b)}</b></span></div>`).join('')}</div>` : `<div class="win no">${I.warn}<span>Pas assez d'eau ce jour-là pour ce passage.</span></div>`}
      <p class="hint">À ${hm(x.tz, x.cursor)} : ${meters(hCur)} de marée, donc ${meters(hCur + v.sonde)} d'eau sur le seuil et ${meters(hCur + v.sonde - v.draft)} sous la quille.</p>
    </section>`;
    // Douzièmes
    const { prev, next } = around(x.ex, x.cursor);
    if (prev && next) {
      const D = next.t - prev.t, R = next.h - prev.h, rule = [1, 3, 6, 9, 11, 12];
      const up = R > 0;
      h += `<section class="card"><h3>${I.ruler} Règle des douzièmes</h3>
      <p class="muted">Marée ${up ? 'montante' : 'descendante'} de ${hm(x.tz, prev.t)} à ${hm(x.tz, next.t)} · marnage ${meters(Math.abs(R))} · ${duration(D)}</p>
      <div class="twelfths">${rule.map((k, i) => {
        const t = prev.t + (i + 1) * D / 6, real = interp(x.tl, t), est = prev.h + R * k / 12, step = [1, 2, 3, 3, 2, 1][i];
        return `<div class="tw"><span class="tw-h">${hm(x.tz, t)}</span><span class="tw-bar"><i style="width:${step / 3 * 100}%"></i></span><span class="tw-k">${step}/12</span><span class="tw-v">${num(real)} m</span><span class="tw-e">règle ${num(est)}</span></div>`;
      }).join('')}</div>
      <p class="hint">La mer ${up ? 'monte' : 'descend'} lentement au début et à la fin, vite au milieu : 1, 2, 3, 3, 2, 1 douzièmes du marnage par heure de marée. La colonne de droite compare la règle au calcul exact.</p></section>`;
    }
    // Heure par heure
    h += `<section class="card"><h3>${I.clock} Heure par heure</h3><div class="hours">`;
    for (let k = 0; k < 24; k++) {
      const t = x.day + k * HOUR, hh = interp(x.tl, t), d = interp(x.tl, t + HOUR / 2) - interp(x.tl, t - HOUR / 2);
      h += `<div class="hr${hh >= need ? ' ok' : ''}"><span>${k}h</span><b>${num(hh, 1)}</b><i class="${d > 0.03 ? 'u' : d < -0.03 ? 'd' : 'e'}">${d > 0.03 ? I.up : d < -0.03 ? I.down : '·'}</i></div>`;
    }
    h += '</div><p class="hint">Hauteurs en mètres au-dessus du zéro des cartes. En surbrillance : assez d\'eau pour ton passage.</p></section>';
    return h;
  },
  bind(root, x, rerender) {
    for (const [id, k] of [['v-draft', 'draft'], ['v-pilot', 'pilot'], ['v-sonde', 'sonde']]) {
      const el = root.querySelector('#' + id);
      el?.addEventListener('change', () => { const v = parseFloat(el.value.replace(',', '.')); if (!isNaN(v)) { x.st.voile[k] = v; x.save(); rerender(); } });
    }
  },
};

// ——— Surf ———
const PH = [
  ['basse', 'Basse'],
  ['montante', 'Montante'],
  ['haute', 'Haute'],
  ['descendante', 'Descendante'],
];
export function phaseAt(x, t) {
  const { prev, next } = around(x.ex, t);
  if (!prev || !next) return 'montante';
  const lo = Math.min(prev.h, next.h), hi = Math.max(prev.h, next.h), h = interp(x.tl, t);
  const f = (h - lo) / (hi - lo || 1);
  if (f < 0.25) return 'basse';
  if (f > 0.75) return 'haute';
  return next.high ? 'montante' : 'descendante';
}
function phaseSegments(x) {
  const segs = [];
  for (let t = x.day; t < x.end; t += 10 * 6e4) {
    const p = phaseAt(x, t);
    if (segs.length && segs.at(-1).p === p) segs.at(-1).b = t + 10 * 6e4; else segs.push({ p, a: t, b: t + 10 * 6e4 });
  }
  return segs;
}
const surf = {
  bands(x) {
    return phaseSegments(x).filter(s => x.st.surf.includes(s.p)).map(s => ({ a: s.a, b: s.b, cls: 'b-surf', label: PH.find(p => p[0] === s.p)[1] }));
  },
  render(x) {
    const segs = phaseSegments(x), D = x.end - x.day;
    const sel = x.st.surf;
    const nextWin = segs.find(s => sel.includes(s.p) && s.b > Math.max(x.now, x.day));
    const t = x.cursor, h0 = interp(x.tl, t - HOUR / 2), h1 = interp(x.tl, t + HOUR / 2), rate = (h1 - h0) * 100;
    const speed = Math.abs(rate) < 12 ? 'L\'eau bouge à peine : c\'est l\'étale.' : Math.abs(rate) < 45 ? 'La marée bouge doucement.' : Math.abs(rate) < 90 ? 'La marée bouge vite : les conditions changent d\'heure en heure.' : 'La marée bouge très vite : le spot peut changer en quelques dizaines de minutes.';
    let h = `<section class="card"><h3>${PI.surf} Ton spot marche à…</h3>
      <div class="chips" role="group" aria-label="Phases de marée préférées">${PH.map(([id, l]) => `<button class="chip press ph-${id}${sel.includes(id) ? ' on' : ''}" data-phase="${id}" aria-pressed="${sel.includes(id)}">${l}</button>`).join('')}</div>
      <div class="phasebar">${segs.map(s => `<i class="ph-${s.p}${sel.includes(s.p) ? ' on' : ''}" style="width:${(s.b - s.a) / D * 100}%" title="${s.p}"></i>`).join('')}</div>
      <div class="phaseticks"><span>0h</span><span>6h</span><span>12h</span><span>18h</span><span>24h</span></div>
      ${nextWin ? `<div class="win ok">${I.check}<span>${nextWin.a <= x.now && x.now < nextWin.b ? 'En ce moment' : 'Prochain créneau'} : <b>${hm(x.tz, nextWin.a)} → ${nextWin.b >= x.end ? 'minuit' : hm(x.tz, nextWin.b)}</b> (marée ${PH.find(p => p[0] === nextWin.p)[1].toLowerCase()})</span></div>` : `<div class="win no">${I.info}<span>${sel.length ? 'Plus de créneau ce jour-là pour ces phases de marée. Regarde le jour suivant.' : 'Choisis au moins une phase pour voir tes créneaux.'}</span></div>`}
    </section>
    <section class="card"><h3>${I.tide} Vitesse de la marée à ${hm(x.tz, t)}</h3>
      <div class="big-rate"><b>${rate >= 0 ? '+' : '−'}${Math.abs(Math.round(rate))}</b><span>cm par heure</span><em class="${rate >= 0 ? 'u' : 'd'}">${rate >= 0 ? I.up + ' Monte' : I.down + ' Descend'}</em></div>
      <p class="muted">${speed}</p>
      <p class="hint">${x.port.coef ? `Coefficient du jour : ${x.coefDay} (${coefLabel(x.coefDay).toLowerCase()}). ` : `Marée du jour : ${coefLabel(x.coefDay).toLowerCase()}. `}${x.coefDay >= 85 ? 'Avec une grande marée, la hauteur d\'eau sur les bancs change beaucoup : un spot peut s\'allumer puis s\'éteindre.' : x.coefDay < 45 ? 'Petite marée : la hauteur change peu, les conditions restent stables plus longtemps.' : 'Marée moyenne : elle joue, sans excès.'}</p>
    </section>
    <p class="safety">${I.info}<span>La houle et le vent ne sont pas pris en compte : seule la marée l'est.</span></p>`;
    return h;
  },
  bind(root, x, rerender) {
    root.querySelectorAll('[data-phase]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.phase, s = x.st.surf;
      x.st.surf = s.includes(id) ? s.filter(v => v !== id) : [...s, id];
      x.save(); rerender();
    }));
  },
};

// ——— Découverte ———
export function configDiagram(elong, size = 300) {
  // Soleil à gauche (hors cadre), Terre au centre, Lune sur son orbite ; renflements de la mer.
  const c = size / 2, R = size * 0.34, er = size * 0.1;
  const a = (180 - elong) * Math.PI / 180;   // Soleil à gauche (angle 180°)
  const mx = c + R * Math.cos(a), my = c - R * Math.sin(a);
  const k = (1 + Math.cos(2 * elong * Math.PI / 180)) / 2; // 1 aligné, 0 quadrature
  const moonB = er * (0.28 + 0.12 * k), sunB = er * 0.16;
  const ang = -Math.atan2(my - c, mx - c) * 180 / Math.PI;
  return `<svg viewBox="0 0 ${size} ${size}" class="diagram" role="img" aria-label="Position du Soleil, de la Terre et de la Lune">
    <defs><radialGradient id="sunG"><stop offset="0" stop-color="#FFF4D6"/><stop offset=".5" stop-color="#FFC76B"/><stop offset="1" stop-color="#FF7A59" stop-opacity="0"/></radialGradient></defs>
    <circle cx="${size * 0.07}" cy="${c}" r="${size * 0.07}" fill="url(#sunG)" transform="scale(1)"/>
    <circle cx="${size * 0.07}" cy="${c}" r="${size * 0.035}" fill="#FFE6A8"/>
    ${[-0.12, 0, 0.12].map(y => `<line x1="${size * 0.16}" x2="${size * 0.32}" y1="${c + size * y}" y2="${c + size * y}" class="ray"/>`).join('')}
    <circle cx="${c}" cy="${c}" r="${R}" class="orbit"/>
    <ellipse cx="${c}" cy="${c}" rx="${er + moonB}" ry="${er + 1}" transform="rotate(${-ang} ${c} ${c})" class="bulge m"/>
    <ellipse cx="${c}" cy="${c}" rx="${er + sunB}" ry="${er + 1}" class="bulge s"/>
    <circle cx="${c}" cy="${c}" r="${er}" class="earth"/>
    <g transform="translate(${mx - 13} ${my - 13})">${moonSVG(elong, 26)}</g>
    <text x="${size * 0.07}" y="${c + size * 0.13}" text-anchor="middle" class="dlab">Soleil</text><text x="${c}" y="${c + er + 18}" text-anchor="middle" class="dlab">Terre</text>
    <text x="${mx}" y="${my + (my > c ? 28 : -18)}" text-anchor="middle" class="dlab">Lune</text>
  </svg>`;
}
const decouverte = {
  bands() { return []; },
  render(x) {
    const c = x.coefDay, e = A.elongation(x.cursor), ph = A.phaseName(x.cursor);
    const aligned = Math.abs(Math.cos(e * Math.PI / 180)) > 0.7;
    const kind = c >= 70 ? 'une marée de <b>vives-eaux</b>' : c < 45 ? 'une marée de <b>mortes-eaux</b>' : 'une <b>marée moyenne</b>';
    const hi = x.exDay.filter(v => v.high), lo = x.exDay.filter(v => !v.high);
    const maxH = hi.length ? Math.max(...hi.map(v => v.h)) : null, minH = lo.length ? Math.min(...lo.map(v => v.h)) : null;
    const phases = A.nextPhases(x.cursor, 2);
    let h = `<section class="card story"><h3>${PI.decouverte} La marée du jour, expliquée</h3>
      <div class="story-grid">${configDiagram(e, 260)}
      <div><p class="lead">C'est ${kind}${x.port.coef ? `, coefficient <b>${c}</b>` : ''}.</p>
      <p>${ph} : la Lune et le Soleil sont ${aligned ? '<b>presque alignés</b> avec la Terre. Leurs attractions s\'additionnent, la mer monte haut et descend bas.' : '<b>à angle droit</b> vus de la Terre. Leurs attractions se contrarient, la mer bouge peu.'}</p>
      ${maxH != null && minH != null ? `<p>À ${esc(x.port.name)}, la mer monte jusqu'à <b>${meters(maxH)}</b> et descend jusqu'à <b>${meters(minH)}</b> : <b>${meters(maxH - minH)}</b> d'écart.</p>` : ''}
      <p class="muted">Prochaines phases : ${phases.map(p => `${p.name.toLowerCase()} le ${dayShort(x.tz, p.t)}`).join(', ')}. Les grandes marées arrivent environ un jour et demi après la nouvelle et la pleine lune.</p></div></div>
      <button class="btn press" data-tab="comprendre">Tout comprendre sur les marées ${I.arrowRight}</button>
    </section>
    <section class="card"><h3>${I.info} Le saviez-vous ?</h3><p>${x.fact}</p></section>`;
    return h;
  },
};

export const MODULES = { peche, voile, surf, decouverte };
export const FACTS = [
  'La baie du Mont-Saint-Michel connaît l\'un des plus grands marnages d\'Europe : jusqu\'à 14 mètres entre la pleine et la basse mer.',
  'Il y a en général deux marées par jour, car la mer forme deux renflements : un du côté de la Lune, l\'autre du côté opposé.',
  'La marée arrive environ 50 minutes plus tard chaque jour, le temps que la Lune revienne au-dessus du même endroit.',
  'Au Havre, la pleine mer dure longtemps : c\'est la « tenue du plein », due à la forme de la Manche et à l\'estuaire de la Seine.',
  'Le coefficient de marée a été inventé par Pierre-Simon de Laplace. Il va de 20 (très petite marée) à 120 (la plus grande possible).',
  'Le Soleil agit aussi sur la mer, mais deux fois moins que la Lune, parce qu\'il est beaucoup plus loin.',
  'Les plus grandes marées de l\'année tombent autour des équinoxes, en mars et en septembre.',
  'Une forte dépression peut faire monter la mer : 1 hectopascal de moins, c\'est environ 1 centimètre d\'eau en plus.',
];
