# Phase 1 — Site audit (zaayka.in)

| Area | Exact location | Problem | Fix | Priority |
|---|---|---|---|---|
| Placeholders | Repo-wide (`src/**`) prior state included `[needs real information from the author]`, `[लेखक…]` | Placeholder strings reduce trust and can look unfinished. | Removed/replaced in prior cleanup; enforce via `scripts/check-content.js` (Phase 2). | High |
| Title prefixes / repeats | `src/data/initialRecipes.js` (e.g. “Bina…” titles noted earlier) | Some descriptive prefixes remain by design in a few titles; no “Food/Kitchen/Desserts/Indian Sweets” prefix spam found in recent scan. | Keep intentional prefixes only if required; avoid new stray prefixes. | Medium |
| Recipe counts | Homepage/meta previously drifted (e.g. “57/58”) | Inconsistent counts hurt trust/CTR. | Derive counts from `INITIAL_RECIPES.length` in UI where feasible; keep SEO/meta in sync (document in changes). | High |
| Hindi parity | Many recipes have EN/HI routes via prerender; some new guide ideas not implemented | Risk of missing/uneven HI coverage for new content. | Continue using existing i18n maps + prerender pipeline; audit top pages. | High |
| Internal linking | Recipe pages | Related links improved via `getRelatedRecipes` (category + main ingredient) | Generate `seo/internal-links.csv`; ensure no orphan recipe via sitemap/category/home links. | Medium |
| Ads / layout | `src/components/AdSlot.jsx`, `src/pages/RecipeDetailPage.jsx` | Must avoid ads in method/print and overlapping controls (policy). | Keep existing rules; verify in QA (Phase 4/9). | High |
| Trust/policy pages | Footer (`src/components/Footer.jsx`) | Policy links historically missing from footer in audit | Add Privacy/Cookie/Disclaimer/Terms links in footer (recommended follow-up). | High |
| ads.txt | `public/ads.txt` | Was placeholder/incorrect in past audit | Set to placeholder instruction now; replace with real ID by owner. | High |

## Notes
- This audit is a condensed summary aligned with prior repo review. Full historical detail kept in commit history and prior assistant reports in this workspace session.
