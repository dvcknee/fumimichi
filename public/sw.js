const SHELL_CACHE_NAME = 'fumimichi-shell-v6.8';
const MEDIA_CACHE_NAME = 'fumimichi-media-v1';

const CORE_SHELL_URLS = [
  '/',
  '/favicon.svg',
  '/favicon-32x32.png',
  '/apple-touch-icon.png',
  '/icon-192.png',
  '/site.webmanifest',
];

const CORE_MEDIA_URLS = [
  '/images/hero_island.webp',
  '/images/michi_scholar.webp',
  '/fonts/be-vietnam-pro-400-vietnamese.woff2',
  '/fonts/be-vietnam-pro-400-latin-ext.woff2',
  '/fonts/be-vietnam-pro-400-latin.woff2',
  '/fonts/be-vietnam-pro-600-vietnamese.woff2',
  '/fonts/be-vietnam-pro-600-latin-ext.woff2',
  '/fonts/be-vietnam-pro-600-latin.woff2',
  '/fonts/be-vietnam-pro-700-vietnamese.woff2',
  '/fonts/be-vietnam-pro-700-latin-ext.woff2',
  '/fonts/be-vietnam-pro-700-latin.woff2',
  '/fonts/jetbrains-mono-400-vietnamese.woff2',
  '/fonts/jetbrains-mono-400-latin-ext.woff2',
  '/fonts/jetbrains-mono-400-latin.woff2',
  '/fonts/jetbrains-mono-600-vietnamese.woff2',
  '/fonts/jetbrains-mono-600-latin-ext.woff2',
  '/fonts/jetbrains-mono-600-latin.woff2',
];

function extractAppShellAssetsFromHtml(htmlText) {
  const matches = htmlText.match(/\/assets\/[A-Za-z0-9._-]+\.(?:js|css)/g);
  if (!matches) return [];
  return Array.from(new Set(matches));
}

async function buildAudioResponseFromCache(req, cachedRes) {
  const rangeHeader = req.headers.get('range');
  if (!rangeHeader) {
    return cachedRes;
  }
  const match = /^bytes=(\d+)-(\d*)$/i.exec(rangeHeader.trim());
  if (!match) {
    return cachedRes;
  }
  const buf = await cachedRes.clone().arrayBuffer();
  const total = buf.byteLength;
  const start = Number(match[1]);
  const rawEnd = match[2] ? Number(match[2]) : total - 1;
  const end = Math.min(rawEnd, total - 1);
  if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` },
    });
  }
  const sliced = buf.slice(start, end + 1);
  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cachedRes.headers.get('Content-Type') || 'audio/mpeg',
      'Accept-Ranges': 'bytes',
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': String(sliced.byteLength),
    },
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(SHELL_CACHE_NAME).then(async (shellCache) => {
        await shellCache.addAll(CORE_SHELL_URLS);
        try {
          const rootRes = await shellCache.match('/');
          if (rootRes) {
            const html = await rootRes.clone().text();
            const shellAssets = extractAppShellAssetsFromHtml(html);
            if (shellAssets.length > 0) {
              await shellCache.addAll(shellAssets);
            }
          }
        } catch {
          // App shell assets will also be cached on demand or via offline preloader
        }
      }),
      caches.open(MEDIA_CACHE_NAME).then((mediaCache) => mediaCache.addAll(CORE_MEDIA_URLS)),
    ]).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            // Preserve MEDIA_CACHE_NAME across shell deployments so downloaded MP3s and fonts stay intact
            if (key === MEDIA_CACHE_NAME || key === SHELL_CACHE_NAME) {
              return Promise.resolve(false);
            }
            if (key.startsWith('fumimichi-offline-') || key.startsWith('fumimichi-shell-')) {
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

  // 1. On-demand Listening Audio (/audio/*.mp3) -> Persist in long-lived MEDIA_CACHE_NAME (full 200 response)
  if (url.origin === self.location.origin && url.pathname.startsWith('/audio/') && url.pathname.endsWith('.mp3')) {
    event.respondWith(
      caches.open(MEDIA_CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(url.pathname);
        if (cached) {
          return buildAudioResponseFromCache(req, cached);
        }
        try {
          const fullRes = await fetch(url.pathname, { credentials: 'same-origin' });
          if (fullRes && fullRes.status === 200) {
            await cache.put(url.pathname, fullRes.clone());
            return buildAudioResponseFromCache(req, fullRes);
          }
          return fullRes;
        } catch {
          return fetch(req);
        }
      })
    );
    return;
  }

  // 2A. Fonts & island artwork -> Persist in MEDIA_CACHE_NAME across releases
  const isPersistentMedia =
    isGoogleFont ||
    url.pathname.startsWith('/fonts/') ||
    url.pathname.startsWith('/images/') ||
    url.pathname.endsWith('.woff2') ||
    url.pathname.endsWith('.webp');

  if (isPersistentMedia) {
    event.respondWith(
      caches.open(MEDIA_CACHE_NAME).then(async (mediaCache) => {
        const cached = await mediaCache.match(req);
        if (cached) {
          return cached;
        }
        const networkRes = await fetch(req);
        if (networkRes && networkRes.status === 200) {
          await mediaCache.put(req, networkRes.clone());
        }
        return networkRes;
      })
    );
    return;
  }

  // 2B. Immutable hashed Vite bundles (/assets/*) & app icons -> SHELL_CACHE_NAME
  const isShellAsset =
    url.pathname.startsWith('/assets/') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.ico') ||
    url.pathname.endsWith('.webmanifest');

  if (isShellAsset) {
    event.respondWith(
      caches.open(SHELL_CACHE_NAME).then(async (shellCache) => {
        const cached = await shellCache.match(req);
        if (cached) {
          return cached;
        }
        const networkRes = await fetch(req);
        if (networkRes && networkRes.status === 200) {
          await shellCache.put(req, networkRes.clone());
        }
        return networkRes;
      })
    );
    return;
  }

  // 3. SPA HTML Document Navigation (/, /lesson/*, /roadmap/*, /kana-chart, etc.) -> Network-First with SHELL_CACHE_NAME '/' fallback
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const clone = networkRes.clone();
            caches.open(SHELL_CACHE_NAME).then((cache) => cache.put('/', clone));
          }
          return networkRes;
        })
        .catch(() =>
          caches
            .open(SHELL_CACHE_NAME)
            .then((shellCache) => shellCache.match(req).then((exact) => exact || shellCache.match('/')))
        )
    );
  }
});
