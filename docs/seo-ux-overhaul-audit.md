# Audit: `feature/seo-ux-overhaul` (2026-12-13)

**Verdict: NOT merged wholesale.** Selective port only — see below.

## Why the branch was not merged

- **Stale base:** merge-base is `2dea169` (pre-dates ~15 main merges from
  2026-12-09 → 2026-12-13). A merge produces **119 conflict hunks** across the
  39 files the branch touched, and a full main↔branch diff spans 460 files.
- **Most of its work is superseded by main** (delivered later through other
  branches, in newer form):
  - `scripts/check-meta.js`, `check-policy.js`, `check-content.js` — main's
    versions are larger and current (branch's are older/smaller).
  - `public/sitemap-posts.xml` — main renamed/restructured sitemaps
    (`sitemap-recipes.xml` etc.); `sitemap-posts.xml` is legacy naming.
  - `public/llms*.txt`, `public/robots.txt`, `index.html` — regenerated/evolved
    on main; branch's copies carry stale counts (58 recipes vs 74/75).
  - `src/pages/HomePage.jsx` — the branch's 2257-line monolith is the
    **pre-restructure** version; main's HomePage was split into
    `HomeLowerSections.jsx`/`HeroLiveTicker` and already contains the branch's
    unique sections (`trust-section`, `fridge-matching-recipes`).
  - `docs/photo-briefs.md` — superseded by `photos/briefs.md` (see
    `docs/owner-actions.md`).
  - `redirects.json` — legacy; main uses `vercel.json` + `public/_redirects`.
  - `reports/*`, `content/changes.csv`, `compliance/adsense-checklist.md` —
    snapshots of the Dec-9 site state; historical only.

## What WAS ported (branch `port/seo-ux-overhaul-unique-20261213`)

1. **New recipe `masoor-dal-tadka`** (the branch's only unique content) into
   `src/data/initialRecipes.js`, with policy/schema alignment:
   - stripped `rating` / `reviews_count` (forbidden by the seeded-metrics
     policy — `scripts/check-ratings.js` fails on them),
   - stripped `last_tested*`, `photo_guidance`, `nutrition_note*` (fields main
     no longer carries),
   - `image_url` points at a local file (site policy: no stock/Unsplash URLs);
     image-generation credentials were unavailable, so the recipe ships with a
     **designed "Photo coming soon" card** (`public/images/recipes/
     masoor-dal-tadka{,-card,-og}.webp`) until the owner supplies a real photo
     via `photos/incoming/` + `npm run photos:intake`.
2. **Plumbing:** EN/HI titles + HI description (`recipeTitlesI18n.js`),
   EN/HI SEO title+description (`seoMetadata.js`), regenerated
   `recipeSummaries.js`, `llms.txt`, `llms-full.txt`, sitemaps, prerendered
   pages (216), `index.html` counts 74→75.
3. **Photo docs:** `photos/README.md` inventory and `photos/briefs.md`
   status/coverage + a shoot brief for `masoor-dal-tadka`.

Category mapping needed no change: `getRecipeCategoryInfo` matches `dal` in
the slug automatically.

## What was NOT ported (deliberately)

- `scripts/generate-internal-links.mjs` + `seo/internal-links.csv` — never
  wired into main's pipeline; the CSV reflects the old 60-recipe set.
- index.html font/preconnect micro-optimizations — valid but a separate task
  (main's index.html has diverged; needs its own branch + measurement).
- Everything listed as superseded above.

## Verification

`npm test` exit 0 (all checkers at 75 recipes), `npm run build` exit 0
(216 pages), `node scripts/verify-urls.mjs` 0 failures / 216 URLs.
