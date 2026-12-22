import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Share } from '@capacitor/share';

const HOME_PATHS = ['/', '/hi', '/en'];

export const isNativeApp = () => {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
};

function currentPath() {
  if (typeof window === 'undefined') return '/';
  return window.location.pathname || '/';
}

function isHome() {
  const path = currentPath().replace(/\/+$/, '') || '/';
  return HOME_PATHS.includes(path);
}

/**
 * Sets up the native Android shell: status bar, splash, hardware back button
 * and deep links. Safe to call on web — it no-ops there.
 */
export async function initNativeShell() {
  if (!isNativeApp()) return;

  document.documentElement.classList.add('is-native');

  try {
    await StatusBar.setStyle({ style: Style.Light });
    await StatusBar.setBackgroundColor({ color: '#FDF8F2' });
    await StatusBar.setOverlaysWebView({ overlay: false });
  } catch (err) {
    console.warn('Zaayka status bar setup skipped:', err?.message || err);
  }

  try {
    await SplashScreen.hide();
  } catch {
    /* plugin auto-hides; ignore */
  }

  // Hardware back: close overlays first, then go back in history, then minimize.
  CapacitorApp.addListener('backButton', ({ canGoBack }) => {
    const dismissed = window.dispatchEvent(
      new CustomEvent('zaayka:hardware-back', { cancelable: true })
    );
    if (dismissed === false) return;

    if (!isHome() && (canGoBack || window.history.length > 1)) {
      window.history.back();
      return;
    }
    CapacitorApp.minimizeApp();
  });

  // Warm resume: refresh relative "last seen" content without a hard reload.
  CapacitorApp.addListener('appStateChange', ({ isActive }) => {
    if (isActive) {
      window.dispatchEvent(new CustomEvent('zaayka:app-resume'));
    }
  });

  // Deep links (zaayka.in/recipe/... or custom scheme) open inside the app.
  CapacitorApp.addListener('appUrlOpen', ({ url }) => {
    try {
      const parsed = new URL(url);
      const path = parsed.pathname || '/';
      if (path && path !== currentPath()) {
        window.history.pushState({}, '', path + parsed.search + parsed.hash);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    } catch {
      /* ignore malformed links */
    }
  });
}

/** Subtle native tap feedback; silently no-ops on the web. */
export async function hapticTap(strength = 'light') {
  if (!isNativeApp()) return;
  try {
    await Haptics.impact({
      style:
        strength === 'medium'
          ? ImpactStyle.Medium
          : strength === 'heavy'
            ? ImpactStyle.Heavy
            : ImpactStyle.Light,
    });
  } catch {
    /* device may not have a vibrator */
  }
}

/**
 * Native share sheet on Android, Web Share API on supported browsers,
 * clipboard fallback elsewhere. Returns true when something was shared.
 */
export async function shareContent({ title, text, url }) {
  if (isNativeApp()) {
    try {
      await Share.share({ title, text, url, dialogTitle: title });
      return true;
    } catch {
      return false;
    }
  }

  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return true;
    } catch {
      return false;
    }
  }

  try {
    await navigator.clipboard.writeText(url || text || title || '');
    return true;
  } catch {
    return false;
  }
}
