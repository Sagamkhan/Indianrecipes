/**
 * Zaayka Authentic Indian Recipes — Ultra-Reliable PWA Service Worker (v3)
 * Supports PWA install, cache busting, offline access to previously visited pages, and safe routing.
 */

const CACHE_NAME = 'zaayka-pwa-v9';

const CORE_SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/zaayka-logo.webp',
  '/favicon.ico',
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

// Activate: Claim clients & purge all obsolete caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Message handler for immediate update
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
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

  // 2. Bypass ALL API endpoints, Hidden Admin Portal, private account routes & bot probes completely
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname === '/api' ||
    url.pathname.startsWith('/zaayka-control-786') ||
    url.pathname.startsWith('/admin') ||
    url.pathname.startsWith('/wp-admin') ||
    url.pathname.startsWith('/login') ||
    url.pathname.startsWith('/hi/login') ||
    url.pathname.startsWith('/profile') ||
    url.pathname.startsWith('/hi/profile') ||
    url.pathname.startsWith('/history') ||
    url.pathname.startsWith('/hi/history')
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

  // 4. Navigation Requests (HTML / App Launch / Page visits) — Network First with Offline Fallback
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && !networkResponse.redirected) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone).catch(() => {});
            });
          }
          return networkResponse;
        })
        .catch(async () => {
          const cachedPage = await caches.match(event.request);
          if (cachedPage) return cachedPage;
          const fallback = await caches.match('/index.html');
          if (fallback) return fallback;
          return new Response(
            '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Zaayka Offline</title><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="font-family:sans-serif;text-align:center;padding:50px;background:#FDF8F2;color:#1F2937;"><h2>Zaayka is offline</h2><p>Please check your internet connection.</p><button onclick="window.location.reload()" style="padding:12px 24px;background:#C2410C;color:#fff;border:none;border-radius:24px;font-weight:bold;cursor:pointer;font-size:14px;">Retry</button></body></html>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          );
        })
    );
    return;
  }

  // 5. Static Versioned Assets (/assets/) — Cache First (Immutable chunks) with Network Fallback
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) return cachedResponse;
        return fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone).catch(() => {});
            });
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  // 6. Static Shell Assets (Images, Manifest, Favicons) — Stale-While-Revalidate
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && !networkResponse.redirected) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone).catch(() => {});
            });
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
