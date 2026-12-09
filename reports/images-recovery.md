# Recipe image recovery report

Generated 2026-12-09 (Step 1 of the image-restore task). No public files were changed in this step.

## Method

- Listed every recipe slug and current image reference from `src/data/initialRecipes.js` (74 recipes).
- Searched git history for deleted/moved images:
  - `git log --diff-filter=D --name-only -- "*.webp" "*.jpg" "*.jpeg" "*.png"`
  - `git log --all --name-only -- "public/images/*" "images/*" "author-photos/*" "*.webp"`
  - `git stash list` (empty) and `git branch -vv` (no branch carries extra image files)
- Checked backup folders: `author-photos/` contains only `.gitkeep` (no photos); no other backup/upload folder was given or found.
- Recovered each deleted file from `048a98f^` (the commit before deletion) into the temporary folder `recovered-images/` (not committed, not written to `public/`).

## Summary

- Exactly **9 image files were ever deleted**, all in one commit: `048a98f` "fix(images): remove wrong/duplicate dish photos, add identical-content guard".
- All 9 were removed because they were wrong-dish or duplicate photos. **None of them may be restored to its old slug.**
- 3 recovered files are byte-identical to photos already correctly assigned to other recipes (crispy-samosa, mix-veg-sabzi, paneer-butter-masala).
- 3 recovered files are byte-identical copies of one generic thali photo (baingan-bharta / bhindi-do-pyaza / chole-bhature).
- 3 recovered files show entirely wrong subjects (idli, tandoori chicken, aquarium fish) with no matching recipe.
- **Newly assignable recovered photos: 0.** The 7 currently live photos were never deleted and stay assigned. The other 67 recipes have no real photo in history, in `author-photos/`, or anywhere in the repo — they go to labelled thumbnail cards (Step 3).

## Recovered files (temporary folder `recovered-images/`, re-extractable via `git show 048a98f^:<path>`)

| File | Size (bytes) | Dimensions | SHA-256 (first 16) | Duplicate of | Content (visual check) |
|---|---:|---|---|---|---|
| aloo-gobhi-matar.webp | 62524 | 750x500 | ea737a3b40094ee0 | — | Idlis on banana leaf (visual check) — wrong dish; no idli recipe exists |
| baingan-bharta.webp | 103736 | 750x500 | a77ff09e6ce9801e | — | Generic steel thali portion (visual check) — identical file used for 3 recipes |
| bhindi-do-pyaza.webp | 103736 | 750x500 | a77ff09e6ce9801e | baingan-bharta.webp | Same generic thali file (byte-identical) |
| chole-bhature.webp | 103736 | 750x500 | a77ff09e6ce9801e | bhindi-do-pyaza.webp | Same generic thali file (byte-identical) |
| curd-rice.webp | 183518 | 750x1125 | 3560ef13334cdd56 | — | Tandoori chicken pieces (visual check) — wrong dish; no matching recipe |
| kaju-katli.webp | 201168 | 750x1125 | 93a9545efee0442e | — | Aquarium fish (visual check) — not food; junk file |
| matar-paneer.webp | 133168 | 750x1125 | ba498e5d67b06086 | — | Byte-identical to current paneer-butter-masala.webp — already correctly assigned there |
| palak-paneer.webp | 34314 | 750x500 | 90aa570843936ba6 | — | Samosas (visual check); byte-identical to current crispy-samosa.webp — already correctly assigned there |
| veg-pulao.webp | 187298 | 750x1000 | 99f17799fd992683 | — | Byte-identical to current mix-veg-sabzi.webp — already correctly assigned there |

## Current live photos (never deleted)

| File | Size (bytes) | Dimensions | SHA-256 (first 16) |
|---|---:|---|---|
| besan-ladoo.webp | 105174 | 960x640 | 5ee192a7113675f8 |
| butter-chicken.webp | 78232 | 750x500 | 9a60bf34506600cd |
| crispy-samosa.webp | 34314 | 750x500 | 90aa570843936ba6 |
| hyderabadi-dum-biryani.webp | 121718 | 750x854 | 4f473471fba699d0 |
| mawa-gujiya.webp | 126214 | 960x638 | 0ebfb7a6b55add57 |
| mix-veg-sabzi.webp | 187298 | 750x1000 | 99f17799fd992683 |
| paneer-butter-masala.webp | 133168 | 750x1125 | ba498e5d67b06086 |

No two currently live photos share a hash. Three recovered files hash-match live files (see table above) — those dishes are already correct.

## Per-recipe recovery table

| Slug | Current reference | Recovered file | Recovery method | Confidence |
|---|---|---|---|---|
| hyderabadi-dum-biryani | /images/recipes/hyderabadi-dum-biryani.webp | (still live, never deleted) | current file in public/images/recipes/ | High — existing verified assignment |
| butter-chicken | /images/recipes/butter-chicken.webp | (still live, never deleted) | current file in public/images/recipes/ | High — existing verified assignment |
| paneer-butter-masala | /images/recipes/paneer-butter-masala.webp | (still live, never deleted) | current file in public/images/recipes/ | High — existing verified assignment |
| veg-pulao | (none — placeholder card) | veg-pulao.webp (= current mix-veg-sabzi.webp) | git show 048a98f^:public/images/recipes/veg-pulao.webp | High already correctly assigned to mix-veg-sabzi — do not restore here |
| crispy-samosa | /images/recipes/crispy-samosa.webp | (still live, never deleted) | current file in public/images/recipes/ | High — existing verified assignment |
| kaju-katli | (none — placeholder card) | kaju-katli.webp | git show 048a98f^:public/images/recipes/kaju-katli.webp | High that file is aquarium fish — do not restore |
| besan-ladoo | /images/recipes/besan-ladoo.webp | (still live, never deleted) | current file in public/images/recipes/ | High — existing verified assignment |
| mawa-gujiya | /images/recipes/mawa-gujiya.webp | (still live, never deleted) | current file in public/images/recipes/ | High — existing verified assignment |
| curd-rice | (none — placeholder card) | curd-rice.webp | git show 048a98f^:public/images/recipes/curd-rice.webp | High that file is tandoori chicken, not curd rice — do not restore |
| chole-bhature | (none — placeholder card) | chole-bhature.webp (= baingan-bharta.webp = bhindi-do-pyaza.webp) | git show 048a98f^:public/images/recipes/chole-bhature.webp | High it is a generic thali duplicate — do not restore |
| aloo-gobhi-matar | (none — placeholder card) | aloo-gobhi-matar.webp | git show 048a98f^:public/images/recipes/aloo-gobhi-matar.webp | High that file is idli, not this dish — do not restore |
| matar-paneer | (none — placeholder card) | matar-paneer.webp (= current paneer-butter-masala.webp) | git show 048a98f^:public/images/recipes/matar-paneer.webp | High already correctly assigned to paneer-butter-masala — do not restore here |
| palak-paneer | (none — placeholder card) | palak-paneer.webp (= current crispy-samosa.webp) | git show 048a98f^:public/images/recipes/palak-paneer.webp | High already correctly assigned to crispy-samosa — do not restore here |
| bhindi-do-pyaza | (none — placeholder card) | bhindi-do-pyaza.webp (= baingan-bharta.webp = chole-bhature.webp) | git show 048a98f^:public/images/recipes/bhindi-do-pyaza.webp | High it is a generic thali duplicate — do not restore |
| baingan-bharta | (none — placeholder card) | baingan-bharta.webp (= bhindi-do-pyaza.webp = chole-bhature.webp) | git show 048a98f^:public/images/recipes/baingan-bharta.webp | High it is a generic thali duplicate — do not restore |
| mix-veg-sabzi | /images/recipes/mix-veg-sabzi.webp | (still live, never deleted) | current file in public/images/recipes/ | High — existing verified assignment |
| 10-minute-paneer-stuffed-besan-cheela | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| bhandare-wali-aloo-tamatar-sabzi-cooker | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| instant-suji-rava-uttapam-without-curd | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| dhaba-style-yellow-dal-tadka-15-mins | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| street-style-masala-maggi-roasted-peanuts | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| bina-oven-tandoori-paneer-tikka-on-tawa | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| halwai-style-crispy-khasta-moong-dal-kachori | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| mumbai-street-style-tawa-pulao-leftover-rice | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| delhi-style-crispy-aloo-tikki-chaat | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| bina-maida-atta-veg-momos-in-kadhai | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| sabudana-khichdi-navratri-vrat | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| restaurant-style-dal-makhani-cooker | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| dhaba-style-rajma-chawal-cooker | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| restaurant-style-jeera-rice-fluffy | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| indori-kanda-poha-10-min-breakfast | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| royal-shahi-pulao | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| tikka-dum-biryani | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| imli-ki-chutney | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| malai-kofta-curry | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| veg-dum-biryani | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| veg-fried-rice | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| gulab-jamun | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| chickpea-falafel-balls | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| edamame | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| karela-sabzi | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| karela-fry | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| masala-edamame | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| mumbai-vada-pav | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| pav-bhaji | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| home-style-chicken-curry | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| anda-curry | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| mutton-curry | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| fish-curry | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| mysore-pak | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| homemade-garam-masala | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| veg-manchurian | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| eggless-ice-cream-cake | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| kashmiri-mutton-rogan-josh | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| easy-fish-curry | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| lucknowi-chicken-biryani | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| punjabi-kadhi-pakora | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| crispy-masala-dosa | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| gujarati-khaman-dhokla | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| induction-aloo-matar-sabzi | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| induction-veg-pulao | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| induction-dal-tadka-pan | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| malai-barfi | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| dahi-bhalla | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| mathri-meethi-feni | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| shahi-dum-aloo | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| kesari-phirni | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| aloo-pyaaz-pakora | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| mutton-dum-biryani | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| sheer-khurma | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| kesari-thandai | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| kuttu-puri-aloo | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| seviyan-kheer | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |
| ukadiche-modak | (none — placeholder card) | — | no image file ever existed in history, author-photos/, or branches | n/a — no photo to recover |

## Conclusion for Step 2

Restore-and-assign can only keep the 7 verified live photos on their current recipes. Every deleted file is documented above as wrong-dish, duplicate, or junk, so restoring any of them would reintroduce the exact defect that `048a98f` fixed. The remaining 67 recipes proceed to clearly labelled text thumbnails (Step 3).
