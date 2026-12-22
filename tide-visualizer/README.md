# Tide Visualizer 🌊

Les marées de tous les ports de France (Manche, Atlantique, Méditerranée, Corse, outre-mer), simples à lire. Tout est calculé dans le téléphone, sans connexion.

- **Mer animée** : la hauteur d'eau et l'heure en haut à gauche, une scène de bord de mer (plage et rochers qui se
  découvrent, voilier, échelle de marée) sous le vrai ciel de l'instant : lever et coucher de soleil, nuit étoilée,
  Lune avec sa phase. On glisse le doigt sur la mer pour voyager dans la journée, ou ▶ pour la voir défiler en 12 s.
- **Courbe de la journée**, juste en dessous et visible sans défiler : on glisse le doigt dessus, la mer suit.
- **L'essentiel** : prochaine marée, heure de marée (règle des douzièmes) et force du courant, coefficient
  (ou type de marée hors Atlantique), marnage, variation de hauteur la plus rapide.
- **Météo marine** : une petite pastille sur la mer (vent et vagues à l'heure choisie) et un bloc « Mer et vent »
  dans L'essentiel : vent et rafales (nœuds en navigation et surf, km/h sinon), vagues et houle, température de
  l'eau, et l'effet de la pression sur la hauteur d'eau (environ 1 cm par hPa d'écart à 1013 hPa). La scène suit
  la météo : vagues plus ou moins fortes, nuages poussés par le vent, ciel couvert, pluie, moutons par vent fort.
  Prévisions sur 7 jours, gardées 45 min (et lisibles hors ligne jusqu'à 12 h).
- **Quatre profils**, qui changent ce que l'appli met en avant (et sa couleur) :
  - *Pêche à pied* : créneaux de pêche autour de chaque basse mer, heure limite pour quitter l'estran,
    note selon le coefficient, coupe de l'estran, meilleures basses mers de jour du mois.
  - *Navigation* : calcul de passage de seuil (tirant d'eau, pied de pilote, sonde), règle des douzièmes
    comparée au calcul exact, hauteurs heure par heure.
  - *Surf & glisse* : phases de marée (basse, montante, haute, descendante) et créneaux selon ton spot,
    vitesse de la marée.
  - *Découverte* : la marée du jour expliquée (Lune, Soleil, vives-eaux, mortes-eaux), schéma Soleil-Terre-Lune.
- **Calendrier** : courbe des coefficients du mois avec les phases de la Lune, grille des jours, grandes marées
  des 12 prochains mois.
- **Comprendre** : la marée en cinq idées, avec un schéma à manipuler, et un petit lexique.
- **Ports** : 217 ports, de Dunkerque à Menton, la Corse et l'outre-mer ; filtres par zone, recherche, favoris,
  ports proches, mini-courbe de chacun.
- Style iOS : police du système, couleurs et fonds d'Apple, barre d'onglets flottante en verre qui épouse les coins de l'écran.
- Thème sombre ou clair selon le téléphone, animations douces (désactivées si le téléphone demande moins d'animations),
  installable sur l'écran d'accueil (PWA), fonctionne hors connexion.

## Les données

- **Météo marine** : [Open-Meteo](https://open-meteo.com) (prévisions et modèle de vagues, licence CC BY 4.0),
  interrogé directement depuis le téléphone, sans clé ni compte.

- **Constantes harmoniques** : TICON-4 (Hart-Davis, Dettmering & Seitz, DGFI-TUM, 2025),
  DOI [10.17882/109129](https://doi.org/10.17882/109129), licence CC BY 4.0. 50 ondes par port.
- **Niveaux de référence** (niveau moyen au-dessus du zéro des cartes, PMVE, BMVE…) :
  Shom, 2025. Références Altimétriques Maritimes, DOI [10.17183/MAREE_COURANTS_RAM](https://dx.doi.org/10.17183/MAREE_COURANTS_RAM),
  Licence Etalab 2.0.
- **Calcul** : prédiction harmonique avec corrections nodales par [@neaps/tide-predictor](https://github.com/openwatersio/neaps) (MIT).
- **Coefficient** : demi-marnage semi-diurne à Brest divisé par l'unité de hauteur, comme le fait le Shom,
  calé sur le coefficient 119 du 21 mars 2015.

- **92 ports à marégraphe** : constantes mesurées (TICON-4).
- **125 ports sans marégraphe** (sites des RAM du Shom) : constantes déduites des deux marégraphes qui les encadrent
  sur la côte (phase interpolée), puis ondes semi-diurnes mises à l'échelle du marnage de vives-eaux publié par le Shom.
  Chaque port affiche sa marge d'incertitude sur les heures (± 10 à ± 40 min).
- **Méditerranée, Corse, outre-mer** : pas de coefficient (il ne vaut que pour la Manche et l'Atlantique) ; l'appli
  montre le type de marée (semi-diurne, mixte, diurne) et le marnage local. Fuseau horaire de chaque territoire.

Vérification :
- Ports à marégraphe : sur 2020-2025, les moyennes des pleines et basses mers de vives-eaux et de mortes-eaux tombent
  à 5 cm près des valeurs officielles du Shom (au pire 15 cm, en Gironde).
- Ports sans marégraphe : test « marégraphe retiré » (chaque marégraphe recalculé à partir de ses voisins) : écart
  d'heure typique de 5 à 15 min ; hauteurs de vives-eaux à 6-7 cm (médiane) des valeurs Shom, 30-40 cm au pire
  autour du Cotentin, où l'incertitude affichée est la plus grande.
- Sans référence Shom (Jersey, quelques marégraphes de fond d'estuaire) : zéro des cartes pris à la plus basse mer
  astronomique calculée sur 19 ans.

**Ces prédictions ne remplacent pas les documents officiels pour la navigation** : elles supposent une pression
de 1013 hPa et pas de vent.

## Développement

```sh
npm install
npm run build        # src/ -> app.js
```

Pour régénérer `data/ports.json` : télécharger le fichier CSV de TICON-4 et les RAM du Shom (service WFS), puis
`python3 tools/build_data.py ticon.csv ram.json --loo test.json && node tools/datum.mjs`
(`--loo` écrit aussi le test « marégraphe retiré »).

Polices : celle du système (San Francisco sur iPhone) ; Inter en secours (SIL Open Font License, voir `fonts/`).
