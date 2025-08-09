const CACHE_NAME = 'batkings-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './sw.js',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  event.respondWith(
    caches.match(request).then(resp => {
      return resp || fetch(request).then(networkResp => {
        // Optionally cache new GET requests from same origin
        try {
          const url = new URL(request.url);
          if (url.origin === location.origin) {
            const copy = networkResp.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
        } catch(e) {}
        return networkResp;
      }).catch(() => caches.match('./index.html'));
    })
  );
});