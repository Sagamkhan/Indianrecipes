import { lazy } from 'react';

/**
 * Robust React.lazy() wrapper with automatic recovery against stale Vite deployment chunks.
 * File: src/utils/lazyWithRetry.js
 *
 * When a new deployment occurs on Vercel, previous chunk hashes (e.g. LegalPage-CjAlPfT_.js)
 * become outdated. If an active client tries to dynamically load that module, the browser throws:
 * "TypeError: Failed to fetch dynamically imported module" or "ChunkLoadError".
 *
 * lazyWithRetry catches this specific error, sets a sessionStorage guard to prevent infinite loops,
 * purges stale browser caches, and performs a clean window.location.reload() to fetch the latest
 * production asset manifest.
 */
export function lazyWithRetry(componentImport, key = 'zaayka_chunk_retry') {
  return lazy(async () => {
    const hasAlreadyRefreshed =
      typeof window !== 'undefined' &&
      window.sessionStorage.getItem(key) === 'true';

    try {
      const component = await componentImport();
      // Reset retry flag upon successful dynamic chunk load
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem(key);
      }
      return component;
    } catch (error) {
      const msg = error?.message || '';
      const isChunkLoadError =
        error?.name === 'ChunkLoadError' ||
        /failed to fetch dynamically imported module/i.test(msg) ||
        /loading chunk/i.test(msg) ||
        /failed to load module script/i.test(msg) ||
        /error loading dynamically imported module/i.test(msg);

      if (isChunkLoadError && typeof window !== 'undefined' && !hasAlreadyRefreshed) {
        window.sessionStorage.setItem(key, 'true');
        // Clear service worker and cache storage if possible
        try {
          if ('caches' in window) {
            const cacheKeys = await caches.keys();
            await Promise.all(cacheKeys.map((k) => caches.delete(k)));
          }
        } catch (_) {}

        // Reload window to pick up new deployment hashes
        window.location.reload();
        return new Promise(() => {}); // Wait for reload
      }

      // If already retried or error is unrelated to chunk loading, rethrow
      throw error;
    }
  });
}

export default lazyWithRetry;
