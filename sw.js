const CACHE_NAME = 'vernier-v040';
const ASSETS = [
  './',
  './index.html',
  './vernier.css',
  './math-ui.js',
  './glossary.js',
  './space3d.js',
  './pack-hs-math.js',
  './pack-hs-phys.js',
  './pack-uni.js',
  './app.js'
];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(function (c) { return c.addAll(ASSETS); }).catch(function () {}));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(function (res) {
      if (res && res.ok) {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(function (c) { c.put(e.request, clone); }).catch(function () {});
      }
      return res;
    }).catch(function () {
      return caches.match(e.request);
    })
  );
});
