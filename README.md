# NVZ Filtres – version web

Filtres et effets photo originaux, 100 % gratuits. Tout se fait dans le navigateur : les photos ne quittent pas l'appareil.

- `index.html` : l'appli (le même fichier que dans l'APK, `app/src/main/assets/index.html`)
- `stickers/` : stickers (et vignettes dans `stickers/t/`)
- `manifest.webmanifest` + `sw.js` : appli installable (« Ajouter à l'écran d'accueil »), fonctionne hors ligne, reçoit les photos via « Partager » sur Android
- Moteurs IA facultatifs (détourage, correcteur, profondeur) : téléchargés une seule fois depuis Hugging Face, puis gardés en cache
- Détourage « Précis (bêta) », web seulement : BiRefNet Lite (licence MIT, [clevr-tools/birefnet-lite-web](https://huggingface.co/clevr-tools/birefnet-lite-web)), ONNX Runtime Web 1.31.1 dans un Worker

## Hébergement
GitHub Pages (dépôt public), branche `main`, dossier `/ (root)` : https://zecrouton.github.io/NVZFiltres/

## Mise à jour
Quand l'`index.html` de l'APK change, recopier ce fichier ici (et les stickers s'ils changent), puis commit + push : le site se met à jour tout seul.
