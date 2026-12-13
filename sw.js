// Service worker : met toute l'application en cache pour un usage hors ligne.
const V = 'wasatch-rando-v13';
const FILES = ['./', 'index.html', 'data.js', 'names.js', 'bus.js', 'resorts.js', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'tiles/index.json', 'tiles/e0.webp', 'tiles/e1.webp', 'tiles/h0.webp', 'tiles/h1.webp', 'tiles/h2.webp', 'tiles/h3.webp', 'tiles/h4.webp', 'tiles/h5.webp', 'tiles/h6.webp', 'tiles/h7.webp', 'tiles/h8.webp', 'tiles/h9.webp', 'tiles/h10.webp', 'tiles/h11.webp', 'tiles/h12.webp', 'tiles/h13.webp', 'tiles/h14.webp', 'tiles/h15.webp', 'tiles/h16.webp', 'tiles/h17.webp', 'tiles/h18.webp', 'tiles/h19.webp', 'tiles/h20.webp', 'tiles/h21.webp', 'tiles/h22.webp', 'tiles/h23.webp', 'tiles/h24.webp', 'tiles/h25.webp', 'tiles/s0.webp', 'tiles/s1.webp', 'tiles/s2.webp', 'tiles/s3.webp', 'tiles/s4.webp', 'tiles/s5.webp', 'tiles/s6.webp', 'tiles/s7.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && (new URL(e.request.url).origin === location.origin || /fonts\.g|cdnjs\.cloudflare/.test(e.request.url))) {
      const copy = r.clone(); caches.open(V).then(c => c.put(e.request, copy));
    }
    return r;
  }).catch(() => caches.match('index.html'))));
});
