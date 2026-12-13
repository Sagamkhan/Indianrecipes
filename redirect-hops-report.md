# Redirect Hop Report — Kami #4 (2-hop redirect chains)

**Date:** 2026-12-13 · **Branch:** `fix/redirect-hops-20261213` · **Config guarded:** `vercel.json` (production runs on Vercel; `public/_redirects` is a mirror only)

## Problem (measured live, before this change)

| Request URL | Hops (before) | Chain |
|---|---|---|
| `https://www.zaayka.in/about-us` | 1 | → `/about` ✅ optimal |
| `https://zaayka.in/about-us` | **2** | → `https://www.zaayka.in/about-us` → `/about` |
| `http://zaayka.in/about-us` | **4** | → `https://zaayka.in/…` → `https://www.zaayka.in/…` → `/about` |
| `http://zaayka.in/` | 2 | → `https://zaayka.in/` → `https://www.zaayka.in/` |
| `https://zaayka.in/` | 1 | → `https://www.zaayka.in/` |

**Root cause (in our control):** the apex-host catch-all rule (`/:path*`, `has: host zaayka.in`) was the FIRST redirect, so on the apex host it swallowed every request before the legacy path rules could run; and path-rule destinations were **relative** (`/about`), which re-resolve on the requesting host, forcing a second hop through the catch-all.

## Fix (in this branch)

1. **Catch-all moved to LAST** in `vercel.json` `redirects` — legacy path rules now run first and can short-circuit apex requests.
2. **All 119 path-rule destinations made absolute** (`https://www.zaayka.in/...`) — an apex request now jumps directly to the final canonical URL in one hop. www-host behaviour is unchanged (same host, same path).
3. **Guard added:** `scripts/check-redirect-chains.mjs` (wired into `npm test`) fails the build if the catch-all is not last, if any path rule is not absolute-canonical, or if any A→B→C chain appears.

## Expected after deploy (re-verify with `curl -sI <url>`)

| Request URL | Hops (after) |
|---|---|
| `https://www.zaayka.in/*` | 0–1 (unchanged, optimal) |
| `https://zaayka.in/*` | **1** (any path, was 2 for legacy paths) |
| `http://zaayka.in/*` | **2** (was up to 4) |

## Remaining floor — platform-mandated (not fixable in repo)

`http://zaayka.in` can never go below **2 hops** on Vercel: the CDN always issues a same-host `308 HTTP→HTTPS` **before** any project redirect runs, and this cannot be reordered or disabled (Vercel docs: "The CDN forwards HTTP requests to HTTPS with a 308 status code"; status code is not configurable either).

Mitigations already in place:
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` is served on all responses → after the first HTTPS visit, browsers skip the HTTP hop entirely (0 hops for returning visitors).
- Googlebot and all canonical/sitemap/internal links use `https://www.zaayka.in` (0 hops).

Owner-side options if a true 1-hop `http://zaayka.in` is required (each is a separate decision, not taken here):
1. Flip canonical host to **apex** — makes `http://zaayka.in` 1 hop but moves the 2-hop floor to `http://www.zaayka.in` (full canonical/sitemap/GSC migration).
2. DNS-level redirector in front of the apex (external service; extra dependency).
