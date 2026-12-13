import React, { useEffect } from 'react';
import { 
  Sparkles, Camera, CheckCircle2, Trophy, Clock, Users, 
  ArrowRight, X, Heart, ChefHat, History, Share2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CookingCelebrationModal({
  isOpen,
  onClose,
  recipeTitle = 'Hyderabadi Dum Biryani',
  recipeTitleHi = '',
  servings = 5,
  totalSteps = 6,
  dishPhoto = '',
  onTakeReview,
  onViewHistory,
  onGoHome
}) {
  const { currentLang } = useLanguage() || { currentLang: 'en' };
  const isHi = currentLang === 'hi';
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    import('../utils/audioKitchen')
      .then((m) => { if (!cancelled) m.playStepCompleteChime?.(); })
      .catch(() => {});

    import('canvas-confetti')
      .then(({ default: confetti }) => {
        if (cancelled) return;
        const end = Date.now() + 1500;
        const colors = ['#F97316', '#EA580C', '#FBBF24', '#10B981', '#EC4899'];
        (function frame() {
          if (cancelled) return;
          confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors });
          confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors });
          if (Date.now() < end) requestAnimationFrame(frame);
        }());
      })
      .catch(() => {});

    return () => { cancelled = true; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-[#FDF8F2] dark:bg-[#1E1E1E] rounded-3xl shadow-2xl border border-orange-200/80 dark:border-neutral-800 overflow-hidden text-neutral-900 dark:text-neutral-100 animate-in zoom-in-95 duration-200">
        
        {/* Top Decorative Banner Pattern */}
        <div className="bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] p-6 text-white text-center relative overflow-hidden">
          {/* Subtle decorative circles */}
          <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition active:scale-95"
            title={isHi ? 'बंद करें' : 'Close'}
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>

          {/* Celebration Trophy / Chef Icon Badge */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white text-[#F97316] shadow-lg shadow-orange-950/20 mb-3 animate-bounce">
            <Trophy className="w-9 h-9 stroke-[2.2]" />
          </div>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-[11px] font-extrabold uppercase tracking-widest text-orange-100">
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span>{isHi ? 'पकवान तैयार • शाबाश!' : 'DISH READY • SHABAASH!'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight pt-1">
              {isHi
                ? `${recipeTitleHi || recipeTitle} बनकर तैयार है!`
                : `You Cooked ${recipeTitle}!`}
            </h2>
            <p className="text-xs sm:text-sm text-orange-100 font-medium">
              {isHi
                ? 'प्यार और असली भारतीय ज़ायके के साथ बना एक स्वादिष्ट पकवान।'
                : 'A mouth-watering feast made with love & authentic Indian zaayka.'}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5">
          
          {/* 3 Metric Badges Row */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-2xl bg-white dark:bg-neutral-800 border border-orange-100 dark:border-neutral-700 text-center shadow-xs">
              <Users className="w-4 h-4 mx-auto text-[#F97316] mb-1" />
              <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">{isHi ? 'सर्विंग्स' : 'Servings'}</div>
              <div className="text-sm font-black text-neutral-800 dark:text-neutral-100">{servings} {isHi ? 'लोग' : 'People'}</div>
            </div>

            <div className="p-3 rounded-2xl bg-white dark:bg-neutral-800 border border-orange-100 dark:border-neutral-700 text-center shadow-xs">
              <CheckCircle2 className="w-4 h-4 mx-auto text-emerald-500 mb-1" />
              <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">{isHi ? 'पूर्ण चरण' : 'Steps Done'}</div>
              <div className="text-sm font-black text-neutral-800 dark:text-neutral-100">{totalSteps}/{totalSteps} {isHi ? 'पूर्ण' : 'Completed'}</div>
            </div>

            <div className="p-3 rounded-2xl bg-white dark:bg-neutral-800 border border-orange-100 dark:border-neutral-700 text-center shadow-xs">
              <ChefHat className="w-4 h-4 mx-auto text-amber-500 mb-1" />
              <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">{isHi ? 'कौशल' : 'Mastery'}</div>
              <div className="text-sm font-black text-emerald-600 dark:text-emerald-400">{isHi ? 'प्रो शेफ ⭐' : 'Pro Chef ⭐'}</div>
            </div>
          </div>

          {/* Saved to Cooking History Pill Badge */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
              </span>
              <span className="font-semibold">
                {isHi ? (
                  <>आपके <strong>रसोई इतिहास</strong> में सहेजा गया</>
                ) : (
                  <>Saved to your <strong>Cooking History</strong></>
                )}
              </span>
            </div>
            {onViewHistory && (
              <button
                onClick={onViewHistory}
                className="font-bold underline hover:text-emerald-700 dark:hover:text-emerald-300 text-[11px] shrink-0 ml-2"
              >
                {isHi ? 'इतिहास देखें' : 'View History'}
              </button>
            )}
          </div>

          {/* Primary Action: Take a Photo & Rate Your Dish */}
          <div className="space-y-2.5 pt-1">
            <button
              onClick={() => {
                onClose();
                if (onTakeReview) onTakeReview();
              }}
              className="w-full py-4 px-5 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-black text-sm sm:text-base shadow-lg shadow-orange-500/25 hover:shadow-orange-500/35 active:scale-[0.98] transition flex items-center justify-center gap-2.5"
            >
              <Camera className="w-5 h-5 stroke-[2.5]" />
              <span>{isHi ? '📸 फोटो लें और अपनी डिश को रेट करें ("मैंने यह बनाया!")' : '📸 Take a Photo & Rate Your Dish ("I Made This!")'}</span>
            </button>
            <p className="text-center text-[11px] text-neutral-500 dark:text-neutral-400 font-medium">
              {isHi
                ? 'अन्य होम शेफ को प्रेरित करने के लिए अपने कैमरे या गैलरी से असली फोटो अपलोड करें!'
                : 'Upload a real photo from your camera or gallery to inspire other home chefs!'}
            </p>
          </div>

          {/* Secondary Buttons Row */}
          <div className="flex items-center gap-2 pt-2 border-t border-neutral-200/80 dark:border-neutral-800">
            {onViewHistory && (
              <button
                onClick={onViewHistory}
                className="flex-1 py-2.5 px-3 rounded-xl bg-white dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 font-bold text-xs border border-neutral-200 dark:border-neutral-700 transition flex items-center justify-center gap-1.5"
              >
                <History className="w-3.5 h-3.5 text-[#F97316]" />
                <span>{isHi ? 'रसोई इतिहास' : 'Cooking History'}</span>
              </button>
            )}

            <button
              onClick={() => {
                onClose();
                if (onGoHome) onGoHome();
                else window.location.hash = '/recipes';
              }}
              className="flex-1 py-2.5 px-3 rounded-xl bg-white dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 font-bold text-xs border border-neutral-200 dark:border-neutral-700 transition flex items-center justify-center gap-1.5"
            >
              <span>{isHi ? 'और रेसिपी देखें' : 'Explore More Recipes'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
