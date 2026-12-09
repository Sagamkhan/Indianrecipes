import React, { useState } from 'react';
import { getRegionBadge } from '../utils/recipeLabels';
import { useRecipes } from '../context/RecipeContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  Heart, Users, Calendar, Plus, Trash2, ChefHat, 
  Sparkles, CheckCircle2, ShieldAlert
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { getTotalMins } from '../utils/recipeTime.js';
import { ZaaykaEmblem } from '../components/ZaaykaLogo';

export default function FamilyPreferencesPage({ onSelectRecipe }) {
  const { 
    recipes, savedRecipeIds, toggleSaveRecipe, familyMealPlans, 
    addMealPlan, removeMealPlan, openCookingMode 
  } = useRecipes();
  const { t } = useLanguage();

  const [activeSubTab, setActiveSubTab] = useState('saved'); // 'saved', 'mealPlan', 'members'
  
  // New meal form state
  const [newDay, setNewDay] = useState('Monday');
  const [newMealType, setNewMealType] = useState('dinner');
  const [newRecipeId, setNewRecipeId] = useState(recipes[0]?.id || '');
  const [newNote, setNewNote] = useState('');

  // Family members state
  const [familyMembers, setFamilyMembers] = useState([
    { id: 'f-1', name: 'Grandma (Dadi Ji)', diet: 'Satvik / Jain (No Onion, No Garlic)', favDish: 'Khichdi & Kadhi' },
    { id: 'f-2', name: 'Father (Papa)', diet: 'Low Oil & High Fiber', favDish: 'Dal Makhani & Missi Roti' },
    { id: 'f-3', name: 'Kids (Aarav & Siya)', diet: 'Kids Friendly (Mild Spices, No Green Chillies)', favDish: 'Mysore Masala Dosa' }
  ]);

  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberDiet, setNewMemberDiet] = useState('');

  const savedRecipesList = recipes.filter(r => savedRecipeIds.includes(r.id));

  const handleAddMeal = (e) => {
    e.preventDefault();
    const recipeObj = recipes.find(r => r.id === newRecipeId);
    addMealPlan({
      day: newDay,
      mealType: newMealType,
      recipeId: newRecipeId,
      dishName: recipeObj?.title || 'Delicious Recipe',
      note: newNote || 'Family meal'
    });
    setNewNote('');
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    setFamilyMembers(prev => [
      ...prev,
      { id: 'f-' + Date.now(), name: newMemberName, diet: newMemberDiet || 'Normal', favDish: 'To be decided' }
    ]);
    setNewMemberName('');
    setNewMemberDiet('');
  };

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <div className="space-y-6 pb-12">
      <SEOHead
        title="Family Favorites & Weekly Indian Meal Planner"
        description="Organize your household favorite Indian curries, weekly dinner meal plans, and customized dietary preferences."
        canonical="/family-favorites"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Family Favorites', item: '/family-favorites' }
        ]}
      />
      
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-transparent p-6 sm:p-8 rounded-3xl border border-orange-200 dark:border-spice-darkBorder">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zaayka-100 dark:bg-zaayka-950/60 text-zaayka-700 dark:text-zaayka-300 text-xs font-bold">
            <Heart className="w-4 h-4" />
            <span>{t('familyTitle', 'Parivar Ki Pasand')}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white">
            Family Preferences & Meal Planner
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {t('familySubtitle', 'Personalized meal planning and dietary preferences for your loved ones')}
          </p>
        </div>

        {/* Sub-Tab Navigation */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-orange-200/60 dark:border-spice-darkBorder">
          <button
            onClick={() => setActiveSubTab('saved')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeSubTab === 'saved'
                ? 'bg-zaayka-600 text-white shadow-sm'
                : 'bg-white dark:bg-spice-darkCard text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-spice-darkBorder'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Saved Recipes ({savedRecipesList.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('mealPlan')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeSubTab === 'mealPlan'
                ? 'bg-zaayka-600 text-white shadow-sm'
                : 'bg-white dark:bg-spice-darkCard text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-spice-darkBorder'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Weekly Meal Schedule ({familyMealPlans.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('members')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeSubTab === 'members'
                ? 'bg-zaayka-600 text-white shadow-sm'
                : 'bg-white dark:bg-spice-darkCard text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-spice-darkBorder'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Family Profiles ({familyMembers.length})</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          SUB-TAB 1: SAVED RECIPES (FAVORITES)
      ========================================================================= */}
      {activeSubTab === 'saved' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-neutral-900 dark:text-white">
              Your Bookmarked Recipes
            </h2>
            <span className="text-xs text-neutral-500">
              {savedRecipesList.length} recipes saved
            </span>
          </div>

          {savedRecipesList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {savedRecipesList.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-white dark:bg-spice-darkCard rounded-3xl p-4 border border-orange-100 dark:border-spice-darkBorder shadow-xs hover:shadow-warm transition flex items-center gap-3.5"
                >
                  {rec.image_url ? (
                    <img
                      src={rec.image_url}
                      alt={rec.title}
                      className="w-20 h-20 rounded-2xl object-cover shrink-0 cursor-pointer"
                      onClick={() => onSelectRecipe(rec)}
                    />
                  ) : (
                    <div
                      className="w-20 h-20 rounded-2xl bg-[#FCEEE3] dark:bg-[#251D18] border border-orange-200/60 dark:border-neutral-800 flex items-center justify-center shrink-0 cursor-pointer"
                      onClick={() => onSelectRecipe(rec)}
                      aria-hidden="true"
                    >
                      <ZaaykaEmblem className="w-9 h-9" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3
                      onClick={() => onSelectRecipe(rec)}
                      className="text-xs font-bold text-neutral-900 dark:text-white hover:text-zaayka-600 cursor-pointer truncate"
                    >
                      {rec.title}
                    </h3>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      {getRegionBadge(rec)} • {getTotalMins(rec)} mins
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => openCookingMode(rec)}
                        className="px-2.5 py-1 rounded-lg bg-zaayka-600 hover:bg-zaayka-700 text-white text-[10px] font-bold flex items-center gap-1"
                      >
                        <ChefHat className="w-3 h-3" />
                        <span>Cook</span>
                      </button>
                      <button
                        onClick={() => toggleSaveRecipe(rec.id)}
                        className="p-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400 hover:text-rose-500"
                        title="Remove bookmark"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-spice-darkCard rounded-3xl border border-dashed border-neutral-300 dark:border-neutral-800 p-6">
              <Heart className="w-10 h-10 text-neutral-400 mx-auto mb-2" />
              <h3 className="text-sm font-bold text-neutral-800 dark:text-neutral-200">
                No saved recipes yet
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Tap the heart icon on any recipe to save it here for quick access.
              </p>
              <a
                href="#/recipes"
                className="inline-block mt-3 px-4 py-2 rounded-full bg-zaayka-600 hover:bg-zaayka-700 text-white font-bold text-xs transition shadow-xs"
              >
                Browse All Recipes →
              </a>
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          SUB-TAB 2: WEEKLY MEAL PLANNER
      ========================================================================= */}
      {activeSubTab === 'mealPlan' && (
        <div className="space-y-6">
          
          {/* Add Meal Form */}
          <form onSubmit={handleAddMeal} className="bg-white dark:bg-spice-darkCard p-5 rounded-3xl border border-orange-100 dark:border-spice-darkBorder shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider">
              Schedule Next Family Meal
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-[10px] text-neutral-400 block mb-1 font-semibold">Day of Week</label>
                <select
                  value={newDay}
                  onChange={(e) => setNewDay(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-100 dark:bg-spice-darkBorder/40 text-xs text-neutral-800 dark:text-neutral-200 outline-none"
                >
                  {daysOfWeek.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 block mb-1 font-semibold">Meal Type</label>
                <select
                  value={newMealType}
                  onChange={(e) => setNewMealType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-100 dark:bg-spice-darkBorder/40 text-xs text-neutral-800 dark:text-neutral-200 outline-none"
                >
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="dinner">Dinner</option>
                  <option value="snack">Evening Snack</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 block mb-1 font-semibold">Recipe</label>
                <select
                  value={newRecipeId}
                  onChange={(e) => setNewRecipeId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-100 dark:bg-spice-darkBorder/40 text-xs text-neutral-800 dark:text-neutral-200 outline-none"
                >
                  {recipes.map(r => (
                    <option key={r.id} value={r.id}>{r.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 block mb-1 font-semibold">Family Note</label>
                <input
                  type="text"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="e.g. Less spicy for kids"
                  className="w-full px-3 py-2 rounded-xl bg-neutral-100 dark:bg-spice-darkBorder/40 text-xs text-neutral-800 dark:text-neutral-200 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-4 py-2 bg-zaayka-600 hover:bg-zaayka-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add to Meal Schedule</span>
            </button>
          </form>

          {/* Scheduled Meals List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {familyMealPlans.map((plan) => (
              <div
                key={plan.id}
                className="p-4 rounded-2xl bg-white dark:bg-spice-darkCard border border-orange-100 dark:border-spice-darkBorder shadow-xs flex items-start justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-zaayka-100 dark:bg-zaayka-950/60 text-zaayka-700 dark:text-zaayka-300 text-[10px] font-bold uppercase">
                      {plan.day} • {plan.mealType}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-neutral-900 dark:text-white mt-1.5">
                    {plan.dishName}
                  </h4>
                  {plan.note && (
                    <p className="text-[11px] text-neutral-500 mt-0.5 italic">
                      "{plan.note}"
                    </p>
                  )}
                </div>

                <button
                  onClick={() => removeMealPlan(plan.id)}
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-rose-500 transition"
                  title="Remove from schedule"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* =========================================================================
          SUB-TAB 3: FAMILY PROFILES & DIETARY RULES
      ========================================================================= */}
      {activeSubTab === 'members' && (
        <div className="space-y-6">
          
          {/* Add Member Form */}
          <form onSubmit={handleAddMember} className="bg-white dark:bg-spice-darkCard p-5 rounded-3xl border border-orange-100 dark:border-spice-darkBorder shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider">
              Add Family Member Dietary Profile
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                placeholder="Family Member Name (e.g. Didi / Uncle / Sonu)..."
                className="px-3.5 py-2.5 rounded-xl bg-neutral-100 dark:bg-spice-darkBorder/40 text-xs text-neutral-800 dark:text-neutral-200 outline-none"
              />
              <input
                type="text"
                value={newMemberDiet}
                onChange={(e) => setNewMemberDiet(e.target.value)}
                placeholder="Dietary Preference (e.g. Gluten Free, Diabetic, Jain, Kids)..."
                className="px-3.5 py-2.5 rounded-xl bg-neutral-100 dark:bg-spice-darkBorder/40 text-xs text-neutral-800 dark:text-neutral-200 outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-zaayka-600 hover:bg-zaayka-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Save Member Profile</span>
            </button>
          </form>

          {/* Members List */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {familyMembers.map((member) => (
              <div
                key={member.id}
                className="p-5 rounded-3xl bg-white dark:bg-spice-darkCard border border-orange-100 dark:border-spice-darkBorder shadow-xs space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 flex items-center justify-center font-bold text-sm">
                    {member.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                      {member.name}
                    </h4>
                    <span className="text-[10px] text-neutral-400">Family Profile</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-50 dark:bg-[#19120e] text-xs space-y-1">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">Dietary Rule</span>
                  <p className="text-neutral-700 dark:text-neutral-300 font-medium">{member.diet}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
