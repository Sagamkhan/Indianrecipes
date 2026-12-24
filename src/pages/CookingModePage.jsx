import React, { useState, useEffect, useRef } from 'react';
import { 
  Utensils, Moon, Sun, Printer, Clock, Minus, Plus, 
  Mic, MicOff, Volume2, VolumeX, CheckCircle2, Circle, 
  Lightbulb, AlertTriangle, ChevronLeft, ChevronRight, 
  Play, Pause, RotateCcw, FileText, Check, Sparkles, 
  Share2, ArrowLeft, Flame, X, Bell, BellOff, Camera
} from 'lucide-react';
import { useLanguage, useTranslatedRecipe } from '../context/LanguageContext';
import { useRecipes } from '../context/RecipeContext';
import { INITIAL_RECIPES } from '../data/initialRecipes';
import { getCleanRecipeTitle } from '../data/recipeTitlesI18n';
import PrintPreviewModal from '../components/PrintPreviewModal';
import CookingCelebrationModal from '../components/CookingCelebrationModal';
import PhotoReviewSection from '../components/PhotoReviewSection';
import RecipeImage from '../components/RecipeImage';
import SEOHead from '../components/SEOHead';
import { 
  playKitchenTick, 
  playFinalCountdownBeep, 
  startTimerCompleteAlarm, 
  stopTimerCompleteAlarm, 
  playStepCompleteChime, 
  playCheckPopSound 
} from '../utils/audioKitchenLazy';
import { getCookMins } from '../utils/recipeTime.js';

const confetti = (opts) => import('canvas-confetti').then((m) => m.default?.(opts)).catch(() => {});
const recordCookedMeal = (payload) => import('../lib/supabase').then((m) => m.recordCookedMeal?.(payload)).catch(() => {});

// All 6 Comprehensive Steps for Biryani (Cooking Mode • Biryani)
const BIRYANI_STEPS = [
  {
    step_number: 1,
    title: 'Sauté Onions & Spices',
    time_display: '8-10 minutes',
    timer_seconds: 600, // 10 minutes default
    instruction: 'Heat 2 tbsp oil in a pan. Add the sliced onions and sauté until golden brown. Then add the ginger-garlic paste, turmeric, coriander powder, and biryani masala. Sauté for 1 minute.',
    image_url: '',
    tip: 'Sauté onions on low heat until golden brown',
    caution: 'Do not burn the spices'
  },
  {
    step_number: 2,
    title: 'Cook Rice 70%',
    time_display: '12 minutes',
    timer_seconds: 720,
    instruction: 'In a large pot, bring water to a rolling boil with whole cloves, bay leaves, and salt. Add soaked basmati rice and boil until 70% cooked (grain breaks into 3 parts when pressed). Drain immediately.',
    image_url: '',
    tip: 'Do not overcook the rice at this stage; it will finish steaming in dum',
    caution: 'Drain well in a colander so excess moisture does not make the biryani soggy'
  },
  {
    step_number: 3,
    title: 'Mix Yogurt & Chicken',
    time_display: '10 minutes',
    timer_seconds: 600,
    instruction: 'Combine whisked yogurt, marinated chicken/mutton, and half the sautéed golden onions. Cook gently on medium-low flame until the chicken is tender and fragrant oil floats to the top.',
    image_url: '',
    tip: 'Whisk yogurt with a fork beforehand to prevent curdling in hot gravy',
    caution: 'Maintain medium-low flame while stirring yogurt into the hot pan'
  },
  {
    step_number: 4,
    title: 'Layer & Dum Cook',
    time_display: '15 minutes',
    timer_seconds: 900,
    instruction: 'In a heavy-bottomed handi or pot, layer the cooked chicken gravy at the bottom, spread the par-cooked basmati rice evenly over it, and drizzle milk, saffron, and mint leaves.',
    image_url: '',
    tip: 'Seal the rim with wheat dough or double aluminum foil for airtight dum',
    caution: 'Use a heavy tawa underneath the pot to distribute heat evenly and prevent burning'
  },
  {
    step_number: 5,
    title: 'Garnish with Fried Onions & Herbs',
    time_display: '3 minutes',
    timer_seconds: 180,
    instruction: 'Gently uncover the pot. Scatter reserved crispy brown onions (birista), toasted cashews, chopped coriander, and a spoonful of desi ghee over the steaming rice.',
    image_url: '',
    tip: 'A spoonful of ghee on top keeps the rice glistening and aromatic',
    caution: 'Steam will be intensely hot when unsealing the pot'
  },
  {
    step_number: 6,
    title: 'Rest & Serve Hot',
    time_display: '5 minutes',
    timer_seconds: 300,
    instruction: 'Let the biryani rest undisturbed for 5 minutes. Use a flat saucer or gentle spatula to dig deep from the bottom so layers of rice and masala stay intact. Serve hot with raita and mirchi ka salan!',
    image_url: '',
    tip: 'Resting allows juices to settle back into every grain of rice',
    caution: 'Do not stir aggressively with a ladle to avoid breaking long rice grains'
  }
];

// Base ingredients for 4 servings (scaled to 5 servings default = 1.25x)
const BASE_INGREDIENTS = [
  { id: 'ing-1', name: 'Basmati Rice', baseAmount: 400, unit: 'g', icon: '🍚' },
  { id: 'ing-2', name: 'Chicken/Mutton', baseAmount: 400, unit: 'g', icon: '🍗' },
  { id: 'ing-3', name: 'Onions', baseAmount: 1.6, unit: 'Medium (Sliced)', icon: '🧅' },
  { id: 'ing-4', name: 'Yogurt', baseAmount: 0.4, unit: 'cup', icon: '🥛' },
  { id: 'ing-5', name: 'Ginger-Garlic Paste', baseAmount: 0.8, unit: 'tbsp', icon: '🧄' },
  { id: 'ing-6', name: 'Turmeric, Coriander, Biryani Masala', baseAmount: 1.2, unit: 'tbsp', icon: '🌶️' },
];

export default function CookingModePage({ 
  recipeId = 'biryani', 
  onNavigate, 
  darkMode, 
  setDarkMode 
}) {
  const { t } = useLanguage();
  const { recipes, recipesReady, ensureRecipes } = useRecipes();

  // Dynamically resolve active recipe by slug or ID with auto-translation
  const rawRecipe = (recipes || INITIAL_RECIPES).find(
    r => r.slug === recipeId || r.id === recipeId || r.id === `rec-${recipeId}`
  ) || INITIAL_RECIPES[0];
  const activeRecipe = useTranslatedRecipe(rawRecipe);

  const recipeSteps = (activeRecipe?.steps && activeRecipe.steps.length > 0) ? activeRecipe.steps : BIRYANI_STEPS;
  const initialBaseServings = activeRecipe?.servings || 4;

  // 1. Serving Scaler State
  const [servings, setServings] = useState(initialBaseServings);
  const scaleRatio = servings / initialBaseServings;

  // Step Tracker State
  const [currentStepIndex, setCurrentStepIndex] = useState(0); // 0 = Step 1
  const currentStep = recipeSteps[currentStepIndex] || recipeSteps[0];
  const totalSteps = recipeSteps.length;
  const progressPercent = Math.round(((currentStepIndex + 1) / totalSteps) * 100);

  // 2. Interactive Countdown Timer Widget & Pro Kitchen Audio State
  const [timerSeconds, setTimerSeconds] = useState(currentStep?.timer_seconds || 600);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerCaption, setTimerCaption] = useState(`${Math.round((currentStep?.timer_seconds || 600) / 60)}-minute timer is set`);
  const [tickSoundEnabled, setTickSoundEnabled] = useState(true);
  const [masterMute, setMasterMute] = useState(false);
  const [isAlarmRinging, setIsAlarmRinging] = useState(false);

  // Pro Kitchen & Celebration State
  const [wakeLockActive, setWakeLockActive] = useState(false);
  const [celebrationModalOpen, setCelebrationModalOpen] = useState(false);
  const [reviewFormAutoOpen, setReviewFormAutoOpen] = useState(false);
  const photoReviewRef = useRef(null);

  // 3. Optional item toggle (e.g. Milk — ½ cup)
  const [hasMilkOptional, setHasMilkOptional] = useState(true);
  const [checkedIngredients, setCheckedIngredients] = useState({});

  // 4. Voice Commands & Web Speech API State
  const [isListeningSpeech, setIsListeningSpeech] = useState(false);
  const [isSpeakingAudio, setIsSpeakingAudio] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [voiceNotice, setVoiceNotice] = useState('');
  const speechRecognitionRef = useRef(null);

  // 5. Print Modal State (Mock / Preview for Prompt #7)
  const [printModalOpen, setPrintModalOpen] = useState(false);

  // Screen Wake Lock API & Tab Visibility handling
  const wakeLockRef = useRef(null);
  const [isPageVisible, setIsPageVisible] = useState(() => (typeof document !== 'undefined' ? !document.hidden : true));

  const requestWakeLock = async () => {
    if ('wakeLock' in navigator) {
      try {
        wakeLockRef.current = await navigator.wakeLock.request('screen');
        setWakeLockActive(true);
      } catch (err) {
        console.warn('Screen WakeLock error:', err.message);
        setWakeLockActive(false);
      }
    }
  };

  const releaseWakeLock = async () => {
    if (wakeLockRef.current) {
      try {
        await wakeLockRef.current.release();
      } catch (e) {}
      wakeLockRef.current = null;
      setWakeLockActive(false);
    }
  };

  const toggleWakeLock = async () => {
    if (wakeLockActive) {
      await releaseWakeLock();
    } else {
      await requestWakeLock();
    }
  };

  useEffect(() => {
    requestWakeLock();
    const handleVisibilityChange = () => {
      const visible = !document.hidden;
      setIsPageVisible(visible);
      if (document.visibilityState === 'visible' && !wakeLockRef.current) {
        requestWakeLock();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      releaseWakeLock();
      stopTimerCompleteAlarm();
    };
  }, []);

  // Timer interval countdown with Web Audio API Synthesizer (pauses automatically when hidden)
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timerSeconds > 0 && isPageVisible) {
      interval = setInterval(() => {
        setTimerSeconds(prev => {
          const nextVal = prev - 1;
          if (!masterMute) {
            if (nextVal <= 10 && nextVal > 0) {
              // Final 10-second alert: Sharper, gentle countdown beeps (00:10 to 00:01)
              playFinalCountdownBeep(nextVal);
            } else if (tickSoundEnabled && nextVal > 0) {
              // Real-Time Tick-Tick Sound: alternating mechanical pitch
              playKitchenTick(nextVal % 2 === 0);
            }
          }
          return nextVal;
        });
      }, 1000);
    } else if (timerSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      setIsAlarmRinging(true);
      setTimerCaption('⏰ Timer finished! Kitchen alarm ringing');
      
      // Start repeating pleasant kitchen chime/bell melody
      if (!masterMute) {
        startTimerCompleteAlarm();
      }

      // Haptic vibration feedback
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        try {
          navigator.vibrate([300, 150, 300, 150, 400]);
        } catch (e) {}
      }

      // Visual confetti celebration burst
      confetti({ particleCount: 60, spread: 75, origin: { y: 0.7 } });
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timerSeconds, masterMute, tickSoundEnabled, isPageVisible]);

  // Format digital countdown string mm:ss
  const formatDigitalTimer = (sec) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Timer actions
  const handleStartTimer = () => {
    stopTimerCompleteAlarm();
    setIsAlarmRinging(false);
    setIsTimerRunning(true);
    setTimerCaption('Timer is running...');
  };

  const handlePauseTimer = () => {
    setIsTimerRunning(false);
    setTimerCaption('Timer is paused');
  };

  const handleStopAlarm = () => {
    stopTimerCompleteAlarm();
    setIsAlarmRinging(false);
    setTimerCaption('Alarm stopped');
  };

  const handleResetTimer = (customSec = currentStep.timer_seconds || 600) => {
    stopTimerCompleteAlarm();
    setIsAlarmRinging(false);
    setIsTimerRunning(false);
    setTimerSeconds(customSec);
    setTimerCaption(`${Math.round(customSec / 60)}-minute timer reset`);
  };

  const handleAddTimerSeconds = (secToAdd) => {
    stopTimerCompleteAlarm();
    setIsAlarmRinging(false);
    setTimerSeconds(prev => prev + secToAdd);
    setTimerCaption(`Added +${Math.round(secToAdd / 60)} min`);
  };

  // Web Speech API (Text-to-Speech)
  const handleListenToRecipe = () => {
    if (!('speechSynthesis' in window)) {
      setVoiceNotice('Voice playback is not supported in this browser.');
      setTimeout(() => setVoiceNotice(''), 6000);
      return;
    }

    if (isSpeakingAudio) {
      window.speechSynthesis.cancel();
      setIsSpeakingAudio(false);
      return;
    }

    window.speechSynthesis.cancel();
    const textToSpeak = `Step ${currentStep.step_number}. ${currentStep.title}. ${currentStep.instruction}. Tip: ${currentStep.tip}.`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    
    // Choose appropriate voice
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => v.lang.includes('en-IN') || v.lang.includes('en-GB') || v.lang.includes('en'));
    if (englishVoice) utterance.voice = englishVoice;

    utterance.onstart = () => setIsSpeakingAudio(true);
    utterance.onend = () => setIsSpeakingAudio(false);
    utterance.onerror = () => setIsSpeakingAudio(false);

    window.speechSynthesis.speak(utterance);
  };

  // Web Speech Recognition API (Speech-to-Text Voice Commands)
  const toggleVoiceRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceNotice('Voice commands are not supported in this browser. Use the quick action buttons below.');
      setTimeout(() => setVoiceNotice(''), 6000);
      return;
    }

    if (isListeningSpeech) {
      speechRecognitionRef.current?.stop();
      setIsListeningSpeech(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.lang = 'en-IN';

      recognition.onstart = () => setIsListeningSpeech(true);
      recognition.onend = () => setIsListeningSpeech(false);
      recognition.onerror = () => setIsListeningSpeech(false);

      recognition.onresult = (event) => {
        const last = event.results.length - 1;
        const command = event.results[last][0].transcript.toLowerCase().trim();
        setVoiceTranscript(command);
        handleExecuteVoiceCommand(command);
      };

      speechRecognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.warn('Voice recognition initialization error:', err);
    }
  };

  // Voice Command Dispatcher
  const handleExecuteVoiceCommand = (command) => {
    if (command.includes('5 people') || command.includes('five people')) {
      setServings(5);
    } else if (command.includes('timer') || command.includes('10 minute')) {
      handleResetTimer(600);
      handleStartTimer();
    } else if (command.includes('milk')) {
      setHasMilkOptional(prev => !prev);
    } else if (command.includes('next') || command.includes('next step')) {
      handleNextStep();
    } else if (command.includes('previous') || command.includes('back')) {
      handlePrevStep();
    } else if (command.includes('listen') || command.includes('read')) {
      handleListenToRecipe();
    }
  };

  // Step Navigation
  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      const prevIdx = currentStepIndex - 1;
      setCurrentStepIndex(prevIdx);
      handleResetTimer(recipeSteps[prevIdx]?.timer_seconds || 300);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleIngredient = (id) => {
    setCheckedIngredients(prev => {
      const nextVal = !prev[id];
      if (!masterMute) {
        playCheckPopSound();
      }
      return { ...prev, [id]: nextVal };
    });
  };

  const handleNextStep = () => {
    if (currentStepIndex < totalSteps - 1) {
      if (!masterMute) {
        playStepCompleteChime();
      }
      const nextIdx = currentStepIndex + 1;
      setCurrentStepIndex(nextIdx);
      handleResetTimer(recipeSteps[nextIdx]?.timer_seconds || 300);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleFinishCooking();
    }
  };

  // Finish Cooking
  const handleFinishCooking = () => {
    stopTimerCompleteAlarm();
    setIsAlarmRinging(false);
    setIsTimerRunning(false);

    try {
      recordCookedMeal({
        id: 'ch-' + Date.now(),
        recipe_id: activeRecipe?.id || 'rec-biryani',
        recipe_name: activeRecipe?.title || 'Hyderabadi Dum Biryani',
        servings: servings,
        image_url: activeRecipe?.image_url || '',
        status: 'Completed',
        cooked_at: new Date().toISOString()
      });
    } catch (e) {}

    setCelebrationModalOpen(true);
  };

  const handleGoToReview = () => {
    setCelebrationModalOpen(false);
    setReviewFormAutoOpen(true);
    setTimeout(() => {
      if (photoReviewRef.current) {
        photoReviewRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 120);
  };

  // Dynamic scaled ingredient amounts
  const baseIngredients = (activeRecipe?.ingredients && activeRecipe.ingredients.length > 0)
    ? activeRecipe.ingredients.map((ing, i) => ({
        id: `ing-${i}`,
        name: ing.name,
        baseAmount: (ing.quantity || 1) / initialBaseServings,
        unit: ing.unit || '',
        category: ing.category
      }))
    : BASE_INGREDIENTS;

  const scaledIngredients = baseIngredients.map(ing => {
    let rawAmount = ing.baseAmount * servings;
    let formattedAmount = '';
    
    if (ing.unit === 'g') {
      formattedAmount = `${Math.round(rawAmount)}g`;
    } else if (ing.unit === 'piece' || ing.unit.includes('Medium')) {
      formattedAmount = `${rawAmount % 1 === 0 ? rawAmount.toFixed(0) : rawAmount.toFixed(1)} ${ing.unit}`;
    } else {
      formattedAmount = `${rawAmount % 1 === 0 ? rawAmount.toFixed(0) : rawAmount.toFixed(1)} ${ing.unit}`;
    }

    return {
      ...ing,
      displayAmount: formattedAmount
    };
  });

  // Summaries-first: wait for full steps/ingredients instead of flashing
  // the fallback biryani steps for a different dish.
  if (!recipesReady && !rawRecipe?.steps?.length) {
    ensureRecipes?.();
    return (
      <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#121212] text-neutral-900 dark:text-neutral-100 flex items-center justify-center">
        <p className="text-sm font-bold">Loading recipe… / रेसिपी लोड हो रही है…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#121212] text-neutral-900 dark:text-neutral-100 transition-colors pb-16">
      {/* Dynamic SEO & Rasoi Mode Head */}
      <SEOHead
        canonical={`/recipe/${recipe.slug || recipe.id}`}
        noindex={true}
      />
      
      {/* =========================================================================
          1. TOP FULL-WIDTH ORANGE HEADER BANNER (#F97316)
      ========================================================================= */}
      <header className="w-full bg-[#F97316] text-white px-4 sm:px-8 py-4 shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Left Side: Crisp, Tappable ← Back Pill Button & Recipe Title */}
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && window.history.length > 1) {
                  window.history.back();
                } else if (onNavigate) {
                  onNavigate(`/recipe/${activeRecipe.slug || activeRecipe.id}`);
                } else {
                  window.location.hash = `/recipe/${activeRecipe.slug || activeRecipe.id}`;
                }
              }}
              className="inline-flex items-center gap-1.5 bg-white text-[#F97316] hover:bg-[#FCEEE3] border border-[#F3E5D8] hover:border-orange-400 font-bold rounded-full px-4 py-2 text-xs shadow-xs transition-transform duration-150 hover:-translate-x-0.5 active:scale-95 cursor-pointer shrink-0"
              title="Return to previous page"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
              <span>Back</span>
            </button>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-2xl font-black text-white tracking-tight leading-tight">
                  Cooking Mode • {activeRecipe?.title || 'Biryani'}
                </h1>
                <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/20 text-white backdrop-blur-xs">
                  Active
                </span>
              </div>
              <p className="text-xs sm:text-sm text-orange-100 font-medium mt-0.5">
                {activeRecipe?.cuisine_region || 'Indian Classic'} • Serves {servings} • ~{getCookMins(activeRecipe)} mins
              </p>
            </div>
          </div>

          {/* Right Side Action Buttons: SCREEN AWAKE, DARK MODE & PRINT */}
          <div className="flex items-center gap-2.5 self-end md:self-center">
            
            {/* Screen Awake Toggle Button */}
            <button
              onClick={toggleWakeLock}
              className={`px-3 py-2 rounded-xl text-white font-bold text-xs flex items-center gap-1.5 transition active:scale-95 shadow-xs ${
                wakeLockActive 
                  ? 'bg-emerald-600 hover:bg-emerald-700 ring-2 ring-emerald-300/50' 
                  : 'bg-white/20 hover:bg-white/30'
              }`}
              title="Keep screen awake while cooking"
            >
              <Sun className="w-4 h-4 stroke-[2.5]" />
              <span className="hidden sm:inline">SCREEN AWAKE:</span>
              <span>{wakeLockActive ? 'ON' : 'OFF'}</span>
            </button>
            
            {/* DARK MODE Toggle Button */}
            <button
              onClick={() => setDarkMode && setDarkMode(!darkMode)}
              className="px-3.5 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs flex items-center gap-1.5 transition active:scale-95 shadow-xs"
              title="Toggle Dark Mode"
            >
              {darkMode ? (
                <>
                  <Sun className="w-4 h-4 text-amber-200 stroke-[2.5]" />
                  <span>LIGHT MODE</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-white stroke-[2.5]" />
                  <span>DARK MODE</span>
                </>
              )}
            </button>

            {/* PRINT Button (opens print modal / preview) */}
            <button
              onClick={() => setPrintModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-white text-[#F97316] hover:bg-orange-50 font-extrabold text-xs flex items-center gap-1.5 transition active:scale-95 shadow-xs"
              title="Print Preview / PDF Photo Card"
            >
              <Printer className="w-4 h-4 stroke-[2.5]" />
              <span>PRINT</span>
            </button>

          </div>

        </div>
      </header>

      {/* =========================================================================
          2. TWO-COLUMN MAIN LAYOUT
      ========================================================================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {/* Ad-free cooking mode notification */}
        <div className="mb-6 flex items-center justify-between text-[11px] text-neutral-400 font-semibold px-1">
          <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Distraction-Free Cooking Mode Active • Zero Ads Loaded
          </span>
          <span className="hidden sm:inline">Screen WakeLock: Enabled</span>
        </div>

        {voiceNotice && (
          <div
            role="status"
            aria-live="polite"
            className="mb-4 px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/40 text-amber-800 dark:text-amber-200 text-xs font-medium flex items-center justify-between gap-3"
          >
            <span>{voiceNotice}</span>
            <button
              type="button"
              onClick={() => setVoiceNotice('')}
              className="text-amber-700 dark:text-amber-300 hover:underline font-bold shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* =====================================================================
              LEFT COLUMN: Controls & Step-by-Step Method
          ===================================================================== */}
          <div className="lg:col-span-7 xl:col-span-7 space-y-6">
            
            {/* Servings & Total Time Bar */}
            <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-4 sm:p-5 border border-[#F2E8DC] dark:border-neutral-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              
              {/* Interactive Serving Scaler */}
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-xs sm:text-sm font-bold text-neutral-700 dark:text-neutral-300">
                    Servings:
                  </span>

                  {/* Circular [-] button */}
                  <button
                    onClick={() => setServings(prev => Math.max(1, prev - 1))}
                    disabled={servings <= 1}
                    className="w-8 h-8 rounded-full border border-neutral-300 dark:border-neutral-600 flex items-center justify-center text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 disabled:pointer-events-none transition active:scale-90"
                    title="Decrease Servings"
                  >
                    <Minus className="w-4 h-4 stroke-[2.5]" />
                  </button>

                  {/* Solid orange pill */}
                  <div className="px-4 py-1.5 rounded-full bg-[#F97316] text-white font-extrabold text-xs shadow-xs tracking-wider select-none">
                    {servings} PEOPLE
                  </div>

                  {/* Circular [+] button */}
                  <button
                    onClick={() => setServings(prev => Math.min(20, prev + 1))}
                    className="w-8 h-8 rounded-full border border-neutral-300 dark:border-neutral-600 flex items-center justify-center text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition active:scale-90"
                    title="Increase Servings"
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
                
                <p className="text-[11px] text-neutral-400 dark:text-neutral-500 font-medium mt-1">
                  Servings adjust automatically
                </p>
              </div>

              {/* Right side pill: Total Time: 45 minutes */}
              <div className="self-start sm:self-center px-4 py-2 rounded-full bg-[#FAF5EE] dark:bg-neutral-800/80 border border-[#EFE5D8] dark:border-neutral-700 text-xs font-bold text-neutral-700 dark:text-neutral-200 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F97316]" />
                <span>Total Time: 45 minutes</span>
              </div>

            </div>

            {/* Voice Commands & Audio Box */}
            <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-5 border border-[#F2E8DC] dark:border-neutral-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <h3 className="text-xs font-extrabold tracking-wider text-neutral-800 dark:text-neutral-200 uppercase">
                    VOICE COMMANDS ACTIVE
                  </h3>
                </div>

                <button
                  onClick={toggleVoiceRecognition}
                  className={`text-xs px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition ${
                    isListeningSpeech
                      ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200'
                  }`}
                >
                  {isListeningSpeech ? <Mic className="w-3.5 h-3.5 text-rose-600 animate-pulse" /> : <MicOff className="w-3.5 h-3.5" />}
                  <span>{isListeningSpeech ? 'Listening...' : 'Tap Mic'}</span>
                </button>
              </div>

              {/* Row of 3 soft-peach clickable voice-trigger chips */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => handleExecuteVoiceCommand('5 people')}
                  className="px-3 py-1.5 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 hover:bg-[#F9E2D2] text-[#7C2D12] dark:text-amber-200 text-xs font-bold transition flex items-center gap-1.5 active:scale-95"
                  title="Click or say '5 people'"
                >
                  <span>'5 people'</span>
                </button>

                <button
                  onClick={() => handleExecuteVoiceCommand('set 10 minute timer')}
                  className="px-3 py-1.5 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 hover:bg-[#F9E2D2] text-[#7C2D12] dark:text-amber-200 text-xs font-bold transition flex items-center gap-1.5 active:scale-95"
                  title="Click or say 'Set 10 minute timer'"
                >
                  <span>'Set 10 minute timer'</span>
                </button>

                <button
                  onClick={() => handleExecuteVoiceCommand('add milk')}
                  className="px-3 py-1.5 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 hover:bg-[#F9E2D2] text-[#7C2D12] dark:text-amber-200 text-xs font-bold transition flex items-center gap-1.5 active:scale-95"
                  title="Click or say 'Add milk'"
                >
                  <span>'Add milk'</span>
                </button>
              </div>

              {voiceTranscript && (
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                  Recognized speech: "{voiceTranscript}"
                </p>
              )}

              {/* Centered solid orange button: LISTEN TO RECIPE */}
              <button
                onClick={handleListenToRecipe}
                className="w-full py-3.5 px-4 rounded-xl bg-[#F97316] hover:bg-[#ea580c] active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm shadow-sm shadow-orange-600/20 transition flex items-center justify-center gap-2"
              >
                {isSpeakingAudio ? (
                  <>
                    <VolumeX className="w-4 h-4 animate-pulse" />
                    <span>STOP AUDIO READING</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 stroke-[2.5]" />
                    <span>LISTEN TO RECIPE</span>
                  </>
                )}
              </button>
            </div>

            {/* Step-by-Step Method Card */}
            <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-5 sm:p-7 border border-[#F2E8DC] dark:border-neutral-800 shadow-sm space-y-6">
              
              {/* Bold heading */}
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
                <h2 className="text-sm sm:text-base font-black text-neutral-900 dark:text-white uppercase tracking-wider">
                  STEP-BY-STEP METHOD
                </h2>
                <span className="text-xs font-bold text-[#F97316]">
                  Step {currentStep.step_number} of {totalSteps}
                </span>
              </div>

              {/* Progress tracker row: Step 1 of 6 • Progress 16% */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-neutral-600 dark:text-neutral-400">
                  <span>Step {currentStep.step_number} of {totalSteps} • Progress {progressPercent}%</span>
                </div>
                <div className="w-full bg-neutral-100 dark:bg-neutral-800 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-[#F97316] h-full rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Active Step Content */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                
                {/* Left side: Badge, Title, Time Pill & Instruction text */}
                <div className="sm:col-span-7 space-y-3">
                  
                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Solid orange badge */}
                    <span className="px-3 py-1 rounded-md bg-[#F97316] text-white font-black text-xs uppercase tracking-wider shadow-xs">
                      STEP {currentStep.step_number}
                    </span>

                    {/* Soft-peach time pill with clock icon */}
                    <span className="px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-amber-950/40 text-[#7C2D12] dark:text-amber-200 text-xs font-bold inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#F97316]" />
                      <span>{currentStep.time_display}</span>
                    </span>
                  </div>

                  {/* Bold Step Title */}
                  <h3 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white tracking-tight leading-snug">
                    {currentStep.title}
                  </h3>

                  {/* Clear instruction text */}
                  <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-200 leading-relaxed font-medium">
                    {currentStep.instruction}
                  </p>

                </div>

                {/* Right side: Rounded step-specific photograph */}
                <div className="sm:col-span-5">
                  <RecipeImage
                    src={currentStep.image_url || activeRecipe?.image_url}
                    slug={activeRecipe?.slug}
                    alt={currentStep.title}
                    className="w-full h-44 sm:h-48 object-cover rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-sm"
                  />
                </div>

              </div>

              {/* Tip & Caution Callout Boxes */}
              <div className="space-y-2.5 pt-2">
                
                {/* Soft-peach box with lightbulb icon: Tip */}
                {currentStep.tip && (
                  <div className="rounded-xl p-3.5 bg-[#FCEEE3] dark:bg-amber-950/30 border border-[#F5DDD0] dark:border-amber-900/40 flex items-start gap-3">
                    <div className="w-6 h-6 rounded-lg bg-[#F97316]/10 dark:bg-amber-900/50 flex items-center justify-center shrink-0 mt-0.5 text-[#EA580C]">
                      <Lightbulb className="w-4 h-4" />
                    </div>
                    <p className="text-xs sm:text-sm text-[#7C2D12] dark:text-amber-200 font-semibold leading-relaxed">
                      <strong>{t('proTip', 'Pro Tip')}:</strong> {currentStep.tip}
                    </p>
                  </div>
                )}

                {/* Soft-peach box with warning triangle icon: Caution */}
                {currentStep.caution && (
                  <div className="rounded-xl p-3.5 bg-[#FCEEE3] dark:bg-amber-950/30 border border-[#F5DDD0] dark:border-amber-900/40 flex items-start gap-3">
                    <div className="w-6 h-6 rounded-lg bg-rose-500/10 flex items-center justify-center shrink-0 mt-0.5 text-rose-600">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <p className="text-xs sm:text-sm text-[#7C2D12] dark:text-amber-200 font-semibold leading-relaxed">
                      <strong>{t('caution', 'Caution')}:</strong> {currentStep.caution}
                    </p>
                  </div>
                )}

              </div>

              {/* Step Navigation Row */}
              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  
                  {/* Left outline button */}
                  <button
                    onClick={handlePrevStep}
                    disabled={currentStepIndex === 0}
                    className="px-4 sm:px-6 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 disabled:opacity-30 disabled:pointer-events-none text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-extrabold flex items-center gap-2 transition"
                  >
                    <span>← PREVIOUS STEP</span>
                  </button>

                  {/* Right solid orange button */}
                  <button
                    onClick={handleNextStep}
                    className="px-5 sm:px-7 py-3 rounded-xl bg-[#F97316] hover:bg-[#ea580c] active:scale-[0.99] text-white text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-sm transition"
                  >
                    <span>{currentStepIndex === totalSteps - 1 ? 'FINISH & SERVE 🎉' : 'NEXT STEP →'}</span>
                  </button>

                </div>

                {/* Centered hint text below */}
                <p className="text-center text-xs text-neutral-400 dark:text-neutral-500 font-medium">
                  Tip: You can say "Next Step" to proceed to the next step.
                </p>
              </div>

            </div>

          </div>

          {/* =====================================================================
              RIGHT COLUMN: Countdown Timer, Dynamic Ingredients & Upcoming Steps
          ===================================================================== */}
          <div className="lg:col-span-5 xl:col-span-5 space-y-6">
            
            {/* 1. Interactive Audio Countdown Timer Widget */}
            <div className={`rounded-2xl overflow-hidden border transition-all ${
              isAlarmRinging 
                ? 'border-red-500 shadow-xl shadow-red-500/25 ring-2 ring-red-400 animate-pulse' 
                : 'border-[#F2E8DC] dark:border-neutral-800 shadow-sm'
            } bg-white dark:bg-[#1E1E1E]`}>
              
              {/* Top block */}
              <div className={`${
                isAlarmRinging 
                  ? 'bg-gradient-to-r from-red-600 via-rose-600 to-orange-600' 
                  : 'bg-[#F97316]'
              } text-white p-5 sm:p-6 text-center space-y-1.5 transition-colors duration-300`}>
                <div className="flex items-center justify-between text-xs font-black tracking-widest text-orange-100 uppercase px-1">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>AUDIO KITCHEN TIMER</span>
                  </div>
                  {isAlarmRinging && (
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-red-600 font-extrabold text-[10px] animate-bounce shadow-xs">
                      🔔 ALARM RINGING!
                    </span>
                  )}
                </div>
                
                {/* Large bold white digital readout */}
                <div className="text-5xl sm:text-6xl font-mono font-black tracking-tight select-none py-1">
                  {formatDigitalTimer(timerSeconds)}
                </div>

                {/* Alarm Stop Button if ringing */}
                {isAlarmRinging && (
                  <button
                    onClick={handleStopAlarm}
                    className="mt-2 w-full py-2.5 px-4 rounded-xl bg-white text-red-600 hover:bg-red-50 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition active:scale-95"
                  >
                    <BellOff className="w-4 h-4" />
                    <span>STOP ALARM 🔔</span>
                  </button>
                )}
              </div>

              {/* Action buttons row below */}
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-center gap-2">
                  {!isTimerRunning ? (
                    <button
                      onClick={handleStartTimer}
                      className="flex-1 py-3 px-4 rounded-xl bg-[#F97316] hover:bg-[#ea580c] text-white font-black text-xs sm:text-sm transition flex items-center justify-center gap-1.5 shadow-xs active:scale-95"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>► START</span>
                    </button>
                  ) : (
                    <button
                      onClick={handlePauseTimer}
                      className="flex-1 py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs sm:text-sm transition flex items-center justify-center gap-1.5 shadow-xs active:scale-95"
                    >
                      <Pause className="w-4 h-4 fill-white" />
                      <span>PAUSE</span>
                    </button>
                  )}

                  <button
                    onClick={handlePauseTimer}
                    className="py-3 px-3.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 font-extrabold text-xs transition flex items-center justify-center gap-1 active:scale-95"
                  >
                    <span>PAUSE</span>
                  </button>

                  <button
                    onClick={() => handleResetTimer(currentStep.timer_seconds || 600)}
                    className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 text-neutral-600 dark:text-neutral-400 transition"
                    title="Reset Step Timer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                {/* Quick Presets Row: +1 min, +5 min, Reset */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleAddTimerSeconds(60)}
                    className="py-1.5 px-2 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800 hover:bg-orange-100 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-bold border border-[#EFE5D8] dark:border-neutral-700 transition active:scale-95 text-center"
                  >
                    +1 min
                  </button>
                  <button
                    onClick={() => handleAddTimerSeconds(300)}
                    className="py-1.5 px-2 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800 hover:bg-orange-100 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-bold border border-[#EFE5D8] dark:border-neutral-700 transition active:scale-95 text-center"
                  >
                    +5 min
                  </button>
                  <button
                    onClick={() => handleResetTimer(currentStep.timer_seconds || 600)}
                    className="py-1.5 px-2 rounded-xl bg-[#FAF5EE] dark:bg-neutral-800 hover:bg-orange-100 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-bold border border-[#EFE5D8] dark:border-neutral-700 transition active:scale-95 text-center"
                  >
                    Reset
                  </button>
                </div>

                {/* Audio Toggles Row */}
                <div className="flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-800 text-xs font-semibold gap-2">
                  {/* Tick Sound Toggle */}
                  <button
                    onClick={() => setTickSoundEnabled(!tickSoundEnabled)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition ${
                      tickSoundEnabled 
                        ? 'bg-orange-50 border-orange-200 text-[#EA580C] dark:bg-orange-950/40 dark:border-orange-900 dark:text-orange-300' 
                        : 'bg-neutral-100 border-neutral-200 text-neutral-500 dark:bg-neutral-800 dark:border-neutral-700'
                    }`}
                    title="Toggle mechanical tick-tock sound"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>🔊 Tick: {tickSoundEnabled ? 'ON' : 'OFF'}</span>
                  </button>

                  {/* Master Mute Toggle */}
                  <button
                    onClick={() => {
                      if (!masterMute) stopTimerCompleteAlarm();
                      setMasterMute(!masterMute);
                    }}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition ${
                      !masterMute 
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-900 dark:text-emerald-300' 
                        : 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/40 dark:border-rose-900 dark:text-rose-300'
                    }`}
                    title="Master Mute all kitchen sounds"
                  >
                    {masterMute ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    <span>{masterMute ? 'Muted' : 'Sound ON'}</span>
                  </button>
                </div>

                {/* Status caption underneath */}
                <p className="text-center text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  {timerCaption}
                </p>
              </div>

            </div>

            {/* 2. Dynamic Ingredients Checklist Card */}
            <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-5 sm:p-6 border border-[#F2E8DC] dark:border-neutral-800 shadow-sm space-y-4">
              
              {/* Header: INGREDIENTS • FOR 5 PEOPLE */}
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
                <h3 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white uppercase tracking-wider">
                  INGREDIENTS • FOR {servings} PEOPLE
                </h3>
                <span className="text-[11px] font-bold text-neutral-400">
                  Checklist
                </span>
              </div>

              {/* Checkable list of ingredients */}
              <div className="space-y-2">
                {scaledIngredients.map((item) => {
                  const isChecked = Boolean(checkedIngredients[item.id]);
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleToggleIngredient(item.id)}
                      className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer select-none transition ${
                        isChecked 
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 line-through text-neutral-400' 
                          : 'bg-[#FAF5EE] dark:bg-neutral-800/60 border-[#EFE5D8] dark:border-neutral-700/60 text-neutral-800 dark:text-neutral-200 hover:bg-[#F5ECE0]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-5 h-5 rounded-[5px] flex items-center justify-center transition-all ${
                          isChecked 
                            ? 'bg-emerald-600 text-white' 
                            : 'border-2 border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className="text-sm" role="img">{item.icon}</span>
                        <span className="text-xs sm:text-sm font-bold">
                          {item.name}
                        </span>
                      </div>

                      <span className="text-xs font-black text-neutral-600 dark:text-neutral-300 font-mono">
                        {item.displayAmount}
                      </span>
                    </div>
                  );
                })}

                {/* Highlighted solid orange row for optional/voice-added item */}
                {hasMilkOptional && (
                  <div
                    onClick={() => setHasMilkOptional(!hasMilkOptional)}
                    className="p-3 rounded-xl bg-orange-50 dark:bg-orange-950/40 border-2 border-[#F97316] text-[#7C2D12] dark:text-orange-200 flex items-center justify-between cursor-pointer shadow-xs select-none"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-[5px] bg-[#F97316] text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span className="text-sm">🥛</span>
                      <span className="text-xs sm:text-sm font-black">
                        Milk — ½ cup (Optional)
                      </span>
                    </div>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#F97316] text-white">
                      Voice Added
                    </span>
                  </div>
                )}
              </div>

              {/* Bottom scaling note box with document icon */}
              <div className="rounded-xl p-3 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200/70 dark:border-neutral-700 flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400 font-medium">
                <FileText className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>Note: Ingredients scaled {scaleRatio.toFixed(2)}x for {servings} people</span>
              </div>

            </div>

            {/* 3. Upcoming Steps Preview Card */}
            <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-5 sm:p-6 border border-[#F2E8DC] dark:border-neutral-800 shadow-sm space-y-3.5">
              
              <div className="border-b border-neutral-100 dark:border-neutral-800 pb-2.5">
                <h3 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white uppercase tracking-wider">
                  UPCOMING STEPS
                </h3>
              </div>

              <div className="space-y-2">
                {recipeSteps.slice(1).map((step) => {
                  const isCurrent = step.step_number === currentStep.step_number;
                  const isPast = step.step_number < currentStep.step_number;
                  return (
                    <div
                      key={step.step_number}
                      onClick={() => setCurrentStepIndex(step.step_number - 1)}
                      className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                        isCurrent
                          ? 'border-[#F97316] bg-orange-50/70 dark:bg-orange-950/30'
                          : isPast
                          ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/20 opacity-75'
                          : 'border-neutral-100 dark:border-neutral-800 hover:border-neutral-200 dark:hover:border-neutral-700 bg-white dark:bg-neutral-900'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                          isPast ? 'text-emerald-600' : isCurrent ? 'text-[#F97316]' : 'text-neutral-300 dark:text-neutral-600'
                        }`}>
                          {isPast ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4 stroke-[2]" />}
                        </div>
                        <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                          Step {step.step_number}: {step.title}
                        </span>
                      </div>

                      <span className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500">
                        • {step.time_display}
                      </span>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

        </div>

        {/* =========================================================================
            3. REAL-TIME PHOTO REVIEW & RATING SECTION ("I Made This!")
        ========================================================================= */}
        <div ref={photoReviewRef} className="mt-12 pt-8 border-t border-[#F2E8DC] dark:border-neutral-800">
          <PhotoReviewSection
            recipeId={recipeId || 'biryani'}
            recipeSlug={recipeId || 'biryani'}
            recipeTitle={activeRecipe?.title || 'Hyderabadi Dum Biryani'}
            autoOpenForm={reviewFormAutoOpen}
          />
        </div>

      </main>

      {/* =========================================================================
          PRINT PREVIEW • PDF PHOTO CARD MODAL (Prompt #7)
      ========================================================================= */}
      <PrintPreviewModal
        isOpen={printModalOpen}
        onClose={() => setPrintModalOpen(false)}
        servings={servings}
        recipeTitle={activeRecipe?.title || 'Basmati Biryani'}
        recipeTitleHi={activeRecipe ? getCleanRecipeTitle(activeRecipe, 'hi') : ''}
        dishPhoto={activeRecipe?.image_url || ''}
      />

      {/* =========================================================================
          COOKING COMPLETION CELEBRATION MODAL
      ========================================================================= */}
      <CookingCelebrationModal
        isOpen={celebrationModalOpen}
        onClose={() => setCelebrationModalOpen(false)}
        recipeTitle={activeRecipe?.title || 'Hyderabadi Dum Biryani'}
        recipeTitleHi={activeRecipe ? getCleanRecipeTitle(activeRecipe, 'hi') : ''}
        servings={servings}
        totalSteps={totalSteps}
        onTakeReview={handleGoToReview}
        onViewHistory={() => {
          if (onNavigate) onNavigate('/history');
          else window.location.hash = '/history';
        }}
        onGoHome={() => {
          if (onNavigate) onNavigate('/recipes');
          else window.location.hash = '/recipes';
        }}
      />

    </div>
  );
}
