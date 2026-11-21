/**
 * Zaayka Authentic Indian Recipes — Lightweight PWA Service Worker (v2)
 * Ensures 100% Android PWA install eligibility, offline shell access, and safe routing.
 */

const CACHE_NAME = 'zaayka-pwa-v2';

const CORE_SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/zaayka-logo.png',
  '/favicon.png',
  '/favicon.svg',
  '/icons/icon.svg'
];

// Install: Cache essential shell assets & activate immediately
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_SHELL_ASSETS).catch((err) => {
        console.warn('Zaayka SW: Non-fatal caching warning during install:', err);
      });
    })
  );
  self.skipWaiting();
});

// Activate: Claim clients & purge obsolete caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Safe Network-First Fetch Handler
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // 1. Bypass Vite HMR & local dev server internal requests
  if (
    url.port === '5173' || 
    url.pathname.startsWith('/@') || 
    url.pathname.startsWith('/src/') || 
    url.pathname.startsWith('/node_modules/')
  ) {
    return;
  }

  // 2. Bypass Hidden Admin Portal & bot probe routes completely
  if (
    url.pathname.startsWith('/zaayka-control-786') ||
    url.pathname.startsWith('/admin') ||
    url.pathname.startsWith('/wp-admin')
  ) {
    return;
  }

  // 3. Bypass external APIs (Google Gemini, Google Analytics, Firebase, CDNs)
  if (
    url.origin !== self.location.origin ||
    url.hostname.includes('googleapis.com') ||
    url.hostname.includes('google-analytics.com')
  ) {
    return;
  }

  // 4. Navigation Requests (HTML / Page visits) — Network First with Offline Fallback
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(async () => {
          const cachedPage = await caches.match(event.request);
          if (cachedPage) return cachedPage;
          const fallback = await caches.match('/index.html');
          return fallback;
        })
    );
    return;
  }

  // 5. Static Shell Assets (Images, Manifest, Favicons) — Stale-While-Revalidate
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
