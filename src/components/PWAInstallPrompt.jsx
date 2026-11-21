import React, { useState, useEffect } from 'react';
import { Download, Smartphone, X, Check, Share2, Sparkles } from 'lucide-react';

const DISMISS_DURATION_MS = 24 * 60 * 60 * 1000; // 24 Hours

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // 1. Detect if running standalone (already installed)
    const isStandalone = 
      typeof window !== 'undefined' &&
      (window.matchMedia('(display-mode: standalone)').matches ||
       window.navigator.standalone === true ||
       document.referrer.includes('android-app://'));

    if (isStandalone) {
      setIsInstalled(true);
      return;
    }

    // 2. Detect iOS Safari
    const ua = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(ua) && !window.MSStream;
    setIsIOS(isIOSDevice);

    // 3. Capture native Android beforeinstallprompt event
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      window.__zaaykaDeferredPrompt = e;
    };

    // 4. Capture native appinstalled event
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setIsVisible(false);
      localStorage.setItem('zaayka_pwa_installed', 'true');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 4000);
    };

    // 5. External trigger listener (for Mobile Drawer & Footer "Install App" buttons)
    const handleManualTrigger = () => {
      if (window.__zaaykaDeferredPrompt) {
        window.__zaaykaDeferredPrompt.prompt().then((choiceResult) => {
          if (choiceResult?.outcome === 'accepted') {
            setIsInstalled(true);
            setIsVisible(false);
            localStorage.setItem('zaayka_pwa_installed', 'true');
            setShowToast(true);
            setTimeout(() => setShowToast(false), 4000);
          }
        });
      } else {
        // Show the prompt UI if prompt object is waiting or on iOS/desktop
        setIsVisible(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('zaayka:trigger-install', handleManualTrigger);

    // Global helper callable from anywhere
    window.__triggerZaaykaPWAInstall = handleManualTrigger;

    // 6. Auto-Appear after 3.5 seconds if not dismissed in the last 24 hours
    const timer = setTimeout(() => {
      const alreadyInstalled = localStorage.getItem('zaayka_pwa_installed') === 'true';
      const dismissedAt = localStorage.getItem('zaayka_pwa_dismissed_at');
      const isDismissedRecently = dismissedAt && (Date.now() - Number(dismissedAt) < DISMISS_DURATION_MS);

      if (!alreadyInstalled && !isDismissedRecently && !isStandalone) {
        setIsVisible(true);
      }
    }, 3500);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('zaayka:trigger-install', handleManualTrigger);
      clearTimeout(timer);
    };
  }, []);

  const handleInstallClick = async () => {
    const promptEvent = deferredPrompt || window.__zaaykaDeferredPrompt;

    if (promptEvent) {
      promptEvent.prompt();
      const choiceResult = await promptEvent.userChoice;
      if (choiceResult?.outcome === 'accepted') {
        setIsInstalled(true);
        setIsVisible(false);
        localStorage.setItem('zaayka_pwa_installed', 'true');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 4000);
      } else {
        // User dismissed the native dialog
        setIsVisible(false);
        localStorage.setItem('zaayka_pwa_dismissed_at', Date.now().toString());
      }
      setDeferredPrompt(null);
      window.__zaaykaDeferredPrompt = null;
    } else if (isIOS) {
      // Keep visible so iOS user can follow the share sheet instructions
    } else {
      // Desktop or browser without deferred prompt
      alert('To install Zaayka App:\n1. Tap your browser menu (⋮)\n2. Tap "Install App" or "Add to Home screen"');
      setIsVisible(false);
    }
  };

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('zaayka_pwa_dismissed_at', Date.now().toString());
  };

  if (isInstalled) return null;

  return (
    <>
      {/* =========================================================================
          1. SUCCESS INSTALLATION TOAST NOTIFICATION
      ========================================================================= */}
      {showToast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] px-4 py-2.5 rounded-2xl bg-emerald-600 text-white shadow-2xl flex items-center gap-2.5 text-xs font-bold animate-bounce">
          <Check className="w-4 h-4 shrink-0 bg-white text-emerald-600 rounded-full p-0.5" />
          <span>✓ Zaayka App Installed on your Home Screen!</span>
        </div>
      )}

      {/* =========================================================================
          2. SLIDE-UP AUTOMATIC APP INSTALL POPUP CARD
      ========================================================================= */}
      {isVisible && (
        <aside 
          aria-label="Install Zaayka App"
          className="fixed bottom-4 left-3 right-3 sm:left-auto sm:right-5 sm:max-w-sm z-50 animate-fade-up"
        >
          <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl p-4 sm:p-5 shadow-2xl border border-orange-200 dark:border-neutral-800 backdrop-blur-md relative overflow-hidden transition-all duration-300">
            {/* Top decorative gradient line */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#F97316] via-amber-500 to-[#EA580C]" />

            {/* Close Button */}
            <button
              type="button"
              onClick={handleDismiss}
              className="absolute top-3 right-3 p-1.5 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition cursor-pointer"
              aria-label="Dismiss app install prompt"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Main Content Area */}
            <div className="flex items-start gap-3.5 pr-6">
              {/* Left: Zaayka App Logo Icon */}
              <div className="relative w-12 h-12 rounded-2xl bg-[#FFFDF9] dark:bg-neutral-800 border border-orange-100 dark:border-neutral-700 shadow-xs flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                <img 
                  src="/zaayka-logo.png" 
                  alt="Zaayka App Icon" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    // Fallback to favicon if logo path fails
                    e.currentTarget.src = '/favicon.png';
                  }}
                />
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#F97316] rounded-full border-2 border-white dark:border-[#1E1E1E] flex items-center justify-center">
                  <Sparkles className="w-2 h-2 text-white" />
                </span>
              </div>

              {/* Center: Title & Subtitle */}
              <div className="space-y-0.5 flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-sm font-black text-neutral-900 dark:text-white truncate font-sans">
                    Install Zaayka App
                  </h4>
                  <span className="px-1.5 py-0.2 rounded-full bg-orange-100 dark:bg-orange-950/60 text-[#C2410C] dark:text-orange-300 text-[9px] font-black uppercase tracking-wider shrink-0">
                    Free
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-snug line-clamp-2">
                  Fast offline recipes &amp; 1-tap kitchen access.
                </p>
              </div>
            </div>

            {/* iOS Safari Instruction Tip */}
            {isIOS && (
              <div className="mt-3 p-2.5 rounded-xl bg-orange-50/80 dark:bg-neutral-800/80 border border-orange-200/60 dark:border-neutral-700 text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
                <Share2 className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>
                  Tap <strong>Share ⬆️</strong> then select <strong>Add to Home Screen</strong>.
                </span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-3.5 flex items-center gap-2">
              <button
                type="button"
                onClick={handleInstallClick}
                className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-xs font-bold shadow-warm hover:shadow-warm-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <Smartphone className="w-3.5 h-3.5 shrink-0" />
                <span>Install Now</span>
              </button>

              <button
                type="button"
                onClick={handleDismiss}
                className="py-2.5 px-3.5 rounded-xl text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold transition cursor-pointer"
              >
                Later
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
