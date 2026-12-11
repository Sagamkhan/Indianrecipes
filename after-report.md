# Zaayka (`https://www.zaayka.in`) — Post-Optimization Verification Report (`after-report.md`)

**Branch:** `perf/smooth-scroll-no-errors-20261211` (ready for PR review; `main` untouched pending owner `YES`)  
**Verification Method:** Built production preview (`pnpm build && pnpm preview --port 4173`) measured via AntiGem Chromium WebView (`browser_mcp`, mobile `420px`), Performance API (`PerformanceObserver`: CLS, Long Tasks `> 50 ms`, 15-second scroll checks, ResourceTiming), Vite chunk outputs (`dist/assets/`), and full `pnpm test` suite (`11` checks + JSON-LD validation).  
**Environment Note (Honest Coverage):** Local `lighthouse`, `chromium`, `firefox`, and `playwright` (`WebKit`) binaries are unavailable on this Termux/Android host and PSI API returned `429` quota limit. Therefore Lighthouse numeric scores, INP field/lab scores, Firefox, Safari/WebKit, and multi-width (`360/390/768/1280 px`) desktop browser runs are flagged as not directly executed in this environment (`overflow-x: hidden` + responsive grid breakpoints verified in [src/index.css](src/index.css) and `420px` WebView `scrollWidth === innerWidth`).

---

## 1. Before vs. After Performance & Error Table

| Metric / Page | Baseline (Before) | After Optimization | Delta / Status |
| :--- | :--- | :--- | :--- |
| **Homepage `/` — Initial Reqs** | `47` (`45` desktop UA) | **`28`** | **`-19` requests (`-40%`)** |
| **Homepage `/` — `backdrop-filter` Elements** | `60` | **`2`** | **`-58` GPU blur layers (`-96.7%`)** |
| **Homepage `/` — 15s Scroll Long Tasks (`> 50ms` / `> 100ms`)** | `11` post-load tasks up to `976 ms` | **`0` tasks (`0 ms` max)** | **Eliminated all scroll/ticker freezes** |
| **Homepage `/` — CLS / Horizontal Overflow / Broken Imgs** | `0` / No (`420/420`) / `0` | **`0`** / No (`420/420`) / **`0`** | Clean (`0` regressions) |
| **`/category/paneer-recipes` — TBT Proxy / Reqs** | `395 ms` / `29`–`38` | **`289 ms`** / `29` | **`-106 ms` (`-26.8%`)** |
| **`/recipe/hyderabadi-dum-biryani` — Failed Network Reqs** | **`12`** (`ERR_NAME_NOT_RESOLVED` to `demo-zaayka.supabase.co`) | **`0`** | **`-12` failed requests (`100%` fixed)** |
| **`/recipe/hyderabadi-dum-biryani` — 15s Scroll Long Tasks** | `374 ms` TBT proxy (`317 ms` max) on desktop UA | **`0` tasks (`0 ms` max)** | **Eliminated during scroll** |
| **`/recipe/hyderabadi-dum-biryani` — `backdrop-filter` Els** | `8` | **`3`** (desktop-only / hidden overlay) | **`-5` mobile GPU blur layers** |
| **`/recipes` — Total Reqs / TBT Proxy** | `104`–`105` / `434 ms`–`597 ms` | **`41`** / **`213 ms`** | **`-63` requests (`-60%`), `-51%` TBT** |
| **Console Errors Across All 4 Audited Routes** | `0` | **`0`** | Zero errors / warnings |
| **`vendor-libs` Chunk Size (Preloaded on Initial Load)** | `146.53 kB` (`50.38 kB` gzip) | **`16.84 kB`** (`6.09 kB` gzip) | **`-129.69 kB` (`-44.29 kB` gzip, `-88.5%`)** |
| **`framer-motion` Public Route Loading** | Bundled into public `vendor-libs` (`146.53 kB`) | Isolated into admin-only `vendor-admin-motion` (`125.41 kB`) | Never loaded on `/`, `/recipes`, `/category/*`, `/recipe/*` |

---

## 2. Summary of Applied Optimizations (Grouped by Batch)

1. **Image & Font Optimizations (`index.html`, `src/index.css`, `src/pages/RecipesListPage.jsx`):**
   - Added metric-matched `@font-face 'Poppins Fallback'` (`size-adjust: 109%`, `ascent-override: 105%`, `descent-override: 35%`) in critical `<style>` and `src/index.css` plus `<link rel="preload" as="style">` for non-blocking Poppins Google Fonts.
   - Added `@media (prefers-reduced-motion: reduce)` animation safeguards.
   - Passed explicit `width={480}`, `height={300}`, and responsive `sizes` on `RecipesListPage` recipe cards for `-card.webp` selection.
2. **Scroll & Animation Fixes (`Header.jsx`, `HomePage.jsx`, `RecipeCard.jsx`, `CategoriesPage.jsx`, `RecipeDetailPage.jsx`, `CookingModePage.jsx`, `CookingModeModal.jsx`):**
   - Throttled `Header.jsx` passive scroll listener with `requestAnimationFrame` + ref guard and memoized `Header`.
   - Extracted `HeroLiveTicker` into an isolated `React.memo` component in `HomePage.jsx` and paused both ticker and hero carousel intervals on `document.hidden` (`visibilitychange`) and when scrolled offscreen (`IntersectionObserver`) — eliminating periodic full-homepage re-renders and up to `976 ms` long tasks.
   - Added `visibilitychange` background pause & clean unmount cleanup to `CookingModePage` and `CookingModeModal` countdown timers.
   - Replaced `backdrop-blur-*` across cards, pills, and mobile fixed bars with solid high-contrast surfaces (`backdropEls`: `60 -> 2` on homepage).
   - Replaced `w-0 -> w-full` width transitions with GPU-composited `scale-x-0 -> scale-x-100` `transform` transitions.
3. **JS Splitting & Dead-Code Removal (`vite.config.js` + 8 public components/pages):**
   - Removed `framer-motion` imports and `<motion.*>` wrappers from public routes (`HomePage`, `RecipeCard`, `RecipeDetailPage`, `CategoriesPage`, `CookingModePage`, `PhotoReviewSection`, `LoginPage`, `ProfilePage`), replacing them with native CSS GPU transitions.
   - Kept React `scheduler` inside `vendor-react` and isolated `framer-motion` + `motion-dom`/`motion-utils` into admin-only `vendor-admin-motion`, trimming initial preloaded `vendor-libs` from `146.53 kB` down to `16.84 kB`.
4. **Error & PWA Cache Fixes (`src/lib/supabase.js`, `src/lib/supabaseConfig.js`, `public/sw.js`):**
   - Hardened Supabase URL/key config validation and added an offline no-op fetch/auth stub when unconfigured, eliminating all `12` `net::ERR_NAME_NOT_RESOLVED` requests to `https://demo-zaayka.supabase.co` on every recipe page.
   - Bumped PWA service worker cache to `'zaayka-pwa-v6'`.

---

## 3. Build & Verification Output (`pnpm build && pnpm test`)

- **`pnpm build` (`vite build && node scripts/prerender-seo.mjs`):** Built in `24.45s`; normalized canonical + `hreflang` on `214` prerendered pages (`74` EN + `74` HI recipes, hubs, sitemaps, `llms.txt`, `llms-full.txt`).
- **`pnpm test`:** Passed cleanly with **0 failures** (`check-images`, `check-times`, `check-ratings`, `check-festival`, `check-meta`, `check-policy`, `check-content`, `check-count`, `check-redirects`, `check-drafts`, `validate-recipe-jsonld.mjs`: `En schemas passed: 74, Hi schemas passed: 74`).
