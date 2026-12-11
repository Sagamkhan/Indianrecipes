# Zaayka (`https://www.zaayka.in`) — Step 7 Before & After Performance Report

**Report Date:** 2026-12-11  
**Branch:** `perf/mobile-lcp-cls-20261211` (from `main` @ `fd7187b048fe1f39f0a8a8b180a5665765849f38`)  
**Tooling & Environment Note:** Local `chromium` and `lighthouse` CLI binaries are not installed in this Termux/Android host, and the unauthenticated Google PageSpeed Insights API returned HTTP `429` (`quota_limit_value: 0`). Live mobile/desktop Lighthouse scores (Performance, TBT, Speed Index, Accessibility) can only be re-run against the deployed `https://zaayka.in/` URL in Step 9 (or after Vercel builds this PR). All build, bundle, DOM, CLS, FCP/LCP (`PerformanceObserver`), network, and contrast metrics below were directly measured on the production `dist/` bundle and `vite preview` in Chromium WebView (`browser_mcp`).

---

## 1. Before vs. After Comparison Table

| Metric / Check | Before (`main` / `baseline-report.md`) | After (`perf/mobile-lcp-cls-20261211`) | Delta / Notes |
| :--- | :--- | :--- | :--- |
| **PSI Mobile Perf Score** (Moto G Power, Slow 4G) | `67` (owner PSI baseline) | *Pending live deployment / Step 9 PSI* | Cannot run PSI against un-merged local preview; live re-test runs after Step 9 merge |
| **PSI Mobile LCP** (Moto G Power, Slow 4G) | `8.9 s` (image discovered after JS) | *Pending live PSI*; **Initial HTML `<head>` preload + SSR hero `<img>` added** | Hero `hyderabadi-dum-biryani-card.webp` (`400w` card WebP) now in `#root` HTML + `<link rel="preload" as="image" fetchpriority="high">` |
| **PSI Mobile CLS** | `0.173` (`/`) | **`0`** (`/` preview WebView), **`0`** (`/recipes` WebView, down from `0.427`), **`0`** (`/recipe/...`, down from `0.4059`) | Matched `#root` prerender shell, fixed `PWAInstallPrompt` (`w-13 h-13` -> `w-[52px] h-[52px]`, 4.5s delay), fixed `HeroLiveTicker` height |
| **`/recipes` Mobile FCP / LCP** (WebView) | `11,304 ms` FCP / `11,896 ms` LCP (`103` reqs) | **`712 ms` FCP / `616 ms` LCP (`49` reqs)** | Switched `RecipesListPage` to `RECIPE_SUMMARIES` + matched prerender + `priority={idx === 0}` |
| **Initial Core JS Preload/Parse on `/`** | `941.37 kB` (`index` `462.10` + `motion` `125.41` + `react` `158.94` + `summaries` `151.25` + `lucide` `43.67`) | **`695.39 kB`** (`index` `377.43` + `react` `141.96` + `summaries` `151.25` + `lucide` `24.75`) | **`-245.98 kB` (`-26.1%`)**; `vendor-admin-motion` (`140.73 kB`) now isolated to Admin routes only (`hasMotion: false` on `/`) |
| **Eager `recipe-data` & `GlobalTranslator` on `/` (`en`)** | `1,068.51 kB` `recipe-data` + `8.56 kB` `GlobalTranslator` fetched on mount | **`0 kB`** (`hasRecipeData: false`, `hasSupabase: false`) | Removed eager `ensureRecipes()` from `RecipeContext`; conditional `GlobalTranslator` only when `lang !== 'en'` |
| **Total Unused/Deferred JS Avoided on `/` Initial Load** | `~2,018 kB` loaded upfront | **`695.39 kB`** loaded upfront (`1,323 kB` avoided until demand/scroll/admin) | Split `HomeLowerSections` (`54.87 kB` / `12.90 kB` gz) lazily below the fold |
| **Render-Blocking CSS on `/`** | `131.96 kB` blocking `/assets/index-*.css` | **Inline `CRITICAL_ABOVE_FOLD_CSS` + async `media="print"` CSS (`128.74 kB` / `18.80 kB` gz)** | Matching `<link rel="preload" as="style" crossorigin>` with 0 console warnings |
| **CSS Preload / Prerender SW Size** | `public/sw.js` `5,118 bytes` (`v6`) | `dist/sw.js` **`3,593 bytes`** (`zaayka-pwa-v7`) | Cache-busted & minified SW (`-1,525 bytes`) |
| **Contrast (WCAG AA)** | `bg-orange-500/80` (`2.80:1`), `text-neutral-500` on cream (`4.49:1`), `text-[#F97316]` (`~2.8:1`) | Upgraded to `#C2410C` / `#9A3412` / `#B91C1C` & `text-neutral-600` (`>= 4.5:1`) | `0` contrast issues detected in live `/` mobile WebView check |
| **Production Build (`pnpm build`)** | Passed (`fd7187b`) | **Passed in `22.47s`** (`2153` modules, `214` prerendered HTML pages, `0` errors) | Zero TypeScript/Vite/prerender errors |
| **Verify Test Suite (`pnpm test`)** | Passed | **Passed (`11/11` scripts, `74 En + 74 Hi` JSON-LD schemas valid, `Failures: 0`)** | 100% recipe URL, content, festival & policy parity preserved |

---

## 2. Key Optimizations Applied

1. **LCP & Image Delivery (`RecipeImage.jsx`, `OptimizedImage.jsx`, `HomePage.jsx`, `RecipesListPage.jsx`, `scripts/prerender-seo.mjs`):**
   - Enabled responsive `srcSet` (`-card.webp 400w, .webp 800w`) + `sizes` on `priority={true}` hero images and removed fade/skeleton delays (`decoding="sync"`).
   - Added Hero Carousel LCP `<img src="/images/recipes/hyderabadi-dum-biryani-card.webp">` directly into prerendered `dist/index.html` `#root` and injected `<link rel="preload" as="image" ... fetchpriority="high">` in `<head>` for `/` and `/recipe/:slug`.
   - Deferred offscreen Hero Carousel slides (`1..3`) until `requestIdleCallback` or user slide interaction.
2. **Render-Blocking CSS & Third-Party Deferral (`index.html`, `scripts/prerender-seo.mjs`, `src/components/AdSlot.jsx`):**
   - Injected inline `CRITICAL_ABOVE_FOLD_CSS` and deferred `/assets/index-*.css` via `media="print" onload="this.media='all'"` + matching `crossorigin` preload.
   - Deferred `signal.webotapp.com/tracker.js` until `window.load` + `requestIdleCallback`, and deferred `adsbygoogle.js` injection via `requestIdleCallback`.
   - Compacted inline JSON-LD and trimmed unused Poppins `500` font weight.
3. **Code Splitting & Long-Task Reduction (`vite.config.js`, `src/App.jsx`, `src/pages/HomePage.jsx`, `src/components/HomeLowerSections.jsx`, `src/context/RecipeContext.jsx`, `src/pages/RecipesListPage.jsx`, `src/pages/AuthorPage.jsx`):**
   - Split below-the-fold homepage sections (`What's in My Fridge`, `Festival Menu`, `Family Favorites`, `TrendingDiscoverySection`, `Trust`, `What Zaayka Offers`, `FESTIVAL_RECIPES`) into lazy `src/components/HomeLowerSections.jsx` (`54.87 kB` / `12.90 kB` gz).
   - Removed eager `ensureRecipes()` from `RecipeContext.jsx` and switched `RecipesListPage` and `AuthorPage` to `RECIPE_SUMMARIES` (`151.25 kB`), keeping the `1,068.51 kB` `recipe-data` chunk strictly on demand.
   - Fixed `.pnpm/..._react@...` path matching in `vite.config.js` `manualChunks` and added `modulePreload.resolveDependencies` filtering so `framer-motion` (`vendor-admin-motion`, `140.73 kB`) is only loaded by `AdminPage` / `AdminLoginGate`.
   - Conditionally mounted `<GlobalTranslator />` only when `currentLang !== 'en'`.
4. **CLS & Motion Stability (`src/components/PWAInstallPrompt.jsx`, `src/pages/HomePage.jsx`, `public/sw.js`):**
   - Fixed invalid `w-13 h-13` class on `/icons/icon-192.png` (`w-[52px] h-[52px]`), delayed prompt display to `4500 ms`, and removed mobile `backdrop-blur-md`/`animate-fade-up`.
   - Fixed `HeroLiveTicker` container height (`h-9 min-h-[36px] overflow-hidden`) and bumped/minified Service Worker (`zaayka-pwa-v7`).
5. **WCAG AA Contrast Compliance (`HomePage.jsx`, `Header.jsx`, `RecipeCard.jsx`, `PWAInstallPrompt.jsx`, `CookingHistoryCard.jsx`, `RecipeHelpfulGuides.jsx`, `PhotoReviewSection.jsx`, `PrintPreviewModal.jsx`, `AuthorPage.jsx`, `NotFoundPage.jsx`):**
   - Darkened orange/amber accents (`#F97316` -> `#C2410C` / `#9A3412` / `#B91C1C`) and muted gray text (`text-neutral-500` -> `text-neutral-600`) to meet `>= 4.5:1` contrast without altering brand aesthetics.

---

## 3. Content & URL Preservation Confirmation
- **Zero recipe content changes:** No ingredients, quantities, cooking steps, or prep/cook times were modified (`check-times: OK`, `check-content: OK`).
- **Zero URL/slug changes & zero deletions:** All `74` English and `74` Hindi routes, category/festival hubs, and `102` paired redirects passed (`check-count: OK`, `check-redirects: OK`, `validate-recipe-jsonld: 74 En / 74 Hi passed`).
