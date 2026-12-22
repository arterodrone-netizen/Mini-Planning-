// Icônes au trait (24×24), dessinées pour l'appli.
const s = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;

export const I = {
  wind: s('<path d="M3 8.5h10.5a3 3 0 1 0-3-3"/><path d="M3 12.5h15.5a3 3 0 1 1-3 3"/><path d="M3 16.5h7"/>'),
  wave: s('<path d="M2 16c2.5 0 3-5 6.5-5 2.6 0 3 3 5.5 3 2 0 2.6-1.6 2.6-3.1 0-1.7-1.3-2.9-3-2.9"/><path d="M2 20c2.5 0 2.5-1.6 5-1.6s2.5 1.6 5 1.6 2.5-1.6 5-1.6 2.5 1.6 5 1.6"/>'),
  thermo: s('<path d="M10 14.5V5a2 2 0 1 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 11v6"/>'),
  arrowN: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l6.5 17-6.5-4-6.5 4z" fill="currentColor"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1.2" fill="currentColor"/><rect x="13.5" y="5.5" width="4" height="13" rx="1.2" fill="currentColor"/></svg>',
  tide: s('<path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M2 19.5c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M12 3v7m0 0-3-3m3 3 3-3"/>'),
  calendar: s('<rect x="3" y="4.5" width="18" height="16" rx="3.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/><path d="M7.5 16.5l2.5-3 2.5 2 3.5-4"/>'),
  learn: s('<circle cx="12" cy="12" r="3.2"/><ellipse cx="12" cy="12" rx="9.5" ry="4.6" transform="rotate(-20 12 12)"/><circle cx="20.2" cy="8.6" r="1.4" fill="currentColor"/>'),
  ports: s('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><path d="M9 10.2c1 0 1-.8 1.5-.8s.5.8 1.5.8 1-.8 1.5-.8.5.8 1.5.8"/>'),
  chevronDown: s('<path d="m6 9 6 6 6-6"/>'),
  chevronLeft: s('<path d="m15 18-6-6 6-6"/>'),
  chevronRight: s('<path d="m9 18 6-6-6-6"/>'),
  close: s('<path d="M6 6l12 12M18 6 6 18"/>'),
  search: s('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'),
  star: s('<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>'),
  starFill: s('<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="currentColor"/>'),
  locate: s('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),
  up: s('<path d="M12 19V5m0 0-6 6m6-6 6 6"/>'),
  down: s('<path d="M12 5v14m0 0-6-6m6 6 6-6"/>'),
  sun: s('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
  sunrise: s('<path d="M4 18h16M7 18a5 5 0 0 1 10 0"/><path d="M12 4v6m0-6-2.5 2.5M12 4l2.5 2.5M3 14l1.5.5M21 14l-1.5.5"/>'),
  sunset: s('<path d="M4 18h16M7 18a5 5 0 0 1 10 0"/><path d="M12 10V4m0 6-2.5-2.5M12 10l2.5-2.5M3 14l1.5.5M21 14l-1.5.5"/>'),
  moon: s('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>'),
  clock: s('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  now: s('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/><path d="M3 4l2.5 2.5"/>'),
  info: s('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.2"/>'),
  warn: s('<path d="M12 3.5 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.3v.2"/>'),
  ruler: s('<path d="M4 20 20 4M7 17l1.5 1.5M10 14l2 2M13 11l1.5 1.5M16 8l2 2"/>'),
  boat: s('<path d="M11 3v13M11 3 4.5 14H11M11 5l7 9h-7"/><path d="M3 17.5h18l-2.5 3h-13z"/>'),
  arrowRight: s('<path d="M5 12h14m0 0-5-5m5 5-5 5"/>'),
  check: s('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
};

// Icônes des profils (plus expressives, 32×32).
const p = d => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const PI = {
  peche: p('<path d="M8 14h16l-2 12H10z"/><path d="M11 14c0-3 2.2-5.5 5-5.5s5 2.5 5 5.5"/><path d="M5 26.5c1.5 0 1.5-1 3-1M24 25.5c1.5 0 1.5 1 3 1"/><path d="M14.5 19.5c.8-1 2.2-1 3 0" />'),
  voile: p('<path d="M15 4v19M15 4 6 20h9M15 7l9 13h-9"/><path d="M4 24h24l-3 4H7z"/>'),
  surf: p('<path d="M5 22c3-9 9-15 20-17-1.5 10-8 17-17 20z"/><path d="M9 21 22 8"/><path d="M3 29c2 0 2-1.5 4-1.5S9 29 11 29s2-1.5 4-1.5"/>'),
  decouverte: p('<circle cx="16" cy="16" r="4.5"/><circle cx="16" cy="16" r="11" stroke-dasharray="2.5 3.5"/><circle cx="26.5" cy="12.5" r="2.5" fill="currentColor"/><path d="M4.5 16h2M25.5 16h2" />'),
};

// Lune dessinée avec la bonne phase (élongation en degrés).
export function moonSVG(elong, size = 28) {
  const r = size / 2 - 1, c = size / 2;
  const e = ((elong % 360) + 360) % 360;
  const k = Math.cos(e * Math.PI / 180); // 1 = nouvelle, -1 = pleine
  const waxing = e < 180;
  const rx = Math.abs(k) * r;
  // Partie éclairée : un demi-disque + une demi-ellipse.
  const sweepOuter = waxing ? 1 : 0;
  const sweepInner = (k > 0) === waxing ? 0 : 1;
  const d = `M${c} ${c - r} A${r} ${r} 0 0 ${sweepOuter} ${c} ${c + r} A${rx} ${r} 0 0 ${sweepInner} ${c} ${c - r}Z`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle class="mo-d" cx="${c}" cy="${c}" r="${r}"/><path class="mo-l" d="${d}"/></svg>`;
}
