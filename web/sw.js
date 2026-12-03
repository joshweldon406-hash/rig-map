// Keeps the app opening with no signal, and picks up new versions on the next open.
const CACHE = 'rigmap-v1';            // replaced with the build number on every release
const STATIC = ['d3.min.js', 'topojson-client.min.js', 'fb.js', 'counties-10m.json', 'places.json', 'icons/rigmap-red-192.png', 'icons/rigmap-red-512.png'];
const FRESH = ['./', 'index.html', 'config.js', 'manifest.webmanifest'];
self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's own cache so a new release never stores yesterday's files
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([...STATIC, ...FRESH].map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const name = u.pathname.split('/').pop();
  if (name && STATIC.some(s => s.endsWith(name))) {
    // big files that only change with a release: this release's copy, else the network
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => { c.put(e.request, res.clone()); return res; }))));
  } else {
    // the page itself: always ask the server first (no browser cache), fall back to the saved copy offline
    e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })
      .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return res; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
  }
});
