export const GLASS_AURA_STORAGE_KEY = 'zaayka_glass_aura_v1';

export const GLASS_AURAS = {
  saffron: {
    id: 'saffron',
    labelEn: 'Saffron Glow',
    labelHi: 'केसरिया चमक',
    swatch: '#F97316',
    glow1: 'rgba(251, 146, 60, 0.16)',
    glow2: 'rgba(251, 191, 36, 0.13)',
    glow3: 'rgba(249, 115, 22, 0.09)',
    darkGlow1: 'rgba(249, 115, 22, 0.16)',
    darkGlow2: 'rgba(217, 119, 6, 0.11)',
    darkGlow3: 'rgba(194, 65, 12, 0.09)',
  },
  cardamom: {
    id: 'cardamom',
    labelEn: 'Cardamom Mint',
    labelHi: 'इलायची मिंट',
    swatch: '#10B981',
    glow1: 'rgba(16, 185, 129, 0.14)',
    glow2: 'rgba(56, 189, 248, 0.11)',
    glow3: 'rgba(245, 158, 11, 0.09)',
    darkGlow1: 'rgba(16, 185, 129, 0.15)',
    darkGlow2: 'rgba(20, 184, 166, 0.11)',
    darkGlow3: 'rgba(245, 158, 11, 0.08)',
  },
  rose: {
    id: 'rose',
    labelEn: 'Tandoori Rose',
    labelHi: 'तंदूरी गुलाब',
    swatch: '#F43F5E',
    glow1: 'rgba(244, 63, 94, 0.13)',
    glow2: 'rgba(251, 146, 60, 0.12)',
    glow3: 'rgba(245, 158, 11, 0.09)',
    darkGlow1: 'rgba(244, 63, 94, 0.15)',
    darkGlow2: 'rgba(249, 115, 22, 0.11)',
    darkGlow3: 'rgba(190, 24, 93, 0.09)',
  },
  royal: {
    id: 'royal',
    labelEn: 'Royal Amber',
    labelHi: 'शाही सुनहरा',
    swatch: '#D97706',
    glow1: 'rgba(245, 158, 11, 0.17)',
    glow2: 'rgba(234, 88, 12, 0.12)',
    glow3: 'rgba(168, 85, 247, 0.08)',
    darkGlow1: 'rgba(245, 158, 11, 0.17)',
    darkGlow2: 'rgba(168, 85, 247, 0.10)',
    darkGlow3: 'rgba(217, 119, 6, 0.09)',
  },
};

export const GLASS_AURA_LIST = Object.values(GLASS_AURAS);

export function loadGlassAura() {
  if (typeof window === 'undefined') return 'saffron';
  try {
    const saved = window.localStorage.getItem(GLASS_AURA_STORAGE_KEY);
    return saved && saved in GLASS_AURAS ? saved : 'saffron';
  } catch {
    return 'saffron';
  }
}

export function applyGlassAura(auraId) {
  const aura = GLASS_AURAS[auraId] || GLASS_AURAS.saffron;
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.style.setProperty('--zk-glow-1', aura.glow1);
    root.style.setProperty('--zk-glow-2', aura.glow2);
    root.style.setProperty('--zk-glow-3', aura.glow3);
    root.style.setProperty('--zk-dark-glow-1', aura.darkGlow1);
    root.style.setProperty('--zk-dark-glow-2', aura.darkGlow2);
    root.style.setProperty('--zk-dark-glow-3', aura.darkGlow3);
    root.style.setProperty('--zk-aura-swatch', aura.swatch);
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(GLASS_AURA_STORAGE_KEY, aura.id);
    } catch {
      // Ignore private mode errors
    }
  }
  return aura.id;
}
