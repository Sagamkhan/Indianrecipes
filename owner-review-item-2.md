# Owner Review Item 2 — NEEDS OWNER INPUT

- **Page URL:** https://www.zaayka.in/hi/recipe/aloo-gobhi-matar (`slug: aloo-gobhi-matar`)
- **Status:** NEEDS OWNER INPUT (no source code, recipe data, or URL files were modified)

## 1. File Path and Line Numbers Found
- **Shared Hindi Kitchen Mistakes (`RECIPE_HI_MISTAKES[2]`):** `src/data/recipeI18n.js`, lines `127–128` (assigned to every recipe in `getLocalizedRecipe` at `line 859`, and rendered by `src/pages/RecipeDetailPage.jsx` at `line 799` under *3 Critical Kitchen Mistakes to Avoid* — NOT in cooking Step 3).
- **Actual Cooking Step 3 & Step 6 of `aloo-gobhi-matar`:** `src/data/initialRecipes.js`, lines `1457–1469` (Step 3: Tomato Masala) and lines `1498–1510` (Step 6: 2-minute covered rest).
- **Times (`src/data/initialRecipes.js:1393–1395`):** `prep_time_mins: 10`, `cook_time_mins: 25`, `cook_time_display: '25 min'` (total 35 min).

## 2. Original Step Title and Body (Exact)
- **Actual text stored in `src/data/recipeI18n.js` (`lines 127–128`):**
  - Title (`line 127`): `3. गैस बंद करने के बाद रेस्टिंग समय (दम) जरूर दें`
  - Body (`line 128`): `सब्जी या बिरयानी बनते ही तुरंत ढक्कन न खोलें। गैस बंद करने के बाद 8-10 मिनट तक ढककर रखने से मसालों की खुशबू पूरी डिश में एकसार बैठ जाती है।`
- **Prompt screenshot-OCR text (0 exact matches in repo):**
  - `"सब्जी या बिरयानी, तुरंत टमाटर न पकाये। गैस बंद करने के बाद 8-10 मिनट तक बादकर रिज़र्व से लेकर पूरी डिश में एकसार बैठ जाता है।"`
  - *(Note: `"तुरंत टमाटर न पकाये"` and `"बादकर रिज़र्व से लेकर"` do not exist in the codebase; they appear to be OCR misreads of `"बनते ही तुरंत ढक्कन न खोलें"` and `"ढककर रखने से मसालों की खुशबू"`.)*

## 3. English Version (Exact)
- **Shared English `kitchenMistakes[2]` (`src/data/recipeI18n.js:869–871`):**
  - Title: `3. The Essential Resting Phase`
  - Body: `Resist lifting the lid or serving the second heat turns off. Giving the dish 8–10 minutes to rest allows proteins to tenderize and rich spice oils to settle smoothly.`
- **Actual Cooking Step 3 of `aloo-gobhi-matar` (`src/data/initialRecipes.js:1458–1463`):**
  - Title: `Cook Ginger-Garlic & Tomato Masala`
  - Body: `Add freshly crushed ginger-garlic paste and slit green chilies. Sauté for 1 minute until fragrant. Add chopped tomatoes, turmeric, coriander powder, Kashmiri chili powder, and salt. Cook until tomatoes break down completely and oil droplets separate from the masala base.`
- **Actual Cooking Step 6 resting time (`src/data/initialRecipes.js:1504`):**
  - `Uncover the kadai. Crush roasted kasuri methi between your palms over the sabzi. Sprinkle garam masala and squeeze fresh lemon juice. Turn off heat, garnish with fresh chopped coriander, and let rest covered for 2 minutes before serving.`

## 4. Other Pages Where the Same Sentence Appears (List Only — Not Changed)
Because `src/data/recipeI18n.js` (`line 859`) assigns the shared `RECIPE_HI_MISTAKES` array to every Hindi recipe page rendered via `src/pages/RecipeDetailPage.jsx:799`, the exact same sentence (`src/data/recipeI18n.js:127–128`) appears on **all 74 Hindi recipe pages**, including:

| File Path | Recipe Name / Scope | Line |
|---|---|---|
| `src/data/recipeI18n.js` | Shared `RECIPE_HI_MISTAKES[2]` rendered across all 74 `/hi/recipe/:slug` pages (`hyderabadi-dum-biryani`, `butter-chicken`, `paneer-butter-masala`, `veg-pulao`, `crispy-samosa`, `kaju-katli`, `besan-ladoo`, `mawa-gujiya`, `curd-rice`, `chole-bhature`, `aloo-gobhi-matar`, `matar-paneer`, `palak-paneer`, `bhindi-do-pyaza`, `baingan-bharta`, and all other 59 recipes in `src/data/initialRecipes.js`) | `127–128` (applied at `859`) |

## 5. Question for Owner
Is the tomato rule and the 8-10 minute rest time correct for this dry sabzi? What is the correct Hindi text?
