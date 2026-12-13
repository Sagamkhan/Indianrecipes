import React, { useState } from 'react';
import { X, Plus, Trash2, CheckCircle2, Flame, Image } from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage } from '../context/LanguageContext';

export default function SubmitRecipeModal({ isOpen, onClose }) {
  const { setRecipes } = useRecipes();
  const { currentLang } = useLanguage() || { currentLang: 'en' };
  const isHi = currentLang === 'hi';

  const [title, setTitle] = useState('');
  const [cuisineRegion, setCuisineRegion] = useState('North Indian');
  const [dietaryType, setDietaryType] = useState('veg');
  const [difficulty, setDifficulty] = useState('Easy');
  const [prepTime, setPrepTime] = useState(15);
  const [cookTime, setCookTime] = useState(25);
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [ingredients, setIngredients] = useState([
    { name: 'Paneer / Veggies', quantity: 200, unit: 'g', category: 'Dairy' },
    { name: 'Garam Masala', quantity: 1, unit: 'tsp', category: 'Spices' }
  ]);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleAddIngredient = () => {
    setIngredients(prev => [...prev, { name: '', quantity: 1, unit: 'cup', category: 'Spices' }]);
  };

  const handleUpdateIngredient = (index, field, value) => {
    setIngredients(prev => prev.map((item, i) => i === index ? { ...item, [field]: value } : item));
  };

  const handleRemoveIngredient = (index) => {
    setIngredients(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newRecipe = {
      id: 'user-rec-' + Date.now(),
      slug: title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      title,
      cuisine_region: cuisineRegion,
      dietary_type: dietaryType,
      difficulty,
      prep_time_mins: Number(prepTime),
      cook_time_mins: Number(cookTime),
      servings: 4,
      calories: 380,
      protein_g: 14,
      carbs_g: 40,
      fat_g: 16,
      fiber_g: 5,
      description:
        description ||
        (isHi
          ? 'समुदाय के शेफ द्वारा साझा की गई स्वादिष्ट घर की बनी भारतीय रेसिपी।'
          : 'Delicious homemade Indian recipe shared by community chef.'),
      image_url: imageUrl || '',
      ingredients: ingredients.filter(i => i.name.trim()),
      steps: isHi
        ? [
            { step_number: 1, instruction: 'सभी ताज़ी सामग्री तैयार करें, पैन में घी या तेल गर्म करें।', timer_seconds: 180, tip: 'आंच मध्यम रखें।' },
            { step_number: 2, instruction: 'खुशबू आने तक पकाएं और ताज़े कटे हरे धनिये से सजाएं।', timer_seconds: 300, tip: 'गरमा-गरम परोसें।' }
          ]
        : [
            { step_number: 1, instruction: 'Prep all fresh ingredients, heat ghee or oil in a pan.', timer_seconds: 180, tip: 'Keep heat medium.' },
            { step_number: 2, instruction: 'Cook until aromatic and garnish with freshly chopped coriander.', timer_seconds: 300, tip: 'Serve piping hot.' }
          ],
      created_at: new Date().toISOString()
    };

    setRecipes(prev => [newRecipe, ...prev]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1800);
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-xl bg-white dark:bg-brand-darkCard rounded-2xl shadow-2xl border border-brand-border dark:border-brand-darkBorder p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-brand-border dark:border-brand-darkBorder">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-zaayka-600 text-white flex items-center justify-center">
              <Plus className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-brand-charcoal dark:text-neutral-100">
              {isHi ? 'अपनी रेसिपी साझा करें' : 'Submit Your Own Recipe'}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label={isHi ? 'बंद करें' : 'Close'}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h4 className="text-base font-bold text-neutral-900 dark:text-white">
              {isHi ? 'रेसिपी सफलतापूर्वक जमा हो गई!' : 'Recipe Submitted Successfully!'}
            </h4>
            <p className="text-xs text-neutral-500">
              {isHi ? 'आपकी रेसिपी ज़ायका में जोड़ दी गई है।' : 'Your recipe has been added to Zaayka.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div>
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                {isHi ? 'रेसिपी का नाम' : 'Recipe Title'}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={isHi ? 'जैसे: दादी माँ की स्पेशल दाल तड़का' : "e.g. Grandma's Special Dal Tadka"}
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-brand-darkBorder/40 border border-neutral-200 dark:border-brand-darkBorder text-xs text-brand-charcoal dark:text-neutral-100 outline-none focus:border-zaayka-500"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                  {isHi ? 'व्यंजन शैली' : 'Cuisine'}
                </label>
                <select
                  value={cuisineRegion}
                  onChange={(e) => setCuisineRegion(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-neutral-50 dark:bg-brand-darkBorder/40 border border-neutral-200 dark:border-brand-darkBorder text-xs text-brand-charcoal dark:text-neutral-100 outline-none"
                >
                  <option value="North Indian">{isHi ? 'उत्तर भारतीय' : 'North Indian'}</option>
                  <option value="South Indian">{isHi ? 'दक्षिण भारतीय' : 'South Indian'}</option>
                  <option value="Mughlai">{isHi ? 'मुगलई' : 'Mughlai'}</option>
                  <option value="Gujarati">{isHi ? 'गुजराती' : 'Gujarati'}</option>
                  <option value="Bengali">{isHi ? 'बंगाली' : 'Bengali'}</option>
                  <option value="Maharashtrian">{isHi ? 'महाराष्ट्रीयन' : 'Maharashtrian'}</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                  {isHi ? 'आहार प्रकार' : 'Diet'}
                </label>
                <select
                  value={dietaryType}
                  onChange={(e) => setDietaryType(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-neutral-50 dark:bg-brand-darkBorder/40 border border-neutral-200 dark:border-brand-darkBorder text-xs text-brand-charcoal dark:text-neutral-100 outline-none"
                >
                  <option value="veg">{isHi ? 'शुद्ध शाकाहारी' : 'Pure Veg'}</option>
                  <option value="non_veg">{isHi ? 'मांसाहारी' : 'Non-Veg'}</option>
                  <option value="jain">{isHi ? 'जैन / सात्विक' : 'Jain / Satvik'}</option>
                  <option value="vegan">{isHi ? 'वीगन' : 'Vegan'}</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                  {isHi ? 'तैयारी (मिनट)' : 'Prep (mins)'}
                </label>
                <input
                  type="number"
                  value={prepTime}
                  onChange={(e) => setPrepTime(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-neutral-50 dark:bg-brand-darkBorder/40 border border-neutral-200 dark:border-brand-darkBorder text-xs text-brand-charcoal dark:text-neutral-100 outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                  {isHi ? 'पकाने में (मिनट)' : 'Cook (mins)'}
                </label>
                <input
                  type="number"
                  value={cookTime}
                  onChange={(e) => setCookTime(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-neutral-50 dark:bg-brand-darkBorder/40 border border-neutral-200 dark:border-brand-darkBorder text-xs text-brand-charcoal dark:text-neutral-100 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                {isHi ? 'विवरण' : 'Description'}
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={isHi ? 'संक्षेप में बताएं कि इस व्यंजन को क्या खास बनाता है...' : 'Briefly describe what makes this dish authentic...'}
                className="w-full px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-brand-darkBorder/40 border border-neutral-200 dark:border-brand-darkBorder text-xs text-brand-charcoal dark:text-neutral-100 outline-none"
              />
            </div>

            {/* Ingredients Section */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                  {isHi ? 'मुख्य सामग्री' : 'Key Ingredients'}
                </label>
                <button
                  type="button"
                  onClick={handleAddIngredient}
                  className="text-xs font-bold text-zaayka-600 hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> {isHi ? 'सामग्री जोड़ें' : 'Add Item'}
                </button>
              </div>

              <div className="space-y-2">
                {ingredients.map((ing, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder={isHi ? 'सामग्री का नाम' : 'Ingredient name'}
                      value={ing.name}
                      onChange={(e) => handleUpdateIngredient(idx, 'name', e.target.value)}
                      className="flex-1 px-3 py-1.5 rounded-lg bg-neutral-50 dark:bg-brand-darkBorder/40 border border-neutral-200 dark:border-brand-darkBorder text-xs outline-none"
                    />
                    <input
                      type="number"
                      placeholder={isHi ? 'मात्रा' : 'Qty'}
                      value={ing.quantity}
                      onChange={(e) => handleUpdateIngredient(idx, 'quantity', e.target.value)}
                      className="w-16 px-2 py-1.5 rounded-lg bg-neutral-50 dark:bg-brand-darkBorder/40 border border-neutral-200 dark:border-brand-darkBorder text-xs outline-none"
                    />
                    <input
                      type="text"
                      placeholder={isHi ? 'इकाई' : 'Unit'}
                      value={ing.unit}
                      onChange={(e) => handleUpdateIngredient(idx, 'unit', e.target.value)}
                      className="w-16 px-2 py-1.5 rounded-lg bg-neutral-50 dark:bg-brand-darkBorder/40 border border-neutral-200 dark:border-brand-darkBorder text-xs outline-none"
                    />
                    {ingredients.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveIngredient(idx)}
                        className="p-1 text-neutral-400 hover:text-rose-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-r from-zaayka-500 to-zaayka-600 hover:from-zaayka-600 hover:to-zaayka-700 text-white font-bold text-xs shadow-warm transition"
            >
              {isHi ? 'ज़ायका पर रेसिपी प्रकाशित करें' : 'Publish Recipe to Zaayka'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
