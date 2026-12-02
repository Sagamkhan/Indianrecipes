import React, { useState } from 'react';
import { 
  Flame, Heart, ArrowRight, ShieldCheck, Mail, MapPin, 
  Sparkles, CheckCircle2, Youtube, Instagram, Facebook, Share2, Send, Smartphone
} from 'lucide-react';
import { ZaaykaEmblem } from './ZaaykaLogo';
import { subscribeEmail } from '../utils/analyticsTracker';
import { useLanguage } from '../context/LanguageContext';

export const FOOTER_SECTIONS = [
  {
    title: 'Explore Zaayka',
    links: [
      { label: 'Home', path: '/' },
      { label: 'All Recipes', path: '/recipes' },
      { label: "What's in My Fridge", path: '/pantry/recipes-by-ingredients' },
      { label: 'Festival & Special Days', path: '/festivals' },
      { label: '📲 Install Zaayka App', path: 'install' }
    ]
  },
  {
    title: 'Recipe Categories',
    links: [
      { label: 'Biryani & Rice Dishes', path: '/category/biryani-rice-dishes-recipes' },
      { label: 'Paneer Recipes', path: '/category/paneer-recipes' },
      { label: 'Dal & Sabzi Recipes', path: '/category/dal-sabzi-recipes' },
      { label: 'Dal & Lentil Recipes', path: '/category/dal-lentil-recipes' },
      { label: 'Vrat & Fasting Recipes', path: '/category/vrat-fasting-recipes' },
      { label: 'Street Food & Chaat', path: '/category/street-food-chaat' },
      { label: 'Mithai & Festive Sweets', path: '/category/mithai-sweets-recipes' },
      { label: 'South Indian Classics', path: '/category/south-indian-recipes' },
      { label: 'Royal Mughlai Feasts', path: '/category/mughlai-recipes' }
    ]
  },
  {
    title: 'About & Editorial',
    links: [
      { label: 'About Zaayka', path: '/about' },
      { label: 'Author: Shahroz Khan', path: '/author/shahroz-khan' },
      { label: 'Contact Us', path: '/contact-us' },
      { label: 'Editorial & Kitchen Policy', path: '/editorial-policy' },
      { label: 'XML Sitemap Index', path: '/sitemap.xml' }
    ]
  },
  {
    title: 'Trust & Legal Policies',
    links: [
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Terms & Conditions', path: '/terms-and-conditions' },
      { label: 'Recipe & Health Disclaimer', path: '/disclaimer' }
    ]
  }
];

export const POPULAR_KEYWORDS = [
  { label: 'Hyderabadi Dum Biryani Recipe', path: '/recipe/hyderabadi-dum-biryani' },
  { label: 'Amritsari Chole Bhature Recipe', path: '/recipe/chole-bhature' },
  { label: 'Shahi Paneer Butter Masala Gravy', path: '/recipe/paneer-butter-masala' },
  { label: 'Lehsuni Palak Paneer Recipe', path: '/recipe/palak-paneer' },
  { label: 'Yellow Dal Tadka in Cooker (15 Min)', path: '/recipe/dhaba-style-yellow-dal-tadka-15-mins' },
  { label: 'Bhindi Do Pyaza Dhaba Style', path: '/recipe/bhindi-do-pyaza' },
  { label: 'Aloo Gobi Matar Dhaba Style', path: '/recipe/aloo-gobhi-matar' },
  { label: 'Mix Veg Sabzi Restaurant Style', path: '/recipe/mix-veg-sabzi' },
  { label: 'Instant Suji Rava Uttapam Without Curd', path: '/recipe/instant-suji-rava-uttapam-without-curd' },
  { label: 'Halwai Style Samosa Recipe', path: '/recipe/crispy-samosa' },
  { label: 'Halwai Style Khasta Moong Dal Kachori', path: '/recipe/halwai-style-crispy-khasta-moong-dal-kachori' },
  { label: 'Bhandare Wali Aloo Tamatar Sabzi', path: '/recipe/bhandare-wali-aloo-tamatar-sabzi-cooker' },
  { label: 'Tandoori Paneer Tikka on Tawa', path: '/recipe/bina-oven-tandoori-paneer-tikka-on-tawa' },
  { label: 'Butter Chicken Murgh Makhani', path: '/recipe/butter-chicken' },
  { label: 'Creamy Dal Makhani in Cooker', path: '/recipe/restaurant-style-dal-makhani-cooker' },
  { label: 'Dhaba Punjabi Rajma Chawal', path: '/recipe/dhaba-style-rajma-chawal-cooker' },
  { label: 'Non-Sticky Sabudana Khichdi Vrat', path: '/recipe/sabudana-khichdi-navratri-vrat' },
  { label: 'Silver Leaf Kaju Katli', path: '/recipe/kaju-katli' },
  { label: 'Danedar Besan Ladoo', path: '/recipe/besan-ladoo' },
  { label: 'Smart Fridge Ingredient Finder', path: '/pantry/recipes-by-ingredients' },
  { label: 'Zaayka in Hindi (हिंदी रेसिपीज़)', path: '/hi' }
];

export default function Footer({ onNavigate }) {
  const { currentLang } = useLanguage();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState(null); // { success: boolean, message: string }
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resolveFooterPath = (path) => {
    if (!path || path === 'install' || path.startsWith('http') || path.startsWith('#') || path.endsWith('.xml') || path.endsWith('.txt')) {
      return path;
    }
    if (currentLang === 'hi') {
      return path === '/' ? '/hi' : `/hi${path.startsWith('/') ? path : '/' + path}`;
    }
    return path;
  };

  const handleNav = (path, e) => {
    if (path === 'install') {
      if (e) e.preventDefault();
      if (typeof window !== 'undefined') {
        if (window.__triggerZaaykaPWAInstall) {
          window.__triggerZaaykaPWAInstall();
        } else {
          window.dispatchEvent(new CustomEvent('zaayka:trigger-install'));
        }
      }
      return;
    }
    // Allow natural browser new-tab opening for middle clicks and modifier keys
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) {
      return;
    }
    if (e) {
      e.preventDefault();
    }
    const targetPath = resolveFooterPath(path);
    if (onNavigate) {
      onNavigate(targetPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      setSubscribeStatus({ success: false, message: 'Please enter a valid email address.' });
      return;
    }
    setIsSubmitting(true);
    const result = subscribeEmail(newsletterEmail, 'Footer Newsletter');
    setTimeout(() => {
      setIsSubmitting(false);
      setSubscribeStatus(result);
      if (result.success) {
        setNewsletterEmail('');
      }
    }, 400);
  };

  return (
    <footer className="w-full max-w-full bg-[#FFF9F2] dark:bg-[#141210] border-t-2 border-orange-200/70 dark:border-neutral-800 pt-12 sm:pt-16 pb-12 px-4 sm:px-6 lg:px-8 font-sans text-neutral-700 dark:text-neutral-300 transition-colors overflow-hidden box-border below-fold-section">
      <h2 className="sr-only">Zaayka Footer Navigation & Editorial Links</h2>
      <div className="max-w-7xl mx-auto space-y-12 w-full">
        
        {/* =========================================================================
            TOP BRAND & TRUST SHOWCASE (Executive Header Block)
           ========================================================================= */}
        <div className="rounded-3xl bg-white/90 dark:bg-neutral-900/90 border border-orange-200/80 dark:border-neutral-800 p-6 sm:p-8 shadow-xs backdrop-blur-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Brand Identity + Mission Statement */}
            <div className="lg:col-span-7 space-y-3.5">
              <div 
                onClick={() => handleNav('/')}
                className="inline-flex items-center gap-3 cursor-pointer group select-none hover:scale-102 transition-transform duration-200"
                title="Zaayka — Home"
              >
                <ZaaykaEmblem className="h-10 w-10 sm:h-11 sm:w-11 object-contain drop-shadow-sm shrink-0" />
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-black text-[#C2410C] dark:text-orange-400 tracking-tight font-sans leading-none">
                    Zaayka
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#7C2D12] dark:text-orange-400 mt-1">
                    Authentic Indian Culinary Platform
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#A1A1AA] leading-relaxed max-w-2xl font-normal">
                {currentLang === 'hi'
                  ? 'ज़ायका (Zaayka) एक भारतीय कुकिंग प्लेटफॉर्म है जो लाइव कुकिंग टाइमर, सटीक माप और सुगंध-संकेतों के साथ स्टेप-बाय-स्टेप रेसिपीज़, स्मार्ट फ्रिज व पैंट्री इंग्रेडिएंट मैचर, और भारतीय किराना व सर्विंग लागत कैलकुलेटर (₹) प्रदान करता है।'
                  : 'Zaayka is an Indian cooking platform featuring step-by-step recipes with live cooking timers and sensory cues, a Fridge & Pantry Ingredient Matcher, and an Indian Grocery & Serving Cost Calculator in ₹.'}
              </p>

              {/* Trust & Quality Badges & PWA Install Button */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-amber-950/40 text-[#9A3412] dark:text-orange-300 border border-orange-200/60 dark:border-amber-900/40 shadow-2xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9A3412]" />
                  <span>FSSAI & Food Safety Aligned</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-900/40 shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>100% Home Kitchen Tested</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleNav('install')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#C2410C] to-[#9A3412] hover:from-[#9A3412] hover:to-[#7C2D12] text-white border border-orange-700/30 shadow-2xs hover:shadow-xs transition-all cursor-pointer active:scale-95"
                  title="Install Zaayka App on Android & iOS"
                >
                  <Smartphone className="w-3.5 h-3.5 text-white" />
                  <span>📲 Install Zaayka App</span>
                </button>
              </div>
            </div>

            {/* Right: Contact Card + Social Media Bar */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-800/80 border border-orange-100 dark:border-neutral-700 space-y-2 text-xs shadow-2xs">
                <div className="flex items-center gap-2 font-bold text-[#1F2937] dark:text-white">
                  <Mail className="w-4 h-4 text-[#C2410C] shrink-0" />
                  <span>Official Support:</span>
                  <a href="mailto:help@zaayka.in" className="text-[#C2410C] hover:underline font-extrabold ml-auto">
                    help@zaayka.in
                  </a>
                </div>
                <div className="flex items-start gap-2 text-[11px] text-neutral-600 dark:text-[#A1A1AA] pt-1 border-t border-orange-100 dark:border-neutral-700">
                  <MapPin className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>Ward No. 17, Near Majar Shareef, Kakrala, Budaun, Uttar Pradesh – 243637</span>
                </div>
              </div>

              {/* Social Channels with WCAG 2.1 AAA 48x48px Touch Targets and Accessible Labels */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1F2937] dark:text-white">
                  Follow Zaayka:
                </span>
                <div className="flex items-center gap-2.5 touch-row">
                  <a
                    href="https://www.youtube.com/@zaaykain"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-white dark:bg-neutral-800 border border-orange-200/80 dark:border-neutral-700 hover:bg-red-600 hover:text-white text-neutral-700 dark:text-neutral-300 flex items-center justify-center transition shadow-2xs hover:scale-105 cursor-pointer"
                    title="Visit Zaayka on YouTube"
                    aria-label="Visit Zaayka on YouTube"
                  >
                    <Youtube className="w-5 h-5 text-red-600 group-hover:text-white" />
                  </a>
                  <a
                    href="https://www.instagram.com/zaayka.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-white dark:bg-neutral-800 border border-orange-200/80 dark:border-neutral-700 hover:bg-pink-600 hover:text-white text-neutral-700 dark:text-neutral-300 flex items-center justify-center transition shadow-2xs hover:scale-105 cursor-pointer"
                    title="Follow Zaayka on Instagram"
                    aria-label="Follow Zaayka on Instagram"
                  >
                    <Instagram className="w-5 h-5 text-pink-600 group-hover:text-white" />
                  </a>
                  <a
                    href="https://www.facebook.com/zaayka.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-white dark:bg-neutral-800 border border-orange-200/80 dark:border-neutral-700 hover:bg-blue-600 hover:text-white text-neutral-700 dark:text-neutral-300 flex items-center justify-center transition shadow-2xs hover:scale-105 cursor-pointer"
                    title="Follow Zaayka on Facebook"
                    aria-label="Follow Zaayka on Facebook"
                  >
                    <Facebook className="w-5 h-5 text-blue-600 group-hover:text-white" />
                  </a>
                  <a
                    href="https://x.com/zaaykain"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-white dark:bg-neutral-800 border border-orange-200/80 dark:border-neutral-700 hover:bg-black hover:text-white text-neutral-800 dark:text-neutral-200 flex items-center justify-center transition shadow-2xs hover:scale-105 cursor-pointer"
                    title="Follow Zaayka on X (Twitter)"
                    aria-label="Follow Zaayka on X (Twitter)"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* =========================================================================
            NEWSLETTER SUBSCRIPTION BOX ("Get Weekly Indian Recipes")
           ========================================================================= */}
        <div className="rounded-3xl bg-gradient-to-br from-[#C2410C] via-[#9A3412] to-amber-800 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-56 h-56 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-[11px] font-black uppercase tracking-wider backdrop-blur-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Zaayka Kitchen Newsletter</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Get Weekly Indian Recipes
              </h3>
              <p className="text-xs sm:text-sm text-orange-100 max-w-lg leading-relaxed">
                Join 12,500+ Indian home cooks receiving secret royal spice ratios, weekend dinner ideas, and kitchen-tested festive tips directly in your inbox.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="w-full md:w-auto flex-1 max-w-md space-y-2">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="w-full px-4 py-3 rounded-2xl bg-white text-neutral-900 text-xs font-semibold placeholder:text-neutral-400 outline-none shadow-inner focus:ring-2 focus:ring-amber-300"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-2xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-black shadow-lg transition-transform active:scale-95 shrink-0 cursor-pointer disabled:opacity-75"
                >
                  {isSubmitting ? 'Subscribing...' : 'Subscribe Free'}
                </button>
              </div>
              {subscribeStatus && (
                <div className={`text-xs font-bold px-3 py-1.5 rounded-xl ${
                  subscribeStatus.success 
                    ? 'bg-emerald-950/40 text-emerald-100 border border-emerald-400/30' 
                    : 'bg-rose-950/40 text-rose-100 border border-rose-400/30'
                }`}>
                  {subscribeStatus.message}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* =========================================================================
            PERFECTLY BALANCED 4-COLUMN LINK DIRECTORY (Zero Asymmetry / Equal Spacing)
           ========================================================================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 sm:gap-8 pt-2">
          {FOOTER_SECTIONS.map((section, sIdx) => (
            <div key={sIdx} className="space-y-3.5">
              <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#1F2937] dark:text-white border-b-2 border-[#C2410C] pb-1.5 inline-block">
                {section.title}
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px]">
                {section.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a
                      href={link.path === 'install' ? '#install' : resolveFooterPath(link.path)}
                      onClick={(e) => handleNav(link.path, e)}
                      className="hover:text-[#C2410C] dark:hover:text-[#FB923C] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left block text-neutral-600 dark:text-neutral-400 font-medium py-0.5"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* =========================================================================
            POPULAR RECIPE SEARCHES & HIGH-TRAFFIC KEYWORDS (Google SEO Hub)
           ========================================================================= */}
        <div className="rounded-2xl bg-white/70 dark:bg-neutral-900/60 border border-orange-200/70 dark:border-neutral-800 p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#1F2937] dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C2410C]" />
              <span>Popular Indian Recipe Searches & Trending Dishes</span>
            </h3>
            <span className="text-[11px] text-neutral-600 dark:text-neutral-400 font-semibold hidden sm:inline">
              100% Tested Authentic Recipes
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
            {POPULAR_KEYWORDS.map((kw, idx) => (
              <a
                key={idx}
                href={resolveFooterPath(kw.path)}
                onClick={(e) => handleNav(kw.path, e)}
                className="px-2.5 py-1 rounded-lg bg-[#FFF8F1] dark:bg-neutral-800 hover:bg-[#C2410C] hover:text-white text-[11px] font-medium text-neutral-700 dark:text-neutral-300 border border-orange-100 dark:border-neutral-700 transition-all duration-150 cursor-pointer shadow-2xs hover:-translate-y-0.5 inline-block"
              >
                {kw.label}
              </a>
            ))}
          </div>
        </div>

        {/* =========================================================================
            E-E-A-T BRAND TRUST & STATUTORY COMPLIANCE BAR
           ========================================================================= */}
        <div className="rounded-2xl bg-white/90 dark:bg-neutral-900/90 border border-orange-200/80 dark:border-neutral-800 p-4 sm:p-5 shadow-2xs">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
              <ShieldCheck className="w-4 h-4 text-[#C2410C] shrink-0" />
              <span><strong>E-E-A-T Certified Culinary Publisher:</strong> Transparent Kitchen Operations & Verified Recipes</span>
            </div>
            <nav aria-label="E-E-A-T Trust and Statutory Policies" className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 touch-row">
              <a
                href={resolveFooterPath('/about')}
                onClick={(e) => handleNav('/about', e)}
                className="min-h-[48px] px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-[#C2410C] dark:hover:text-[#F97316] transition-colors inline-flex items-center cursor-pointer"
                aria-label="About Zaayka editorial standards and kitchen team"
              >
                About Us
              </a>
              <span className="text-neutral-300 dark:text-neutral-700 hidden sm:inline" aria-hidden="true">•</span>
              <a
                href={resolveFooterPath('/editorial-policy')}
                onClick={(e) => handleNav('/editorial-policy', e)}
                className="min-h-[48px] px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-[#C2410C] dark:hover:text-[#F97316] transition-colors inline-flex items-center cursor-pointer"
                aria-label="Zaayka kitchen testing and recipe verification editorial policy"
              >
                Editorial Policy
              </a>
              <span className="text-neutral-300 dark:text-neutral-700 hidden sm:inline" aria-hidden="true">•</span>
              <a
                href={resolveFooterPath('/contact-us')}
                onClick={(e) => handleNav('/contact-us', e)}
                className="min-h-[48px] px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-[#C2410C] dark:hover:text-[#F97316] transition-colors inline-flex items-center cursor-pointer"
                aria-label="Contact Zaayka culinary desk and customer support"
              >
                Contact Us
              </a>
              <span className="text-neutral-300 dark:text-neutral-700 hidden sm:inline" aria-hidden="true">•</span>
              <a
                href={resolveFooterPath('/privacy-policy')}
                onClick={(e) => handleNav('/privacy-policy', e)}
                className="min-h-[48px] px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-[#C2410C] dark:hover:text-[#F97316] transition-colors inline-flex items-center cursor-pointer"
                aria-label="Zaayka Privacy Policy and data protection"
              >
                Privacy Policy
              </a>
              <span className="text-neutral-300 dark:text-neutral-700 hidden sm:inline" aria-hidden="true">•</span>
              <a
                href={resolveFooterPath('/terms-and-conditions')}
                onClick={(e) => handleNav('/terms-and-conditions', e)}
                className="min-h-[48px] px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-[#C2410C] dark:hover:text-[#F97316] transition-colors inline-flex items-center cursor-pointer"
                aria-label="Zaayka Terms of Service and usage agreement"
              >
                Terms & Conditions
              </a>
              <span className="text-neutral-300 dark:text-neutral-700 hidden sm:inline" aria-hidden="true">•</span>
              <a
                href={resolveFooterPath('/disclaimer')}
                onClick={(e) => handleNav('/disclaimer', e)}
                className="min-h-[48px] px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-[#C2410C] dark:hover:text-[#F97316] transition-colors inline-flex items-center cursor-pointer"
                aria-label="Zaayka Recipe, nutrition, and health disclaimer"
              >
                Disclaimer
              </a>
            </nav>
          </div>
        </div>

        {/* =========================================================================
            BOTTOM COPYRIGHT BAR (Clean Professional Divider)
           ========================================================================= */}
        <div className="border-t border-orange-200/80 dark:border-neutral-800 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left text-xs sm:text-sm text-neutral-600 dark:text-[#A1A1AA]">
            
            {/* Left: Complete Official Ownership Line */}
            <p className="font-medium text-xs leading-relaxed">
              Copyright © 2026 <strong className="text-[#1F2937] dark:text-white font-bold">Zaayka</strong> • <strong className="text-[#C2410C] dark:text-orange-400 font-bold">Shahroz Aslam Kakrala</strong> (Proprietor: Shahroz Khan). All Rights Reserved.
            </p>

            {/* Right: Handcrafted for Indian Home Cooks */}
            <div className="flex items-center gap-1.5 font-semibold text-xs shrink-0">
              <span>Handcrafted with</span>
              <span className="text-red-500 animate-pulse text-sm">❤️</span>
              <span>for Indian Home Cooks</span>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
}
