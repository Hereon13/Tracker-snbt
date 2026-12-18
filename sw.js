// Naikkan angka versi setiap kali kamu mengubah index.html, supaya HP mengambil versi terbaru.
const V = 'snbt-v1';
const FILES = ['./', 'index.html', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  // AI Tutor (/api) selalu lewat internet, tidak disimpan di cache
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith(
    caches.match(r).then(hit => hit || fetch(r).then(n => {
      const copy = n.clone(); caches.open(V).then(c => c.put(r, copy)); return n;
    }).catch(() => caches.match('index.html')))
  );
});
