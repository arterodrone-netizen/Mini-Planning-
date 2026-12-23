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
  // téléphone qui pivote
  phone: svg(`<rect x="7.5" y="3" width="9" height="18" rx="2.2"/><path d="M10.8 18.2h2.4"/><path d="M3.2 9.5a9 9 0 0 1 2.2-4.6M20.8 14.5a9 9 0 0 1-2.2 4.6" stroke="${GOLD}"/><path d="M5.6 3.6l-.2 1.6 1.6.2M18.4 20.4l.2-1.6-1.6-.2" stroke="${GOLD}"/>`),
  calendar: svg(`<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 9.8h17M8 3v4M16 3v4"/><rect x="13.2" y="13" width="3.6" height="3.6" rx=".8" fill="${GOLD}" stroke="none"/>`),
  menu: svg(`<path d="M4.5 7h15M4.5 12h15M4.5 17h15" stroke-width="2.1"/>`),
  // Soleil éteint : soleil barré
  sunoff: svg(`<circle cx="12" cy="12" r="4.2" stroke-opacity=".6"/>${rays(12, 12, 6.8, 9.6).replace('<path', '<path stroke-opacity=".5"')}<path d="M4 4l16 16" stroke="${GOLD}" stroke-width="2"/>`),
  // météo : soleil derrière un nuage, gouttes
  weather: svg(`<circle cx="9" cy="8.5" r="3.2" fill="${GOLD}" stroke="none"/><path d="M8.5 17.5h8a3.3 3.3 0 0 0 .4-6.57A4.6 4.6 0 0 0 8.6 10a3.8 3.8 0 0 0-.1 7.5z" fill="#1b2236" fill-opacity=".6"/><path d="M10 20.3l-.6 1.4M13.5 20.3l-.6 1.4" stroke="#7fb0ff"/>`),
  // satellite
  sat: svg(`<rect x="9.6" y="9.6" width="4.8" height="4.8" rx="1" transform="rotate(45 12 12)" fill="${GOLD}" stroke="none"/><path d="M8.2 8.2L4.6 4.6M15.8 15.8l3.6 3.6"/><rect x="1.6" y="5.6" width="6" height="3" rx=".6" transform="rotate(-45 4.6 7.1)"/><rect x="16.4" y="15.4" width="6" height="3" rx=".6" transform="rotate(-45 19.4 16.9)"/><path d="M16 4.5a3.5 3.5 0 0 1 3.5 3.5M16 1.8A6.2 6.2 0 0 1 22.2 8" stroke-opacity=".6"/>`),
  // galaxie : spirale, cœur doré
  galaxy: svg(`<ellipse cx="12" cy="12" rx="10" ry="4.6" transform="rotate(-28 12 12)" stroke-opacity=".45" stroke-width="1.3"/><path d="M12 12c2.6-.4 3.6-2.8 2-4.6-1.9-2.2-6.3-1.6-7.6 1.7M12 12c-2.6.4-3.6 2.8-2 4.6 1.9 2.2 6.3 1.6 7.6-1.7" stroke-width="1.6"/><circle cx="12" cy="12" r="2.2" fill="${GOLD}" stroke="none"/><circle cx="19.6" cy="5" r=".9" fill="currentColor" stroke="none"/><circle cx="4.6" cy="18.8" r=".8" fill="currentColor" stroke="none"/>`),
  // passages : satellite et arc
  pass: svg(`<path d="M3 19C5 10 9 6.5 12 6.5S19 10 21 19" stroke-dasharray="2 2.6" stroke-opacity=".7"/><circle cx="16.3" cy="9" r="2.1" fill="${GOLD}" stroke="none"/><path d="M2.5 19.5h19" stroke-opacity=".5"/>`),
  // appareil photo : objectif doré
  moonNames: svg(`<circle cx="10" cy="12" r="7.5"/><circle cx="7.5" cy="10" r="1.4"/><circle cx="11.5" cy="14.5" r="1"/><path d="M15.5 6.5h6M17.5 10h4"/>`),
  daylight: svg(`<circle cx="8" cy="7" r="3.2"/><path d="M8 1.2v1.3M2.2 7h1.3M3.9 2.9l.9.9M12.1 2.9l-.9.9"/><path d="M14 21V11"/><path d="M14 21l7-4.5" stroke-dasharray="0.1 2.6"/>`),
  camera: svg(`<path d="M4 8.2h3.2l1.6-2.4h6.4l1.6 2.4H20a1.5 1.5 0 0 1 1.5 1.5v8.6a1.5 1.5 0 0 1-1.5 1.5H4a1.5 1.5 0 0 1-1.5-1.5V9.7A1.5 1.5 0 0 1 4 8.2z"/><circle cx="12" cy="13.6" r="3.6"/><circle cx="12" cy="13.6" r="1.6" fill="${GOLD}" stroke="none"/>`),
  bell: svg(`<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.8H5z"/><path d="M10.2 20.5a2 2 0 0 0 3.6 0" stroke="${GOLD}"/>`),
  target: svg(`<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2" fill="${GOLD}" stroke="none"/><path d="M12 1.8v4M12 18.2v4M1.8 12h4M18.2 12h4"/>`),
  horizon: svg(`<path d="M2.5 17.5l4.5-6 3.5 3.5 4-6.5 7 9" /><path d="M2.5 20.5h19" stroke="${GOLD}"/>`),
  constel: svg(`<path d="M4 18l5-6 6 2 5-9" stroke-opacity=".6"/><circle cx="4" cy="18" r="1.5" fill="${SILVER}"/><circle cx="9" cy="12" r="1.5" fill="${SILVER}"/><circle cx="15" cy="14" r="1.5" fill="${SILVER}"/><circle cx="20" cy="5" r="1.9" fill="${GOLD}" stroke="none"/>`),
  meteor: svg(`<path d="M3.5 3.5l11 11M7.5 3l8 8M3 7.5l8 8" stroke-opacity=".55"/><circle cx="17.5" cy="17.5" r="3" fill="${GOLD}" stroke="none"/>`),
  // marée : vagues, la plus haute en bleu-vert
  wave: svg(`<path d="M2.5 9.5c1.6-1.6 3.2-1.6 4.8 0s3.2 1.6 4.8 0 3.2-1.6 4.8 0 3.2 1.6 4.8 0" stroke="#5fe0d4"/><path d="M2.5 14c1.6-1.6 3.2-1.6 4.8 0s3.2 1.6 4.8 0 3.2-1.6 4.8 0 3.2 1.6 4.8 0"/><path d="M2.5 18.5c1.6-1.6 3.2-1.6 4.8 0s3.2 1.6 4.8 0 3.2-1.6 4.8 0 3.2 1.6 4.8 0" stroke-opacity=".5"/>`),
  // guide : livre ouvert, signet doré
  grid: svg(`<path d="M3 17c4-3 14-3 18 0" stroke-opacity=".55"/><path d="M5 11.5c4-2.6 10-2.6 14 0" stroke-opacity=".55"/><path d="M12 4v15M7 5.5l-2.5 13M17 5.5l2.5 13" stroke-opacity=".55"/><path d="M3 15c5-7 13-9 18-6" stroke="${GOLD}"/>`),
  night: svg(`<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="3" fill="#ff4a4a" stroke="#ff4a4a"/>`),
  photoTools: svg(`<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M7 10h4M9 8v4M14 13.5h4M7 16l4-4" stroke="${GOLD}"/>`),
  guide: svg(`<path d="M12 6.5C10 5 7 4.6 3.5 5v13c3.5-.4 6.5 0 8.5 1.5 2-1.5 5-1.9 8.5-1.5V5C17 4.6 14 5 12 6.5z"/><path d="M12 6.5v13" stroke-opacity=".6"/><path d="M15.5 5.2v5l1.5-1.2 1.5 1.2V5.1" stroke="${GOLD}"/>`),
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
