# Zaayka (`https://www.zaayka.in`) — Step 1 Mobile & Desktop Baseline Report

**Measurement Date:** 2026-12-11  
**Baseline Commit (`main`):** `fd7187b048fe1f39f0a8a8b180a5665765849f38`  
**Note on Environment:** Local `chromium` / `lighthouse` CLI binaries are absent on this Android/Termux host and anonymous Google PageSpeed Insights API returned HTTP `429` (`quota_limit_value: 0`). Live metrics below combine direct Chromium WebView (`browser_mcp`) measurements on `https://www.zaayka.in/` + `dist/` build inspection alongside the owner-reported **PageSpeed Insights (Mobile, Moto G Power, Slow 4G)** baseline.

---

## 1. Summary Metrics (Owner PSI Mobile Baseline + Direct Live Browser Audit)

| Page / Mode | Tool / Condition | FCP | LCP | CLS | Long Tasks | Requests | Largest Assets / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `https://zaayka.in/` -> `https://www.zaayka.in/` (Mobile) | Owner PSI (Moto G Power, Slow 4G) | `1.6 s` | **`8.9 s`** | **`0.173`** | `3` long tasks | N/A | Perf **`67`**, unused JS `~81 KiB`, unused CSS `~15 KiB`, image savings `~99 KiB`, minify JS `~8 KiB`, render-blocking `~120 ms` |
| `https://www.zaayka.in/` (Mobile `420px`) | Live Chromium WebView (`browser_mcp`) | `780 ms` | `780 ms` | `0` (fast cache) | `0` | `42` | LCP delayed to `startTime: 286 ms` behind JS/CSS chain; `ensureRecipes()` also downloads `1,043.5 KB` `recipe-data` in background |
| `https://www.zaayka.in/` (Desktop `1280px`) | Live Chromium WebView (`browser_mcp`) | `1,060 ms` | `824 ms` | `0` | `1` (`61 ms`) | `44` | `index-BjXptxa9.js` (`451.3 KB` raw / `124 KB` gz) + `vendor-admin-motion` (`122.5 KB` raw) modulepreloaded |
| `https://www.zaayka.in/recipes` (Mobile `420px`) | Live Chromium WebView (`browser_mcp`) | `11,304 ms` | `11,896 ms` (`<p>`) | **`0.427`** | `0` | `103` | Prerendered `#root` DOM swapped on React mount; 70+ card images compete on load |
| `https://www.zaayka.in/recipe/hyderabadi-dum-biryani` (Mobile `420px`) | Live Chromium WebView (`browser_mcp`) | `11,148 ms` | `11,548 ms` (`<p>`) | **`0.4059`** | `1` (`60 ms`) | `39` | Prerendered `#root` vs React layout mismatch + `1,043.5 KB` `recipe-data` + `291.3 KB` `RecipeDetailPage` |

---

## 2. LCP Element & Selector (`https://www.zaayka.in/`)

- **LCP Element:** `<img src="/images/recipes/hyderabadi-dum-biryani.webp" alt="Hyderabadi Chicken Dum Biryani">`
- **Selector:** `#root > div > div > main > div > section:first-of-type a img.w-full.h-full.object-cover`
- **Why LCP hit `8.9 s` on Slow 4G:**
  1. Initial HTML (`dist/index.html` from `scripts/prerender-seo.mjs`) only injects text-based SEO markup in `<div id="root">` **without** the Hero Carousel `<img />`, and `<head>` only preloads `/zaayka-logo.webp` (`1.7 KB`), NOT the LCP image.
  2. Browser does not discover `/images/recipes/hyderabadi-dum-biryani.webp` until JS bundles (`index-*.js` 451 KB + `vendor-react` 155 KB + `vendor-admin-motion` 122 KB + `recipe-summaries` 148 KB) finish executing (`startTime: 286 ms` even on fast Wi-Fi).
  3. `RecipeImage.jsx` skips `srcSet` when `priority={true}`, serving the `800x600` (`60.4 KB`) image instead of `-card.webp` (`400x300`, `22.7 KB`), while all 4 off-screen carousel slides (`paneer-butter-masala.webp` 54 KB, `mutton-curry.webp` 42 KB, `butter-chicken.webp` 45 KB) start downloading at `286–291 ms` on initial mount.
  4. `RecipeContext.jsx` eagerly calls `ensureRecipes()` inside `useEffect` on `/`, triggering download & parse of `recipe-data-*.js` (`1,043.5 KB` raw / `260.6 KB` gz).

---

## 3. CLS Elements & Causes (`0.173` on `/`, `0.427` on `/recipes`, `0.4059` on `/recipe/...`)

1. **Prerender-to-React Shell Mismatch:** `scripts/prerender-seo.mjs` renders a simplified single-column header + text hero in `#root` on FCP (`1.6 s`), then React mounts and replaces `#root` with the 2-row sticky header + 2-column Split Hero + `4:5` Hero Carousel, shifting content down.
2. **`PWAInstallPrompt.jsx` Invalid Tailwind Size (`w-13 h-13`):** Tailwind 3.4 ignores `w-13 h-13`, so `/icons/icon-192.png` with `width="52" height="52"` rendered at `192x192` when popping up at `600 ms`.
3. **Font Swap & Deferred Async Google Fonts CSS:** Loading `Poppins` without complete fallback metric parity + missing fixed min-heights on ticker/badges (`HeroLiveTicker`).

---

## 4. Network Request Chain (`https://www.zaayka.in/` Mobile WebView, First 25 Requests)

| Start (`ms`) | Resource | Type | Encoded Size (Bytes) |
| :--- | :--- | :--- | :--- |
| `0` | `https://zaayka.in/` -> `308` -> `https://www.zaayka.in/` | `document` | `129,591` (HTML) |
| `101` | `/zaayka-logo.webp` | `link` (`preload`) | `1,750` |
| `102` | `https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap` | `link` | `558` |
| `103` | `https://signal.webotapp.com/tracker.js` | `script` | third-party |
| `103` | `/assets/index-BjXptxa9.js` | `script` | `462,099` |
| `103` | `/assets/vendor-admin-motion-DuhJTRve.js` | `modulepreload` | `125,409` |
| `103` | `/assets/vendor-react-Dc86S_jL.js` | `modulepreload` | `158,942` |
| `103` | `/assets/recipe-summaries-BY_OkUNM.js` | `modulepreload` | `151,253` |
| `103` | `/assets/vendor-lucide-CFG8qBDW.js` | `modulepreload` | `43,667` |
| `103` | `/assets/index-BZv7bjsG.css` (render-blocking) | `link` (`stylesheet`) | `131,960` |
| `141–142` | `fonts.gstatic.com/s/poppins/v24/*.woff2` (7 files) | `css` | `~84,468` |
| `262` | `https://signal.webotapp.com/api/v1/analytics` | `beacon` | third-party |
| `276` | `/assets/GlobalTranslator-B8iAZdR_.js` | `script` (lazy) | `8,557` |
| `286` | `/images/recipes/hyderabadi-dum-biryani.webp` (**LCP**) | `img` | `61,856` |
| `286–291` | `paneer-butter-masala.webp`, `mutton-curry.webp`, `butter-chicken.webp`, `aloo-gobhi-matar.webp`, `bhandare-wali...`, `mumbai-street-style...` | `img` | `~251,430` |

---

## 5. Accessibility Contrast Findings (`WCAG AA < 4.5:1`)

1. `bg-orange-500/80 text-white` hero badges (`👑 National #1 Viral Dish`, etc.) -> **Ratio `2.80:1`** (`#F97316` with `#FFFFFF`).
2. `bg-[#F97316]` / `bg-orange-500` buttons & pills with white text across `Header`, `CookingHistoryCard`, `PrintPreviewModal`, `EmailOtpLoginCard`, and gradient `from-red-600 via-orange-500 to-amber-500` -> **`< 3.5:1`**.
3. `text-neutral-500` (`#737373`) on `#FDF8F2` (`rgb(253, 248, 242)`) -> **Ratio `4.49:1`** (just under `4.5:1`).
4. `text-[#F97316]` / `text-orange-500` small text links/labels on light cream/white -> **`~2.8:1`**.
