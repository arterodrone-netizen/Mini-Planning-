# Vélo Direct

Actus et calendrier des courses cyclistes. À installer depuis Safari : Partager → « Sur l'écran d'accueil ».

- `collecte/sources.json` : la liste des flux d'actus.
- `collecte/` : scripts lancés environ toutes les 15 minutes par `.github/workflows/velo-direct.yml`. Le calendrier de l'UCI est relu deux fois par jour.
- `collecte/traduire.mjs` : traduit les titres anglais avec le modèle libre de Firefox. La pastille « EN » les signale.
- Les données sont publiées sur la branche `velo-direct-data`, que l'app lit directement.
