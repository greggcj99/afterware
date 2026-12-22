// Afterware service worker: keeps the builder and the runner working offline.
const VERSION = 'aw-v49';
const SHELL = [
  './', 'index.html', 'run.html', 'styles.css', 'manifest.webmanifest',
  'js/app.js', 'js/run.js', 'js/store.js', 'js/runtime.js', 'js/ai.js', 'js/starters.js', 'js/shelf/home.js', 'js/shelf/out.js', 'js/shelf/money.js', 'js/shelf/people.js', 'js/shelf/fun.js', 'js/shelf/health.js', 'js/shelf/tools.js', 'js/kit.js', 'js/kit2.js', 'js/engines.js', 'js/collections.js', 'js/icons.js', 'js/glyphs.js', 'js/backup.js',
  'fonts/fonts.css', 'fonts/fraunces.woff2', 'fonts/fraunces-italic.woff2', 'fonts/plex-sans-400.woff2', 'fonts/plex-sans-400-italic.woff2', 'fonts/plex-sans-500.woff2', 'fonts/plex-sans-600.woff2', 'fonts/plex-mono-400.woff2', 'fonts/plex-mono-500.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  // Skip the browser's own cache, so an update never mixes old and new files.
  const fresh = SHELL.map((url) => new Request(url, { cache: 'reload' }));
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(fresh)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Same-origin GETs: answer from cache at once, refresh the cache in the background.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const hit = await cache.match(req, { ignoreSearch: true });
      const net = fetch(req)
        .then((res) => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => hit);
      return hit || net;
    }),
  );
});
