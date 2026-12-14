/**
 * Lightweight WebGL / GPU capability detection for the 3D experience.
 * Never throws on old browsers or data-saver modes.
 */

let cached = null;

export function detectWebGLSupport() {
  if (cached !== null) return cached;

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    cached = { supported: false, version: 0, tier: 'none' };
    return cached;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl2 = canvas.getContext('webgl2');
    if (gl2) {
      cached = { supported: true, version: 2, tier: 'high' };
      return cached;
    }
    const gl1 =
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    cached = gl1
      ? { supported: true, version: 1, tier: 'balanced' }
      : { supported: false, version: 0, tier: 'none' };
    return cached;
  } catch {
    cached = { supported: false, version: 0, tier: 'none' };
    return cached;
  }
}

export function getDeviceTier() {
  if (typeof navigator === 'undefined') return 'balanced';
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  const saveData = navigator.connection?.saveData === true;
  const slowNetwork = /2g/i.test(navigator.connection?.effectiveType || '');

  if (saveData || slowNetwork || cores <= 2 || memory <= 2) return 'low';
  if (cores >= 6 && memory >= 4) return 'high';
  return 'balanced';
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function canRun3D() {
  // three.js r163+ requires WebGL2. On WebGL1-only devices we show the
  // lightweight CSS fallback instead of letting the renderer throw.
  const { version } = detectWebGLSupport();
  return version >= 2 && !prefersReducedMotion();
}
