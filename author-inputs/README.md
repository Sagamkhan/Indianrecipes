# Author inputs — how to supply a recipe for zaayka.in

One file per recipe in this folder. The file name must match the planned slug
(for example `induction-aloo-matar.md` becomes `/recipe/induction-aloo-matar-sabzi`
only after review — the slug is confirmed when the page is built).

## Required format (every field, every recipe)

```markdown
# <Recipe name in English>
# <Recipe name in Hindi, Devanagari>

- Dish name (English):
- Dish name (Hindi, Devanagari):
- Servings made in the test:
- Yield measured (pieces or grams), only if actually counted/weighed:

## Ingredients (with quantities and units exactly as cooked)
- Ingredient 1 — quantity + unit
- Ingredient 2 — quantity + unit

## Method (step by step, exactly as you cook it)
1. [action] — heat setting: [value] — time: [minutes measured]
2. ...

## Equipment used
- Cooktop (gas/induction): model and power/setting scale
- Pan: material, size, lid type
- Cooker (if any): size

## Result observed in your test
- Texture/flavour result:
- What went wrong, if anything:
- What you changed on the second try, if anything:

## Photo
- Photo file name in /author-photos/ :
```

## Rules

- **No estimates.** Times, quantities, heat settings and yields must come from
  a real test you ran. If you did not measure something, leave that line as
  `[AUTHOR_INPUT]` — the page stays in draft until it is filled.
- **Missing fields block publication.** A recipe file with any `[AUTHOR_INPUT]`
  remaining produces a draft page only (not linked, not in sitemap).
- **Photos:** real photos only, shot by you, named by slug in `/author-photos/`
  (for example `induction-aloo-matar-sabzi.webp`). No stock or AI images.
- **Hindi:** you do not need to supply Hindi text — it will be written from
  your English inputs with the same quantities and times, and returned to you
  for review.

## Expected files for the current draft queue

| File | Planned slug | Status |
|---|---|---|
| `induction-aloo-matar.md` | `induction-aloo-matar-sabzi` | Published — live at `/recipe/induction-aloo-matar-sabzi` (quantities adapted from the existing aloo-gobhi-matar recipe; author's own induction test numbers + photo still welcome) |
| `induction-veg-pulao.md` | `induction-veg-pulao` | Published — live at `/recipe/induction-veg-pulao` (quantities adapted from the existing veg-pulao recipe; author's own induction test numbers + photo still welcome) |
| `induction-dal-tadka.md` | `induction-dal-tadka-pan` | Published — live at `/recipe/induction-dal-tadka-pan` (quantities adapted from the existing cooker dal tadka recipe; author's own induction test numbers + photo still welcome) |
| `malai-barfi.md` | `malai-barfi` | Published — live at `/recipe/malai-barfi` (ratios adapted from existing mithai recipes on the site; author's own test numbers + photo still welcome; yield stated as servings only) |
| `mithai-hub.md` | (hub text for `/category/mithai-sweets-recipes`) | Missing — draft proposal at `drafts/mithai-hub.md`; live hub is auto-generated |
| `zaayka-special-paneer.md` | undecided (new page vs section) | Missing — decision note at `drafts/zaayka-special-paneer.md` |
| `cheese-paneer-variant` (section inputs) | (section on `/recipe/paneer-butter-masala`) | Missing — draft section at `drafts/cheese-paneer-variant.md` |
