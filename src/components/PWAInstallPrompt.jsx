import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

export default function PWAInstallPrompt() {
  const [isInstalled, setIsInstalled] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    // Detect if running inside standalone PWA (already installed)
    const isStandalone =
      typeof window !== 'undefined' &&
      (window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true ||
        document.referrer.includes('android-app://'));

    if (isStandalone) {
      setIsInstalled(true);
      return;
    }

    const handleAppInstalled = () => {
      setIsInstalled(true);
      localStorage.setItem('zaayka_pwa_installed', 'true');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
    };

    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  if (isInstalled) return null;

  return (
    <>
      {/* Success toast only (install/download popup intentionally removed) */}
      {showToast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-2xl bg-emerald-700 text-white shadow-2xl flex items-center gap-2.5 text-xs font-bold border-2 border-emerald-400">
          <Check className="w-5 h-5 shrink-0 bg-white text-emerald-700 rounded-full p-0.5" />
          <span>✓ Zaayka Android App Successfully Installed!</span>
        </div>
      )}
    </>
  );
}
