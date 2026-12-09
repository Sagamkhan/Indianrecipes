# AdSense compliance checklist (zaayka.in)

**Status date:** 2026-12-09 · **Verified by:** `npm run check:policy` (`scripts/check-policy.js`)

Legend: `[x]` implemented and machine-checked · `[ ]` pending owner action · `n/a` not applicable yet

## 1. Site-level requirements

- [x] **Policy pages exist and are reachable**: `/privacy`, `/cookie-policy`, `/disclaimer`, `/terms` (all render through `src/pages/LegalPage.jsx`).
- [x] **Policy pages are linked from the footer** (checked by `check-policy`: Footer must link all four).
- [x] **Original, useful content**: recipe content is original authored text in the repo (`src/data/initialRecipes.js`); no scraped article text and no lorem-ipsum placeholder copy in `src/`.
- [x] **`ads.txt` file present**: `public/ads.txt` exists.
- [ ] **`ads.txt` holds the approved publisher line**: currently the placeholder publisher ID `pub-XXXXXXXXXXXXXXXX`. Owner must replace it with the approved line `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0` (real ID) before ads go live. → *owner action*

## 2. Ad placement rules

- [x] **Visible "Advertisement" label** on every ad unit (`src/components/AdSlot.jsx`: `aria-label="Sponsored Advertisement"` + visible label).
- [x] **No ads on restricted pages**: Cooking Mode, Login, Admin (`/zaayka-control-786`), 404 — AdSlot returns `null` on those hash routes, and no page under `src/pages/{CookingMode,Login,Admin}*` renders `<AdSlot>`.
- [x] **No ads in print output**: `src/components/PrintPreviewModal.jsx` renders no ad component.
- [x] **Ads do not overlap content or controls**: AdSlot is an in-flow `<aside>` with `my-6` margins and pre-allocated min-height (no CLS, no `fixed` positioning) — both asserted by `check-policy`.
- [x] **No ads during recipe cooking flow**: restricted-route suppression covers `/cooking-mode`.
- [ ] **Real ad units wired**: AdSlot currently renders a static partner placeholder, not `<ins class="adsbygoogle">`. → *owner action, after AdSense approval*

## 3. Invalid traffic & user experience

- [x] **No click-bait or incentivised clicks**: no "click the ad" copy anywhere in `src/`.
- [x] **No pop-ups / interstitials / auto-redirects** tied to ads (only the PWA install prompt and cookie consent, neither is an ad).
- [ ] **Invalid-traffic monitoring** (AdSense dashboard + Analytics): not verifiable from the repo. → *owner action after launch*
- [ ] **Page speed**: Lighthouse not runnable in this environment; run it on `/`, one recipe page and one category page before applying. → *owner action*

## 4. Content policy spot-check

- [x] **Content category**: Indian home cooking recipes, techniques and festival menus — no adult, violent, hateful or copyrighted-material content in `src/data` or `src/pages`.
- [x] **No misleading claims left in UI**: seeded ratings, "cooked today" counters and fabricated social-proof numbers were removed (see `content/changes.csv`, Tasks D and G).
- [x] **Images**: no stock/AI photo is presented as a photograph of the author's cooking (see `scripts/check-images.js` stock-photo scan).

## 5. Automated checks in this repo

| Command | What it asserts |
|---|---|
| `npm run check:policy` | footer policy links, no ads in print/restricted routes, AdSlot label + route suppression + no fixed positioning |
| `npm run check:images` | no stock photo hard-coded as a dish photo |
| `npm run check:ratings` | no unverified rating / social-proof number rendered |
| `npm run check:meta` | title/description lengths + uniqueness (SEO) |
| `npm run check:times` | single-sourced cooking times |
| `npm run check:content` | no placeholder markers in reader-facing text, no stray title prefixes |
| `npm run check:count` | hard-coded recipe counts match the data |
| `npm run check:redirects` | paired EN/HI 301s, targets exist, retired category slugs present |
| `npm run check:festival` | homepage festival cards agree with festival pages/tags |
| `npm test` | all of the above in sequence |

## Open items for the owner

1. Replace the `ads.txt` placeholder with the approved AdSense publisher line.
2. Wire real `<ins class="adsbygoogle">` units into `AdSlot` once the account is approved (keep the label and route suppression).
3. Run Lighthouse (mobile) on `/`, one recipe and one category page.
4. Confirm the Contact page response-time text (currently "To be confirmed") with real values.
