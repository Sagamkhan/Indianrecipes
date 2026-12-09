# Originality check — mithai-hub (draft)

**Date:** 2026-12-09
**Draft file:** `drafts/mithai-hub.md` (English article sentences: 28)
**Compared against (existing site pages):** `kaju-katli`, `besan-ladoo`, `mawa-gujiya`, `mysore-pak`, `gulab-jamun`
**Method:** word-set Jaccard similarity per sentence (lowercased words of 3+ letters).
Sentences containing only [VERIFY] placeholders were included as written.

**Verdict:** PASS — no sentence closely matches an existing page.
Sentences scoring over 0.50: 0

## Top matches

- **0.32** vs `kaju-katli`
  - Draft: "Sugar syrup sweets — thin cashew diamonds set with sugar syrup and cardamom."
  - Existing: "Cashew powder and sugar syrup are cooked to a soft dough stage, rolled thin and cut into diamonds."
- **0.30** vs `mysore-pak`
  - Draft: "— rich ghee and besan sweet cut into soft pieces."
  - Existing: "This Mysore pak is a soft sweet made from besan and sugar, cooked into a frothy mixture and finished with ghee."
- **0.20** vs `mysore-pak`
  - Draft: "[VERIFY: link only once the page is published] Besan based sweets — roasted besan and ghee rolled into ladoos with sugar and cardamom."
  - Existing: "This Mysore pak is a soft sweet made from besan and sugar, cooked into a frothy mixture and finished with ghee."
- **0.19** vs `kaju-katli`
  - Draft: "Milk based sweets — soft milk powder balls soaked in warm sugar syrup."
  - Existing: "Cashew powder and sugar syrup are cooked to a soft dough stage, rolled thin and cut into diamonds."
- **0.18** vs `mawa-gujiya`
  - Draft: "[VERIFY: author tested storage time for each sweet, with container and temperature] घर पर आसान मिठाई रेसिपी यह पृष्ठ घर की रसोई में बनने वाली आसान मिठाइयाँ इकट्ठा करता है — दूध आधा"
  - Existing: "Cover with a moist cloth and rest for 25 minutes."

Note: generic cooking-action sentences (heating a pan, adding water) can score moderately against any recipe page; the verdict threshold used here is 0.50. Any sentence over that threshold must be rewritten before publication (none are published from draft files).
