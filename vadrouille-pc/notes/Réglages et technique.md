---
tags:
  - vadrouille
  - technique
---

# Réglages et technique

Retour : [[Vadrouille PC]]

## Fabrication

`fabrique.js` part du jeu en ligne et lui applique les modules du dossier `pc/`, dans l'ordre alphabétique. Le jeu d'origine n'est jamais modifié. Chaque texte remplacé doit exister une seule fois, sinon la fabrication s'arrête.

| Module | Rôle |
| --- | --- |
| `camera.js` | caméra jamais cachée |
| `details.js` | petits défauts d'image du jeu d'origine |
| `facades.js` | détails des façades |
| `lumiere.js` | image, ombres, eau, brume |
| `nature.js` | prairie, arbres, forêt lointaine |
| `zile.js` et `ile/` | île agrandie |
| `zphysique.js` et `physique/` | physique Jolt, appliqué en dernier |

## Île agrandie

L'ancienne île est coupée du nord au sud et une bande de 7 200 m est insérée au milieu. Tout ce qui était à l'est se décale d'autant, y compris la position gardée dans les sauvegardes.

| Fichier | Contenu |
| --- | --- |
| `ile/terres.txt` | relief, côtes, rivières, régions, routes |
| `ile/ponts.txt` | ponts de pierre |
| `ile/styles.txt` | maisons de chaque région |
| `ile/lieux.txt` | lieux à visiter |
| `ile/presqu.txt` | presqu'île corse : citadelle, tours, calanques, port |
| `ile/malo.txt` | Saint-Marlo : remparts, maisons, château, forts, port |
| `ile/malo.json` | les maisons tirées du plan IGN : x, z, largeur, profondeur (décimètres), angle (centièmes de radian), étages |

> [!warning] Forme validée
> La forme de l'île a été choisie après plusieurs essais. Ne plus la changer sans demande.

## Physique

La conduite (vitesse, volant, adhérence) reste celle du jeu. [Jolt](https://github.com/jrouwe/JoltPhysics.js) calcule le reste.

| Élément | Fonctionnement |
| --- | --- |
| Caisse | un corps rigide sur quatre ressorts, un par roue ; elle penche, tangue et suit le sol |
| Objets libres | ballons, caisses, barils, cônes, ballots, tonneaux, cageots, bouées ; ils entrent dans le calcul à moins de 46 m |
| Morceaux | troncs, planches et poteaux cassés |
| Décor | sol relevé tous les mètres par tuiles de 32 m, bâtiments, murs, troncs, créés seulement près des objets |
| Eau | poussée d'Archimède, tout flotte |

- `physique/jolt.txt` : le calcul ; `physique/objets.txt` : tonneaux, cageots et bouées ajoutés.
- L'origine du calcul suit le joueur, car Jolt perd en précision loin de zéro.
- Si Jolt ne démarre pas, l'ancien calcul reprend tout seul.

## Niveaux de graphismes

| Niveau | Herbe jusqu'à | Effets |
| --- | --- | --- |
| Léger | 62 m | aucun |
| Normal | 105 m | ombres douces, reflets simples |
| Élevé (par défaut) | 165 m | tous sauf les rayons du soleil |
| Ultra | 216 m | tous, plus fins |

> [!tip] Fluidité
> Si le jeu ralentit, il retire de lui-même un cran d'effets, puis de la distance, et les remet quand tout va bien.

## Dépôts utilisés

- [three.js](https://github.com/mrdoob/three.js) : le moteur
- [postprocessing](https://github.com/pmndrs/postprocessing) : halos et couleurs
- [JoltPhysics.js](https://github.com/jrouwe/JoltPhysics.js) : la physique
- [obsidian-skills](https://github.com/obsidianmd/obsidian-skills) : format de ce carnet
