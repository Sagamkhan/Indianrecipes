import React, {
  Component,
  Suspense,
  lazy,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Boxes,
  Gauge,
  Hand,
  Palette,
  Rotate3d,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import Tilt3D from './Tilt3D';
import { SPICE_PALETTE_LIST } from '../data/spicePalettes';
import { canRun3D, getDeviceTier } from '../utils/webglSupport';
import { hapticTap } from '../lib/native';

const SpiceBowlScene = lazy(() => import('../three/SpiceBowlScene'));

const STORAGE_KEY = 'zaayka:3d-mode';

const COPY = {
  en: {
    badge: 'Live 3D Kitchen',
    title: 'Feel the masala in real 3D',
    desc:
      'Spin a copper handi, switch spice moods and watch real-time GPU lighting, steam and bloom. Everything is rendered live in your browser — no video files, no downloads.',
    palette: 'Spice mood',
    rotate: 'Auto rotate',
    pulse: 'Add tadka',
    hint: 'Drag to orbit · tap a spice mood',
    loading: 'Warming up the 3D handi…',
    on: '3D ON',
    off: '3D OFF',
    unsupported: '3D is off on this device (WebGL or reduced-motion preference). Showing a lightweight preview instead.',
    features: [
      { icon: Gauge, title: 'Real-time render', desc: '60 FPS GPU scene with PBR metal, soft shadows and bloom.' },
      { icon: Rotate3d, title: 'Touch to orbit', desc: 'Drag with one finger or use a mouse — no buttons needed.' },
      { icon: ShieldCheck, title: 'Battery friendly', desc: 'Loads only near the viewport, adapts DPR and pauses off-screen.' },
    ],
    stats: ['WebGL 2 ready', 'Offline assets', 'Lazy-loaded chunk'],
  },
  hi: {
    badge: 'लाइव 3D किचन',
    title: 'मसाले को असली 3D में महसूस करें',
    desc:
      'तांबे की हांडी को घुमाएँ, मसाला मूड बदलें और रियल-टाइम GPU लाइटिंग, भाप और ग्लो देखें। सब कुछ आपके ब्राउज़र में लाइव रेंडर होता है — कोई वीडियो फाइल नहीं।',
    palette: 'मसाला मूड',
    rotate: 'ऑटो घुमाव',
    pulse: 'तड़का लगाएँ',
    hint: 'घुमाने के लिए खींचें · मसाला मूड चुनें',
    loading: '3D हांडी तैयार हो रही है…',
    on: '3D चालू',
    off: '3D बंद',
    unsupported: 'इस डिवाइस पर 3D बंद है (WebGL नहीं है या कम-एनिमेशन सेटिंग चालू है)। हल्का प्रीव्यू दिखाया जा रहा है।',
    features: [
      { icon: Gauge, title: 'रियल-टाइम रेंडर', desc: '60 FPS GPU सीन, मेटल फिनिश, सॉफ्ट शैडो और ब्लूम के साथ।' },
      { icon: Rotate3d, title: 'टच से घुमाएँ', desc: 'एक उँगली से खींचें या माउस इस्तेमाल करें — कोई बटन नहीं।' },
      { icon: ShieldCheck, title: 'बैटरी फ्रेंडली', desc: 'सिर्फ पास आने पर लोड होता है, DPR खुद एडजस्ट करता है।' },
    ],
    stats: ['WebGL 2 तैयार', 'ऑफलाइन एसेट', 'लेजी-लोडेड'],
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
    console.warn('Zaayka 3D scene failed, using CSS fallback:', error);
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

function CssBowlFallback({ palette }) {
  return (
    <div className="zk-3d-fallback" aria-hidden="true">
      <span className="zk-3d-orbit zk-3d-orbit-a" style={{ borderColor: palette.glow }} />
      <span className="zk-3d-orbit zk-3d-orbit-b" />
      <span className="zk-3d-steam zk-3d-steam-1" />
      <span className="zk-3d-steam zk-3d-steam-2" />
      <span className="zk-3d-steam zk-3d-steam-3" />
      <div className="zk-3d-bowl">
        <div
          className="zk-3d-curry"
          style={{
            background: `radial-gradient(circle at 36% 28%, ${palette.glow} 0%, ${palette.curry} 55%, #5B2109 100%)`,
            boxShadow: `0 0 60px ${palette.glow}55`,
          }}
        />
      </div>
      <span className="zk-3d-spark zk-3d-spark-1" style={{ color: palette.glow }}>✦</span>
      <span className="zk-3d-spark zk-3d-spark-2" style={{ color: palette.glow }}>✦</span>
      <span className="zk-3d-spark zk-3d-spark-3" style={{ color: palette.glow }}>✦</span>
    </div>
  );
}

export default function ThreeDShowcase({ currentLang = 'en' }) {
  const lang = currentLang === 'hi' ? 'hi' : 'en';
  const copy = COPY[lang];
  const reduceMotion = useReducedMotion();

  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [paletteId, setPaletteId] = useState('saffron');
  const [autoRotate, setAutoRotate] = useState(true);
  const [pulse, setPulse] = useState(0);
  const [enabled, setEnabled] = useState(true);

  const support = useMemo(() => {
    const deviceTier = getDeviceTier();
    return { can: canRun3D(), tier: deviceTier };
  }, []);

  const palette = useMemo(
    () => SPICE_PALETTE_LIST.find((p) => p.id === paletteId) || SPICE_PALETTE_LIST[0],
    [paletteId]
  );

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'off') {
        setEnabled(false);
        return;
      }
      if (saved === 'on') {
        setEnabled(true);
        return;
      }
      // No user choice yet: default OFF on low-end/save-data devices.
      if (support.tier === 'low') setEnabled(false);
    } catch {
      /* storage blocked — keep default */
    }
  }, [support.tier]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { rootMargin: '320px 0px', threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggle3D = () => {
    hapticTap('light');
    setEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
      } catch {
        /* storage blocked */
      }
      return next;
    });
  };

  const showScene = enabled && support.can && inView;
  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 32 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <motion.section
      ref={sectionRef}
      id="3d-kitchen"
      aria-label={copy.title}
      className="relative w-full max-w-full"
      {...motionProps}
    >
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
                    : 'border-white/20 bg-white/5 text-neutral-300 hover:bg-white/10'
                }`}
              >
                <Boxes className="w-3.5 h-3.5" />
                {enabled ? copy.on : copy.off}
              </button>
            ) : null}
          </div>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
            <div className="lg:col-span-5 space-y-3.5">
              <h2 className="text-xl sm:text-3xl font-extrabold leading-tight text-white">
                {copy.title}
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-neutral-300">
                {copy.desc}
              </p>

              <div className="space-y-2">
                <span className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-amber-300/90">
                  <Palette className="w-3.5 h-3.5" />
                  {copy.palette}
                </span>
                <div className="flex flex-wrap gap-2">
                  {SPICE_PALETTE_LIST.map((spice) => {
                    const active = spice.id === palette.id;
                    return (
                      <button
                        key={spice.id}
                        type="button"
                        onClick={() => {
                          hapticTap('medium');
                          setPaletteId(spice.id);
                          setPulse((p) => p + 1);
                        }}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-bold transition-all cursor-pointer ${
                          active
                            ? 'border-white/60 bg-white/15 text-white shadow-lg scale-[1.03]'
                            : 'border-white/15 bg-white/5 text-neutral-300 hover:border-white/35 hover:text-white'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full ring-1 ring-white/40"
                          style={{ backgroundColor: spice.swatch }}
                        />
                        {lang === 'hi' ? spice.labelHi : spice.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    hapticTap('medium');
                    setPulse((p) => p + 1);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#C2410C] px-3.5 py-2 text-[11px] font-black text-white shadow-warm hover:brightness-110 transition cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5" />
                  {copy.pulse}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    hapticTap('light');
                    setAutoRotate((prev) => !prev);
                  }}
                  aria-pressed={autoRotate}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[11px] font-bold transition cursor-pointer ${
                    autoRotate
                      ? 'border-amber-300/40 bg-amber-400/10 text-amber-200'
                      : 'border-white/15 bg-white/5 text-neutral-300'
                  }`}
                >
                  <Rotate3d className={`w-3.5 h-3.5 ${autoRotate && !reduceMotion ? 'animate-spin-slow' : ''}`} />
                  {copy.rotate}
                </button>
              </div>

              <ul className="flex flex-wrap gap-x-3 gap-y-1.5 pt-1">
                {copy.stats.map((stat) => (
                  <li key={stat} className="text-[10px] font-bold text-neutral-400 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-amber-400" />
                    {stat}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="relative zk-3d-stage rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#120A06]">
                <span className="zk-3d-stage-glow pointer-events-none" aria-hidden="true" />

                <div className="relative h-[300px] sm:h-[400px] lg:h-[440px] w-full">
                  {showScene ? (
                    <SceneErrorBoundary fallback={<CssBowlFallback palette={palette} />}>
                      <Suspense
                        fallback={
                          <div className="zk-3d-loading h-full w-full">
                            <span className="zk-3d-spinner" />
                            <span>{copy.loading}</span>
                          </div>
                        }
                      >
                        <SpiceBowlScene
                          palette={palette}
                          autoRotate={autoRotate && !reduceMotion}
                          pulse={pulse}
                          quality={support.tier}
                          className="zk-3d-canvas"
                        />
                      </Suspense>
                    </SceneErrorBoundary>
                  ) : (
                    <CssBowlFallback palette={palette} />
                  )}
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-3 py-2 text-[10px] sm:text-[11px] text-neutral-300/90 bg-gradient-to-t from-black/70 to-transparent pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Hand className="w-3.5 h-3.5" />
                    {copy.hint}
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 font-black text-amber-300/90">
                    <Boxes className="w-3.5 h-3.5" />
                    three.js · R3F
                  </span>
                </div>
              </div>

              {!support.can && (
                <p className="mt-2 text-[10px] sm:text-[11px] leading-relaxed text-neutral-400">
                  {copy.unsupported}
                </p>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {copy.features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Tilt3D key={feature.title} max={6} className="zk-3d-feature rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                  <span className="flex items-center gap-1.5 text-amber-200">
                    <Icon className="w-4 h-4" />
                    <span className="text-[11px] font-black">{feature.title}</span>
                  </span>
                  <span className="mt-1 block text-[10px] sm:text-[11px] leading-relaxed text-neutral-400">
                    {feature.desc}
                  </span>
                </Tilt3D>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
