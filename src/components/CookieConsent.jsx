import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

const STORAGE_KEY = 'zaayka_cookie_consent';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem(STORAGE_KEY);
      if (!consent) {
        // Small delay so page renders smoothly first
        const timer = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch (e) {
      // In case localStorage is blocked in private browsing
    }
  }, []);

  const handleChoice = (preference) => {
    try {
      localStorage.setItem(STORAGE_KEY, preference);
    } catch (e) {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and Privacy Consent"
      className="fixed bottom-0 inset-x-0 z-50 p-3 sm:p-4 bg-white/95 dark:bg-[#1C1714]/95 backdrop-blur-md border-t border-[#F3E5D8] dark:border-[#2E2E2E] shadow-2xl transition-all animate-slide-up"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
        {/* Left: Icon & Description */}
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-orange-100 dark:bg-orange-950/50 text-[#F97316] flex items-center justify-center shrink-0">
            <Cookie className="w-5 h-5" />
          </div>
          <div className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <p>
              <strong className="text-neutral-900 dark:text-white font-bold">Your Privacy & Kitchen Preferences: </strong>
              Zaayka uses essential cookies and local storage to save your recipe favorites, dietary settings, and analytics to improve traditional recipes. 
              Review our{' '}
              <a href="/#/cookie-policy" className="text-[#F97316] hover:underline font-semibold">Cookie Policy</a>
              {' '}and{' '}
              <a href="/#/privacy-policy" className="text-[#F97316] hover:underline font-semibold">Privacy Policy</a>.
            </p>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
          <button
            onClick={() => handleChoice('essential')}
            className="flex-1 sm:flex-initial px-3.5 py-1.5 rounded-full border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 transition cursor-pointer"
          >
            Essential Only
          </button>
          <button
            onClick={() => handleChoice('all')}
            className="flex-1 sm:flex-initial px-4 py-1.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold shadow-xs transition cursor-pointer"
          >
            Accept All
          </button>
          <button
            onClick={() => handleChoice('essential')}
            className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition cursor-pointer"
            title="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
