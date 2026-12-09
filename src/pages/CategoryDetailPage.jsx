import React from 'react';
import SEOHead from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { getCategoryMetadata } from '../utils/seoMetadata';
import { getCleanRecipeTitle, getCleanRecipeDescription } from '../data/recipeTitlesI18n';
import ListingSeoSection from '../components/ListingSeoSection';
import TrendingDiscoverySection from '../components/TrendingDiscoverySection';
import { CATEGORY_DETAIL_SEO } from '../data/listingSeoContent';
import { generateFaqPageJsonLd, generateCollectionPageJsonLd } from '../utils/schemaGenerator';
import { getTotalMins } from '../utils/recipeTime.js';
import RecipeImage from '../components/RecipeImage';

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

const QUICK_CATEGORY_LINKS = [
  { slug: 'biryani-rice-dishes-recipes', en: 'Biryani & Rice', hi: 'बिरयानी व पुलाव' },
  { slug: 'paneer-recipes', en: 'Paneer Recipes', hi: 'पनीर रेसिपीज़' },
  { slug: 'dal-sabzi-recipes', en: 'Dal & Sabzi', hi: 'दाल व सब्जी' },
  { slug: 'dal-lentil-recipes', en: 'Dal & Lentils', hi: 'दाल व तड़का' },
  { slug: 'street-food-chaat', en: 'Street Food & Chaat', hi: 'स्ट्रीट फूड व चाट' },
  { slug: 'vrat-fasting-recipes', en: 'Vrat & Fasting', hi: 'व्रत व फलाहारी' }
];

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
    const region = (r.cuisine_region || '').toLowerCase();
    const title = (r.title || '').toLowerCase();

    if (catSlug === 'paneer' || catSlug === 'paneer-curries' || catSlug === 'paneer-curry') {
      return slug.includes('paneer') || slug.includes('kofta') || title.includes('paneer') || title.includes('kofta');
    }
    if (catSlug === 'vrat-fasting') {
      return slug.includes('ladoo') || slug.includes('katli') || slug.includes('gujiya') || slug.includes('curd-rice') || slug.includes('sabudana') || slug.includes('bhandare') || catLabel.includes('vrat') || region.includes('satvik');
    }
    if (catSlug === 'mithai-sweets' || catSlug === 'mithai-dessert') {
      return slug.includes('ladoo') || slug.includes('katli') || slug.includes('gujiya') || slug.includes('mysore') || slug.includes('jamun') || slug.includes('barfi') || slug.includes('malai') || slug.includes('mathri') || slug.includes('phirni') || slug.includes('khurma') || slug.includes('thandai') || slug.includes('modak') || slug.includes('seviyan') || catLabel.includes('mithai');
    }
    if (catSlug === 'dal-lentil') {
      return slug.includes('dal') || slug.includes('chole') || slug.includes('kachori') || slug.includes('rajma');
    }
    if (catSlug === 'dal-sabzi') {
      return slug.includes('dal') || slug.includes('rajma') || slug.includes('chole') || slug.includes('mix-veg') || slug.includes('aloo') || slug.includes('bhindi') || slug.includes('baingan') || slug.includes('sabudana');
    }
    if (catSlug === 'street-food-chaat') {
      return slug.includes('samosa') || slug.includes('maggi') || slug.includes('tikki') || slug.includes('momos') || slug.includes('uttapam') || slug.includes('cheela') || slug.includes('poha') || slug.includes('kachori') || slug.includes('chutney');
    }
    if (catSlug === 'street-food-snacks') {
      return slug.includes('samosa') || slug.includes('chole') || slug.includes('kachori') || slug.includes('tikki') || slug.includes('momos') || slug.includes('maggi') || slug.includes('chutney');
    }
    if (catSlug === 'biryani-rice-dishes' || catSlug === 'biryani-rice') {
      return slug.includes('biryani') || slug.includes('pulao') || slug.includes('rice');
    }
    if (catSlug === 'south-indian') {
      return region.includes('south') || slug.includes('curd-rice') || slug.includes('uttapam');
    }
    if (catSlug === 'north-indian') {
      return region.includes('north') || slug.includes('butter-chicken') || slug.includes('chole') || slug.includes('paneer') || slug.includes('dal') || slug.includes('rajma');
    }
    if (catSlug === 'mughlai' || catSlug === 'awadhi') {
      return region.includes('mughlai') || slug.includes('biryani') || slug.includes('chicken') || slug.includes('paneer-butter-masala');
    }
    if (catSlug === 'non-veg-curries' || catSlug === 'non-veg') {
      return r.dietary_type === 'non_veg' && !slug.includes('biryani');
    }

    return catLabel.includes(cleanKeyword) ||
      region.includes(cleanKeyword) ||
      title.includes(cleanKeyword);
  });
  const displayRecipes = filtered.length > 0 ? filtered : recipes;
  const catMeta = getCategoryMetadata(catSlug, currentLang);
  const canonicalPath = catMeta.canonical;

  const NORM_CAT_MAP = {
    'paneer': 'paneer',
    'paneer-curries': 'paneer-curries',
    'paneer-curry': 'paneer-curries',
    'vrat-fasting': 'vrat-fasting',
    'dal-lentil': 'dal-lentil',
    'street-food-chaat': 'street-food-chaat',
    'biryani-rice-dishes': 'biryani-rice-dishes',
    'biryani-rice': 'biryani-rice-dishes',
    'mithai-sweets': 'mithai-sweets',
    'mithai-dessert': 'mithai-sweets',
    'dal-sabzi': 'dal-sabzi',
    'street-food-snacks': 'street-food-snacks',
    'south-indian': 'south-indian',
    'north-indian': 'north-indian',
    'mughlai': 'mughlai',
    'awadhi': 'mughlai',
    'non-veg-curries': 'non-veg-curries'
  };
  const normalizedCatKey = NORM_CAT_MAP[catSlug] || catSlug;
  const rawSeo = CATEGORY_DETAIL_SEO[normalizedCatKey];
  const seoData = rawSeo ? (isHi ? rawSeo.hi : rawSeo.en) : null;

  const collectionSchema = generateCollectionPageJsonLd({
    title: catMeta.title,
    description: catMeta.description,
    url: `https://www.zaayka.in${canonicalPath}`,
    recipes: displayRecipes,
    lang: currentLang
  });
  const faqSchema = seoData?.faqs ? generateFaqPageJsonLd(seoData.faqs, currentLang) : null;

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
        schema={[collectionSchema, faqSchema].filter(Boolean)}
      />

      {/* Visible Crawlable Breadcrumbs */}
      <nav aria-label="Breadcrumbs" className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5 flex-wrap font-medium">
        <a
          href={isHi ? '/hi' : '/'}
          onClick={(e) => {
            if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && onNavigate) {
              e.preventDefault();
              onNavigate(isHi ? '/hi' : '/');
            }
          }}
          className="hover:text-[#C2410C] transition"
        >
          {isHi ? 'होम' : 'Home'}
        </a>
        <span>›</span>
        <a
          href={isHi ? '/hi/recipes' : '/recipes'}
          onClick={(e) => {
            if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && onNavigate) {
              e.preventDefault();
              onNavigate(isHi ? '/hi/recipes' : '/recipes');
            }
          }}
          className="hover:text-[#C2410C] transition"
        >
          {isHi ? 'रेसिपीज़' : 'Recipes'}
        </a>
        <span>›</span>
        <span className="text-[#C2410C] dark:text-orange-400 font-semibold">{catName}</span>
      </nav>

      <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-[#1F2937] dark:text-white">
            {isHi ? `${catName}` : `${catName} Recipes`}
          </h1>
          <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-0.5">
            {isHi ? `${displayRecipes.length} प्रामाणिक परखे हुए पकवान` : `${displayRecipes.length} Authentic Kitchen-Tested Dishes`}
          </p>
        </div>
        <a
          href={isHi ? '/hi/recipes' : '/recipes'}
          onClick={(e) => {
            if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && onNavigate) {
              e.preventDefault();
              onNavigate(isHi ? '/hi/recipes' : '/recipes');
            }
          }}
          className="text-xs font-bold text-[#C2410C] hover:text-[#9A3412] hover:underline cursor-pointer"
        >
          {isHi ? 'सभी रेसिपीज़ देखें →' : 'View All Recipes →'}
        </a>
      </div>

      {/* Topic Cluster Cross-Links Strip */}
      <div className="flex flex-wrap items-center gap-2">
        {QUICK_CATEGORY_LINKS.map((link) => {
          const href = isHi ? `/hi/category/${link.slug}` : `/category/${link.slug}`;
          const isActive = canonicalPath.endsWith(`/${link.slug}`);
          return (
            <a
              key={link.slug}
              href={href}
              onClick={(e) => {
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && onNavigate) {
                  e.preventDefault();
                  onNavigate(href);
                }
              }}
              className={`px-3 py-1 rounded-full text-[11px] font-bold border transition ${
                isActive
                  ? 'bg-[#C2410C] text-white border-[#C2410C]'
                  : 'bg-white dark:bg-[#1E1E1E] text-neutral-700 dark:text-neutral-300 border-[#F3E5D8] dark:border-[#2E2E2E] hover:border-[#C2410C] hover:text-[#C2410C]'
              }`}
            >
              {isHi ? link.hi : link.en}
            </a>
          );
        })}
      </div>

      <h2 className="sr-only">{isHi ? 'श्रेणी रेसिपी कैटलॉग' : 'Category Recipe Catalog'}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayRecipes.map(rec => {
          const recSlug = rec.slug || rec.id;
          const recHref = isHi ? `/hi/recipe/${recSlug}` : `/recipe/${recSlug}`;
          return (
            <a
              key={rec.id}
              href={recHref}
              onClick={(e) => {
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && onSelectRecipe) {
                  e.preventDefault();
                  onSelectRecipe(rec);
                }
              }}
              className="bg-white dark:bg-[#1E1E1E] rounded-2xl overflow-hidden border border-[#F3E5D8] dark:border-[#2E2E2E] p-4 cursor-pointer hover:-translate-y-1 hover:shadow-lg transition space-y-3 block"
            >
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-orange-50">
                <RecipeImage
                  src={rec.image_url}
                  alt={getCleanRecipeTitle(rec, isHi ? 'hi' : 'en')}
                  slug={rec.slug}
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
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
                  {getTotalMins(rec)} {isHi ? 'मिनट' : 'mins'}
                </span>
              </div>
            </a>
          );
        })}
      </div>

      {/* Trending & Popular Recipes — cross-cluster internal linking */}
      <TrendingDiscoverySection onNavigate={onNavigate} className="mt-8" />

      {/* In-Depth Category Culinary Overview & Visible FAQs (350+ words, <20% overlap) */}
      {seoData && <ListingSeoSection seoData={seoData} isHi={isHi} />}
    </div>
  );
}

