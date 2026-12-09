# Recovery inventory — prior work (this run)

**Date:** 2026-12-09 · **Base:** `origin/main` @ `6a087e9` (Merge PR #17)
**Working branch:** `feature/zaayka-full-implementation` (created from `origin/main`)
**Method:** `git status`, `git diff`, `git diff --staged`, `git status --porcelain`,
`git ls-files --others --exclude-standard`, `git stash list`, `git branch -vv`,
`git fetch --all --prune`, `git branch -r`, `git log --branches --not --remotes --oneline`,
`git worktree list`, scratch-folder scan (`/tmp-*`, `scratch`, `draft`, `*.bak`, `*.orig`).

## Repository profile (Section 1 discovery)

- **Framework/build:** React 18 + Vite 6 SPA (`package.json`), custom static prerender
  (`scripts/prerender-seo.mjs`, `npm run build` = vite build + prerender). No lint script exists.
- **Tests:** no test-runner framework; `npm test` chains custom Node check scripts in `scripts/`.
- **Deployment:** Vercel (`vercel.json` rewrites/redirects/headers) with Netlify-compatible
  `public/_redirects`; prerendered `dist/` is served statically.
- **Recipe data:** `src/data/initialRecipes.js` (59 recipes on current main after PR #17 —
  52 placeholder photos, 7 verified-correct local photos in `public/images/recipes/`).
- **Routes:** `src/App.jsx` (path routing, EN default + `/hi` via `stripLangPrefix`).
- **Metadata/SEO:** `src/utils/seoMetadata.js`, `scripts/generate-sitemap.js` →
  `public/sitemap.xml` + `sitemap-pages.xml` + `sitemap-posts.xml`, `public/robots.txt`,
  `public/ads.txt` (placeholder publisher line present), footer `src/components/Footer.jsx`,
  homepage `src/pages/HomePage.jsx`, categories via `CategoryDetailPage` + prerender defs.

## Summary counts

| Category | Count |
|---|---|
| Uncommitted changes | 0 |
| Stashes | 0 |
| Unpushed commits (`git log --branches --not --remotes`) | 0 |
| Untracked non-ignored files | 0 |
| Extra worktrees | 0 |
| Items to cherry-pick onto the working branch | 0 (all kept work is already merged into base) |
| Unknown items | 1 (`feature/seo-ux-overhaul`, see row below — kept untouched on remote, not applied) |

Local `main` was 6 commits behind `origin/main` at discovery (stale local ref only, working
tree clean); the working branch is created directly from `origin/main`, so no work is lost.

## Inventory rows

| Location | Type | Files touched | What it does | Status | Keep or discard |
|---|---|---|---|---|---|
| Working tree @ `origin/main` `6a087e9` | uncommitted | — | Clean; status/diff/staged all empty | Complete | n/a |
| Stashes | stash | — | `git stash list` empty | Complete | n/a |
| `feature/unique-recipe-images` | branch (merged #1, pushed) | 40 files | Tasks A–G foundation (images, times, ratings, fabricated content) | Complete | Already in base; branch kept on remote, untouched |
| `feature/image-dedupe-audit` | branch (merged #2, pushed) | 5 files | Report-only image-hash audit | Complete | Already in base |
| `feature/remove-seeded-ratings` | branch (merged #4, pushed) | 3 files | Seeded rating fields deleted + guard | Complete | Already in base |
| `feature/authorpage-claim-cleanup` | branch (merged #5, pushed) | 7 files | 4-stage testing claims removed EN+HI | Complete | Already in base |
| `feature/admin-real-counts` | branch (merged #6, pushed) | 3 files | Admin counters computed from real list | Complete | Already in base |
| `feature/dashboard-history-wiring` | branch (merged #7, pushed) | 2 files | Dashboard history wired to localStorage | Complete | Already in base |
| `feature/festival-tag-alignment` | branch (merged #8, pushed) | 5 files | Festival tags/cards aligned + guard | Complete | Already in base |
| `feature/festival-calendar-cards` | branch (merged #9, pushed) | 3 files | Broken calendar card slugs resolved | Complete | Already in base |
| `feature/photo-briefs` | branch (merged #10, pushed) | 5 files | Photo work list generator + docs | Complete | Already in base |
| `feature/owner-actions-pack` | branch (merged #11, pushed) | 2 files | Owner-blocked items consolidated (`docs/owner-actions.md`) | Complete | Already in base |
| `feature/seo-ux-overhaul` | branch (PR #3 closed unmerged, pushed) | 39 files | Pre-trust-fix SEO/UX branch incl. a stock-photo recipe with seeded rating. Essentials were ported to main via PR #12 and the PR was closed as superseded with explanation | Partial (superseded) | **Not applied.** Kept untouched on remote per ground rules; nothing cherry-picked from it in this run |
| `feature/seo-essentials-port` | branch (merged #12, pushed) | 13 files | check-meta/check-policy, homepage copy, jump bar, footer links ported from PR #3 | Complete | Already in base |
| `feature/lighthouse-env-note` | branch (merged #13, pushed) | 2 files | Verified Lighthouse cannot run in this aarch64/Android environment | Complete | Already in base |
| `feature/zaayka-complete-fixes` | branch (merged #14, pushed) | 10 commits | Recovery run: content/titles/count/categories/home/policy/SEO/tests + pages fix | Complete | Already in base |
| `feature/fix-old-category-redirects` | branch (merged #15, pushed) | 1 file | Retired-category 301s made unconditional (www host) | Complete | Already in base |
| `feature/fix-gujiya-redirect` | branch (merged #16, pushed) | 2 files | Missing gujiya 301s in vercel.json + mirror check | Complete | Already in base |
| `feature/fix-audit-kamiyan` | branch (merged #17, pushed) | 5 commits | Steps normalization bug, wrong-photo removal, alias retirement, Hindi steps (340/340), dist title scan | Complete | Already in base |
| `.env` | untracked (ignored) | — | Local env file (gitignored). Values not read | Unknown (intentionally not inspected) | Discard from final work — never committed |
| `dist/` | untracked (ignored) | generated | Build output (0 tracked files) | Complete (generated) | Discard — regenerated by build |
| `reports/audit-images-cache/` | untracked (ignored) | download cache | Audit image download cache, regenerable via `npm run audit:images` | Complete (generated) | Discard — regenerable |
| `author-inputs/`, `author-photos/`, `drafts/`, `photos/` | missing folders | — | Do not exist yet in the repo (verified by `ls`). Created by this run: input format README, draft pages, photo briefs | Partial (to create) | Create in this run (Sections 3, 4, 6) |

## Recovery plan for this run

1. Nothing to cherry-pick or apply from stashes: every completed item is already in base.
2. `feature/seo-ux-overhaul` is **not** applied (see its row). No prior branch, stash, or commit
   is deleted, rewritten, or force-pushed.
3. Work proceeds on `feature/zaayka-full-implementation`:
   - Section 2 defects re-verified on current main (most already fixed in PRs #1–#17).
   - Section 3 draft pages created as **unrouted draft files** under `drafts/` because no
     `author-inputs/<slug>.md` files exist yet — drafts are not linked, not in sitemap, and
     carry `[VERIFY]`/`[AUTHOR_INPUT]` placeholders until the author supplies test data.
   - Section 4 photo briefs generated for all 59 recipes in the data.
   - Section 5: add draft check + ads-in-method check; wire the existing JSON-LD validator
     into `npm test` if it passes.
4. Conflicts encountered while applying kept work: none expected (no cherry-picks). Any conflict
   found during implementation will be recorded here by amendment commit if it arises.
