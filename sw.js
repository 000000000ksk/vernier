const CACHE_NAME = 'vernier-v1910';
const ASSETS = [
  "./",
  "./index.html",
  "./vernier.css",
  "./math-ui.js",
  "./glossary.js",
  "./space3d.js",
  "./sim-math-ia.js",
  "./doc-math-ia.js",
  "./sim-math-iib.js",
  "./doc-math-iib.js",
  "./sim-math-iiic.js",
  "./doc-math-iiic.js",
  "./sim-phys-mech.js",
  "./doc-phys-mech.js",
  "./sim-phys-wave-thermo.js",
  "./doc-phys-wave-thermo.js",
  "./sim-phys-em-atom.js",
  "./doc-phys-em-atom.js",
  "./sim-uni.js",
  "./doc-uni.js",
  "./plotter.js",
  "./quiz-bank-extra.js",
  "./scanner.js",
  "./missions-templates.js",
  "./foundations.js",
  "./app.js"
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () { return self.skipWaiting(); })
  );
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
    fetch(e.request).then(function (res) {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(e.request, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(e.request);
    })
  );
});
