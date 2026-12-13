# Owner Review Item 1 — NEEDS OWNER INPUT

- **Page URL:** https://www.zaayka.in/hi/recipe/aloo-gobhi-matar (slug: `aloo-gobhi-matar`)
- **Status:** NEEDS OWNER INPUT (no source code, recipe, or URL files were modified)

## 1. Search Result for Prompt-Quoted Garbled Text
Searching the repository (`src/`, `public/`, `dist/`) and checking the live page (`https://www.zaayka.in/hi/recipe/aloo-gobhi-matar`) for `"क्राम गम पन"`, `"फमा से साधा"`, and `"आंका जाता"` returned **0 matches**.

The text quoted in the task prompt (`"फमा से साधा ठंडा दही या क्राम गम पन से वह मोटा होता है। दही का हमेशा कमरे के तापमान पर अच्छी तरह से फेंटकर बनाकर आंका जाता है - थोड़ा-थोड़ा पक्के।"`) appears to be a screenshot OCR misreading of the valid Hindi sentence below.

## 2. Exact Source Location & Text Found
- **File path:** `src/data/recipeI18n.js`
- **Line numbers:** `122–125` (`RECIPE_HI_MISTAKES[1]`, rendered globally in `3 Critical Kitchen Mistakes to Avoid` via `src/pages/RecipeDetailPage.jsx:799` — not in Step 2 of cooking instructions)
- **Exact Hindi title (`src/data/recipeI18n.js:123`):**
  `2. दही और मलाई का तापमान ध्यान रखें`
- **Exact Hindi body (`src/data/recipeI18n.js:124`):**
  `फ्रिज से सीधा ठंडा दही या क्रीम गर्म पैन में डालने से वह फट जाता है। दही को हमेशा कमरे के तापमान पर अच्छी तरह फेंटकर धीमी आंच पर थोड़ा-थोड़ा करके मिलाएं।`
- **English counterpart (`src/data/recipeI18n.js:865–866`):**
  `2. Watch Dairy Temperature` — `Pouring cold yogurt, cream, or milk straight from the refrigerator will curdle in a hot pan. Whisk dairy at room temperature, lower the flame, and fold in gradually.`

## 3. Actual Step 2 & Ingredients of `aloo-gobhi-matar`
- **File path:** `src/data/initialRecipes.js` (`lines 1414–1455`)
- **Ingredients:** Potatoes, Cauliflower, Green Peas, Tomatoes, Onion, Ginger-Garlic Paste, Mustard Oil or Desi Ghee, Cumin Seeds, Kashmiri Red Chili & Turmeric Powder, Garam Masala & Kasuri Methi, Fresh Coriander (**no curd/dahi or cream**).
- **Step 2 (`lines 1443–1454`):**
  - `title_hi`: `जीरा तड़काएँ और प्याज़ भूरा करें`
  - `instruction_hi`: `उसी कड़ाही में 1 बड़ा चम्मच तेल डालें। जीरा और 1 तेजपत्ता चटकाएँ। बारीक कटे प्याज़ डालें और मध्यम आंच पर भूनें जब तक हल्के सुनहरे भूरे न हो जाएँ।`

## 4. Question for Owner
- Since `src/data/recipeI18n.js:124` is already clean, grammatical Hindi (`फ्रिज से सीधा ठंडा दही...`) and not garbled, do you want to:
  1. Leave `src/data/recipeI18n.js:124` as is, OR
  2. Replace or hide the global dahi/cream kitchen tip on dairy-free recipes like `aloo-gobhi-matar`?
