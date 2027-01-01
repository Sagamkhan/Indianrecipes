/**
 * Comprehensive Recipe Topic Cluster Category Mapping
 * File: src/utils/recipeCategoryMap.js
 * 
 * Maps every recipe slug cleanly to its parent Topic Cluster:
 * - /category/paneer-recipes
 * - /category/dal-lentil-recipes
 * - /category/street-food-chaat
 * - /category/vrat-fasting-recipes
 * - /category/biryani-rice-dishes-recipes
 * - /category/mughlai-recipes
 * - /category/dal-sabzi-recipes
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
  if (slug.includes('dal') || slug.includes('sambar') ||
    slug.includes('rasam') || slug === 'chole-bhature' || slug.includes('kachori') || slug.includes('rajma')) {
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
    slug.includes('paratha') ||
    slug.includes('pani-puri') ||
    slug.includes('upma') ||
    slug.includes('thepla') ||
    slug.includes('chutney') ||
    slug.includes('sev-puri') ||
    slug.includes('chai')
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
    slug.includes('shrikhand') ||
    slug.includes('rasgulla') ||
    slug.includes('jalebi') ||
    slug.includes('puran-poli') ||
    slug.includes('payasam') ||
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

  // 4b. Mithai & Sweets topic cluster
  if (slug.includes('halwa') || slug.includes('barfi') || slug.includes('malai') || slug.includes('mysore') || slug.includes('jamun') || slug.includes('mathri') || slug.includes('khurma') || slug.includes('thandai') || slug.includes('modak')) {
    return {
      slug: 'mithai-sweets-recipes',
      name: isHi ? 'मिठाई और स्वीट्स' : 'Mithai & Sweets',
      url: isHi ? '/hi/category/mithai-sweets-recipes' : '/category/mithai-sweets-recipes'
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

  // 5b. Non-Veg Curries topic cluster (biryani stays in branch 5 above)
  const dietaryType = (typeof recipe === 'object' && recipe?.dietary_type) || '';
  if (dietaryType === 'non_veg') {
    return {
      slug: 'non-veg-curries-recipes',
      name: isHi ? 'नॉन-वेज करी एवं कबाब' : 'Non-Veg Curries',
      url: isHi ? '/hi/category/non-veg-curries-recipes' : '/category/non-veg-curries-recipes'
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
    name: isHi ? 'सब्ज़ी और दाल' : 'Homestyle Sabzi',
    url: isHi ? '/hi/category/dal-sabzi-recipes' : '/category/dal-sabzi-recipes'
  };
}

/**
 * Curated high-relevance topic cluster mappings for all recipes
 */
const SIBLING_CLUSTER_MAP = {
  // Sabzi cluster
  'bhindi-do-pyaza': ['aloo-gobhi-matar', 'mix-veg-sabzi', 'baingan-bharta', 'bhandare-wali-aloo-tamatar-sabzi-cooker'],
  'aloo-gobhi-matar': ['bhindi-do-pyaza', 'mix-veg-sabzi', 'baingan-bharta', 'bhandare-wali-aloo-tamatar-sabzi-cooker'],
  'mix-veg-sabzi': ['aloo-gobhi-matar', 'bhindi-do-pyaza', 'baingan-bharta', 'paneer-butter-masala'],
  'baingan-bharta': ['aloo-gobhi-matar', 'bhindi-do-pyaza', 'mix-veg-sabzi', 'dhaba-style-yellow-dal-tadka-15-mins'],
  'bhandare-wali-aloo-tamatar-sabzi-cooker': ['halwai-style-crispy-khasta-moong-dal-kachori', 'aloo-gobhi-matar', 'bhindi-do-pyaza', 'sabudana-khichdi-navratri-vrat'],

  // Vrat / Breakfast cluster
  'sabudana-khichdi-navratri-vrat': ['indori-kanda-poha-10-min-breakfast', 'instant-suji-rava-uttapam-without-curd', 'bhandare-wali-aloo-tamatar-sabzi-cooker', '10-minute-paneer-stuffed-besan-cheela'],
  'indori-kanda-poha-10-min-breakfast': ['sabudana-khichdi-navratri-vrat', 'instant-suji-rava-uttapam-without-curd', '10-minute-paneer-stuffed-besan-cheela', 'bhandare-wali-aloo-tamatar-sabzi-cooker'],
  'instant-suji-rava-uttapam-without-curd': ['indori-kanda-poha-10-min-breakfast', '10-minute-paneer-stuffed-besan-cheela', 'sabudana-khichdi-navratri-vrat', 'curd-rice'],
  '10-minute-paneer-stuffed-besan-cheela': ['indori-kanda-poha-10-min-breakfast', 'instant-suji-rava-uttapam-without-curd', 'sabudana-khichdi-navratri-vrat', 'paneer-butter-masala'],

  // Paneer cluster
  'paneer-butter-masala': ['matar-paneer', 'palak-paneer', 'bhindi-do-pyaza', 'aloo-gobhi-matar'],
  'matar-paneer': ['paneer-butter-masala', 'palak-paneer', 'malai-kofta-curry', 'aloo-gobhi-matar'],
  'palak-paneer': ['paneer-butter-masala', 'matar-paneer', 'malai-kofta-curry', 'dhaba-style-yellow-dal-tadka-15-mins'],
  'bina-oven-tandoori-paneer-tikka-on-tawa': ['paneer-butter-masala', 'tikka-dum-biryani', 'delhi-style-crispy-aloo-tikki-chaat', 'palak-paneer'],
  'malai-kofta-curry': ['paneer-butter-masala', 'palak-paneer', 'matar-paneer', 'restaurant-style-jeera-rice-fluffy'],

  // Dals & Curries cluster
  'restaurant-style-dal-makhani-cooker': ['dhaba-style-rajma-chawal-cooker', 'dhaba-style-yellow-dal-tadka-15-mins', 'restaurant-style-jeera-rice-fluffy', 'paneer-butter-masala'],
  'dhaba-style-rajma-chawal-cooker': ['restaurant-style-dal-makhani-cooker', 'dhaba-style-yellow-dal-tadka-15-mins', 'restaurant-style-jeera-rice-fluffy', 'chole-bhature'],
  'dhaba-style-yellow-dal-tadka-15-mins': ['restaurant-style-dal-makhani-cooker', 'dhaba-style-rajma-chawal-cooker', 'restaurant-style-jeera-rice-fluffy', 'aloo-gobhi-matar'],
  'chole-bhature': ['halwai-style-crispy-khasta-moong-dal-kachori', 'crispy-samosa', 'delhi-style-crispy-aloo-tikki-chaat', 'imli-ki-chutney'],

  // Rice & Biryani cluster
  'hyderabadi-dum-biryani': ['royal-shahi-pulao', 'tikka-dum-biryani', 'veg-pulao', 'butter-chicken'],
  'royal-shahi-pulao': ['tikka-dum-biryani', 'hyderabadi-dum-biryani', 'veg-pulao', 'paneer-butter-masala'],
  'tikka-dum-biryani': ['hyderabadi-dum-biryani', 'royal-shahi-pulao', 'malai-kofta-curry', 'bina-oven-tandoori-paneer-tikka-on-tawa'],
  'veg-pulao': ['royal-shahi-pulao', 'tikka-dum-biryani', 'curd-rice', 'mumbai-street-style-tawa-pulao-leftover-rice'],
  'restaurant-style-jeera-rice-fluffy': ['restaurant-style-dal-makhani-cooker', 'dhaba-style-rajma-chawal-cooker', 'dhaba-style-yellow-dal-tadka-15-mins', 'veg-pulao'],
  'mumbai-street-style-tawa-pulao-leftover-rice': ['veg-pulao', 'delhi-style-crispy-aloo-tikki-chaat', 'street-style-masala-maggi-roasted-peanuts', 'instant-suji-rava-uttapam-without-curd'],
  'homestyle-vegetable-sambar': ['crispy-masala-dosa', 'instant-suji-rava-uttapam-without-curd', 'curd-rice', 'masoor-dal-tadka'],
  'punjabi-aloo-paratha': ['bhandare-wali-aloo-tamatar-sabzi-cooker', '10-minute-paneer-stuffed-besan-cheela', 'indori-kanda-poha-10-min-breakfast', 'instant-suji-rava-uttapam-without-curd'],
  'delhi-style-pani-puri': ['delhi-style-crispy-aloo-tikki-chaat', 'crispy-samosa', 'dahi-bhalla', 'instant-suji-rava-uttapam-without-curd'],
  'homestyle-pepper-rasam': ['homestyle-vegetable-sambar', 'curd-rice', 'masoor-dal-tadka', 'instant-suji-rava-uttapam-without-curd'],
  'homestyle-rava-upma': ['indori-kanda-poha-10-min-breakfast', 'instant-suji-rava-uttapam-without-curd', '10-minute-paneer-stuffed-besan-cheela', 'punjabi-aloo-paratha'],
  'gujarati-methi-thepla': ['gujarati-khaman-dhokla', 'indori-kanda-poha-10-min-breakfast', 'punjabi-aloo-paratha', 'halwai-style-crispy-khasta-moong-dal-kachori'],
  'maharashtrian-kesar-shrikhand': ['kesari-phirni', 'gulab-jamun', 'malai-barfi', 'kesari-thandai'],
  'bengali-rasgulla': ['gulab-jamun', 'maharashtrian-kesar-shrikhand', 'malai-barfi', 'kesari-phirni'],
  'homestyle-jalebi': ['bengali-rasgulla', 'gulab-jamun', 'maharashtrian-kesar-shrikhand', 'malai-barfi'],
  'maharashtrian-puran-poli': ['maharashtrian-kesar-shrikhand', 'gujarati-methi-thepla', 'punjabi-aloo-paratha', 'ukadiche-modak'],
  'mumbai-style-sev-puri': ['delhi-style-pani-puri', 'delhi-style-crispy-aloo-tikki-chaat', 'crispy-samosa', 'dahi-bhalla'],
  'kerala-style-payasam': ['seviyan-kheer', 'kesari-phirni', 'sheer-khurma', 'bengali-rasgulla'],
  'crispy-masala-dosa': ['instant-suji-rava-uttapam-without-curd', 'curd-rice', 'indori-kanda-poha-10-min-breakfast', 'masala-edamame'],
  'curd-rice': ['instant-suji-rava-uttapam-without-curd', 'veg-pulao', 'restaurant-style-jeera-rice-fluffy', 'indori-kanda-poha-10-min-breakfast'],

  // Royal Mughlai
  'butter-chicken': ['hyderabadi-dum-biryani', 'paneer-butter-masala', 'restaurant-style-dal-makhani-cooker', 'restaurant-style-jeera-rice-fluffy'],

  // Street Food & Chaat
  'crispy-samosa': ['halwai-style-crispy-khasta-moong-dal-kachori', 'delhi-style-crispy-aloo-tikki-chaat', 'imli-ki-chutney', 'bina-maida-atta-veg-momos-in-kadhai'],
  'delhi-style-crispy-aloo-tikki-chaat': ['crispy-samosa', 'halwai-style-crispy-khasta-moong-dal-kachori', 'imli-ki-chutney', 'bina-oven-tandoori-paneer-tikka-on-tawa'],
  'halwai-style-crispy-khasta-moong-dal-kachori': ['crispy-samosa', 'imli-ki-chutney', 'delhi-style-crispy-aloo-tikki-chaat', 'chole-bhature'],
  'imli-ki-chutney': ['crispy-samosa', 'halwai-style-crispy-khasta-moong-dal-kachori', 'delhi-style-crispy-aloo-tikki-chaat', 'chole-bhature'],
  'street-style-masala-maggi-roasted-peanuts': ['bina-maida-atta-veg-momos-in-kadhai', 'mumbai-street-style-tawa-pulao-leftover-rice', 'delhi-style-crispy-aloo-tikki-chaat', 'crispy-samosa'],
  'bina-maida-atta-veg-momos-in-kadhai': ['street-style-masala-maggi-roasted-peanuts', 'crispy-samosa', 'delhi-style-crispy-aloo-tikki-chaat', 'bina-oven-tandoori-paneer-tikka-on-tawa'],

  // Mithai & Sweets
  'kaju-katli': ['besan-ladoo', 'mawa-gujiya', 'sabudana-khichdi-navratri-vrat', 'restaurant-style-jeera-rice-fluffy'],
  'besan-ladoo': ['kaju-katli', 'mawa-gujiya', 'sabudana-khichdi-navratri-vrat', 'halwai-style-crispy-khasta-moong-dal-kachori'],
  'mawa-gujiya': ['kaju-katli', 'besan-ladoo', 'sabudana-khichdi-navratri-vrat', 'halwai-style-crispy-khasta-moong-dal-kachori'],

  // Trending Winter, Festive & Comfort Clusters
  'gajar-ka-halwa-recipe': ['chawal-ki-kheer-recipe', 'gulab-jamun', 'til-gud-ladoo-recipe', 'malai-barfi'],
  'sarson-ka-saag-makki-roti': ['dhaba-style-yellow-dal-tadka-15-mins', 'punjabi-aloo-paratha', 'garlic-butter-naan-tawa', 'kadai-paneer-recipe'],
  'til-gud-ladoo-recipe': ['besan-ladoo', 'gajar-ka-halwa-recipe', 'chawal-ki-kheer-recipe', 'kaju-katli'],
  'kadai-paneer-recipe': ['paneer-butter-masala', 'matar-paneer', 'palak-paneer', 'garlic-butter-naan-tawa'],
  'indian-masala-chai-recipe': ['crispy-samosa', 'indori-kanda-poha-10-min-breakfast', 'punjabi-aloo-paratha', 'til-gud-ladoo-recipe'],
  'garlic-butter-naan-tawa': ['kadai-paneer-recipe', 'paneer-butter-masala', 'butter-chicken', 'restaurant-style-dal-makhani-cooker'],
  'soft-idli-coconut-chutney': ['crispy-masala-dosa', 'homestyle-vegetable-sambar', 'homestyle-pepper-rasam', 'instant-suji-rava-uttapam-without-curd'],
  'tandoori-chicken-without-oven': ['butter-chicken', 'garlic-butter-naan-tawa', 'hyderabadi-dum-biryani', 'bina-oven-tandoori-paneer-tikka-on-tawa'],
  'chawal-ki-kheer-recipe': ['gajar-ka-halwa-recipe', 'kesari-phirni', 'seviyan-kheer', 'kerala-style-payasam'],
  'masala-moong-dal-khichdi': ['dhaba-style-yellow-dal-tadka-15-mins', 'curd-rice', 'veg-pulao', 'sabudana-khichdi-navratri-vrat']
};

/**
 * Returns dynamic related sibling recipes prioritizing curated clusters and categories
 */
export function getRelatedRecipes(currentRecipe, allRecipes = [], limit = 4) {
  if (!currentRecipe || !Array.isArray(allRecipes) || allRecipes.length === 0) return [];

  const currentSlug = (typeof currentRecipe === 'string' ? currentRecipe : (currentRecipe.slug || currentRecipe.id || '')).toLowerCase();
  const currentKey = currentRecipe.slug || currentRecipe.id || currentSlug;
  const currentCategory = getRecipeCategoryInfo(currentRecipe).slug;

  const result = [];
  const addedSlugs = new Set([currentSlug, currentKey]);

  // 1. Pick from curated cluster map
  const curatedSlugs = SIBLING_CLUSTER_MAP[currentSlug] || [];
  for (const s of curatedSlugs) {
    if (result.length >= limit) break;
    const match = allRecipes.find(r => (r.slug || r.id) === s);
    if (match && !addedSlugs.has(match.slug || match.id)) {
      result.push(match);
      addedSlugs.add(match.slug || match.id);
    }
  }

  // 2. Pick from same topic cluster category
  if (result.length < limit) {
    for (const r of allRecipes) {
      if (!r || typeof r !== 'object') continue;
      if (result.length >= limit) break;
      const rKey = r.slug || r.id;
      if (!rKey) continue;
      if (!addedSlugs.has(rKey) && getRecipeCategoryInfo(r).slug === currentCategory) {
        result.push(r);
        addedSlugs.add(rKey);
      }
    }
  }

  // 3. Pick from same cuisine region or category label
  if (result.length < limit) {
    for (const r of allRecipes) {
      if (!r || typeof r !== 'object') continue;
      if (result.length >= limit) break;
      const rKey = r.slug || r.id;
      if (!rKey) continue;
      if (!addedSlugs.has(rKey) && (r.category_label === currentRecipe.category_label || r.cuisine_region === currentRecipe.cuisine_region)) {
        result.push(r);
        addedSlugs.add(rKey);
      }
    }
  }

  // 4. Fill remaining with any distinct recipes
  if (result.length < limit) {
    for (const r of allRecipes) {
      if (result.length >= limit) break;
      const rKey = r.slug || r.id;
      if (!addedSlugs.has(rKey)) {
        result.push(r);
        addedSlugs.add(rKey);
      }
    }
  }

  return result.slice(0, limit);
}
