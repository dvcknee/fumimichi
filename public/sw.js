const CACHE_NAME = 'fumimichi-offline-v4.0';
const CORE_SHELL_URLS = [
  '/',
  '/favicon.svg',
  '/favicon-32x32.png',
  '/apple-touch-icon.png',
  '/icon-192.png',
  '/site.webmanifest',
];

function extractAppShellAssetsFromHtml(htmlText) {
  const matches = htmlText.match(/\/assets\/[A-Za-z0-9._-]+\.(?:js|css)/g);
  if (!matches) return [];
  return Array.from(new Set(matches));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        await cache.addAll(CORE_SHELL_URLS);
        try {
          const rootRes = await cache.match('/');
          if (rootRes) {
            const html = await rootRes.clone().text();
            const shellAssets = extractAppShellAssetsFromHtml(html);
            if (shellAssets.length > 0) {
              await cache.addAll(shellAssets);
            }
          }
        } catch {
          // App shell assets will also be cached on demand or via offline preloader
        }
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (key !== CACHE_NAME && key.startsWith('fumimichi-offline-')) {
              return caches.delete(key);
            }
            return Promise.resolve(false);
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') {
    return;
  }

  const url = new URL(req.url);

  // Never cache cross-origin API or dynamic /api/* auth & sync routes
  if (url.origin === self.location.origin && url.pathname.startsWith('/api/')) {
    return;
  }

  // Allow caching Google Fonts stylesheets and font files for clean offline typography
  const isGoogleFont =
    url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';

  if (url.origin !== self.location.origin && !isGoogleFont) {
    return;
  }

  // 1. Immutable hashed Vite bundles (/assets/*) & static icons/fonts -> Cache-First
  const isImmutableAsset =
    isGoogleFont ||
    url.pathname.startsWith('/assets/') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.ico') ||
    url.pathname.endsWith('.webmanifest');

  if (isImmutableAsset) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) {
          return cached;
        }
        return fetch(req).then((networkRes) => {
          if (networkRes && networkRes.ok) {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return networkRes;
        });
      })
    );
    return;
  }

  // 2. SPA HTML Document Navigation (/, /lesson/*, /roadmap/*, /kana-chart, etc.) -> Network-First with cached '/' fallback
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.ok) {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/', clone));
          }
          return networkRes;
        })
        .catch(() =>
          caches.match(req).then((exact) => exact || caches.match('/'))
        )
    );
  }
});
