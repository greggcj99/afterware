// Afterware service worker: keeps the builder and the runner working offline.
const VERSION = 'aw-v46';
const SHELL = [
  './', 'index.html', 'run.html', 'styles.css', 'manifest.webmanifest',
  'js/app.js', 'js/run.js', 'js/store.js', 'js/runtime.js', 'js/ai.js', 'js/starters.js', 'js/more-apps.js', 'js/shelf-3.js', 'js/shelf-4.js', 'js/shelf-5.js', 'js/shelf-6.js', 'js/shelf-7.js', 'js/shelf-8.js', 'js/shelf-9.js', 'js/shelf-10.js', 'js/shelf-11.js', 'js/shelf-12.js', 'js/shelf-13.js', 'js/shelf-14.js', 'js/shelf-15.js', 'js/shelf-16.js', 'js/shelf-17.js', 'js/shelf-18.js', 'js/shelf-19.js', 'js/shelf-20.js', 'js/shelf-21.js', 'js/shelf-22.js', 'js/shelf-23.js', 'js/shelf-24.js', 'js/shelf-25.js', 'js/shelf-26.js', 'js/shelf-27.js', 'js/shelf-28.js', 'js/shelf-29.js', 'js/shelf-30.js', 'js/shelf-31.js', 'js/shelf-32.js', 'js/shelf-33.js', 'js/shelf-34.js', 'js/shelf-35.js', 'js/shelf-36.js', 'js/shelf-37.js', 'js/shelf-38.js', 'js/shelf-39.js', 'js/shelf-40.js', 'js/shelf-41.js', 'js/shelf-42.js', 'js/shelf-43.js', 'js/shelf-44.js', 'js/shelf-45.js', 'js/shelf-46.js', 'js/shelf-47.js', 'js/shelf-48.js', 'js/shelf-49.js', 'js/shelf-50.js', 'js/shelf-51.js', 'js/shelf-52.js', 'js/shelf-53.js', 'js/shelf-54.js', 'js/shelf-55.js', 'js/shelf-56.js', 'js/shelf-57.js', 'js/shelf-58.js', 'js/shelf-59.js', 'js/shelf-60.js', 'js/shelf-61.js', 'js/shelf-62.js', 'js/kit.js', 'js/kit2.js', 'js/engines.js', 'js/collections.js', 'js/icons.js', 'js/glyphs.js', 'js/backup.js',
  'fonts/fonts.css', 'fonts/fraunces.woff2', 'fonts/fraunces-italic.woff2', 'fonts/plex-sans-400.woff2', 'fonts/plex-sans-400-italic.woff2', 'fonts/plex-sans-500.woff2', 'fonts/plex-sans-600.woff2', 'fonts/plex-mono-400.woff2', 'fonts/plex-mono-500.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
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
