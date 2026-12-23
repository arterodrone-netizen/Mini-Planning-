// Vue Lune : noms des mers, montagnes, cratères et sites Apollo posés sur le disque.
// Plus on zoome, plus les noms sont nombreux ; ils ne se chevauchent jamais.
import { MOON_FEATURES, MOON_NOTES } from './moonfeat.js';

const D2R = Math.PI / 180;
const KIND = ['Mer', 'Relief', 'Cratère', 'Site d’alunissage'];

export function initMoonLabels({ sky, layer, onTap }) {
  const els = MOON_FEATURES.map((f, i) => {
    const el = document.createElement('div');
    el.className = 'mlb k' + f[4];
    el.innerHTML = (f[4] >= 2 ? '<i></i>' : '') + '<span></span>';
    el.lastChild.textContent = f[0];
    el.dataset.i = i;
    el.style.display = 'none';
    layer.appendChild(el);
    return el;
  });
  // largeur approximative du texte (pour éviter les chevauchements)
  const wOf = (f) => f[0].length * (f[4] === 0 ? 6.6 : 5.9) + (f[4] >= 2 ? 10 : 0);
  // ordre de priorité : mers, puis reliefs et grands cratères, puis le reste
  const order = MOON_FEATURES.map((f, i) => i).sort((a, b) => {
    const A = MOON_FEATURES[a], B = MOON_FEATURES[b];
    const pa = A[5] * 10 + (A[4] === 3 ? -5 : 0), pb = B[5] * 10 + (B[4] === 3 ? -5 : 0);
    return pa - pb || B[3] - A[3];
  });
  let on = true, shown = false;
  return {
    get on() { return on; },
    set(v) { on = v; if (!on) this.hide(); },
    // un toucher près d'un nom affiché : sa fiche
    hit(x, y) {
      if (!shown) return null;
      let best = null, bd = 26;
      els.forEach((el, i) => {
        if (el.style.display === 'none') return;
        const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const d = Math.max(0, Math.abs(x - cx) - r.width / 2) + Math.max(0, Math.abs(y - cy) - r.height / 2);
        if (d < bd) { bd = d; best = MOON_FEATURES[i]; }
      });
      return best;
    },
    hide() { if (!shown) return; for (const el of els) el.style.display = 'none'; shown = false; },
    update() {
      const D = on && sky.view === 'moon' ? sky.moonDisc() : null;
      if (!D || D.r < 60) { this.hide(); return; }
      shown = true;
      const L = sky.moonUniforms.lightV.value;
      // zones occupées par l'interface (barre du haut, outils, panneau) : pas de nom dessous
      const boxes = [];
      for (const sel of ['.top', '.tools', '.panel', '.phasebar', '#orientBar']) {
        const e = document.querySelector(sel);
        if (!e) continue;
        const r = e.getBoundingClientRect();
        if (r.width && r.height) boxes.push([r.left - 4, r.top - 4, r.right + 4, r.bottom + 4]);
      }
      // niveaux visibles selon la taille du disque à l'écran
      const maxTier = D.r > 330 ? 2 : D.r > 175 ? 1 : 0;
      const W = innerWidth, H = innerHeight;
      for (const i of order) {
        const f = MOON_FEATURES[i], el = els[i];
        let ok = f[5] <= maxTier;
        const la = f[1] * D2R, lo = f[2] * D2R;
        const x = Math.cos(la) * Math.sin(lo), y = Math.sin(la), z = Math.cos(la) * Math.cos(lo);
        if (z < 0.18) ok = false; // trop près du bord : illisible
        // petits cratères : seulement s'ils font quelques pixels à l'écran
        if (ok && f[4] === 2 && f[3] / 3474 * 2 * D.r * Math.max(0.35, z) < 7) ok = false;
        const px = D.cx + x * D.r, py = D.cy - y * D.r;
        if (ok && (px < 8 || px > W - 8 || py < 8 || py > H - 8)) ok = false;
        let bx = null;
        if (ok) {
          // largeur réelle mesurée une fois affiché ; sinon estimation large
          const w = el._w || wOf(f) * 1.2, h = el._h || (f[4] === 0 ? 17 : 15);
          bx = [px - w / 2 - 4, py - h / 2 - 2, px + w / 2 + 4, py + h / 2 + 2];
          if (bx[0] < 4 || bx[2] > W - 4) ok = false; // jamais coupé par le bord de l'écran
          if (ok) for (const b of boxes) if (bx[0] < b[2] && bx[2] > b[0] && bx[1] < b[3] && bx[3] > b[1]) { ok = false; break; }
        }
        if (!ok) { if (el.style.display !== 'none') el.style.display = 'none'; continue; }
        boxes.push(bx);
        const lit = x * L.x + y * L.y + z * L.z > 0;
        el.classList.toggle('dark', !lit);
        el.style.display = '';
        el.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-50%)`;
        if (!el._w) { el._w = el.offsetWidth; el._h = el.offsetHeight; }
      }
    },
  };
}

// fiche d'une formation : type, taille, meilleur moment (lumière rasante), note
export function moonFeatureInfo(f, AE, now) {
  const kind = KIND[f[4]];
  const size = f[3] ? (f[3] >= 1000 ? (f[3] / 1000).toFixed(1).replace('.', ',') + ' 000 km' : f[3] + ' km') : '';
  // la formation est la mieux visible 1 à 2 jours après le lever du Soleil sur elle :
  // colongitude ≈ −longitude + 10° à 30° ; colongitude ≈ élongation (Lune − Soleil) + 270°
  let best = null;
  try {
    const target = ((-f[2] + 18 - 270) % 360 + 720) % 360;
    const t = AE.SearchMoonPhase(target, now instanceof Date ? now : new Date(now), 32);
    if (t) best = t.date;
  } catch (e) {}
  const note = MOON_NOTES[f[0]] || (f[4] === 0 ? 'Plaine de lave sombre, figée il y a plus de 3 milliards d’années.' : f[4] === 1 ? 'Ressort en relief au lever ou au coucher du Soleil sur cette région, près de la limite ombre-lumière.' : 'Cratère d’impact : son relief ressort près de la limite ombre-lumière, quand les ombres sont longues.');
  return { kind, size, best, note };
}
