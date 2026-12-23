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

## Menu « + » et réglages (v12)

- Colonne de droite : Soleil, Lune, puis un bouton « + » qui déplie les autres outils (nuages, trajectoire, étoiles, constellations, réglages). Un point doré signale une option active quand le menu est fermé.
- Réglages : « Soleil fantôme » (position du Soleil sous l'horizon la nuit, avec l'heure du lever) et « Trajectoire sous l'horizon » (chemin nocturne en pointillés).
- Toucher l'heure (ou le badge « Maintenant ») ramène à la date et l'heure actuelles.
- En vue Lune, la courbe de hauteur du tiroir suit le jour affiché pendant le défilement et la lecture.

## Version 13

- Qualité des nuages (Réglages) : Économie, Normale, Haute. En Normale et Haute, quand l'image est immobile, les nuages sont affinés en quelques passes à la définition de l'écran (1,5× en Haute) : bords nets, sans grain. La qualité Haute ajoute des volutes et un second niveau de détail, plus d'échantillons de lumière, l'ombre des couches de nuages les unes sur les autres (bandes d'ombre au coucher), les rayons crépusculaires, l'ombre des nuages sur le paysage et des nuages visibles plus loin.
- Paysage selon le lieu (Réglages, désactivé par défaut) : tempéré, désert, steppe, tropical, boréal, toundra ou polaire, d'après une carte des climats de Köppen intégrée (maille 0,5°, paquet npm koppen-climate-lookup, licence ISC). La couleur du sol change aussi la lumière renvoyée vers le paysage, les nuages et le bas du ciel.
- Le curseur du temps s'allume en jaune au midi solaire et en argenté au minuit solaire, avec une petite vibration quand on le fait glisser au doigt (iOS 18 et plus).
- Vue Lune : sans les boutons Soleil et Lune ; le badge « Maintenant » au-dessus de la date. Vues Champ et Dôme : le tiroir ne montre que les données du Soleil.

## Version 14 (campagne de tests)

- Testée par des utilisateurs virtuels automatisés (touriste, photographe, astronome, cas extrêmes, appuis au hasard en portrait et paysage, usage intensif, données enregistrées abîmées) et par un contrôle de cohérence des données (lever, coucher, durée du jour, phases de lumière sur 7 lieux × 6 dates).
- Corrigé : plantage au démarrage avec des réglages enregistrés abîmés (toutes les valeurs sont maintenant vérifiées) ; heure brièvement hors de la journée (négative ou au-delà de 24 h) lors des animations du curseur ; l'heure ne suivait pas l'horloge quand l'app restait ouverte ou revenait au premier plan.
- Optimisé : la nuit, le scintillement des étoiles est redessiné à 30 images/s au lieu de 60, et plus du tout en vue Lune ; la lecture se met en pause quand l'app passe en arrière-plan.

## Version 15 (fluidité)

- Plus de zoom par double appui : les appuis rapides sur les boutons et les flèches sont tous pris en compte (Safari ignore « user-scalable=no »).
- Flèches de date : la date et le ciel suivent immédiatement ; le calcul complet de la journée attend la fin des appuis. Décalages horaires mémorisés (Intl est lent sur Safari).
- Nuages : recalculés seulement si le ciel change vraiment ; l'affinage à l'arrêt attend qu'on ne touche plus l'écran et se fait par petites images (1/9 ou 1/16 des points) recopiées dans l'image finale, au lieu d'un motif en damier qui coûtait une image entière à chaque passe ; calcul léger pendant le mouvement.

## Version 41 (fluidité)

- **Résolution adaptative** : pendant un glissement, un zoom, la lecture du temps ou le suivi réaliste, l'image est calculée avec un peu moins de points, puis retrouve toute sa netteté dès que le mouvement s'arrête.
- **Rendu allégé** : lissage des bords fait une seule fois (et en ×2 en qualité Normale, ×4 en Haute et Ultra), au lieu d'un second lissage inutile.
- **Batterie** : la nuit, le scintillement des étoiles est redessiné 15 fois par seconde au repos (30 en mouvement) ; plus aucune animation n'est calculée derrière une fenêtre qui couvre le ciel sur iPhone.
- **Démarrage plus doux** : la préparation des effets 3D se fait en arrière-plan quand l'appareil le permet, et un calcul des nuages est mémorisé pour ne plus être refait à chaque ouverture.

## Version 40 (Lumière du jour)

- **Lumière du jour** (menu) : quatre onglets.
  - **Ombre** : longueur et direction de l'ombre d'une personne (1,75 m), d'un arbre, d'une maison ou d'un immeuble, heure par heure, avec un dessin vu du dessus ; hauteur réglable.
  - **Soleil reçu** : heures de soleil du jour et du 21 de chaque mois ; avec l'horizon relevé au téléphone (immeubles, arbres, collines), le soleil réellement reçu par un balcon ou un jardin.
  - **UV** : indice heure par heure (prévision Open-Meteo, nuages compris ; estimation par ciel clair hors connexion), niveau et protection conseillée.
  - **Durée** : courbe de l'année, jours le plus long et le plus court, et ce que le jour gagne ou perd chaque jour.

## Version 39 (Lune détaillée, Soleil en direct, rayon vert)

- **Noms sur la Lune** (vue Lune, menu) : 182 mers, cratères, reliefs et sites Apollo ; plus de noms en zoomant ; un toucher sur un nom ouvre sa fiche (taille, position, meilleur jour pour l'observer). Nomenclature UAI/USGS.
- **Le Soleil en direct** (fiche du Soleil) : dernières images du satellite SDO de la NASA (visible, couronne, chromosphère) et activité du Soleil (éruptions, NOAA).
- **Rayon vert** (panneau Ciel, Ce soir, et Photo, Lumières) : sur une côte où le Soleil se couche ou se lève sur la mer, prochains couchers avec une chance faible, moyenne ou bonne, d'après les nuages bas et la visibilité prévus au-dessus de l'eau.

## Version 38 (qualité Ultra)

- Nouvelle qualité **Ultra** (Réglages, Qualité du rendu) pour les décors Tempéré, Sud de la France, Tête de Chien et Plage : sol photographique, arbres détaillés (pins, chênes, oliviers, cyprès…), végétation plus dense.
- Textures téléchargées seulement à ce moment-là, gardées en mémoire et effacées à la fermeture. L'appli s'ouvre toujours en qualité Normale.
- Textures : Poly Haven (CC0).

## Version 37 (Suivi réaliste)

- Le bouton appareil photo de l'écran lance le **Suivi réaliste** (orange quand il est actif, un second toucher l'arrête). La caméra réelle s'active ensuite par son bouton dans la barre du suivi.
- Suivi bien plus fluide et stable, sans saut, y compris vers le zénith ou le sol.
- Le mode **Photo** s'ouvre maintenant depuis le menu.

## Version 36 (style Apple)

- Nouveau style graphique inspiré d'iOS, minimaliste, sans aucun élément retiré : verre dépoli plus léger et plus flou, bordures fines, ombres douces, police système d'Apple, grands titres en gras, heure en chiffres fins.
- Une seule couleur d'accent, l'orange : bouton Lecture, « Maintenant », onglets et sélecteurs actifs, boutons d'action, interrupteurs (au format iOS).
- Listes et fiches façon iOS : intitulés discrets, cartes gris foncé, séparateurs fins. Les boutons carrés de droite et toutes les icônes sont inchangés ; les courbes des marées aussi.

## Version 35 (panneau Ciel, fiches détaillées, outils d'observation)

- **Ton impersonnel** dans toute l'appli : boutons, bulles du guide, fiches, messages (« Rappel » au lieu de « Me rappeler », « Faire glisser… », etc.).
- **Mode Marées refait** sur une seule page : une courbe qui se fait glisser dans le temps (avec inertie), zoom Jour / 3 jours / Semaine (ou à deux doigts), choix d'une date, bloc de l'instant étudié qui suit le curseur, chiffres clés expliqués en une ligne, 30 jours de coefficients, grandes marées et pêche à pied. La pastille des marées a quitté l'écran d'accueil.
- **Panneau Ciel** (bouton galaxie) :
  - **recherche** d'un astre (étoiles, planètes, constellations, galaxies, essaims d'étoiles filantes), sans tenir compte des accents ;
  - **Ce soir** : note d'observation sur 10 (nuages, Lune, pollution lumineuse estimée sur l'échelle de Bortle), meilleur créneau, **alerte aurores** (indice Kp de la NOAA) et planètes visibles ;
  - **Événements** de l'année : saisons, super-Lunes, éclipses, oppositions, élongations, rapprochements de planètes, Lune près des planètes et des étoiles, occultations, pics d'étoiles filantes ; un toucher amène le ciel au bon moment, la cloche crée un rappel ;
  - **Objets** : les objets du ciel profond à voir ces prochaines nuits.
- **Fiches des planètes** : globe en 3D texturé à faire tourner, identité, orbite, caractéristiques physiques, climat, satellites (position des lunes de Jupiter et de Saturne le jour choisi), missions, observation depuis le lieu, bouton « Voir dans le ciel ». Elles s'ouvrent depuis le système solaire, la recherche ou un toucher sur une planète dans le ciel.
- **Cérès et Pluton** ajoutées au système solaire.
- **Fiches des étoiles** : un toucher sur une étoile brillante donne sa distance, sa couleur, sa luminosité, sa température et sa taille comparée au Soleil (1 022 étoiles nommées).
- **Repères** (menu ☰) : grille de hauteur, écliptique, méridien et équateur céleste, à afficher séparément.
- **Vision nocturne** (menu ☰) : écran tout en rouge.
- **Caméra** pendant le suivi réaliste : l'image de l'appareil photo apparaît derrière les astres.
- **Mode Photo, onglet Outils** : cadre d'un objectif ou de jumelles dans le ciel, temps de pose maximal (règle des 500 et règle NPF), filé d'étoiles, time-lapse, carte du lieu avec les directions de lever et de coucher du Soleil et de la Lune.
- **Guide** adapté : 9 chapitres, dont le panneau Ciel, les fiches, les repères, la vision nocturne et la caméra.
- Sources et crédits : positions par astronomy-engine (MIT) et astronomia (MIT) ; catalogue d'étoiles HYG v4.1 (David Nash, CC BY-SA 4.0) ; textures des planètes : Planet Pixel Emporium (J. Hastings-Trew, d'après NASA/JPL), NASA, et reconstitutions d'après la NASA pour Vénus, Cérès et Pluton (Lune : NASA LRO) ; indice Kp : NOAA SWPC ; fond de carte © OpenStreetMap, © CARTO.

## Version 34 (mode Marées plus complet)

- Le mode Marées a deux onglets, **Maintenant** et **Prévisions**. On peut **choisir un autre port de référence** en touchant son nom en haut (ou revenir à « Automatique », le plus proche) ; le choix est gardé pour ce lieu.
- **Maintenant** :
  - une jauge entre la dernière et la prochaine pleine ou basse mer (« 75 % de la descente · PM +4 h 50 ») ;
  - des cases chiffrées, chacune avec son explication quand on la touche : vitesse de l'eau (cm en 10 min, heure de la règle des douzièmes), courant (indication : étale, faible, modéré, fort ; flot ou jusant), durée de la montée ou de la descente, marnage comparé à la moyenne du port, hauteur par rapport au niveau moyen, effet de la pression de l'air (si connecté : environ 1 cm par hPa) ;
  - la courbe du jour montre la nuit en fond et le niveau moyen en pointillés.
- **Prévisions** :
  - 7 jours (en Méditerranée : le marnage) ;
  - les coefficients des 30 prochains jours en bâtons, grandes marées en doré, pleines et nouvelles Lunes marquées ; toucher un jour ouvre sa courbe ;
  - les grandes marées des 12 prochains mois et la plus forte de l'année ;
  - la pêche à pied : les plus basses mers de jour des 3 prochains mois, avec rappel ;
  - les records des 12 prochains mois (plus haute et plus basse mer) ;
  - un jour précis au choix dans un calendrier.
- Le chapitre « Les marées » du guide présente ces nouveautés (9 bulles).

## Version 33 (guide de l'appli, mode Marées)

- **Guide de l'appli** (première ligne du menu ☰, et dans les Réglages) : une fenêtre avec 8 thèmes courts — le temps et le Soleil, les vues, le ciel de nuit, la Lune, le système solaire, le mode Photo, les satellites, les marées. Dans chaque thème, l'écran s'assombrit, l'élément expliqué est éclairé et montré par une flèche, et une bulle l'explique en une ou deux phrases ; toucher l'écran passe à la bulle suivante (✕ pour quitter). Les gestes (glisser, pincer, toucher) sont seulement montrés par un doigt animé : il n'y a rien à faire. Le guide ouvre lui-même les vues nécessaires, puis remet l'appli exactement comme avant. Les thèmes déjà vus portent un ✓. Au premier lancement, une petite bulle propose « Nouveau ? Découvre l'appli en 1 minute ».
- **Mode Marées** (ligne « Marées » du menu ☰) : une vue à part, comme le Système solaire, pour toutes les côtes françaises (Manche, Atlantique, Méditerranée, Corse comprise), avec le port de référence le plus proche parmi 42 et sa distance :
  - la hauteur d'eau maintenant, montante ou descendante, et la prochaine pleine ou basse mer ;
  - la courbe de la journée (glisser le doigt dessus pour lire la hauteur à toute heure), les pleines et basses mers avec heure, hauteur et coefficient ; la cloche crée un rappel de calendrier 30 min avant ;
  - le coefficient (20 à 120 : mortes-eaux, marée moyenne, vives-eaux, grande marée) et le lien avec la Lune (prochaine nouvelle ou pleine Lune et le jour des plus fortes marées) ;
  - les 7 prochains jours, grandes marées en doré ; en Méditerranée, une note explique que la marée y est très faible.
  - Près de la mer, une petite pastille sous la barre du haut donne la prochaine marée (« ↑ Pleine mer 14h32 ») et ouvre ce mode. Hors de France : « Marées disponibles sur les côtes françaises ».
  - Calcul hors ligne par la méthode harmonique (47 ondes, corrections nodales), à partir de 18 mois de mesures horaires des marégraphes du SHOM. Vérifié sur des mesures réelles : écart typique de 5 à 7 min et 5 à 10 cm à Brest, Saint-Malo, Arcachon. Indicatif, ne pas utiliser pour la navigation. Le décor 3D ne change pas.

## Version 32 (mode Photo, constellations, zoom profond, système solaire 3D, nuit plus noire, oiseaux et cigales)

- **Mode Photo** (bouton appareil photo) avec quatre onglets :
  - **Lumières** : heures bleues et dorées du matin et du soir, lever et coucher de la Lune, avec la direction ; touche une case pour voir le ciel à ce moment-là ; « Me rappeler » crée un rendez-vous de calendrier (.ics) avec une alerte 30 min avant.
  - **Alignement** : vise un repère (clocher, sommet…) avec la cible au centre de l'écran, touche « C'est ici » : l'app liste les jours des 12 prochains mois où le Soleil ou la Lune se lève ou se couche juste derrière ; touche une date pour y aller (l'app peut maintenant afficher l'année suivante).
  - **Mon horizon** : en tournant sur soi-même, la cible suit la ligne d'horizon (toits, montagnes) ; le profil est gardé pour chaque lieu (effaçable) et sert aux heures de lever et de coucher réelles et aux alignements.
  - **Ciel** : les éclipses des deux prochaines années (calculées, visibilité d'ici, part du Soleil cachée, heure du maximum ; touche pour la simuler : croissant de Soleil, totalité avec couronne et ciel sombre, Lune rouge dans l'ombre de la Terre), les pics d'étoiles filantes (nombre par heure, gêne de la Lune, radiant montré dans le ciel), les périodes où le cœur de la Voie lactée est bien visible sans Lune.
- **Constellations** : les 40 plus connues (dans l'onglet Ciel et dans les Réglages), avec celles visibles ce soir et le meilleur moment, sinon leur saison. Touche-en une : son tracé doré s'affiche à sa vraie place, une flèche guide le téléphone, une petite fiche donne son étoile la plus brillante et une phrase de mythologie ; si elle est couchée, « Meilleur moment » y emmène.
- **Zoom profond** (vue Champ) : on peut pincer jusqu'à 2,5° de champ. En zoomant apparaissent 36 000 étoiles de plus (jusqu'à la magnitude 8, chargées au premier grand zoom puis gardées hors ligne), et les galaxies, nébuleuses et amas à leur vraie taille et dans le bon sens, avec leur nom ; touche-en un pour sa fiche (ce que c'est, distance, œil nu / jumelles / télescope). Rien ne change au zoom normal.
- **Système solaire en 3D** : glisser (un ou deux doigts) fait tourner et basculer le système, avec inertie ; pincer zoome ; « Vue du dessus » revient à la vue d'origine. Touche une planète, le Soleil, la Terre ou la Lune : une fiche simple (quelques chiffres clés, un fait marquant, visible ou non cette nuit-là et dans quelle direction), fermée en la glissant vers le bas.
- **Nuit plus noire** : une fois le Soleil bien couché, le fond du ciel devient presque noir (crépuscule progressif) ; à la pleine Lune il reste plus sombre qu'avant avec un léger halo bleuté autour de la Lune. L'éclairage du paysage ne change pas.
- **Oiseaux et cigales** : de temps en temps, un oiseau ou une petite volée traverse le ciel le jour (sauf Désert et Polaire) ; en été, de jour, les cigales chantent dans le Sud de la France et à Tête de Chien (son synthétisé). Deux réglages pour les couper.
- **Écran d'accueil** minimaliste : la date, le lieu, l'heure, le lever et le coucher du Soleil et la Lune ; bouton « Entrer » plat, qui s'enfonce quand on appuie.

## Version 31 (Paris, Bretagne, Canyon ; écran d'accueil)

- **Balcon à Paris** : au dernier étage d'un immeuble du quai, garde-corps en fer forgé, fleurs et table de bistrot. En face, la Seine, ses quais, ses ponts, ses platanes, ses bouquinistes et ses péniches ; Notre-Dame sur l'île de la Cité ; des îlots haussmanniens (façades dessinées, combles de zinc) puis la mer de toits jusqu'aux collines. La tour Eiffel au loin à l'ouest, avec le Panthéon, les Invalides, la tour Montparnasse, le Sacré-Cœur, l'Arc de Triomphe et la Défense. La nuit, les fenêtres et les quais s'allument, la tour Eiffel devient dorée et son phare tourne.
- **Falaises de Bretagne** : en haut d'une falaise de 60 m, face à l'ouest. Une crique en contrebas, des falaises blanches rayées de chaque côté, des aiguilles de roche, l'écume au pied des parois, la lande de bruyère et d'ajoncs, le sentier côtier, le bocage derrière, des voiliers, et un phare dont le faisceau tourne la nuit.
- **Grand canyon** : au bord du plateau, derrière un muret. 1 400 m plus bas, la rivière ; les falaises en gradins gardent leurs couches de roche (calcaire clair, grès, falaises rouges, schistes sombres), des buttes isolées, le plateau de pins et de genévriers.
- Les trois décors suivent la « Qualité du rendu » (densité, maillage, ombres).
- **Écran d'accueil** allégé : les heures clés (heure dorée, aubes et crépuscules civil, nautique, astronomique, nuit aéronautique) dans de grandes cases Matin / Soir lisibles d'un coup d'œil, puis le lever et le coucher de la Lune.

## Version 30 (tirette iPad, environnements à venir)

- **iPad en paysage** : une tirette en haut du panneau latéral. En le tirant vers le bas (ou d'une touche), il se réduit à une petite barre du temps en bas à droite — lecture, heure et curseur — et la vue Champ, Dôme ou Lune occupe tout l'écran. On le remonte de la même façon. Le choix est gardé.
- Menu Environnement : une section **« Bientôt »** avec Paris (un balcon, la tour Eiffel au loin), Bretagne (en haut des falaises) et Canyon (au bord du canyon). Ce ne sont que des rappels : on ne peut pas encore les choisir.

## Version 29 (qualité du rendu, paysages réalistes)

- Réglages : « Qualité des nuages » devient **« Qualité du rendu »** et agit sur tout : netteté de l'image, ombres, nuages, densité des arbres et des herbes, finesse du relief, vagues de la mer.
  - **Économie** : rendu léger (sans ombres, décors simplifiés, 30 images/s au plus) pour ménager la batterie.
  - **Normale** (au premier lancement) : l'équilibre.
  - **Haute** : forêts plus denses, ombres plus fines, relief et sol plus détaillés.
  Le choix est gardé en mémoire.
- **Plage** : la côte landaise vers Bordeaux. On est en haut de la dune face à l'océan à l'ouest : rouleaux de l'Atlantique avec leur écume, sable mouillé, oyats et ganivelles, pinède des Landes derrière, dune du Pilat au sud.
- **Alpes** : un sommet imaginaire de 4 210 m, le plus haut de tous ; autour, des crêtes enneigées plus basses, de grandes vallées glaciaires, des forêts de sapins et de mélèzes, des chalets, un lac. L'horizon s'abaisse comme en vraie altitude.
- **Désert, savane, tropical, forêt du Nord, toundra, polaire** : reliefs en vraies distances (dunes sinueuses et mesas, kopje et volcan, collines de jungle et brume, lacs et granite, toundra et montagnes, falaise de glace et banquise), des milliers d'arbres et de plantes, une vue dégagée autour de l'observateur.
- **Sud de la France** : vignes et village perché. **Nord de la France** : bosquets et hameau.
- **Tête de Chien** : les routes — Grande, Moyenne et Basse Corniche qui suivent le relief, et les lacets de La Turbie vers Monaco, éclairés la nuit.
- Le tempéré ne change pas.

## Version 28 (iPad)

- Sur iPad (et grand écran), textes, boutons, menus et fenêtres sont agrandis pour rester très lisibles.
- **iPad en paysage** : le panneau devient une barre latérale à gauche, toujours dépliée (heure, lecture, frise, Champ / Dôme / Lune, données du Soleil ou de la Lune, courbe et horaires détaillés). Le lieu et la date sont juste au-dessus.
- Le ciel, le dôme et la Lune se centrent dans l'espace libre à droite de la barre.
- Les fenêtres (À observer, Réglages, Calendrier, Nuages, ISS, Environnement…) glissent depuis la droite : le ciel reste visible. On les ferme avec ✕, en touchant le ciel ou en les poussant vers la droite.
- iPad en portrait : même disposition que sur iPhone, en plus grand. L'iPhone ne change pas.

## Version 27 (« À observer » plus vivant)

- Chaque type d'objet a sa couleur (galaxies violettes, nébuleuses roses, amas bleus, Voie lactée turquoise, étoiles filantes dorées), reprise dans les filtres, le liseré des cartes et le halo des vignettes.
- Les cartes ont du relief : reflet en haut, ombre portée, et elles s'enfoncent quand on appuie.
- Le plus bel objet du soir s'affiche en grande carte avec son image et le badge « Le plus beau ce soir ».
- Notes en pastilles colorées, barres des 7 nuits lumineuses dans un petit écrin, ce soir mis en avant.

## Version 26 (Tête de Chien réaliste)

- L'environnement **Tête de Chien** est entièrement refait à partir du **vrai relief** (modèle numérique de terrain, trois niveaux de détail : 12 m autour du belvédère, 50 m jusqu'à Menton et Nice, 200 m jusqu'à l'Italie et l'Estérel). Il est chargé à la première ouverture de l'environnement (environ 450 Ko), puis gardé hors ligne.
- Vers l'est : Monaco en contrebas (immeubles crème aux toits de tuiles, tours de Monte-Carlo, le Rocher et ses jardins), le port Hercule avec sa digue et ses yachts, Cap Martin, Menton et la côte italienne.
- Vers l'ouest : Cap-d'Ail, Cap Ferrat, Villefranche, Nice et Antibes dans la brume.
- Au premier plan : le calcaire blanc du sommet, la garrigue, des milliers de pins d'Alep sur les pentes, le Trophée d'Auguste à La Turbie.
- La nuit, les fenêtres de Monaco et les villes de la côte s'allument.
- En vue Dôme, rien ne dépasse plus du disque.

## Version 25 (À observer : galaxies et phénomènes du ciel)

- Nouveau bouton galaxie dans la colonne de droite, sous le système solaire : la fenêtre « À observer » liste ce qu'on peut voir depuis le lieu choisi les 7 prochaines nuits.
  - Galaxies (Andromède, Triangle, Bode, Cigare, Tourbillon, Moulinet, Sombrero, Nuages de Magellan), nébuleuses (Orion, Lagune, Carène, Anneau, Haltère), amas (Pléiades, Ruche, Double amas de Persée, Hercule, Oméga du Centaure), centre de la Voie lactée.
  - Pluies d'étoiles filantes actives ou dont le pic arrive dans les 3 semaines (Quadrantides, Lyrides, Êta Aquarides, Perséides, Orionides, Léonides, Géminides, Ursides).
  - Pour chaque objet : œil nu, jumelles ou télescope, la note de la nuit (selon la hauteur, l'obscurité et la Lune), le meilleur moment, et 7 petites barres pour les nuits à venir. Filtres par catégorie.
- Toucher un objet ouvre le mode « Observer » : vue Champ en mode nuit permanent, l'objet dessiné à sa vraie place et dans le bon sens, entouré d'un cercle, et une flèche au bord de l'écran quand il est hors champ. Sur téléphone, le suivi réaliste s'active pour viser avec le téléphone. Boutons « Maintenant » et « meilleur moment ».

## Version 24 (écran d'accueil)

- Au démarrage, un écran d'accueil sans paysage donne les heures du jour pour le lieu choisi :
  - Soleil : lever, midi solaire, coucher, durée du jour et écart avec la veille, heure dorée et heure bleue (matin et soir), crépuscules civil, nautique et astronomique, nuit aéronautique (coucher + 30 min jusqu'au lever − 30 min du lendemain) ;
  - Lune : phase, pourcentage éclairé, lever, coucher, prochaines pleine et nouvelle lune.
- Le fond est un dégradé qui suit la hauteur réelle du Soleil : noir la nuit, bleu clair le jour, orangé et rosé au lever et au coucher.
- Le bouton « Entrer » s'enfonce comme un vrai bouton, puis l'app apparaît en fondu.

## Version 23 (Tête de Chien, arbres du Sud)

- Nouvel environnement **Tête de Chien** : la vue depuis le rocher au-dessus de Monaco (550 m). En contrebas, Monaco avec ses immeubles, le port Hercule et ses yachts, et Cap-d'Ail ; à gauche, Roquebrune, le Cap Martin, Menton et la côte italienne jusqu'à Sanremo ; à droite, le Cap Ferrat, Beaulieu, Nice, le Var, le Cap d'Antibes, Cannes et l'Esterel ; derrière, La Turbie et le Trophée d'Auguste. Les lieux sont placés d'après leurs vraies coordonnées (directions et hauteurs apparentes respectées). La nuit, les lumières de la côte s'allument.
- Sud de la France : vrais arbres méditerranéens (pins parasols qui se divisent en branches, pins d'Alep, oliviers, chênes verts) et une oliveraie devant le mas.

## Version 22 (environnements)

- Réglages : une ligne **Environnement** ouvre une galerie avec aperçu de chaque décor. « Automatique » (selon le climat du lieu) reste le choix par défaut.
- Quatre nouveaux lieux, en style minimaliste :
  - **Sommet des Alpes** : on est sur une cime avec une croix de sommet, une vallée de sapins en contrebas et deux chaînes enneigées tout autour.
  - **Plage** : la mer au sud, avec ses vagues, des reflets du Soleil et de la Lune et un voilier ; un parasol, des ganivelles sur les dunes et des pins maritimes.
  - **Sud de la France** : une colline de garrigue au-dessus de la Méditerranée, avec des falaises calcaires, des îles, un mas aux tuiles orange et volets bleus, des pins parasols, des cyprès et un champ de lavande.
  - **Nord de la France** : une plaine de champs cultivés (blé, colza, labours), des haies, des peupliers, des bottes de paille, un clocher de village, une ferme en briques et des éoliennes qui tournent.
- Les fenêtres des maisons s'allument à la tombée de la nuit.
- Le décor s'applique aussi à la vue Dôme ; pour la plage et le sud de la France, la vue s'oriente face à la mer (au sud).

## Version 21 (passage de l'ISS, calendrier, Lune nette)

- **Mode « Passage de l'ISS »** : après « Voir » dans la liste des passages, un écran épuré : l'heure à la seconde, la hauteur, la direction et l'éclat en direct, une barre du lever au coucher (partie visible et entrée dans l'ombre marquées), ⏮ pour rejouer, vitesse ×1 / ×5 / ×20 et « Suivre » pour garder l'ISS au centre. La croix ramène exactement à la vue d'avant.
- Les noms des satellites visibles s'affichent à côté d'eux (ISS, Tiangong, Hubble et les 6 plus brillants).
- « Suivi réaliste » passe dans le menu, en tête des options.
- Le menu s'ouvre depuis son bouton (☰ devient ✕, les lignes apparaissent en cascade).
- Système solaire : un calendrier à côté de la date pour choisir un jour précis.
- Vue Lune : plus de voile par défaut ; « Couleurs réalistes » ajoute la teinte et la lumière cendrée.

## Version 20 (menu, météo, satellites)

- Nouveau rangement : à droite seulement Soleil, Système solaire et Menu ☰. Le menu est une liste claire (Viser / Afficher / Réglages) avec des interrupteurs, et ne montre que les options utiles à la vue en cours.
- Météo réaliste (vue Champ) : nuages bas, moyens et hauts, pluie, neige, orages et brouillard d'après les prévisions Open-Meteo de l'heure affichée (d'hier à +7 jours), avec une petite étiquette météo.
- Satellites : l'ISS, Tiangong et Hubble avec leur nom, et ~150 satellites brillants (orbites CelesTrak, calcul SGP4), visibles quand ils sont éclairés et que le ciel est sombre. Trace du passage de l'ISS, et fenêtre « Passages de l'ISS » avec un bouton Voir.
- « Éteindre le Soleil » (vue Champ et suivi réaliste) : le ciel de nuit apparaît en plein jour, le Soleil marqué par un disque doré.
- À l'ouverture, la vue Champ regarde le sud (le nord dans l'hémisphère sud) ; plus de message « Glisse ».
- Curseur de l'heure fluide même avec le panneau déplié ; trajectoire du Soleil bien droite à l'horizon.

## Version 19 (planètes, suivi réaliste)

- Vue Champ et Dôme : les 5 planètes visibles à l'œil nu (Mercure, Vénus, Mars, Jupiter, Saturne) à leur vraie position, avec leur éclat et leur couleur réels, et leur nom en doré. Bouton « Planètes » dans le menu « + ».
- Réglages → « Suivi réaliste » : en vue Champ, le ciel suit l'orientation du téléphone (gyroscope + boussole). Bouton « Caler » pour corriger la boussole en visant le Soleil, la Lune ou une planète brillante au centre de l'écran.
- Le menu « + » se range sur plusieurs colonnes quand il manque de place.

## Version 18 (système solaire, retouches)

- Le système solaire reste parfaitement immobile quand la liste des planètes visibles change de longueur : sa place est calculée une fois, comme si la liste était pleine.
- Plus de boutons Champ / Dôme / Lune dans ce mode : une croix en haut à droite (à la place du « + ») ramène à la vue précédente.
- Réglage fin : flèches ‹ › de chaque côté de la barre (un appui = un jour ; maintenues, les jours défilent doucement puis plus vite) et nouvelle vitesse de lecture 1 semaine/s.

## Version 17 (système solaire)

- Nouveau bouton « Système solaire » dans le menu « + » : le Soleil au centre (avec son halo), les huit planètes sur des orbites également espacées, vues du dessus, sans halo ; une petite traînée montre le chemin parcouru ces derniers mois ; la Lune tourne autour de la Terre.
- Positions par les éléments képlériens moyens du JPL (vérifiées sur les oppositions de Mars, Jupiter et Saturne et l'élongation de Vénus).
- En haut : « Planètes visibles », la liste des planètes visibles à l'œil nu la nuit choisie depuis le lieu de l'appli (moment de la nuit, direction, heures). Les planètes visibles ont leur nom en doré sur le dessin.
- En bas : barre de temps « univers » étoilée sur 12 ans (6 ans avant, 6 ans après), lecture à 1 mois/s, 6 mois/s ou 2 ans/s ; toucher la date revient à aujourd'hui ; Champ / Dôme / Lune pour revenir aux autres vues (la date suit si elle est dans l'année en cours).
- La vue 3D est en pause pendant ce mode (économie de batterie). Mise en page adaptée au paysage.

## Version 16 (appuis rapides)

- Feuilles (date, nuages, réglages) : pendant leur fermeture, le fond ne capte plus les appuis. Avant, il avalait les appuis rapides qui suivaient et repoussait sa disparition à chaque appui : les boutons semblaient bloqués.
- Shaders compilés à l'avance après le démarrage, quand l'écran est au repos (vue dôme, trajectoire, Lune, Soleil levé ou couché, nuages, bruit 3D des nuages) : plus de compilation au premier usage, qui figeait l'iPhone.
- Nuages : la mesure de lumière à travers les nuages est lue de façon asynchrone (une lecture directe faisait attendre le GPU, 60 à 80 ms à chaque changement) ; la résolution des nuages change par paliers, au plus toutes les 1,5 s (plus de réallocation d'images à chaque image).
- La toile n'est plus réinitialisée à chaque changement de vue si sa taille ne change pas.
- Choix des nuages : les cartes sont mises à jour au lieu d'être reconstruites à chaque appui.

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
