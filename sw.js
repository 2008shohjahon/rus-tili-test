// ============================================================
// KOINOT MEDIA SERVICE WORKER (PWA OFLAYN DASTURI)
// ============================================================

const CACHE_NAME = 'koinot-media-v78';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './quiz-data.js',
  './psychology-quiz-data.js',
  './psychology-terms-data.js?v=78',
  './archaeology-qa-data.js',
  './uzbekistan-history-qa-data.js',
  './world-history-qa-data.js',
  './app.js',
  './qa-reader.js',
  './book-audio.js',
  './book-reader.js',
  './slayd-ai.js',
  './new-year-ornaments.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './portal-logo.jpg',
  'https://cdnjs.cloudflare.com/ajax/libs/pptxgenjs/3.12.0/pptxgen.bundle.js'
];

// O'rnatish: Asosiy fayllarni keshga yozish
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

// Faollashtirish: Eski keshlarni tozalash
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// So'rovlarni tutish: Keshdan birinchi olish (Cache-First & Network Fallback)
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.headers.has('range')) return;
  try {
    const reqUrl = new URL(event.request.url);
    // Google OAuth, Supabase, API va audio Range oqimlariga SW aralashmasin
    if (
      reqUrl.origin !== self.location.origin ||
      reqUrl.pathname.startsWith('/api/') ||
      reqUrl.pathname.startsWith('/audio/')
    ) return;
  } catch (e) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Foniy yangilash (Stale-while-revalidate)
        fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse));
          }
        }).catch(() => {/* Oflayn */});
        return cachedResponse;
      }

      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }
        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });
        return networkResponse;
      }).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
