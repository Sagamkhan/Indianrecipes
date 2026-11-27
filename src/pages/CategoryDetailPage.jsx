import React from 'react';
import SEOHead from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { getCategoryMetadata } from '../utils/seoMetadata';
import { getCleanRecipeTitle, getCleanRecipeDescription } from '../data/recipeI18n';
import ListingSeoSection from '../components/ListingSeoSection';
import { CATEGORY_DETAIL_SEO } from '../data/listingSeoContent';
import { generateFaqPageJsonLd } from '../utils/schemaGenerator';

const CAT_NAMES_HI = {
  'paneer': 'पनीर रेसिपीज़ (शाही एवं ढाबा स्टाइल)',
  'paneer-curries': 'शाही पनीर करी',
  'paneer-curry': 'शाही पनीर करी',
  'vrat-fasting': 'व्रत एवं फलाहारी रेसिपीज़ (सात्विक)',
  'dal-lentil': 'दाल एवं तड़का रेसिपीज़ (घरेलू एवं ढाबा स्टाइल)',
  'street-food-chaat': 'स्ट्रीट फूड एवं चाट रेसिपीज़',
  'biryani-rice-dishes': 'शाही बिरयानी एवं पुलाव',
  'biryani-rice': 'शाही बिरयानी एवं पुलाव',
  'mithai-sweets': 'पारंपरिक भारतीय मिठाइयाँ',
  'mithai-dessert': 'पारंपरिक भारतीय मिठाइयाँ',
  'dal-sabzi': 'दाल एवं स्वादिष्ट सब्जी',
  'street-food-snacks': 'स्ट्रीट फूड एवं कुरकुरे स्नैक्स',
  'south-indian': 'दक्षिण भारतीय खास पकवान',
  'north-indian': 'उत्तर भारतीय स्वादिष्ट व्यंजन',
  'mughlai': 'शाही मुगलई एवं अवधी दावत',
  'awadhi': 'अवधी पकवान',
  'gujarati': 'गुजराती एवं काठियावाड़ी व्यंजन',
  'maharashtrian': 'महाराष्ट्रीयन पकवान',
  'bengali': 'बंगाली व्यंजन एवं मिठाइयाँ',
  'jain-satvik': 'जैन एवं सात्विक भोजन',
  'chaat': 'चाट एवं स्नैक्स'
};

export default function CategoryDetailPage({ 
  currentRoute, 
  recipes = [], 
  onSelectRecipe, 
  onNavigate 
}) {
  const { currentLang } = useLanguage();
  const isHi = currentLang === 'hi';
  const cleanRoute = (currentRoute || '').replace(/^\/hi/, '');
  const catSlug = cleanRoute.replace('/category/', '').replace(/-recipes$/, '');
  const catName = isHi && CAT_NAMES_HI[catSlug] 
    ? CAT_NAMES_HI[catSlug] 
    : catSlug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const cleanKeyword = catSlug.replace(/-/g, ' ');

  const filtered = recipes.filter(r => {
    const slug = (r.slug || '').toLowerCase();
    const catLabel = (r.category_label || '').toLowerCase();
    const title = (r.title || '').toLowerCase();
    
    if (catSlug === 'paneer') return slug.includes('paneer') || title.includes('paneer');
    if (catSlug === 'vrat-fasting') return slug.includes('ladoo') || slug.includes('katli') || slug.includes('gujiya') || slug.includes('curd-rice') || slug.includes('sabudana') || catLabel.includes('vrat') || catLabel.includes('festival');
    if (catSlug === 'dal-lentil') return slug.includes('dal') || slug.includes('chole') || slug.includes('kachori') || slug.includes('rajma');
    if (catSlug === 'street-food-chaat') return slug.includes('samosa') || slug.includes('maggi') || slug.includes('tikki') || slug.includes('momos') || slug.includes('uttapam') || slug.includes('cheela') || slug.includes('poha');
    
    return catLabel.includes(cleanKeyword) ||
      (r.cuisine_region && r.cuisine_region.toLowerCase().includes(cleanKeyword)) ||
      title.includes(cleanKeyword);
  });
  const displayRecipes = filtered.length > 0 ? filtered : recipes;
  const catMeta = getCategoryMetadata(catSlug, currentLang);
  const canonicalPath = isHi ? `/hi/category/${catSlug}-recipes` : `/category/${catSlug}-recipes`;

  const NORM_CAT_MAP = {
    'paneer': 'paneer-curries',
    'paneer-curries': 'paneer-curries',
    'paneer-curry': 'paneer-curries',
    'vrat-fasting': 'mithai-sweets',
    'dal-lentil': 'dal-sabzi',
    'street-food-chaat': 'street-food-snacks',
    'biryani-rice-dishes': 'biryani-rice-dishes',
    'biryani-rice': 'biryani-rice-dishes',
    'mithai-sweets': 'mithai-sweets',
    'mithai-dessert': 'mithai-sweets',
    'dal-sabzi': 'dal-sabzi',
    'street-food-snacks': 'street-food-snacks',
    'south-indian': 'south-indian',
    'north-indian': 'north-indian',
    'mughlai': 'mughlai',
    'awadhi': 'mughlai'
  };
  const normalizedCatKey = NORM_CAT_MAP[catSlug] || catSlug;
  const rawSeo = CATEGORY_DETAIL_SEO[normalizedCatKey];
  const seoData = rawSeo ? (isHi ? rawSeo.hi : rawSeo.en) : null;

  return (
    <div className="space-y-6">
      <SEOHead
        title={catMeta.title}
        description={catMeta.description}
        canonical={canonicalPath}
        ogImage={displayRecipes[0]?.image_url || catMeta.ogImage}
        ogType="website"
        breadcrumbs={[
          { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
          { name: isHi ? 'रेसिपीज़' : 'Recipes', item: isHi ? '/hi/recipes' : '/recipes' },
          { name: `${catName} ${isHi ? 'रेसिपीज़' : 'Recipes'}`, item: canonicalPath }
        ]}
        schema={seoData?.faqs ? generateFaqPageJsonLd(seoData.faqs) : null}
      />
      <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-[#1F2937] dark:text-white">
            {isHi ? `${catName} रेसिपीज़` : `${catName} Recipes`}
          </h1>
          <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-0.5">
            {isHi ? `${displayRecipes.length} प्रामाणिक परखे हुए पकवान` : `${displayRecipes.length} Authentic Kitchen-Tested Dishes`}
          </p>
        </div>
        <button 
          onClick={() => onNavigate && onNavigate(isHi ? '/hi/recipes' : '/recipes')} 
          className="text-xs font-bold text-[#C2410C] hover:text-[#9A3412] hover:underline cursor-pointer"
        >
          {isHi ? 'सभी रेसिपीज़ देखें →' : 'View All Recipes →'}
        </button>
      </div>
      <h2 className="sr-only">{isHi ? 'श्रेणी रेसिपी कैटलॉग' : 'Category Recipe Catalog'}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayRecipes.map(rec => (
          <div
            key={rec.id}
            onClick={() => onSelectRecipe(rec)}
            className="bg-white dark:bg-[#1E1E1E] rounded-2xl overflow-hidden border border-[#F3E5D8] dark:border-[#2E2E2E] p-4 cursor-pointer hover:-translate-y-1 hover:shadow-lg transition space-y-3"
          >
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-orange-50">
              <img 
                src={rec.image_url} 
                alt={getCleanRecipeTitle(rec, isHi ? 'hi' : 'en')} 
                className="w-full h-full object-cover" 
                loading="lazy" 
              />
            </div>
            <h3 className="font-extrabold text-sm text-[#1F2937] dark:text-white line-clamp-1">
              {getCleanRecipeTitle(rec, isHi ? 'hi' : 'en')}
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 line-clamp-2">
              {getCleanRecipeDescription(rec, isHi ? 'hi' : 'en')}
            </p>
            <div className="text-xs font-bold text-[#C2410C] dark:text-orange-400 flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-800">
              <span>{isHi ? 'विधि देखें →' : 'View Recipe →'}</span>
              <span className="text-neutral-600 dark:text-neutral-400 font-normal">
                {rec.cook_time_mins || 30} {isHi ? 'मिनट' : 'mins'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* In-Depth Category Culinary Overview & Visible FAQs (350+ words, <20% overlap) */}
      {seoData && <ListingSeoSection seoData={seoData} isHi={isHi} />}
    </div>
  );
}

