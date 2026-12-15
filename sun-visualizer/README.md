# Sun Visualizer ☀️

La course du Soleil dans le ciel et les vraies couleurs du ciel, partout sur Terre, n'importe quel jour de l'année.

- **Vue « Champ »** : tu es debout dans un champ et tu regardes le ciel (glisse pour tourner la tête, pince pour zoomer).
- **Vue « Dôme »** : toute la trajectoire du Soleil d'un seul coup d'œil, sur une demi-sphère au-dessus du champ.
- **Curseur des heures** en bas, avec lecture automatique (×1, ×5, ×20).
- **Choix de la ville** (recherche mondiale) et **choix du mois et du jour**.
- La nuit, **la voûte céleste tourne** : environ 5 000 étoiles, constellations et leurs noms.
- **La Lune** : position précise (théorie de Meeus), phase et orientation réelles, lever et coucher,
  prochaines phases. Vue **« Lune »** en plein écran avec un curseur sur le cycle lunaire de 30 jours.
- **Clair de Lune** calculé comme la lumière du Soleil : diffusion dans l'atmosphère, éclat selon la phase,
  paysage éclairé avec ses ombres, étoiles faibles effacées, rendu « tel que le voit l'œil ».

- **Nuages** (vue Champ) : sept types au choix (stratus, stratocumulus, cumulus, cumulus bourgeonnants,
  altocumulus, cirrus, voile d'altitude avec halo de 22°), combinables, avec une quantité réglable.
  Nuages en volume éclairés par la vraie lumière du Soleil ou de la Lune : liseré d'argent, bases grises,
  dessous roses après le coucher, brume au loin, ombre sur le paysage.

## Couleurs du ciel

Le ciel n'est pas peint à la main : il est calculé physiquement à partir de la position réelle du Soleil
(diffusion de Rayleigh et de Mie, absorption par l'ozone, diffusion multiple, ombre de la Terre),
puis affiché comme le perçoit l'œil (adaptation à la lumière, vision crépusculaire). Le ciel est
supposé parfaitement dégagé : pas de nuages ni de pollution.

## Développement

Les sources sont dans `src/`, le fichier `app.js` est généré :

```
npm install
npm run build
```

- `src/moon.js` : calculs de la Lune ; `src/moondraw.js` : dessin de la phase.
- `src/clouds.js` : nuages volumétriques ; `src/icons.js` : petits dessins de l'interface.
- `assets/moon.jpg` : carte de la surface lunaire (NASA, Lunar Reconnaissance Orbiter, CGI Moon Kit, domaine public).
- `tools/msbuild.mjs` : précalcul de la diffusion multiple (`src/msdata.js`).
- `tools/mkdata.py` : extraction des étoiles et constellations (`src/skydata.js`).

Crédits : [three.js](https://threejs.org) (MIT), catalogue d'étoiles et constellations de
[d3-celestial](https://github.com/ofrohn/d3-celestial) (BSD-3, Olaf Frohn), recherche de villes
[Open-Meteo](https://open-meteo.com).
