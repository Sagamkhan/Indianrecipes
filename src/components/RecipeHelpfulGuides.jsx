import React from 'react';
import {
  AlertTriangle,
  RefreshCw,
  Snowflake,
  Utensils,
  Wrench,
  ArrowRight
} from 'lucide-react';

/**
 * RecipeHelpfulGuides
 * ---------------------------------------------------------------------------
 * Renders the five optional "helpful guide" blocks for a recipe:
 * common mistakes, substitutions, storage/reheating, serving suggestions and
 * a troubleshooting table. Content comes from src/data/recipeHelpfulGuides.js.
 *
 * Nothing renders when `guide` is null, so recipes without populated content
 * keep their existing layout untouched.
 *
 * EDITORIAL WORD-COUNT GUIDELINE
 * Expanded recipe pages should reach 800–1,200 words of editorial depth
 * (intro/story + these blocks + FAQs). Full pages also contain ingredient
 * tables and numbered steps and may run longer. Keep each block under 150
 * words, specific and scannable. No hype, no filler.
 */
export default function RecipeHelpfulGuides({ guide, lang = 'en' }) {
  if (!guide) return null;

  const isHi = lang === 'hi';
  const mistakes = guide.commonMistakes;
  const substitutions = guide.substitutions;
  const storage = guide.storageAndReheating;
  const serving = guide.servingSuggestions;
  const troubleshooting = guide.troubleshooting;

  const sectionShell =
    'bg-white dark:bg-[#1E1E1E] rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-5 sm:p-7 space-y-4 scroll-mt-24';

  const sectionTitle =
    'text-base sm:text-lg font-black text-[#1F2937] dark:text-white flex items-center gap-2';

  return (
    <section aria-labelledby="practical-kitchen-guide" className="space-y-5">
      {/* Header */}
      <div className="rounded-3xl border border-orange-200/70 dark:border-[#3A2A1E] bg-[#FCEEE3]/60 dark:bg-[#241C16] p-5 sm:p-7 space-y-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300">
          <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
          {guide.eyebrow || (isHi ? 'व्यावहारिक रसोई गाइड' : 'Practical Kitchen Guide')}
        </span>
        <h2
          id="practical-kitchen-guide"
          className="text-xl sm:text-2xl font-black tracking-tight text-[#1F2937] dark:text-white"
        >
          {isHi ? 'इस रेसिपी को बेहतर बनाने के लिए' : 'Cook It Better: Mistakes, Swaps & Leftovers'}
        </h2>
        {guide.intro && (
          <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 max-w-3xl">
            {guide.intro}
          </p>
        )}
      </div>

      {/* 1. Common mistakes */}
      {mistakes?.items?.length > 0 && (
        <section id="common-mistakes" aria-labelledby="common-mistakes-heading" className={sectionShell}>
          <h2 id="common-mistakes-heading" className={sectionTitle}>
            <AlertTriangle className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
            {mistakes.heading || (isHi ? 'आम गलतियाँ' : 'Common Mistakes')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {mistakes.items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-[#181818] p-4 space-y-2"
              >
                <div className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#C2410C] text-white text-[11px] font-black flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <h3 className="text-sm font-bold text-[#1F2937] dark:text-white leading-snug pt-0.5">
                    {item.mistake}
                  </h3>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    {isHi ? 'उपाय: ' : 'Fix: '}
                  </span>
                  {item.fix}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 2. Substitutions */}
      {substitutions?.items?.length > 0 && (
        <section id="ingredient-substitutions" aria-labelledby="substitutions-heading" className={sectionShell}>
          <h2 id="substitutions-heading" className={sectionTitle}>
            <RefreshCw className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
            {substitutions.heading || (isHi ? 'सामग्री के विकल्प' : 'Ingredient Substitutions')}
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {substitutions.items.map((item, idx) => (
              <li
                key={idx}
                className="rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-[#181818] p-4 space-y-1.5"
              >
                <div className="flex flex-wrap items-center gap-1.5 text-sm font-bold text-[#1F2937] dark:text-white">
                  <span>{item.ingredient}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-300" aria-hidden="true" />
                  <span className="text-[#9A3412] dark:text-orange-300">{item.swap}</span>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {item.impact}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 3. Storage & reheating */}
      {storage && (
        <section id="storage-reheating" aria-labelledby="storage-heading" className={sectionShell}>
          <h2 id="storage-heading" className={sectionTitle}>
            <Snowflake className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
            {storage.heading || (isHi ? 'भंडारण और दोबारा गर्म करना' : 'Storage & Reheating')}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/20 p-4">
              <span className="block text-[11px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                {isHi ? 'फ्रिज में' : 'In the fridge'}
              </span>
              <span className="block text-base font-black text-emerald-900 dark:text-emerald-200 pt-0.5">
                {storage.fridgeDays}
              </span>
            </div>
            <div className="rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/20 p-4">
              <span className="block text-[11px] font-black uppercase tracking-wider text-sky-800 dark:text-sky-300">
                {isHi ? 'फ्रीज़र में' : 'In the freezer'}
              </span>
              <span className="block text-base font-black text-sky-900 dark:text-sky-200 pt-0.5">
                {storage.freezerDays}
              </span>
            </div>
          </div>

          {storage.storageNotes && (
            <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700 dark:text-neutral-300">
              {storage.storageNotes}
            </p>
          )}

          {storage.reheatingSteps?.length > 0 && (
            <div className="space-y-2 pt-1">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300">
                {isHi ? 'दोबारा गर्म करने का तरीका' : 'How to reheat'}
              </h3>
              <ol className="space-y-2">
                {storage.reheatingSteps.map((step, idx) => (
                  <li key={idx} className="flex gap-2.5 text-xs sm:text-[13px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                    <span className="w-5 h-5 rounded-full bg-[#FCEEE3] dark:bg-[#2A211B] text-[#9A3412] dark:text-orange-300 text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>
      )}

      {/* 4. Serving suggestions */}
      {serving?.items?.length > 0 && (
        <section id="serving-suggestions" aria-labelledby="serving-heading" className={sectionShell}>
          <h2 id="serving-heading" className={sectionTitle}>
            <Utensils className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
            {serving.heading || (isHi ? 'परोसने के सुझाव' : 'Serving Suggestions')}
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {serving.items.map((item, idx) => (
              <li
                key={idx}
                className="rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-[#181818] p-4 space-y-1"
              >
                <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">{item.pairing}</h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {item.why}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 5. Troubleshooting table */}
      {troubleshooting?.rows?.length > 0 && (
        <section id="troubleshooting" aria-labelledby="troubleshooting-heading" className={sectionShell}>
          <h2 id="troubleshooting-heading" className={sectionTitle}>
            <Wrench className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
            {troubleshooting.heading || (isHi ? 'समस्या-समाधान' : 'Troubleshooting')}
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E]">
            <table className="w-full min-w-[620px] text-left text-xs sm:text-[13px] border-collapse">
              <caption className="sr-only">
                {isHi
                  ? 'समस्या, कारण और समाधान की तालिका'
                  : 'Troubleshooting table: problem, cause and fix'}
              </caption>
              <thead>
                <tr className="bg-[#FCEEE3] dark:bg-[#241C16]">
                  {(troubleshooting.columns || ['Problem', 'Cause', 'Fix']).map((column, idx) => (
                    <th
                      key={idx}
                      scope="col"
                      className="px-4 py-3 text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {troubleshooting.rows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-t border-[#F3E5D8] dark:border-[#2E2E2E] align-top"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3 font-bold text-[#1F2937] dark:text-white text-left"
                    >
                      {row.problem}
                    </th>
                    <td className="px-4 py-3 text-neutral-700 dark:text-neutral-300">{row.cause}</td>
                    <td className="px-4 py-3 text-neutral-700 dark:text-neutral-300">{row.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </section>
  );
}
