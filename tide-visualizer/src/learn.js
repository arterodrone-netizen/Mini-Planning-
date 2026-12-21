// « Comprendre » : la marée expliquée avec des schémas qu'on manipule.
import { I, moonSVG } from './icons.js';
import { configDiagram, coefClass } from './profiles.js';
import * as A from './astro.js';

export function renderLearn(root, app) {
  const e0 = Math.round(A.elongation(app.now));
  root.innerHTML = `
  <div class="view-head"><h1>Comprendre</h1><p class="muted">La marée en cinq idées simples, avec des schémas à manipuler.</p></div>
  <section class="card learn">
    <h3><span class="step">1</span> La Lune tire sur la mer</h3>
    <p>La Lune attire l'eau des océans. Elle forme <b>deux renflements</b> : un du côté de la Lune, un du côté opposé. En tournant sur elle-même, la Terre passe sous ces deux bosses : c'est pour ça qu'il y a <b>deux pleines mers par jour</b>.</p>
    <div class="sim">
      <div id="simDiag">${configDiagram(e0, 280)}</div>
      <div class="sim-ctl">
        <label for="simDay">Fais tourner la Lune autour de la Terre</label>
        <input type="range" id="simDay" min="0" max="359" value="${e0}" step="1">
        <div class="sim-out"><span id="simPhase"></span><span id="simCoef" class="pill"></span></div>
        <p class="hint">Le renflement bleu clair vient de la Lune, le plus discret du Soleil. Quand ils sont dans le même axe, ils s'additionnent.</p>
      </div>
    </div>
  </section>
  <section class="card learn">
    <h3><span class="step">2</span> Vives-eaux et mortes-eaux</h3>
    <p>À la <b>nouvelle lune</b> et à la <b>pleine lune</b>, Soleil, Terre et Lune sont alignés : la marée est forte, ce sont les <b>vives-eaux</b>. Aux <b>quartiers</b>, ils forment un angle droit : la marée est faible, ce sont les <b>mortes-eaux</b>. Le cycle complet dure environ 15 jours.</p>
    <div class="cycle">${['Nouvelle lune|0|Vives-eaux', 'Premier quartier|90|Mortes-eaux', 'Pleine lune|180|Vives-eaux', 'Dernier quartier|270|Mortes-eaux'].map(s => { const [n, e, k] = s.split('|'); return `<div class="cy"><span class="cy-m" data-e="${e}"></span><b>${n}</b><span class="${k === 'Vives-eaux' ? 'hot' : 'cold'}">${k}</span></div>`; }).join('')}</div>
  </section>
  <section class="card learn">
    <h3><span class="step">3</span> Le coefficient, une note de 20 à 120</h3>
    <p>Le coefficient dit si la marée sera grande ou petite. Il est le même pour toutes les côtes de la Manche et de l'Atlantique. Il ne donne pas la hauteur d'eau : pour ça, il faut l'annuaire du port.</p>
    <p>En <b>Méditerranée</b>, la mer est presque fermée : la marée n'y dépasse guère 20 à 40 cm, et le vent ou la pression la changent souvent plus que la Lune. En <b>outre-mer</b>, chaque océan a son propre rythme : parfois une seule marée par jour, comme à Tahiti ou en Nouvelle-Calédonie. Le coefficient n'y est pas utilisé.</p>
    <div class="scale">${[[20, 45, 'Mortes-eaux'], [45, 70, 'Moyenne'], [70, 85, 'Vives-eaux'], [85, 100, 'Fortes'], [100, 120, 'Grande marée']].map(([a, b, l]) => `<div class="${coefClass(a)}" style="flex:${b - a}"><b>${a}</b><span>${l}</span></div>`).join('')}</div>
    <p class="hint">70 correspond à une marée moyenne de vives-eaux, 95 à une grande marée de vives-eaux, et 120 à la plus forte marée possible.</p>
  </section>
  <section class="card learn">
    <h3><span class="step">4</span> La règle des douzièmes</h3>
    <p>La mer ne monte pas à vitesse constante. Sur les six heures de la marée montante, elle monte d'environ <b>1, 2, 3, 3, 2 puis 1 douzième</b> du marnage. Lent au début, rapide au milieu, lent à la fin.</p>
    <div class="tw-demo">${[1, 2, 3, 3, 2, 1].map((k, i) => `<div><span style="--h:${k / 3 * 100}%"></span><b>${k}/12</b><em>${i + 1}<sup>${i ? 'e' : 're'}</sup> heure</em></div>`).join('')}</div>
    <p class="hint">À mi-marée, la mer bouge deux à trois fois plus vite qu'à l'étale. C'est le moment où le courant est le plus fort.</p>
  </section>
  <section class="card learn">
    <h3><span class="step">5</span> Lire une hauteur d'eau</h3>
    <p>Les hauteurs de marée sont comptées depuis le <b>zéro des cartes marines</b> (zéro hydrographique), un niveau très bas que la mer n'atteint presque jamais. Pour connaître la profondeur à un endroit, on ajoute la <b>sonde</b> lue sur la carte à la <b>hauteur de marée</b>.</p>
    <svg viewBox="0 0 320 150" class="datum" role="img" aria-label="Hauteur d'eau, sonde et zéro des cartes">
      <rect x="0" y="40" width="320" height="110" class="w"/>
      <path d="M0,40 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" class="wl"/>
      <path d="M0,150 L0,128 Q80,120 160,124 T320,118 L320,150Z" class="bed"/>
      <line x1="0" x2="320" y1="92" y2="92" class="zh"/><text x="6" y="86" class="t">Zéro des cartes</text>
      <line x1="236" x2="236" y1="42" y2="90" class="ar"/><text x="228" y="70" text-anchor="end" class="t">Hauteur de marée</text>
      <line x1="150" x2="150" y1="94" y2="122" class="ar s"/><text x="70" y="112" class="t">Sonde</text>
    </svg>
    <p class="hint">Exemple : sonde 2 m + hauteur de marée 3,5 m = 5,5 m d'eau.</p>
  </section>
  <section class="card learn glossary"><h3>${I.info} Petit lexique</h3>
    <dl>
      <dt>Pleine mer (PM)</dt><dd>Le moment où la mer est au plus haut.</dd>
      <dt>Basse mer (BM)</dt><dd>Le moment où la mer est au plus bas.</dd>
      <dt>Marnage</dt><dd>La différence de hauteur entre une pleine mer et la basse mer qui suit.</dd>
      <dt>Étale</dt><dd>Le court moment, autour de la pleine ou de la basse mer, où l'eau ne bouge presque plus.</dd>
      <dt>Estran</dt><dd>La partie de la côte couverte à marée haute et découverte à marée basse.</dd>
      <dt>Flot, jusant</dt><dd>Le courant de marée montante (flot) et descendante (jusant).</dd>
    </dl>
  </section>
  <section class="card about"><h3>${I.info} D'où viennent les chiffres</h3>
    <p>Les marées sont calculées dans ton téléphone, sans connexion, à partir des constantes harmoniques mesurées par les marégraphes (<b>TICON-4</b>, Hart-Davis, Dettmering et Seitz, DGFI-TUM, 2025, licence CC BY 4.0) et des niveaux de référence du <b>Shom</b> (Références Altimétriques Maritimes, 2025, licence Etalab 2.0). Les coefficients sont calculés pour Brest, selon la méthode du Shom.</p>
    <p>Pour les ports sans marégraphe, la marée est déduite des deux marégraphes qui les encadrent sur la côte, puis ajustée sur les hauteurs de pleine et basse mer publiées par le Shom. Les heures y sont plus approximatives (de ± 10 à ± 40 minutes selon les endroits) : la marge est indiquée sur la page de chaque port.</p>
    <p>Les hauteurs supposent une pression de 1013 hPa et pas de vent : une tempête peut les changer de plusieurs dizaines de centimètres. <b>Ces prédictions ne remplacent pas les documents officiels pour la navigation.</b></p>
  </section>`;
  const sim = () => {
    const e = +root.querySelector('#simDay').value;
    root.querySelector('#simDiag').innerHTML = configDiagram(e, 280);
    const k = (1 + Math.cos(2 * e * Math.PI / 180)) / 2;
    const c = Math.round(35 + k * 65);
    const names = ['Nouvelle lune', 'Premier croissant', 'Premier quartier', 'Lune gibbeuse', 'Pleine lune', 'Lune gibbeuse', 'Dernier quartier', 'Dernier croissant'];
    root.querySelector('#simPhase').textContent = names[Math.round(e / 45) % 8];
    const pc = root.querySelector('#simCoef');
    pc.textContent = k > 0.7 ? 'Vives-eaux' : k < 0.3 ? 'Mortes-eaux' : 'Marée moyenne';
    pc.className = 'pill ' + coefClass(c);
  };
  root.querySelector('#simDay').addEventListener('input', sim);
  sim();
  root.querySelectorAll('.cy-m').forEach(el => el.innerHTML = moonSVG(+el.dataset.e, 34));
}
