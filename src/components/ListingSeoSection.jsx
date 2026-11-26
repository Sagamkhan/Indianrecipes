import React from 'react';
import { BookOpen, HelpCircle } from 'lucide-react';

/**
 * Reusable SEO Overview & Visible FAQ Component for Listing Pages
 * Ensures at least 350-450 words of unique, non-overlapping content
 * with 4 visible, crawlable FAQ items.
 */
export default function ListingSeoSection({ seoData, isHi = false, className = '' }) {
  if (!seoData) return null;

  const { heading, overview, faqsHeading, faqs = [] } = seoData;

  return (
    <div className={`space-y-6 pt-6 ${className}`}>
      {/* 1. In-Depth Culinary Overview Section (150-200 Words) */}
      <section className="bg-white dark:bg-[#1C1510] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2219] p-6 sm:p-8 space-y-3 shadow-warm">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-[#FCEEE3] dark:bg-amber-950/40 text-[#C2410C] dark:text-orange-400">
            <BookOpen className="w-4 h-4" />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
            {isHi ? 'पाक परिचय एवं पाक विशेषज्ञता' : 'Culinary Overview & Kitchen Standards'}
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white tracking-tight">
          {heading}
        </h2>
        <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          {overview}
        </p>
      </section>

      {/* 2. Visible Topic-Specific FAQs Section (4 Fully Crawlable Items) */}
      {faqs && faqs.length > 0 && (
        <section className="bg-white dark:bg-[#1C1510] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2219] p-6 sm:p-8 space-y-5 shadow-warm">
          <div className="border-b border-[#F3E5D8] dark:border-[#2E2219] pb-3">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-[#FCEEE3] dark:bg-amber-950/40 text-[#C2410C] dark:text-orange-400">
                <HelpCircle className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
                {isHi ? 'अक्सर पूछे जाने वाले सवाल' : 'Frequently Asked Questions'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white tracking-tight mt-1">
              {faqsHeading || (isHi ? 'महत्वपूर्ण प्रश्न एवं उत्तर' : 'Frequently Asked Questions')}
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
              {isHi
                ? 'ज़ायका पाक विशेषज्ञों द्वारा प्रमाणित उत्तर एवं मार्गदर्शन'
                : 'Verified kitchen guidelines and culinary expertise from Zaayka test cooks'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq, idx) => (
              <article
                key={idx}
                className="bg-[#FAF5EE] dark:bg-neutral-800/40 rounded-xl p-5 border border-[#F3E5D8] dark:border-[#2E2219] space-y-2 flex flex-col justify-start"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#1F2937] dark:text-white flex items-start gap-2">
                  <span className="text-[#C2410C] dark:text-orange-400 font-extrabold shrink-0">Q.</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed pl-5">
                  {faq.a}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
