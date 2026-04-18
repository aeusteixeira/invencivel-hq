const VERSION = 'invencivel-v2';
const SHELL = [
  './',
  'index.html',
  'reader.html',
  'manifest.webmanifest',
  'icon.svg',
  'icon-maskable.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Never cache PDFs (large, many issues) — stream from network only.
  if (url.pathname.endsWith('.pdf')) return;

  // Covers: stale-while-revalidate.
  if (url.pathname.includes('/covers/')) {
    e.respondWith(
      caches.open(VERSION).then(async cache => {
        const cached = await cache.match(req);
        const network = fetch(req).then(resp => {
          if (resp && resp.ok) cache.put(req, resp.clone());
          return resp;
        }).catch(() => cached);
        return cached || network;
      })
    );
    return;
  }

  // Same-origin shell/assets: cache-first with network fallback.
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(req).then(cached => cached || fetch(req).then(resp => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(VERSION).then(c => c.put(req, clone));
        }
        return resp;
      }).catch(() => caches.match('index.html')))
    );
    return;
  }

  // Cross-origin (fonts, pdf.js CDN): network, fall back to cache.
  e.respondWith(
    fetch(req).then(resp => {
      if (resp && resp.ok) {
        const clone = resp.clone();
        caches.open(VERSION).then(c => c.put(req, clone));
      }
      return resp;
    }).catch(() => caches.match(req))
  );
});
