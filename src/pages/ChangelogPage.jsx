import React from 'react';
import SEOHead from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';

export default function ChangelogPage({ onNavigate }) {
  const { currentLang } = useLanguage();
  const isHi = currentLang === 'hi';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-6">
      <SEOHead
        title={isHi ? 'परिवर्तन सूची — ज़ायका रेसिपी अपडेट' : 'Changelog — Zaayka Recipe Updates'}
        description={
          isHi
            ? 'ज़ायका रेसिपीज़, पेजों और साइट फ़ीचर्स में हुए महत्वपूर्ण बदलावों का रिकॉर्ड, तारीख़ और कारण के साथ।'
            : 'A record of meaningful changes to Zaayka recipes, pages and site features, with dates and reasons for each update.'
        }
        canonical={isHi ? '/hi/changelog' : '/changelog'}
        ogType="website"
      />

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight">
          {isHi ? 'परिवर्तन सूची' : 'Changelog'}
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {isHi
            ? 'यहाँ रेसिपीज़ में हुए महत्वपूर्ण बदलाव दर्ज किए जाते हैं।'
            : 'Meaningful changes to recipes are recorded here.'}
        </p>
      </div>

      <article className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] p-5 sm:p-6 space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A3412] dark:text-orange-300">
          {isHi ? '7 दिसंबर 2026' : '7 December 2026'}
        </p>
        <h2 className="text-base sm:text-lg font-black text-[#1F2937] dark:text-white">
          {isHi ? 'रेसिपी समय के कुल योग संशोधित किए गए' : 'Recipe timing totals revised'}
        </h2>
        <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
          {isHi
            ? 'कुछ कुल समय विस्तृत चरण टाइमर और भिगोने/आराम/दम के पैसिव चरणों के अनुसार संशोधित किए गए हैं, जैसे जीरा चावल 12 से 45 मिनट और हैदराबादी बिरयानी 45 से 80 मिनट। सामग्री मात्रा और चरण क्रम नहीं बदले।'
            : 'Some totals were revised to match detailed step timers and passive stages such as soaking, resting and dum, for example Jeera Rice from 12 to 45 minutes and Hyderabadi Biryani from 45 to 80 minutes. Ingredient quantities and step order did not change.'}
        </p>
      </article>

      <button
        onClick={() => {
          if (onNavigate) onNavigate(isHi ? '/hi' : '/');
          else window.location.hash = isHi ? '/hi' : '/';
        }}
        className="text-xs font-bold text-[#C2410C] hover:underline cursor-pointer"
      >
        {isHi ? '← होम पर वापस' : '← Back to Home'}
      </button>
    </div>
  );
}
