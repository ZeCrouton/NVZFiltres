# NVZ Filtres – version web

Filtres et effets photo originaux, 100 % gratuits. Tout se fait dans le navigateur : les photos ne quittent pas l'appareil.

- `index.html` : l'appli (le même fichier que dans l'APK, `app/src/main/assets/index.html`)
- `stickers/` : stickers (et vignettes dans `stickers/t/`)
- `manifest.webmanifest` + `sw.js` : appli installable (« Ajouter à l'écran d'accueil »), fonctionne hors ligne, reçoit les photos via « Partager » sur Android
- Moteurs IA facultatifs (détourage, correcteur, profondeur) : téléchargés une seule fois depuis Hugging Face, puis gardés en cache
- Correcteur : MI-GAN (remplissage IA) suivi d'une finition (raccord de teinte, grain recréé d'après la photo), pinceau ou contour libre, et bouton « autre méthode » (morceaux voisins, sans IA) pour la dernière correction
- Détourage « Précis » : BiRefNet Lite (licence MIT, [clevr-tools/birefnet-lite-web](https://huggingface.co/clevr-tools/birefnet-lite-web)), ONNX Runtime Web 1.31.1 dans un Worker. Passe 1 sur toute la photo, passe 2 zoomée sur le sujet s'il est petit, fusion facultative avec ISNet (ordinateur WebGPU, si déjà installé), puis nettoyage du masque (îlots isolés, petits trous) et affinage des bords. Le mode Rapide (ISNet) profite du même nettoyage.

- Effets : choix de la cible (« Toute la photo », « Le sujet », « L'arrière-plan »). Le sujet est détecté automatiquement (même moteur que le détourage) ; le sujet et l'arrière-plan ont chacun leur effet (`st.e` / `st.e2`) et leur Force (`st.ek` / `st.ek2`). Le pinceau sert à corriger la zone détectée.

- Photo 3D et Vertigo : reprojection 2,5D continue (sans découpage sujet/fond). La profondeur IA est recalée sur les contours de la photo (filtre guidé), projetée vers le nouveau point de vue (z-buffer), puis chaque point va chercher sa couleur dans la photo ; les zones révélées sont reconstruites en prolongeant le fond. La Force règle le relief / l'intensité. Sans moteur de profondeur, une profondeur de secours est utilisée.

## Hébergement
GitHub Pages (dépôt public), branche `main`, dossier `/ (root)` : https://zecrouton.github.io/NVZFiltres/

## Mise à jour
Quand l'`index.html` de l'APK change, recopier ce fichier ici (et les stickers s'ils changent), puis commit + push : le site se met à jour tout seul.

- Photo 3D au gyroscope : effet « Photo 3D » (profondeur activée) → bouton « 📱 Photo 3D au gyroscope ». Visualiseur WebGL plein écran : la photo bouge en relief selon l'inclinaison du téléphone (`deviceorientation`, autorisation demandée sur iPhone ; repli doigt/souris). Réglage « Relief », bouton « Recentrer ». Code : `open3D()` et `V3*` dans `index.html`.
- Export de la photo 3D : bouton « Exporter » du visualiseur → un fichier `.html` autonome (photo + profondeur + visualiseur WebGL) qui bouge au gyroscope dans n'importe quel navigateur. Sur iPhone, l'autorisation de mouvement exige une page ouverte en https.

- Montage de photos : bouton « Montage » en haut (ou « Enregistrer » puis « Montage »). Écran plein format indépendant de l'éditeur : 7 formats (Carré, Portrait 4:5, Story 9:16, Paysage 16:9, Photo 3:2, Portrait 2:3, A4), de 2 à 9 photos, dispositions en grille, mosaïque ou bandes obliques, cadres de séparation réglables (séparation, marge, arrondi, couleur). Chaque case se cadre au doigt (glisser, pincer) ; « Photo en cours » ajoute la photo de l'éditeur avec ses effets, « Appliquer mon rendu actuel » passe le filtre et les effets à toutes les photos. Code : `MGL` (dispositions), `mgGeo` / `mgDraw` (dessin), `mgSave` (export JPEG) dans `index.html`.
