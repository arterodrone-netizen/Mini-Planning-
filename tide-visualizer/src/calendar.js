// Calendrier des coefficients : le mois en un coup d'œil, les grandes marées à venir.
import { esc } from './ui.js';
import { I, moonSVG } from './icons.js';
import { parts, localToUtc, monthYear, dayShort, hm, HOUR } from './time.js';
import { coefClass, coefLabel } from './profiles.js';
import * as A from './astro.js';
import * as T from './tide.js';

export function renderCalendar(root, app) {
  const tz = app.port.tz;
  const p = parts(tz, app.calMonth);
  const m0 = localToUtc(tz, p.y, p.m, 1), m1 = localToUtc(tz, p.y, p.m + 1, 1);
  const coefs = T.coefficients(new Date(m0), new Date(m1)).filter(c => c.t >= m0 - 6 * HOUR && c.t < m1 + 6 * HOUR);
  const days = [];
  for (let d = 1; ; d++) {
    const a = localToUtc(tz, p.y, p.m, d); if (a >= m1) break;
    const b = localToUtc(tz, p.y, p.m, d + 1);
    const cs = coefs.filter(c => c.t >= a && c.t < b).map(c => c.c);
    days.push({ a, d, max: cs.length ? Math.max(...cs) : null, cs });
  }
  const phases = A.phasesBetween(m0, m1).filter(ph => ph.k === 0 || ph.k === 2);
  const today = app.now;
  const firstWd = (new Date(days[0].a + 12 * HOUR).getUTCDay() + 6) % 7;
  // Courbe des coefficients du mois
  const W = Math.max(280, (root.clientWidth || 360) - 60), H = 170, ml = 28, mr = 8, mt = 30, mb = 22;
  const X = t => ml + (t - m0) / (m1 - m0) * (W - ml - mr), Y = c => mt + (1 - (c - 20) / 100) * (H - mt - mb);
  const line = coefs.map((c, i) => `${i ? 'L' : 'M'}${X(c.t).toFixed(1)},${Y(c.c).toFixed(1)}`).join('');
  const chart = `<svg class="coefchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Coefficients du mois">
    <rect x="${ml}" y="${Y(120)}" width="${W - ml - mr}" height="${Y(100) - Y(120)}" class="zone-gm"/>
    ${[20, 45, 70, 100, 120].map(c => `<line x1="${ml}" x2="${W - mr}" y1="${Y(c)}" y2="${Y(c)}" class="grid"/><text x="${ml - 5}" y="${Y(c) + 4}" text-anchor="end" class="ylab">${c}</text>`).join('')}
    <path d="${line}L${X(coefs.at(-1).t)},${Y(20)}L${X(coefs[0].t)},${Y(20)}Z" class="coef-area"/>
    <path d="${line}" class="coef-line"/>
    ${today >= m0 && today < m1 ? `<line x1="${X(today)}" x2="${X(today)}" y1="${mt - 6}" y2="${H - mb}" class="nowline"/>` : ''}
    ${days.filter(d => d.d % 5 === 0 || d.d === 1).map(d => `<text x="${X(d.a + 12 * HOUR)}" y="${H - 6}" text-anchor="middle" class="xlab">${d.d}</text>`).join('')}
  </svg>
  <div class="phase-row">${phases.map(ph => `<span style="left:${(ph.t - m0) / (m1 - m0) * 100}%">${moonSVG(ph.k === 0 ? 0 : 180, 20)}</span>`).join('')}</div>`;
  const cells = Array(firstWd).fill('<div class="cal-empty"></div>').join('') + days.map(d => {
    const ph = phases.find(x => x.t >= d.a && x.t < d.a + 24 * HOUR);
    const isToday = today >= d.a && today < d.a + 24 * HOUR, sel = app.day === d.a;
    return `<button class="cal-day press ${d.max != null ? coefClass(d.max) : ''}${isToday ? ' today' : ''}${sel ? ' sel' : ''}" data-day="${d.a}" aria-label="${dayShort(tz, d.a)}, coefficient ${d.max ?? ''}">
      <span class="cd-n">${d.d}${ph ? moonSVG(ph.k === 0 ? 0 : 180, 10) : ''}</span><span class="cd-c">${d.max ?? '–'}</span></button>`;
  }).join('');
  // Grandes marées à venir (12 mois)
  const big = app.bigTides();
  root.innerHTML = `
  <div class="view-head"><h1>Calendrier</h1><p class="muted">Coefficients calculés pour Brest, valables de Dunkerque à Saint-Jean-de-Luz.${app.port.coef ? '' : ` Ils ne s'appliquent pas à ${esc(app.port.name)} : en Méditerranée et outre-mer, la marée suit son propre rythme.`}</p></div>
  <section class="card">
    <div class="month-nav"><button class="icon-btn press" data-month="-1" aria-label="Mois précédent">${I.chevronLeft}</button><h2>${monthYear(tz, m0 + 5 * 864e5)}</h2><button class="icon-btn press" data-month="1" aria-label="Mois suivant">${I.chevronRight}</button></div>
    <div class="coefwrap">${chart}</div>
    <div class="legend"><span><i class="c1"></i>Mortes-eaux</span><span><i class="c2"></i>Moyenne</span><span><i class="c3"></i>Vives-eaux</span><span><i class="c4"></i>Fortes</span><span><i class="c5"></i>Grande marée</span></div>
  </section>
  <section class="card">
    <div class="cal-head">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => `<span>${d}</span>`).join('')}</div>
    <div class="cal-grid">${cells}</div>
    <p class="hint">Chaque case montre le plus fort coefficient du jour. Touche un jour pour voir sa marée.</p>
  </section>
  <section class="card"><h3>${I.star} Grandes marées à venir</h3><p class="muted">Coefficient de 100 ou plus, sur les 12 prochains mois.</p>
    <div class="list">${big.length ? big.map(g => `<button class="row press" data-goto="${g.t}"><span class="row-d">${dayShort(tz, g.t)}</span><span class="row-t">PM ${hm(tz, g.t)} à Brest</span><span class="pill c5">${g.c}</span></button>`).join('') : '<p class="muted">Aucune.</p>'}</div>
  </section>`;
}
