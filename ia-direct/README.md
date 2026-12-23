# IA Direct

Actus et agenda de l'intelligence artificielle, sur le modèle de Vélo Direct. À installer depuis Safari : Partager → « Sur l'écran d'accueil ».

- `collecte/sources.json` : la liste des flux d'actus.
- `collecte/salons.json` : les grands salons et sommets, à compléter à la main chaque année.
- `collecte/` : scripts lancés environ toutes les 15 minutes par `.github/workflows/ia-direct.yml`. L'agenda est relu deux fois par jour.
- Les dates des conférences viennent du projet libre [ccf-deadlines](https://github.com/ccfddl/ccf-deadlines) (licence MIT).
- `collecte/traduire.mjs` : traduit les titres anglais avec le modèle libre de Firefox. La pastille « EN » les signale.
- Les données sont publiées sur la branche `ia-direct-data`, que l'app lit directement.
