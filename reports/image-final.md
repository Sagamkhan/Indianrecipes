# Recipe images — final verification report

Date: 2026-12-09. Branch: `feature/restore-recipe-images`. Base: `main`.
Status: **not merged** — opened as a pull request for human review.

## Counts

| | Count |
|---|---:|
| Recipes total | 74 |
| With a real photo | 7 |
| With a labelled text thumbnail | 67 |
| Placeholder (imageless) recipes remaining | 0 |

## Recovery (Step 1) — see reports/images-recovery.md

- Exactly 9 image files were ever deleted (all in commit `048a98f`, the
  wrong/duplicate-photo cleanup). All 9 were recovered to a temporary folder,
  hashed (SHA-256) and visually checked.
- **0 of the 9 are assignable**: 3 are byte-identical to photos already
  correctly assigned to other recipes (crispy-samosa, mix-veg-sabzi,
  paneer-butter-masala), 3 are identical copies of one generic thali photo,
  and 3 show wrong subjects (idli, tandoori chicken, aquarium fish).
- `author-photos/` contained only `.gitkeep`. No stash, no other branch, and
  no backup folder held additional photos.
- The 7 live photos were never deleted and remain assigned to their recipes.

## Assignment (Step 2) — see reports/image-assignment.md

- The 7 verified photos stay on their slug-named recipes (exact filename
  match, high confidence, no human-check rows).
- Each was copied unchanged to `author-photos/` as the master, then
  re-encoded in `public/images/recipes/` as WebP 4:3, quality 80:
  800x600 page file plus 400x300 `-card.webp` variant. (besan-ladoo and
  mawa-gujiya were JPEG bytes under `.webp` names; they are now true WebP.)
- `image_url` paths are unchanged, so EN and HI pages show the same photo.

## Thumbnails (Step 3)

- 67 generated SVG cards in `public/images/thumbnails/{slug}.svg`
  (800x600 viewBox), produced by `scripts/generate-thumbnails.mjs` from the
  recipe data: flat category colour (spec palette), cleaned dish name EN +
  Hindi, one simple line icon, varied layout (text top/middle/bottom) and
  accent bar (left/top/none), and a visible "Photo coming soon" chip.
  No two cards in a category share the same icon+layout+bar combination;
  all 67 files are byte-unique (generator asserts this).
- Cards are design, not photographs: no food rendering, no watermark, no
  logo, no camera/EXIF claims anywhere.

## Page/SEO wiring (Step 4)

- Cards and recipe pages render the assigned photo when one exists, else
  the recipe's thumbnail SVG; the branded placeholder remains only as a
  last-resort fallback. English and Hindi use the identical file.
- Alt text: photos keep factual dish alt text; thumbnails use
  "Text thumbnail for {Dish}. No photo available yet." (EN) /
  "{Hindi dish} का टेक्स्ट थंबनेल। अभी फ़ोटो उपलब्ध नहीं है।" (HI).
- Recipe JSON-LD omits `image` entirely for thumbnail-only recipes (a text
  card must not be marked up as a dish photo); photo recipes keep their
  image. Open Graph/Twitter fall back to the site logo for thumbnail
  recipes; Pinterest media likewise uses the logo.

## Tests (Step 5)

- `scripts/check-images.js` now enforces: exactly one `image_url` per
  recipe; photo files and `-card` variants exist; thumbnails exist at their
  own slug path, contain the "Photo coming soon" label, and are
  byte-unique (SHA-256); no author-photography claim text in reader-facing
  pages/components. Both new thumbnail guards were negative-tested
  (duplicated SVG and unlabelled SVG each fail the check; restored files pass).
- `scripts/validate-recipe-jsonld.mjs` enforces the JSON-LD image rule.
- Full suite: `npm test` — all 11 checks pass (check-images reports
  "7 recipes with photos, 67 labelled thumbnails").
- Build: `npm run build` passes (214 prerendered pages).

## Browser check (Step 6) — static substitute, honestly limited

No real browser exists in this build environment (aarch64 Android, no glibc
loader; established in earlier verifying work), so a 360px visual pass could
not be executed here. Substitute evidence from the production build
(`dist/`, same files that deploy):

- `dist/recipes/index.html`: 74 card images — 7 photos + 67 thumbnails,
  zero broken references.
- Recipe page with photo (`paneer-butter-masala`): hero WebP present,
  JSON-LD `image` present.
- Recipe page with thumbnail (`dahi-bhalla` EN + HI): hero is the identical
  `/images/thumbnails/dahi-bhalla.svg` in both languages, alt matches the
  spec wording, JSON-LD `image` omitted, `og:image` is the site logo.
- Cards render inside fixed `aspect-4/3 object-cover` containers and the
  SVGs are vector, so they scale cleanly at 360px; the label chip is
  proportionally sized (26px in the 800px canvas ≈ 13px at 400px card width).
- Covers were also eyeballed after processing: the two portrait originals
  (paneer-butter-masala, hyderabadi-dum-biryani) centre-crop to 4:3 with the
  dish still fully framed.

**Owner action:** please open the preview deploy (or the PR branch) on a
phone at ~360px and confirm the thumbnail cards/labelling look right before
merging. If any card text wraps badly at small widths, the generator is the
single place to adjust.

## Blockers

None in code. The only outstanding input is the author's real photos for
the 67 thumbnail recipes whenever available; `photos/briefs.md` is the
shoot list, and swapping a thumbnail for a real photo is a data-only change
(set `image_url`, clear `image_placeholder`, regenerate summaries).

## Note on AI images

An earlier same-day instruction asked for AI-generated dish photos. That
work was stopped before anything was committed (generation ran only into a
temp folder outside the repo; nothing AI-made is in this branch). This PR
follows the image-restore spec instead: real photos only where they exist,
honestly labelled text thumbnails everywhere else.
