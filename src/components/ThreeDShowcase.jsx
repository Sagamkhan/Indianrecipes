import React, { Component, Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Gauge, Rotate3d, ShieldCheck, Sparkles, AlertTriangle } from 'lucide-react';
import Tilt3D from './Tilt3D';
import { SPICE_PALETTE_LIST } from '../data/spicePalettes';
import { canRun3D, getDeviceTier } from '../utils/webglSupport';
import { hapticTap } from '../lib/native';

const SpiceBowlScene = lazy(() => import('../three/SpiceBowlScene'));

const STORAGE_KEY = 'zaayka:3d-user-enabled';
const STATIC_IMAGE = '/images/copper-handi.svg';

const COPY = {
  en: {
    badge: 'Live 3D Kitchen',
    title: 'Feel the masala in real 3D',
    desc: 'See a copper handi in 3D. Tap the button to load it. It loads only when you ask for it.',
    palette: 'Spice mood',
    rotate: 'Auto rotate',
    pulse: 'Add tadka',
    hint: 'Drag to rotate · tap a spice mood',
    loading: 'Loading 3D handi…',
    on: '3D चालू करें',
    off: '3D बंद करें',
    unavailable: '3D is not available on this device. Showing static image.',
    failed: '3D could not load on this device. Showing static image.',
    tapToLoad: 'Tap to load 3D',
    features: [
      { icon: Gauge, title: 'Real-time render', desc: 'GPU scene with metal, steam and glow.' },
      { icon: Rotate3d, title: 'Touch to rotate', desc: 'Drag with one finger or mouse.' },
      { icon: ShieldCheck, title: 'Battery friendly', desc: 'Loads only when you tap the button.' },
    ],
  },
  hi: {
    badge: 'लाइव 3D किचन',
    title: 'मसाले को असली 3D में महसूस करें',
    desc: 'तांबे की हांडी को 3D में देखें। बटन दबाने पर ही 3D लोड होगा।',
    palette: 'मसाला मूड',
    rotate: 'ऑटो घुमाव',
    pulse: 'तड़का लगाएँ',
    hint: 'घुमाने के लिए खींचें · मसाला मूड चुनें',
    loading: '3D हांडी लोड हो रही है…',
    on: '3D चालू करें',
    off: '3D बंद करें',
    unavailable: 'इस डिवाइस पर 3D उपलब्ध नहीं है। स्थिर तस्वीर दिखाई जा रही है।',
    failed: 'इस डिवाइस पर 3D लोड नहीं हो पाया। स्थिर तस्वीर दिखाई जा रही है।',
    tapToLoad: '3D लोड करने के लिए दबाएं',
    features: [
      { icon: Gauge, title: 'रियल-टाइम रेंडर', desc: 'GPU सीन, मेटल, भाप और ग्लो के साथ।' },
      { icon: Rotate3d, title: 'टच से घुमाएँ', desc: 'एक उँगली या माउस से घुमाएँ।' },
      { icon: ShieldCheck, title: 'बैटरी फ्रेंडली', desc: 'बटन दबाने पर ही लोड होता है।' },
    ],
  },
};

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.warn('Zaayka 3D scene failed:', error);
    this.props.onError?.();
  }
  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

function StaticHandi({ palette, label }) {
  return (
    <div className="relative w-full h-full min-h-[260px] sm:min-h-[320px] overflow-hidden rounded-2xl bg-[#120c09]">
      <img
        src={STATIC_IMAGE}
        alt={label || 'Copper handi 3D preview'}
        className="w-full h-full object-cover"
        loading="lazy"
        decoding="async"
        width="800"
        height="800"
      />
      <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: `inset 0 0 120px ${palette.glow}22` }} />
    </div>
  );
}

export default function ThreeDShowcase({ currentLang = 'en' }) {
  const lang = currentLang === 'hi' ? 'hi' : 'en';
  const copy = COPY[lang];
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const [paletteId, setPaletteId] = useState('saffron');
  const [autoRotate, setAutoRotate] = useState(true);
  const [pulse, setPulse] = useState(0);
  // Default OFF: static image first. User must tap to load 3D.
  const [enabled, setEnabled] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const support = useMemo(() => {
    const tier = getDeviceTier();
    return { can: canRun3D() && tier !== 'low', tier };
  }, []);

  const palette = useMemo(
    () => SPICE_PALETTE_LIST.find((p) => p.id === paletteId) || SPICE_PALETTE_LIST[0],
    [paletteId]
  );

  // Do not auto-enable 3D. Only respect an explicit "on" choice on capable devices.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'on' && support.can) setEnabled(true);
    } catch {
      /* ignore */
    }
  }, [support.can]);

  const toggle3D = () => {
    hapticTap('light');
    setLoadError(false);
    setEnabled((prev) => {
      const next = !prev;
      try { window.localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off'); } catch {}
      return next;
    });
  };

  const showScene = enabled && support.can && !loadError;
  const motionProps = reduceMotion ? {} : {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <motion.section ref={sectionRef} id="3d-kitchen" aria-label={copy.title} className="relative w-full max-w-full" {...motionProps}>
      <div className="zk-3d-panel relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl">
        <div className="zk-3d-panel-glow pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 p-4 sm:p-6 lg:p-8">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-[10px] sm:text-[11px] font-black tracking-wide text-amber-200">
              <Sparkles className="w-3.5 h-3.5" />
              {copy.badge}
            </span>

            {support.can ? (
              <button
                type="button"
                onClick={toggle3D}
                aria-pressed={enabled}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] sm:text-[11px] font-black border transition-colors cursor-pointer ${
                  enabled
                    ? 'border-emerald-300/40 bg-emerald-400/15 text-emerald-200 hover:bg-emerald-400/25'
                    : 'border-white/20 bg-white/5 text-neutral-200 hover:bg-white/10'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${enabled ? 'bg-emerald-400 animate-pulse' : 'bg-neutral-500'}`} />
                {enabled ? copy.off : copy.on}
              </button>
            ) : (
              <span className="text-[10px] sm:text-[11px] text-neutral-300/90">{copy.unavailable}</span>
            )}
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            <div className="order-2 lg:order-1 space-y-4 sm:space-y-5">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#FFF7ED] leading-tight tracking-tight">
                {copy.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-neutral-300/90 leading-relaxed max-w-xl">
                {copy.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {copy.features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.title} className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                      <Icon className="w-4 h-4 text-amber-300 mb-2" />
                      <p className="text-[12px] font-bold text-white leading-tight">{feature.title}</p>
                      <p className="mt-1 text-[10px] text-neutral-400 leading-relaxed">{feature.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <Tilt3D maxTilt={6} glare={false} className="rounded-2xl">
                <div className="relative rounded-2xl border border-white/10 bg-black/20 overflow-hidden min-h-[280px] sm:min-h-[360px]">
                  {showScene ? (
                    <SceneErrorBoundary
                      onError={() => setLoadError(true)}
                      fallback={
                        <div className="relative w-full h-full min-h-[280px] sm:min-h-[360px]">
                          <StaticHandi palette={palette} label={copy.title} />
                          <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/60 text-amber-100 text-xs px-3 py-2 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                            <span>{copy.failed}</span>
                          </div>
                        </div>
                      }
                    >
                      <Suspense fallback={
                        <div className="relative w-full h-full min-h-[280px] sm:min-h-[360px]">
                          <StaticHandi palette={palette} label={copy.title} />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="rounded-xl bg-black/60 text-amber-100 text-sm px-4 py-3">{copy.loading}</div>
                          </div>
                        </div>
                      }>
                        <div className="w-full h-[280px] sm:h-[360px]">
                          <SpiceBowlScene palette={palette} autoRotate={autoRotate} pulse={pulse} quality={support.tier === 'high' ? 'high' : 'balanced'} className="w-full h-full" />
                        </div>
                      </Suspense>
                    </SceneErrorBoundary>
                  ) : (
                    <div className="relative">
                      <StaticHandi palette={palette} label={copy.title} />
                      {loadError ? (
                        <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/60 text-amber-100 text-xs px-3 py-2 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>{copy.failed}</span>
                        </div>
                      ) : support.can ? (
                        <div className="absolute inset-0 flex items-end justify-center p-4">
                          <button type="button" onClick={toggle3D} className="rounded-full bg-[#F97316] text-white font-bold px-5 py-3 shadow-lg hover:bg-[#EA580C] transition-colors">
                            {copy.on}
                          </button>
                        </div>
                      ) : null}
                    </div>
                  )}
                </div>
              </Tilt3D>

              {showScene && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] text-neutral-300 mr-1">{copy.palette}:</span>
                  {SPICE_PALETTE_LIST.map((p) => (
                    <button key={p.id} type="button" onClick={() => { hapticTap('light'); setPaletteId(p.id); }} className={`w-7 h-7 rounded-full border-2 ${paletteId === p.id ? 'border-white' : 'border-white/20'}`} style={{ background: p.swatch }} aria-label={p.name} title={p.name} />
                  ))}
                  <button type="button" onClick={() => setAutoRotate(v => !v)} className="ml-auto text-[11px] px-3 py-1.5 rounded-full border border-white/15 text-neutral-200">{copy.rotate}: {autoRotate ? 'ON' : 'OFF'}</button>
                  <button type="button" onClick={() => { hapticTap('medium'); setPulse(v => v + 1); }} className="text-[11px] px-3 py-1.5 rounded-full border border-amber-300/30 text-amber-200">{copy.pulse}</button>
                </div>
              )}
              {showScene && <p className="mt-2 text-[11px] text-neutral-400">{copy.hint}</p>}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
