import React, { useState, useEffect, useRef } from 'react';
import { 
  X, ChevronLeft, ChevronRight, Play, Pause, RotateCcw, 
  CheckCircle2, Circle, Flame, Sparkles, Eye, Volume2, VolumeX, Lightbulb, Clock, Bell, BellOff, ArrowLeft
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getCleanRecipeTitle } from '../data/recipeTitlesI18n';
import CookingCelebrationModal from './CookingCelebrationModal';
import { ZaaykaEmblem } from './ZaaykaLogo';
import { 
  playKitchenTick, 
  playFinalCountdownBeep, 
  startTimerCompleteAlarm, 
  stopTimerCompleteAlarm, 
  playStepCompleteChime, 
  playCheckPopSound 
} from '../utils/audioKitchenLazy';

const confetti = (opts) => import('canvas-confetti').then((m) => m.default?.(opts)).catch(() => {});
const recordCookedMeal = (payload) => import('../lib/supabase').then((m) => m.recordCookedMeal?.(payload)).catch(() => {});

export default function CookingModeModal({ recipe, onClose }) {
  const { t, currentLang } = useLanguage() || { t: (k, d) => d || k, currentLang: 'en' };
  const isHi = currentLang === 'hi';
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [wakeLockActive, setWakeLockActive] = useState(false);

  // Audio timer states
  const currentStep = recipe.steps[currentStepIndex] || recipe.steps[0];
  const initialSeconds = currentStep?.timer_seconds || 0;
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [tickSoundEnabled, setTickSoundEnabled] = useState(true);
  const [masterMute, setMasterMute] = useState(false);
  const [isAlarmRinging, setIsAlarmRinging] = useState(false);
  const [celebrationModalOpen, setCelebrationModalOpen] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(() => (typeof document !== 'undefined' ? !document.hidden : true));
  const wakeLockRef = useRef(null);

  useEffect(() => {
    const onVis = () => setIsPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      stopTimerCompleteAlarm();
    };
  }, []);

  // Reset timer on step change
  useEffect(() => {
    stopTimerCompleteAlarm();
    setIsAlarmRinging(false);
    setTimeLeft(currentStep?.timer_seconds || 0);
    setIsTimerRunning(false);
  }, [currentStepIndex, currentStep]);

  // Timer interval countdown with Web Audio API Synthesizer (pauses automatically when hidden)
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timeLeft > 0 && isPageVisible) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          const nextVal = prev - 1;
          if (!masterMute) {
            if (nextVal <= 10 && nextVal > 0) {
              playFinalCountdownBeep(nextVal);
            } else if (tickSoundEnabled && nextVal > 0) {
              playKitchenTick(nextVal % 2 === 0);
            }
          }
          return nextVal;
        });
      }, 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      setIsAlarmRinging(true);
      if (!masterMute) {
        startTimerCompleteAlarm();
      }
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        try {
          navigator.vibrate([300, 150, 300, 150, 400]);
        } catch (e) {}
      }
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.8 } });
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timeLeft, masterMute, tickSoundEnabled, isPageVisible]);

  // Screen Wake Lock API
  useEffect(() => {
    async function requestWakeLock() {
      if ('wakeLock' in navigator) {
        try {
          wakeLockRef.current = await navigator.wakeLock.request('screen');
          setWakeLockActive(true);
        } catch (err) {
          console.log('WakeLock not granted:', err);
        }
      }
    }
    requestWakeLock();

    return () => {
      stopTimerCompleteAlarm();
      if (wakeLockRef.current) {
        wakeLockRef.current.release().then(() => {
          wakeLockRef.current = null;
          setWakeLockActive(false);
        }).catch(() => {});
      }
    };
  }, []);

  const toggleIngredient = (idx) => {
    setCheckedIngredients(prev => {
      const nextVal = !prev[idx];
      if (!masterMute) {
        playCheckPopSound();
      }
      return { ...prev, [idx]: nextVal };
    });
  };

  const handleStopAlarm = () => {
    stopTimerCompleteAlarm();
    setIsAlarmRinging(false);
  };

  const handleStartTimer = () => {
    stopTimerCompleteAlarm();
    setIsAlarmRinging(false);
    setIsTimerRunning(true);
  };

  const handlePauseTimer = () => {
    setIsTimerRunning(false);
  };

  const handleResetTimer = (sec = currentStep?.timer_seconds || 0) => {
    stopTimerCompleteAlarm();
    setIsAlarmRinging(false);
    setIsTimerRunning(false);
    setTimeLeft(sec);
  };

  const handleAddSeconds = (secToAdd) => {
    stopTimerCompleteAlarm();
    setIsAlarmRinging(false);
    setTimeLeft(prev => prev + secToAdd);
  };

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNextStep = () => {
    if (currentStepIndex < totalSteps - 1) {
      if (!masterMute) {
        playStepCompleteChime();
      }
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    stopTimerCompleteAlarm();
    setIsAlarmRinging(false);
    setIsTimerRunning(false);

    try {
      recordCookedMeal({
        id: 'ch-' + Date.now(),
        recipe_id: recipe.id,
        recipe_name: recipe.title,
        servings: recipe.servings || 4,
        image_url: recipe.image_url,
        status: 'Completed',
        cooked_at: new Date().toISOString()
      });
    } catch (e) {
      console.warn('Could not record cooked meal:', e);
    }

    setCelebrationModalOpen(true);
  };

  const totalSteps = recipe.steps.length;
  const progressPercent = Math.round(((currentStepIndex + 1) / totalSteps) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col justify-between overflow-y-auto p-4 sm:p-6 text-white safe-area-all">
      
      {/* Top Header Bar */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-3 gap-2">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#C2410C] hover:bg-[#FCEEE3] border border-[#F3E5D8] font-bold text-xs shadow-xs transition active:scale-95 cursor-pointer shrink-0"
            title={isHi ? 'रेसिपी पर वापस जाएं' : 'Return to recipe'}
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{isHi ? '← वापस' : '← Back'}</span>
          </button>

          <ZaaykaEmblem className="h-8 w-auto object-contain hidden sm:block shrink-0" />
          <div>
            <span className="text-[10px] font-bold tracking-widest text-zaayka-400 uppercase">
              {t('cookingModeTitle', 'Rasoi Mode (Cooking Mode)')}
            </span>
            <h2 className="text-sm sm:text-base font-bold text-white line-clamp-1">
              {recipe.title}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {wakeLockActive && (
            <span className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[11px] font-medium">
              <Eye className="w-3.5 h-3.5" />
              {isHi ? 'स्क्रीन चालू' : t('wakeLockActive', 'Screen Awake')}
            </span>
          )}
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-800/80 hover:bg-neutral-700 text-neutral-300 transition"
            title={isHi ? 'रसोई मोड बंद करें' : 'Exit Cooking Mode'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="my-3">
        <div className="flex justify-between text-xs text-neutral-400 font-medium mb-1">
          <span>{t('step', 'Step')} {currentStepIndex + 1} {isHi ? 'में से' : 'of'} {totalSteps}</span>
          <span>{progressPercent}% {isHi ? 'पूर्ण' : 'Complete'}</span>
        </div>
        <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-orange-500 via-zaayka-500 to-amber-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 my-2 items-center max-w-6xl mx-auto w-full">
        
        {/* Left Column: Huge Readable Instruction Card */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zaayka-500/20 text-zaayka-300 text-xs font-semibold w-fit">
            <span>{t('step', 'Step')} #{currentStep.step_number}</span>
          </div>

          <p className="text-xl sm:text-2xl md:text-3xl font-medium leading-relaxed text-neutral-100">
            {currentStep.instruction}
          </p>

          {/* Chef Secret Tip */}
          {currentStep.tip && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                  {isHi ? 'शेफ का खास सुझाव' : t('chefTip', "Chef's Secret Tip")}
                </span>
                <p className="text-sm text-amber-100 mt-0.5">
                  {currentStep.tip}
                </p>
              </div>
            </div>
          )}

          {/* Step Timer if present */}
          {currentStep.timer_seconds > 0 && (
            <div className={`p-4 rounded-2xl bg-neutral-900 border transition-all ${
              isAlarmRinging ? 'border-red-500 ring-2 ring-red-500/50 animate-pulse' : 'border-neutral-800'
            } flex flex-col gap-3 mt-2`}>
              
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl ${
                    isAlarmRinging 
                      ? 'bg-red-500/20 text-red-400 animate-bounce' 
                      : isTimerRunning 
                      ? 'bg-orange-500/20 text-orange-400 animate-pulse' 
                      : 'bg-neutral-800 text-neutral-400'
                  }`}>
                    {isAlarmRinging ? <Bell className="w-6 h-6 text-red-400" /> : <Clock className="w-6 h-6" />}
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold block">
                      {isAlarmRinging 
                        ? (isHi ? '🔔 अलार्म बज रहा है!' : '🔔 Alarm Ringing!')
                        : isTimerRunning 
                        ? (isHi ? 'टाइमर चल रहा है' : t('timerRunning', 'Timer Running'))
                        : t('startTimer', 'Audio Timer')}
                    </span>
                    <span className="font-mono text-3xl font-black text-white tracking-wider">
                      {formatTimer(timeLeft)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {isAlarmRinging ? (
                    <button
                      onClick={handleStopAlarm}
                      className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg active:scale-95 animate-bounce"
                    >
                      <BellOff className="w-4 h-4" />
                      <span>{isHi ? 'अलार्म बंद करें' : 'Stop Alarm'}</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => isTimerRunning ? handlePauseTimer() : handleStartTimer()}
                      className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition shadow-md ${
                        isTimerRunning
                          ? 'bg-amber-600 hover:bg-amber-700 text-white'
                          : 'bg-zaayka-600 hover:bg-zaayka-700 text-white'
                      }`}
                    >
                      {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                      <span>
                        {isHi
                          ? (isTimerRunning ? 'रोकें' : 'शुरू करें')
                          : (isTimerRunning ? t('timerPaused', 'Pause') : 'Start')}
                      </span>
                    </button>
                  )}

                  <button
                    onClick={() => handleResetTimer(currentStep.timer_seconds)}
                    className="p-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 transition"
                    title={isHi ? 'टाइमर रीसेट करें' : 'Reset Timer'}
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick Presets & Audio Toggles */}
              <div className="flex items-center justify-between pt-2 border-t border-neutral-800/80 gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleAddSeconds(60)}
                    className="px-2 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-[11px] font-semibold transition"
                  >
                    {isHi ? '+1 मिनट' : '+1m'}
                  </button>
                  <button
                    onClick={() => handleAddSeconds(300)}
                    className="px-2 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-[11px] font-semibold transition"
                  >
                    {isHi ? '+5 मिनट' : '+5m'}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTickSoundEnabled(!tickSoundEnabled)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition ${
                      tickSoundEnabled ? 'bg-orange-950/60 text-orange-300 border border-orange-700/50' : 'bg-neutral-800 text-neutral-500'
                    }`}
                  >
                    {isHi
                      ? `टिक: ${tickSoundEnabled ? 'चालू' : 'बंद'}`
                      : `Tick: ${tickSoundEnabled ? 'ON' : 'OFF'}`}
                  </button>
                  <button
                    onClick={() => {
                      if (!masterMute) stopTimerCompleteAlarm();
                      setMasterMute(!masterMute);
                    }}
                    className={`p-1.5 rounded-lg text-xs transition ${
                      !masterMute ? 'bg-emerald-950/60 text-emerald-300' : 'bg-rose-950/60 text-rose-300'
                    }`}
                    title={isHi ? 'म्यूट/अनम्यूट' : 'Mute/Unmute'}
                  >
                    {masterMute ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

            </div>
          )}
        </div>

        {/* Right Column: Interactive Ingredient Checklist */}
        <div className="lg:col-span-5 bg-neutral-900/90 border border-neutral-800 rounded-3xl p-5 max-h-[420px] overflow-y-auto">
          <div className="flex items-center justify-between mb-3 border-b border-neutral-800 pb-2">
            <span className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              {isHi ? 'सामग्री सूची' : t('ingredients', 'Ingredients Checklist')}
            </span>
            <span className="text-[11px] text-neutral-500">
              {Object.values(checkedIngredients).filter(Boolean).length} / {recipe.ingredients.length} {isHi ? 'तैयार' : 'Added'}
            </span>
          </div>

          <div className="space-y-2">
            {recipe.ingredients.map((ing, idx) => {
              const isChecked = checkedIngredients[idx];
              return (
                <div
                  key={idx}
                  onClick={() => toggleIngredient(idx)}
                  className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer select-none transition ${
                    isChecked
                      ? 'bg-emerald-950/40 border-emerald-800/60 text-neutral-400 line-through'
                      : 'bg-neutral-800/60 border-neutral-800 text-neutral-200 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {isChecked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-neutral-500 shrink-0" />
                    )}
                    <span className="text-xs font-medium">{ing.name}</span>
                  </div>
                  <span className="text-xs font-bold text-zaayka-400 font-mono">
                    {ing.quantity} {ing.unit}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Bottom Step Navigation Bar */}
      <div className="flex items-center justify-between border-t border-neutral-800 pt-3">
        <button
          onClick={handlePrevStep}
          disabled={currentStepIndex === 0}
          className="px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 disabled:opacity-30 disabled:pointer-events-none text-xs font-bold text-neutral-200 flex items-center gap-2 transition"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{t('prevStep', 'Previous Step')}</span>
        </button>

        <div className="flex items-center gap-1.5">
          {recipe.steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStepIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                idx === currentStepIndex
                  ? 'bg-zaayka-500 w-6'
                  : idx < currentStepIndex
                  ? 'bg-emerald-500'
                  : 'bg-neutral-700'
              }`}
            />
          ))}
        </div>

        {currentStepIndex < totalSteps - 1 ? (
          <button
            onClick={handleNextStep}
            className="px-5 py-2.5 rounded-xl bg-zaayka-600 hover:bg-zaayka-700 text-xs font-bold text-white flex items-center gap-2 shadow-warm transition"
          >
            <span>{t('nextStep', 'Next Step')}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleFinish}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white flex items-center gap-2 shadow-lg transition"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t('finishCooking', 'Finish & Celebrate!')}</span>
          </button>
        )}
      </div>

      {/* Cooking Celebration Modal */}
      <CookingCelebrationModal
        isOpen={celebrationModalOpen}
        onClose={() => {
          setCelebrationModalOpen(false);
          onClose();
        }}
        recipeTitle={recipe.title}
        recipeTitleHi={getCleanRecipeTitle(recipe, 'hi')}
        servings={recipe.servings || 4}
        totalSteps={totalSteps}
        dishPhoto={recipe.image_url}
        onTakeReview={() => {
          setCelebrationModalOpen(false);
          onClose();
          // Navigate to recipe detail page and scroll to review section
          window.location.hash = `/recipe/${recipe.id || recipe.slug}`;
          setTimeout(() => {
            const el = document.getElementById('photo-reviews');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 400);
        }}
        onViewHistory={() => {
          setCelebrationModalOpen(false);
          onClose();
          window.location.hash = '/history';
        }}
        onGoHome={() => {
          setCelebrationModalOpen(false);
          onClose();
          window.location.hash = '/recipes';
        }}
      />

    </div>
  );
}
