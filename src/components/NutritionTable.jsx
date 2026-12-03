import React from 'react';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * NutritionTable — reusable, accessible, mobile-first Nutrition Facts table.
 *
 * Renders ONLY when the recipe has at least one real, positive nutrition value.
 * Missing fields are omitted entirely (never shown as 0 or blank placeholders).
 *
 * Expected `nutrition` shape (all optional, per base serving):
 *   { calories, protein_g, carbs_g, fat_g, fiber_g }
 *
 * `multiplier` lets the recipe page scale values to the user-selected servings.
 */
export default function NutritionTable({
  nutrition = {},
  servings = 1,
  multiplier = 1,
  className = ''
}) {
  const { t } = useLanguage();

  const label = (key, fallback) => {
    const translated = typeof t === 'function' ? t(key, fallback) : fallback;
    return translated || fallback;
  };

  const scale = (raw) => {
    const num = Number(raw);
    if (!Number.isFinite(num) || num <= 0) return null;
    return Math.round(num * (Number.isFinite(multiplier) && multiplier > 0 ? multiplier : 1));
  };

  const rows = [
    {
      key: 'calories',
      label: label('calories', 'Calories'),
      value: scale(nutrition.calories),
      unit: label('kcal', 'kcal'),
      accent: 'text-[#F97316]'
    },
    {
      key: 'protein',
      label: label('protein', 'Protein'),
      value: scale(nutrition.protein_g),
      unit: label('grams', 'g'),
      accent: 'text-blue-600 dark:text-blue-400'
    },
    {
      key: 'carbs',
      label: label('carbs', 'Carbohydrates'),
      value: scale(nutrition.carbs_g),
      unit: label('grams', 'g'),
      accent: 'text-amber-600 dark:text-amber-400'
    },
    {
      key: 'fat',
      label: label('fat', 'Fat'),
      value: scale(nutrition.fat_g),
      unit: label('grams', 'g'),
      accent: 'text-rose-600 dark:text-rose-400'
    },
    {
      key: 'fiber',
      label: label('fiber', 'Fiber'),
      value: scale(nutrition.fiber_g),
      unit: label('grams', 'g'),
      accent: 'text-emerald-600 dark:text-emerald-400'
    }
  ].filter((row) => row.value !== null);

  // Never render an empty table — only real nutrition data is shown.
  if (rows.length === 0) return null;

  const servingCount = Number(servings) > 0 ? Number(servings) : 1;
  const headingId = 'nutrition-facts-heading';
  const disclaimerId = 'nutrition-facts-disclaimer';

  return (
    <section
      aria-labelledby={headingId}
      aria-describedby={disclaimerId}
      className={`bg-white dark:bg-[#1E1E1E] p-4 sm:p-6 lg:p-8 sm:rounded-3xl border-y sm:border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-none sm:shadow-warm space-y-4 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
          <h2 id={headingId} className="text-sm sm:text-base font-black text-[#1F2937] dark:text-white">
            {label('nutritionTitle', 'Nutrition Facts')}
          </h2>
        </div>
        <span className="text-[11px] text-neutral-500 dark:text-neutral-400 font-medium">
          {label('nutritionPerServing', 'Per serving')} · {servingCount}{' '}
          {servingCount === 1
            ? label('person', 'person')
            : label('people', 'people')}
        </span>
      </div>

      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">
          {label('nutritionTableCaption', 'Per-serving nutrition values for this recipe')}
        </caption>
        <thead>
          <tr className="border-b border-[#F3E5D8] dark:border-[#2E2E2E]">
            <th scope="col" className="py-2 text-left text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              {label('nutrient', 'Nutrient')}
            </th>
            <th scope="col" className="py-2 text-right text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              {label('amountPerServing', 'Amount per serving')}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-b border-[#F3E5D8]/70 dark:border-neutral-800 last:border-b-0">
              <th scope="row" className="py-2.5 text-left font-semibold text-neutral-700 dark:text-neutral-200">
                {row.label}
              </th>
              <td className={`py-2.5 text-right font-black font-mono ${row.accent}`}>
                {row.value}
                <span className="ml-1 text-xs font-semibold text-neutral-500 dark:text-neutral-400">{row.unit}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-300">
        <span className="text-[#9A3412] dark:text-orange-300">{label('dataSourceLabel', 'Data Source')}:</span>{' '}
        {label('nutritionDataSource', 'Indian Food Composition Tables (IFCT 2017)')}
      </p>

      <p id={disclaimerId} className="text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-400">
        {label(
          'nutritionDisclaimer',
          'Values are per serving and are estimates calculated from the listed ingredients using the Indian Food Composition Tables (IFCT 2017). Actual values may vary depending on exact brands, portion sizes, and cooking methods.'
        )}
      </p>
    </section>
  );
}
