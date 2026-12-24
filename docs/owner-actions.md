# Owner actions — everything that needs the site owner

**Purpose:** every remaining item that cannot be completed from the repository
alone — because it needs an account secret, real-world evidence (photos,
test records), Search Console data, or an editorial decision. Each item says
exactly what is needed and where it goes. Items already prepared in code are
marked as such; nothing below is guessed.

Last verified against the code: 2026-12-23.

## Status 2026-12-23 — Live repository inventory (87 recipes, EN+HI)

Every numbered code kami plus security hardening #1–#7 are complete and pushed to `main` (**87 recipes**, **484/484 Hindi steps**, **213/213 Hindi cautions**, **87/87 `-og.webp` social images**, **35/87 detailed English articles**, **1/87 helpful guides**).

What remains below needs **owner-only inputs** that cannot be produced from the repository:

1. **AdSense publisher ID + slot IDs** (§1) — from your approved AdSense
   account; replace the placeholder in `public/ads.txt` and set Vercel env vars.
2. **Supabase one-time setup** (§4) — run the 3 SQL files in the Supabase
   SQL editor, enable Email auth, set `VITE_SUPABASE_URL` /
   `VITE_SUPABASE_ANON_KEY` in Vercel env, redeploy. Photo/text reviews and
   `AdminUsersPage` profiles then sync from Supabase.
3. **Real dish photos** (§9 / `photos/briefs.md`) — 80 recipes still do not
   have an owner-shot photo in `author-photos/` (7 verified owner photos exist).
   Only 2 recipes currently carry `image_is_ai: true`.
4. **Lighthouse scores** (§2) — paste the 3 URLs into
   https://pagespeed.web.dev/ (Mobile) and fill the scores table.
5. **Security env upgrades (recommended)** — `/api/admin-verify` now issues
   server-signed HttpOnly cookies and `/api/gemini` requires strict mode +
   same-origin (or admin cookie for articles). Set a random 32+ char
   `ADMIN_SESSION_SECRET` and consider upgrading to `ADMIN_PASS_SCRYPT` /
   `ADMIN_PIN_SCRYPT` in Vercel env (legacy `ADMIN_*_HASH` stays supported).

---

## 1. AdSense — publisher line and real ad units

**ads.txt:** `public/ads.txt` currently contains the placeholder line
`google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`.
Replace `pub-XXXXXXXXXXXXXXXX` with the approved publisher ID from the
AdSense account (format: `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`).

**Real ad units (code wired, waiting on the owner's account values):**
`src/components/AdSlot.jsx` now renders a real `<ins class="adsbygoogle">`
unit whenever a valid client ID **and** a slot ID for that placement are
configured, and otherwise shows the labelled placeholder box exactly as
before. It keeps: the visible "Advertisement" label, route suppression
(Cooking Mode / Login / Admin / 404), pre-allocated min-height (no CLS, no
fixed positioning), and loads the adsbygoogle script only when a real unit
renders. `scripts/check-policy.js` enforces these properties.

To switch real ads on (owner actions, in order):
1. Get the AdSense account approved and create ad units; copy the publisher
   ID (`ca-pub-...` / `pub-...`) and the slot ID for each placement you want.
2. Replace the `pub-XXXXXXXXXXXXXXXX` placeholder in `public/ads.txt` with
   the real publisher line (same ID — keep the two in sync).
3. Set the build environment variables (Vercel → Settings → Environment
   Variables, Production): `VITE_ADSENSE_CLIENT_ID`, and per placement
   `VITE_ADSENSE_SLOT_HEADER`, `VITE_ADSENSE_SLOT_BELOW_CONTENT`,
   `VITE_ADSENSE_SLOT_FOOTER`, `VITE_ADSENSE_SLOT_SIDEBAR` (see
   `.env.example`). These IDs are public identifiers shown in page source;
   they are not secrets. Redeploy after setting them.
The admin-page Publisher ID field only stores the setting in that one
browser (demo/localhost use) — it does not change what live visitors see.

**Exact questions for the owner**
1. What is the approved `ca-pub-...` / `pub-...` ID for ads.txt?
2. Has the AdSense application been approved yet?

## 2. Lighthouse (mobile) — code-side speed done (Kami #10), owner run still needed

**Code-side work done 2026-12-09:** the homepage previously downloaded the
full ~1MB `recipe-data` chunk (267KB gzip, 53% of initial JS) before first
interaction. List surfaces now load lightweight `recipeSummaries.js`
(generated, sync-guarded by `check-count`) and the full data loads in the
background (`RecipeContext.ensureRecipes`); recipe/cooking pages wait for
full data with a loader. Initial homepage JS dropped from ~502KB to ~269KB
gzip. Already in place before this: vendor code-splitting, lazy pages,
async fonts, WebP images (≤184KB), immutable cache headers for hashed
assets. A PageSpeed Insights API attempt returned 429 (no API key quota
available here), so an owner-side Lighthouse run is still the measurement
of record — run it on a machine with Chrome, before/with the AdSense
application. Easiest: paste each URL into https://pagespeed.web.dev/
(Mobile mode) and copy the four scores into the table below.

**Verified attempt (2026-12-09, this build environment):** the environment is
aarch64 Android (Bionic, no glibc). Puppeteer's platform detection returns
`undefined`, `npx` shims are permission-denied, and a directly downloaded
Chrome-for-Testing `chrome-headless-shell` linux-arm64 binary
(159.0.8154.59) cannot execute — `no such file or directory` because
`/lib/ld-linux-aarch64.so.1` does not exist here. Lighthouse therefore
cannot run in this environment at all; it must run on the owner's
desktop/server (Linux/macOS/Windows) with Chrome.

```bash
npx lighthouse https://www.zaayka.in/ --preset=perf --output=html,json --output-path=./lighthouse-home
npx lighthouse https://www.zaayka.in/recipe/hyderabadi-dum-biryani --preset=perf --output=html,json --output-path=./lighthouse-recipe
npx lighthouse https://www.zaayka.in/category/paneer-recipes --preset=perf --output=html,json --output-path=./lighthouse-category
```

Record Performance / Accessibility / Best Practices / SEO for each here:

| URL | Perf | A11y | Best Practices | SEO | Date |
|---|---|---|---|---|---|
| `/` | | | | | |
| `/recipe/hyderabadi-dum-biryani` | | | | | |
| `/category/paneer-recipes` | | | | | |

## 3. Hindi completion — verified live status (2026-12-23)

Current verified coverage (**87 recipes**):
- `title_hi`: **87/87**
- `description_hi`: **87/87**
- Step-level Hindi (`instruction_hi`): **484/484 steps across 87/87 recipes** (completed — appendix below is historical and kept only for reference).
- Step tips (`tip_hi`): **213/213**
- Step cautions (`caution_hi`): **213/213**
- Direct `name_hi`/`hindi_name` on ingredient objects: **1,058/1,058** (completed across all 87 recipes).
- Detailed articles (`RECIPE_ARTICLES` EN + `RECIPE_HI_ARTICLES` HI): **75/87** are now bilingual (**75/75** existing English articles have pure-Hindi Devanagari versions; 12 recipes have no detailed article in either language yet).
- Helpful guides (`RECIPE_HELPFUL_GUIDES`): **54/87** (`hyderabadi-dum-biryani`, `butter-chicken`, `paneer-butter-masala`, `chole-bhature`, `crispy-samosa`, `restaurant-style-dal-makhani-cooker`, `dhaba-style-rajma-chawal-cooker`, `veg-pulao`, `kaju-katli`, `palak-paneer`, `matar-paneer`, `aloo-gobhi-matar`, `baingan-bharta`, `indori-kanda-poha-10-min-breakfast`, `veg-dum-biryani`, `gulab-jamun`, `mumbai-vada-pav`, `pav-bhaji`, `home-style-chicken-curry`, `punjabi-kadhi-pakora`, `crispy-masala-dosa`, `gujarati-khaman-dhokla`, `dahi-bhalla`, `shahi-dum-aloo`, `veg-fried-rice`, `anda-curry`, `mutton-curry`, `fish-curry`, `mysore-pak`, `homemade-garam-masala`, `veg-manchurian`, `eggless-ice-cream-cake`, `kashmiri-mutton-rogan-josh`, `easy-fish-curry`, `lucknowi-chicken-biryani`, `malai-barfi`, `karela-sabzi`, `karela-fry`, `chickpea-falafel-balls`, `edamame`, `masala-edamame`, `induction-aloo-matar-sabzi`, `induction-veg-pulao`, `induction-dal-tadka-pan`, `mathri-meethi-feni`, `kesari-phirni`, `aloo-pyaaz-pakora`, `mutton-dum-biryani`, `sheer-khurma`, `kesari-thandai`, `kuttu-puri-aloo`, `seviyan-kheer`, `ukadiche-modak`, `masoor-dal-tadka`).

**Exact next editorial priorities**
1. Draft bilingual detailed articles (EN + HI) for the remaining 12 recipes.
2. Add `helpfulGuide` entries (mistakes, substitutions, storage, troubleshooting) for high-traffic recipes (33 remaining).

## 4. Photo reviews backend — code wired, owner must apply SQL + env vars

**Done in code:** `PhotoReviewSection` now submits to the backend when a
real Supabase session exists — the photo is uploaded to the `review-photos`
bucket (`<uid>/<uuid>.webp`, via `uploadReviewPhoto` in
`src/services/reviewService.js`) and a `pending` row is inserted into the
`reviews` table (with `photoUrl`). Approved photo reviews from other
visitors load and render alongside your own. Without a session/config the
section keeps today's browser-local behaviour. Text-review submission now
maps to the table's real `userName` column.

**Owner actions (one-time, in order):**
1. In the Supabase dashboard → SQL Editor, run `supabase/schema.sql`, then
   `supabase/rls-hardening.sql`, then `supabase/storage-policies.sql`
   (creates the `reviews` table with RLS and the public `review-photos`
   bucket; all steps are idempotent).
2. Enable email auth (Authentication → Providers → Email) so visitors can
   sign in — photo upload requires a signed-in user (anon uploads are
   blocked by policy).
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the production
   build environment (Vercel → Settings → Environment Variables) and
   redeploy. Until then the live site stays in local-only mode, exactly as
   before — no page breaks either way.
4. Moderation: new submissions are `pending` and invisible to other
   visitors. Approve by editing the row's `status` to `approved` in
   Dashboard → Table Editor → `reviews` (or reject/delete the row).

## 5. Redirects that point at a different dish

From `public/_redirects` (each exists for EN and `/hi`):

| Source URL | Current 301 target | Problem |
|---|---|---|
| `/recipe/sheer-khurma` | `/recipe/gulab-jamun` | different dish |
| `/recipe/kesari-thandai` | `/recipe/gulab-jamun` | different dish |
| `/recipe/kuttu-puri-aloo` | `/recipe/sabudana-khichdi-navratri-vrat` | different dish |

Correct-match redirects needing no action: `/recipe/gujiya` and
`/recipe/holi-gujiya` -> `/recipe/mawa-gujiya`.

**Exact question per row:** provide the real recipe (then the 301 is
retargeted to it), keep the current target, or remove the redirect
(accepting a 404 for those URLs)?

## 6. Advertised dishes that have no recipe page

Homepage/calendar cards for these were relinked to existing recipes with
corrected titles (Tasks A/C/L/M) so no card names a dish it does not open.
Real pages would need author-supplied recipes (quantities, times and steps
come from the author — they are never invented here):

Dahi Bhalla · Mathri & Meethi Feni · Shahi Dum Aloo · Kesari Phirni ·
Aloo Pyaaz Pakora · Mutton Dum Biryani · Sheer Khurma · Thandai ·
Kuttu Puri · Seviyan Kheer · Ukadiche Modak (Ganesh Chaturthi reads
modak-first in the festival list, but no modak recipe exists).

**Exact question:** which of these should become real recipes, and can you
supply the recipe text (or an existing authored draft) for each?

## 7. Testing claims — evidence needed to restore them

Task I removed the "4-stage kitchen testing / tested & approved" narrative
because the repo contains no test records. To restore specific claims, supply:

1. Per-recipe test dates and test-run counts (or a statement of which
   recipes were actually cooked, when, and by whom).
2. The stove/equipment actually used (models or types, honestly stated).
3. Whether nutrition values were lab-tested or calculated from IFCT 2017
   (the site currently says calculated estimates).

With those facts, the claims can return — dated and specific, not generic.

## 8. Author-page facts still pending (markers removed from data — Kami #11, 2026-12-09)

The `[needs real information from the author]` marker fields were removed
from shipped recipe data (`last_tested`, `photo_guidance`, nutrition notes);
pending facts are tracked here and in §7 instead:

- Official social profile handles (currently a visible placeholder).
- Professional culinary training / certifications, if any.
- Years of hands-on cooking experience, if stated.
- Reader-response time target: RESOLVED by Kami #12 — the invented
  "reply within 24 business hours" claim was removed from the contact
  form (EN+HI) and the "purge within 24 hours" privacy line softened to
  "promptly". Publish a specific target only if/when a real one exists.
- `hello@zaayka.in` vs any other desk inbox that is actually monitored.

## 9. Decisions already prepared in code (just confirm or revert)

- **Photos (Task K/N):** `photos/briefs.md` is the current work list
  (67 recipes still need a real photo; 7 verified photos are live).
  Shoot home-cooked dishes to those briefs/filenames. (The older
  `docs/photo-briefs.md` 43-photo list is superseded.)
- **Admin users (Task J):** counts are real now; wiring to
  `public.profiles` needs the missing columns decided
  (status / allergy / dishes-cooked / last-login sources).
- **Dashboard (Task K, resolved 2026-12-09 — Kami #9):** `/dashboard`
  removed. It was an unlinked orphan duplicating `/profile` (account +
  cooking history, linked via bottom nav and `/history`), not in the
  sitemap, with no SEOHead and a non-functional OTP card. The route now
  301s to `/profile` (EN+HI, `_redirects` + `vercel.json`, guarded by
  `check-redirects`).
- **Festival tags/cards (Tasks L/M):** confirm the tag additions and the
  five card replacements per recipe/card; each is a one-line revert.

---

## Appendix — recipes whose steps have no Hindi translation yet (35)

Generated from `src/data/initialRecipes.js` (steps with `instruction_hi` / total):

| Slug | HI steps |
|---|---|
| `hyderabadi-dum-biryani` | 0/7 |
| `butter-chicken` | 0/7 |
| `paneer-butter-masala` | 0/6 |
| `veg-pulao` | 0/7 |
| `crispy-samosa` | 0/7 |
| `kaju-katli` | 0/6 |
| `besan-ladoo` | 0/6 |
| `mawa-gujiya` | 0/6 |
| `curd-rice` | 0/6 |
| `chole-bhature` | 0/6 |
| `aloo-gobhi-matar` | 0/6 |
| `matar-paneer` | 0/6 |
| `palak-paneer` | 0/6 |
| `bhindi-do-pyaza` | 0/6 |
| `baingan-bharta` | 0/6 |
| `mix-veg-sabzi` | 0/6 |
| `10-minute-paneer-stuffed-besan-cheela` | 0/6 |
| `bhandare-wali-aloo-tamatar-sabzi-cooker` | 0/6 |
| `instant-suji-rava-uttapam-without-curd` | 0/6 |
| `dhaba-style-yellow-dal-tadka-15-mins` | 0/6 |
| `street-style-masala-maggi-roasted-peanuts` | 0/6 |
| `bina-oven-tandoori-paneer-tikka-on-tawa` | 0/6 |
| `halwai-style-crispy-khasta-moong-dal-kachori` | 0/6 |
| `mumbai-street-style-tawa-pulao-leftover-rice` | 0/6 |
| `delhi-style-crispy-aloo-tikki-chaat` | 0/6 |
| `bina-maida-atta-veg-momos-in-kadhai` | 0/6 |
| `sabudana-khichdi-navratri-vrat` | 0/6 |
| `restaurant-style-dal-makhani-cooker` | 0/6 |
| `dhaba-style-rajma-chawal-cooker` | 0/6 |
| `restaurant-style-jeera-rice-fluffy` | 0/6 |
| `indori-kanda-poha-10-min-breakfast` | 0/6 |
| `royal-shahi-pulao` | 0/6 |
| `tikka-dum-biryani` | 0/6 |
| `imli-ki-chutney` | 0/5 |
| `malai-kofta-curry` | 0/6 |
