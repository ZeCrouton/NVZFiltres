/* NVZ Filtres – service worker : appli installable, hors ligne, et réception de photos via « Partager ». */
const CACHE = 'nvz-app-v13';
const BASE = new URL('./', self.location).href;
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('nvz-app-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);

  // Photos reçues depuis le menu « Partager » du téléphone (appli installée)
  if (req.method === 'POST' && url.href.startsWith(BASE) && url.pathname.endsWith('/partage')) {
    e.respondWith((async () => {
      try {
        const form = await req.formData();
        const files = form.getAll('photos').filter(f => f && f.type && f.type.startsWith('image/'));
        await caches.delete('nvz-share');
        const c = await caches.open('nvz-share');
        await Promise.all(files.map((f, i) => c.put(`${BASE}__partage/${i}`,
          new Response(f, { headers: { 'content-type': f.type, 'x-name': encodeURIComponent(f.name || 'photo.jpg') } }))));
      } catch (err) {}
      return Response.redirect(BASE + '?share=1', 303);
    })());
    return;
  }

  // Seuls les fichiers du site passent ici ; les moteurs IA et polices gardent leur propre cache
  if (req.method !== 'GET' || !url.href.startsWith(BASE)) return;

  // Réseau d'abord (toujours la dernière version), cache si hors ligne
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const res = await fetch(req, { cache: 'no-cache' });
      if (res.ok && res.type === 'basic') c.put(req, res.clone());
      return res;
    } catch (err) {
      return (await c.match(req, { ignoreSearch: true })) ||
        (req.mode === 'navigate' ? await c.match('index.html') : Response.error());
    }
  })());
});
