# Redirect Hop Report — Kami #4 (2-hop redirect chains)

**Date:** 2026-12-13 · **Branch:** `fix/redirect-hops-20261213` · **Config guarded:** `vercel.json` (production runs on Vercel; `public/_redirects` is a mirror only) · **Updated 2026-12-13:** live deploy verification + platform-level apex→www redirect finding (see below)

## Problem (measured live, before this change)

| Request URL | Hops (before) | Chain |
|---|---|---|
| `https://www.zaayka.in/about-us` | 1 | → `/about` ✅ optimal |
| `https://zaayka.in/about-us` | **2** | → `https://www.zaayka.in/about-us` → `/about` |
| `http://zaayka.in/about-us` | **4** | → `https://zaayka.in/…` → `https://www.zaayka.in/…` → `/about` |
| `http://zaayka.in/` | 2 | → `https://zaayka.in/` → `https://www.zaayka.in/` |
| `https://zaayka.in/` | 1 | → `https://www.zaayka.in/` |

**Root cause (in our control):** path-rule destinations were **relative** (`/about`), which re-resolve on the requesting host, and the apex-host catch-all rule (`/:path*`, `has: host zaayka.in`) sat FIRST, so any apex request that did reach the config was swallowed before the legacy path rules could run. (As established in the production finding below, apex requests are in fact intercepted by a platform-level domain redirect before the config — so on apex the ordering fix matters only once that platform redirect is removed; the absolute destinations guarantee correct 1-hop behaviour either way, and the www host needed no change.)

## Fix (in this branch)

1. **Catch-all moved to LAST** in `vercel.json` `redirects` — legacy path rules now run first and can short-circuit apex requests.
2. **All 119 path-rule destinations made absolute** (`https://www.zaayka.in/...`) — an apex request now jumps directly to the final canonical URL in one hop. www-host behaviour is unchanged (same host, same path).
3. **Guard added:** `scripts/check-redirect-chains.mjs` (wired into `npm test`) fails the build if the catch-all is not last, if any path rule is not absolute-canonical, or if any A→B→C chain appears.

## Deployed & verified live (2026-12-13)

The config is confirmed serving in production: the live homepage references `assets/index-2evGZjg9.js`, byte-identical to the local build of `main` (`32edab9` tree), on **both** `www` and apex hosts.

Measured hop matrix after deploy (`curl -sI`, counting redirects to the final 200):

| Request URL | Hops (after, measured) | Chain |
|---|---|---|
| `https://www.zaayka.in/about-us` | **1** ✅ | → `/about` (project config) |
| `https://www.zaayka.in/*` (other paths) | 0 | direct |
| `http://www.zaayka.in/about-us` | 2 | → `https://www…` → `/about` |
| `https://zaayka.in/about-us` | **2** ⚠️ | → `https://www…/about-us` (platform) → `/about` (config) |
| `http://zaayka.in/about-us` | **3** ⚠️ | → `https://zaayka…` (CDN) → `https://www…/about-us` (platform) → `/about` (config) |

## Production finding: a platform-level apex→www redirect preempts project config

On the apex host, requests **never reach `vercel.json` redirects**. Evidence:

- `https://zaayka.in/about-us` → `308 https://www.zaayka.in/about-us` — path **preserved**, i.e. the platform redirect fires instead of the project's `/about-us → /about` rule (which is unconditional and listed before the catch-all).
- The redirect response carries `server: Vercel`, `x-vercel-id`, and a **`refresh: 0;url=…`** header — this signature belongs to Vercel's domain-level redirect (dashboard → Project → Settings → Domains), not to a `vercel.json` redirect.
- On the `www` host the same project rules run normally (1-hop legacy redirect works), so the config itself is deployed and correct.

Consequence: apex legacy URLs cost **2 hops** (https) / **3 hops** (http) because of this platform setting, regardless of repo config. The project's apex catch-all rule is effectively dead code while the platform redirect exists (kept as a safety net: if the platform redirect is ever removed, config takes over immediately and apex legacy URLs become 1 hop).

**Owner-side fix (not taken here — Vercel settings are off-limits to this repo):** in Vercel → Settings → Domains, remove/disable the redirect on `zaayka.in` (keep the domain attached to the project). Expected after that change: `https://zaayka.in/<legacy>` = **1 hop**, `http://zaayka.in/<legacy>` = **2 hops** (CDN HTTP→HTTPS + config), `https://zaayka.in/` = 1 hop.

## Remaining floors — platform-mandated (not fixable in repo)

1. **HTTP→HTTPS:** `http://zaayka.in` can never go below **1 extra hop** on Vercel: the CDN always issues a same-host `308 HTTP→HTTPS` **before** any project redirect runs, and this cannot be reordered or disabled (Vercel docs: "The CDN forwards HTTP requests to HTTPS with a 308 status code"; status code is not configurable either). Combined with the apex→www platform redirect above, `http://zaayka.in/<legacy>` is currently 3 hops; after the owner removes the platform redirect it becomes 2.
2. **Apex→www platform redirect:** described in the finding above — currently adds 1 hop on every apex request; owner-side toggle.

Mitigations already in place:
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` is served on all responses → after the first HTTPS visit, browsers skip the HTTP hop entirely (0 hops for returning visitors).
- Googlebot and all canonical/sitemap/internal links use `https://www.zaayka.in` (0 hops).

Owner-side options if a true 1-hop `http://zaayka.in` is required (each is a separate decision, not taken here):
1. Remove the platform apex→www redirect (see finding) — gets `https` apex to 1 hop; `http` apex still costs the mandatory CDN hop.
2. Flip canonical host to **apex** — makes `http://zaayka.in` 1 hop but moves the 2-hop floor to `http://www.zaayka.in` (full canonical/sitemap/GSC migration).
3. DNS-level redirector in front of the apex (external service; extra dependency).
