/**
 * Comprehensive Recipe Topic Cluster Category Mapping
 * File: src/utils/recipeCategoryMap.js
 */

export function getRecipeCategoryInfo(recipe, lang = 'en') {
  const isHi = lang === 'hi';
  const slug = (typeof recipe === 'string' ? recipe : (recipe?.slug || recipe?.id || '')).toLowerCase();

  // 1. Paneer topic cluster
  if (slug.includes('paneer') || slug.includes('kofta')) {
    return {
      slug: 'paneer-recipes',
      name: isHi ? 'पनीर रेसिपीज़' : 'Paneer Recipes',
      url: isHi ? '/hi/category/paneer-recipes' : '/category/paneer-recipes'
    };
  }

  // 2. Dal & Lentils topic cluster
  if (slug.includes('dal') || slug === 'chole-bhature' || slug.includes('kachori') || slug.includes('rajma')) {
    return {
      slug: 'dal-lentil-recipes',
      name: isHi ? 'दाल एवं तड़का रेसिपीज़' : 'Dal & Lentil Recipes',
      url: isHi ? '/hi/category/dal-lentil-recipes' : '/category/dal-lentil-recipes'
    };
  }

  // 3. Street Food & Chaat topic cluster
  if (
    slug.includes('samosa') || 
    slug.includes('maggi') || 
    slug.includes('tikki') || 
    slug.includes('momos') || 
    slug.includes('uttapam') || 
    slug.includes('cheela') ||
    slug.includes('chaat') ||
    slug.includes('pakora') ||
    slug.includes('kathi-roll') ||
    slug.includes('poha') ||
    slug.includes('chutney')
  ) {
    return {
      slug: 'street-food-chaat',
      name: isHi ? 'स्ट्रीट फूड एवं चाट' : 'Street Food & Chaat',
      url: isHi ? '/hi/category/street-food-chaat' : '/category/street-food-chaat'
    };
  }

  // 4. Vrat & Fasting / Festive Sweets topic cluster
  if (
    slug.includes('ladoo') || 
    slug.includes('katli') || 
    slug.includes('gujiya') || 
    slug.includes('kheer') || 
    slug.includes('phirni') ||
    slug.includes('sabudana') ||
    slug.includes('kuttu') ||
    slug.includes('samak')
  ) {
    return {
      slug: 'vrat-fasting-recipes',
      name: isHi ? 'व्रत एवं फलाहारी रेसिपीज़' : 'Vrat & Fasting Recipes',
      url: isHi ? '/hi/category/vrat-fasting-recipes' : '/category/vrat-fasting-recipes'
    };
  }

  // 5. Biryani & Rice Dishes topic cluster
  if (slug.includes('biryani') || slug.includes('pulao') || slug.includes('curd-rice') || slug.includes('jeera-rice') || slug.includes('rice')) {
    return {
      slug: 'biryani-rice-dishes-recipes',
      name: isHi ? 'शाही बिरयानी एवं पुलाव' : 'Biryani & Rice Dishes',
      url: isHi ? '/hi/category/biryani-rice-dishes-recipes' : '/category/biryani-rice-dishes-recipes'
    };
  }

  // 6. Mughlai Meat & Rich Curries topic cluster
  if (slug.includes('chicken') || slug.includes('mutton') || slug.includes('sheer-khurma')) {
    return {
      slug: 'mughlai-recipes',
      name: isHi ? 'शाही मुगलई व्यंजन' : 'Mughlai Feasts',
      url: isHi ? '/hi/category/mughlai-recipes' : '/category/mughlai-recipes'
    };
  }

  // 7. Homestyle Sabzi topic cluster
  return {
    slug: 'dal-sabzi-recipes',
    name: isHi ? 'सब्जी एवं दाल' : 'Homestyle Sabzi',
    url: isHi ? '/hi/category/dal-sabzi-recipes' : '/category/dal-sabzi-recipes'
  };
}

function getMainIngredientTags(recipe) {
  const tags = new Set();
  if (!recipe) return [];
  const slug = (recipe.slug || recipe.id || '').toLowerCase();
  const title = (recipe.title || '').toLowerCase();
  const ingText = Array.isArray(recipe.ingredients)
    ? recipe.ingredients.map(i => ((i.name || i.name_en || i.name_hi || '') + '')).join(' ').toLowerCase()
    : '';
  const blob = `${slug} ${title} ${ingText}`;

  if (/\bpaneer\b/.test(blob)) tags.add('paneer');
  if (/\bchicken\b/.test(blob)) tags.add('chicken');
  if (/\bmutton\b|\blamb\b/.test(blob)) tags.add('mutton');
  if (/\begg\b|\banda\b|\bande\b/.test(blob)) tags.add('egg');
  if (/\bbasmati\b|\brice\b|\bpulao\b|\bbiryani\b|\bjeera rice\b|\bcurd rice\b|\bthayir\b/.test(blob)) tags.add('rice');
  if (/\bdal\b|\blentil\b|\bmasoor\b|\btoor\b|\bmoong\b|\burad\b|\bchana\b|\bchole\b|\bkabuli\b|\brajma\b/.test(blob)) tags.add('dal');
  if (/\bbesan\b|gram flour\b|chickpea flour\b/.test(blob)) tags.add('besan');
  if (/\bpotato\b|\baloo\b/.test(blob)) tags.add('potato');
  if (/\bcauliflower\b|\bgobi\b/.test(blob)) tags.add('gobi');
  if (/\bpeas\b|\bmatar\b/.test(blob)) tags.add('matar');
  if (/\bspinach\b|\bpalak\b/.test(blob)) tags.add('palak');
  return Array.from(tags);
}

/**
 * Curated high-relevance topic cluster mappings for all recipes
 */
const SIBLING_CLUSTER_MAP = {
  'bhindi-do-pyaza': ['aloo-gobhi-matar', 'mix-veg-sabzi', 'baingan-bharta', 'bhandare-wali-aloo-tamatar-sabzi-cooker'],
  'aloo-gobhi-matar': ['bhindi-do-pyaza', 'mix-veg-sabzi', 'baingan-bharta', 'bhandare-wali-aloo-tamatar-sabzi-cooker'],
  'mix-veg-sabzi': ['aloo-gobhi-matar', 'bhindi-do-pyaza', 'baingan-bharta', 'paneer-butter-masala'],
  'baingan-bharta': ['aloo-gobhi-matar', 'bhindi-do-pyaza', 'mix-veg-sabzi', 'dhaba-style-yellow-dal-tadka-15-mins'],
  'bhandare-wali-aloo-tamatar-sabzi-cooker': ['halwai-style-crispy-khasta-moong-dal-kachori', 'aloo-gobhi-matar', 'bhindi-do-pyaza', 'sabudana-khichdi-navratri-vrat'],
  'sabudana-khichdi-navratri-vrat': ['indori-kanda-poha-10-min-breakfast', 'instant-suji-rava-uttapam-without-curd', 'bhandare-wali-aloo-tamatar-sabzi-cooker', '10-minute-paneer-stuffed-besan-cheela'],
  'indori-kanda-poha-10-min-breakfast': ['sabudana-khichdi-navratri-vrat', 'instant-suji-rava-uttapam-without-curd', '10-minute-paneer-stuffed-besan-cheela', 'bhandare-wali-aloo-tamatar-sabzi-cooker'],
  'instant-suji-rava-uttapam-without-curd': ['indori-kanda-poha-10-min-breakfast', '10-minute-paneer-stuffed-besan-cheela', 'sabudana-khichdi-navratri-vrat', 'curd-rice'],
  '10-minute-paneer-stuffed-besan-cheela': ['indori-kanda-poha-10-min-breakfast', 'instant-suji-rava-uttapam-without-curd', 'sabudana-khichdi-navratri-vrat', 'paneer-butter-masala'],
  'paneer-butter-masala': ['matar-paneer', 'palak-paneer', 'bhindi-do-pyaza', 'aloo-gobhi-matar'],
  'matar-paneer': ['paneer-butter-masala', 'palak-paneer', 'malai-kofta-curry', 'aloo-gobhi-matar'],
  'palak-paneer': ['paneer-butter-masala', 'matar-paneer', 'malai-kofta-curry', 'dhaba-style-yellow-dal-tadka-15-mins'],
  'bina-oven-tandoori-paneer-tikka-on-tawa': ['paneer-butter-masala', 'tikka-dum-biryani', 'delhi-style-crispy-aloo-tikki-chaat', 'palak-paneer'],
  'malai-kofta-curry': ['paneer-butter-masala', 'palak-paneer', 'matar-paneer', 'restaurant-style-jeera-rice-fluffy'],
  'restaurant-style-dal-makhani-cooker': ['dhaba-style-rajma-chawal-cooker', 'dhaba-style-yellow-dal-tadka-15-mins', 'restaurant-style-jeera-rice-fluffy', 'paneer-butter-masala'],
  'dhaba-style-rajma-chawal-cooker': ['restaurant-style-dal-makhani-cooker', 'dhaba-style-yellow-dal-tadka-15-mins', 'restaurant-style-jeera-rice-fluffy', 'chole-bhature'],
  'dhaba-style-yellow-dal-tadka-15-mins': ['restaurant-style-dal-makhani-cooker', 'dhaba-style-rajma-chawal-cooker', 'restaurant-style-jeera-rice-fluffy', 'aloo-gobhi-matar'],
  'chole-bhature': ['halwai-style-crispy-khasta-moong-dal-kachori', 'crispy-samosa', 'delhi-style-crispy-aloo-tikki-chaat', 'imli-ki-chutney'],
  'hyderabadi-dum-biryani': ['royal-shahi-pulao', 'tikka-dum-biryani', 'veg-pulao', 'butter-chicken'],
  'royal-shahi-pulao': ['tikka-dum-biryani', 'hyderabadi-dum-biryani', 'veg-pulao', 'paneer-butter-masala'],
  'tikka-dum-biryani': ['hyderabadi-dum-biryani', 'royal-shahi-pulao', 'malai-kofta-curry', 'bina-oven-tandoori-paneer-tikka-on-tawa'],
  'veg-pulao': ['royal-shahi-pulao', 'tikka-dum-biryani', 'curd-rice', 'mumbai-street-style-tawa-pulao-leftover-rice'],
  'restaurant-style-jeera-rice-fluffy': ['restaurant-style-dal-makhani-cooker', 'dhaba-style-rajma-chawal-cooker', 'dhaba-style-yellow-dal-tadka-15-mins', 'veg-pulao'],
  'mumbai-street-style-tawa-pulao-leftover-rice': ['veg-pulao', 'delhi-style-crispy-aloo-tikki-chaat', 'street-style-masala-maggi-roasted-peanuts', 'instant-suji-rava-uttapam-without-curd'],
  'crispy-masala-dosa': ['instant-suji-rava-uttapam-without-curd', 'curd-rice', 'indori-kanda-poha-10-min-breakfast', 'masala-edamame'],
  'curd-rice': ['instant-suji-rava-uttapam-without-curd', 'veg-pulao', 'restaurant-style-jeera-rice-fluffy', 'indori-kanda-poha-10-min-breakfast'],
  'butter-chicken': ['hyderabadi-dum-biryani', 'paneer-butter-masala', 'restaurant-style-dal-makhani-cooker', 'restaurant-style-jeera-rice-fluffy'],
  'crispy-samosa': ['halwai-style-crispy-khasta-moong-dal-kachori', 'delhi-style-crispy-aloo-tikki-chaat', 'imli-ki-chutney', 'bina-maida-atta-veg-momos-in-kadhai'],
  'delhi-style-crispy-aloo-tikki-chaat': ['crispy-samosa', 'halwai-style-crispy-khasta-moong-dal-kachori', 'imli-ki-chutney', 'bina-oven-tandoori-paneer-tikka-on-tawa'],
  'halwai-style-crispy-khasta-moong-dal-kachori': ['crispy-samosa', 'imli-ki-chutney', 'delhi-style-crispy-aloo-tikki-chaat', 'chole-bhature'],
  'imli-ki-chutney': ['crispy-samosa', 'halwai-style-crispy-khasta-moong-dal-kachori', 'delhi-style-crispy-aloo-tikki-chaat', 'chole-bhature'],
  'street-style-masala-maggi-roasted-peanuts': ['bina-maida-atta-veg-momos-in-kadhai', 'mumbai-street-style-tawa-pulao-leftover-rice', 'delhi-style-crispy-aloo-tikki-chaat', 'crispy-samosa'],
  'bina-maida-atta-veg-momos-in-kadhai': ['street-style-masala-maggi-roasted-peanuts', 'crispy-samosa', 'delhi-style-crispy-aloo-tikki-chaat', 'bina-oven-tandoori-paneer-tikka-on-tawa'],
  'kaju-katli': ['besan-ladoo', 'mawa-gujiya', 'sabudana-khichdi-navratri-vrat', 'restaurant-style-jeera-rice-fluffy'],
  'besan-ladoo': ['kaju-katli', 'mawa-gujiya', 'sabudana-khichdi-navratri-vrat', 'halwai-style-crispy-khasta-moong-dal-kachori'],
  'mawa-gujiya': ['kaju-katli', 'besan-ladoo', 'sabudana-khichdi-navratri-vrat', 'halwai-style-crispy-khasta-moong-dal-kachori']
};

/**
 * Returns related recipes: curated first, then same category, then shared main ingredients, then fill.
 * Shows 3–5 related recipes (default 4).
 */
export function getRelatedRecipes(currentRecipe, allRecipes = [], limit = 4) {
  const maxN = Math.max(3, Math.min(5, Number(limit) || 4));
  if (!currentRecipe || !Array.isArray(allRecipes) || allRecipes.length === 0) return [];

  const currentSlug = (typeof currentRecipe === 'string' ? currentRecipe : (currentRecipe.slug || currentRecipe.id || '')).toLowerCase();
  const currentKey = currentRecipe.slug || currentRecipe.id || currentSlug;
  const currentCategory = getRecipeCategoryInfo(currentRecipe).slug;
  const currentTags = new Set(getMainIngredientTags(currentRecipe));

  const result = [];
  const addedSlugs = new Set([currentSlug, currentKey]);

  // 1. Curated cluster
  const curatedSlugs = SIBLING_CLUSTER_MAP[currentSlug] || [];
  for (const s of curatedSlugs) {
    if (result.length >= maxN) break;
    const match = allRecipes.find(r => (r.slug || r.id) === s);
    if (match && !addedSlugs.has(match.slug || match.id)) {
      result.push(match);
      addedSlugs.add(match.slug || match.id);
    }
  }

  // 2. Same topic cluster category
  if (result.length < maxN) {
    for (const r of allRecipes) {
      if (!r || typeof r !== 'object') continue;
      if (result.length >= maxN) break;
      const rKey = r.slug || r.id;
      if (!rKey) continue;
      if (addedSlugs.has(rKey)) continue;
      if (getRecipeCategoryInfo(r).slug === currentCategory) {
        result.push(r);
        addedSlugs.add(rKey);
      }
    }
  }

  // 3. Shared main ingredient (then by cuisine/label as soft tie-break inside loop)
  if (result.length < maxN) {
    const candidates = [];
    for (const r of allRecipes) {
      if (!r || typeof r !== 'object') continue;
      const rKey = r.slug || r.id;
      if (!rKey || addedSlugs.has(rKey)) continue;
      const rTags = getMainIngredientTags(r);
      const shared = rTags.some(t => currentTags.has(t));
      if (shared) {
        candidates.push({ r, rKey, score: (r.category_label === currentRecipe.category_label ? 1 : 0) + (r.cuisine_region === currentRecipe.cuisine_region ? 1 : 0) });
      }
    }
    candidates.sort((a, b) => b.score - a.score);
    for (const c of candidates) {
      if (result.length >= maxN) break;
      result.push(c.r);
      addedSlugs.add(c.rKey);
    }
  }

  // 4. Fill from same cuisine/label if still short
  if (result.length < maxN) {
    for (const r of allRecipes) {
      if (result.length >= maxN) break;
      const rKey = r.slug || r.id;
      if (!rKey || addedSlugs.has(rKey)) continue;
      if (r.category_label === currentRecipe.category_label || r.cuisine_region === currentRecipe.cuisine_region) {
        result.push(r);
        addedSlugs.add(rKey);
      }
    }
  }

  // 5. Fill any
  if (result.length < maxN) {
    for (const r of allRecipes) {
      if (result.length >= maxN) break;
      const rKey = r.slug || r.id;
      if (!addedSlugs.has(rKey)) {
        result.push(r);
        addedSlugs.add(rKey);
      }
    }
  }

  return result;
}
