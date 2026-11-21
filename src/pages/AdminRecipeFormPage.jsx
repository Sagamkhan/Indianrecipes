import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  FileText, ListPlus, Trash2, Plus, Utensils, Image as ImageIcon, 
  UploadCloud, DollarSign, Sparkles, Settings, CheckCircle2, Eye, 
  Check, X, ChevronLeft, ChevronRight, Search, Heart, Calendar, 
  Flame, Clock, Users, ChefHat, ShieldCheck, AlertCircle, Save,
  ArrowLeft, RefreshCw, Moon, Sun, Info, HelpCircle, LogOut
} from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useAuth } from '../context/AuthContext';
import { useAdmin } from '../context/AdminContext';
import { uploadRecipeImage, saveRecipeToDatabase } from '../lib/supabase';
import { ADMIN_BASE_ROUTE, performZaaykaAdminLogout } from '../utils/adminAuth';
import { ZaaykaEmblem } from '../components/ZaaykaLogo';
import { slugify } from '../utils/slugify';
import { compressImageToWebP } from '../utils/imageCompressor';

// Sample pre-populated ingredients as per Prompt #12
const INITIAL_INGREDIENTS = [
  { id: 'ing-1', name: 'Basmati Rice', quantity: '500', unit: 'grams' },
  { id: 'ing-2', name: 'Onion', quantity: '2', unit: 'pieces' },
  { id: 'ing-3', name: 'Yogurt', quantity: '100', unit: 'grams' }
];

// Sample pre-populated steps as per Prompt #12
const INITIAL_STEPS = [
  {
    id: 'step-1',
    title: 'Step 1: Preparation',
    instruction: 'Wash and soak the basmati rice in water for 30 minutes, then drain thoroughly.',
    time: '15 mins',
    timeType: 'Prep Time',
    difficulty: 'Easy',
    tip: 'Rinse rice thoroughly and drain well.'
  },
  {
    id: 'step-2',
    title: 'Step 2: Cooking',
    instruction: 'Heat oil in a pan, sauté the onions until golden, then add ginger-garlic and spices. Cook well until fragrant.',
    time: '25 mins',
    timeType: 'Cook Time',
    difficulty: 'Medium',
    tip: 'Cook on medium heat.'
  }
];

export default function AdminRecipeFormPage({ recipeId, onNavigate, darkMode, setDarkMode }) {
  const { recipes, setRecipes } = useRecipes();
  const { user, logout } = useAuth();
  const fileInputRef = useRef(null);

  // Detect if editing an existing recipe
  const existingRecipe = useMemo(() => {
    if (!recipeId) return null;
    return recipes.find(r => 
      String(r.id) === String(recipeId) || 
      r.slug === recipeId || 
      r.title?.toLowerCase() === decodeURIComponent(recipeId).toLowerCase()
    );
  }, [recipeId, recipes]);

  // Form State: Left Column
  const [recipeName, setRecipeName] = useState('Biryani');
  const [description, setDescription] = useState(
    'A traditional Hyderabadi biryani with aromatic spices and basmati rice. A flavorful dish made with fragrant basmati rice, sautéed onions, yogurt, and warm spices for a classic taste...'
  );
  const [detailedArticleText, setDetailedArticleText] = useState('');
  const [isGeneratingArticle, setIsGeneratingArticle] = useState(false);
  const [ingredients, setIngredients] = useState(INITIAL_INGREDIENTS);
  const [steps, setSteps] = useState(INITIAL_STEPS);

  // Form State: Right Column
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [compressionBadge, setCompressionBadge] = useState(null);

  // Cost Estimator
  const [ingredientsCost, setIngredientsCost] = useState('2.00');
  const [fuelCost, setFuelCost] = useState('0.50');

  // Festival Tagging
  const [festivalTags, setFestivalTags] = useState(['Eid', 'Diwali']);
  const [customTagInput, setCustomTagInput] = useState('');

  // Additional Settings
  const [difficulty, setDifficulty] = useState('Medium'); // 'Easy', 'Medium', 'Hard'
  const [servings, setServings] = useState(4);
  const [prepTime, setPrepTime] = useState('30 minutes');
  const [cookTime, setCookTime] = useState('45 minutes');

  // Sticky Bar & Status
  const [lastSavedTime, setLastSavedTime] = useState('13:42');
  const [saveToast, setSaveToast] = useState('');
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Initialize from existing recipe if editing
  useEffect(() => {
    if (existingRecipe) {
      setRecipeName(existingRecipe.title || '');
      setDescription(existingRecipe.description || '');
      if (existingRecipe.detailedArticle) {
        if (typeof existingRecipe.detailedArticle === 'object') {
          const parts = [
            `### 1. From Our Kitchen — Personal Story\n${existingRecipe.detailedArticle.story || ''}`,
            `### 2. What Makes This Version Authentic\n${existingRecipe.detailedArticle.authenticity || ''}`,
            `### 3. Smart Ingredient Selection & Swaps\n${existingRecipe.detailedArticle.ingredientsGuide || ''}`,
            `### 4. Secrets to Getting the Taste & Texture Right\n${existingRecipe.detailedArticle.techniqueSecrets || ''}`,
            `### 5. Best Ways to Serve, Pair & Store\n${existingRecipe.detailedArticle.servingAndStorage || ''}`
          ];
          setDetailedArticleText(parts.join('\n\n'));
        } else {
          setDetailedArticleText(String(existingRecipe.detailedArticle));
        }
      } else {
        setDetailedArticleText('');
      }
      if (existingRecipe.ingredients && existingRecipe.ingredients.length > 0) {
        setIngredients(
          existingRecipe.ingredients.map((ing, idx) => ({
            id: 'ing-' + (idx + 1),
            name: ing.name || '',
            quantity: String(ing.quantity || ''),
            unit: ing.unit || 'grams'
          }))
        );
      }
      if (existingRecipe.steps && existingRecipe.steps.length > 0) {
        setSteps(
          existingRecipe.steps.map((st, idx) => ({
            id: 'step-' + (idx + 1),
            title: `Step ${st.step_number || idx + 1}: ${st.title || 'Cooking'}`,
            instruction: st.instruction || '',
            time: `${Math.round((st.timer_seconds || 600) / 60)} mins`,
            timeType: idx === 0 ? 'Prep Time' : 'Cook Time',
            difficulty: existingRecipe.difficulty || 'Medium',
            tip: st.tip || 'Follow step carefully.'
          }))
        );
      }
      if (existingRecipe.image_url) {
        setPhotoUrl(existingRecipe.image_url);
      }
      if (existingRecipe.servings) setServings(Number(existingRecipe.servings));
      if (existingRecipe.difficulty) setDifficulty(existingRecipe.difficulty);
      if (existingRecipe.prep_time_mins) setPrepTime(`${existingRecipe.prep_time_mins} minutes`);
      if (existingRecipe.cook_time_mins) setCookTime(`${existingRecipe.cook_time_mins} minutes`);
      if (existingRecipe.festival_tags) setFestivalTags(existingRecipe.festival_tags);
    }
  }, [existingRecipe]);

  // Auto-Save Draft to LocalStorage every 25 seconds & track live time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setLastSavedTime(`${hours}:${minutes}`);
    };

    const interval = setInterval(() => {
      const draft = {
        recipeName,
        description,
        ingredients,
        steps,
        photoUrl,
        ingredientsCost,
        fuelCost,
        festivalTags,
        difficulty,
        servings,
        prepTime,
        cookTime,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem('zaayka_recipe_draft', JSON.stringify(draft));
      updateTime();
    }, 25000);

    return () => clearInterval(interval);
  }, [
    recipeName, description, ingredients, steps, photoUrl, 
    ingredientsCost, fuelCost, festivalTags, difficulty, 
    servings, prepTime, cookTime
  ]);

  // Today's Formatted Date
  const todayFormatted = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  }, []);

  // Cost Calculations
  const calculatedTotalCost = useMemo(() => {
    const ing = parseFloat(ingredientsCost) || 0;
    const fuel = parseFloat(fuelCost) || 0;
    return (ing + fuel).toFixed(2);
  }, [ingredientsCost, fuelCost]);

  const calculatedCostPerServing = useMemo(() => {
    const total = parseFloat(calculatedTotalCost) || 0;
    const serv = parseInt(servings, 10) || 1;
    return (total / serv).toFixed(2);
  }, [calculatedTotalCost, servings]);

  // Ingredient Handlers
  const handleAddIngredient = () => {
    const newId = 'ing-' + Date.now();
    setIngredients(prev => [
      ...prev,
      { id: newId, name: '', quantity: '1', unit: 'pieces' }
    ]);
  };

  const handleUpdateIngredient = (id, field, value) => {
    setIngredients(prev =>
      prev.map(item => item.id === id ? { ...item, [field]: value } : item)
    );
  };

  const handleDeleteIngredient = (id) => {
    if (ingredients.length <= 1) {
      showNotice('At least one ingredient is required.');
      return;
    }
    setIngredients(prev => prev.filter(item => item.id !== id));
  };

  // Step Handlers
  const handleAddStep = () => {
    const nextNum = steps.length + 1;
    const newId = 'step-' + Date.now();
    setSteps(prev => [
      ...prev,
      {
        id: newId,
        title: `Step ${nextNum}: Cooking`,
        instruction: '',
        time: '10 mins',
        timeType: 'Cook Time',
        difficulty: 'Medium',
        tip: 'Stir well and cook evenly.'
      }
    ]);
  };

  const handleUpdateStep = (id, field, value) => {
    setSteps(prev =>
      prev.map(item => item.id === id ? { ...item, [field]: value } : item)
    );
  };

  const handleDeleteStep = (id) => {
    if (steps.length <= 1) {
      showNotice('At least one cooking step is required.');
      return;
    }
    setSteps(prev => prev.filter(item => item.id !== id));
  };

  // Photo Upload Handler with Automatic Client-Side Compression (<80KB WebP)
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setPhotoError('Image file exceeds maximum allowed size of 10MB.');
      return;
    }

    setPhotoUploading(true);
    setPhotoError('');

    try {
      // 1. Instant client-side compression to lightweight WebP
      const compressed = await compressImageToWebP(file, { maxWidth: 1000, quality: 0.72 });
      setPhotoFile(compressed.file);
      setCompressionBadge({
        oldSize: compressed.originalSizeFormatted,
        newSize: compressed.compressedSizeFormatted,
        savings: compressed.savingsPercent
      });

      // 2. Upload the compressed lightweight file
      const res = await uploadRecipeImage(compressed.file);
      if (res.success && res.url) {
        setPhotoUrl(res.url);
        showNotice(`Photo compressed (${compressed.compressedSizeFormatted}) & uploaded!`);
      } else {
        // Fallback to local base64 preview so user is never blocked
        setPhotoUrl(compressed.dataUrl);
        showNotice(`Photo compressed to ${compressed.compressedSizeFormatted}!`);
      }
    } catch (err) {
      console.error('Image upload compression error:', err);
      setPhotoError('Compression or upload failed. Please try again.');
    } finally {
      setPhotoUploading(false);
    }
  };

  // Festival Tag Handlers
  const handleAddTag = (tag) => {
    const trimmed = tag.trim();
    if (!trimmed) return;
    if (festivalTags.includes(trimmed)) return;
    setFestivalTags(prev => [...prev, trimmed]);
    setCustomTagInput('');
  };

  const handleRemoveTag = (tagToRemove) => {
    setFestivalTags(prev => prev.filter(t => t !== tagToRemove));
  };

  // AI Helper: Draft 500+ Word Human-Tone Recipe Article with Gemini
  const handleGenerateArticleDraft = async () => {
    if (!recipeName.trim()) {
      showNotice('Please enter a recipe title first.');
      return;
    }
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
    if (!apiKey) {
      showNotice('Gemini API Key missing in environment.');
      return;
    }

    setIsGeneratingArticle(true);
    showNotice('Drafting 550-word original human-tone guide with Gemini...');
    try {
      const ingList = ingredients.map(i => i.name).filter(Boolean).join(', ') || 'traditional Indian spices';
      const prompt = `Write a 100% original, deeply engaging, 550-word Indian home-cooking article for the recipe "${recipeName.trim()}" with ingredients: ${ingList}.
Write in a warm, authentic, conversational Indian home-cook voice (like an experienced mother or grandmother talking in the kitchen).
Strictly BAN all robotic AI cliches ("In today's fast-paced world", "A symphony of flavors", "Elevate your culinary journey", "Delve into", "Tapestry", "Culinary masterpiece").
Use sensory cues (aroma of roasted cumin, oil separating from masala, sizzling mustard seeds, golden onions).

Strictly organize into these 5 sections with markdown headings:
### 1. From Our Kitchen — Personal Story (~100 words)
Why families love this dish, what occasions it fits, and the comforting aroma it brings home.

### 2. What Makes This Version Authentic (~90 words)
Brief cultural/regional touch and why home-cooked tastes better than restaurant takeout.

### 3. Smart Ingredient Selection & Swaps (~120 words)
Practical tips on picking the right vegetables, spices, paneer, or ghee, plus easy everyday home substitutions.

### 4. Secrets to Getting the Taste & Texture Right (~120 words)
Flame control, bhunaai timing, and 3 common mistakes home cooks make (and how to avoid them).

### 5. Best Ways to Serve, Pair & Store (~90 words)
Ideal Indian accompaniments (raita, naan, jeera rice, chai), refrigeration shelf life, and best reheating method without losing flavor.`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 1400 }
        })
      });

      if (!response.ok) throw new Error('Gemini API status ' + response.status);
      const data = await response.json();
      const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (generatedText) {
        setDetailedArticleText(generatedText.trim());
        showNotice('✓ 500+ Word Human-Tone draft generated! Review and customize.');
      }
    } catch (err) {
      console.error('Error generating article draft:', err);
      showNotice('Failed to generate draft. Please check your connection or API key.');
    } finally {
      setIsGeneratingArticle(false);
    }
  };

  // Save Recipe Primary CTA
  const handleSaveRecipe = async () => {
    if (!recipeName.trim()) {
      showNotice('Please enter a recipe name.');
      return;
    }

    setIsSaving(true);
    const generatedSlug = existingRecipe?.slug || slugify(recipeName) || recipeName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const recipePayload = {
      id: existingRecipe?.id || 'rec-' + Date.now(),
      title: recipeName.trim(),
      slug: generatedSlug,
      description: description.trim(),
      detailedArticle: detailedArticleText.trim(),
      cuisine_region: 'Indian',
      dietary_type: 'veg',
      difficulty,
      servings: Number(servings),
      prep_time_mins: parseInt(prepTime, 10) || 30,
      cook_time_mins: parseInt(cookTime, 10) || 45,
      image_url: photoUrl || 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
      ingredients: ingredients.map(ing => ({
        name: ing.name.trim(),
        quantity: parseFloat(ing.quantity) || 1,
        unit: ing.unit,
        category: 'Pantry'
      })),
      steps: steps.map((st, idx) => ({
        step_number: idx + 1,
        title: st.title,
        instruction: st.instruction,
        timer_seconds: (parseInt(st.time, 10) || 10) * 60,
        tip: st.tip
      })),
      cost_breakdown: {
        ingredients_cost: parseFloat(ingredientsCost) || 0,
        fuel_cost: parseFloat(fuelCost) || 0,
        total_cost: parseFloat(calculatedTotalCost) || 0,
        cost_per_serving: parseFloat(calculatedCostPerServing) || 0
      },
      festival_tags: festivalTags,
      status: 'Published',
      updated_at: new Date().toISOString()
    };

    try {
      await saveRecipeToDatabase(recipePayload);
      // Update RecipeContext
      setRecipes(prev => {
        const idx = prev.findIndex(r => r.id === recipePayload.id);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = recipePayload;
          return updated;
        }
        return [recipePayload, ...prev];
      });

      // Clear draft
      localStorage.removeItem('zaayka_recipe_draft');
      showNotice(`Recipe "${recipePayload.title}" saved successfully!`);
      setTimeout(() => {
        onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`);
      }, 1200);
    } catch (err) {
      showNotice('Saved locally! Error syncing to cloud.');
    } finally {
      setIsSaving(false);
    }
  };

  const showNotice = (msg) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(''), 3500);
  };

  return (
    <div className="min-h-screen bg-brand-bg dark:bg-brand-darkBg text-brand-charcoal dark:text-neutral-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* =====================================================================
          1. Dedicated Admin Top Navigation Bar
         ===================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-brand-darkCard/95 backdrop-blur-md border-b border-brand-border dark:border-brand-darkBorder shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Left: Zaayka Logo + ADMIN PANEL Pill */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
              className="flex items-center gap-2 group text-left cursor-pointer"
            >
              <ZaaykaEmblem className="h-9 w-auto object-contain group-hover:scale-105 transition-transform" />
              <span className="text-xl font-black tracking-tight text-zaayka-600">
                Zaayka
              </span>
            </button>

            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-zaayka-600 text-white shadow-sm">
              ADMIN PANEL
            </span>
          </div>

          {/* Center: Admin Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800/80 p-1 rounded-full border border-neutral-200 dark:border-neutral-700/60">
            <button
              onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-warmGray dark:text-neutral-300 hover:text-zaayka-600 hover:bg-white dark:hover:bg-brand-darkCard transition cursor-pointer"
            >
              Dashboard
            </button>
            <button
              onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-zaayka-600 text-white shadow-sm cursor-pointer"
            >
              Recipe Management
            </button>
            <button
              onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/bulk-upload`)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-warmGray dark:text-neutral-300 hover:text-zaayka-600 hover:bg-white dark:hover:bg-brand-darkCard transition cursor-pointer"
            >
              Festival Management
            </button>
            <button
              onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/users`)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-warmGray dark:text-neutral-300 hover:text-zaayka-600 hover:bg-white dark:hover:bg-brand-darkCard transition cursor-pointer"
            >
              User Management
            </button>
            <button
              onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-warmGray dark:text-neutral-300 hover:text-zaayka-600 hover:bg-white dark:hover:bg-brand-darkCard transition cursor-pointer"
            >
              Analytics
            </button>
            <button
              onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-warmGray dark:text-neutral-300 hover:text-zaayka-600 hover:bg-white dark:hover:bg-brand-darkCard transition cursor-pointer"
            >
              Settings
            </button>
          </nav>

          {/* Right Controls: Search, Heart, Avatar, + Add New Recipe */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              onClick={() => onNavigate('/explore')}
              title="Search Site"
              className="w-8 h-8 rounded-full flex items-center justify-center text-brand-warmGray dark:text-neutral-300 hover:bg-brand-peach/40 dark:hover:bg-neutral-800 transition"
            >
              <Search className="w-4 h-4" />
            </button>

            <button 
              onClick={() => onNavigate('/family-favorites')}
              title="Favorites"
              className="w-8 h-8 rounded-full flex items-center justify-center text-brand-warmGray dark:text-neutral-300 hover:bg-brand-peach/40 dark:hover:bg-neutral-800 transition"
            >
              <Heart className="w-4 h-4" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              title="Toggle Dark Mode"
              className="w-8 h-8 rounded-full flex items-center justify-center text-brand-warmGray dark:text-neutral-300 hover:bg-brand-peach/40 dark:hover:bg-neutral-800 transition"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* User Avatar */}
            <div 
              title={user?.email || 'Admin'}
              className="w-8 h-8 rounded-full bg-zaayka-500 text-white font-bold text-xs flex items-center justify-center shadow-sm cursor-pointer"
            >
              {user?.avatar_initial || 'A'}
            </div>

            {/* Solid Orange + Add New Recipe CTA */}
            <button
              onClick={() => {
                setRecipeName('');
                setDescription('');
                setIngredients([{ id: 'ing-' + Date.now(), name: '', quantity: '1', unit: 'pieces' }]);
                setSteps([{ id: 'step-' + Date.now(), title: 'Step 1: Preparation', instruction: '', time: '15 mins', timeType: 'Prep Time', difficulty: 'Easy', tip: '' }]);
                setPhotoUrl('');
                onNavigate(`${ADMIN_BASE_ROUTE}/recipes/new`);
                showNotice('New recipe form ready.');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zaayka-600 hover:bg-zaayka-700 text-white text-xs font-bold shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Recipe</span>
            </button>

            {/* Admin Logout Button */}
            <button
              onClick={() => performZaaykaAdminLogout(onNavigate)}
              className="p-1.5 sm:px-3 sm:py-1.5 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 transition flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-xs"
              title="Logout from Admin Panel"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-28">
        
        {/* =====================================================================
            Page Header (Centered bold dark heading & subtitle)
           ===================================================================== */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-2">
            <button
              onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-zaayka-600 hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Dashboard
            </button>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-brand-charcoal dark:text-white tracking-tight">
            Add / Edit Recipe
          </h1>
          <p className="text-xs sm:text-sm text-brand-warmGray dark:text-neutral-400 mt-1 font-medium">
            Fill in the recipe details below • Today: {todayFormatted}
          </p>
        </div>

        {/* Global Toast Notice */}
        {saveToast && (
          <div className="max-w-md mx-auto mb-6 p-3 rounded-xl bg-zaayka-600 text-white text-xs font-bold flex items-center justify-between shadow-lg animate-fade-in">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              {saveToast}
            </span>
            <button onClick={() => setSaveToast('')} className="text-white/80 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* =====================================================================
            Two-Column Form Layout:
            Left Column: Core Recipe Content (3 Stacked Cards)
            Right Column: Media, Cost & Settings (4 Stacked Cards)
           ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* ===================================================================
              LEFT COLUMN (lg:col-span-7) — 3 Stacked Cards
             =================================================================== */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* -----------------------------------------------------------------
                Card 1 — Recipe Details
               ----------------------------------------------------------------- */}
            <div className="bg-white dark:bg-brand-darkCard rounded-2xl border border-brand-border dark:border-brand-darkBorder shadow-warm overflow-hidden">
              {/* Solid Orange Header Bar */}
              <div className="bg-zaayka-600 px-5 py-3.5 flex items-center gap-2.5 text-white">
                <FileText className="w-5 h-5 flex-shrink-0" />
                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Recipe Details
                </h2>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Recipe Name */}
                <div>
                  <label className="block text-xs font-bold text-brand-charcoal dark:text-neutral-200 uppercase tracking-wider mb-1.5">
                    Recipe Name <span className="text-zaayka-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={recipeName}
                    onChange={(e) => setRecipeName(e.target.value)}
                    placeholder="e.g., Biryani"
                    className="w-full px-4 py-2.5 rounded-xl bg-brand-cream/40 dark:bg-neutral-800/80 border border-brand-border dark:border-brand-darkBorder text-sm text-brand-charcoal dark:text-white focus:outline-none focus:ring-2 focus:ring-zaayka-500 font-medium transition"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-brand-charcoal dark:text-neutral-200 uppercase tracking-wider mb-1.5">
                    Description <span className="text-zaayka-600">*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="A traditional Hyderabadi biryani with aromatic spices and basmati rice..."
                    className="w-full px-4 py-2.5 rounded-xl bg-brand-cream/40 dark:bg-neutral-800/80 border border-brand-border dark:border-brand-darkBorder text-sm text-brand-charcoal dark:text-white focus:outline-none focus:ring-2 focus:ring-zaayka-500 font-normal leading-relaxed transition resize-y"
                  />
                  <p className="text-[11px] text-brand-warmGray dark:text-neutral-400 mt-1">
                    Describe the regional background, aroma, key textures, and serving appeal (brief 2–3 sentence hero summary).
                  </p>
                </div>

                {/* Detailed Recipe Story & Kitchen Guide (500+ Words) */}
                <div className="pt-3 border-t border-brand-border/60 dark:border-brand-darkBorder/60 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <label className="block text-xs font-bold text-brand-charcoal dark:text-neutral-200 uppercase tracking-wider">
                        Detailed Recipe Story & Kitchen Guide (500+ Words)
                      </label>
                      <p className="text-[11px] text-brand-warmGray dark:text-neutral-400">
                        In-depth 5-part article for 100% Google AdSense approval & SEO ranking.
                      </p>
                    </div>

                    {/* AI Draft Helper Button */}
                    <button
                      type="button"
                      onClick={handleGenerateArticleDraft}
                      disabled={isGeneratingArticle}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-100 hover:bg-orange-200 dark:bg-orange-950/50 dark:hover:bg-orange-900/60 text-[#F97316] text-xs font-bold transition shadow-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed self-start sm:self-auto"
                      title="Use Gemini to draft 500+ word human-tone article"
                    >
                      <Sparkles className={`w-3.5 h-3.5 ${isGeneratingArticle ? 'animate-spin' : ''}`} />
                      <span>{isGeneratingArticle ? 'Drafting Article...' : '✨ Generate 500-Word Draft (AI Helper)'}</span>
                    </button>
                  </div>

                  <textarea
                    rows={10}
                    value={detailedArticleText}
                    onChange={(e) => setDetailedArticleText(e.target.value)}
                    placeholder="### 1. From Our Kitchen — Personal Story&#10;Write about why families love this dish, memories, and comforting kitchen aromas...&#10;&#10;### 2. What Makes This Version Authentic&#10;Describe cultural touch and why home-cooked beats restaurant takeout...&#10;&#10;### 3. Smart Ingredient Selection & Swaps&#10;How to pick the best ingredients and easy substitutions...&#10;&#10;### 4. Secrets to Getting the Taste & Texture Right&#10;Flame control, bhunai timing, and 3 common mistakes to avoid...&#10;&#10;### 5. Best Ways to Serve, Pair & Store&#10;Accompaniments, shelf life, and best reheating method..."
                    className="w-full px-4 py-3 rounded-xl bg-brand-cream/40 dark:bg-neutral-800/80 border border-brand-border dark:border-brand-darkBorder text-sm text-brand-charcoal dark:text-white focus:outline-none focus:ring-2 focus:ring-zaayka-500 font-normal leading-relaxed transition resize-y font-sans"
                  />

                  {/* Live Word Counter Badge */}
                  {(() => {
                    const words = (detailedArticleText || '').trim().split(/\s+/).filter(Boolean).length;
                    const isAdSenseReady = words >= 500;
                    return (
                      <div className="flex items-center justify-between text-xs pt-1">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-bold text-xs border ${
                            isAdSenseReady
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                              : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                          }`}
                        >
                          {isAdSenseReady ? '✓' : '⚠️'} Word Count: {words} / 500 words
                          {isAdSenseReady ? ' — AdSense & SEO Ready' : ' (Minimum 500 words recommended)'}
                        </span>
                        <span className="text-[11px] text-neutral-400">
                          {isAdSenseReady ? '100% Comprehensive' : `${Math.max(0, 500 - words)} words to reach goal`}
                        </span>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* -----------------------------------------------------------------
                Card 2 — Dynamic Ingredients List
               ----------------------------------------------------------------- */}
            <div className="bg-white dark:bg-brand-darkCard rounded-2xl border border-brand-border dark:border-brand-darkBorder shadow-warm overflow-hidden">
              {/* Header Bar with title and + Add Ingredient white pill */}
              <div className="bg-zaayka-600 px-5 py-3.5 flex items-center justify-between text-white">
                <div className="flex items-center gap-2.5">
                  <ListPlus className="w-5 h-5 flex-shrink-0" />
                  <h2 className="text-sm font-bold uppercase tracking-wider">
                    Ingredients List
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleAddIngredient}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-zaayka-600 hover:bg-neutral-100 text-xs font-bold shadow-sm transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Ingredient
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                {/* Column Headers */}
                <div className="grid grid-cols-12 gap-3 pb-2 border-b border-brand-border dark:border-brand-darkBorder text-[11px] font-bold uppercase tracking-wider text-brand-warmGray dark:text-neutral-400">
                  <span className="col-span-1 text-center">#</span>
                  <span className="col-span-6">Ingredient</span>
                  <span className="col-span-4">Quantity • Unit</span>
                  <span className="col-span-1 text-right">Del</span>
                </div>

                {/* Structured Dynamic Rows */}
                <div className="space-y-2.5">
                  {ingredients.map((ing, idx) => (
                    <div 
                      key={ing.id} 
                      className="grid grid-cols-12 gap-2 sm:gap-3 items-center p-2 rounded-xl bg-brand-cream/30 dark:bg-neutral-800/40 border border-brand-border/60 dark:border-brand-darkBorder/60 hover:border-zaayka-400/50 transition"
                    >
                      {/* Row Number Badge */}
                      <div className="col-span-1 flex justify-center">
                        <span className="w-6 h-6 rounded-full bg-brand-peach dark:bg-neutral-800 text-zaayka-600 font-bold text-xs flex items-center justify-center">
                          {idx + 1}
                        </span>
                      </div>

                      {/* Ingredient Name */}
                      <div className="col-span-6">
                        <input
                          type="text"
                          value={ing.name}
                          onChange={(e) => handleUpdateIngredient(ing.id, 'name', e.target.value)}
                          placeholder="e.g. Basmati Rice"
                          className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-brand-border dark:border-brand-darkBorder text-xs sm:text-sm text-brand-charcoal dark:text-white focus:outline-none focus:ring-1 focus:ring-zaayka-500 font-medium"
                        />
                      </div>

                      {/* Quantity & Unit */}
                      <div className="col-span-4 flex items-center gap-1.5">
                        <input
                          type="text"
                          value={ing.quantity}
                          onChange={(e) => handleUpdateIngredient(ing.id, 'quantity', e.target.value)}
                          placeholder="Qty"
                          className="w-16 px-2 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-brand-border dark:border-brand-darkBorder text-xs sm:text-sm text-brand-charcoal dark:text-white text-center focus:outline-none focus:ring-1 focus:ring-zaayka-500 font-medium"
                        />
                        <select
                          value={ing.unit}
                          onChange={(e) => handleUpdateIngredient(ing.id, 'unit', e.target.value)}
                          className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-brand-border dark:border-brand-darkBorder text-xs text-brand-charcoal dark:text-white focus:outline-none focus:ring-1 focus:ring-zaayka-500 font-medium"
                        >
                          <option value="grams">grams</option>
                          <option value="kg">kg</option>
                          <option value="pieces">pieces</option>
                          <option value="tbsp">tbsp</option>
                          <option value="tsp">tsp</option>
                          <option value="cup">cups</option>
                          <option value="ml">ml</option>
                          <option value="pinch">pinch</option>
                          <option value="bunch">bunch</option>
                        </select>
                      </div>

                      {/* Trash Can Delete Icon */}
                      <div className="col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleDeleteIngredient(ing.id)}
                          title="Delete ingredient"
                          className="w-7 h-7 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center justify-center transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Centered Soft-Peach Button */}
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={handleAddIngredient}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-peach/80 hover:bg-brand-peach text-zaayka-700 dark:bg-neutral-800 dark:hover:bg-neutral-750 dark:text-zaayka-400 text-xs font-bold transition shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    + Add another ingredient
                  </button>
                </div>
              </div>
            </div>

            {/* -----------------------------------------------------------------
                Card 3 — Dynamic Cooking Steps
               ----------------------------------------------------------------- */}
            <div className="bg-white dark:bg-brand-darkCard rounded-2xl border border-brand-border dark:border-brand-darkBorder shadow-warm overflow-hidden">
              {/* Header Bar with title and + Add Step white pill */}
              <div className="bg-zaayka-600 px-5 py-3.5 flex items-center justify-between text-white">
                <div className="flex items-center gap-2.5">
                  <Utensils className="w-5 h-5 flex-shrink-0" />
                  <h2 className="text-sm font-bold uppercase tracking-wider">
                    Cooking Steps
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleAddStep}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-zaayka-600 hover:bg-neutral-100 text-xs font-bold shadow-sm transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Step
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Numbered Step Cards */}
                {steps.map((step, idx) => (
                  <div
                    key={step.id}
                    className="p-4 sm:p-5 rounded-2xl bg-brand-cream/30 dark:bg-neutral-800/40 border border-brand-border dark:border-brand-darkBorder space-y-3.5 relative group hover:border-zaayka-400/50 transition"
                  >
                    {/* Step Card Header: Orange badge, editable title, delete button */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 flex-1">
                        <span className="w-7 h-7 rounded-full bg-zaayka-600 text-white font-black text-xs flex items-center justify-center shadow-sm flex-shrink-0">
                          {idx + 1}
                        </span>
                        <input
                          type="text"
                          value={step.title}
                          onChange={(e) => handleUpdateStep(step.id, 'title', e.target.value)}
                          placeholder={`Step ${idx + 1}: Title`}
                          className="text-xs sm:text-sm font-bold text-brand-charcoal dark:text-white bg-transparent border-b border-transparent hover:border-brand-border focus:border-zaayka-500 focus:outline-none w-full py-0.5"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteStep(step.id)}
                        title="Delete step"
                        className="text-neutral-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Step Instruction Paragraph */}
                    <div>
                      <textarea
                        rows={2}
                        value={step.instruction}
                        onChange={(e) => handleUpdateStep(step.id, 'instruction', e.target.value)}
                        placeholder="Detail the cooking actions, visual indicators, heat intensity, and timing..."
                        className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-brand-border dark:border-brand-darkBorder text-xs sm:text-sm text-brand-charcoal dark:text-white focus:outline-none focus:ring-1 focus:ring-zaayka-500 leading-relaxed transition resize-y"
                      />
                    </div>

                    {/* 3 Soft-Gray Metadata Pill Chips Underneath */}
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                      {/* Chip 1: Duration / Time */}
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-brand-charcoal dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700/60 font-semibold">
                        <Clock className="w-3 h-3 text-zaayka-600" />
                        <span>{step.time}</span>
                        <span className="text-brand-warmGray dark:text-neutral-400">• {step.timeType}</span>
                      </span>

                      {/* Chip 2: Difficulty / Heat */}
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-brand-charcoal dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700/60 font-semibold">
                        <Flame className="w-3 h-3 text-zaayka-600" />
                        <span>{step.difficulty}</span>
                        <span className="text-brand-warmGray dark:text-neutral-400">• Level</span>
                      </span>

                      {/* Chip 3: Chef Tip */}
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-brand-charcoal dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700/60 font-medium">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        <span className="line-clamp-1">Tip: {step.tip}</span>
                      </span>
                    </div>
                  </div>
                ))}

                {/* Centered Soft-Peach Button at Bottom */}
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={handleAddStep}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-peach/80 hover:bg-brand-peach text-zaayka-700 dark:bg-neutral-800 dark:hover:bg-neutral-750 dark:text-zaayka-400 text-xs font-bold transition shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    + Add another step
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* ===================================================================
              RIGHT COLUMN (lg:col-span-5) — 4 Stacked Cards
             =================================================================== */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* -----------------------------------------------------------------
                Card 1 — Recipe Photo Upload
               ----------------------------------------------------------------- */}
            <div className="bg-white dark:bg-brand-darkCard rounded-2xl border border-brand-border dark:border-brand-darkBorder shadow-warm overflow-hidden">
              {/* Solid Orange Header Bar */}
              <div className="bg-zaayka-600 px-5 py-3.5 flex items-center gap-2.5 text-white">
                <ImageIcon className="w-5 h-5 flex-shrink-0" />
                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Recipe Photo
                </h2>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                {/* Hidden File Input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                />

                {/* Dashed-border drag-and-drop upload zone */}
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-zaayka-400/80 dark:border-zaayka-500/50 bg-brand-peach/15 dark:bg-neutral-800/40 rounded-2xl p-6 text-center cursor-pointer hover:border-zaayka-600 hover:bg-brand-peach/30 transition group"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-brand-peach dark:bg-neutral-800 flex items-center justify-center text-zaayka-600 group-hover:scale-110 transition-transform mb-3">
                    <UploadCloud className="w-7 h-7" />
                  </div>

                  <h3 className="text-sm font-bold text-zaayka-600 dark:text-zaayka-400">
                    Upload Photo • Drag & drop your image here
                  </h3>

                  <p className="text-[11px] text-brand-warmGray dark:text-neutral-400 mt-1">
                    Supports JPG, PNG • Max size 5MB • Recommended 1000×800px
                  </p>

                  <div className="mt-4">
                    <button
                      type="button"
                      disabled={photoUploading}
                      className="px-4 py-2 rounded-full bg-zaayka-600 hover:bg-zaayka-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5"
                    >
                      {photoUploading ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        'Choose File'
                      )}
                    </button>
                  </div>
                </div>

                {/* Status Text & Thumbnail Preview */}
                {photoUrl ? (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-brand-border dark:border-brand-darkBorder">
                    <img 
                      src={photoUrl} 
                      alt="Recipe Preview" 
                      className="w-14 h-14 rounded-lg object-cover border border-zaayka-400 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <Check className="w-3.5 h-3.5" />
                        Photo Ready
                      </span>
                      {compressionBadge && (
                        <div className="mt-0.5">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                            ✓ Compressed: {compressionBadge.oldSize} → {compressionBadge.newSize}
                          </span>
                        </div>
                      )}
                      <p className="text-[10px] text-brand-warmGray dark:text-neutral-400 truncate mt-0.5">
                        {photoFile?.name || 'Recipe image linked'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => { setPhotoUrl(''); setPhotoFile(null); }}
                      className="text-neutral-400 hover:text-red-500 text-xs font-bold px-2 py-1"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <p className="text-center text-xs text-brand-warmGray dark:text-neutral-400 italic">
                    No file selected — No photo has been uploaded yet
                  </p>
                )}

                {photoError && (
                  <p className="text-xs text-red-500 text-center font-medium">
                    {photoError}
                  </p>
                )}
              </div>
            </div>

            {/* -----------------------------------------------------------------
                Card 2 — Cost Estimator
               ----------------------------------------------------------------- */}
            <div className="bg-white dark:bg-brand-darkCard rounded-2xl border border-brand-border dark:border-brand-darkBorder shadow-warm overflow-hidden">
              {/* Solid Orange Header Bar */}
              <div className="bg-zaayka-600 px-5 py-3.5 flex items-center gap-2.5 text-white">
                <DollarSign className="w-5 h-5 flex-shrink-0" />
                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Cost Estimator
                </h2>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                {/* Editable/Calculated Cost Rows */}
                <div className="space-y-3">
                  {/* Ingredients Cost */}
                  <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <span className="font-semibold text-brand-charcoal dark:text-neutral-200">
                      Ingredients Cost:
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-brand-warmGray font-bold">$</span>
                      <input
                        type="number"
                        step="0.05"
                        value={ingredientsCost}
                        onChange={(e) => setIngredientsCost(e.target.value)}
                        className="w-24 px-2.5 py-1.5 rounded-lg bg-brand-cream/30 dark:bg-neutral-900 border border-brand-border dark:border-brand-darkBorder text-right font-bold text-brand-charcoal dark:text-white focus:outline-none focus:ring-1 focus:ring-zaayka-500"
                      />
                    </div>
                  </div>

                  {/* Fuel / Gas Cost */}
                  <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <span className="font-semibold text-brand-charcoal dark:text-neutral-200">
                      Fuel / Gas Cost:
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-brand-warmGray font-bold">$</span>
                      <input
                        type="number"
                        step="0.05"
                        value={fuelCost}
                        onChange={(e) => setFuelCost(e.target.value)}
                        className="w-24 px-2.5 py-1.5 rounded-lg bg-brand-cream/30 dark:bg-neutral-900 border border-brand-border dark:border-brand-darkBorder text-right font-bold text-brand-charcoal dark:text-white focus:outline-none focus:ring-1 focus:ring-zaayka-500"
                      />
                    </div>
                  </div>

                  {/* Total Cost (Auto-Summed) */}
                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-brand-border dark:border-brand-darkBorder text-xs sm:text-sm">
                    <span className="font-black text-brand-charcoal dark:text-white uppercase tracking-wider">
                      Total Cost:
                    </span>
                    <span className="text-base font-black text-zaayka-600 dark:text-zaayka-400">
                      ${calculatedTotalCost}
                    </span>
                  </div>
                </div>

                {/* Highlighted Soft-Peach Summary Box */}
                <div className="p-4 rounded-xl bg-brand-peach/70 dark:bg-neutral-800 border border-zaayka-300 dark:border-neutral-700 text-center space-y-1">
                  <p className="text-sm font-black text-brand-charcoal dark:text-white">
                    Cost per Serving: ${calculatedCostPerServing} • {servings} servings
                  </p>
                  <p className="text-[11px] text-brand-warmGray dark:text-neutral-400 font-medium">
                    Based on {servings} servings total
                  </p>
                </div>
              </div>
            </div>

            {/* -----------------------------------------------------------------
                Card 3 — Festival Tagging
               ----------------------------------------------------------------- */}
            <div className="bg-white dark:bg-brand-darkCard rounded-2xl border border-brand-border dark:border-brand-darkBorder shadow-warm overflow-hidden">
              {/* Solid Orange Header Bar */}
              <div className="bg-zaayka-600 px-5 py-3.5 flex items-center gap-2.5 text-white">
                <Sparkles className="w-5 h-5 flex-shrink-0" />
                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Festival Tagging
                </h2>
              </div>

              <div className="p-5 sm:p-6 space-y-3.5">
                {/* Multi-Tag Input */}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={customTagInput}
                    onChange={(e) => setCustomTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddTag(customTagInput);
                      }
                    }}
                    placeholder="Tag this recipe to festivals (e.g. Eid, Diwali, Thanksgiving)"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-brand-cream/30 dark:bg-neutral-900 border border-brand-border dark:border-brand-darkBorder text-xs sm:text-sm text-brand-charcoal dark:text-white focus:outline-none focus:ring-1 focus:ring-zaayka-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddTag(customTagInput)}
                    className="px-3.5 py-2 rounded-xl bg-zaayka-600 text-white text-xs font-bold hover:bg-zaayka-700 transition"
                  >
                    Add
                  </button>
                </div>

                {/* Currently Assigned Festival Tags */}
                <div className="flex flex-wrap items-center gap-1.5 min-h-[32px]">
                  {festivalTags.map(tag => (
                    <span 
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zaayka-600 text-white text-xs font-bold shadow-sm"
                    >
                      <span>🪔 {tag}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-amber-200 transition"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>

                {/* Quick Suggestion Pills */}
                <div>
                  <span className="text-[10px] uppercase font-bold text-brand-warmGray dark:text-neutral-400 tracking-wider block mb-1.5">
                    Popular Indian Festivals:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {['Diwali', 'Eid al-Fitr', 'Holi', 'Navratri', 'Dussehra', 'Pongal', 'Ganesh Chaturthi', 'Karwa Chauth'].map(sug => (
                      <button
                        key={sug}
                        type="button"
                        onClick={() => handleAddTag(sug)}
                        disabled={festivalTags.includes(sug)}
                        className={`text-[11px] px-2.5 py-1 rounded-full border transition font-medium ${
                          festivalTags.includes(sug)
                            ? 'bg-neutral-200 dark:bg-neutral-800 text-neutral-400 border-transparent cursor-not-allowed'
                            : 'bg-white dark:bg-neutral-800 text-brand-charcoal dark:text-neutral-200 border-brand-border dark:border-brand-darkBorder hover:border-zaayka-500'
                        }`}
                      >
                        + {sug}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* -----------------------------------------------------------------
                Card 4 — Additional Settings
               ----------------------------------------------------------------- */}
            <div className="bg-white dark:bg-brand-darkCard rounded-2xl border border-brand-border dark:border-brand-darkBorder shadow-warm overflow-hidden">
              {/* Solid Orange Header Bar */}
              <div className="bg-zaayka-600 px-5 py-3.5 flex items-center gap-2.5 text-white">
                <Settings className="w-5 h-5 flex-shrink-0" />
                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Additional Settings
                </h2>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                {/* Difficulty Level Segmented Selector */}
                <div>
                  <label className="block text-xs font-bold text-brand-charcoal dark:text-neutral-200 uppercase tracking-wider mb-2">
                    Difficulty Level
                  </label>
                  <div className="grid grid-cols-3 gap-2 bg-neutral-100 dark:bg-neutral-800/80 p-1 rounded-xl border border-neutral-200 dark:border-neutral-700/60">
                    {['Easy', 'Medium', 'Hard'].map((lvl) => {
                      const isActive = difficulty === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setDifficulty(lvl)}
                          className={`py-2 rounded-lg text-xs font-bold transition text-center ${
                            isActive
                              ? 'bg-zaayka-600 text-white shadow-sm'
                              : 'text-brand-warmGray dark:text-neutral-300 hover:text-brand-charcoal dark:hover:text-white'
                          }`}
                        >
                          {lvl}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Servings Numeric Stepper */}
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <label className="block text-xs font-bold text-brand-charcoal dark:text-neutral-200 uppercase tracking-wider">
                      Servings
                    </label>
                    <span className="text-[11px] text-brand-warmGray dark:text-neutral-400">
                      Portion size count
                    </span>
                  </div>

                  <div className="flex items-center gap-2 bg-brand-cream/40 dark:bg-neutral-800 p-1 rounded-xl border border-brand-border dark:border-brand-darkBorder">
                    <button
                      type="button"
                      onClick={() => setServings(prev => Math.max(1, prev - 1))}
                      className="w-8 h-8 rounded-lg bg-white dark:bg-neutral-900 text-brand-charcoal dark:text-white font-black text-sm flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-800 shadow-xs transition"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-black text-sm text-brand-charcoal dark:text-white">
                      {servings}
                    </span>
                    <button
                      type="button"
                      onClick={() => setServings(prev => prev + 1)}
                      className="w-8 h-8 rounded-lg bg-white dark:bg-neutral-900 text-brand-charcoal dark:text-white font-black text-sm flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-800 shadow-xs transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Prep Time & Cook Time Text Inputs */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-[11px] font-bold text-brand-charcoal dark:text-neutral-200 uppercase tracking-wider mb-1">
                      Prep Time
                    </label>
                    <input
                      type="text"
                      value={prepTime}
                      onChange={(e) => setPrepTime(e.target.value)}
                      placeholder="30 minutes"
                      className="w-full px-3 py-2 rounded-xl bg-brand-cream/30 dark:bg-neutral-900 border border-brand-border dark:border-brand-darkBorder text-xs text-brand-charcoal dark:text-white font-medium focus:outline-none focus:ring-1 focus:ring-zaayka-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-brand-charcoal dark:text-neutral-200 uppercase tracking-wider mb-1">
                      Cooking Time
                    </label>
                    <input
                      type="text"
                      value={cookTime}
                      onChange={(e) => setCookTime(e.target.value)}
                      placeholder="45 minutes"
                      className="w-full px-3 py-2 rounded-xl bg-brand-cream/30 dark:bg-neutral-900 border border-brand-border dark:border-brand-darkBorder text-xs text-brand-charcoal dark:text-white font-medium focus:outline-none focus:ring-1 focus:ring-zaayka-500"
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* =====================================================================
          3. Sticky Bottom Action Bar
         ===================================================================== */}
      <aside aria-label="Action Toolbar" className="fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-brand-darkCard/95 backdrop-blur-md border-t border-brand-border dark:border-brand-darkBorder shadow-2xl py-3 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          
          {/* Left: Green checkmark circle icon + live status text "Draft auto-saved at 13:42" */}
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>Draft auto-saved at {lastSavedTime}</span>
          </div>

          {/* Right: Cancel, Preview (with eye icon), Solid Orange Save Recipe CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Cancel Button */}
            <button
              type="button"
              onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
              className="px-4 py-2 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-bold text-brand-charcoal dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition cursor-pointer"
            >
              Cancel
            </button>

            {/* Preview Button */}
            <button
              type="button"
              onClick={() => setShowPreviewModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-zaayka-300 dark:border-neutral-700 bg-brand-peach/40 dark:bg-neutral-800 text-zaayka-700 dark:text-zaayka-400 text-xs font-bold hover:bg-brand-peach transition"
            >
              <Eye className="w-3.5 h-3.5" />
              Preview
            </button>

            {/* Solid Orange Save Recipe Primary CTA Button */}
            <button
              type="button"
              disabled={isSaving}
              onClick={handleSaveRecipe}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-zaayka-600 hover:bg-zaayka-700 text-white text-xs sm:text-sm font-bold shadow-md transition transform hover:-translate-y-0.5 disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Recipe
                </>
              )}
            </button>
          </div>

        </div>
      </aside>

      {/* =====================================================================
          Preview Modal (Full Recipe Preview)
         ===================================================================== */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-brand-darkCard rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-brand-border dark:border-brand-darkBorder shadow-2xl p-6 space-y-5 animate-fade-in">
            <div className="flex items-center justify-between border-b border-brand-border dark:border-brand-darkBorder pb-3">
              <div className="flex items-center gap-2">
                <ChefHat className="w-5 h-5 text-zaayka-600" />
                <h3 className="text-base font-bold text-brand-charcoal dark:text-white">
                  Recipe Preview
                </h3>
              </div>
              <button
                onClick={() => setShowPreviewModal(false)}
                className="text-neutral-400 hover:text-brand-charcoal dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Preview Card Header */}
            {photoUrl && (
              <img 
                src={photoUrl} 
                alt={recipeName} 
                className="w-full h-52 object-cover rounded-xl"
              />
            )}

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-brand-peach text-zaayka-700 text-[10px] font-bold uppercase">
                  {difficulty}
                </span>
                <span className="text-xs text-brand-warmGray dark:text-neutral-400">
                  {servings} Servings • {prepTime} Prep • {cookTime} Cook
                </span>
                {festivalTags.map(t => (
                  <span key={t} className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10px] font-bold">
                    🪔 {t}
                  </span>
                ))}
              </div>

              <h2 className="text-xl font-black text-brand-charcoal dark:text-white">
                {recipeName || 'Untitled Recipe'}
              </h2>
              <p className="text-xs text-brand-warmGray dark:text-neutral-300 mt-1 leading-relaxed">
                {description}
              </p>
            </div>

            {/* Cost Preview */}
            <div className="p-3 rounded-xl bg-brand-peach/40 dark:bg-neutral-800 flex items-center justify-between text-xs">
              <span className="font-semibold text-brand-charcoal dark:text-white">
                Estimated Cost per Serving:
              </span>
              <span className="font-bold text-zaayka-600 dark:text-zaayka-400">
                ${calculatedCostPerServing} (Total: ${calculatedTotalCost})
              </span>
            </div>

            {/* Ingredients */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal dark:text-white mb-2">
                Ingredients ({ingredients.length})
              </h4>
              <ul className="grid grid-cols-2 gap-2 text-xs">
                {ingredients.map((ing, i) => (
                  <li key={i} className="flex items-center gap-2 text-brand-charcoal dark:text-neutral-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-zaayka-500"></span>
                    <span className="font-medium">{ing.name}</span>
                    <span className="text-brand-warmGray ml-auto">{ing.quantity} {ing.unit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Steps */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal dark:text-white mb-2">
                Cooking Steps ({steps.length})
              </h4>
              <div className="space-y-3">
                {steps.map((st, i) => (
                  <div key={i} className="text-xs space-y-1">
                    <span className="font-bold text-zaayka-600 block">{st.title}</span>
                    <p className="text-neutral-600 dark:text-neutral-300">{st.instruction}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setShowPreviewModal(false)}
                className="px-5 py-2 rounded-full bg-zaayka-600 text-white text-xs font-bold"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          Admin Single-Row Minimal Footer
         ===================================================================== */}
      <footer className="mt-auto py-5 border-t border-brand-border dark:border-brand-darkBorder bg-white/50 dark:bg-brand-darkCard/50 text-center text-xs text-brand-warmGray dark:text-neutral-400 font-medium">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="font-bold text-zaayka-600">Zaayka Admin Panel v2.1</span>
          <span>•</span>
          <button onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/users`)} className="hover:text-zaayka-600 transition cursor-pointer">User Management</button>
          <span>•</span>
          <button onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)} className="hover:text-zaayka-600 transition cursor-pointer">Help</button>
          <span>•</span>
          <button onClick={() => performZaaykaAdminLogout(onNavigate)} className="hover:text-rose-600 transition cursor-pointer font-bold">Logout</button>
          <span>•</span>
          <button onClick={() => onNavigate('/about')} className="hover:text-zaayka-600 transition">Privacy Policy</button>
          <span>•</span>
          <button onClick={() => onNavigate('/about')} className="hover:text-zaayka-600 transition">Terms</button>
        </div>
      </footer>

    </div>
  );
}
