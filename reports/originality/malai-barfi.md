# Originality check — malai-barfi (draft)

**Date:** 2026-12-09
**Draft file:** `drafts/malai-barfi.md` (English article sentences: 39)
**Compared against (existing site pages):** `kaju-katli`, `besan-ladoo`, `mawa-gujiya`, `mysore-pak`, `gulab-jamun`
**Method:** word-set Jaccard similarity per sentence (lowercased words of 3+ letters).
Sentences containing only [VERIFY] placeholders were included as written.

**Verdict:** PASS — no sentence closely matches an existing page.
Sentences scoring over 0.50: 0

## Top matches

- **0.27** vs `mysore-pak`
  - Draft: "The tray mixture stays soft and does not cut cleanly."
  - Existing: "The texture should be soft and porous, not dense or oily."
- **0.26** vs `mysore-pak`
  - Draft: "The mixture is set in a tray and cut after it firms up."
  - Existing: "Spread the cooked mixture into the greased pan or tray evenly and set it aside to cool slightly before cutting."
- **0.25** vs `gulab-jamun`
  - Draft: "Heat the milk in the pan."
  - Existing: "Heat ghee in a wide pan on low flame."
- **0.24** vs `mysore-pak`
  - Draft: "The barfi turns dry and grainy."
  - Existing: "The mixture goes from grainy to smooth and turns frothy, and it should pull away from the sides of the pan cleanly."
- **0.23** vs `kaju-katli`
  - Draft: "Add the sugar at the stage you used it."
  - Existing: "In a non stick pan, add 150g sugar and 75ml water (half the sugar quantity)."

Note: generic cooking-action sentences (heating a pan, adding water) can score moderately against any recipe page; the verdict threshold used here is 0.50. Any sentence over that threshold must be rewritten before publication (none are published from draft files).
