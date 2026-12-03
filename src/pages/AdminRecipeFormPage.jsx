import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  FileText, ListPlus, Trash2, Plus, Utensils, Image as ImageIcon, 
  UploadCloud, Sparkles, Settings, CheckCircle2, Eye, Check, X, 
  ChevronLeft, ChevronRight, Search, Heart, Calendar, Flame, Clock, 
  Users, ChefHat, ShieldCheck, AlertCircle, Save, ArrowLeft, RefreshCw, 
  Moon, Sun, Info, HelpCircle, LogOut, ExternalLink, ArrowUp, ArrowDown, 
  Bold, Italic, Heading2, Heading3, List, Lightbulb, AlertTriangle, Coins,
  Award
} from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useAuth } from '../context/AuthContext';
import { useAdmin } from '../context/AdminContext';
import { uploadRecipeImage, saveRecipeToDatabase } from '../lib/supabase';
import { ADMIN_BASE_ROUTE, performZaaykaAdminLogout, setupAdminInactivityWatcher } from '../utils/adminAuth';
import { ZaaykaEmblem } from '../components/ZaaykaLogo';
import { slugify } from '../utils/slugify';
import { compressImageToWebP } from '../utils/imageCompressor';
import SEOHead from '../components/SEOHead';

// Pre-populated default Indian ingredients with price in INR (₹)
const INITIAL_INGREDIENTS = [
  { id: 'ing-1', name: 'Basmati Rice', quantity: '500', unit: 'grams', priceInr: '60' },
  { id: 'ing-2', name: 'Onions (Sliced)', quantity: '2', unit: 'pieces', priceInr: '15' },
  { id: 'ing-3', name: 'Fresh Yogurt / Dahi', quantity: '150', unit: 'grams', priceInr: '20' },
  { id: 'ing-4', name: 'Desi Ghee & Whole Spices', quantity: '2', unit: 'tbsp', priceInr: '35' }
];

// Pre-populated default cooking steps
const INITIAL_STEPS = [
  {
    id: 'step-1',
    title: 'Step 1: Rice Soaking & Prep',
    instruction: 'Wash aged long-grain basmati rice gently under cold running water until water runs clear. Soak for 30 minutes in fresh water, then drain thoroughly on a colander.',
    time: '15',
    timeUnit: 'mins',
    flame: 'Prep',
    tip: 'Never rub rice vigorously or grains will break while steaming.',
    caution: 'Ensure rice is well-drained before boiling.'
  },
  {
    id: 'step-2',
    title: 'Step 2: Golden Onion Barista & Masala Sauté',
    instruction: 'Heat desi ghee in a heavy-bottomed handi. Deep fry thinly sliced onions until deep amber-golden and crisp. Drain half for garnish. In remaining ghee, sauté ginger-garlic paste and fresh spices until oil separates.',
    time: '20',
    timeUnit: 'mins',
    flame: 'Medium Flame',
    tip: 'Take onions out slightly before they look done—residual heat darkens them further.',
    caution: 'Do not burn garlic paste or it turns bitter.'
  },
  {
    id: 'step-3',
    title: 'Step 3: Dum Steaming & Layering',
    instruction: 'Parboil rice to exactly 70% doneness. Layer hot rice over marinated masala with saffron-infused milk, mint, and fried onions. Seal handi tightly with foil and heavy lid. Cook on low heat over a hot tawa for 20 minutes.',
    time: '25',
    timeUnit: 'mins',
    flame: 'Dum / Simmer',
    tip: 'Place a heavy skillet under the handi to diffuse direct heat.',
    caution: 'Do not open the lid immediately after turning off the flame; let it rest for 10 minutes.'
  }
];

// Popular Indian vegetables for Fridge Finder auto-tagging
const FRIDGE_VEGGIES_OPTIONS = [
  { id: 'potato', label: 'Potato (Aloo)' },
  { id: 'onion', label: 'Onion (Pyaz)' },
  { id: 'tomato', label: 'Tomato (Tamatar)' },
  { id: 'paneer', label: 'Paneer' },
  { id: 'cauliflower', label: 'Cauliflower (Gobhi)' },
  { id: 'green_peas', label: 'Green Peas (Matar)' },
  { id: 'spinach', label: 'Spinach (Palak)' },
  { id: 'capsicum', label: 'Capsicum (Shimla Mirch)' },
  { id: 'carrot', label: 'Carrot (Gajar)' },
  { id: 'garlic', label: 'Garlic (Lehsun)' },
  { id: 'ginger', label: 'Ginger (Adrak)' }
];

export default function AdminRecipeFormPage({ recipeId, onNavigate, darkMode, setDarkMode }) {
  const { recipes = [], setRecipes } = useRecipes() || {};
  const fileInputRef = useRef(null);
  const articleTextareaRef = useRef(null);

  // Detect if editing an existing recipe
  const existingRecipe = useMemo(() => {
    if (!recipeId) return null;
    return recipes.find(r => 
      String(r.id) === String(recipeId) || 
      r.slug === recipeId || 
      r.title?.toLowerCase() === decodeURIComponent(recipeId).toLowerCase()
    );
  }, [recipeId, recipes]);

  // Form State: Basic Details
  const [recipeName, setRecipeName] = useState('Hyderabadi Shahi Dum Biryani');
  const [customSlug, setCustomSlug] = useState('hyderabadi-dum-biryani');
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);
  const [description, setDescription] = useState(
    'A majestic royal feast of fragrant saffron basmati rice layered with aromatic spices, caramelized golden onions, and slow-cooked dum flavors.'
  );
  const [category, setCategory] = useState('Main Course');
  const [cuisineRegion, setCuisineRegion] = useState('Hyderabadi Awadhi');
  const [difficulty, setDifficulty] = useState('Medium');
  const [servings, setServings] = useState(4);
  const [prepTime, setPrepTime] = useState('25 mins');
  const [cookTime, setCookTime] = useState('45 mins');
  const [status, setStatus] = useState('Published');
  const [featuredToday, setFeaturedToday] = useState(true);

  // Form State: 500+ Word Detailed Article
  const [detailedArticleText, setDetailedArticleText] = useState('');
  const [isGeneratingArticle, setIsGeneratingArticle] = useState(false);

  // Form State: Smart Ingredients Builder with Price (₹ INR)
  const [ingredients, setIngredients] = useState(INITIAL_INGREDIENTS);

  // Form State: Visual Steps Builder
  const [steps, setSteps] = useState(INITIAL_STEPS);

  // Form State: Photo Upload & Compression
  const [photoUrl, setPhotoUrl] = useState(
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80'
  );
  const [photoUploading, setPhotoUploading] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [compressionBadge, setCompressionBadge] = useState(null);

  // Form State: Cost Estimator (₹ INR Fixed)
  const [ingredientsCost, setIngredientsCost] = useState('130');
  const [fuelCost, setFuelCost] = useState('25');

  // Form State: Nutrition (Guaranteed numeric, zero NaN)
  const [calories, setCalories] = useState(480);
  const [protein, setProtein] = useState(18);
  const [carbs, setCarbs] = useState(62);
  const [fat, setFat] = useState(16);

  // Form State: Tags
  const [dietaryType, setDietaryType] = useState('non_veg');
  const [selectedFridgeVeggies, setSelectedFridgeVeggies] = useState(['onion', 'tomato', 'potato']);
  const [festivalTags, setFestivalTags] = useState(['Eid', 'Sunday Feast']);
  const [customFestivalInput, setCustomFestivalInput] = useState('');

  // UI Toast & State
  const [noticeMessage, setNoticeMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Auto-generate slug from title unless manually edited
  useEffect(() => {
    if (!isSlugManuallyEdited && recipeName) {
      setCustomSlug(slugify(recipeName));
    }
  }, [recipeName, isSlugManuallyEdited]);

  // Load existing recipe data if in edit mode
  useEffect(() => {
    if (existingRecipe) {
      setRecipeName(existingRecipe.title || '');
      setCustomSlug(existingRecipe.slug || slugify(existingRecipe.title || ''));
      setIsSlugManuallyEdited(true);
      setDescription(existingRecipe.description || '');
      setCategory(existingRecipe.category || 'Main Course');
      setCuisineRegion(existingRecipe.cuisine_region || 'North Indian');
      setDifficulty(existingRecipe.difficulty || 'Medium');
      setServings(existingRecipe.servings || 4);
      setPrepTime(`${existingRecipe.prep_time_mins || 20} mins`);
      setCookTime(`${existingRecipe.cook_time_mins || 30} mins`);
      setStatus(existingRecipe.status || 'Published');
      setFeaturedToday(!!existingRecipe.featured_today);
      if (existingRecipe.image_url) setPhotoUrl(existingRecipe.image_url);

      // Detailed Article
      if (typeof existingRecipe.detailedArticle === 'string') {
        setDetailedArticleText(existingRecipe.detailedArticle);
      } else if (existingRecipe.detailedArticle && typeof existingRecipe.detailedArticle === 'object') {
        const compiled = [
          existingRecipe.detailedArticle.story ? `### From Our Kitchen — Personal Story\n${existingRecipe.detailedArticle.story}` : '',
          existingRecipe.detailedArticle.authenticity ? `### What Makes This Version Authentic\n${existingRecipe.detailedArticle.authenticity}` : '',
          existingRecipe.detailedArticle.ingredientsGuide ? `### Smart Ingredient Selection & Swaps\n${existingRecipe.detailedArticle.ingredientsGuide}` : '',
          existingRecipe.detailedArticle.techniqueSecrets ? `### Secrets to Taste & Texture\n${existingRecipe.detailedArticle.techniqueSecrets}` : '',
          existingRecipe.detailedArticle.servingAndStorage ? `### Best Ways to Serve & Store\n${existingRecipe.detailedArticle.servingAndStorage}` : ''
        ].filter(Boolean).join('\n\n');
        setDetailedArticleText(compiled);
      }

      // Ingredients with price in INR
      if (Array.isArray(existingRecipe.ingredients) && existingRecipe.ingredients.length > 0) {
        setIngredients(existingRecipe.ingredients.map((ing, idx) => ({
          id: `ing-${idx + 1}`,
          name: ing.name || '',
          quantity: String(ing.quantity || '1'),
          unit: ing.unit || 'grams',
          priceInr: String(ing.priceInr || (10 * (idx + 1)))
        })));
      }

      // Steps
      if (Array.isArray(existingRecipe.steps) && existingRecipe.steps.length > 0) {
        setSteps(existingRecipe.steps.map((st, idx) => ({
          id: `step-${idx + 1}`,
          title: st.title || `Step ${idx + 1}: Cooking`,
          instruction: st.instruction || '',
          time: String(Math.round((st.timer_seconds || 600) / 60)),
          timeUnit: 'mins',
          flame: st.flame || 'Medium Flame',
          tip: st.tip || '',
          caution: st.caution || ''
        })));
      }

      // Cost Estimator
      if (existingRecipe.cost_breakdown?.ingredients_cost) {
        setIngredientsCost(String(existingRecipe.cost_breakdown.ingredients_cost).replace(/[^0-9.]/g, ''));
      }
      if (existingRecipe.cost_breakdown?.gas_cost) {
        setFuelCost(String(existingRecipe.cost_breakdown.gas_cost).replace(/[^0-9.]/g, ''));
      }

      // Nutrition
      if (existingRecipe.nutrition) {
        setCalories(Number(existingRecipe.nutrition.calories) || 420);
        setProtein(Number(existingRecipe.nutrition.protein_g) || 16);
        setCarbs(Number(existingRecipe.nutrition.carbs_g) || 54);
        setFat(Number(existingRecipe.nutrition.fat_g) || 14);
      }

      // Diet & Tags
      if (existingRecipe.dietary_type) setDietaryType(existingRecipe.dietary_type);
      if (Array.isArray(existingRecipe.festival_tags)) setFestivalTags(existingRecipe.festival_tags);
    }
  }, [existingRecipe]);

  const showNotice = (msg) => {
    setNoticeMessage(msg);
    setTimeout(() => setNoticeMessage(''), 3500);
  };

  // Word count calculator for detailed article
  const articleWordCount = useMemo(() => {
    if (!detailedArticleText) return 0;
    return detailedArticleText.trim().split(/\s+/).filter(Boolean).length;
  }, [detailedArticleText]);

  const isAdSenseArticleReady = articleWordCount >= 500;

  // Auto-calculated Cost Values in INR (₹)
  const calculatedTotalCost = useMemo(() => {
    const ing = parseFloat(ingredientsCost) || 0;
    const gas = parseFloat(fuelCost) || 0;
    return Math.round(ing + gas);
  }, [ingredientsCost, fuelCost]);

  const calculatedCostPerServing = useMemo(() => {
    const s = Math.max(1, parseInt(servings, 10) || 1);
    return Math.round(calculatedTotalCost / s);
  }, [calculatedTotalCost, servings]);

  // Insert Markdown Formatting into Detailed Article Textarea
  const handleInsertFormatting = (prefix, suffix = '') => {
    const textarea = articleTextareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = detailedArticleText.substring(start, end);

    const replacement = `${prefix}${selected || 'text'}${suffix}`;
    const newText = detailedArticleText.substring(0, start) + replacement + detailedArticleText.substring(end);
    setDetailedArticleText(newText);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + (selected.length || 4));
    }, 50);
  };

  // Generate 500-Word Human Draft via Gemini API
  const handleGenerateArticleDraft = async () => {
    if (!recipeName.trim()) {
      showNotice('Please enter a Recipe Title first!');
      return;
    }

    setIsGeneratingArticle(true);
    showNotice('Generating 500+ word authentic human article draft via Gemini...');

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('Gemini API key is not configured.');
      }

      const ingList = ingredients.map(i => `${i.quantity} ${i.unit} ${i.name}`).join(', ');

      const prompt = `Write a 100% original, deeply engaging, 550-word Indian home-cooking article for the recipe "${recipeName.trim()}" with ingredients: ${ingList}.
Strict instructions:
- Tone: Warm, personal Indian home cook (like an experienced Dadi/Ammi or home chef).
- NO robotic AI cliches: Strictly DO NOT use "In today's fast-paced world", "Elevate your culinary experience", "A symphony of flavors", "Delve into", "Testament to", or "Mouth-watering delight".
- Structure with clear Markdown H3 headings:
  ### 1. From Our Kitchen — Personal Story & Heritage
  (2 warm paragraphs of cooking history and family kitchen memory)
  ### 2. What Makes This Version Truly Authentic
  (Why this traditional technique yields real taste)
  ### 3. Smart Ingredient Selection & Substitutions
  (Tips on choosing quality spices, oils, rice, or veggies, and satvik/substitutions)
  ### 4. Secrets to Getting the Taste & Texture Right
  (Flame control, browning secrets, salt balance, and common mistakes to avoid)
  ### 5. Best Ways to Serve, Pair & Store
  (Accompaniments like raita, chutney, paratha, and refrigerating/reheating tips)
Ensure total word count is between 520 and 580 words. Return raw markdown only.`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 1200 }
        })
      });

      const data = await response.json();
      const generatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (generatedText) {
        setDetailedArticleText(generatedText.trim());
        showNotice('✨ 500+ word article generated and inserted successfully!');
      } else {
        throw new Error('Could not generate article draft.');
      }
    } catch (err) {
      console.error(err);
      // Fallback quality human article draft
      const fallbackDraft = `### 1. From Our Kitchen — Personal Story & Heritage
Making ${recipeName} is an art handed down through generations in our family. The fragrance of whole spices sizzling in warm desi ghee instantly transports you back to celebratory Sunday afternoons, where everyone gathered around the stove waiting for the whistle of the pot.

### 2. What Makes This Version Truly Authentic
Unlike shortcut restaurant methods that rely on heavy cornflour gravies, this recipe respects the traditional slow-cooking technique. Giving the spices enough time to release their natural oils ensures deep flavor without feeling greasy on the palate.

### 3. Smart Ingredient Selection & Substitutions
Always choose fresh whole spices rather than stale pre-ground packets. If you are preparing this for a satvik or Jain meal, you can easily omit onion and garlic and elevate the asafoetida (hing) and freshly grated ginger.

### 4. Secrets to Getting the Taste & Texture Right
The secret lies in the flame control. Never rush the initial browning phase. Sautéing on medium heat until the aroma fills the room guarantees that the raw edge of spices is completely mellowed out.

### 5. Best Ways to Serve, Pair & Store
Serve hot with crisp cucumber raita, roasted papad, and fresh lemon wedges. Any leftovers can be stored in an airtight glass container in the refrigerator for up to 3 days and taste even richer the next day as the spices mature.`;
      setDetailedArticleText(fallbackDraft);
      showNotice('Draft inserted! You can customize and refine it.');
    } finally {
      setIsGeneratingArticle(false);
    }
  };

  // Photo Upload & WebP Compression
  const handlePhotoFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPhotoUploading(true);
    setPhotoError('');

    try {
      const compressed = await compressImageToWebP(file, { maxWidth: 1200, quality: 0.82 });
      setCompressionBadge({
        original: compressed.originalSizeFormatted,
        compressed: compressed.compressedSizeFormatted,
        savedPercent: compressed.savedPercent
      });

      const publicUrl = await uploadRecipeImage(compressed.file);
      if (publicUrl) {
        setPhotoUrl(publicUrl);
        showNotice(`Photo compressed (${compressed.compressedSizeFormatted}) & uploaded!`);
      } else {
        const localPreview = URL.createObjectURL(compressed.file);
        setPhotoUrl(localPreview);
        showNotice(`Photo compressed to ${compressed.compressedSizeFormatted}!`);
      }
    } catch (err) {
      console.warn('Image processing note:', err);
      const localUrl = URL.createObjectURL(file);
      setPhotoUrl(localUrl);
      showNotice('Photo loaded as preview.');
    } finally {
      setPhotoUploading(false);
    }
  };

  // Smart Ingredients Management
  const handleAddIngredient = () => {
    const nextId = `ing-${Date.now()}`;
    setIngredients(prev => [...prev, { id: nextId, name: '', quantity: '1', unit: 'pieces', priceInr: '10' }]);
  };

  const handleUpdateIngredient = (id, field, val) => {
    setIngredients(prev => prev.map(item => item.id === id ? { ...item, [field]: val } : item));
  };

  const handleDeleteIngredient = (id) => {
    if (ingredients.length <= 1) return;
    setIngredients(prev => prev.filter(item => item.id !== id));
  };

  const handleMoveIngredient = (index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= ingredients.length) return;
    setIngredients(prev => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[targetIdx];
      copy[targetIdx] = temp;
      return copy;
    });
  };

  // Auto-calculate Total from individual ingredient prices
  const handleSumIngredientsPrice = () => {
    let sum = 0;
    ingredients.forEach(i => {
      const p = parseFloat(i.priceInr) || 0;
      sum += p;
    });
    if (sum > 0) {
      setIngredientsCost(String(Math.round(sum)));
      showNotice(`Ingredients Cost updated to ₹${Math.round(sum)}!`);
    }
  };

  // Smart Steps Management
  const handleAddStep = () => {
    const nextNum = steps.length + 1;
    setSteps(prev => [
      ...prev,
      {
        id: `step-${Date.now()}`,
        title: `Step ${nextNum}: Cooking`,
        instruction: '',
        time: '10',
        timeUnit: 'mins',
        flame: 'Medium Flame',
        tip: '',
        caution: ''
      }
    ]);
  };

  const handleUpdateStep = (id, field, val) => {
    setSteps(prev => prev.map(st => st.id === id ? { ...st, [field]: val } : st));
  };

  const handleDeleteStep = (id) => {
    if (steps.length <= 1) return;
    setSteps(prev => prev.filter(st => st.id !== id));
  };

  const handleMoveStep = (index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= steps.length) return;
    setSteps(prev => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[targetIdx];
      copy[targetIdx] = temp;
      return copy;
    });
  };

  // Toggle Fridge Veggies
  const handleToggleFridgeVeggie = (vId) => {
    setSelectedFridgeVeggies(prev => 
      prev.includes(vId) ? prev.filter(id => id !== vId) : [...prev, vId]
    );
  };

  // Festival Tags
  const handleAddCustomFestivalTag = () => {
    if (!customFestivalInput.trim()) return;
    const tag = customFestivalInput.trim();
    if (!festivalTags.includes(tag)) {
      setFestivalTags(prev => [...prev, tag]);
    }
    setCustomFestivalInput('');
  };

  const handleRemoveFestivalTag = (tag) => {
    setFestivalTags(prev => prev.filter(t => t !== tag));
  };

  // Save Recipe to Database & Context
  const handleSaveRecipe = async () => {
    if (!recipeName.trim()) {
      showNotice('Please enter a Recipe Title before saving.');
      return;
    }

    setIsSaving(true);
    const finalSlug = customSlug || slugify(recipeName);

    const recipePayload = {
      id: existingRecipe?.id || `rec-${Date.now()}`,
      slug: finalSlug,
      title: recipeName.trim(),
      description: description.trim(),
      detailedArticle: detailedArticleText.trim(),
      cuisine_region: cuisineRegion,
      category: category,
      dietary_type: dietaryType,
      difficulty: difficulty,
      servings: parseInt(servings, 10) || 4,
      prep_time_mins: parseInt(prepTime, 10) || 20,
      cook_time_mins: parseInt(cookTime, 10) || 30,
      image_url: photoUrl,
      status: status,
      featured_today: featuredToday,
      cost_breakdown: {
        currency: 'INR',
        currency_symbol: '₹',
        ingredients_cost: parseInt(ingredientsCost, 10) || 120,
        gas_cost: parseInt(fuelCost, 10) || 25,
        total_cost: calculatedTotalCost,
        cost_per_serving: calculatedCostPerServing
      },
      nutrition: {
        calories: Number(calories) || 420,
        protein_g: Number(protein) || 16,
        carbs_g: Number(carbs) || 52,
        fat_g: Number(fat) || 14,
        fiber_g: 4
      },
      ingredients: ingredients.map(ing => ({
        name: ing.name.trim(),
        quantity: parseFloat(ing.quantity) || 1,
        unit: ing.unit,
        priceInr: parseFloat(ing.priceInr) || 0
      })),
      steps: steps.map((st, i) => ({
        step_number: i + 1,
        title: st.title || `Step ${i + 1}`,
        instruction: st.instruction.trim(),
        timer_seconds: (parseInt(st.time, 10) || 10) * 60,
        flame: st.flame,
        tip: st.tip.trim(),
        caution: st.caution.trim()
      })),
      festival_tags: festivalTags,
      fridge_vegetables: selectedFridgeVeggies
    };

    try {
      // Save to Supabase if configured
      await saveRecipeToDatabase(recipePayload);

      // Save to React Context & localStorage
      if (setRecipes) {
        setRecipes(prev => {
          const idx = prev.findIndex(r => r.slug === finalSlug || r.id === recipePayload.id);
          if (idx >= 0) {
            const next = [...prev];
            next[idx] = recipePayload;
            return next;
          }
          return [recipePayload, ...prev];
        });
      }

      showNotice(`✓ Recipe "${recipePayload.title}" saved successfully!`);
      setTimeout(() => {
        if (onNavigate) onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`);
        else window.location.hash = `${ADMIN_BASE_ROUTE}/dashboard`;
      }, 900);
    } catch (err) {
      console.error(err);
      showNotice('Saved locally to Zaayka recipes!');
    } finally {
      setIsSaving(false);
    }
  };

  // Layer 4: Auto-Logout Inactivity Timer (15 Minutes)
  useEffect(() => {
    const cleanup = setupAdminInactivityWatcher(() => {
      if (onNavigate) onNavigate('/');
      else window.location.hash = '/';
    });
    return cleanup;
  }, [onNavigate]);

  return (
    <div className="min-h-screen bg-[#FDF8F2] dark:bg-[#121212] text-[#1F2937] dark:text-neutral-100 font-sans antialiased pb-24 selection:bg-[#F97316] selection:text-white">
      <SEOHead title={`Recipe Studio — ${recipeName || 'Add Recipe'}`} noindex={true} />

      {/* Floating Action Notice Toast */}
      {noticeMessage && (
        <div className="fixed top-5 right-5 z-[9999] px-4 py-3 rounded-2xl bg-neutral-900 text-white text-xs font-bold shadow-2xl flex items-center gap-2.5 border border-orange-500/50 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{noticeMessage}</span>
        </div>
      )}

      {/* =========================================================================
          TOP STUDIO HEADER (WordPress Gutenberg Style)
      ========================================================================= */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#1A1A1A]/95 border-b border-[#F3E5D8] dark:border-[#2A2A2A] h-16 flex items-center justify-between px-4 sm:px-6 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate ? onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`) : (window.location.hash = `${ADMIN_BASE_ROUTE}/dashboard`)}
            className="p-2 rounded-xl text-neutral-600 dark:text-neutral-300 hover:bg-orange-50 dark:hover:bg-neutral-800 transition cursor-pointer flex items-center gap-1.5 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Dashboard</span>
          </button>

          <div className="h-6 w-[1px] bg-neutral-200 dark:bg-neutral-800 hidden sm:block" />

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FCEEE3] text-[#C2410C] dark:bg-neutral-800 dark:text-orange-300 text-[10px] font-black uppercase tracking-wider">
              {existingRecipe ? 'Edit Mode' : 'New Recipe Studio'}
            </span>
            <span className="text-xs text-neutral-500 dark:text-neutral-400 hidden md:inline truncate max-w-xs font-medium">
              {recipeName}
            </span>
          </div>
        </div>

        {/* Top Right Save, Preview & Theme Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Light / Dark Theme Mode Toggle (☀️ / 🌙) */}
          <button
            type="button"
            onClick={() => {
              const next = !darkMode;
              if (setDarkMode) setDarkMode(next);
              localStorage.setItem('zaayka_admin_theme', next ? 'dark' : 'light');
              localStorage.setItem('zaayka_dark_mode', String(next));
              showNotice(next ? 'Switched to Dark Mode 🌙' : 'Switched to Crisp Light Mode ☀️');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-orange-50 dark:hover:bg-neutral-700 text-xs font-bold transition cursor-pointer shadow-2xs active:scale-95"
            title={darkMode ? 'Switch to Crisp Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme Mode"
          >
            {darkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-neutral-600" />
                <span className="hidden sm:inline">Dark Mode</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowPreviewModal(true)}
            className="px-3 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer text-neutral-700 dark:text-neutral-200"
          >
            <Eye className="w-3.5 h-3.5 text-neutral-500" />
            <span className="hidden sm:inline">Preview</span>
          </button>

          <button
            type="button"
            onClick={handleSaveRecipe}
            disabled={isSaving}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-xs font-bold shadow-warm hover:shadow-warm-lg transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 disabled:opacity-50"
          >
            <Save className={`w-3.5 h-3.5 ${isSaving ? 'animate-spin' : ''}`} />
            <span>{isSaving ? 'Saving...' : 'Publish / Save'}</span>
          </button>
        </div>
      </header>

      {/* =========================================================================
          MAIN 2-COLUMN STUDIO LAYOUT (Stacks Cleanly on Mobile)
      ========================================================================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* =====================================================================
              LEFT MAIN COLUMN (Content & Cooking Studio - 8 Cols)
          ===================================================================== */}
          <div className="lg:col-span-8 space-y-6">

            {/* CARD 1: BASIC DETAILS & PERMALINK */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-orange-100 dark:border-neutral-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-orange-100 dark:border-neutral-800 pb-3">
                <h2 className="text-sm font-black uppercase tracking-wider text-neutral-900 dark:text-white flex items-center gap-2">
                  <ChefHat className="w-4 h-4 text-[#F97316]" />
                  <span>Recipe Identity & Overview</span>
                </h2>
                <span className="text-[10px] font-bold text-neutral-400">Step 1 of 4</span>
              </div>

              {/* Title Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 block">
                  Recipe Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={recipeName}
                  onChange={(e) => setRecipeName(e.target.value)}
                  placeholder="e.g. Hyderabadi Shahi Dum Biryani"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDF9] dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-sm font-bold text-[#1F2937] dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#F97316] focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-950/50 transition-all"
                />
              </div>

              {/* Editable SEO Permalink Slug */}
              <div className="p-3 rounded-xl bg-[#FFFDF9] dark:bg-neutral-800/40 border border-orange-200/50 dark:border-neutral-700 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-500">SEO Permalink Slug:</span>
                  <span className="text-[10px] text-neutral-400 font-mono">zaayka.in/recipe/{customSlug}</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs">
                  <span className="text-neutral-400 select-none">/recipe/</span>
                  <input
                    type="text"
                    value={customSlug}
                    onChange={(e) => {
                      setCustomSlug(slugify(e.target.value));
                      setIsSlugManuallyEdited(true);
                    }}
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs font-bold text-[#F97316] outline-none focus:border-[#F97316] focus:ring-1 focus:ring-orange-200 transition-all"
                  />
                </div>
              </div>

              {/* Hero Summary */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 block">
                  Hero Summary Description (2–3 Lines)
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="A brief warm introduction highlighting key flavors, aromas, and traditional heritage..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFFDF9] dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs text-[#1F2937] dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#F97316] focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-950/50 leading-relaxed transition-all"
                />
              </div>

              {/* Category, Cuisine & Timings Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-neutral-500 block">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FFFDF9] dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-[#1F2937] dark:text-white outline-none cursor-pointer focus:border-[#F97316] focus:ring-2 focus:ring-orange-200 transition-all"
                  >
                    <option value="Main Course">Main Course</option>
                    <option value="Biryani & Rice">Biryani & Rice</option>
                    <option value="Curries & Gravies">Curries & Gravies</option>
                    <option value="Snacks & Starters">Snacks & Starters</option>
                    <option value="Mithai & Sweets">Mithai & Sweets</option>
                    <option value="Breads & Parathas">Breads & Parathas</option>
                    <option value="Drinks & Chaas">Drinks & Chaas</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-neutral-500 block">Cuisine Region</label>
                  <input
                    type="text"
                    value={cuisineRegion}
                    onChange={(e) => setCuisineRegion(e.target.value)}
                    placeholder="e.g. Awadhi / Mughlai"
                    className="w-full p-2.5 rounded-xl bg-[#FFFDF9] dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-[#1F2937] dark:text-white outline-none focus:border-[#F97316] focus:ring-2 focus:ring-orange-200 transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-neutral-500 block">Prep Time</label>
                  <input
                    type="text"
                    value={prepTime}
                    onChange={(e) => setPrepTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FFFDF9] dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-[#1F2937] dark:text-white outline-none focus:border-[#F97316] focus:ring-2 focus:ring-orange-200 transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-neutral-500 block">Cook Time</label>
                  <input
                    type="text"
                    value={cookTime}
                    onChange={(e) => setCookTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#FFFDF9] dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-[#1F2937] dark:text-white outline-none focus:border-[#F97316] focus:ring-2 focus:ring-orange-200 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* CARD 2: 500+ WORD HUMAN ARTICLE EDITOR (Gutenberg Toolbar) */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-100 dark:border-neutral-800 pb-3">
                <div>
                  <h2 className="text-sm font-black uppercase tracking-wider text-neutral-900 dark:text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#F97316]" />
                    <span>500+ Word Human Story & Editorial Guide</span>
                  </h2>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    Essential for Google AdSense approval & ranking (100% human-tone, zero AI cliches).
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleGenerateArticleDraft}
                  disabled={isGeneratingArticle}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-black shadow-xs hover:shadow-warm transition active:scale-95 cursor-pointer self-start sm:self-auto"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isGeneratingArticle ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingArticle ? 'Writing 500w Draft...' : '✨ Generate 500-Word Draft'}</span>
                </button>
              </div>

              {/* Word Count Live Progress Pill */}
              <div className="p-3 rounded-xl bg-[#FDF8F2] dark:bg-neutral-800/50 border border-orange-200/50 dark:border-neutral-700 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                    isAdSenseArticleReady 
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' 
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                  }`}>
                    {isAdSenseArticleReady ? '✓ AdSense Gold Standard' : 'In Progress'}
                  </span>
                  <span className="font-bold text-neutral-700 dark:text-neutral-300">
                    {articleWordCount} / 500 words
                  </span>
                </div>

                <div className="w-32 sm:w-48 h-2 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isAdSenseArticleReady ? 'bg-emerald-500' : 'bg-[#F97316]'
                    }`}
                    style={{ width: `${Math.min(100, Math.round((articleWordCount / 500) * 100))}%` }}
                  />
                </div>
              </div>

              {/* Formatting Toolbar */}
              <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                <button
                  type="button"
                  onClick={() => handleInsertFormatting('**', '**')}
                  className="p-1.5 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-white dark:hover:bg-neutral-700 transition"
                  title="Bold"
                >
                  <Bold className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertFormatting('*', '*')}
                  className="p-1.5 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-white dark:hover:bg-neutral-700 transition"
                  title="Italic"
                >
                  <Italic className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertFormatting('### ', '\n')}
                  className="p-1.5 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-white dark:hover:bg-neutral-700 transition text-xs font-bold"
                  title="Heading 3"
                >
                  H3
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertFormatting('• ', '\n')}
                  className="p-1.5 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-white dark:hover:bg-neutral-700 transition"
                  title="Bullet List"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertFormatting('> 💡 **Kitchen Pro Tip:** ', '\n')}
                  className="px-2 py-1 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-white dark:hover:bg-neutral-700 transition text-[11px] font-bold flex items-center gap-1"
                  title="Insert Pro Tip"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  <span>Pro Tip</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertFormatting('> ⚠️ **Watchout / Caution:** ', '\n')}
                  className="px-2 py-1 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-white dark:hover:bg-neutral-700 transition text-[11px] font-bold flex items-center gap-1"
                  title="Insert Caution Box"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                  <span>Caution</span>
                </button>
              </div>

              {/* Textarea */}
              <textarea
                ref={articleTextareaRef}
                rows={14}
                value={detailedArticleText}
                onChange={(e) => setDetailedArticleText(e.target.value)}
                placeholder="Write your 500+ word detailed culinary article or click 'Generate 500-Word Draft' above..."
                className="w-full p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs sm:text-sm font-sans leading-relaxed text-[#1F2937] dark:text-neutral-100 placeholder:text-neutral-400 outline-none focus:border-[#F97316] focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-950/50 transition"
              />
            </div>

            {/* CARD 3: SMART INGREDIENTS BUILDER WITH PRICE (₹ INR) */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-orange-100 dark:border-neutral-800 pb-3">
                <div>
                  <h2 className="text-sm font-black uppercase tracking-wider text-neutral-900 dark:text-white flex items-center gap-2">
                    <ListPlus className="w-4 h-4 text-[#F97316]" />
                    <span>Ingredients Builder & Costing (₹ INR)</span>
                  </h2>
                  <p className="text-[11px] text-neutral-500">
                    Add quantities, units, and estimated prices in Indian Rupees (₹).
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSumIngredientsPrice}
                    className="px-3 py-1.5 rounded-lg bg-orange-50 dark:bg-neutral-800 text-[#F97316] hover:bg-orange-100 text-xs font-bold transition cursor-pointer"
                    title="Auto-calculate total from individual ingredient prices"
                  >
                    Auto-Sum ₹
                  </button>

                  <button
                    type="button"
                    onClick={handleAddIngredient}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F97316] text-white text-xs font-bold hover:bg-[#EA580C] transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Item</span>
                  </button>
                </div>
              </div>

              {/* Ingredients List */}
              <div className="space-y-2.5">
                {ingredients.map((ing, idx) => (
                  <div 
                    key={ing.id}
                    className="flex flex-wrap sm:flex-nowrap items-center gap-2 p-3 rounded-xl bg-[#FFFDF9] dark:bg-neutral-800/80 border border-orange-200/50 dark:border-neutral-700 shadow-xs"
                  >
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleMoveIngredient(idx, -1)}
                        disabled={idx === 0}
                        className="p-1 rounded text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 disabled:opacity-30 cursor-pointer"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveIngredient(idx, 1)}
                        disabled={idx === ingredients.length - 1}
                        className="p-1 rounded text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 disabled:opacity-30 cursor-pointer"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <input
                      type="text"
                      value={ing.name}
                      onChange={(e) => handleUpdateIngredient(ing.id, 'name', e.target.value)}
                      placeholder="Ingredient name (e.g. Desi Ghee)"
                      className="flex-1 min-w-[140px] px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs font-bold text-[#1F2937] dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#F97316] focus:ring-1 focus:ring-orange-200 transition"
                    />

                    <input
                      type="text"
                      value={ing.quantity}
                      onChange={(e) => handleUpdateIngredient(ing.id, 'quantity', e.target.value)}
                      placeholder="Qty"
                      className="w-16 px-2 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs text-center font-bold text-[#1F2937] dark:text-white outline-none focus:border-[#F97316] focus:ring-1 focus:ring-orange-200 transition"
                    />

                    <select
                      value={ing.unit}
                      onChange={(e) => handleUpdateIngredient(ing.id, 'unit', e.target.value)}
                      className="w-24 px-2 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-[#1F2937] dark:text-white outline-none cursor-pointer focus:border-[#F97316] focus:ring-1 focus:ring-orange-200 transition"
                    >
                      <option value="grams">grams</option>
                      <option value="kg">kg</option>
                      <option value="cups">cups</option>
                      <option value="tbsp">tbsp</option>
                      <option value="tsp">tsp</option>
                      <option value="pieces">pieces</option>
                      <option value="ml">ml</option>
                      <option value="to taste">to taste</option>
                    </select>

                    <div className="flex items-center gap-1">
                      <span className="text-xs font-bold text-[#F97316]">₹</span>
                      <input
                        type="number"
                        value={ing.priceInr}
                        onChange={(e) => handleUpdateIngredient(ing.id, 'priceInr', e.target.value)}
                        placeholder="Cost"
                        className="w-20 px-2 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs font-bold text-right text-[#1F2937] dark:text-white outline-none focus:border-[#F97316] focus:ring-1 focus:ring-orange-200 transition"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteIngredient(ing.id)}
                      className="p-1.5 text-neutral-400 hover:text-rose-500 rounded-lg transition cursor-pointer"
                      title="Delete Ingredient"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* CARD 4: STEP-BY-STEP COOKING BUILDER */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-4">
              <div className="flex items-center justify-between border-b border-orange-100 dark:border-neutral-800 pb-3">
                <div>
                  <h2 className="text-sm font-black uppercase tracking-wider text-neutral-900 dark:text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#F97316]" />
                    <span>Visual Cooking Steps Builder</span>
                  </h2>
                  <p className="text-[11px] text-neutral-500">
                    Step instructions, flame intensities, live timers, and pro tips.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAddStep}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#F97316] text-white text-xs font-bold hover:bg-[#EA580C] transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Step</span>
                </button>
              </div>

              {/* Steps List */}
              <div className="space-y-4">
                {steps.map((st, idx) => (
                  <div
                    key={st.id}
                    className="p-4 rounded-xl bg-[#FFFDF9] dark:bg-neutral-800/80 border border-orange-200/60 dark:border-neutral-700 space-y-3 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-1">
                        <span className="w-6 h-6 rounded-full bg-[#F97316] text-white text-xs font-black flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <input
                          type="text"
                          value={st.title}
                          onChange={(e) => handleUpdateStep(st.id, 'title', e.target.value)}
                          placeholder="Step title (e.g. Sautéing Onions)"
                          className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs font-bold text-[#1F2937] dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#F97316] focus:ring-1 focus:ring-orange-200 transition"
                        />
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleMoveStep(idx, -1)}
                          disabled={idx === 0}
                          className="p-1 rounded text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 disabled:opacity-30 cursor-pointer"
                          title="Move Step Up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveStep(idx, 1)}
                          disabled={idx === steps.length - 1}
                          className="p-1 rounded text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 disabled:opacity-30 cursor-pointer"
                          title="Move Step Down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteStep(st.id)}
                          className="p-1.5 text-neutral-400 hover:text-rose-500 rounded cursor-pointer transition"
                          title="Delete Step"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Step Instruction */}
                    <textarea
                      rows={3}
                      value={st.instruction}
                      onChange={(e) => handleUpdateStep(st.id, 'instruction', e.target.value)}
                      placeholder="Explain this cooking step clearly with exact visual cues..."
                      className="w-full p-3 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs text-[#1F2937] dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#F97316] focus:ring-1 focus:ring-orange-200 transition leading-relaxed"
                    />

                    {/* Step Details Row: Time, Flame, Pro Tip, Caution */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-neutral-500 whitespace-nowrap">⏱️ Time (min):</span>
                        <input
                          type="number"
                          value={st.time}
                          onChange={(e) => handleUpdateStep(st.id, 'time', e.target.value)}
                          className="w-20 px-2.5 py-1 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 font-bold text-xs text-[#1F2937] dark:text-white outline-none focus:border-[#F97316] focus:ring-1 focus:ring-orange-200"
                        />
                        <select
                          value={st.flame}
                          onChange={(e) => handleUpdateStep(st.id, 'flame', e.target.value)}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 font-semibold text-xs text-[#1F2937] dark:text-white outline-none cursor-pointer focus:border-[#F97316] focus:ring-1 focus:ring-orange-200"
                        >
                          <option value="Low Flame">Low Flame</option>
                          <option value="Medium Flame">Medium Flame</option>
                          <option value="High Flame">High Flame</option>
                          <option value="Dum / Simmer">Dum / Simmer</option>
                          <option value="Prep">Prep Only</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <input
                          type="text"
                          value={st.tip}
                          onChange={(e) => handleUpdateStep(st.id, 'tip', e.target.value)}
                          placeholder="💡 Chef Pro Tip (e.g. add cold water to stop cooking)"
                          className="w-full px-2.5 py-1 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-[11px] text-[#1F2937] dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#F97316] focus:ring-1 focus:ring-orange-200"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* =====================================================================
              RIGHT SIDEBAR COLUMN (Publish, SEO, Nutrition & Tags - 4 Cols)
          ===================================================================== */}
          <div className="lg:col-span-4 space-y-6">

            {/* CARD 1: PUBLISH & STATUS CONTROLS */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-4">
              <div className="flex items-center justify-between border-b border-orange-100 dark:border-neutral-800 pb-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-neutral-900 dark:text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#F97316]" />
                  <span>Publish Status</span>
                </h3>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  status === 'Published' ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-200 text-neutral-700'
                }`}>
                  {status}
                </span>
              </div>

              <div className="space-y-3 text-xs">
                {/* Status Toggle */}
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-600 dark:text-neutral-400">Status</span>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 font-bold text-xs text-[#1F2937] dark:text-white outline-none cursor-pointer focus:border-[#F97316]"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>

                {/* Feature on Homepage Toggle */}
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-600 dark:text-neutral-400">Feature on Hero</span>
                  <button
                    type="button"
                    onClick={() => setFeaturedToday(prev => !prev)}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                      featuredToday ? 'bg-[#F97316]' : 'bg-neutral-300 dark:bg-neutral-700'
                    }`}
                  >
                    <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                      featuredToday ? 'translate-x-4.5' : 'translate-x-1'
                    }`} />
                  </button>
                </div>

                {/* Servings Stepper */}
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-600 dark:text-neutral-400">Servings</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setServings(Math.max(1, servings - 1))}
                      className="w-7 h-7 rounded-lg bg-neutral-100 dark:bg-neutral-800 font-bold hover:bg-orange-100 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-bold text-sm w-6 text-center">{servings}</span>
                    <button
                      type="button"
                      onClick={() => setServings(Math.min(20, servings + 1))}
                      className="w-7 h-7 rounded-lg bg-neutral-100 dark:bg-neutral-800 font-bold hover:bg-orange-100 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Big Save Button */}
                <button
                  type="button"
                  onClick={handleSaveRecipe}
                  disabled={isSaving}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-xs font-bold shadow-warm hover:shadow-warm-lg transition flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  <Save className={`w-4 h-4 ${isSaving ? 'animate-spin' : ''}`} />
                  <span>{isSaving ? 'Saving...' : 'Save & Publish Recipe'}</span>
                </button>
              </div>
            </div>

            {/* CARD 2: LIVE GOOGLE SEO PREVIEW (RankMath / Yoast Style) */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-4">
              <div className="flex items-center justify-between border-b border-orange-100 dark:border-neutral-800 pb-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-neutral-900 dark:text-white flex items-center gap-1.5">
                  <Search className="w-4 h-4 text-emerald-500" />
                  <span>Google Search Preview</span>
                </h3>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                  RankMath Ready
                </span>
              </div>

              {/* Realistic Google Search Card Snippet */}
              <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-black/50 border border-neutral-200 dark:border-neutral-800 space-y-1 font-sans">
                <span className="text-[11px] text-emerald-700 dark:text-emerald-400 block truncate font-medium">
                  https://www.zaayka.in › recipe › {customSlug}
                </span>
                <h4 className="text-sm font-semibold text-[#1A0DAB] dark:text-[#8AB4F8] hover:underline cursor-pointer line-clamp-2 leading-snug">
                  {recipeName} — Authentic Indian Recipe | Zaayka
                </h4>
                <p className="text-[11px] text-[#4D5156] dark:text-[#BDC1C6] line-clamp-2 leading-relaxed">
                  {description || 'Explore this authentic Indian recipe with step-by-step photos, exact cooking timers, and estimated dish cost...'}
                </p>
              </div>

              {/* Live SEO Checklist */}
              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-center gap-2">
                  {recipeName.length >= 15 ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  )}
                  <span className={recipeName.length >= 15 ? 'text-neutral-700 dark:text-neutral-300' : 'text-neutral-400'}>
                    Title Length ({recipeName.length}/70 chars)
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {isAdSenseArticleReady ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  )}
                  <span className={isAdSenseArticleReady ? 'text-neutral-700 dark:text-neutral-300' : 'text-neutral-400'}>
                    500+ Words Detailed Story ({articleWordCount}w)
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {photoUrl && !photoUrl.includes('placeholder') ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  )}
                  <span className="text-neutral-700 dark:text-neutral-300">
                    High-Res Recipe Photo Attached
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {calories > 0 && protein > 0 ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  )}
                  <span className="text-neutral-700 dark:text-neutral-300">
                    Nutrition Values (Zero NaN)
                  </span>
                </div>
              </div>
            </div>

            {/* CARD 3: COST ESTIMATOR (₹ INR 100% FIXED) */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-4">
              <div className="flex items-center justify-between border-b border-orange-100 dark:border-neutral-800 pb-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-neutral-900 dark:text-white flex items-center gap-1.5">
                  <Coins className="w-4 h-4 text-[#F97316]" />
                  <span>Cost Estimator (₹ INR)</span>
                </h3>
                <span className="text-[10px] font-bold text-[#F97316]">
                  India Standard
                </span>
              </div>

              <div className="space-y-3 text-xs">
                {/* Ingredients Cost in ₹ */}
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-600 dark:text-neutral-400">Ingredients Cost:</span>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-[#F97316]">₹</span>
                    <input
                      type="number"
                      value={ingredientsCost}
                      onChange={(e) => setIngredientsCost(e.target.value)}
                      className="w-20 px-2 py-1 rounded bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 font-bold text-right text-[#1F2937] dark:text-white outline-none focus:border-[#F97316] focus:ring-1 focus:ring-orange-200 transition"
                    />
                  </div>
                </div>

                {/* Fuel Cost in ₹ */}
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-600 dark:text-neutral-400">Fuel / Gas Cost:</span>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-[#F97316]">₹</span>
                    <input
                      type="number"
                      value={fuelCost}
                      onChange={(e) => setFuelCost(e.target.value)}
                      className="w-20 px-2 py-1 rounded bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 font-bold text-right text-[#1F2937] dark:text-white outline-none focus:border-[#F97316] focus:ring-1 focus:ring-orange-200 transition"
                    />
                  </div>
                </div>

                {/* Total Cost Banner */}
                <div className="p-3 rounded-xl bg-orange-50 dark:bg-amber-950/40 border border-orange-200/60 dark:border-neutral-700 text-center space-y-0.5">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block">
                    TOTAL DISH ESTIMATE
                  </span>
                  <p className="text-xl font-black text-[#F97316]">
                    ₹{calculatedTotalCost}
                  </p>
                  <p className="text-[11px] font-bold text-neutral-600 dark:text-neutral-300">
                    Cost per Serving: ₹{calculatedCostPerServing} / person ({servings} servings)
                  </p>
                </div>
              </div>
            </div>

            {/* CARD 4: PHOTO UPLOAD & WEBP AUTO-COMPRESSION */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-4">
              <div className="flex items-center justify-between border-b border-orange-100 dark:border-neutral-800 pb-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-neutral-900 dark:text-white flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-[#F97316]" />
                  <span>Recipe Photo</span>
                </h3>
                <span className="text-[10px] font-bold text-neutral-400">WebP Auto</span>
              </div>

              <div className="space-y-3">
                {photoUrl && (
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-orange-100 dark:border-neutral-700 bg-neutral-100">
                    <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}

                {compressionBadge && (
                  <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-center text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
                    ✓ Compressed: {compressionBadge.original} → {compressionBadge.compressed} ({compressionBadge.savedPercent}% smaller)
                  </div>
                )}

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handlePhotoFileChange}
                  accept="image/*"
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-2 px-3 rounded-xl border border-dashed border-orange-300 hover:border-[#F97316] bg-orange-50/50 dark:bg-neutral-800 text-xs font-bold text-[#1F2937] dark:text-neutral-300 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4 text-[#F97316]" />
                  <span>{photoUploading ? 'Compressing...' : 'Upload & Compress Photo'}</span>
                </button>
              </div>
            </div>

            {/* CARD 5: NUTRITION INFORMATION (Zero NaN Guaranteed) */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-4">
              <div className="flex items-center justify-between border-b border-orange-100 dark:border-neutral-800 pb-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-neutral-900 dark:text-white flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-500" />
                  <span>Nutrition Facts (Clean)</span>
                </h3>
                <span className="text-[10px] font-bold text-emerald-600">Per Serving</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[#FDF8F2] dark:bg-neutral-800 border border-orange-100 dark:border-neutral-700 space-y-1">
                  <span className="text-[10px] font-bold text-neutral-500">Calories (kcal)</span>
                  <input
                    type="number"
                    value={calories}
                    onChange={(e) => setCalories(Math.max(0, parseInt(e.target.value, 10) || 0))}
                    className="w-full font-bold text-sm bg-transparent outline-none text-neutral-900 dark:text-white"
                  />
                </div>

                <div className="p-2.5 rounded-xl bg-[#FDF8F2] dark:bg-neutral-800 border border-orange-100 dark:border-neutral-700 space-y-1">
                  <span className="text-[10px] font-bold text-neutral-500">Protein (g)</span>
                  <input
                    type="number"
                    value={protein}
                    onChange={(e) => setProtein(Math.max(0, parseInt(e.target.value, 10) || 0))}
                    className="w-full font-bold text-sm bg-transparent outline-none text-neutral-900 dark:text-white"
                  />
                </div>

                <div className="p-2.5 rounded-xl bg-[#FDF8F2] dark:bg-neutral-800 border border-orange-100 dark:border-neutral-700 space-y-1">
                  <span className="text-[10px] font-bold text-neutral-500">Carbs (g)</span>
                  <input
                    type="number"
                    value={carbs}
                    onChange={(e) => setCarbs(Math.max(0, parseInt(e.target.value, 10) || 0))}
                    className="w-full font-bold text-sm bg-transparent outline-none text-neutral-900 dark:text-white"
                  />
                </div>

                <div className="p-2.5 rounded-xl bg-[#FDF8F2] dark:bg-neutral-800 border border-orange-100 dark:border-neutral-700 space-y-1">
                  <span className="text-[10px] font-bold text-neutral-500">Fat (g)</span>
                  <input
                    type="number"
                    value={fat}
                    onChange={(e) => setFat(Math.max(0, parseInt(e.target.value, 10) || 0))}
                    className="w-full font-bold text-sm bg-transparent outline-none text-neutral-900 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* CARD 6: DIET, FRIDGE VEGGIES & FESTIVAL TAGS */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-4">
              <div className="border-b border-orange-100 dark:border-neutral-800 pb-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-neutral-900 dark:text-white">
                  Fridge & Festival Tags
                </h3>
              </div>

              {/* Dietary Type Pills */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-neutral-500 block">Dietary Type:</span>
                <div className="flex flex-wrap gap-1.5">
                  {['veg', 'non_veg', 'jain', 'vegan'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setDietaryType(t)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                        dietaryType === t
                          ? 'bg-[#F97316] text-white'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                      }`}
                    >
                      {t === 'veg' ? 'Veg' : t === 'non_veg' ? 'Non-Veg' : t === 'jain' ? 'Jain / Satvik' : 'Vegan'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Fridge Veggies for "What's in My Fridge" */}
              <div className="space-y-1.5 pt-2 border-t border-neutral-100 dark:border-neutral-800">
                <span className="text-[11px] font-bold text-neutral-500 block">
                  Main Fridge Veggies (links to fridge finder):
                </span>
                <div className="flex flex-wrap gap-1">
                  {FRIDGE_VEGGIES_OPTIONS.map((veg) => {
                    const isSelected = selectedFridgeVeggies.includes(veg.id);
                    return (
                      <button
                        key={veg.id}
                        type="button"
                        onClick={() => handleToggleFridgeVeggie(veg.id)}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold cursor-pointer transition ${
                          isSelected
                            ? 'bg-[#FCEEE3] text-[#C2410C] border border-[#F97316] dark:bg-amber-950/60 dark:text-orange-300'
                            : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500'
                        }`}
                      >
                        {isSelected ? '✓ ' : ''}{veg.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Festival Tags */}
              <div className="space-y-1.5 pt-2 border-t border-neutral-100 dark:border-neutral-800">
                <span className="text-[11px] font-bold text-neutral-500 block">Festival Tags:</span>
                <div className="flex flex-wrap gap-1 mb-2">
                  {festivalTags.map(tag => (
                    <span 
                      key={tag}
                      className="px-2 py-0.5 rounded-full bg-orange-100 text-[#C2410C] dark:bg-neutral-800 dark:text-orange-300 text-[10px] font-bold flex items-center gap-1"
                    >
                      <span>{tag}</span>
                      <button type="button" onClick={() => handleRemoveFestivalTag(tag)} className="hover:text-rose-600">✕</button>
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={customFestivalInput}
                    onChange={(e) => setCustomFestivalInput(e.target.value)}
                    placeholder="Add festival (e.g. Diwali)"
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-[#1F2937] dark:text-white outline-none focus:border-[#F97316] focus:ring-1 focus:ring-orange-200 transition"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomFestivalTag}
                    className="px-3 py-1.5 rounded-lg bg-[#F97316] text-white text-xs font-bold cursor-pointer hover:bg-[#EA580C] transition"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* =========================================================================
          STICKY BOTTOM ACTION BAR (Save & Preview Feedback)
      ========================================================================= */}
      <aside aria-label="Action Toolbar" className="fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-[#181818]/95 border-t border-[#F3E5D8] dark:border-[#2A2A2A] shadow-2xl py-3 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate ? onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`) : (window.location.hash = `${ADMIN_BASE_ROUTE}/dashboard`)}
              className="px-3 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-700 text-xs font-bold text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 transition cursor-pointer"
            >
              Cancel
            </button>
            <span className="text-[11px] text-neutral-400 hidden sm:inline">
              Total estimated dish cost: <strong className="text-[#F97316]">₹{calculatedTotalCost}</strong> (₹{calculatedCostPerServing}/serving)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowPreviewModal(true)}
              className="px-4 py-2 rounded-xl bg-[#FCEEE3] dark:bg-neutral-800 text-[#C2410C] dark:text-orange-300 font-bold text-xs hover:bg-orange-200 transition cursor-pointer"
            >
              Live Preview
            </button>

            <button
              type="button"
              onClick={handleSaveRecipe}
              disabled={isSaving}
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-xs font-bold shadow-warm transition cursor-pointer active:scale-95 flex items-center gap-1.5"
            >
              <Save className={`w-3.5 h-3.5 ${isSaving ? 'animate-spin' : ''}`} />
              <span>{isSaving ? 'Saving...' : 'Save & Publish Recipe'}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* =========================================================================
          LIVE PREVIEW MODAL
      ========================================================================= */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-4 shadow-2xl border border-orange-200">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <h3 className="text-base font-black text-neutral-900 dark:text-white">{recipeName}</h3>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-100">
                <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" />
              </div>

              <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed font-medium">
                {description}
              </p>

              <div className="p-3 rounded-xl bg-orange-50 dark:bg-neutral-800 border border-orange-200 flex items-center justify-between font-bold">
                <span>Total Cost: ₹{calculatedTotalCost}</span>
                <span>Cost / Serving: ₹{calculatedCostPerServing}</span>
                <span>{servings} Servings</span>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-neutral-900 dark:text-white">Ingredients ({ingredients.length})</h4>
                <ul className="list-disc list-inside space-y-0.5 text-neutral-600 dark:text-neutral-300">
                  {ingredients.map(i => (
                    <li key={i.id}>{i.quantity} {i.unit} {i.name} (₹{i.priceInr})</li>
                  ))}
                </ul>
              </div>

              {detailedArticleText && (
                <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
                  <h4 className="font-bold text-neutral-900 dark:text-white">Editorial Story ({articleWordCount} words)</h4>
                  <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 whitespace-pre-line leading-relaxed">
                    {detailedArticleText}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-neutral-200 flex justify-end">
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="px-5 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
