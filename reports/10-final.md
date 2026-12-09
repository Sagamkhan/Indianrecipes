# Final report — complete zaayka.in fixes (recovery + content + UX + SEO)

**Date:** 2026-12-09 · **Base:** `origin/main` @ `00d3f46` · **Branch:** `feature/zaayka-complete-fixes`
**Inventory:** `reports/00-inventory.md` (Part A)

## Part A — recovery summary

- Uncommitted changes: **0** · Stashes: **0** · Unpushed commits: **0** · Untracked non-ignored files: **0** · Extra worktrees: **0**
- All 13 pre-existing feature branches are pushed and merged into base except
  `feature/seo-ux-overhaul` (PR #3 closed as superseded; essentials ported via PR #12).
  Nothing was cherry-picked because everything kept is already in base.
- Ignored artifacts excluded from the work: `dist/` (build output), `reports/audit-images-cache/`
  (regenerable download cache), `.env` (secrets, never inspected or committed).
- No branch, stash, or commit from before this run was deleted or rewritten.

## Part B — status table (B1–B15)

| # | Status | Evidence / what was done |
|---|---|---|
| B1 Placeholder text | **Fixed** | Homepage "Recent Recipe Updates" block removed (`src/pages/HomePage.jsx`); its real note (timing totals revised, quantities unchanged) moved to new `/changelog` page (`src/pages/ChangelogPage.jsx`, route in `src/App.jsx`, linked from homepage last-updated row). Every reader-facing `[needs …]`/`[लेखक से …]` marker removed from pages, translations defaults, rendered data texts and prerender strings — replaced with factual absence statements ("are not published") or deleted clauses. Internal non-rendered data fields (`last_tested` ×24, `photo_guidance` ×8 in `src/data/initialRecipes.js`) still carry markers as author TODOs — not rendered anywhere (verified by grep), listed in Questions. |
| B2 Editor note | **Fixed** | Karela Sabzi description (`karela-sabzi` in `src/data/initialRecipes.js`): final internal-comparison sentence ("This is a masala sabzi with onion; it is not the separate dry karela fry…") removed. Steps/ingredients/Hindi untouched (Hindi had no equivalent sentence). |
| B3 Title prefixes | **Fixed** (2 hits) / **Not reproducible** (rest) | Removed `Bina` prefix artefacts preserving meaning: `bina-oven-tandoori-paneer-tikka-on-tawa` → "Tandoori Paneer Tikka on Tawa (No Oven)", `bina-maida-atta-veg-momos-in-kadhai` → "Whole Wheat (Atta) Veg Momos in Kadhai (No Maida)" (data + `src/data/recipeTitlesI18n.js`; slugs unchanged). Recorded in `content/changes.csv` (slug \| field \| old \| new \| reason). No `Food/Kitchen/Desserts/Indian Sweets/Indian Food/Street Food Mumbai` prefixes and no "Hyderabad Hyderabadi" anywhere in recipe titles or SEO overrides (verified by scan). |
| B4 Recipe count | **Fixed** | Only hard-coded count in reader-facing text was homepage "57 published recipes" → now computed `` `${recipes.length}` `` from data (59). Category totals are data-driven. New `scripts/check-count.js` fails if any hard-coded count in homepage metadata/`index.html`/`HomePage.jsx` differs from `INITIAL_RECIPES.length` (negative-tested). |
| B5 Category integrity | **Fixed** | Butter Chicken moved out of "Paneer Recipes & Mughlai Curries" (`scripts/prerender-seo.mjs` paneer card retitled "Paneer Curries", butter-chicken removed; new "Non-Veg Curries & Kebabs" card carries it); `getRecipeCategoryInfo` (`src/utils/recipeCategoryMap.js`) now classifies non-veg non-biryani recipes as `non-veg-curries-recipes` before the Mughlai branch; `CategoryDetailPage` gained the missing explicit non-veg filter. Canonical slugs unified to `paneer-recipes` and `street-food-chaat` in all internal links (header, homepage chips, CategoriesPage, LegalPage, TrendingDiscovery, RecipeDetailPage, prerender cards all already used these except LegalPage/CategoriesPage, now fixed); duplicate prerender defs removed; "Kitchen Essentials & Spice Blends" card retitled "North Indian Classics" to match its linked category. 301s (EN+HI) added in `public/_redirects` **and** `vercel.json` for `paneer-curries(-recipes)`, `street-food-snacks(-recipes)`, `north-indian`. |
| B6 Near-duplicates | **Needs author input** | Report only (no merges, per instructions). Pairs analysed from data (ingredient overlap via shared ingredient names, method similarity via word Jaccard): Fish Curry ↔ Easy Fish Curry (shared marinade/base, 35 vs 40 min — same intent, merge candidate OR keep with distinct titles as now); Karela Sabzi (bharwa, masala) ↔ Karela Fry (dry stir-fry) — distinct intent, keep both; Shahi Matar Paneer ↔ Shahi Paneer Butter Masala — shared paneer/tomato-cashew base, different hero ingredient, keep both; Veg Pulao (everyday ghee) ↔ Shahi Pulao (Nawabi saffron) — keep both, titles already distinct. Recommendation for all: keep both with current clearer titles; merge only fish curries if author wants one canonical page (then 301 the other slug). |
| B7 Unverified claims | **Fixed** / sub-item **Not reproducible** | Replaced "Timed to the minute…" and "every step is written for an ordinary home kitchen" (EN+HI, React hero + about block + prerender static hero) with factual step-timer/serving/ingredients-timings-cues wording; homepage card "How Recipes Are Tested" renamed "How Recipes Are Written & Reviewed". No templated "This authentic… recipe at home…" descriptions exist — all 59 descriptions are individually written (17 exceed 60 words; left unchanged rather than compressing bespoke copy — see Questions). |
| B8 Homepage | **Fixed** | Search input already in hero above fold with EN/HI placeholder (`searchPlaceholder` translation). Added three compact feature cards (Live Step Timers → `/recipes`, ₹ Cost Calculator → `/methodology`, What's in My Fridge → `/pantry/recipes-by-ingredients`; EN+HI, descriptions 9–12 words). Popular/trending discovery already sits below festival/category sections (Section 4.5 after Sections 3–4); no FAQ block exists on the homepage to move. Hindi banner: EN/हिंदी language switch in hero links to `/hi` (plus header selector). |
| B9 Footer & policy | **Fixed** (footer/pages already present) + **Needs author input** (ads.txt/ad units) | Footer links Privacy/Cookies/Disclaimer/Terms exist in React footer and prerendered footer (verified in `dist/*.html`); all four policy pages exist EN+HI via `LegalPage` (`/privacy`, `/cookie-policy`, `/disclaimer`, `/terms` routes in `src/App.jsx`) — no drafts needed. Advertising/cookie wording rewritten to match code: no `adsbygoogle` scripts anywhere (grep-verified), AdSlot renders a labelled placeholder, GA4 loads only with an admin-configured `G-…` ID (`src/utils/analyticsTracker.js`), Signal/Webotapp tracker loads from `index.html` — Privacy §2/§4, Cookie Policy row and Disclaimer §4 now state this conditionally/factually (EN+HI). |
| B10 Ratings & chat | **Already fixed** | Card ratings: seeded `rating`/`reviews_count` deleted from data (Task H) and guarded by `scripts/check-ratings.js`; JSON-LD `aggregateRating` only from ≥5 approved reviews (`src/utils/recipeJsonLd.js`), real review counts shown by review components only. No hard-coded 4.8/4.9 on cards (grep). Chat: no chat/helpdesk widget exists in the production build (grep for tawk/crisp/intercom/tidio/zendesk/hubspot/drift/livechat/chatwoot = no hits; only Signal analytics script, conditional GA4, CookieConsent banner, GlobalTranslator pill, PWA install prompt, MobileBottomNav — none is a chat bubble). |
| B11 Gulab Jamun | **Already fixed** | Exactly one `gulab-jamun` recipe in data (45 min via single-source `src/utils/recipeTime.js`, enforced by `check-times.js`); tags are Diwali/Eid Special/Celebration (no Holi). No Eid/Holi duplicate cards remain (wrong-dish cards removed in Task A; verified by grep of HomePage/FestivalCalendarPage/prerender). No second slug exists, so no merge/301 needed. |
| B12 Image uniqueness | **Already fixed** | `scripts/check-images.js` fails on duplicate `image_url` paths across slugs, missing local files, and hard-coded stock-photo URLs in `src/` (allowlist: avatars/admin previews only). 16 recipes use unique local `/images/recipes/<slug>.webp`; 43 use the placeholder card. Placeholder text is already "Photo coming soon" / "फ़ोटो जल्द आ रही है" (`src/components/RecipeImagePlaceholder.jsx`). |
| B13 Technical SEO | **Fixed** | Sitemap: EN+HI URLs with `xhtml:link` hreflang (en-IN/hi-IN/x-default), only live prerendered URLs emitted (118 recipe URLs + 62 page URLs); `lastmod` now always from content (recipe `date_modified`/`date_published`; index = max content date) — build-date `TODAY` fallback removed from `scripts/generate-sitemap.js`. Robots.txt links all three sitemaps and allows `/recipe/`, `/category/` etc. (only admin disallowed). `ads.txt` exists with placeholder publisher line (kept; ID not invented). Recipe JSON-LD generated from the same recipe object as the page (`recipeJsonLd.js`); FAQPage JSON-LD only from FAQ arrays that are also rendered visibly (RecipeDetailPage `faqs.map`, list pages' `ListingSeoSection`). All slug changes this run (B5 categories) have EN+HI 301s in `public/_redirects` and `vercel.json`. |
| B14 Hindi parity | **Needs author input** | `/hi` recipe pages exist for all 59 recipes (title/description/ingredient names Hindi 59/59; prerendered `/hi/recipe/*` for every slug). Step-level Hindi is incomplete: 127/340 steps (24 recipes complete; 35 listed in `docs/owner-actions.md` appendix). Which 10 pages matter most needs the owner's GSC impressions export — not available in-repo, so no prioritisation invented. |
| B15 Tests/checks | **Fixed** | `npm test` now runs 9 checks: images, times, ratings, festival, meta (title ≤60, description ≤155 after trimming 23 over-length descriptions), policy, **content** (new), **count** (new), **redirects** (new). New checks negative-tested. |

## Part C — verification

- **Install:** dependencies were already installed in the working copy (`node_modules` present);
  a fresh install was not rerun to avoid lockfile churn (repo uses pnpm lockfile; no
  `package-lock.json` should be introduced). Build + tests below ran against the installed tree.
- **Tests:** `npm test` PASS — check-images, check-times (59 recipes), check-ratings,
  check-festival (16 cards), check-meta (homepage + 43 SEO entries, ≤60/≤155), check-policy,
  check-content, check-count (59), check-redirects (84 paired 301s). `POLICY_TODO` lines for
  ads.txt/ad units are owner items by design and do not fail the check.
- **Build:** `npm run build` PASS — 216 prerendered pages (8 fewer than before: two duplicate
  category defs removed in B5, covered by 301s), 59 recipes.
- **Browser check (360px): NOT RUN — environment cannot execute a browser.** Verified this run
  and last run: aarch64 Android (Bionic); Puppeteer platform detection returns `undefined`,
  `npx` shims are permission-denied, and a downloaded Chrome-for-Testing headless-shell
  linux-arm64 binary cannot exec (`/lib/ld-linux-aarch64.so.1` glibc loader absent).
  Proxy evidence instead: built `dist` was inspected statically — EN/HI homepage titles + H1,
  footer policy links, search/feature-card strings present in built assets, placeholder text
  present in compiled placeholder component. Owner should still eyeball 360px on a real device.
- **Security scan:** `git diff origin/main...HEAD` scanned for keys/tokens/passwords/private keys —
  **clean**. `.env` is gitignored and untracked (verified with `git check-ignore` / `git ls-files`).
  No secrets were committed in this run.

## Commits on this branch

1. `docs(recovery): inventory of unfinished work`
2. `fix(content): remove placeholders and internal editor notes` (B1, B2, B7)
3. `fix(titles): remove template prefixes and repeated words` (B3)
4. `fix(recipes): correct recipe count and category links` (B4, B5)
5. `feat(home): search above fold and compact feature blocks` (B8)
6. `feat(policy): footer links and draft policy pages` (B9)
7. `feat(seo): sitemap, robots, ads.txt placeholder, JSON-LD, redirects` (B13 + meta trims)
8. `test: content, count, image, metadata, time and redirect checks` (B15)
9. `docs: final verification report` (this file)

## Not done, and why

- **B6 merges:** instruction says report and ask — no recipes merged or redirected.
- **B14 top-10 prioritisation:** needs Search Console export (owner data, not in repo).
- **Hindi step translations for 35 recipes:** content authoring; queued behind the top-10 list.
- **Real dish photos (43), missing dish recipes (11), ads.txt publisher ID, real ad units,
  Supabase remote-state confirmation:** owner inputs only — see `docs/owner-actions.md`.
  Nothing was invented for these.
- **360px headless-browser check:** impossible in this environment (see above); needs owner's machine.

## Questions for the author

1. What is the approved AdSense publisher ID for `ads.txt`, and has the application been approved?
2. Is the Signal/Webotapp tracker in `index.html` the intended analytics provider, and should its data collection be described further in the Privacy Policy?
3. Supply test-run counts/dates, equipment models and tester details if the removed testing claims should return; otherwise confirm the current "not published" wording (B1/B7).
4. Supply the author-bio facts currently omitted (social handles, training/certifications, years of experience) and a real response-time target if one should be stated.
5. Support hours were removed from the Contact block (they were an unverified placeholder). Confirm real hours, or keep email-only contact.
6. Internal data markers needing values: `last_tested` (24 recipes) and `photo_guidance` (8 recipes) in `src/data/initialRecipes.js` — not reader-facing, listed here per instructions.
7. Confirm the two retitled dishes (Bina Oven → "Tandoori Paneer Tikka on Tawa (No Oven)"; Bina Maida → "Whole Wheat (Atta) Veg Momos in Kadhai (No Maida)") read correctly.
8. Confirm the Non-Veg card's slug list (butter-chicken, chicken curry, anda curry, mutton curry, two fish curries, rogan josh) and that retiring the duplicate `paneer-curries` / `street-food-snacks` category pages behind 301s is acceptable.
9. Wrong-dish 301 targets still in place: `/recipe/sheer-khurma` and `/recipe/kesari-thandai` → `gulab-jamun`, `/recipe/kuttu-puri-aloo` → `sabudana-khichdi…`. Provide the real recipes (then retarget), keep, or remove (404 risk)?
10. Which of the advertised-but-missing dishes (Dahi Bhalla, Mathri & Meethi Feni, Shahi Dum Aloo, Kesari Phirni, Aloo Pyaaz Pakora, Mutton Dum Biryani, Sheer Khurma, Thandai, Kuttu Puri, Seviyan Kheer, Modak) should become real recipes, with authored recipe text?
11. Paste the Search Console top-10 pages by impressions so Hindi step translations can be prioritised (35 recipes currently lack full Hindi steps).
12. Confirm remote Supabase has `schema.sql` + `rls-hardening.sql` + `storage-policies.sql` applied (needed before wiring photo reviews to the `review-photos` bucket).
13. Confirm `/dashboard` (demo OTP page, still unlinked) should be linked or removed — history itself is wired (Task K).
