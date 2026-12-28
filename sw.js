const CACHE_NAME = 'neuroicu-companion-v2';
const ASSETS = [
  './',
  './index.html',
  './cardiac-pocus.html',
  './manifest.json',
  './icon.svg',
  './css/styles.css',
  './js/icons.js',
  './js/units.js',
  './js/data-chapters.js',
  './js/data-drugs.js',
  './js/data-reference.js',
  './js/data-quiz.js',
  './js/calculators.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' })))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Latest version first. Falls back to the saved copy when offline or if the network takes over 3 seconds.
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const fresh = fetch(request, { cache: 'no-cache' }).then(async (res) => {
    if (res.status === 200 && res.type === 'basic') {
      const copy = res.clone();
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, copy);
    }
    return res;
  });
  event.waitUntil(fresh.catch(() => {}));
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (!cached) return fresh;
    const timeout = new Promise((resolve) => setTimeout(() => resolve(cached), 3000));
    return Promise.race([fresh.catch(() => cached), timeout]);
  })());
});
