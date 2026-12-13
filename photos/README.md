# Replacing AI placeholder photos with real photos

**Inventory (2026-12-13):** 87 recipes — **7 real photos**, **67 AI-generated placeholders**,
**13 designed placeholder cards** (`masoor-dal-tadka`, `homestyle-vegetable-sambar`,
`punjabi-aloo-paratha`, `delhi-style-pani-puri`, `homestyle-pepper-rasam`,
`homestyle-rava-upma`, `gujarati-methi-thepla`, `maharashtrian-kesar-shrikhand`,
`bengali-rasgulla`, `homestyle-jalebi`, `maharashtrian-puran-poli`,
`mumbai-style-sev-puri`, `kerala-style-payasam`; no photo exists yet for any of them).

- **Real photos (keep):** `besan-ladoo`, `butter-chicken`, `crispy-samosa`,
  `hyderabadi-dum-biryani`, `mawa-gujiya`, `mix-veg-sabzi`, `paneer-butter-masala`
- **AI placeholder (replace):** the other 67 — each has its own shoot brief in
  [`briefs.md`](briefs.md) (vessel, surface, angle, light, props).
- **Designed placeholder cards (replace):** `masoor-dal-tadka`,
  `homestyle-vegetable-sambar`, `punjabi-aloo-paratha`, `delhi-style-pani-puri`,
  `homestyle-pepper-rasam`, `homestyle-rava-upma`, `gujarati-methi-thepla`,
  `maharashtrian-kesar-shrikhand`, `bengali-rasgulla`, `homestyle-jalebi`,
  `maharashtrian-puran-poli`, `mumbai-style-sev-puri` and `kerala-style-payasam`
  show generated "Photo coming soon" cards instead
  of a dish photo — their shoot briefs are also in [`briefs.md`](briefs.md); once
  a real photo is dropped in, the intake overwrites the card like any other
  placeholder.

## Delivery workflow

1. **Shoot** the dish exactly as written in the recipe — the rules in
   [`briefs.md`](briefs.md) apply to every brief: window daylight, clean vessel rim,
   props taken from the recipe only, **no stock photos, no AI images, no garnish that
   is not in the recipe**.
2. **Export** the photo at **≥ 1200 px wide** — JPEG, PNG or WebP all work; ordinary
   phone photos are fine (portrait or landscape, the tool centre-crops).
3. **Drop** it in `photos/incoming/` named `<slug>.jpg` — the exact slug is in that
   recipe's brief (lowercase, e.g. `lucknowi-chicken-biryani.jpg`).
4. **Run** `npm run photos:intake` (or just hand the files over — the assistant runs it).
5. **Verify** with `npm test`, then commit and push.

## What `npm run photos:intake` writes

| File | Size | Used for |
|---|---|---|
| `public/images/recipes/<slug>.webp` | 1200×900 (4:3) | recipe page image |
| `public/images/recipes/<slug>-card.webp` | 400×300 | list cards (required by `check-images`) |
| `public/images/recipes/<slug>-og.webp` | 1200×630 | Open Graph / share cards |

Notes:

- Output is sRGB WebP; **EXIF (including GPS) is stripped**.
- It **overwrites the AI placeholder** — the replaced file stays recoverable from git
  history, so no manual backup is needed.
- `image_url` in `src/data/initialRecipes.js` already points at these paths, so **no
  recipe data change** is required and URLs stay identical.
- Unknown filenames (no matching recipe slug) are reported as errors and skipped; a
  source narrower than 1200 px gets a warning.
- Inputs in `photos/incoming/` are git-ignored (only `.gitkeep` is tracked); the
  processed files in `public/images/recipes/` are what gets committed.
