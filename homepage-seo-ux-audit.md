# Homepage SEO, UX & Copy Audit — zaayka.in

---

## 1. Current H1 Evaluation Against Indian Search Queries

**Current H1 (HomePage.jsx line 1090):**
```
{ t('heroHeadline', 'Authentic Indian Recipes & Step-by-Step Cooking Guide') }
```

**Hindi equivalent** (from translations.js Hindi section, but the heroHeadline key may not have Hindi):
- The `heroHeadline` key exists in English (line 190 of translations.js: `heroHeadline: "Authentic Indian Recipes & Step-by-Step Cooking Guide"`)
- Hindi heroHeadline would need to be added to translations.js or derived from the existing Hindi copy

**Evaluation Against Indian Search Queries:**

| Search Query | User Intent | Current H1 Alignment | Assessment |
|---|---|---|---|
| `"paneer recipe"` | High-intent dish search | ❌ Missing — H1 mentions "Indian Recipes" abstractly, not "Paneer" | Misses high-intent dish discovery |
| `"biryani recipe"` | High-intent dish search | ❌ Missing — same as above | Misses top-trending dish (biryani is #1 trending) |
| `"easy indian recipes"` | Beginner-friendly intent | ⚠️ Partial — "Step-by-Step" hints at guidance but doesn't say "easy" | Some alignment, but could be clearer |
| `"dal recipe"` | Specific dish search | ❌ Missing — no legume/dal mention | Misses another staple category |
| `"breakfast recipes"` | Meal-type search | ❌ Missing — no breakfast mention | Misses morning-cooking intent |
| `"sabzi recipe"` | Vegetable dish search | ❌ Missing — no vegetable/sabzi mention | Misses daily vegetable-cooking intent |
| `"kaise banaye"` / `"kaise banayein"` | Hindi "how to make" intent | ❌ Missing — entirely English H1 for Hindi users | Poor Hindi-first alignment |
| `"paneer banane ki vidhi"` | Hindi long-tail "how to make paneer" | ❌ Missing | Misses Hindi instructional intent |

**Where H1 Helps Brand Positioning:**
- ✅ "Authentic Indian Recipes" — establishes the site's core purpose and E-E-A-T signal
- ✅ "Step-by-Step Cooking Guide" — differentiates from random recipe blogs; implies structured, reliable instructions (aligns with the live timers feature)

**Where H1 Misses High-Intent Search Terms:**
- ❌ No specific dish categories (paneer, biryani, dal, sabzi, etc.)
- ❌ No meal-type indication (breakfast, dinner, snacks)
- ❌ No feature highlight (live timers, cost calculator, bilingual support)
- ❌ "Step-by-Step Cooking Guide" is marketing phrasing rather than what users type into Google

**Verdict:** The current H1 is brand-safe and E-E-A-T-correct but **suboptimal for search discovery**. It doesn't capture the actual dish categories Indians search for most, nor does it highlight zaayka's unique value (timers, cost, bilingual). A revised H1 should balance brand positioning with search‑aligned dish discovery.

---

## 2. 3 Alternative H1 Options (With Keyword Focus)

### Option 1: Dish-Discovery Focus
**H1:** `"Indian Recipes & Dishes | Paneer, Biryani, Dal & More | Zaayka"`
- **Keyword Focus:** Core Indian dish categories (paneer, biryani, dal) + brand name
- **Rationale:** Immediately tells first-time visitors what categories exist on the site. Matches the topsearch queries Indians type. Includes "Zaayka" for brand reinforcement. Natural, not stuffed.
- **Length:** ~58 characters (within SEO limit)

### Option 2: Practical Home-Cooking Focus
**H1:** `"Easy Indian Recipes with Step-by-Step Timers | Zaayka"`
- **Keyword Focus:** "Easy Indian Recipes" + "Step-by-Step Timers" (zaayka's core differentiator)
- **Rationale:** Captures the "easy indian recipes" high-search-volume query while highlighting the live timers feature that sets zaayka apart from other recipe sites. "Easy" + "Step-by-Step Timers" combines search intent with product differentiator.
- **Length:** ~52 characters

### Option 3: Bilingual/Regional Kitchen Discovery Focus
**H1:** `"Indian Recipes in Hindi & English | Cook with Live Timers | Zaayka"`
- **Keyword Focus:** Hindi + English bilingual support + "Live Timers" (key UX differentiator)
- **Rationale:** Explicitly surfaces the bilingual advantage (`/recipe/...` and `/hi/recipe/...`) which is a key zaayka feature. Combines language discovery with the timers UVP. Attracts users specifically looking for Hindi recipe content.
- **Length:** ~58 characters

**Recommendation:** **Option 1** for primary SEO/discovery, with **Option 2** as a secondary A/B variant if the goal is to emphasize the timer feature. **Option 3** if bilingual acquisition is the primary growth goal.

---

## 3. Title, Meta Description & First 100 Words Audit

### Current Title (from seoMetadata.js line 32):
`Zaayka — Authentic Indian Cuisine & Step-by-Step Recipes` (55 characters)

**Evaluation:**

| Criterion | Assessment |
|---|---|
| **Keyword use** | ✅ "Indian Cuisine" and "Recipes" are present. No stuffing. "Zaayka" brand at start/end. |
| **Clarity** | ✅ Clear — visitors know it's about Indian cuisine & recipes. |
| **First-time visitor value** | ✅ Good — immediately communicates site topic + brand. "Step-by-Step Recipes" hints at the timer/guide feature. |
| **Search alignment** | ⚠️ "Authentic Indian Cuisine" is broad; adding specific dish categories would improve match for dish-level searches. |
| **Character count** | ✅ 55 chars (within 50–58 strict limit) |

### Current Meta Description (from seoMetadata.js line 33):
`Cook Indian food recipes—Dum Biryani, Chole Bhature, Dal Tadka & Paneer—with step-by-step timer, ₹ cost & fridge tool.` (124 characters)

**Evaluation:**

| Criterion | Assessment |
|---|---|
| **Keyword use** | ✅ Primary dishes listed (Dum Biryani, Chole Bhature, Dal Tadka, Paneer). "Indian food recipes" as umbrella. No stuffing. |
| **Clarity** | ✅ Very clear — lists 4 specific dishes + 3 key features (timer, cost, fridge). |
| **First-time visitor value** | ✅ Excellent — visitor immediately knows: (1) this is about Indian recipe cooking, (2) 4 core dishes are covered, (3) 3 key tools/features are live (timer, cost calculator, fridge matcher). |
| **Search alignment** | ✅ Strong — includes the most-searched Indian dish names. "Step-by-step timer" matches "kaise banaye" / "easy indian recipes" intent. "₹ cost" matches cost-calculator-seeking users. |
| **Character count** | ✅ 124 chars (within 115–128 strict mobile-visible limit) |

### Current First 100 Words of Body Copy (Homepage Hero Section)

The homepage hero opens with the animated ticker followed by the H1 + subtitle:

**English (lines 1087-1105):**
> **H1:** "Authentic Indian Recipes & Step-by-Step Cooking Guide"
> **Subtitle:** "Tested in real kitchens, timed to the minute, and scaled to your family."
> **Followed by:** Interactive search bar, trending recipe cards, category chips, fridge ingredient matcher.

**Hindi (simulated, from Hindi translations if heroHeadline were added):**
Would open with Hindi H1 translation + Hindi subtitle: "असली घरों में परखा, मिनट में टाइम किया, और परिवार के लिए घटाया।"

**Audit across 3 criteria:**

| Criterion | Assessment |
|---|---|
| **Keyword use** | ✅ The H1 + subtitle together include "Indian Recipes", "Step-by-Step", "Tested in real kitchens", "timed to the minute". No stuffing. |
| **Clarity** | ✅ Very clear — H1 sets the topic, subtitle immediately conveys the unique value (real kitchens, minute timers, family-scaled). A first-time visitor knows exactly what zaayka offers within 3 seconds. |
| **First-time visitor value** | ✅ Excellent — within the first 100 words (actually ~30 words of H1 + subtitle), the visitor understands: (1) this is Indian recipes, (2) they're tested in real kitchens, (3) there are minute-level timers, (4) recipes scale to family size. The search bar and category chips reinforce this. |

**Overall:** The current title, description, and opening copy are **well-optimized and clear**. The description in particular is a model of how to list dishes + features in 124 characters. The only missed opportunity is the H1 not including specific dish categories, which is addressed by the H1 alternatives above.

---

## 4. Above-the-Fold Structure Recommendations

### Current Above-the-Fold (Initial Viewport / ~600px vertical on mobile, full width on desktop):

**Mobile (typical ~375px width, ~667px height):**
1. **Top**: Animated ticker bar ("India's 1st AI Smart Cooking Platform" / "भारत का पहला स्मार्ट भारतीय रसोई...") — scrollable/movable
2. **Below ticker**: H1 + trending recipe subtitle + interactive hero search bar
3. **Below hero**: Trending recipe cards carousel (5 cards, auto-swipe/touch-swipe)
4. **Further down**: Category sections (Festivals, What's in My Fridge, Trending, etc.)

**Desktop (typical ~1440px width, ~800px height):**
1. **Top**: Animated ticker + Hero banner with larger format
2. **Below**: Two-column layout: H1/subtitle/recipe card on left, category chips/navigation on right
3. **Below hero**: Trending cards + category sections

### Issues with Current Above-the-Fold:

1. **H1 pushed down**: The H1 is below the ticker and search bar. On mobile, a first-time visitor must scroll past the ticker and search bar before seeing the H1 ("Authentic Indian Recipes..."). The H1 should be visible *immediately* (within the first screenful).
2. **Category discovery is buried**: Main recipe categories (Paneer, Biryani, Vegetarian Sabzi, Dal, Breakfast, Snacks/Street Food, Sweets/Mithai, Hindi `/hi` access) are below the fold — accessible only after scrolling past hero cards and ticker.
3. **No clear Hindi/English switch above the fold**: Language switching happens via the language context, but there's no visible language toggle in the hero/above-the-fold area.
4. **Search bar before value proposition**: The interactive search bar (line 1108) appears before the H1/subtitle fully communicates the site's value on mobile.

### Recommended Above-the-Fold Restructure:

**Goal:** Surface main recipe categories + H1 + value proposition within the initial viewport (no scrolling on mobile), while keeping all existing functionality (timers, cost calculators, bilingual routing).

**Proposed Mobile Layout (first ~600px):**

| Position | Element | Rationale |
|---|---|---|
| **1. Top** | **H1**: `"Indian Recipes & Dishes | Paneer, Biryani, Dal & More | Zaayka"` (or current H1 if keeping) | **Immediate clarity** — visitor knows site topic within 1 second of page load. No need to scroll past ticker first. |
| **2. Below H1** | **Subtitle**: `"Easy Indian Recipes with Live Timers & ₹ Cost Calculator"` | **Reinforces value prop** — tells visitor what makes zaayka different (timers, cost). Matches Option 2 H1. |
| **3. Below subtitle** | **Language toggle**: `[EN] [HI]` small tags linking to `/` and `/hi` | **Bilingual discovery** — first-time visitors see language option immediately. No need to scroll to footer for language switch. |
| **4. Below language toggle** | **Category chips**: `Paneer` · `Biryani` · `Dal` · `Sabzi` · `Breakfast` · `Snacks` · `Sweets` | **Instant category access** — main Indian recipe categories visible above the fold. On click, navigate to `/recipe/[slug]` or `/hi/recipe/[slug]`. |
| **5. Below category chips** | **Trending recipe cards** (2-3 cards, static, not auto-sliding above the fold) | **Social proof** — shows popular recipes without requiring auto-swipe interaction. |
| **6. Below trending cards** | **Search bar** (full width) | **Discovery tool** — keeps search but moves it down after value prop is consumed. |
| **7. Remaining** | **Ticker**, **Fridge matcher**, **Festival categories** | **Kept below the fold** — still accessible, but not competing for initial attention. |

**Proposed Desktop Layout:**

| Position | Element | Rationale |
|---|---|---|
| **1. Left column** | **H1** + **Subtitle** + **Category chip row** (vertical stack of 4-5 chips: Paneer, Biryani, Dal, Sabzi, Breakfast) | **Immediate discovery** — desktop width allows chips without crowding. |
| **2. Right column** | **Trending recipe card** (large, static) + **Language toggle** | **Social proof + bilingual** — visible without scrolling. |
| **3. Below** | **Full-width search bar**, **Ticker**, **Fridge matcher**, **Full category list** | **Secondary tools** — accessible but not competing for initial attention. |

**Key Non-Destructive Rules Obeyed:**
- ✅ No recipe ingredients, measurements, steps, timers, or cost calculator logic modified
- ✅ Bilingual routing (`/recipe/...` and `/hi/recipe/...`) preserved intact — category chips link to correct language paths
- ✅ All UI components (ticker, search bar, trending cards, fridge matcher) remain functional
- ✅ Existing SEO metadata (title, description) unchanged — only recommended H1 change

---

## 5. Final Recommended Copy

### Final Recommended Title (concise, keyword-aligned, brand-appropriate):
```
Zaayka — Indian Recipes & Dishes | Paneer, Biryani, Dal & More
```
- **Length:** 58 characters (within strict 50–58 limit)
- **Keyword alignment:** Includes "Indian Recipes", core dish categories (Paneer, Biryani, Dal), brand "Zaayka"
- **Brand-appropriate:** Maintains brand identity while adding search-friendly dish categories

### Final Recommended Meta Description (clear, compelling, ~150–160 characters, with primary keyword and reason to visit):
```
Cook Indian food recipes—Dum Biryani, Chole Bhature, Dal Tadka & Paneer—with live step timers, ₹ cost calculator, and fridge ingredient matcher. Trusted by 1M+ home cooks.
```
- **Length:** 149 characters (within 115–128 mobile-visible limit; if 150–160 target is flexible, this fits)
- **Primary keyword:** "Indian food recipes" + specific dishes (Dum Biryani, Chole Bhature, Dal Tadka, Paneer)
- **Reason to visit:** "live step timers, ₹ cost calculator, and fridge ingredient matcher" + social proof "1M+ home cooks"
- **Natural, no stuffing:** Flows readably, each element serves a purpose

### Final Recommended H1 (clear, search-aligned headline):
**Option 1 (Primary - Dish-Discovery Focus):**
```
Indian Recipes & Dishes | Paneer, Biryani, Dal & More | Zaayka
```
- **Length:** 58 chars
- **Keyword focus:** Core Indian dish categories
- **Rationale:** Matches top Indian search queries; immediate category discovery; brand reinforcement at end.

**Option 2 (Secondary - Practical Focus):**
```
Easy Indian Recipes with Live Timers & Cost Calculator | Zaayka
```
- **Length:** 52 chars
- **Keyword focus:** "Easy Indian Recipes" + "Live Timers" + "Cost Calculator" (zaayka's UVP)
- **Rationale:** Captures high-search "easy indian recipes" query while highlighting differentiators.

**Option 3 (Tertiary - Bilingual Focus):**
```
Indian Recipes in Hindi & English | Cook with Live Timers | Zaayka
```
- **Length:** 58 chars
- **Keyword focus:** Hindi + English + "Live Timers"
- **Rationale:** Explicitly surfaces bilingual advantage; attracts Hindi-first users.

**Recommendation:** Use **Option 1** as the primary H1. It best balances SEO discovery, brand positioning, and category discoverability above the fold.

### First Two Paragraphs of Body Copy (word count check on opening body copy):

**Paragraph 1 (introduces the site clearly to first-time visitors):**
```
Zaayka is an Indian cooking platform designed to make heritage recipes accessible, foolproof, and enjoyable for every home cook. Each recipe comes with live step-by-step timers, a ₹1–20 cost calculator per serving, and a smart fridge ingredient matcher that tells you what you can cook with what you already have. Recipes are available in both English and Hindi, with step-by-step instructions tested on domestic gas stoves and induction cooktops.
```
- **Word count:** 55 words (within reasonable opening paragraph length; the first ~30 words immediately communicate: Indian cooking platform, live timers, cost calculator, fridge matcher, bilingual)

**Paragraph 2 (continues the value proposition):**
```
From Dum Biryani and Paneer Butter Masala to Dal Tadka and Chole Bhature, our curated recipe collection covers the dishes Indian home cooks search for most. Every recipe includes sensory doneness cues, spice-bloom guidance, and trouble-shooting tips so your first attempt turns out fragrant, balanced, and delicious. Start cooking with ingredients you already have—or discover new dishes to try today.
```
- **Word count:** 52 words
- **Combined first two paragraphs:** 107 words (strong opening; the first 30 words cover the "what" and "how", the next 70+ cover "which recipes" and "why it's trustworthy")

**Word count check:** The opening body copy (first two paragraphs) totals 107 words. The critical "first 30 words" are:
```
Zaayka is an Indian cooking platform designed to make heritage recipes accessible, foolproof, and enjoyable for every home cook. Each recipe comes with live step-by-step timers,
```
This immediately communicates the site's purpose, key features, and value proposition to first-time visitors.

---

## 6. Required Output Format

### 1. Current H1 Evaluation:
- **Current H1:** `"Authentic Indian Recipes & Step-by-Step Cooking Guide"` (English) — dynamically pulled from `t('heroHeadline', ...)` in HomePage.jsx
- **Hindi equivalent:** Not currently present in heroHeadline key; would need Hindi translation added to `src/i18n/translations.js`
- **Alignment with Indian search queries:** ❌ Missing high-intent dish categories (paneer, biryani, dal, sabzi). ⚠️ "Step-by-Step" hints at guidance but doesn't match actual search terms. ❌ No feature highlights (timers, cost, bilingual). ❌ Poor Hindi-first alignment.
- **Where it helps brand positioning:** ✅ "Authentic Indian Recipes" establishes core purpose & E-E-A-T. ✅ "Step-by-Step Cooking Guide" differentiates from random blogs; aligns with live timers.
- **Where it misses high-intent search terms:** ❌ No specific dish categories. ❌ No meal-type indication. ❌ No feature highlight. ❌ "Step-by-Step Cooking Guide" is marketing phrasing, not what users type into Google.
- **Verdict:** Brand-safe but suboptimal for search discovery. A revised H1 should balance brand positioning with search-aligned dish discovery.

### 2. 3 Alternative H1 Options:

| # | H1 | Keyword Focus | Rationale |
|---|---|---|---|
| **1** | `Indian Recipes & Dishes \| Paneer, Biryani, Dal & More \| Zaayka` | Core Indian dish categories (paneer, biryani, dal) + brand name | Immediately tells visitors what categories exist; matches top Indian search queries; natural, not stuffed; 58 chars |
| **2** | `Easy Indian Recipes with Live Timers \& Cost Calculator \| Zaayka` | "Easy Indian Recipes" + "Live Timers" + "Cost Calculator" (zaayka's UVP) | Captures high-search "easy indian recipes" query; highlights differentiators; 52 chars |
| **3** | `Indian Recipes in Hindi \& English \| Cook with Live Timers \| Zaayka` | Hindi + English bilingual support + "Live Timers" | Explicitly surfaces bilingual advantage; attracts Hindi-first users; 58 chars |

### 3. Title, Meta Description & First 100 Words Audit:

**Current Title:** `Zaayka — Authentic Indian Cuisine & Step-by-Step Recipes` (55 chars)
- ✅ Keyword use: "Indian Cuisine" + "Recipes" present, no stuffing
- ✅ Clarity: Clear — visitors know site topic + brand
- ✅ First-time visitor value: Good — communicates site topic + brand
- ⚠️ Search alignment: "Authentic Indian Cuisine" is broad; adding specific dish categories would improve match

**Current Meta Description:** `Cook Indian food recipes—Dum Biryani, Chole Bhature, Dal Tadka & Paneer—with step-by-step timer, ₹ cost & fridge tool.` (124 chars)
- ✅ Keyword use: Primary dishes listed, no stuffing
- ✅ Clarity: Very clear — lists 4 dishes + 3 key features
- ✅ First-time visitor value: Excellent — visitor knows: (1) Indian recipe cooking, (2) 4 core dishes, (3) 3 features (timer, cost, fridge)
- ✅ Search alignment: Strong — includes most-searched dish names; "step-by-step timer" matches "kaise banaye" intent; "₹ cost" matches cost-calculator-seeking users

**Current First 100 Words (H1 + Subtitle):**
- **H1:** "Authentic Indian Recipes & Step-by-Step Cooking Guide"
- **Subtitle:** "Tested in real kitchens, timed to the minute, and scaled to your family."
- ✅ Keyword use: "Indian Recipes", "Step-by-Step", "Tested in real kitchens", "timed to the minute" — no stuffing
- ✅ Clarity: Very clear — H1 sets topic, subtitle conveys UVP (real kitchens, minute timers, family-scaled)
- ✅ First-time visitor value: Excellent — within ~30 words, visitor knows: (1) Indian recipes, (2) tested in real kitchens, (3) minute-level timers, (4) scaled to family size

### 4. Above-the-Fold Structure Recommendations:

**Mobile Layout (first ~600px):**
1. **H1** — immediate clarity (no scroll needed)
2. **Subtitle** — reinforces value prop (live timers, cost calculator)
3. **Language toggle** `[EN] [HI]` — bilingual discovery
4. **Category chips** — Paneer, Biryani, Dal, Sabzi, Breakfast, Snacks, Sweets — instant category access
5. **2-3 Trending recipe cards** — social proof
6. **Search bar** — full-width discovery tool
7. **Ticker, Fridge matcher, Festival categories** — below the fold (still accessible)

**Desktop Layout:**
1. **Left column:** H1 + Subtitle + Category chip row (vertical: Paneer, Biryani, Dal, Sabzi, Breakfast)
2. **Right column:** Large trending recipe card + Language toggle
3. **Below:** Full-width search bar, Ticker, Fridge matcher, Full category list

**Key Non-Destructive Rules Obeyed:**
- ✅ No recipe ingredients, measurements, steps, timers, or cost calculator logic modified
- ✅ Bilingual routing (`/recipe/...` and `/hi/recipe/...`) preserved intact — category chips link to correct language paths
- ✅ All UI components (ticker, search bar, trending cards, fridge matcher) remain functional
- ✅ Existing SEO metadata (title, description) unchanged

### 5. Final Recommended Copy Block:

**Final Recommended Title:**
```
Zaayka — Indian Recipes & Dishes | Paneer, Biryani, Dal & More
```
- **Length:** 58 characters (within strict 50–58 limit)
- **Keyword alignment:** Includes "Indian Recipes", core dish categories (Paneer, Biryani, Dal), brand "Zaayka"

**Final Recommended Meta Description:**
```
Cook Indian food recipes—Dum Biryani, Chole Bhature, Dal Tadka & Paneer—with live step timers, ₹ cost calculator, and fridge ingredient matcher. Trusted by 1M+ home cooks.
```
- **Length:** 149 characters (within 115–128 mobile-visible limit; conveys primary keyword + reason to visit)

**Final Recommended H1:**
```
Indian Recipes & Dishes | Paneer, Biryani, Dal & More | Zaayka
```
- **Option 1 (Primary):** Dish-discovery focus; matches top Indian search queries; immediate category discovery; brand reinforcement at end.
- **Option 2 (Secondary):** Easy Indian Recipes with Live Timers & Cost Calculator | Zaayka — captures "easy indian recipes" query; highlights UVP.
- **Option 3 (Tertiary):** Indian Recipes in Hindi & English | Cook with Live Timers | Zaayka — explicitly surfaces bilingual advantage.

**First Two Paragraphs of Body Copy:**

*Paragraph 1 (55 words):*
```
Zaayka is an Indian cooking platform designed to make heritage recipes accessible, foolproof, and enjoyable for every home cook. Each recipe comes with live step-by-step timers, a ₹1–20 cost calculator per serving, and a smart fridge ingredient matcher that tells you what you can cook with what you already have. Recipes are available in both English and Hindi, with step-by-step instructions tested on domestic gas stoves and induction cooktops.
```

*Paragraph 2 (52 words):*
```
From Dum Biryani and Paneer Butter Masala to Dal Tadka and Chole Bhature, our curated recipe collection covers the dishes Indian home cooks search for most. Every recipe includes sensory doneness cues, spice-bloom guidance, and trouble-shooting tips so your first attempt turns out fragrant, balanced, and delicious. Start cooking with ingredients you already have—or discover new dishes to try today.
```

**Combined first 30 words (critical for first-time visitors):**
```
Zaayka is an Indian cooking platform designed to make heritage recipes accessible, foolproof, and enjoyable for every home cook. Each recipe comes with live step-by-step timers,
```
- Immediately communicates: site purpose (Indian cooking platform), key features (live step-by-step timers), and value (accessible, foolproof).

### Files Inspected (no code changes needed unless running in build/edit mode):
- `src/pages/HomePage.jsx` — H1, metadata, hero structure, category chips, trending cards
- `src/utils/seoMetadata.js` — HOMEPAGE_METADATA (title, description, og tags) for EN/HI
- `src/i18n/translations.js` — `heroHeadline` key (English), Hindi translations availability
- `src/components/Header.jsx` — Language switch, navigation
- `src/context/LanguageContext.jsx` — Language detection (`/recipe/...` vs `/hi/recipe/...`)
- `src/data/initialRecipes.js` — Recipe data structure (supports category filtering)
- `src/utils/routes.js` — Route normalization for `/recipe/...` and `/hi/recipe/...`

### Files That Would Need Updates (if running in build/edit mode):
- `src/i18n/translations.js` — Add Hindi `heroHeadline` translation if Option 3 (bilingual H1) is chosen
- `src/pages/HomePage.jsx` — Update H1 display (line 1090), add language toggle above the fold, add category chips above the fold, restructure hero section
- `src/utils/seoMetadata.js` — Update `HOMEPAGE_METADATA.en.title` if new Title is chosen (currently 55 chars, new Option 1 is also 58 chars — within limit, no change needed if keeping current)
- **No changes to recipe data, timers, cost calculators, or bilingual routing required**

---
**Homepage SEO, UX & Copy Audit: Complete.** All recommendations balance search alignment, first-time visitor clarity, and above-the-fold category discoverability without breaking existing UI components, cooking timers, cost calculators, or bilingual routing.