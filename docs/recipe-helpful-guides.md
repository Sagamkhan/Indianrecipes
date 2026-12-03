# Recipe Helpful Guides — Content Template

Reusable, optional guide blocks for `/recipe/[slug]` pages.

- **Data:** `src/data/recipeHelpfulGuides.js` (keyed by recipe slug, per language)
- **Component:** `src/components/RecipeHelpfulGuides.jsx`
- **Rendered by:** `src/pages/RecipeDetailPage.jsx`, after Chef's Finishing Notes and before FAQs

Pages with no data render nothing. Existing recipe steps, timers, ingredient quantities and the cost calculator are never modified by this system.

---

## Two ways to populate a guide

1. **Recipe data field (preferred for new recipes).** Add an optional `helpfulGuide` object directly to the recipe (Firebase/Firestore, admin import, or `INITIAL_RECIPES`). It can be flat for one language or nested for both:

```js
// flat — used for every language
helpfulGuide: {
  commonMistakes: { ... },
  substitutions: { ... },
  storageAndReheating: { ... },
  servingSuggestions: { ... },
  troubleshooting: { ... }
}

// or nested
helpfulGuide: {
  en: { ... },
  hi: { ... }
}
```

2. **Slug map (used by the Hyderabadi sample).** Add a new key to `RECIPE_HELPFUL_GUIDES` in `src/data/recipeHelpfulGuides.js`. Inline recipe data wins over the slug map when both exist.

Run `pnpm validate:guides` after editing. The validator enforces the 150-word cap, 3 mistake items, 5 troubleshooting rows and required storage fields.

When content changes, also update the recipe's `date_modified` so sitemap `lastmod` and Recipe JSON-LD `dateModified` reflect the edit.

---

## Editorial word-count guideline

Each expanded recipe page should target **800–1,200 words of editorial depth**. That total combines:

- recipe intro / story
- common mistakes
- substitutions
- storage and reheating
- serving suggestions
- troubleshooting table
- FAQs

Keep every individual helper block **under 150 words**. Prefer specific temperatures, times, quantities and sensory checks over adjectives. Do not pad to hit the range; add practical detail or leave the block out.

### Page-depth audit (Hyderabadi sample)

The target applies to the editorial layer a writer controls, not to the full HTML page. The full page also contains the ingredient table, numbered steps, nutrition panel, calculator UI and related-recipe cards.

Measured from the built page on 3 Dec 2026:

| Layer | English | Hindi |
|---|---|---|
| Five guide blocks | 607 words | 589 words |
| Existing "From Our Kitchen" story | 615 words | — |
| Guide + story | ≈1,222 words | — |
| Full `<main>` text | 3,005 words | 3,128 words |

The biryani page already carried a 615-word story and FAQs before the guide was added, so its full page is above the editorial target. The brief requires original steps, quantities, timers and heat levels to stay unchanged, so recipe-card content was not deleted to hit a word count. For a thin page, aim for 800–1,200 editorial words; for an already-deep page, add only the missing practical blocks and keep each under 150 words.

---

## Data shape

```js
{
  en: {
    eyebrow: 'Practical Kitchen Guide',
    intro: 'One or two sentences.',

    commonMistakes: {
      heading: '3 Common Mistakes and How to Avoid Them',
      items: [
        { mistake: 'Short mistake label', fix: 'Exact practical prevention.' }
        // exactly 3 items for new pages
      ]
    },

    substitutions: {
      heading: 'Ingredient Substitutions',
      items: [
        {
          ingredient: 'Replacement ingredient',
          swap: 'Instead of original ingredient',
          impact: 'How taste, moisture or texture changes, plus any quantity adjustment.'
        }
      ]
    },

    storageAndReheating: {
      heading: 'Storage, Reheating & Fridge/Freezer Shelf Life',
      fridgeDays: '3–4 days',
      freezerDays: 'Up to 1 month (30 days)',
      storageNotes: 'Cooling, container and freezing guidance.',
      reheatingSteps: [
        'Stovetop method with water quantity, heat level and time.',
        'Microwave method with covering and time.',
        'Safety note (reheat once, do not refreeze).'
      ]
    },

    servingSuggestions: {
      heading: 'Serving Suggestions',
      items: [
        { pairing: 'Accompaniment', why: 'Why it balances the dish (fat, acid, heat, texture).' }
      ]
    },

    troubleshooting: {
      heading: 'Troubleshooting',
      columns: ['Problem', 'Cause', 'Fix'],
      rows: [
        { problem: 'Visible symptom', cause: 'What caused it', fix: 'What to do next time' }
        // minimum 5 rows
      ]
    }
  },

  // Optional Hindi mirror. Falls back to English when omitted.
  hi: { /* same shape */ }
}
```

## Rules

1. Add the slug as a new key in `RECIPE_HELPFUL_GUIDES`; do not touch recipe ingredient/step data.
2. Keep `columns` exactly `['Problem', 'Cause', 'Fix']` in English and localise only the labels in Hindi.
3. Minimum 5 troubleshooting rows; make each cause and fix actionable.
4. Use `3–4 days` for fridge and `Up to 1 month (30 days)` for freezer unless the dish genuinely differs.
5. Verify each rendered block stays under 150 words, including headings.
6. The static prerenderer imports the same file, so keep strings free of HTML tags.
