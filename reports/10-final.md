# Final report — zaayka.in full implementation run

**Date:** 2026-12-09 · **Base:** `origin/main` @ `6a087e9` · **Branch:** `feature/zaayka-full-implementation`
**Inventory:** `reports/00-inventory.md` · **Originality logs:** `reports/originality/{slug}.md`
**Photo briefs:** `photos/briefs.md` · **Draft pages:** `drafts/` (unrouted, unpublished)

## Summary

Everything from the previous recovery run (PRs #1–#17) is already merged into base, so
Section 2 defects are overwhelmingly **Already fixed** on current main — each was re-verified
in code/data this run. This branch adds: inventory, draft pages for the four induction/malai
recipes plus mithai-hub proposal and paneer decision notes (all pending author inputs,
none linked or in sitemap), photo briefs for all 59 recipes, ads-placement guard in
`check-policy` (plus removal of the in-content ad slot and the unverified
"AdSense Certified" badge found during verification), a draft-publication guard, and the
JSON-LD validator wired into `npm test`.

## Section 2 status

| # | Status | Evidence |
|---|---|---|
| 2.1 | Fixed | Homepage "Recent Recipe Updates" block removed; note moved to `/changelog` (prerendered EN+HI); no `[needs…]` in reader-facing text (dist scan: 0 hits). |
| 2.2 | Fixed | Karela Sabzi editor-note sentence absent from description (grep 0 hits); steps untouched. |
| 2.3 | Fixed / Not reproducible | Two `Bina …` titles retitled with meaning preserved (logged in `content/changes.csv`); no other template prefixes and no "Hyderabad Hyderabadi" anywhere (data + SEO overrides scanned). |
| 2.4 | Fixed | Only hard-coded count was homepage "57 published recipes" → computed `recipes.length` (59); `scripts/check-count.js` guards metadata/homepage counts (negative-tested). |
| 2.5 | Fixed | Butter Chicken moved to Non-Veg (prerender card, `getRecipeCategoryInfo`, CategoryDetail non-veg filter); canonical category slugs unified with EN+HI 301s in `_redirects` + `vercel.json`; "Kitchen Essentials & Spice Blends" card retitled "North Indian Classics" to match its linked category. |
| 2.6 | Needs author input | Report only, no merges. Recommendations (from data comparison): Fish Curry ↔ Easy Fish Curry — same intent, near-identical marinade/base, merge candidate (one 301 to the survivor) or keep both with current distinct titles; Karela Sabzi (bharwa) ↔ Karela Fry (dry) — distinct intent, keep both; Matar Paneer ↔ Paneer Butter Masala — shared tomato-cashew base, different hero, keep both; Veg Pulao ↔ Shahi Pulao — everyday vs nawabi saffron, keep both. Questions in the PR. |
| 2.7 | Fixed / Not reproducible | "Timed to the minute…", "every step is written for an ordinary home kitchen", "Cooking times are tested…" all replaced with factual wording (EN+HI, React + prerender). No templated "This authentic… recipe at home…" descriptions exist — all descriptions are individually written (17 exceed 60 words and were deliberately not compressed). |
| 2.8 | Fixed | Search input in hero with EN/HI placeholder; three compact feature cards (timers/cost/fridge, 9–12-word descriptions, working page links); popular/trending already below festival/category sections; no FAQ block on homepage to move; EN/हिंदी switch links to `/hi`. |
| 2.9 | Fixed / Needs author input | Footer links Privacy/Cookies/Disclaimer/Terms (React + prerendered footer); all four pages exist EN+HI — no drafts needed. Advertising/cookie wording rewritten to match code (no ad scripts loaded; labelled placeholders; GA4 conditional; Signal tracker disclosed). Remaining: ads.txt publisher ID + real ad units (owner, blocked on AdSense approval). |
| 2.10 | Already fixed | Seeded ratings deleted from data; JSON-LD aggregateRating only from ≥5 approved reviews; no hard-coded 4.8/4.9 on cards (grep). |
| 2.11 | Already fixed | No chat/helpdesk widget in production build (grep: no tawk/crisp/intercom/etc.; only Signal analytics script, conditional GA4, CookieConsent, GlobalTranslator, PWA prompt, MobileBottomNav). |
| 2.12 | Already fixed | Single `gulab-jamun` recipe, one time source (`recipeTime.js`, guarded by check-times); no Eid/Holi duplicate cards (wrong-dish cards removed in Task A). |
| 2.13 | Fixed / Already fixed | This run's base already had the corrected photo set (PR #17: 9 wrong/duplicate photos removed, identical-content md5 guard in `check-images`, placeholder text "Photo coming soon" EN+HI). Verified this run: 7 correct local photos, 52 placeholder recipes; no shared paths, no identical bytes, no missing files. |
| 2.14 | Already fixed | Sitemap EN+HI with hreflang, live URLs only, `lastmod` from content dates (build-date fallback removed). robots.txt links sitemaps and allows recipe/category pages. `public/ads.txt` exists with placeholder publisher line (ID pending owner — not invented). |
| 2.15 | Fixed (wiring) | Recipe JSON-LD generated from the same recipe object as the page; FAQPage only for visibly rendered FAQs. The existing `scripts/validate-recipe-jsonld.mjs` validator passes (exit 0; translator-parity warnings only) and is now wired into `npm test` this run. |
| 2.16 | Fixed | Every changed/removed slug in this run's history (categories, gujiya, legal aliases) has EN+HI 301s in both `public/_redirects` and `vercel.json`, enforced by `check-redirects.js` (114 paired 301s). |

Additional defect found and fixed this run: an unverified **"AdSense Certified"** badge on
recipe pages was removed (EN+HI keys deleted), and the in-content ad slot inside the
recipe flow was removed — `check-policy` now enforces: no ad in print, none in the
method-to-reviews region, none in CookingModeModal, at most one in-content slot
(currently zero; the footer slot remains).

## Section 3 — draft pages (not published)

No `author-inputs/<slug>.md` files exist in the repo, so per instructions the pages below
were created as **unrouted draft files** under `drafts/` with `[VERIFY]`/`[AUTHOR_INPUT]`
placeholders preserved. They are not linked from the homepage and not in any sitemap
(enforced by `scripts/check-drafts.js`). Photo entries point to `/author-photos/{slug}.webp`;
all are missing, so each draft would use the placeholder card if published.

| Slug | Draft file | Status |
|---|---|---|
| `induction-aloo-matar-sabzi` | `drafts/induction-aloo-matar-sabzi.md` | Draft — needs `author-inputs/induction-aloo-matar.md` |
| `induction-veg-pulao` | `drafts/induction-veg-pulao.md` | Draft — needs author input; links existing `/recipe/veg-pulao` and the verified Jeera Rice slug `/recipe/restaurant-style-jeera-rice-fluffy` |
| `induction-dal-tadka-pan` | `drafts/induction-dal-tadka-pan.md` | Draft — needs author input; links cooker version, duplicates none of its steps/timings |
| `malai-barfi` | `drafts/malai-barfi.md` | Draft — needs author input; **no yield, shelf life or storage time stated anywhere** |
| `mithai-hub` (hub at `/category/mithai-sweets-recipes`) | `drafts/mithai-hub.md` | Proposal text only; live hub remains the generated listing. Malai Barfi not linked (page unpublished). Sabudana Khichdi excluded (savory vrat dish, not a sweet). |
| Zaayka Special Paneer Masala | `drafts/zaayka-special-paneer.md` | Paused — decision recorded: no new page until author's recipe arrives; overlap check vs the three paneer pages included |
| Cheese Paneer variant | `drafts/cheese-paneer-variant.md` | Draft section text only (placement decided: H3 inside Method on `/recipe/paneer-butter-masala`, linking back to `#method`). Not applied to the live page while placeholders remain. H1 unchanged; meta change conditional only. |

Originality: `reports/originality/{slug}.md` for the four recipe drafts + mithai hub —
sentence-level word-overlap scan against the related existing recipe texts. All PASS
(max similarity 0.27–0.43, zero sentences over 0.50). No sentence was copied from any
external site; drafts were written from the briefs with placeholder values only.

## Section 4 — photo briefs

`photos/briefs.md`: one brief for each of the 59 recipes (vessel, surface, angle, light,
2–3 serving props, palette, framing, realism notes, EN+HI alt text). Variety enforced by
the generator: within each category no two recipes share both vessel and angle; 10 distinct
surfaces used. 7 recipes already have a verified-correct photo; 52 need the author's photo
(target `public/images/recipes/<slug>.webp`). No generated image was added anywhere.

## Section 5 — checks (all in `npm test`)

content, count, images (path + identical-content + missing-file + stock scan), metadata
(lengths, uniqueness, plus full dist title/description scan), times, ratings, festival,
policy (footer links, print/method/restricted ads, ≤1 in-content slot, AdSlot guardrails),
redirects (EN↔HI pairing, target existence, retired slugs, `_redirects`↔`vercel.json` mirror),
drafts (new), JSON-LD validator (wired in this run). **11 checks, all PASS** (see below).

## Section 7 — verification

- **Install:** dependencies were already installed in the working copy; a fresh install was
  not rerun to avoid lockfile churn (repo uses the pnpm lockfile). Build + all checks ran
  against the installed tree.
- **Lint:** no lint script is configured in `package.json` — nothing to run (recorded, not faked).
- **Build:** PASS (184 prerendered content pages + SPA shells).
- **Browser check (360px): NOT RUN** — this environment cannot execute a browser (aarch64
  Android/Bionic: no glibc loader for Chrome binaries; verified in the previous run and
  unchanged). Proxy evidence: static dist inspection (titles, links, placeholders, shells)
  plus live URL probes after deploy in the previous run.
- **Security scan:** `git diff origin/main...HEAD` scanned for keys/tokens/passwords/.env
  values — clean (see PR). `.env` is gitignored and untracked.

## Not done, and why

- **Publishing any Section 3 draft:** blocked on `author-inputs/*.md` + `/author-photos/*`
  (owner inputs). Drafts stay unrouted by design; `check-drafts` fails the build if they leak
  into data/sitemap/homepage.
- **Zaayka Special Paneer Masala page/section decision:** blocked on the author's recipe
  (decision rule recorded in the draft).
- **Cheese variant on the live page:** blocked on author variant test details.
- **Real dish photos (52), ads.txt publisher ID, real ad units, Supabase remote-state
  confirmation, GSC list:** owner inputs only — see `docs/owner-actions.md`. Nothing invented.
- **360px headless-browser verification:** environment cannot run a browser (above).
