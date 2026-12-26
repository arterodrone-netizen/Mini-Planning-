# Vadrouille pour PC (Windows)

La version PC est fabriquée à partir du jeu en ligne (`../vadrouille`), qui n'est jamais modifié.

- `fabrique.js` : adapte le jeu au clavier, à la souris et au grand écran, et crée le dossier `app/`.
- `main.js`, `pont.js` : la fenêtre du programme et la sauvegarde sur l'ordinateur.
- `npm install`, puis `npm run jouer` pour l'essayer, ou `npm run installateur` pour créer le fichier d'installation dans `sortie/` (Wine est nécessaire sous Linux).

Le plan de la vieille ville de Saint-Marlo (`pc/ile/malo.json`) est tiré de la BD TOPO® de l'IGN (Licence Ouverte Etalab 2.0), simplifié et réduit.

La physique utilise [Jolt Physics](https://github.com/jrouwe/JoltPhysics.js) (licence MIT).
