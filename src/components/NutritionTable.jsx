import React from 'react';

/**
 * Reusable Nutrition Table Template (per serving).
 * Renders only when real nutrition data exists.
 * Supports both prop signatures:
 *  - { recipe, currentLang, className }
 *  - { nutrition, servings, multiplier } (legacy)
 */
export default function NutritionTable({ recipe, nutrition, servings, multiplier = 1, currentLang = 'en', className = '' }) {
  const src = recipe || nutrition || {};
  const n = (recipe?.nutrition && typeof recipe.nutrition === 'object') ? recipe.nutrition : (src.nutrition && typeof src.nutrition === 'object' ? src.nutrition : {});
  const get = (...keys) => {
    for (const k of keys) {
      const v = Number(src[k] ?? n[k]);
      if (Number.isFinite(v) && v > 0) return v;
    }
    return null;
  };
  const calories = get('calories');
  const protein = get('protein_g', 'protein');
  const carbs = get('carbs_g', 'carbohydrates', 'carbs');
  const fat = get('fat_g', 'fat');
  const fiber = get('fiber_g', 'fiber');

  const rows = [
    { key: 'calories', label: currentLang === 'hi' ? 'कैलोरी' : 'Calories', value: calories != null ? `${Math.round(calories * multiplier)} kcal` : null },
    { key: 'protein', label: currentLang === 'hi' ? 'प्रोटीन' : 'Protein', value: protein != null ? `${Math.round(protein * multiplier)} g` : null },
    { key: 'carbs', label: currentLang === 'hi' ? 'कार्ब्स' : 'Carbs', value: carbs != null ? `${Math.round(carbs * multiplier)} g` : null },
    { key: 'fat', label: currentLang === 'hi' ? 'फैट' : 'Fat', value: fat != null ? `${Math.round(fat * multiplier)} g` : null },
    { key: 'fiber', label: currentLang === 'hi' ? 'फाइबर' : 'Fiber', value: fiber != null ? `${Math.round(fiber * multiplier)} g` : null },
  ].filter(r => r.value);

  if (rows.length === 0) return null;

  const dataSource = src.nutrition_source || src.nutritionSource || n.source || (currentLang === 'hi'
    ? 'सामग्री से अनुमानित; USDA या Indian Food Composition Tables (IFCT 2017) के संदर्भ में गणना।'
    : 'Estimated from ingredients using USDA or Indian Food Composition Tables (IFCT 2017) as reference.');

  return (
    <section className={`bg-white dark:bg-[#1E1E1E] p-5 sm:p-6 rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-3 ${className}`} aria-label={currentLang === 'hi' ? 'प्रति सर्विंग पोषण जानकारी' : 'Nutrition per serving'}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base sm:text-lg font-black text-[#1F2937] dark:text-white">
          {currentLang === 'hi' ? 'पोषण जानकारी (प्रति सर्विंग)' : 'Nutrition per Serving'}
        </h3>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FCEEE3] text-[#9A3412] uppercase tracking-wider">
          {currentLang === 'hi' ? 'अनुमान' : 'Estimate'}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left border-b border-[#F3E5D8] dark:border-neutral-700">
              <th className="py-2 pr-3 font-bold text-neutral-700 dark:text-neutral-300">{currentLang === 'hi' ? 'पोषक तत्व' : 'Nutrient'}</th>
              <th className="py-2 font-bold text-neutral-700 dark:text-neutral-300">{currentLang === 'hi' ? 'मात्रा' : 'Amount'}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.key} className="border-b border-[#F7EFE5] dark:border-neutral-800 last:border-0">
                <td className="py-2 pr-3 text-neutral-600 dark:text-neutral-400">{r.label}</td>
                <td className="py-2 font-semibold text-[#1F2937] dark:text-neutral-200">{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
        <strong>{currentLang === 'hi' ? 'डेटा स्रोत:' : 'Data source:'}</strong> {dataSource}
      </p>
      <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
        {currentLang === 'hi'
          ? 'खाना पकाने का समय हमारी घरेलू रसोई में परखा गया मार्गदर्शन है। पोषण मान अनुमानित हैं। ब्रांड, सर्विंग साइज़ और पकाने की विधि के अनुसार मान बदल सकते हैं।'
          : 'Cooking times are tested in our home kitchen. Nutrition values are estimates. Values may vary by ingredient brand, serving size, and cooking method.'}
      </p>
    </section>
  );
}
