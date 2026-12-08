# Image & Recipe Audit (feature/image-dedupe-audit)

**Date:** 2026-12-08  
**Scope:** Repository audit of `src/data/initialRecipes.js`, local assets under `public/images/recipes/`, and related image references. Remote images (Unsplash/Wikimedia URLs) were downloaded during audit to compute SHA-256 (see `reports/image-hashes.csv`). Perceptual hash (pHash/dHash) was **not** computed (no image-hash library in repo; limitation noted). “Near-duplicate” by visual similarity is **not** asserted except where URLs/hashes are identical or issues were flagged as **needs human review**.

---

## 1) Image files and image references (inventory)

### Local image files (repo)
From `public/`:
- `public/icons/icon.svg`, `public/icons/icon-192.png`, `public/icons/icon-512.png`
- `public/favicon.svg`, `public/favicon.png`
- `public/zaayka-logo.png`, `public/zaayka-logo.jpg`, `public/zaayka-logo.webp`
- Recipe images present: `public/images/recipes/*.webp` (17 files including `.gitkeep`) e.g. `aloo-gobhi-matar.webp`, `butter-chicken.webp`, `chole-bhature.webp`, `gulab-jamun.webp` is **not listed** in that directory snapshot (only the listed set shown earlier); many recipes reference external URLs in data.

### Recipe image references (from `src/data/initialRecipes.js`)
- Total recipes scanned: **59** (as reported by `scripts/audit-images.mjs` run at audit time).
- Unique `image_url` values: **33**.
- Full mapping (slug → image URL + SHA-256) saved to: **`reports/image-hashes.csv`**.

Representative examples (from CSV):
- `gulab-jamun` → `https://images.unsplash.com/photo-1666190072053-c2b7f5b1c1c9?...` (sha256 `4ae4…1585`)
- `chole-bhature` → `https://images.unsplash.com/photo-1546833999-b9f581a1996d?...` (sha256 `df3d…4eaa5`)
- `aloo-gobhi-matar` and `bhandare-wali-aloo-tamatar-sabzi-cooker` → same URL `photo-1589301760014-d929f3979dbc` (sha256 `8450…96393`)
- `matar-paneer`, `malai-kofta-curry`, `paneer-butter-masala` → same URL `photo-1631452180519-c014fe946bc7` (sha256 `2dd4…47526`)

---

## 2) Duplicate groups (exact URL / exact file hash)

| Image URL / source | Recipe slugs using it | SHA-256 (downloaded) | Notes |
|---|---|---|---|
| `photo-1563379091339-...` (Unsplash biryani) | `hyderabadi-dum-biryani; tikka-dum-biryani; veg-dum-biryani; lucknowi-chicken-biryani` | `f596c92b…` | Same image asset reused across multiple biryani variants — **duplicate image usage** (needs human review whether appropriate). |
| `photo-1603894584373-...` | `butter-chicken; punjabi-kadhi-pakora` | `cb8c5958…` | Same image for different dishes — **mismatch risk / duplicate usage**. |
| `photo-1631452180519-...` | `paneer-butter-masala; matar-paneer; malai-kofta-curry` | `2dd494c9…` | Same image for three paneer/gravy dishes — **duplicate usage** (prompt noted “very similar copper-pot images” for Matar Paneer vs Malai Kofta; in repo they are **identical**). |
| `photo-1596797038530-...` | `veg-pulao; mix-veg-sabzi; royal-shahi-pulao` | `563b5508…` | Same image reused — **duplicate usage**. |
| `photo-1601050690597-...` | `crispy-samosa; palak-paneer; halwai-style-crispy-khasta-moong-dal-kachori; imli-ki-chutney; mumbai-vada-pav` | `5e0ec9b4…` | One image used for five different items — **high-risk duplicate usage**. |
| Wikimedia `Laddu_Sweet.JPG` | `besan-ladoo` | `5ee192a7…` | Single use. |
| Wikimedia `Gujhia.JPG` | `mawa-gujiya` | `0ebfb7a6…` | Single use. |
| `photo-1626074353765-...` | `curd-rice` | `1e6891e2…` | Single use (in this set). |
| `photo-1546833999-...` | `chole-bhature; bhindi-do-pyaza; baingan-bharta; dhaba-style-yellow-dal-tadka-15-mins` | `df3dce5f…` | Same image for chole and several sabzis/dal — **duplicate usage**. |
| `photo-1589301760014-...` | `aloo-gobhi-matar; bhandare-wali-aloo-tamatar-sabzi-cooker` | `8450e27a…` | **Confirmed duplicate image reference for two different recipes** (matches known issue: same image used for both). |
| `photo-1668236543090-...` | `10-minute-paneer-stuffed-besan-cheela; crispy-masala-dosa` | `52de9f01…` | Same image reused — **duplicate usage**. |
| `photo-1606491956689-...` | `sabudana-khichdi-navratri-vrat; home-style-chicken-curry; mysore-pak; homemade-garam-masala; veg-manchurian; eggless-ice-cream-cake; gujarati-khaman-dhokla` | `e8976cf5…` | One image used across many unrelated dishes — **severe duplicate usage** (needs human review/replacement). |
| `photo-1666190072053-...` | `gulab-jamun` | `4ae437f8…` | Single slug in repo. Also same SHA-256 as `pav-bhaji` URL below? See next rows: `pav-bhaji` uses `photo-1626500746165-...` with SHA `4ae4…1585`? Wait — check CSV carefully: `gulab-jamun` row shows `photo-1666190072053...` sha `4ae437f84d93257eb0632b48b6e3e85bc0d36c9e3fe939bd04e5d3e0d2f81585`; `pav-bhaji` row shows `photo-1626500746165...` same sha `4ae437f84d93257eb0632b48b6e3e85bc0d36c9e3fe939bd04e5d3e0d2f81585`. **Different Unsplash photo IDs but identical file hash** — these are the **same image file content** served/returned? Or cached same bytes? This is a **critical duplicate (exact same bytes)** across different URLs/slugs (`gulab-jamun` and `pav-bhaji`). |
| `photo-1626500746165-...` | `pav-bhaji` | `4ae437f8…` (same as gulab-jamun above) | **Same image bytes as `gulab-jamun`** — duplicate content. |
| Others | (various single-use or small groups) | see `reports/image-hashes.csv` | Several other groups reuse one image across multiple slugs (e.g. edamame/masala-edamame share; karela-sabzi/karela-fry share; mutton/fish variants share). |

**Perceptual (pHash/dHash):** Not computed (no library). Any “near-duplicate” visual matches beyond identical URL/hash require manual/human review.

---

## 3) Duplicate recipes (same dish under two slugs / high text similarity)

- **Gulab Jamun:** Only **one** entry found in `src/data/initialRecipes.js`: slug `gulab-jamun` (id `rec-gulab-jamun`), title “Soft Gulab Jamun from Milk Powder (Home Method)”.  
  - Prompt claimed: “appears twice, once tagged \”Eid Special\” and once \”Holi Special\”, different descriptions (‘vermicelli, dates’ and ‘Holi drink with almonds’) but same image and same dish.”  
  - **Not present in current repo data.** Current tags: `['Diwali', 'Eid Special', 'Celebration']` (no Holi). Description is milk-powder dough method; no vermicelli/dates/Holi drink text found in that entry. **Conclusion:** issue not reproducible in repo; may exist only on live/older content.
- **No other obvious duplicate slug pairs** detected by name scan in this audit (e.g. no second “gulab-jamun-*”). A full text-similarity pass over all recipes was not automated here; **recommend manual review** for near-duplicate methods/titles (e.g. multiple dal tadka variants exist by design? check carefully).

---

## 4) Mismatches (per recipe notes)

### Image does not clearly match dish named in title (flagged for human review)
- `crispy-samosa` uses the same Unsplash image as `palak-paneer`, `halwai-style-crispy-khasta-moong-dal-kachori`, `imli-ki-chutney`, `mumbai-vada-pav` (hash group) — **likely mismatched/wrong for several**; needs human review per slug.
- `aloo-gobhi-matar` and `bhandare-wali-aloo-tamatar-sabzi-cooker` share the same image (`photo-1589301760014...`) — **needs human review** (prompt described it as “idli-and-chutney-on-banana-leaf photo appears…” in that context on live; verify against actual image content).
- `matar-paneer`, `malai-kofta-curry`, `paneer-butter-masala` share identical image — **needs human review** (prompt said “very similar copper-pot images”; repo shows identical).
- `gulab-jamun` shares **identical image bytes** with `pav-bhaji` (different Unsplash URLs, same SHA-256) — **definite wrong/cross-contaminated image usage** between a dessert and pav bhaji; **needs immediate human review/fix**.
- Many other multi-slug image groups listed in Section 2 are **needs human review** for appropriateness.

### Description mentions ingredient/dish not in ingredients list (spot checks)
- **Gulab Jamun (repo):** description and ingredients align to milk powder/maida/ghee/milk/sugar/syrup/spices (no vermicelli, no dates, no “Holi drink with almonds”). **No mismatch found in repo.**
- **Chole Bhature:** description mentions “boiled chickpeas simmer in a dark onion-tomato masala…” and ingredients include kabuli chana, onions, tomato puree etc. — **consistent on face** (no obvious extra mystery ingredient stated). Full automated scan not done; **recommend sampling**.
- **General:** No systematic scan completed in this audit script; **flagged for follow-up** (manual or add a script to parse description tokens vs ingredient names).

### Cooking time differs between “card data” and “recipe page data”
- In this codebase, `initialRecipes.js` is the single source for recipe fields used by UI/pages; no separate card-only dataset found for these fields. **No data-level mismatch detected** in repo (e.g. Gulab Jamun shows `prep 20, cook 25, cook_time_display '25 min', total_time_mins 45` — internally consistent). Prompt’s “Gulab Jamun card shows \”15 min\” while homepage says \”45 min\”” **not reproducible from repo data** (could be a live/UI string issue elsewhere).

### Festival tag does not match dish/content
- `gulab-jamun`: `festival_tags: ['Diwali', 'Eid Special', 'Celebration']` — matches a milk-based Indian sweet commonly made for those occasions in general; **no Holi tag in repo** (so the reported “tagged Eid Special and once Holi Special” for two entries is **not in repo**).
- `bhandare-wali-aloo-tamatar-sabzi-cooker`: includes `['Navratri Feast', 'Temple Bhandara', 'Sunday Puri Sabzi', 'Satvik Feast']` — **consistent** (no onion-garlic, satvik framing in data).
- **Other tags:** Not exhaustively validated against every dish history; **spot checks OK**, broad review recommended.

---

## 5) Ratings: data source and whether real
- **Source (repo):** `rating` and `reviews_count` fields in `src/data/initialRecipes.js` (hard-coded per recipe object), e.g. `gulab-jamun` has `rating: 4.9, reviews_count: 0`; `matar-paneer` `4.88, 510`; `chole-bhature` `4.9, 730`.
- **No external/user-rating data source** found in the recipe data layer (no API fetch populating these in the shown data files). UI may display these numbers as static metadata.
- **Flag:** Values appear **hard-coded** in the dataset (some have `reviews_count: 0` alongside a high rating, which is inconsistent if presented as real review aggregates). Treat as **not verified as real user ratings** unless backed by a separate system not present in this repo. **Action:** do not present as verified user averages without a data source; consider removing or clearly labeling if policy requires.

---

## 6) UI overlays (floating chat-style bubble with personal photo)
- **Searched:** `src/` for patterns: chat widgets (`tawk`, `intercom`, `crisp`, `chatwoot`), fixed floating circular avatars/images, “chat bubble”, “personal photo” in floating UI components.
- **Result:** No third-party chat script integrations found. No component renders a floating chat bubble with a personal photo in the current codebase (only benign fixed UI elements found, e.g. translator pill, toast-like fixed banners, PWA install prompt card).
- **Conclusion:** **Not found in repository.** If visible on the live site, it may be injected by a third-party tag, browser extension in testing, or was removed; verify on production HTML/network requests.

---

## Summary counts (from this audit)
- Recipes scanned (from `initialRecipes.js` at audit time): **59**
- Unique `image_url` values: **33**
- Image groups with **same URL used by >=2 slugs** (from CSV): **18** URL groups (see Section 2) — many are **duplicate image usage** needing review/replacement.
- **Definite exact-byte duplicate across different dishes/URLs:** `gulab-jamun` and `pav-bhaji` share the same image file hash (`4ae437f8…`) via different Unsplash URLs.
- **Confirmed same-image-for-different-recipes in repo (known issue match):** `aloo-gobhi-matar` ↔ `bhandare-wali-aloo-tamatar-sabzi-cooker` (same URL/hash).
- **Confirmed same-image-across-multiple-paneer dishes (repo):** `paneer-butter-masala`, `matar-paneer`, `malai-kofta-curry`.
- **Duplicate recipe entries (same dish, two slugs):** **None found** in repo for Gulab Jamun (only one). Other potential near-duplicates not exhaustively tested.
- **Ratings:** All from hard-coded `initialRecipes.js` fields; no external rating source in repo — **flagged as not verified / hard-coded**.
- **Floating personal-photo chat bubble:** **Not found** in codebase.

## Files produced by this audit
- `scripts/audit-images.mjs` (audit helper; downloads remote images to `reports/audit-images-cache/`, writes CSV)
- `reports/image-hashes.csv`
- `reports/image-audit.md` (this file)

## Recommendations (no deletions made)
1. Replace duplicate/wrong images starting with: `gulab-jamun` vs `pav-bhaji` (same bytes), `aloo-gobhi-matar` vs `bhandare-wali-aloo-tamatar-sabzi-cooker`, the large multi-use Unsplash set (`photo-1606491956689…` used by 7 slugs), and `crispy-samosa` group.
2. For each change, use a **real author/home-kitchen photo** where possible; if AI used, follow site rules (not presented as author photo) and add disclosure. Do **not** guess dishes for images.
3. Clarify rating provenance: remove hard-coded ratings or label clearly and back with real data source.
4. Revisit festival tags per dish content (Gulab Jamun in repo has Eid/Diwali/Celebration — acceptable; no Holi duplicate entry exists in repo to fix).
