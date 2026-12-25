import { handleAdminVerify } from './handlers/adminVerify.js';
import { handleContact } from './handlers/contact.js';
import { handleGemini } from './handlers/gemini.js';

const CANONICAL_ORIGIN = 'https://www.zaayka.in';
const ADMIN_PREFIX = '/zaayka-control-786';
const STATIC_ASSET_PREFIXES = ['/assets/', '/images/', '/icons/', '/draco/', '/fonts/', '/.well-known/'];
const STATIC_ASSET_EXT_RE = /\.(?:css|js|mjs|map|webp|png|jpe?g|svg|ico|avif|gif|woff2?|ttf|otf|wasm|txt|xml|json|webmanifest)$/i;

function isStaticAssetPath(pathname) {
  if (pathname === '/sw.js' || pathname === '/manifest.json') return true;
  if (STATIC_ASSET_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return true;
  return STATIC_ASSET_EXT_RE.test(pathname);
}

function apiNotFoundResponse() {
  return Response.json(
    { error: 'Not found' },
    {
      status: 404,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        Pragma: 'no-cache',
        'X-Robots-Tag': 'noindex, nofollow',
        'X-Content-Type-Options': 'nosniff',
      },
    }
  );
}

function isAdminRoute(pathname) {
  return pathname === ADMIN_PREFIX || pathname.startsWith(`${ADMIN_PREFIX}/`);
}

function hasNoIndexSearchQuery(url) {
  return url.searchParams.has('q') || url.searchParams.has('search');
}

async function handleApexHostRedirect(request, env, url) {
  // Preserve 1-hop redirect when a path rule already matches (e.g. zaayka.in/about-us -> www.zaayka.in/about)
  if (!url.pathname.startsWith('/api/') && url.pathname !== '/api' && !isAdminRoute(url.pathname)) {
    const assetProbe = await env.ASSETS.fetch(request);
    if (assetProbe.status >= 300 && assetProbe.status < 400) {
      const loc = assetProbe.headers.get('location');
      await assetProbe.body?.cancel();
      if (loc) {
        const dest = loc.startsWith('/') ? `${CANONICAL_ORIGIN}${loc}` : loc;
        return Response.redirect(dest, 301);
      }
    } else {
      await assetProbe.body?.cancel();
    }
  }
  return Response.redirect(`${CANONICAL_ORIGIN}${url.pathname}${url.search}`, 301);
}

async function serveAdminShell(request, env) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed', {
      status: 405,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        'X-Robots-Tag': 'noindex, nofollow',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  // Request "/" (not "/index.html") so html_handling: "drop-trailing-slash" serves dist/index.html with 200 OK
  const shellRequest = new Request(new URL('/', request.url), {
    method: request.method,
    headers: request.headers,
  });
  const assetResponse = await env.ASSETS.fetch(shellRequest);
  const headers = new Headers(assetResponse.headers);
  headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  headers.set('Pragma', 'no-cache');
  headers.set('X-Robots-Tag', 'noindex, nofollow');

  return new Response(assetResponse.body, {
    status: assetResponse.status === 200 ? 200 : assetResponse.status,
    statusText: assetResponse.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    let url;
    try {
      url = new URL(request.url);
    } catch (_) {
      return new Response('Bad Request', { status: 400 });
    }

    try {
      const pathname = url.pathname;
      const hostname = url.hostname.toLowerCase();

      if (isStaticAssetPath(pathname) && (request.method === 'GET' || request.method === 'HEAD')) {
        return await env.ASSETS.fetch(request);
      }

      if (hostname === 'zaayka.in' && (request.method === 'GET' || request.method === 'HEAD')) {
        return await handleApexHostRedirect(request, env, url);
      }

      if (pathname === '/api/gemini') {
        return await handleGemini(request, env);
      }
      if (pathname === '/api/contact') {
        return await handleContact(request, env);
      }
      if (pathname === '/api/admin-verify') {
        return await handleAdminVerify(request, env);
      }
      if (pathname === '/api' || pathname.startsWith('/api/')) {
        return apiNotFoundResponse();
      }

      if (isAdminRoute(pathname)) {
        return await serveAdminShell(request, env);
      }

      const assetResponse = await env.ASSETS.fetch(request);

      if (hasNoIndexSearchQuery(url) && assetResponse.status < 300) {
        const headers = new Headers(assetResponse.headers);
        headers.set('X-Robots-Tag', 'noindex, nofollow');
        return new Response(assetResponse.body, {
          status: assetResponse.status,
          statusText: assetResponse.statusText,
          headers,
        });
      }

      return assetResponse;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(JSON.stringify({ message: 'unhandled worker error', error: message, path: url.pathname }));
      if (url.pathname.startsWith('/api/')) {
        return Response.json({ error: 'Internal server error' }, { status: 500 });
      }
      return new Response('Internal Server Error', { status: 500 });
    }
  },
};
