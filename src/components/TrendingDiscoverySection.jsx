import React, { useState } from 'react';
import { Flame, ArrowRight, Clock, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const DISCOVERY_TABS = [
  { id: 'all', en: 'All Trending', hi: 'सभी ट्रेंडिंग' },
  { id: 'dhaba', en: 'Dhaba Gravies & Dal', hi: 'ढाबा ग्रेवी व दाल' },
  { id: 'snacks', en: 'Halwai Snacks & Breakfast', hi: 'हलवाई स्नैक्स व नाश्ता' },
  { id: 'biryani', en: 'Biryani & Rice', hi: 'बिरयानी व पुलाव' },
  { id: 'hindi', en: 'Hindi ("कैसे बनाएं")', hi: 'हिंदी रेसिपी गाइड' }
];

const TRENDING_DISCOVERY_ITEMS = [
  {
    id: 'chole-bhature',
    tab: 'dhaba',
    path: '/recipe/chole-bhature',
    enTitle: 'Amritsari Chole Bhature',
    hiTitle: 'अमृतसरी पिंडी छोले भटूरे कैसे बनाएं',
    enTag: 'Dhaba Favorite',
    hiTag: 'पंजाबी ढाबा',
    mins: 60
  },
  {
    id: 'hyderabadi-dum-biryani',
    tab: 'biryani',
    path: '/recipe/hyderabadi-dum-biryani',
    enTitle: 'Hyderabadi Chicken Dum Biryani',
    hiTitle: 'शाही हैदराबादी दम बिरयानी विधि',
    enTag: 'Slow Dum',
    hiTag: 'शाही दम',
    mins: 80
  },
  {
    id: 'paneer-butter-masala',
    tab: 'dhaba',
    path: '/recipe/paneer-butter-masala',
    enTitle: 'Shahi Paneer Butter Masala Gravy',
    hiTitle: 'शाही पनीर बटर मसाला ग्रेवी रेसिपी',
    enTag: 'Rich Makhani',
    hiTag: 'शाही ग्रेवी',
    mins: 40
  },
  {
    id: 'dhaba-style-yellow-dal-tadka-15-mins',
    tab: 'dhaba',
    path: '/recipe/dhaba-style-yellow-dal-tadka-15-mins',
    enTitle: 'Dhaba Yellow Dal Tadka (Dual Tempering)',
    hiTitle: 'ढाबा स्टाइल पीली दाल तड़का (15 मिनट)',
    enTag: 'Quick Cooker',
    hiTag: '15-मिनट कुकर',
    mins: 15
  },
  {
    id: 'bhindi-do-pyaza',
    tab: 'dhaba',
    path: '/recipe/bhindi-do-pyaza',
    enTitle: 'Bhindi Do Pyaza Dhaba Style (Non-Slimy)',
    hiTitle: 'बिना चिपचिपापन भिंडी दो प्याज़ा कैसे बनाएं',
    enTag: 'Homestyle Sabzi',
    hiTag: 'ढाबा सब्ज़ी',
    mins: 35
  },
  {
    id: 'aloo-gobhi-matar',
    tab: 'dhaba',
    path: '/recipe/aloo-gobhi-matar',
    enTitle: 'Aloo Gobi Matar Dhaba Style Dry Sabzi',
    hiTitle: 'ढाबा स्टाइल आलू गोभी मटर बनाने की विधि',
    enTag: 'Dry Sabzi',
    hiTag: 'सूखी सब्ज़ी',
    mins: 35
  },
  {
    id: 'palak-paneer',
    tab: 'dhaba',
    path: '/recipe/palak-paneer',
    enTitle: 'Lehsuni Palak Paneer (Emerald Gravy)',
    hiTitle: 'लहसुनी पालक पनीर बनाने का सही तरीका',
    enTag: 'Burnt Garlic',
    hiTag: 'लहसुनी तड़का',
    mins: 35
  },
  {
    id: 'mix-veg-sabzi',
    tab: 'dhaba',
    path: '/recipe/mix-veg-sabzi',
    enTitle: 'Mix Veg Sabzi Restaurant Style',
    hiTitle: 'रेस्टोरेंट स्टाइल मिक्स वेज सब्ज़ी रेसिपी',
    enTag: 'Wedding Feast',
    hiTag: 'शाही मिक्स वेज',
    mins: 45
  },
  {
    id: 'crispy-samosa',
    tab: 'snacks',
    path: '/recipe/crispy-samosa',
    enTitle: 'Halwai Style Crispy Samosa (No Blisters)',
    hiTitle: 'हलवाई जैसा क्रिस्पी समोसा व इमली चटनी',
    enTag: 'Halwai Craft',
    hiTag: 'हलवाई स्पेशल',
    mins: 60
  },
  {
    id: 'halwai-style-crispy-khasta-moong-dal-kachori',
    tab: 'snacks',
    path: '/recipe/halwai-style-crispy-khasta-moong-dal-kachori',
    enTitle: 'Halwai Khasta Moong Dal Kachori',
    hiTitle: 'हलवाई जैसी खस्ता मूंग दाल कचौरी बनाने की विधि',
    enTag: '7-Day Crisp',
    hiTag: 'खस्ता कचौरी',
    mins: 45
  },
  {
    id: 'instant-suji-rava-uttapam-without-curd',
    tab: 'snacks',
    path: '/recipe/instant-suji-rava-uttapam-without-curd',
    enTitle: 'Instant Suji Rava Uttapam Without Curd',
    hiTitle: 'बिना दही झटपट सूजी रवा उत्तपम कैसे बनाएं',
    enTag: '15-Min Breakfast',
    hiTag: 'झटपट नाश्ता',
    mins: 15
  },
  {
    id: 'bhandare-wali-aloo-tamatar-sabzi-cooker',
    tab: 'hindi',
    path: '/recipe/bhandare-wali-aloo-tamatar-sabzi-cooker',
    enTitle: 'Bhandare Wali Aloo Tamatar Sabzi (No Onion)',
    hiTitle: 'भंडारे वाली आलू टमाटर की सब्जी बनाने की विधि',
    enTag: 'No Onion-Garlic',
    hiTag: 'भंडारा स्पेशल',
    mins: 20
  },
  {
    id: 'bina-oven-tandoori-paneer-tikka-on-tawa',
    tab: 'biryani',
    path: '/recipe/bina-oven-tandoori-paneer-tikka-on-tawa',
    enTitle: 'Tandoori Paneer Tikka & Tikka Biryani Base',
    hiTitle: 'तवे पर तंदूरी पनीर टिक्का बनाने की विधि',
    enTag: 'Smoky Dhungar',
    hiTag: 'तवा तंदूरी',
    mins: 25
  },
  {
    id: 'veg-pulao',
    tab: 'biryani',
    path: '/recipe/veg-pulao',
    enTitle: 'Ghee Basmati Veg Pulao',
    hiTitle: 'देसी घी वेज पुलाव बनाने की आसान विधि',
    enTag: 'One-Pot Rice',
    hiTag: 'खिला पुलाव',
    mins: 50
  },
  {
    id: 'indori-kanda-poha-10-min-breakfast',
    tab: 'snacks',
    path: '/recipe/indori-kanda-poha-10-min-breakfast',
    enTitle: 'Indori Kanda Poha (15-Min Soft Breakfast)',
    hiTitle: 'इंदौरी व मुंबई स्टाइल कांदा पोहा विधि',
    enTag: '15-Min Meal',
    hiTag: '15-मिनट नाश्ता',
    mins: 15
  },
  {
    id: 'sabudana-khichdi-navratri-vrat',
    tab: 'hindi',
    path: '/recipe/sabudana-khichdi-navratri-vrat',
    enTitle: 'Non-Sticky Sabudana Khichdi (Vrat Special)',
    hiTitle: 'खिली-खिली साबूदाना खिचड़ी कैसे बनाएं',
    enTag: 'Navratri Vrat',
    hiTag: 'व्रत स्पेशल',
    mins: 22
  },
  {
    id: 'royal-shahi-pulao',
    tab: 'biryani',
    path: '/recipe/royal-shahi-pulao',
    enTitle: 'Shahi Vegetable Pulao (Nawabi Saffron Rice)',
    hiTitle: 'शाही रॉयल पुलाव बनाने की विधि',
    enTag: 'Festive Meal',
    hiTag: 'नवाबी पुलाव',
    mins: 50
  },
  {
    id: 'tikka-dum-biryani',
    tab: 'biryani',
    path: '/recipe/tikka-dum-biryani',
    enTitle: 'Paneer Tikka Dum Biryani (Smoky Layers)',
    hiTitle: 'पनीर टिक्का दम बिरयानी कैसे बनाएं',
    enTag: 'Sealed Dum',
    hiTag: 'स्मोकी दम',
    mins: 70
  },
  {
    id: 'imli-ki-chutney',
    tab: 'snacks',
    path: '/recipe/imli-ki-chutney',
    enTitle: 'Imli Ki Chutney (Sweet & Tangy Saunth)',
    hiTitle: 'इमली की खट्टी-मीठी चटनी विधि',
    enTag: 'Chaat Essential',
    hiTag: 'चाट की जान',
    mins: 45
  },
  {
    id: 'malai-kofta-curry',
    tab: 'dhaba',
    path: '/recipe/malai-kofta-curry',
    enTitle: 'Malai Kofta Curry (Restaurant Style)',
    hiTitle: 'मलाई कोफ्ता करी बनाने की विधि',
    enTag: 'Shahi Makhani',
    hiTag: 'रेस्टोरेंट स्टाइल',
    mins: 65
  }
];

const CLUSTER_HUB_CARDS = [
  { slug: '/category/biryani-rice-dishes-recipes', en: 'Biryani & Pulao', hi: 'बिरयानी व पुलाव', count: '5+' },
  { slug: '/category/paneer-recipes', en: 'Paneer Curries & Tikka', hi: 'पनीर रेसिपीज़', count: '4+' },
  { slug: '/category/dal-sabzi-recipes', en: 'Dal & Sabzi', hi: 'दाल व सब्ज़ी', count: '8+' },
  { slug: '/category/dal-lentil-recipes', en: 'Dal Tadka, Rajma & Chole', hi: 'दाल तड़का व छोले', count: '4+' },
  { slug: '/category/street-food-chaat', en: 'Samosa, Kachori & Chaat', hi: 'समोसा, कचौरी व चाट', count: '8+' },
  { slug: '/category/vrat-fasting-recipes', en: 'Vrat & Satvik Dishes', hi: 'व्रत व फलाहारी', count: '5+' }
];

export default function TrendingDiscoverySection({ onNavigate, className = '' }) {
  const { currentLang } = useLanguage() || {};
  const isHi = currentLang === 'hi';
  const [activeTab, setActiveTab] = useState('all');
  const [showAll, setShowAll] = useState(false);

  const filteredItems = activeTab === 'all'
    ? TRENDING_DISCOVERY_ITEMS
    : activeTab === 'hindi'
      ? TRENDING_DISCOVERY_ITEMS.slice(0, 12)
      : TRENDING_DISCOVERY_ITEMS.filter(item => item.tab === activeTab);
  const visibleItems = showAll ? filteredItems : filteredItems.slice(0, 6);

  const handleLinkClick = (e, targetPath, targetLang) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(targetPath, targetLang ? { forceExactPath: true, targetLang } : {});
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section
      aria-label={isHi ? 'लोकप्रिय एवं ट्रेंडिंग भारतीय रेसिपी खोज' : 'Popular & Trending Indian Recipe Discovery'}
      className={`bg-white dark:bg-[#1E1E1E] rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-5 w-full max-w-full box-border ${className}`}
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-amber-950/40 text-[#9A3412] dark:text-orange-300 text-[11px] font-bold">
            <Flame className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>{isHi ? 'लोकप्रिय रसोई खोज' : 'Popular & Trending Searches'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white tracking-tight">
            {isHi ? 'सबसे ज्यादा खोजी जाने वाली भारतीय रेसिपीज़' : 'What India Is Cooking Today'}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
            {isHi
              ? 'ढाबा स्टाइल ग्रेवी, हलवाई स्नैक्स, झटपट नाश्ता और शुद्ध हिंदी विधि एक क्लिक में।'
              : 'Jump straight to dhaba-style gravies, halwai snacks, quick 15-min breakfasts, or our Hindi recipe guide.'}
          </p>
        </div>

        <a
          href={isHi ? '/' : '/hi'}
          data-lang-switch={isHi ? 'en' : 'hi'}
          onClick={(e) => handleLinkClick(e, isHi ? '/' : '/hi', isHi ? 'en' : 'hi')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFF8F3] dark:bg-neutral-800 border border-[#F3E5D8] dark:border-neutral-700 text-xs font-bold text-[#C2410C] dark:text-orange-400 hover:bg-[#FCEEE3] transition shrink-0 self-start md:self-auto"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>{isHi ? 'Switch to English Recipes' : 'ज़ायका हिंदी में पढ़ें (Zaayka Hindi)'}</span>
        </a>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Recipe Style Filter">
        {DISCOVERY_TABS.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                isActive
                  ? 'bg-[#C2410C] text-white border-[#C2410C] shadow-xs'
                  : 'bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border-[#F3E5D8] dark:border-neutral-700 hover:border-[#C2410C] hover:text-[#C2410C]'
              }`}
            >
              {isHi ? tab.hi : tab.en}
            </button>
          );
        })}
      </div>

      {/* Crawlable Recipe Cards / Discovery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {visibleItems.map(item => {
          const forceHindiLink = isHi || activeTab === 'hindi';
          const href = forceHindiLink ? `/hi${item.path}` : item.path;
          const label = forceHindiLink ? item.hiTitle : item.enTitle;
          const badge = forceHindiLink ? item.hiTag : item.enTag;
          return (
            <article
              key={`${activeTab}-${item.id}`}
              className="relative p-3.5 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900/70 border border-[#F3E5D8] dark:border-neutral-800 hover:border-[#C2410C] hover:bg-[#FFF8F3] dark:hover:bg-neutral-800 transition flex flex-col justify-between gap-2 group"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                  <span className="px-2 py-0.5 rounded bg-[#FCEEE3] dark:bg-amber-950/60 text-[#9A3412] dark:text-orange-300">
                    {badge}
                  </span>
                  <span className="text-neutral-500 dark:text-neutral-400 flex items-center gap-0.5 shrink-0">
                    <Clock className="w-3 h-3 text-[#C2410C]" />
                    {item.mins} {forceHindiLink ? 'मि' : 'm'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#1F2937] dark:text-white group-hover:text-[#C2410C] transition leading-snug">
                  <a
                    href={href}
                    onClick={(e) => handleLinkClick(e, href)}
                    className="after:absolute after:inset-0"
                  >
                    {label}
                  </a>
                </p>
              </div>
              <span className="text-[11px] font-bold text-[#C2410C] dark:text-orange-400 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>{forceHindiLink ? 'पूरी विधि देखें' : 'Read Recipe'}</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </article>
          );
        })}
      </div>

      {filteredItems.length > 6 && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setShowAll(prev => !prev)}
            className="px-4 py-2 rounded-full bg-[#FCEEE3] dark:bg-neutral-800 hover:bg-[#FBDCC4] text-[#9A3412] dark:text-orange-300 text-xs font-bold transition cursor-pointer"
          >
            {showAll
              ? (isHi ? 'कम दिखाएँ' : 'Show Fewer Recipes')
              : (isHi ? `और देखें (${filteredItems.length - 6})` : `Load More Trending (${filteredItems.length - 6})`)}
          </button>
        </div>
      )}

      {/* Category Hubs Strip */}
      <div className="pt-3 border-t border-[#F3E5D8] dark:border-neutral-800 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-bold text-neutral-600 dark:text-neutral-300 mr-1">
          {isHi ? 'श्रेणी के अनुसार खोजें:' : 'Browse by Collection:'}
        </span>
        {CLUSTER_HUB_CARDS.map(cat => {
          const catHref = isHi ? `/hi${cat.slug}` : cat.slug;
          return (
            <a
              key={cat.slug}
              href={catHref}
              onClick={(e) => handleLinkClick(e, catHref)}
              className="px-3 py-1 rounded-full bg-white dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-700 text-[11px] font-bold text-neutral-700 dark:text-neutral-200 hover:border-[#C2410C] hover:text-[#C2410C] transition inline-flex items-center gap-1"
            >
              <span>{isHi ? cat.hi : cat.en}</span>
              <span className="text-[10px] text-[#C2410C]">({cat.count})</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
