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
  if (slug.includes('paneer')) {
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
    slug.includes('poha')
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
