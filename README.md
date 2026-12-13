# NVZ Filtres – version web

Filtres et effets photo originaux, 100 % gratuits. Tout se fait dans le navigateur : les photos ne quittent pas l'appareil.

- `index.html` : l'appli (le même fichier que dans l'APK, `app/src/main/assets/index.html`)
- `stickers/` : stickers (et vignettes dans `stickers/t/`)
- `manifest.webmanifest` + `sw.js` : appli installable (« Ajouter à l'écran d'accueil »), fonctionne hors ligne, reçoit les photos via « Partager » sur Android
- Moteurs IA facultatifs (détourage, correcteur, profondeur) : téléchargés une seule fois depuis Hugging Face, puis gardés en cache
- Correcteur : MI-GAN (remplissage IA) suivi d'une finition (raccord de teinte, grain recréé d'après la photo), pinceau ou contour libre, et bouton « autre méthode » (morceaux voisins, sans IA) pour la dernière correction
- Détourage « Précis » : BiRefNet Lite (licence MIT, [clevr-tools/birefnet-lite-web](https://huggingface.co/clevr-tools/birefnet-lite-web)), ONNX Runtime Web 1.31.1 dans un Worker. Passe 1 sur toute la photo, passe 2 zoomée sur le sujet s'il est petit, fusion facultative avec ISNet (ordinateur WebGPU, si déjà installé), puis nettoyage du masque (îlots isolés, petits trous) et affinage des bords. Le mode Rapide (ISNet) profite du même nettoyage.

- Effets : classés par catégories (Populaires, Lumière & flou, Rétro & glitch, Artistique, Couleur, Déformation, Sujet (IA), Ambiance) ; l'ordre d'affichage est `ECAT`/`EOR`, les indices de `EF` ne bougent jamais (les recettes en dépendent : toujours ajouter un nouvel effet à la fin de `EF`). Aura et « Une couleur » sont des effets (couleurs dans `st.ac` / `st.ah`).
- Effets : choix de la cible (« Toute la photo », « Le sujet », « L'arrière-plan »). Le sujet est détecté automatiquement (même moteur que le détourage) ; le sujet et l'arrière-plan ont chacun leur effet (`st.e` / `st.e2`) et leur Force (`st.ek` / `st.ek2`). Le pinceau sert à corriger la zone détectée.

## Hébergement
GitHub Pages (dépôt public), branche `main`, dossier `/ (root)` : https://zecrouton.github.io/NVZFiltres/

## Mise à jour
Quand l'`index.html` de l'APK change, recopier ce fichier ici (et les stickers s'ils changent), puis commit + push : le site se met à jour tout seul.
