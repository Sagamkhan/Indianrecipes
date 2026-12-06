import React from 'react';
import { BookOpen, ChevronRight, Info, UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SEOHead from '../components/SEOHead';
import { GLOSSARY_ENTRIES, GLOSSARY_META } from '../data/glossary';
import { generateBreadcrumbListJsonLd, generateWebPageJsonLd } from '../utils/schemaGenerator';

export default function GlossaryPage({ onNavigate }) {
  const { currentLang } = useLanguage();
  const isHi = currentLang === 'hi';
  const meta = isHi ? GLOSSARY_META.hi : GLOSSARY_META.en;
  const canonical = isHi ? '/hi/glossary' : '/glossary';

  const go = (path, e) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
    if (e) e.preventDefault();
    if (onNavigate) onNavigate(path);
    else if (typeof window !== 'undefined') window.location.hash = isHi && !path.startsWith('/hi') ? `/hi${path}` : path;
  };

  const schema = [
    generateWebPageJsonLd({
      title: meta.title,
      description: meta.description,
      url: `https://www.zaayka.in${canonical}`,
      lang: isHi ? 'hi' : 'en'
    })
  ];
  const breadcrumbs = generateBreadcrumbListJsonLd([
    { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
    { name: isHi ? 'शब्दावली' : 'Glossary', item: canonical }
  ]);

  return (
    <div className="min-h-screen bg-[#FDF8F2] dark:bg-[#121212] transition-colors">
      <SEOHead
        title={meta.title}
        description={meta.description}
        canonical={canonical}
        schema={schema}
        breadcrumbs={breadcrumbs}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-500 dark:text-neutral-400">
          <a href={isHi ? '/hi' : '/'} onClick={(e) => go(isHi ? '/hi' : '/', e)} className="hover:text-[#C2410C] dark:hover:text-orange-400 transition-colors">
            {isHi ? 'होम' : 'Home'}
          </a>
          <ChevronRight className="w-3 h-3" aria-hidden="true" />
          <span aria-current="page" className="text-[#9A3412] dark:text-orange-300">
            {isHi ? 'रसोई शब्दावली' : 'Kitchen Glossary'}
          </span>
        </nav>

        <header className="rounded-3xl border border-orange-200/70 dark:border-[#2E2E2E] bg-white dark:bg-[#1A1A1A] p-6 sm:p-9 shadow-warm space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-[#2A211B] text-[#9A3412] dark:text-orange-300 text-[11px] font-black uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            {isHi ? 'सीखें और समझें' : 'Learn the basics'}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#1F2937] dark:text-white leading-tight">
            {isHi ? 'भारतीय रसोई शब्दावली और गाइड' : 'Indian Kitchen Glossary & Guides'}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-3xl">
            {isHi
              ? 'रोज़मर्रा की रसोई में काम आने वाले शब्द, मसाले और सामग्री—सरल भाषा में, ताकि रेसिपी पढ़ते समय कोई भ्रम न रहे।'
              : 'Plain-language explanations of common Indian cooking terms, spices, and staples so recipe steps feel clear and doable.'}
          </p>
        </header>

        <section className="space-y-5" aria-labelledby="glossary-heading">
          <h2 id="glossary-heading" className="text-lg font-black text-[#1F2937] dark:text-white flex items-center gap-2">
            <UtensilsCrossed className="w-5 h-5 text-[#C2410C]" aria-hidden="true" />
            {isHi ? 'मुख्य प्रविष्टियाँ' : 'Key entries'}
          </h2>
          <div className="grid gap-4">
            {GLOSSARY_ENTRIES.map((entry) => (
              <article
                key={entry.id}
                className="rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-white dark:bg-[#1A1A1A] p-5 sm:p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <h3 className="text-lg font-black text-[#1F2937] dark:text-white">
                    {isHi ? entry.term_hi : entry.term_en}
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FFF7ED] dark:bg-[#2A211B] text-[#9A3412] dark:text-orange-300 border border-orange-100 dark:border-[#3a2a1f]">
                    {isHi ? entry.category_hi : entry.category_en}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 mb-3">
                  {isHi ? entry.definition_hi : entry.definition_en}
                </p>
                <div className="rounded-xl bg-[#FDF8F2] dark:bg-[#151515] border border-[#F3E5D8] dark:border-[#2E2E2E] p-4">
                  <p className="text-[11px] font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300 mb-2 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5" aria-hidden="true" />
                    {isHi ? 'कैसे उपयोग करें' : 'How to use'}
                  </p>
                  <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {isHi ? entry.usage_hi : entry.usage_en}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-dashed border-[#E7D8CB] dark:border-[#3a3028] bg-[#FFFBF5] dark:bg-[#1A1815] p-5 sm:p-6">
          <h2 className="text-base font-black text-[#1F2937] dark:text-white mb-2">
            {isHi ? 'अगले कदम' : 'Next steps'}
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-4">
            {isHi
              ? 'रेसिपी देखते समय इन्हें संदर्भ की तरह उपयोग करें। और गाइड्स (मसाला भंडारण, तेलों के प्रकार) धीरे-धीरे जोड़े जाएँगे।'
              : 'Use these as quick references while cooking. More guides (spice storage, cooking oils) can be added over time.'}
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={isHi ? '/hi/recipes' : '/recipes'}
              onClick={(e) => go(isHi ? '/hi/recipes' : '/recipes', e)}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#C2410C] text-white text-xs font-bold hover:bg-[#9A3412] transition-colors"
            >
              {isHi ? 'रेसिपीज़ देखें' : 'Browse recipes'}
            </a>
            <a
              href={isHi ? '/hi/festivals' : '/festivals'}
              onClick={(e) => go(isHi ? '/hi/festivals' : '/festivals', e)}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-[#C2410C] text-[#C2410C] dark:text-orange-400 dark:border-orange-400 text-xs font-bold hover:bg-[#FFF7ED] dark:hover:bg-[#2a1f16] transition-colors"
            >
              {isHi ? 'त्योहार गाइड' : 'Festival guides'}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
