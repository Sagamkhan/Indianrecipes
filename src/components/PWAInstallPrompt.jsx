import React, { useState, useEffect } from 'react';
import { Download, Smartphone, X, Check, Share2, Sparkles, Bell } from 'lucide-react';

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // 1. Detect if running inside standalone PWA (already installed)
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
      // When native event fires, immediately show prompt
      setIsVisible(true);
    };

    // 4. Capture native appinstalled event
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setIsVisible(false);
      localStorage.setItem('zaayka_pwa_installed', 'true');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
    };

    // 5. External trigger listener (Mobile Drawer & Footer buttons)
    const handleManualTrigger = () => {
      if (window.__zaaykaDeferredPrompt) {
        window.__zaaykaDeferredPrompt.prompt().then((choiceResult) => {
          if (choiceResult?.outcome === 'accepted') {
            setIsInstalled(true);
            setIsVisible(false);
            localStorage.setItem('zaayka_pwa_installed', 'true');
            setShowToast(true);
            setTimeout(() => setShowToast(false), 5000);
          }
        });
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('zaayka:trigger-install', handleManualTrigger);
    window.__triggerZaaykaPWAInstall = handleManualTrigger;

    // 6. Direct Display upon Visiting Website (Appears within 600ms so user can test directly)
    // Clear any old 24h dismissal block so the user can test and check it immediately
    localStorage.removeItem('zaayka_pwa_dismissed_at');

    const timer = setTimeout(() => {
      const alreadyInstalled = localStorage.getItem('zaayka_pwa_installed') === 'true';
      const sessionDismissed = sessionStorage.getItem('zaayka_pwa_session_dismissed') === 'true';

      if (!alreadyInstalled && !sessionDismissed && !isStandalone) {
        setIsVisible(true);
      }
    }, 600);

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
        setTimeout(() => setShowToast(false), 5000);
      } else {
        // User clicked cancel in native dialog
        setIsVisible(false);
        sessionStorage.setItem('zaayka_pwa_session_dismissed', 'true');
      }
      setDeferredPrompt(null);
      window.__zaaykaDeferredPrompt = null;
    } else if (isIOS) {
      // Kept visible with share guidance
    } else {
      // For desktop or browsers where beforeinstallprompt is simulated
      setShowToast(true);
      setIsVisible(false);
      setTimeout(() => setShowToast(false), 4000);
    }
  };

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem('zaayka_pwa_session_dismissed', 'true');
  };

  if (isInstalled) return null;

  return (
    <>
      {/* =========================================================================
          1. SUCCESS INSTALLATION TOAST NOTIFICATION
      ========================================================================= */}
      {showToast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-2xl bg-emerald-600 text-white shadow-2xl flex items-center gap-2.5 text-xs font-bold animate-bounce border-2 border-emerald-400">
          <Check className="w-5 h-5 shrink-0 bg-white text-emerald-600 rounded-full p-0.5" />
          <span>✓ Zaayka Android App Successfully Installed!</span>
        </div>
      )}

      {/* =========================================================================
          2. DIRECT ANDROID APP DOWNLOAD / INSTALL NOTIFICATION POPUP
      ========================================================================= */}
      {isVisible && (
        <aside 
          aria-label="Download Zaayka Android App"
          className="fixed bottom-20 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-6 sm:max-w-sm z-50 animate-fade-up"
        >
          <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-4 sm:p-5 shadow-[0_12px_36px_rgba(249,115,22,0.22)] border-2 border-orange-300 dark:border-orange-500/50 backdrop-blur-md relative overflow-hidden transition-all duration-300 ring-4 ring-orange-500/10">
            {/* Top decorative gradient line */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#F97316] via-amber-400 to-[#EA580C]" />

            {/* Notification Header Pill */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-orange-100 dark:border-neutral-800">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                <Bell className="w-3.5 h-3.5 text-[#C2410C]" />
                <span>Zaayka Android App Notification</span>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={handleDismiss}
                className="p-1 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition cursor-pointer"
                aria-label="Dismiss app download notification"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Main Content: Logo + Text */}
            <div className="flex items-start gap-3.5">
              {/* Zaayka App 3D Logo Icon */}
              <div className="relative w-13 h-13 rounded-2xl bg-gradient-to-b from-[#FFFDF9] to-[#FCEEE3] dark:bg-neutral-800 border border-orange-200 dark:border-neutral-700 shadow-md flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                <img 
                  src="/icons/icon-192.png" 
                  alt="Zaayka App Icon" 
                  width="52"
                  height="52"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src = '/zaayka-logo.webp';
                  }}
                />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C2410C] rounded-full border-2 border-white dark:border-[#1E1E1E] flex items-center justify-center">
                  <Sparkles className="w-2 h-2 text-white" />
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-0.5 flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <div className="text-sm font-black text-neutral-900 dark:text-white truncate font-sans">
                    Zaayka App Download
                  </div>
                  <span className="px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 text-[9px] font-black uppercase tracking-wider shrink-0">
                    Free
                  </span>
                </div>
                <p className="text-[11px] text-neutral-600 dark:text-neutral-300 leading-snug font-medium">
                  1-Tap mein install karein! Jo page aap khol chuke hain wo offline bhi dikhega; live tools ke liye internet chahiye.
                </p>
              </div>
            </div>

            {/* iOS Safari Instruction */}
            {isIOS && (
              <div className="mt-3 p-2.5 rounded-xl bg-orange-50/80 dark:bg-neutral-800/80 border border-orange-200/60 dark:border-neutral-700 text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
                <Share2 className="w-4 h-4 text-[#C2410C] shrink-0" />
                <span>
                  Tap <strong>Share ⬆️</strong> then <strong>Add to Home Screen</strong>.
                </span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-3.5 flex items-center gap-2">
              <button
                type="button"
                onClick={handleInstallClick}
                className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#C2410C] via-[#EA580C] to-[#9A3412] hover:from-[#EA580C] hover:to-[#7C2D12] text-white text-xs font-black shadow-warm hover:shadow-warm-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95 animate-pulse"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download / Install Now</span>
              </button>

              <button
                type="button"
                onClick={handleDismiss}
                className="py-2.5 px-3 rounded-xl text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-bold transition cursor-pointer"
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
