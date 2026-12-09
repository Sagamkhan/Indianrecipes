# Recipe image assignment

Generated 2026-12-09 (Step 2 of the image-restore task). One real photo per recipe,
assigned only on exact slug-matching filenames that were never deleted (see
reports/images-recovery.md). No image is assigned to two recipes, and no recovered
wrong/duplicate file was restored.

Processing applied to each assigned photo: WebP, 4:3 centre crop, quality 80 —
800x600 for recipe pages (`/images/recipes/{slug}.webp`) and 400x300 for cards
(`/images/recipes/{slug}-card.webp`). Untouched originals are kept in `author-photos/`.
Data field: the existing `image_url` in `src/data/initialRecipes.js` (paths unchanged,
same file serves English and Hindi pages).

| Slug | Dish | Assigned file | Source | Confidence | Human check needed |
|---|---|---|---|---|---|
| hyderabadi-dum-biryani | Hyderabadi Chicken Dum Biryani | /images/recipes/hyderabadi-dum-biryani.webp (+ -card variant) | live file since before 048a98f; never deleted; recovered duplicates hash-match this file where applicable | High | No |
| butter-chicken | Butter Chicken (Murgh Makhani) | /images/recipes/butter-chicken.webp (+ -card variant) | live file since before 048a98f; never deleted; recovered duplicates hash-match this file where applicable | High | No |
| paneer-butter-masala | Shahi Paneer Butter Masala | /images/recipes/paneer-butter-masala.webp (+ -card variant) | live file since before 048a98f; never deleted; recovered duplicates hash-match this file where applicable | High | No |
| crispy-samosa | Halwai Style Samosa Recipe (Crispy, No Blisters) | /images/recipes/crispy-samosa.webp (+ -card variant) | live file since before 048a98f; never deleted; recovered duplicates hash-match this file where applicable | High | No |
| besan-ladoo | Besan Ladoo Recipe (Danedar, Diwali Special) | /images/recipes/besan-ladoo.webp (+ -card variant) | live file since before 048a98f; never deleted; recovered duplicates hash-match this file where applicable | High | No |
| mawa-gujiya | Crispy Mawa Gujiya (Karanji) | /images/recipes/mawa-gujiya.webp (+ -card variant) | live file since before 048a98f; never deleted; recovered duplicates hash-match this file where applicable | High | No |
| mix-veg-sabzi | Mix Veg Recipe Restaurant Style (Shahi Makhani) | /images/recipes/mix-veg-sabzi.webp (+ -card variant) | live file since before 048a98f; never deleted; recovered duplicates hash-match this file where applicable | High | No |

**Assigned real photos: 7 of 74.**

The other 67 recipes have no real photo anywhere in history or `author-photos/`
(see recovery report) and receive labelled text thumbnail cards in Step 3.
