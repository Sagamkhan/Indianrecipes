import React from 'react';
import { motion } from 'framer-motion';
import SEOHead from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';

const CATEGORIES = [
  { nameEn: 'Biryani & Rice Dishes', nameHi: 'शाही बिरयानी एवं पुलाव', slug: 'biryani-rice-dishes-recipes' },
  { nameEn: 'Paneer Curries', nameHi: 'शाही पनीर करी', slug: 'paneer-curries-recipes' },
  { nameEn: 'Traditional Mithai & Sweets', nameHi: 'पारंपरिक भारतीय मिठाइयाँ', slug: 'mithai-sweets-recipes' },
  { nameEn: 'Homestyle Dal & Sabzi', nameHi: 'दाल एवं स्वादिष्ट सब्जी', slug: 'dal-sabzi-recipes' },
  { nameEn: 'Street Food & Snacks', nameHi: 'स्ट्रीट फूड एवं कुरकुरे स्नैक्स', slug: 'street-food-snacks-recipes' },
  { nameEn: 'South Indian Classics', nameHi: 'दक्षिण भारतीय खास पकवान', slug: 'south-indian-recipes' },
  { nameEn: 'North Indian Classics', nameHi: 'उत्तर भारतीय एवं अवधी', slug: 'north-indian-recipes' },
  { nameEn: 'Mughlai & Awadhi Feasts', nameHi: 'शाही मुगलई एवं अवधी दावत', slug: 'mughlai-recipes' }
];

export default function CategoriesPage({ onNavigate }) {
  const { currentLang } = useLanguage();
  const isHi = currentLang === 'hi';

  return (
    <div className="space-y-6">
      <SEOHead
        title={isHi 
          ? "भारतीय क्षेत्रीय व्यंजन एवं श्रेणियाँ — ज़ायका प्रामाणिक रेसिपीज़"
          : "Indian Culinary Regions & Categories — North, South, Mughlai & Street Food"}
        description={isHi
          ? "उत्तर भारतीय, दक्षिण भारतीय, मुगलई और पारंपरिक भारतीय पकवानों की प्रामाणिक रेसिपीज़ कुकिंग टाइमर के साथ खोजें।"
          : "Explore traditional Indian culinary regions, from Awadhi biryanis and South Indian dosas to crispy street food snacks and festive sweets."}
        canonical={isHi ? "/hi/recipes" : "/recipes"}
        breadcrumbs={[
          { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
          { name: isHi ? 'रेसिपीज़' : 'Recipes', item: isHi ? '/hi/recipes' : '/recipes' }
        ]}
      />
      <div className="border-b border-brand-border dark:border-brand-darkBorder pb-4">
        <h1 className="text-2xl font-black text-brand-charcoal dark:text-white">
          {isHi ? 'भारतीय क्षेत्रीय व्यंजन एवं श्रेणियाँ' : 'Indian Culinary Regions & Categories'}
        </h1>
        <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-0.5">
          {isHi 
            ? 'राज्य, संस्कृति और आहार शैली के अनुसार प्रामाणिक भारतीय पकवान खोजें।' 
            : 'Browse authentic dishes by state, culture, and dietary style.'}
        </p>
      </div>
      <h2 className="sr-only">{isHi ? 'श्रेणी सूची' : 'Categories List'}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {CATEGORIES.map((cat, idx) => {
          const targetUrl = isHi ? `/hi/category/${cat.slug}` : `/category/${cat.slug}`;
          return (
            <motion.a
              key={cat.slug}
              href={targetUrl}
              onClick={(e) => {
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && onNavigate) {
                  e.preventDefault();
                  onNavigate(targetUrl);
                }
              }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.3), ease: 'easeOut' }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.97 }}
              className="p-5 rounded-2xl bg-white/80 dark:bg-brand-darkCard/80 backdrop-blur-sm border border-white/50 dark:border-white/10 hover:border-[#C2410C]/60 shadow-sm hover:shadow-warm cursor-pointer transition text-center space-y-1 block"
            >
              <div className="w-10 h-10 rounded-full bg-[#FCEEE3] text-[#9A3412] flex items-center justify-center mx-auto mb-2 font-black text-sm">
                {idx + 1}
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-brand-charcoal dark:text-white">
                {isHi ? cat.nameHi : cat.nameEn}
              </h3>
              <p className="text-[10px] text-neutral-600 dark:text-neutral-400">
                {isHi ? 'चुनिंदा व्यंजन देखें' : 'Explore curated dishes'}
              </p>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}
