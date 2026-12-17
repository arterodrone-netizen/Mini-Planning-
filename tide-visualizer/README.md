# Tide Visualizer 🌊

Les marées de la Manche et de l'Atlantique, simples à lire. Tout est calculé dans le téléphone, sans connexion.

- **Bandeau vivant** : la hauteur d'eau du moment, en grand, sur une mer animée qui monte et descend à sa vraie hauteur,
  sous le vrai ciel de l'instant (jour, crépuscule, nuit étoilée, Lune avec sa phase).
- **Courbe de la journée** : on glisse le doigt dessus pour lire la hauteur à n'importe quelle heure ;
  nuit grisée, pleines et basses mers, coefficients, créneaux du profil.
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
- **Ports** : 32 ports de Dunkerque à Saint-Jean-de-Luz, recherche, favoris, ports proches, mini-courbe de chacun.
- Thème sombre ou clair selon le téléphone, animations douces (désactivées si le téléphone demande moins d'animations),
  installable sur l'écran d'accueil (PWA), fonctionne hors connexion.

## Les données

- **Constantes harmoniques** : TICON-4 (Hart-Davis, Dettmering & Seitz, DGFI-TUM, 2025),
  DOI [10.17882/109129](https://doi.org/10.17882/109129), licence CC BY 4.0. 50 ondes par port.
- **Niveaux de référence** (niveau moyen au-dessus du zéro des cartes, PMVE, BMVE…) :
  Shom, 2025. Références Altimétriques Maritimes, DOI [10.17183/MAREE_COURANTS_RAM](https://dx.doi.org/10.17183/MAREE_COURANTS_RAM),
  Licence Etalab 2.0.
- **Calcul** : prédiction harmonique avec corrections nodales par [@neaps/tide-predictor](https://github.com/openwatersio/neaps) (MIT).
- **Coefficient** : demi-marnage semi-diurne à Brest divisé par l'unité de hauteur, comme le fait le Shom,
  calé sur le coefficient 119 du 21 mars 2015.

Vérification : sur 2020-2025, les moyennes des pleines et basses mers de vives-eaux et de mortes-eaux calculées
tombent à 5 cm près des valeurs officielles du Shom pour presque tous les ports (au pire 15 cm, en Gironde).
Saint-Hélier (Jersey) n'a pas de référence Shom : son zéro des cartes est pris à la plus basse mer astronomique calculée.

**Ces prédictions ne remplacent pas les documents officiels pour la navigation** : elles supposent une pression
de 1013 hPa et pas de vent.

## Développement

```sh
npm install
npm run build        # src/ -> app.js
```

Pour régénérer `data/ports.json` : télécharger le fichier CSV de TICON-4 et les RAM du Shom (service WFS), puis
`python3 tools/build_data.py ticon.csv ram.json`. La liste des ports est dans `tools/stations.py`.

Polices : Manrope et Fraunces (SIL Open Font License, voir `fonts/`).
