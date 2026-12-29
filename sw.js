const CACHE_NAME = 'neuroicu-companion-v11';
const ASSETS = [
  './',
  './index.html',
  './cardiac-pocus.html',
  './prognosticator.html',
  './css/prognosticator.css',
  './js/prognosticator-icons.js',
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

// POCUS pictures: saved in the background, so a slow download never blocks the app
const POCUS_IMAGES = [
  './img/pocus/clip-plax.webp',
  './img/pocus/clip-psax.webp',
  './img/pocus/clip-a4c.webp',
  './img/pocus/clip-sc.webp',
  './img/pocus/clip-ivc.webp',
  './img/pocus/dsign.webp',
  './img/pocus/eff-a4c.webp',
  './img/pocus/eff-sc.webp',
  './img/pocus/fac-ed.webp',
  './img/pocus/fac-es.webp',
  './img/pocus/hero-tr0.webp',
  './img/pocus/hero-tr1.webp',
  './img/pocus/hero-tr2.webp',
  './img/pocus/hero-tr3.webp',
  './img/pocus/hero-tr4.webp',
  './img/pocus/hero-tr5.webp',
  './img/pocus/hero-tr6.webp',
  './img/pocus/hero0.webp',
  './img/pocus/hero1.webp',
  './img/pocus/hero2.webp',
  './img/pocus/hero3.webp',
  './img/pocus/hero4.webp',
  './img/pocus/hero5.webp',
  './img/pocus/hero6.webp',
  './img/pocus/ivc.webp',
  './img/pocus/lv-big.webp',
  './img/pocus/rv-big.webp',
  './img/pocus/rv-measure.webp',
  './img/pocus/rvot.webp',
  './img/pocus/rvs.webp',
  './img/pocus/sim-blines.webp',
  './img/pocus/sim-coll.webp',
  './img/pocus/sim-ea.webp',
  './img/pocus/sim-ef.webp',
  './img/pocus/sim-eff.webp',
  './img/pocus/sim-epss.webp',
  './img/pocus/sim-fac.webp',
  './img/pocus/sim-grad.webp',
  './img/pocus/sim-inflow.webp',
  './img/pocus/sim-ivc.webp',
  './img/pocus/sim-lav.webp',
  './img/pocus/sim-lvot.webp',
  './img/pocus/sim-mapse.webp',
  './img/pocus/sim-root.webp',
  './img/pocus/sim-rvlv.webp',
  './img/pocus/sim-rvot.webp',
  './img/pocus/sim-rvs.webp',
  './img/pocus/sim-rvwall.webp',
  './img/pocus/sim-tapse.webp',
  './img/pocus/sim-tdi.webp',
  './img/pocus/sim-tr.webp',
  './img/pocus/sim-vpeak.webp',
  './img/pocus/sim-vti.webp',
  './img/pocus/tapse.webp',
  './img/pocus/tr-colour.webp',
  './img/pocus/tr-cw.webp',
  './img/pocus/vexus-hv.webp',
  './img/pocus/vexus-pv.webp',
  './img/pocus/vexus-rv.webp',
  './img/pocus/view-a4c.webp',
  './img/pocus/view-plax.webp',
  './img/pocus/view-psax.webp',
  './img/pocus/view-sc.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' })))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(POCUS_IMAGES)).catch(() => {}));
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('neuroicu-companion-') && k !== CACHE_NAME).map((k) => caches.delete(k)))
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
