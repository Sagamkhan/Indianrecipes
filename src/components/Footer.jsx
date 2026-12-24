import React, { useState } from 'react';
import { ZaaykaEmblem } from './ZaaykaLogo';
import { useLanguage } from '../context/LanguageContext';
import { subscribeEmail } from '../utils/analyticsTracker';

/**
 * Compact, policy-compliant Zaayka Footer.
 *
 * Contains ONLY the 5 required elements:
 *  1. Brand name
 *  2. One short line tagline (not a paragraph)
 *  3. Navigation links (essential links only)
 *  4. Copyright
 *  5. Language switch (English <-> Hindi)
 *
 * Removed redundant copy that duplicated the Homepage hero and About page
 * mission/story blocks, plus newsletter/popular-keyword/E-E-A-T filler.
 */
export default function Footer({ onNavigate }) {
  const { currentLang } = useLanguage();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle');

  const handleNewsletterSave = (e) => {
    e.preventDefault();
    const result = subscribeEmail(email, 'Footer');
    setStatus(result.success ? 'success' : 'error');
    if (currentLang === 'hi') {
      setMessage(result.success
        ? 'इस डिवाइस पर सेव किया गया। जब ईमेल अपडेट शुरू होंगे, हम आपको सूचित करेंगे।'
        : 'कृपया एक मान्य ईमेल पता दर्ज करें।');
    } else {
      setMessage(result.message || (result.success
        ? 'Saved on this device. We will notify you when email updates start.'
        : 'Please enter a valid email address.'));
    }
    if (result.success) setEmail('');
  };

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

  const footerLinks = [
    { label: currentLang === 'hi' ? 'ज़ायका होम' : 'Zaayka Home', path: '/' },
    { label: currentLang === 'hi' ? 'सभी भारतीय रेसिपीज़' : 'All Indian Recipes', path: '/recipes' },
    { label: currentLang === 'hi' ? 'ज़ायका परिचय' : 'About Zaayka', path: '/about' },
    { label: currentLang === 'hi' ? 'कार्यप्रणाली' : 'Methodology', path: '/methodology' },
    { label: currentLang === 'hi' ? 'संपर्क सूत्र' : 'Contact Us', path: '/contact-us' },
    { label: currentLang === 'hi' ? 'गोपनीयता नीति' : 'Privacy', path: '/privacy-policy' },
    { label: currentLang === 'hi' ? 'कुकी नीति' : 'Cookies', path: '/cookie-policy' },
    { label: currentLang === 'hi' ? 'अस्वीकरण' : 'Disclaimer', path: '/disclaimer' },
    { label: currentLang === 'hi' ? 'नियम व शर्तें' : 'Terms', path: '/terms-and-conditions' }
  ];

  const languageLinks = [
    { label: 'English', path: '/' },
    { label: 'हिन्दी', path: '/hi' }
  ];

  return (
    <footer className="w-full max-w-full glass-surface border-t border-white/75 dark:border-white/10 pt-10 sm:pt-12 pb-8 px-4 sm:px-6 lg:px-8 font-sans text-neutral-700 dark:text-neutral-300 transition-colors overflow-hidden box-border below-fold-section">
      <div className="max-w-7xl mx-auto w-full space-y-8">
        {/* 1 & 2. Brand name + one short line tagline */}
        <div className="flex flex-col items-center gap-2 text-center">
          <div
            onClick={() => handleNav('/', {})}
            className="inline-flex items-center gap-3 cursor-pointer group select-none hover:scale-102 transition-transform duration-200"
            title="Zaayka — Home"
          >
            <ZaaykaEmblem className="h-10 w-10 sm:h-11 sm:w-11 object-contain drop-shadow-sm shrink-0" />
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black text-[#C2410C] dark:text-orange-400 tracking-tight font-sans leading-none">
                Zaayka
              </span>
            </div>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#9A3412] dark:text-orange-300 text-center">
            {currentLang === 'hi' ? 'लाइव रेसिपीज़। बिना अंदाज़।' : 'Live Recipes. Zero Guesswork.'}
          </p>
          <p className="text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-400 text-center max-w-2xl">
            {currentLang === 'hi'
              ? 'ज़ायका (zaayka.in) — शहरोज़ खान का स्वतंत्र भारतीय घर-खाना प्रकाशन। zaykakatadka.com या अन्य समान नाम वाली साइटों/चैनलों से कोई संबंध नहीं।'
              : 'Zaayka (zaayka.in) — independent Indian home-cooking recipes, step timers and cost guides by Shahroz Khan. Not affiliated with zaykakatadka.com or similarly named sites.'}
          </p>
        </div>

        {/* 3. Navigation links (essential only) */}
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold">
          {footerLinks.map((link) => (
            <a
              key={link.path}
              href={resolveFooterPath(link.path)}
              onClick={(e) => handleNav(link.path, e)}
              className="hover:text-[#C2410C] dark:hover:text-[#FB923C] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left block text-neutral-600 dark:text-neutral-400 font-medium py-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social & Reference external links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold">
          <a href="https://www.youtube.com/@zaaykain" target="_blank" rel="noopener noreferrer" className="hover:text-[#C2410C] transition-colors">YouTube</a>
          <a href="https://www.instagram.com/zaayka.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#C2410C] transition-colors">Instagram</a>
          <a href="https://www.pinterest.com/zaaykain/" target="_blank" rel="noopener noreferrer" className="hover:text-[#C2410C] transition-colors">Pinterest</a>
          <a href="https://www.fssai.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-[#C2410C] transition-colors">
            {currentLang === 'hi' ? 'एफएसएसएआई खाद्य सुरक्षा दिशानिर्देश' : 'FSSAI Food Safety Guidelines'}
          </a>
          <a href="https://en.wikipedia.org/wiki/Indian_cuisine" target="_blank" rel="noopener noreferrer" className="hover:text-[#C2410C] transition-colors">
            {currentLang === 'hi' ? 'भारतीय व्यंजन विश्वकोश' : 'Indian Cuisine (Wikipedia)'}
          </a>
        </div>

        {/* Email save (honest, local only) */}
        <div className="max-w-md mx-auto w-full text-center space-y-2">
          <p className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
            {currentLang === 'hi' ? 'ईमेल अपडेट (अभी केवल इस डिवाइस पर सेव)' : 'Email updates (saved on this device only)'}
          </p>
          <form onSubmit={handleNewsletterSave} className="flex gap-2 items-center justify-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={currentLang === 'hi' ? 'अपना ईमेल लिखें' : 'Enter your email'}
              className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-orange-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs"
              aria-label={currentLang === 'hi' ? 'ईमेल' : 'Email'}
            />
            <button type="submit" className="px-3 py-2 rounded-xl bg-[#C2410C] text-white text-xs font-bold cursor-pointer">
              {currentLang === 'hi' ? 'सेव करें' : 'Save'}
            </button>
          </form>
          {message && (
            <p className={`text-[11px] ${status === 'error' ? 'text-red-600' : 'text-emerald-700 dark:text-emerald-400'}`} role="status">{message}</p>
          )}
          <p className="text-[10px] text-neutral-500 dark:text-neutral-400">
            {currentLang === 'hi'
              ? 'अभी ईमेल सेवा शुरू नहीं हुई है — आपका ईमेल केवल आपके इसी डिवाइस में सुरक्षित रखा जाएगा।'
              : 'Email delivery is not active yet — your address will only be stored on this device for now.'}
          </p>
        </div>

        {/* 5. Language switch */}
        <div className="flex items-center justify-center gap-2 text-xs font-bold">
          <span className="text-neutral-500 dark:text-neutral-400">{currentLang === 'hi' ? 'भाषा:' : 'Language:'}</span>
          {languageLinks.map((langLink) => (
            <a
              key={langLink.path}
              href={resolveFooterPath(langLink.path)}
              onClick={(e) => handleNav(langLink.path, e)}
              className={`min-h-[44px] px-3 py-2 rounded-full border transition-colors inline-flex items-center cursor-pointer ${
                (currentLang === 'hi' && langLink.path === '/hi') || (currentLang !== 'hi' && langLink.path === '/')
                  ? 'bg-[#C2410C] text-white border-[#C2410C]'
                  : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border-orange-200 dark:border-neutral-700 hover:text-[#C2410C]'
              }`}
              aria-label={`Switch Zaayka language to ${langLink.label}`}
            >
              {langLink.label}
            </a>
          ))}
        </div>

        {/* 4. Copyright */}
        <div className="text-center space-y-1">
          <p className="text-xs text-neutral-600 dark:text-[#A1A1AA] font-medium">
            {currentLang === 'hi' ? '© 2026 ज़ायका। सर्वाधिकार सुरक्षित।' : '© 2026 Zaayka. All rights reserved.'}
          </p>
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
            {currentLang === 'hi' ? 'संपर्क: ' : 'Contact: '}
            <a href="mailto:hello@zaayka.in" className="hover:text-[#C2410C] underline">hello@zaayka.in</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
