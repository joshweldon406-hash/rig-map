// Keeps the app opening with no signal. Big files are cached once; the page itself checks for updates first.
const CACHE = 'rigmap-v1';
const STATIC = ['d3.min.js', 'topojson-client.min.js', 'fb.js', 'counties-10m.json', 'places.json', 'icons/icon-192.png', 'icons/icon-512.png'];
const FRESH = ['./', 'index.html', 'config.js', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll([...STATIC, ...FRESH])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const name = u.pathname.split('/').pop();
  if (STATIC.some(s => s.endsWith(name)) && name) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return res; })));
  } else {
    e.respondWith(fetch(e.request).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return res; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
  }
});
