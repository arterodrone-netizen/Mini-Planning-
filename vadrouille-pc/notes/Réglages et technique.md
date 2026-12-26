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
- [JoltPhysics.js](https://github.com/jrouwe/JoltPhysics.js) : prévu pour l'étape 3
- [obsidian-skills](https://github.com/obsidianmd/obsidian-skills) : format de ce carnet
