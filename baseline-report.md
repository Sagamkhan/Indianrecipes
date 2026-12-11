# Zaayka (`https://www.zaayka.in`) — Baseline Performance & Error Report

**Measurement Date:** 2026-12-11 (pre-optimization baseline against `main` @ `b126d0b`)  
**Environment & Tooling Transparency:**  
- **Measured with:** Active AntiGem Chromium WebView (`browser_mcp`, mobile `420px` & desktop UA views), Performance API (`PerformanceObserver`: LCP, CLS, Long Tasks `> 50 ms`, Navigation/ResourceTiming), live `curl` HTTP/2 probes, and Vite production bundle analyzer (`dist/`).  
- **Environment Limitation (No Synthetic Numbers):** Local `lighthouse` CLI, desktop `chromium`, `firefox`, and `playwright` (WebKit/Safari) are not installed on this Termux/Android host, and anonymous Google PageSpeed Insights API returned HTTP `429` quota limit. Therefore, official **Lighthouse Performance Score (0–100)**, **INP (field/lab)**, **rAF dropped frames in background WebView (`rafTicks: 0` when uncomposited)**, **Firefox**, and **Safari/WebKit** columns are marked `Not available in environment` rather than estimated. All timings and byte counts below were directly observed.

---

## 1. Live WebView Baseline Measurements (Mobile & Desktop)

| Page | Mode | LCP | CLS | TBT Proxy (`longtasks > 50ms`) | TTFB / FCP | Total Reqs | Decoded JS | Transfer Size (SW/HTTP) | Console Errors | Failed Network Reqs | Horizontal Scroll (`scrollWidth > innerWidth`) | `backdrop-filter` Elements |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` (Homepage) | Mobile (`420px`) | `636 ms` | `0` | **`2,205 ms`** (`14` tasks, max `695 ms`) | `109 ms` / `636 ms` | `47` | `958 KB` | `126 KB` (SW cache active) | `0` | `0` | `No (420 / 420)` | **`60`** |
| `/` (Homepage) | Desktop UA | `N/A` (cached paint) | `0` | **`735 ms`** (`8` tasks, max `415 ms`) | `338 ms` / `N/A` | `45` | `958 KB` | `126 KB` (SW cache active) | `0` | `0` | `No (420 / 420)` | **`60`** |
| `/category/paneer-recipes` | Mobile (`420px`) | `N/A` (cached) | `0` | `395 ms` (`6` tasks, max `190 ms`) | `861 ms` / `N/A` | `29` | `1,145 KB` | `0 KB` (SW cache) | `0` | `0` | `No (420 / 420)` | `2` |
| `/category/paneer-recipes` | Desktop UA | `432 ms` | `0` | `0 ms` (`0` tasks) | `105 ms` / `184 ms` | `38` | `1,145 KB` | `N/A` | `0` | `0` | `No (420 / 420)` | `2` |
| `/recipe/hyderabadi-dum-biryani` | Mobile (`420px`) | `1,000 ms` | `0` | `21 ms` (`1` task, `71 ms`) | `689 ms` / `1,000 ms` | `38`–`43` | **`2,539 KB`** | `81 KB` (SW cache) | `0` | **`12`** (`ERR_NAME_NOT_RESOLVED` to `demo-zaayka.supabase.co`) | `No (420 / 420)` | `8` |
| `/recipe/hyderabadi-dum-biryani` | Desktop UA | `N/A` (cached) | `0` | `374 ms` (`5` tasks, max `317 ms`) | `147 ms` / `N/A` | `46` | **`2,539 KB`** | `N/A` | `0` | **`12`** (`demo-zaayka.supabase.co`) | `No (420 / 420)` | `8` |
| `/recipes` (All Recipes) | Mobile (`420px`) | `N/A` (cached) | `0` | `434 ms` (`4` tasks, max `417 ms`) | `514 ms` / `N/A` | **`104`** | **`2,185 KB`** | `142 KB` | `0` | `0` | `No (420 / 420)` | `2` |
| `/recipes` (All Recipes) | Desktop UA | `N/A` (cached) | `0` | `597 ms` (`6` tasks, max `399 ms`) | `125 ms` / `N/A` | **`105`** | **`2,185 KB`** | `N/A` | `0` | `0` | `No (420 / 420)` | `2` |

- **Cold-Cache Production HTML + Bundle Sizes (`dist/`):**
  - `/` HTML: `128.0 KB` raw (`19.7 KB` gzip); critical preloaded HTML+CSS+JS (7 files): `1,187.7 KB` raw (`305.5 KB` gzip). Live `curl` TTFB: `0.40s`.
  - `/recipe/hyderabadi-dum-biryani` HTML: `82.1 KB` raw (`17.8 KB` gzip); critical HTML+CSS+JS (7 files): `1,142.8 KB` raw (`303.6 KB` gzip), plus full `RecipeDetailPage` (`298.3 KB` raw / `71.0 KB` gzip) + `recipe-data` (`1,068.5 KB` raw / `266.8 KB` gzip) + `vendor-supabase` (`219.4 KB` raw / `57.6 KB` gzip). Live `curl` TTFB: `0.39s`.

---

## 2. Scroll Smoothness & Long-Task Trace (Homepage, 10s–21s Window)

- During the initial homepage scroll/interaction probe, `PerformanceObserver` recorded **`14` initial Long Tasks** totaling **`2,205 ms` TBT proxy** (worst single main-thread block: **`695 ms`** and **`548 ms`**).
- During a subsequent ~21.6 s homepage observation window (`t = 12.3 s` to `t = 33.4 s`), **`11` post-load Long Tasks** fired on the main thread: `121, 62, 51, 93, 236, 976, 150, 125, 768, 407, 265 ms` (worst freeze: **`976 ms`** and **`768 ms`**).
- Visual compositor inspection: **`60` DOM elements** on the homepage render `backdrop-filter: blur(...)`, increasing mobile GPU layer compositing pressure during scroll.
- Background WebView `requestAnimationFrame` callback count reported `0` while WebView was uncomposited on-device (`browser_computer` wheel scroll timed out on `Input.dispatchMouseEvent`), so exact FPS / dropped frames could not be directly read via `rAF` in headless WebView and is flagged transparently.

---

## 3. Baseline Issues Identified for Fixes (Steps 2–4)

1. **Critical Network Error (`12` Failed Requests per Recipe Page):** Live requests on `/recipe/:slug` repeatedly fail DNS resolution (`net::ERR_NAME_NOT_RESOLVED`) calling `https://demo-zaayka.supabase.co/rest/v1/reviews?...`.
2. **Homepage Main-Thread Freezing (`2,205 ms` TBT proxy, up to `976 ms` long tasks):** Heavy eager work, `framer-motion` animations/re-renders, synchronous hero/carousel timers (`HERO_TICKERS`, hero carousel auto-advance running even when hidden), and eager hydration/loading of `GlobalTranslator` + secondary components on initial load.
3. **Excessive Mobile `backdrop-filter` & `animate-fade-up` Paint/Composite Overhead:** `60` elements with `backdrop-filter` on the homepage plus box-shadow transitions/animations across cards.
4. **Oversized Eager Request Spike on `/recipes` (`104`–`105` requests) & Full `.webp` Images Loaded Where `-card.webp` Exists:** All 77 images trigger requests/loads without viewport-bounded `srcSet` optimization on cards.
5. **Background Timers Not Paused on `document.hidden`:** Hero ticker/carousel intervals and cooking timers continue ticking or lack `visibilitychange` pause handling.
6. **PWA Service Worker (`sw.js`):** Must bump cache version and ensure safe network-first / clean cache eviction on deploy.
