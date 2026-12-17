// Briques d'interface : retour visuel au toucher, transitions, feuilles coulissantes.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const EASE = 'cubic-bezier(.2,.9,.25,1)';
export const SPRING = 'cubic-bezier(.34,1.45,.5,1)';

// Retour visuel immédiat : la classe .down s'applique dès que le doigt touche,
// avec une onde qui part du point de contact.
export function installPress() {
  let cur = null;
  const release = () => { if (cur) { cur.classList.remove('down'); cur = null; } };
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest('.press');
    if (!el || el.disabled) return;
    cur = el;
    el.classList.add('down');
    if (reduced()) return;
    const r = el.getBoundingClientRect();
    const ink = document.createElement('span');
    ink.className = 'ink';
    const size = Math.max(r.width, r.height) * 2.2;
    ink.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    el.appendChild(ink);
    ink.animate([{ transform: 'scale(0)', opacity: .38 }, { transform: 'scale(1)', opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => ink.remove();
  }, { passive: true });
  for (const t of ['pointerup', 'pointercancel', 'pointerleave', 'dragstart']) document.addEventListener(t, release, { passive: true });
  document.addEventListener('scroll', release, { passive: true, capture: true });
}

// Feuilles qui montent du bas, avec fermeture en glissant vers le bas.
let openSheet = null;
export function showSheet(el) {
  if (openSheet === el) return;
  if (openSheet) hideSheet(openSheet, true);
  openSheet = el;
  const bd = $('#backdrop');
  bd.hidden = false; el.hidden = false;
  bd.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, fill: 'forwards' });
  el.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], { duration: reduced() ? 1 : 460, easing: 'cubic-bezier(.22,1.12,.36,1)' });
  el.querySelector('.sheet-body')?.scrollTo(0, 0);
}
export function hideSheet(el = openSheet, quick = false) {
  if (!el) return;
  if (openSheet === el) openSheet = null;
  const bd = $('#backdrop');
  const a = el.animate([{ transform: getComputedStyle(el).transform === 'none' ? 'translateY(0)' : getComputedStyle(el).transform }, { transform: 'translateY(105%)' }], { duration: quick || reduced() ? 1 : 300, easing: 'cubic-bezier(.4,0,.8,.4)' });
  a.onfinish = () => { el.hidden = true; el.style.transform = ''; };
  if (!openSheet) bd.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }).onfinish = () => { if (!openSheet) bd.hidden = true; };
}
export function installSheets() {
  $('#backdrop').addEventListener('click', () => hideSheet());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hideSheet(); });
  for (const sh of $$('.sheet')) {
    const grip = sh.querySelector('.grip-zone');
    let y0 = null, dy = 0;
    grip.addEventListener('pointerdown', e => { y0 = e.clientY; dy = 0; grip.setPointerCapture(e.pointerId); });
    grip.addEventListener('pointermove', e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); sh.style.transform = `translateY(${dy}px)`; });
    const end = () => {
      if (y0 == null) return; y0 = null;
      if (dy > 90) hideSheet(sh);
      else { sh.animate([{ transform: `translateY(${dy}px)` }, { transform: 'translateY(0)' }], { duration: 300, easing: SPRING }); sh.style.transform = ''; }
    };
    grip.addEventListener('pointerup', end); grip.addEventListener('pointercancel', end);
  }
}

// Changement de page : la page sortante s'efface en glissant, l'entrante arrive en douceur.
export function swapViews(from, to, dir) {
  if (from === to) return;
  to.hidden = false;
  if (reduced()) { if (from) from.hidden = true; return; }
  const dx = 36 * dir;
  if (from) {
    from.classList.add('leaving');
    from.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-dx}px) scale(.985)` }], { duration: 220, easing: 'cubic-bezier(.4,0,1,1)' })
      .onfinish = () => { from.hidden = true; from.classList.remove('leaving'); };
  }
  to.animate([{ opacity: 0, transform: `translateX(${dx}px)` }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 60, easing: EASE, fill: 'backwards' });
}

// Entrée échelonnée des cartes.
export function stagger(root, sel = '.card, .reveal') {
  if (reduced()) return;
  $$(sel, root).forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 40 + Math.min(i, 10) * 45, easing: EASE, fill: 'backwards' }));
}

// Chiffre qui défile jusqu'à sa nouvelle valeur.
export function countTo(el, to, fmt, dur = 650) {
  const from = el._v ?? to;
  el._v = to;
  if (reduced() || Math.abs(from - to) < 1e-3) { el.textContent = fmt(to); return; }
  const t0 = performance.now();
  cancelAnimationFrame(el._raf);
  const step = now => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3;
    el.textContent = fmt(from + (to - from) * e);
    if (k < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

export function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.hidden = false;
  t.animate([{ opacity: 0, transform: 'translate(-50%,12px)' }, { opacity: 1, transform: 'translate(-50%,0)' }], { duration: 300, easing: EASE, fill: 'forwards' });
  clearTimeout(t._h);
  t._h = setTimeout(() => t.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).onfinish = () => t.hidden = true, 2600);
}

export const store = {
  get(k, d) { try { const v = localStorage.getItem('tv.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('tv.' + k, JSON.stringify(v)); } catch { } },
};
