// Petits dessins propres à l'appli (à la place des emojis du système) :
// traits blancs, avec seulement quelques touches de couleur.
const GOLD = '#ffc95a', PINK = '#ff9db8', ORANGE = '#ff9548', MOONBLUE = '#a9c4ff', SILVER = '#eef1f8';
const svg = (body, vb = '0 0 24 24') => `<svg class="ic" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const crescent = (cx, cy, r) => {
  // croissant : bord extérieur à gauche, creux à droite
  const ax = cx + r * 0.3, ay = cy - r * 0.954, by = cy + r * 0.954;
  return `<path d="M${ax.toFixed(2)} ${ay.toFixed(2)}A${r} ${r} 0 1 0 ${ax.toFixed(2)} ${by.toFixed(2)}A${(r * 0.78).toFixed(2)} ${(r * 0.98).toFixed(2)} 0 0 1 ${ax.toFixed(2)} ${ay.toFixed(2)}Z" fill="${SILVER}" stroke="${MOONBLUE}" stroke-opacity=".6" stroke-width="1"/>`;
};
const arrow = (x, y, up, tip) => up
  ? `<path d="M${x} ${y + 6}V${y}"/><path d="M${x - 2.6} ${y + 2.4}L${x} ${y - 0.2}L${x + 2.6} ${y + 2.4}" stroke="${tip}"/>`
  : `<path d="M${x} ${y - 6}V${y}"/><path d="M${x - 2.6} ${y - 2.4}L${x} ${y + 0.2}L${x + 2.6} ${y - 2.4}" stroke="${tip}"/>`;
const rays = (cx, cy, r1, r2, n = 8) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    d += `M${(cx + Math.cos(a) * r1).toFixed(2)} ${(cy + Math.sin(a) * r1).toFixed(2)}L${(cx + Math.cos(a) * r2).toFixed(2)} ${(cy + Math.sin(a) * r2).toFixed(2)}`;
  }
  return `<path d="${d}"/>`;
};

export const ICONS = {
  // Soleil : contour blanc, cœur doré
  sun: svg(`<circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="2.2" fill="${GOLD}" stroke="none"/>${rays(12, 12, 6.8, 9.6)}`),
  // le matin : demi-soleil, horizon rose, flèche vers le haut
  sunrise: svg(`<path d="M6.8 17a5.2 5.2 0 0 1 10.4 0"/><path d="M2.5 17h19" stroke="${PINK}"/><path d="M4.5 20.5h15" stroke-opacity=".45"/>${arrow(12, 3.2, true, GOLD)}`),
  // le soir : demi-soleil, horizon orangé, flèche vers le bas
  sunset: svg(`<path d="M6.8 17a5.2 5.2 0 0 1 10.4 0"/><path d="M2.5 17h19" stroke="${ORANGE}"/><path d="M4.5 20.5h15" stroke-opacity=".45"/>${arrow(12, 9.4, false, ORANGE)}`),
  // la Lune : croissant argenté, léger reflet bleuté
  moon: svg(crescent(12, 12, 8.2)),
  moonRise: svg(`${crescent(9, 13, 6.6)}${arrow(19.5, 6.5, true, MOONBLUE)}`),
  moonSet: svg(`${crescent(9, 11, 6.6)}${arrow(19.5, 17.5, false, MOONBLUE)}`),
  sunUp: svg(`<circle cx="9" cy="13" r="3.4"/><circle cx="9" cy="13" r="1.6" fill="${GOLD}" stroke="none"/>${rays(9, 13, 5.4, 7.4)}${arrow(20, 6.5, true, GOLD)}`),
  sunDown: svg(`<circle cx="9" cy="11" r="3.4"/><circle cx="9" cy="11" r="1.6" fill="${GOLD}" stroke="none"/>${rays(9, 11, 5.4, 7.4)}${arrow(20, 17.5, false, ORANGE)}`),
  // aide : un doigt qui glisse de gauche à droite
  finger: svg(`<path d="M10 21.5l-3.6-4.3a1.6 1.6 0 0 1 2.4-2.1l1.2 1.3V8.2a1.6 1.6 0 0 1 3.2 0v5.3l3.8.7a2 2 0 0 1 1.6 2.3l-.8 5"/><path d="M3 5.5h4.5M5 3.5l-2 2 2 2" stroke="${GOLD}"/><path d="M16.5 5.5H21M19 3.5l2 2-2 2" stroke="${GOLD}"/>`),
  close: svg(`<path d="M7 7l10 10M17 7L7 17" stroke-width="2.2"/>`),
  chevL: svg(`<path d="M14.5 5.5L8 12l6.5 6.5" stroke-width="2.4"/>`),
  chevR: svg(`<path d="M9.5 5.5L16 12l-6.5 6.5" stroke-width="2.4"/>`),
  more: svg(`<path d="M9.5 6l6 6-6 6" stroke-width="2.2"/>`),
  // nuage : contour blanc, base légèrement dorée par le Soleil
  cloud: svg(`<path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A5.6 5.6 0 0 0 7.4 9.3 4.6 4.6 0 0 0 7 18.5z"/><path d="M8 18.5h9" stroke="${GOLD}" stroke-opacity=".9"/><circle cx="18.5" cy="5" r="1.6" fill="${GOLD}" stroke="none"/>`),
  // système solaire : Soleil doré, deux orbites, deux planètes
  system: svg(`<circle cx="12" cy="12" r="2.6" fill="${GOLD}" stroke="none"/><circle cx="12" cy="12" r="5.6" stroke-opacity=".7" stroke-width="1.4"/><circle cx="12" cy="12" r="9.4" stroke-opacity=".7" stroke-width="1.4"/><circle cx="17.6" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="5.4" cy="5.4" r="2" fill="#7fb0ff" stroke="none"/>`),
  plus: svg(`<path d="M12 5.5v13M5.5 12h13" stroke-width="2.3"/>`),
  // réglages : roue crantée, petit cœur doré
  gear: svg(`<path d="M10.3 3.2h3.4l.5 2.3 1.6.9 2.2-.8 1.7 2.9-1.7 1.6v1.8l1.7 1.6-1.7 2.9-2.2-.8-1.6.9-.5 2.3h-3.4l-.5-2.3-1.6-.9-2.2.8-1.7-2.9 1.7-1.6v-1.8L4.1 8.5l1.7-2.9 2.2.8 1.6-.9z"/><circle cx="12" cy="12" r="2.6" fill="${GOLD}" stroke="none"/>`),
  down: svg(`<path d="M12 4v15M6.5 13.5L12 19l5.5-5.5" stroke-width="2.2"/>`),
  clear: svg(`<circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="2.2" fill="${GOLD}" stroke="none"/>${rays(12, 12, 6.8, 9.6)}`),
};

// Petite Lune avec la phase exacte (élongation en degrés : 0 nouvelle, 180 pleine)
export function moonPhaseSVG(elong) {
  const e = ((elong % 360) + 360) % 360;
  const r = 10, c = 12;
  const rx = Math.abs(Math.cos((e * Math.PI) / 180)) * r;
  const waxing = e <= 180;
  const crescentish = waxing ? e < 90 : e > 270;
  let d;
  if (waxing) d = `M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}A${rx.toFixed(2)} ${r} 0 0 ${crescentish ? 0 : 1} ${c} ${c - r}Z`;
  else d = `M${c} ${c - r}A${r} ${r} 0 0 0 ${c} ${c + r}A${rx.toFixed(2)} ${r} 0 0 ${crescentish ? 1 : 0} ${c} ${c - r}Z`;
  const lit = e > 2 && e < 358 ? `<path d="${d}" fill="${SILVER}"/>` : '';
  return `<svg class="ic moonph" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#2c3346" stroke="${MOONBLUE}" stroke-opacity=".45" stroke-width="1"/>${lit}<circle cx="12" cy="12" r="10" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".8"/></svg>`;
}

export function fillIcons(root = document) {
  root.querySelectorAll('[data-ic]').forEach((el) => { if (ICONS[el.dataset.ic]) el.innerHTML = ICONS[el.dataset.ic]; });
}
