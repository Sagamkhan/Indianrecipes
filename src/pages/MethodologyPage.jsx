import React from 'react';
import {
  Calculator,
  Database,
  RefreshCw,
  MapPin,
  AlertTriangle,
  CalendarClock,
  ArrowRight,
  ChevronRight,
  Info,
  ShieldCheck
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { COST_METHODOLOGY, getCostMethodology } from '../data/costMethodology';
import { generateWebPageJsonLd, generateBreadcrumbListJsonLd } from '../utils/schemaGenerator';

const SECTION_ICONS = [Info, Database, Calculator, MapPin, RefreshCw, AlertTriangle, CalendarClock];

function ContentBlocks({ blocks, isHi }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, idx) => {
        if (block.type === 'p') {
          return (
            <p key={idx} className="text-sm sm:text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
              {block.text}
            </p>
          );
        }

        if (block.type === 'ul') {
          return (
            <ul key={idx} className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300 marker:text-[#C2410C]">
              {block.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          );
        }

        if (block.type === 'note') {
          return (
            <div key={idx} className="flex gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs sm:text-sm leading-relaxed text-amber-900 dark:text-amber-200">
              <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{block.text}</p>
            </div>
          );
        }

        if (block.type === 'formula') {
          return (
            <div key={idx} className="space-y-2.5">
              {block.items.map((item, i) => (
                <div key={i} className="rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FFFDF9] dark:bg-[#181818] overflow-hidden">
                  <div className="px-4 py-2 text-[11px] font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300 bg-[#FCEEE3]/70 dark:bg-[#241C16]">
                    {item.label}
                  </div>
                  <code className="block px-4 py-3 text-xs sm:text-sm font-mono text-neutral-800 dark:text-neutral-200 break-words whitespace-pre-wrap">
                    {item.code}
                  </code>
                </div>
              ))}
            </div>
          );
        }

        if (block.type === 'table') {
          return (
            <div key={idx} className="overflow-x-auto rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[560px]">
                <caption className="sr-only">{block.caption}</caption>
                <thead>
                  <tr className="bg-[#FCEEE3]/70 dark:bg-[#241C16]">
                    {block.headers.map((header, i) => (
                      <th key={i} scope="col" className="px-4 py-3 font-black text-[11px] uppercase tracking-wider text-[#9A3412] dark:text-orange-300">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, r) => (
                    <tr key={r} className="border-t border-[#F3E5D8] dark:border-[#2E2E2E]">
                      {row.map((cell, c) => (
                        <td key={c} className={`px-4 py-3 align-top ${c === 0 ? 'font-semibold text-neutral-900 dark:text-neutral-100' : 'text-neutral-600 dark:text-neutral-400'}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}

export default function MethodologyPage({ onNavigate }) {
  const { currentLang } = useLanguage();
  const isHi = currentLang === 'hi';
  const content = getCostMethodology(currentLang);
  const lastUpdated = COST_METHODOLOGY.lastUpdated;
  const lastUpdatedDisplay = COST_METHODOLOGY.lastUpdatedDisplay[isHi ? 'hi' : 'en'];

  const withLang = (path) => (isHi ? (path === '/' ? '/hi' : `/hi${path}`) : path);
  const go = (path, e) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
    if (e) e.preventDefault();
    if (onNavigate) onNavigate(path);
    else if (typeof window !== 'undefined') window.location.hash = withLang(path);
  };

  const canonicalPath = isHi ? '/hi/methodology' : '/methodology';
  const schema = {
    ...generateWebPageJsonLd({
      title: content.title,
      description: content.description,
      url: `https://www.zaayka.in${canonicalPath}`,
      lang: isHi ? 'hi' : 'en'
    }),
    datePublished: lastUpdated,
    dateModified: lastUpdated
  };
  const breadcrumbs = generateBreadcrumbListJsonLd([
    { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
    { name: isHi ? 'कार्यप्रणाली' : 'Methodology', item: canonicalPath }
  ]);

  return (
    <div className="min-h-screen bg-[#FDF8F2] dark:bg-[#121212] transition-colors">
      <SEOHead
        title={isHi ? 'लागत कैलकुलेटर कार्यप्रणाली एवं डेटा स्रोत | Zaayka' : 'Cost Calculator Methodology & Data Sources | Zaayka'}
        description={content.description}
        canonical={canonicalPath}
        schema={schema}
        breadcrumbs={breadcrumbs}
        modifiedTime={lastUpdated}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-500 dark:text-neutral-400">
          <a
            href={withLang('/')}
            onClick={(e) => go('/', e)}
            className="hover:text-[#C2410C] dark:hover:text-orange-400 transition-colors"
          >
            {isHi ? 'होम' : 'Home'}
          </a>
          <ChevronRight className="w-3 h-3" aria-hidden="true" />
          <span aria-current="page" className="text-[#9A3412] dark:text-orange-300">
            {isHi ? 'कार्यप्रणाली' : 'Methodology'}
          </span>
        </nav>

        {/* Hero */}
        <header className="rounded-3xl border border-orange-200/70 dark:border-[#2E2E2E] bg-white dark:bg-[#1A1A1A] p-6 sm:p-9 shadow-warm space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-[#2A211B] text-[#9A3412] dark:text-orange-300 text-[11px] font-black uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            {content.eyebrow}
          </span>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#1F2937] dark:text-white leading-tight">
            {content.title}
          </h1>

          <p className="text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-3xl">
            {content.intro}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-xs font-bold text-emerald-800 dark:text-emerald-300">
              <CalendarClock className="w-4 h-4" aria-hidden="true" />
              {content.lastUpdatedLabel}:{' '}
              <time dateTime={lastUpdated}>{lastUpdatedDisplay}</time>
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-neutral-100 dark:bg-neutral-800/70 border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              {isHi ? 'आधार: दिल्ली एनसीआर (भारत-व्यापी आधार)' : 'Anchor: Delhi NCR (India-wide baseline)'}
            </span>
          </div>
        </header>

        {/* Jump links */}
        <nav aria-label={content.jumpLabel} className="rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-white/70 dark:bg-[#1A1A1A]/70 p-4">
          <span className="block text-[11px] font-black uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
            {content.jumpLabel}
          </span>
          <div className="flex flex-wrap gap-2">
            {content.sections.map((section, idx) => {
              const Icon = SECTION_ICONS[idx] || Info;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FCEEE3]/70 dark:bg-[#241C16] border border-orange-200/60 dark:border-neutral-700 text-[11px] font-bold text-[#9A3412] dark:text-orange-300 hover:border-[#C2410C] transition-colors"
                >
                  <Icon className="w-3 h-3" aria-hidden="true" />
                  {section.heading.replace(/^\d+\.\s*/, '')}
                </a>
              );
            })}
          </div>
        </nav>

        {/* Sections */}
        {content.sections.map((section, idx) => {
          const Icon = SECTION_ICONS[idx] || Info;
          return (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="scroll-mt-24 rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-white dark:bg-[#1A1A1A] p-5 sm:p-7 space-y-4"
            >
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#FCEEE3] dark:bg-[#2A211B] text-[#C2410C] dark:text-orange-300 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 id={`${section.id}-heading`} className="text-lg sm:text-xl font-black text-[#1F2937] dark:text-white leading-snug pt-1">
                  {section.heading}
                </h2>
              </div>

              <ContentBlocks blocks={section.blocks} isHi={isHi} />
            </section>
          );
        })}

        {/* CTA */}
        <section className="rounded-2xl border border-[#F3E5D8] dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/40 p-5 sm:p-7 space-y-3">
          <h2 className="text-lg font-black text-[#1F2937] dark:text-white">
            {isHi ? 'हाल के रेसिपी अपडेट और समय' : 'Recent Recipe Updates &amp; Timing'}
          </h2>
          <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
            {isHi
              ? 'कुछ रेसिपीज़ के कुल समय को विस्तृत चरण टाइमर और भिगोने, मैरीनेट, आराम व दम के पैसिव चरणों से मेल खाने के लिए बढ़ाया गया है, जैसे जीरा चावल 12 से 45 मिनट और हैदराबादी बिरयानी 45 से 80 मिनट। हर रेसिपी पृष्ठ पर हाथ से तैयारी, सक्रिय पकाना और पैसिव चरण अलग दिखाए जाते हैं। सामग्री मात्रा और चरण क्रम नहीं बदले। सटीक पुनः-परीक्षण तिथियाँ और परिवर्तन रिकॉर्ड: [लेखक से वास्तविक जानकारी आवश्यक]।'
              : 'Some recipe totals were increased to match detailed step timers and passive soaking, marinating, resting and dum stages, for example Jeera Rice from 12 to 45 minutes and Hyderabadi Biryani from 45 to 80 minutes. Each recipe page now shows hands-on prep, active cooking and passive stages separately. Ingredient quantities and step order were not changed. Exact re-test dates and change log: [needs real information from the author].'}
          </p>
          <h2 className="text-lg font-black text-[#1F2937] dark:text-white pt-2">
            {isHi ? 'ऑफलाइन एक्सेस कैसे काम करता है' : 'How Offline Access Works'}
          </h2>
          <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
            {isHi
              ? 'ज़ायका एक PWA है। होमपेज, /recipes और आपके द्वारा पहले खोले गए रेसिपी पृष्ठ ब्राउज़र cached करता है, इसलिए वे बिना इंटरनेट के खुल सकते हैं। लोड हो चुके पेज पर टाइमर और ₹ कैलकुलेटर काम करते रहते हैं। लॉगिन, अनुवाद, विज्ञापन और नए अपडेट के लिए इंटरनेट ज़रूरी है। हर रेसिपी को पहले बार ऑनलाइन खोलना आवश्यक है।'
              : 'Zaayka is a PWA. The homepage, /recipes and recipe pages you have already opened are cached by the browser and can be reopened without a connection. Timers and the ₹ calculator continue to work on a loaded page. Sign-in, translation, ads and fresh updates need the internet; open each recipe once online before relying on it offline.'}
          </p>
        </section>

        <section className="rounded-2xl border border-orange-200 dark:border-[#3A2A1E] bg-[#FCEEE3]/60 dark:bg-[#241C16] p-5 sm:p-7 space-y-3">
          <h2 className="text-lg font-black text-[#1F2937] dark:text-white">{content.cta.title}</h2>
          <p className="text-sm text-neutral-700 dark:text-neutral-300">{content.cta.body}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={withLang(content.cta.primaryPath)}
              onClick={(e) => go(content.cta.primaryPath, e)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-black uppercase tracking-wider transition-colors"
            >
              {content.cta.primaryLabel}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={withLang(content.cta.secondaryPath)}
              onClick={(e) => go(content.cta.secondaryPath, e)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-neutral-800 border border-orange-200 dark:border-neutral-700 text-[#9A3412] dark:text-orange-300 text-xs font-black uppercase tracking-wider hover:border-[#C2410C] transition-colors"
            >
              {content.cta.secondaryLabel}
            </a>
          </div>
        </section>

        <p className="text-center text-[11px] text-neutral-500 dark:text-neutral-400">
          {isHi
            ? `यह पृष्ठ अंतिम बार ${lastUpdatedDisplay} को समीक्षित किया गया था।`
            : `This page was last reviewed on ${lastUpdatedDisplay}.`}
        </p>
      </div>
    </div>
  );
}
