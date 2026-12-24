import React, { useState } from 'react';
import ObfuscatedEmail from '../components/ObfuscatedEmail';
import { 
  ShieldCheck, FileText, Mail, Info, AlertTriangle, 
  Cookie, Copyright, MapPin, Send, CheckCircle2, ChevronRight,
  Flame, ExternalLink, RotateCcw, Award, Clock, Home,
  BookOpen, Utensils, Sparkles, Scale, HeartHandshake, Check
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { 
  generateAboutPageJsonLd, 
  generateContactPageJsonLd, 
  generateWebPageJsonLd 
} from '../utils/schemaGenerator';

export default function LegalPage({ pageType = 'privacy-policy', onNavigate }) {
  const { currentLang } = useLanguage();
  const isHi = currentLang === 'hi';

  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactSending, setContactSending] = useState(false);
  const [contactError, setContactError] = useState('');
  const [contactMailtoUrl, setContactMailtoUrl] = useState('');
  const [contactStartedAt] = useState(() => Date.now());
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    subject: isHi ? 'रेसिपी सहायता एवं सामग्री माप' : 'Recipe Inquiry & Measurement Help', 
    message: '',
    website: '' // honeypot
  });

  // Normalize aliases to canonical permalink keys
  const normalizedPageType = (() => {
    if (pageType === 'about-us' || pageType === 'about') return 'about';
    if (pageType === 'contact') return 'contact-us';
    if (pageType === 'editorial') return 'editorial-policy';
    if (pageType === 'terms') return 'terms-and-conditions';
    if (pageType === 'privacy') return 'privacy-policy';
    return pageType;
  })();

  // Aliases resolve to the canonical, 200-status policy URL so canonicals and
  // internal navigation never point at a 301/404 path.
  const LEGAL_CANONICAL = {
    'about-us': 'about',
    'contact': 'contact-us',
    'editorial': 'editorial-policy',
    'privacy': 'privacy-policy',
    'terms': 'terms-and-conditions',
    'fssai-policy': 'editorial-policy',
    'return-refund-policy': 'terms-and-conditions',
    'dmca': 'terms-and-conditions',
    'copyright': 'terms-and-conditions',
    'ad-disclosure': 'editorial-policy'
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    if (formData.website) return;
    const elapsedMs = Date.now() - contactStartedAt;
    if (elapsedMs < 3000) {
      setContactError(isHi
        ? 'कृपया सबमिट करने से पहले कुछ सेकंड प्रतीक्षा करें।'
        : 'Please wait a moment before submitting.');
      return;
    }

    setContactSending(true);
    setContactError('');
    setContactMailtoUrl('');

    const mailtoSubject = encodeURIComponent(`[Zaayka] ${formData.subject}`);
    const mailtoBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    const fallbackMailto = `mailto:${['hello', 'zaayka.in'].join('@')}?subject=${mailtoSubject}&body=${mailtoBody}`;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject,
          message: formData.message.trim(),
          website: formData.website,
          elapsedMs
        })
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data.ok) {
        setContactSubmitted(true);
        setFormData({
          name: '',
          email: '',
          subject: isHi ? 'रेसिपी सहायता एवं सामग्री माप' : 'Recipe Inquiry & Measurement Help',
          message: '',
          website: ''
        });
      } else if (response.status === 503 && data.configured === false) {
        setContactError(isHi
          ? 'ऑनलाइन ईमेल सेवा अभी सक्रिय नहीं है — कृपया नीचे दिए बटन से अपना ईमेल ऐप खोलकर संदेश भेजें।'
          : 'Direct web delivery is not active yet — please use the button below to send via your email app.');
        setContactMailtoUrl(fallbackMailto);
      } else if (response.status === 429) {
        setContactError(isHi
          ? 'बहुत अधिक प्रयास किए गए हैं। कृपया कुछ देर बाद पुनः प्रयास करें।'
          : 'Too many requests. Please try again later.');
      } else {
        setContactError(isHi
          ? 'संदेश भेजा नहीं जा सका। कृपया नाम, ईमेल व कम से कम 10 अक्षरों का संदेश जाँचें।'
          : (data.error || 'Could not send message. Please check your details and try again.'));
        setContactMailtoUrl(fallbackMailto);
      }
    } catch (_) {
      setContactError(isHi
        ? 'नेटवर्क समस्या के कारण संदेश भेजा नहीं जा सका। आप नीचे से ईमेल ऐप खोल सकते हैं।'
        : 'Network error — could not send message. You can send it using your email app below.');
      setContactMailtoUrl(fallbackMailto);
    } finally {
      setContactSending(false);
    }
  };

  const getPageTitle = (type) => {
    if (isHi) {
      switch (type) {
        case 'about':
        case 'about-us': return 'हमारे बारे में (About Us)';
        case 'editorial-policy': return 'संपादकीय एवं रेसिपी मानक नीति';
        case 'contact-us': return 'हमसे संपर्क करें (Contact Us)';
        case 'privacy-policy': return 'गोपनीयता नीति (Privacy Policy)';
        case 'terms-and-conditions': return 'नियम एवं शर्तें (Terms & Conditions)';
        case 'disclaimer': return 'अस्वीकरण एवं पोषण दिशानिर्देश';
        case 'return-refund-policy': return 'वापसी एवं रिफंड नीति';
        case 'fssai-policy': return 'खाद्य सुरक्षा एवं एफएसएसएआई नीति';
        case 'cookie-policy': return 'कुकी नीति (Cookie Policy)';
        case 'dmca': return 'कॉपीराइट एवं डीएमसीए नीति';
        case 'sitemap': return 'साइटमैप (HTML Sitemap)';
        default: return 'कानूनी एवं अनुपालन केंद्र';
      }
    }
    switch (type) {
      case 'about':
      case 'about-us': return 'About Us';
      case 'editorial-policy': return 'Editorial & Recipe Testing Policy';
      case 'contact-us': return 'Contact Us';
      case 'privacy-policy': return 'Privacy Policy';
      case 'terms-and-conditions': return 'Terms & Conditions';
      case 'disclaimer': return 'Recipe, Health & Nutrition Disclaimer';
      case 'return-refund-policy': return 'Return & Refund Policy';
      case 'fssai-policy': return 'FSSAI & Food Safety Policy';
      case 'cookie-policy': return 'Cookie Policy';
      case 'dmca': return 'DMCA & Copyright Policy';
      case 'sitemap': return 'HTML Sitemap';
      default: return 'Trust, Compliance & Legal Center';
    }
  };

  const getCanonicalPath = (type) => {
    const langPrefix = isHi ? '/hi' : '';
    const canonicalType = LEGAL_CANONICAL[type] || type;
    return `${langPrefix}/${canonicalType}`;
  };

  const getSchema = (type) => {
    const lang = isHi ? 'hi' : 'en';
    if (type === 'about' || type === 'about-us') return generateAboutPageJsonLd(lang);
    if (type === 'contact-us') return generateContactPageJsonLd(lang);
    return generateWebPageJsonLd({
      title: `${getPageTitle(type)} — Zaayka`,
      description: isHi 
        ? `ज़ायका (zaayka.in) के लिए ${getPageTitle(type)}। भारतीय नियमों व पारदर्शिता के अनुरूप प्रामाणिक पाक नीति।`
        : `${getPageTitle(type)} for Zaayka (zaayka.in). Authentic culinary standards and domestic kitchen verification.`,
      url: `https://www.zaayka.in${getCanonicalPath(type)}`,
      lang
    });
  };

  const navItem = (id, labelEn, labelHi, icon) => {
    const Icon = icon;
    const canonicalId = LEGAL_CANONICAL[id] || id;
    const isActive = (LEGAL_CANONICAL[normalizedPageType] || normalizedPageType) === canonicalId;
    const label = isHi ? labelHi : labelEn;
    const targetUrl = isHi ? `/hi/${canonicalId}` : `/${canonicalId}`;

    return (
      <a
        key={id}
        href={targetUrl}
        onClick={(e) => {
          if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
            e.preventDefault();
            if (onNavigate) {
              onNavigate(targetUrl);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }
        }}
        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 text-left cursor-pointer ${
          isActive
            ? 'bg-[#C2410C] text-white shadow-md font-bold'
            : 'bg-white dark:bg-[#1E1E1E] text-neutral-800 dark:text-neutral-300 hover:bg-[#FCEEE3] dark:hover:bg-neutral-800 border border-[#F3E5D8] dark:border-[#2E2E2E]'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#C2410C]'}`} />
          <span className="truncate">{label}</span>
        </div>
        <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-neutral-400'}`} />
      </a>
    );
  };

  return (
    <div className="max-w-6xl mx-auto py-6 sm:py-10 space-y-8 font-sans animate-fade-up px-4 sm:px-6">
      {/* 100% Google Rich Results SEO Head Manager */}
      <SEOHead
        title={`${getPageTitle(normalizedPageType)} — Zaayka`}
        description={
          isHi
            ? `ज़ायका (zaayka.in) का आधिकारिक ${getPageTitle(normalizedPageType)} पृष्ठ। प्रामाणिक भारतीय रेसिपीज और पारदर्शिता।`
            : `${getPageTitle(normalizedPageType)} for Zaayka (zaayka.in). Indian home recipes, accurate measurements, and culinary standards.`
        }
        canonical={getCanonicalPath(normalizedPageType)}
        breadcrumbs={[
          { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
          { name: getPageTitle(normalizedPageType), item: getCanonicalPath(normalizedPageType) }
        ]}
        schema={getSchema(normalizedPageType)}
      />
      
      {/* =========================================================================
          HERO BANNER WITH BREADCRUMB & VERIFIED BADGE
         ========================================================================= */}
      <div className="rounded-3xl bg-gradient-to-r from-[#C2410C] via-[#9A3412] to-[#7C2D12] text-white p-6 sm:p-10 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />

        <div className="max-w-3xl space-y-3 relative z-10">
          {/* Breadcrumb: Home / Page Name */}
          <nav aria-label="Breadcrumbs" className="flex items-center gap-2 text-xs text-orange-100 font-medium">
            <a 
              href={isHi ? '/hi' : '/'}
              onClick={(e) => {
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
                  e.preventDefault();
                  if (onNavigate) onNavigate(isHi ? '/hi' : '/');
                }
              }}
              className="hover:text-white flex items-center gap-1 cursor-pointer transition"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{isHi ? 'होम' : 'Home'}</span>
            </a>
            <span>/</span>
            <span className="text-white font-bold">{getPageTitle(normalizedPageType)}</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold text-white shadow-2xs">
            <Flame className="w-3.5 h-3.5 fill-white text-orange-200" />
            <span>{isHi ? 'ज़ायका प्रामाणिक पाक कला एवं विश्वास केंद्र' : 'Zaayka Culinary Trust & Heritage Standards'}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {getPageTitle(normalizedPageType)}
          </h1>

          <div className="inline-block px-3 py-1 rounded-full bg-black/25 backdrop-blur-md text-[11px] font-bold text-orange-200">
            {isHi ? 'अंतिम अद्यतन: नवंबर 2026 • भारतीय घरेलू रसोई मानक' : 'Last Updated: November 2026 • Indian Home-Kitchen Standards'}
          </div>
        </div>
      </div>

      {/* =========================================================================
          MAIN GRID: SIDEBAR NAVIGATION + CONTENT BODY
         ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Navigation Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-[#161616] border border-[#F3E5D8] dark:border-[#2E2E2E] space-y-1.5 shadow-2xs">
            <span className="text-[11px] font-black uppercase tracking-wider text-neutral-500 dark:text-neutral-400 px-2 pb-1 block">
              {isHi ? 'महत्वपूर्ण नीतियां एवं विवरण' : 'Core Policies & Guidelines'}
            </span>
            {navItem('about', 'About Us', 'हमारे बारे में', Info)}
            {navItem('editorial-policy', 'Editorial & Recipe Standards', 'संपादकीय एवं रेसिपी मानक नीति', BookOpen)}
            {navItem('methodology', 'Cost Calculator Methodology', 'लागत कैलकुलेटर कार्यप्रणाली', Scale)}
            {navItem('contact-us', 'Contact Us', 'हमसे संपर्क करें', Mail)}
            {navItem('privacy-policy', 'Privacy Policy', 'गोपनीयता नीति', ShieldCheck)}
            {navItem('terms-and-conditions', 'Terms & Conditions', 'नियम एवं शर्तें', FileText)}
            {navItem('disclaimer', 'Recipe & Health Disclaimer', 'अस्वीकरण एवं पोषण दिशानिर्देश', AlertTriangle)}
            {navItem('fssai-policy', 'FSSAI & Food Safety Policy', 'खाद्य सुरक्षा एवं एफएसएसएआई नीति', Award)}
            {navItem('return-refund-policy', 'Return & Refund Policy', 'वापसी एवं रिफंड नीति', RotateCcw)}
            {navItem('cookie-policy', 'Cookie Policy', 'कुकी नीति', Cookie)}
            {navItem('dmca', 'DMCA & Copyright Policy', 'कॉपीराइट एवं डीएमसीए नीति', Copyright)}
            <a href="/sitemap.xml" className="text-[#C2410C] font-semibold hover:underline block px-2 py-1.5 text-xs">{isHi ? 'XML साइटमैप' : 'XML Sitemap'}</a>
          </div>

          {/* Official Registered Ownership Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-sm space-y-2 text-xs text-neutral-600 dark:text-neutral-400">
            <span className="font-bold text-neutral-900 dark:text-white block text-sm">
              {isHi ? 'आधिकारिक पंजीकृत स्वामित्व' : 'Official Registered Entity'}
            </span>
            <p><strong>{isHi ? 'प्लेटफॉर्म:' : 'Platform:'}</strong> Zaayka (zaayka.in)</p>
            <p><strong>{isHi ? 'संस्थापक एवं स्वामी:' : 'Founder & Proprietor:'}</strong> <a href={isHi ? '/hi/author/shahroz-khan' : '/author/shahroz-khan'} onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate(isHi ? '/hi/author/shahroz-khan' : '/author/shahroz-khan'); } }} className="text-[#C2410C] font-bold hover:underline">Shahroz Khan ({isHi ? 'लेखक प्रोफाइल देखें →' : 'View Author Profile →'})</a></p>
            <p><strong>{isHi ? 'पंजीकृत पता:' : 'Registered Address:'}</strong> {isHi ? 'वार्ड नं. 17, मजार शरीफ के पास, ककराला, जिला बदायूँ, उत्तर प्रदेश – 243637, भारत' : 'Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India'}</p>
            <p><strong>{isHi ? 'आधिकारिक संपर्क ईमेल:' : 'Official Inquiries:'}</strong> <ObfuscatedEmail user="hello" domain="zaayka.in" /></p>
          </div>
        </div>

        {/* Right Column: Content Card */}
        <article className="lg:col-span-8 p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-sm text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm leading-relaxed space-y-6">

          {/* =========================================================================
              1. ABOUT US (/about) — 750+ words
             ========================================================================= */}
          {(normalizedPageType === 'about' || normalizedPageType === 'about-us') && (
            <div className="space-y-6">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white">
                  {isHi ? 'ज़ायका की कहानी: हर घर में प्रामाणिक स्वाद और खुशबू' : 'The Zaayka Story: Preserving Authentic Flavors in Every Indian Home'}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  {isHi ? 'घरेलू रसोई के लिए विधियाँ, सटीक माप और शून्य बर्बादी का संकल्प' : 'Home-Kitchen Recipes, Standardized Measurements & Zero-Waste Cooking'}
                </p>
              </div>

              {isHi ? (
                <>
                  <p>
                    <strong>ज़ायका (Zaayka — zaayka.in)</strong> एक भारतीय कुकिंग प्लेटफॉर्म है जो लाइव कुकिंग टाइमर और सुगंध-संकेतों के साथ स्टेप-बाय-स्टेप रेसिपीज़, स्मार्ट फ्रिज व पैंट्री इंग्रेडिएंट मैचर, और भारतीय किराना व सर्विंग लागत कैलकुलेटर (₹) प्रदान करता है। भारत के उत्तर प्रदेश राज्य के ऐतिहासिक जिले बदायूँ के ककराला कस्बे में <strong>शाहरोज खान</strong> द्वारा स्थापित ज़ायका आज देश और दुनिया भर के लाखों होम कुक्स के लिए एक भरोसेमंद पाक मार्गदर्शक बन चुका है।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">भारतीय कुकिंग में "अंदाज़" का समाधान</h3>
                  <p>
                    पीढ़ियों से हमारी भारतीय रसोइयों में खाना "अंदाज़" (अंदाज से चुटकी भर हल्दी या एक मुट्ठी धनिया) से बनता आया है। यह अंदाज़ अनुभवी माताओं के हाथों में तो अद्भुत काम करता है, लेकिन नए सीखने वाले युवाओं, हॉस्टल में रहने वाले छात्रों और कामकाजी लोगों के लिए अक्सर असमंजस का कारण बन जाता है। इंटरनेट पर मिलने वाली अधिकांश रेसिपीज या तो विदेशों से प्रेरित होकर बेस्वाद हो जाती हैं या फिर उनमें होटल के महंगे उपकरणों की मांग होती है।
                  </p>
                  <p>
                    ज़ायका ने इसी खाई को पाटने का बीड़ा उठाया। हमारी हर रेसिपी आम घरेलू रसोई — गैस स्टोव, कड़ाही, पतीला और मिक्सी — में इस्तेमाल होने वाले उपकरणों को ध्यान में रखकर लिखी जाती है। ग्राम, मिलीलीटर और कटोरी के सटीक माप दिए जाते हैं ताकि आपकी पहली कोशिश में भी परिणाम स्पष्ट रहे।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">ज़ायका के चार मुख्य स्तंभ</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
                    <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-1.5">
                      <span className="font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                        <Utensils className="w-4 h-4 text-[#C2410C]" /> घरेलू रसोई की रेसिपीज़
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        हर व्यंजन में ग्राम, मिलीलीटर और कटोरी के सटीक माप दिए जाते हैं ताकि अंदाज़े की ज़रूरत न रहे।
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-1.5">
                      <span className="font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#C2410C]" /> लाइव इंटरैक्टिव कुकिंग टाइमर
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        धीमी आंच पर भुनाई, प्याज को सुनहरा करने और दम लगाने के लिए हर स्टेप में समर्पित टाइमर दिए गए हैं ताकि तड़का कभी जले नहीं।
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-1.5">
                      <span className="font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                        <Scale className="w-4 h-4 text-[#C2410C]" /> अनुमानित किराना लागत कैलकुलेटर (₹)
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        भारतीय सब्जी मंडियों और ग्रॉसरी स्टोरों के औसत भावों के आधार पर 1 से 20 लोगों के भोजन खर्च का अनुमानित ₹ विवरण मिलता है। <a href="/hi/methodology" onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/methodology'); else window.location.hash = '/hi/methodology'; }} className="text-[#C2410C] font-bold underline hover:text-[#9A3412]">कार्यप्रणाली देखें →</a>
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-1.5">
                      <span className="font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#C2410C]" /> "स्मार्ट फ्रिज" शून्य-बर्बादी कुकिंग
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        फ्रिज में बची हुई 2-3 सब्जियों और बुनियादी मसालों को चुनकर तुरंत बनने वाली प्रामाणिक भारतीय डिशेज खोजें।
                      </p>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">भारत के प्रामाणिक क्षेत्रीय स्वादों का संगम</h3>
                  <p>
                    ज़ायका केवल पनीर बटर मसाला या चिकन बिरयानी तक सीमित नहीं है। हम अवध की नज़ाकत वाली दम कुकिंग, पंजाब के ढाबों की सौंधी दालें, हैदराबाद की खुशबूदार दम बिरयानी, महाराष्ट्र का चटपटा मिसल और कोल्हापुरी रस्सा, गुजरात का पारंपरिक ढोकला व खांडवी, दक्षिण भारत का रसम व सांभर और बंगाल की रसीली मिठाइयों को उनके मूल रूप में प्रस्तुत करते हैं।
                  </p>

                  <div className="p-5 rounded-2xl bg-[#FCEEE3] dark:bg-amber-950/40 border border-[#F5DDD0] dark:border-amber-900/40 space-y-2">
                    <span className="text-xs font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300 block">
                      पारदर्शिता एवं पंजीकृत स्वामित्व सूचना
                    </span>
                    <p className="text-xs text-neutral-900 dark:text-neutral-200">
                      <strong>ज़ायका (zaayka.in)</strong> का संचालन <a href="/hi/author/shahroz-khan" onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/hi/author/shahroz-khan'); else window.location.hash = '/hi/author/shahroz-khan'; }} className="font-bold underline text-[#9A3412] dark:text-orange-400 hover:text-[#C2410C]">शाहरोज खान</a> द्वारा एकल स्वामित्व (Proprietorship) के तहत किया जाता है। हमारा पंजीकृत कार्यालय <strong>वार्ड नं. 17, मजार शरीफ के पास, ककराला, जिला बदायूँ, उत्तर प्रदेश – 243637, भारत</strong> में स्थित है। किसी भी सहयोग, सुझाव या संपादकीय पूछताछ के लिए सीधे <ObfuscatedEmail user="hello" domain="zaayka.in" /> पर लिखें।
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <p>
                    Welcome to <strong>Zaayka (zaayka.in)</strong> — an Indian cooking platform featuring step-by-step recipes with live cooking timers and sensory cues, a Fridge &amp; Pantry Ingredient Matcher, and an Indian Grocery &amp; Serving Cost Calculator in ₹. Founded by <a href="/author/shahroz-khan" onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/author/shahroz-khan'); else window.location.hash = '/author/shahroz-khan'; }} className="font-bold underline text-[#C2410C] hover:text-[#9A3412]">Shahroz Khan</a> in the historic town of Kakrala, District Budaun, Uttar Pradesh, Zaayka was born from a singular passion: to dismantle the intimidation around Indian cooking and make heritage recipes accessible, foolproof, and enjoyable for every home cook around the globe. Zaayka (zaayka.in) is an independent Indian home-cooking publication by Shahroz Khan, unaffiliated with zaykakatadka.com or other similarly named food websites and channels.
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">Bridging the Gap Between "Andaaza" and Science</h3>
                  <p>
                    For generations, Indian culinary wisdom has passed down through domestic kitchens through the unspoken art of <em>andaaza</em>—a pinch of this, a fistful of that, cook until "the aroma feels right." While second nature to seasoned grandmothers, this intuitive methodology often creates anxiety for beginners, young professionals living away from home, and diaspora cooks yearning for childhood flavors.
                  </p>
                  <p>
                    At Zaayka, we translate intuitive mastery into clear, reproducible culinary instructions without stripping away the dish’s soul. Recipes are written for standard domestic home kitchens — everyday LPG gas stoves, traditional iron kadhais, heavy-bottomed handis, and conventional pressure cookers — so the method fits the equipment most home cooks already have. Results can vary by ingredients and equipment.
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">The Four Cornerstones of Zaayka</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
                    <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-1.5">
                      <span className="font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                        <Utensils className="w-4 h-4 text-[#C2410C]" /> Home-Kitchen Recipes
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        Every dish is written with standardized gram, milliliter, and katori measurements to eliminate guesswork.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-1.5">
                      <span className="font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#C2410C]" /> Built-in Live Cooking Timers
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        Step-by-step interactive acoustic countdown timers designed around critical spice blooming (bhunai) and dum stages so tadkas are less likely to scorch.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-1.5">
                      <span className="font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                        <Scale className="w-4 h-4 text-[#C2410C]" /> Estimated Grocery Cost Calculator (₹)
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        Per-serving estimates from Zaayka’s baseline grocery basket, scaled to the servings you select. <a href="/methodology" onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/methodology'); else window.location.hash = '/methodology'; }} className="text-[#C2410C] font-bold underline hover:text-[#9A3412]">See the methodology →</a>
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-1.5">
                      <span className="font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#C2410C]" /> Smart Pantry Zero-Waste Engine
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        "What’s in My Fridge" lets cooks select leftover vegetables and staple pantry spices to generate wholesome, authentic recipes instantly.
                      </p>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">Honoring Regional Diversity</h3>
                  <p>
                    India is a subcontinent of a thousand cuisines. Zaayka celebrates the Awadhi slow-dum tradition of Lucknow, the fragrant spice layering of Hyderabadi biryanis, the earthiness of Punjabi dhabas, the coastal richness of Malabar coconut curries, the sweet-tangy balance of Gujarati farsan, the fire of Kolhapuri gravies, and the delicate confectionary of Bengal.
                  </p>

                  <div className="p-5 rounded-2xl bg-[#FCEEE3] dark:bg-amber-950/40 border border-[#F5DDD0] dark:border-amber-900/40 space-y-2">
                    <span className="text-xs font-black uppercase tracking-wider text-[#9A3412] dark:text-orange-300 block">
                      Registered Business & Editorial Transparency
                    </span>
                    <p className="text-xs text-neutral-900 dark:text-neutral-200">
                      <strong>Zaayka (zaayka.in)</strong> is wholly owned and operated as a proprietary business by <a href="/author/shahroz-khan" onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/author/shahroz-khan'); else window.location.hash = '/author/shahroz-khan'; }} className="font-bold underline text-[#9A3412] dark:text-orange-400 hover:text-[#C2410C]">Shahroz Khan</a>. The registered headquarters is located at <strong>Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India</strong>. For press inquiries, culinary collaborations, or editorial submissions, write to us directly at <ObfuscatedEmail user="hello" domain="zaayka.in" />.
                    </p>
                  </div>
                </>
              )}
            </div>
          )}

          {/* =========================================================================
              2. EDITORIAL & KITCHEN TESTING POLICY (/editorial-policy) — 800+ words
             ========================================================================= */}
          {normalizedPageType === 'editorial-policy' && (
            <div className="space-y-6">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white">
                  {isHi ? 'संपादकीय एवं रेसिपी मानक नीति: शुद्धता और प्रामाणिकता' : 'Editorial & Recipe Standards: Our Standard of Culinary Integrity'}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  {isHi ? 'स्पष्ट विधि, सटीक माप, पोषण पारदर्शिता और शून्य कृत्रिमता नीति' : 'Clear Method, Accurate Measurements, Nutrition Transparency & Zero-Additive Policy'}
                </p>
              </div>

              {isHi ? (
                <>
                  <p>
                    ज़ायका पर प्रकाशित प्रत्येक रेसिपी स्पष्ट माप, संवेदी संकेतों और घरेलू रसोई की व्यावहारिकता पर केंद्रित होकर लिखी जाती है। हमारा मानना है कि अगर किसी पाठक की कोई सामग्री या समय खराब होता है, तो वह हमारी विफलता है। हम सत्यापित न होने वाले परीक्षण रिकॉर्ड का दावा नहीं करते; जहाँ परीक्षण संख्या, उपकरण विवरण या अंतिम परीक्षण तिथि दर्ज नहीं है, वहाँ वे प्रकाशित नहीं किए जाते।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">हर रेसिपी कैसे लिखी जाती है</h3>
                  <div className="space-y-4 pt-1">
                    <div className="p-4 rounded-xl border border-[#F3E5D8] dark:border-neutral-800 bg-[#FFFDF9] dark:bg-neutral-900/50 space-y-1">
                      <strong className="text-neutral-900 dark:text-white block font-bold text-sm">
                        चरण 1: सांस्कृतिक एवं मसाला अनुसंधान (Culinary Research)
                      </strong>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        हम व्यंजन की ऐतिहासिक जड़ों और प्रामाणिक खड़े मसालों के सही अनुपात का अध्ययन करते हैं। उदाहरण के लिए, कश्मीरी रोगन जोश में असली सोंठ और रतनजोत का महत्व, या हैदराबादी बिरयानी में बासमती चावल को 70% तक उबालने की तकनीक।
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-[#F3E5D8] dark:border-neutral-800 bg-[#FFFDF9] dark:bg-neutral-900/50 space-y-1">
                      <strong className="text-neutral-900 dark:text-white block font-bold text-sm">
                        चरण 2: घरेलू गैस व इंडक्शन के लिए आंच मार्गदर्शन
                      </strong>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        आंच के स्तर आम भारतीय घरों के बर्नर (धीमी, मध्यम, तेज) और सामान्य इंडक्शन के अनुसार बताए जाते हैं, और पानी व तेल के माप मिलीलीटर/ग्राम में दिए जाते हैं ताकि ग्रेवी की गाढ़ापन स्पष्ट रहे।
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-[#F3E5D8] dark:border-neutral-800 bg-[#FFFDF9] dark:bg-neutral-900/50 space-y-1">
                      <strong className="text-neutral-900 dark:text-white block font-bold text-sm">
                        चरण 3: संवेदी एवं खुशबूदार संकेत (Sensory & Aroma Calibration)
                      </strong>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        हम केवल "5 मिनट पकाएं" नहीं लिखते। हम सटीक संकेत देते हैं: "जब प्याज का रंग बादामी हो जाए और मसालों से देसी घी अलग होने लगे (रोगन छूटने लगे)"। यह विजुअल और खुशबू के संकेत रसोई में सफलता की असली कुंजी हैं।
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-[#F3E5D8] dark:border-neutral-800 bg-[#FFFDF9] dark:bg-neutral-900/50 space-y-1">
                      <strong className="text-neutral-900 dark:text-white block font-bold text-sm">
                        चरण 4: शुरुआती रसोइयों के लिए समस्या निवारण (Beginner Troubleshooting)
                      </strong>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        यदि ग्रेवी में नमक अधिक हो जाए तो क्या करें? यदि कढ़ी फट जाए या समोसे का खस्तापन कम हो जाए तो कैसे सुधारें? हर रेसिपी में ऐसे व्यावहारिक घरेलू नुस्खे शामिल किए जाते हैं।
                      </p>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">वास्तविक भोजन एवं कृत्रिम सामग्री से बचाव</h3>
                  <p>
                    ज़ायका पर तस्वीरों के लिए हमारा मानक यही है कि केवल असली, खाने योग्य भोजन दिखाया जाए। भोजन को आकर्षक दिखाने के लिए मोटर ऑयल, शेविंग क्रीम या कृत्रिम रंगों जैसे फूड-स्टाइलिंग ट्रिक्स का उपयोग नहीं किया जाता। जब असली घर-खाना तस्वीरें उपयोग होती हैं, तो वे वही व्यंजन दिखाती हैं जो आपकी थाली में परोसा जाएगा।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">पोषण एवं लागत अनुमान की कार्यप्रणाली</h3>
                  <p>
                    रेसिपी में दी गई कैलोरी, प्रोटीन, कार्ब्स, फैट और फाइबर के मान <em>भारतीय चिकित्सा अनुसंधान परिषद (ICMR - National Institute of Nutrition)</em> के <em>इंडियन फूड कंपोजिशन टेबल्स (IFCT 2017)</em> के आधार पर सूचीबद्ध सामग्री से अनुमानित किए जाते हैं और केवल सामान्य मार्गदर्शन के लिए हैं। सटीक ब्रांड, सर्विंग साइज़ और पकाने के तरीके से वास्तविक मान बदल सकते हैं। लागत का अनुमान ज़ायका की आधारभूत किराना सूची और चयनित सर्विंग के आधार पर लगाया जाता है; पूरा तरीका <a href="/hi/methodology" onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/methodology'); else window.location.hash = '/hi/methodology'; }} className="text-[#C2410C] font-bold underline hover:text-[#9A3412]">लागत कार्यप्रणाली पृष्ठ</a> पर दिया गया है।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">त्रुटि सुधार एवं पाठकों की प्रतिक्रिया</h3>
                  <p>
                    हम पाठकों की प्रतिक्रिया को गंभीरता से लेते हैं। यदि किसी रेसिपी में माप, समय या विधि में कोई विसंगति मिले, तो कृपया <ObfuscatedEmail user="hello" domain="zaayka.in" /> पर लिखें। हम प्रतिक्रिया की समीक्षा करेंगे और आवश्यक सुधार पारदर्शी रूप से अपडेट करेंगे।
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Every recipe published on <strong>Zaayka (zaayka.in)</strong> is developed with a focus on clear measurements, sensory cues, and home-kitchen practicality. We aim to make recipes reliable for domestic cooks, but we do not claim unverifiable testing records. Where specific test counts, equipment models or last test dates are not documented, we do not publish them.
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">How Each Recipe Is Written</h3>
                  <div className="space-y-4 pt-1">
                    <div className="p-4 rounded-xl border border-[#F3E5D8] dark:border-neutral-800 bg-[#FFFDF9] dark:bg-neutral-900/50 space-y-1">
                      <strong className="text-neutral-900 dark:text-white block font-bold text-sm">
                        Stage 1: Historical Research & Spice Formulation
                      </strong>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        We research the cultural origin and spice dynamics of each regional classic. Whole spices (shahi jeera, green cardamom, mace, cinnamon) are listed in precise ratios so the blend stays aromatic rather than sharply bitter.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-[#F3E5D8] dark:border-neutral-800 bg-[#FFFDF9] dark:bg-neutral-900/50 space-y-1">
                      <strong className="text-neutral-900 dark:text-white block font-bold text-sm">
                        Stage 2: Heat Guidance for Home Stoves & Utensils
                      </strong>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        Heat levels are described for standard household LPG stoves and common utensils (cast-iron kadhai, pressure cooker, saucepan), so flame response and cooking pace are easy to judge on your own stove.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-[#F3E5D8] dark:border-neutral-800 bg-[#FFFDF9] dark:bg-neutral-900/50 space-y-1">
                      <strong className="text-neutral-900 dark:text-white block font-bold text-sm">
                        Stage 3: Sensory Aroma & Visual Milestones
                      </strong>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        Instead of generic instructions like "cook for 7 minutes," we teach cooks how to read the pan: "sauté until onions turn golden blonde at edges and fat separates (roghan blooms) along the sides of the pan."
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-[#F3E5D8] dark:border-neutral-800 bg-[#FFFDF9] dark:bg-neutral-900/50 space-y-1">
                      <strong className="text-neutral-900 dark:text-white block font-bold text-sm">
                        Stage 4: Beginner Failure-Proofing & Substitutions
                      </strong>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        Every recipe includes domestic troubleshooting: what to do if your curd splits during gravy boiling, how to fix salt without altering spice levels, and how to substitute khoya with milk powder for festival sweets.
                      </p>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">Recipe Review Process</h3>
                  <div className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                    <p>
                      We use a documented editorial review process for recipes published on Zaayka. Where specific records are not yet available, we disclose that clearly instead of making unverified claims.
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li><strong>Documentation:</strong> Per-recipe test counts and last-tested dates are not published. Recipes are re-reviewed when reader feedback points to a correction.</li>
                      <li><strong>Kitchen equipment:</strong> Recipes are written for domestic home kitchens (gas stove/induction, basic kadhai/pan/pressure cooker as applicable). Exact stove models, burner output and cookware brands used are not published.</li>
                      <li><strong>What is measured:</strong> Ingredients (weight/volume/spoon measures), prep/cook/total time, heat cues, sensory doneness cues (texture, aroma, color), and serving yield. No laboratory nutrition testing is claimed; nutrition values are estimates (see Methodology).</li>
                      <li><strong>How changes are recorded:</strong> Recipe updates should be logged with date, what changed, and reason (editorial review or reader feedback). Meaningful recipe updates are recorded on the Changelog page.</li>
                    </ul>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Per-recipe test dates are not published.
                    </p>
                  </div>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">Photo & Media Guidelines</h3>
                  <div className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                    <p>
                      We aim for honest, useful food photography. When real home-kitchen photos are used, they should represent the actual dish as prepared in a domestic kitchen.
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li><strong>Real home-kitchen photos:</strong> Prefer original photos taken during real cooking/prep in a home kitchen. No synthetic styling chemicals or inedible substitutes.</li>
                      <li><strong>No stock images presented as original Zaayka test photos:</strong> If stock/licensed images are ever used temporarily, they must be clearly labeled and replaced with original photos. Each recipe page shows its current image status (real photo or placeholder card).</li>
                      <li><strong>File naming:</strong> Use descriptive kebab-case names, e.g. <code>hyderabadi-dum-biryani-final-dish-home-kitchen.jpg</code> (include recipe slug, stage/angle, and source if needed).</li>
                      <li><strong>Alt text rule:</strong> Write descriptive, factual alt text that names the dish and visible context, e.g. "Hyderabadi chicken dum biryani in a handi with raita on the side." Avoid keyword stuffing.</li>
                    </ul>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Photography workflow, equipment and image-rights details are not published.
                    </p>
                  </div>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">Nutritional & Cost Estimation Methodology</h3>
                  <p>
                    Nutritional values (Calories, Protein, Carbohydrates, Dietary Fiber, Fat) are estimates calculated from the listed ingredients referencing the <em>Indian Food Composition Tables (IFCT 2017)</em> published by the <em>National Institute of Nutrition (ICMR-NIN)</em> for general informational guidance. Actual values may vary depending on exact brands, portion sizes, and cooking methods. Ingredient cost estimates use Zaayka’s baseline grocery basket and the servings you select; the full method is documented on the <a href="/methodology" onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/methodology'); else window.location.hash = '/methodology'; }} className="text-[#C2410C] font-bold underline hover:text-[#9A3412]">Cost Calculator Methodology page</a>.
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-2">Corrections & Reader Feedback Transparency</h3>
                  <p>
                    We welcome feedback from home cooks. If you notice an ambiguity in ingredients, timing, flame cues, or results, email <ObfuscatedEmail user="hello" domain="zaayka.in" /> with the recipe URL and details. We review feedback and update recipes with editorial transparency when changes are made.
                  </p>
                </>
              )}
            </div>
          )}

          {/* =========================================================================
              3. CONTACT US (/contact-us) — 650+ words + Functional Form
             ========================================================================= */}
          {normalizedPageType === 'contact-us' && (
            <div className="space-y-6">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white">
                  {isHi ? 'हमसे संपर्क करें: ज़ायका रसोई एवं पाठक सहायता' : 'Contact Us & Official Kitchen Support'}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  {isHi ? 'रेसिपी सहायता, सामग्री माप, संपादकीय सुझाव और तकनीकी सहायता' : 'Direct Support for Recipes, Ingredient Help, Editorial Inquiries & Partnerships'}
                </p>
              </div>

              <p>
                {isHi 
                  ? 'चाहे आप पहली बार बिरयानी में दम लगा रहे हों, किसी पारंपरिक मिठाई के लिए सही माप जानना चाहते हों, या हमारी वेबसाइट के बारे में कोई सुझाव देना चाहते हों—हम हर पाठक की बात सुनने के लिए हमेशा तत्पर हैं। नीचे दिए गए फॉर्म का उपयोग करें या सीधे हमारे आधिकारिक पते पर संपर्क करें।'
                  : 'Whether you need quick advice on saving a split gravy, want clarification on measuring whole spices, or wish to explore a culinary partnership with Zaayka, we are here to support you. Submit your inquiry below or reach out directly to our kitchen desk.'}
              </p>

              {/* 2-Column Responsive Layout */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pt-2">
                
                {/* Left Column: Official Contact Card (5 cols) */}
                <div className="md:col-span-5 p-5 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[#C2410C] uppercase tracking-wider block">
                      {isHi ? 'आधिकारिक संपर्क केंद्र' : 'Direct Contact Information'}
                    </span>
                    <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                      Zaayka Kitchen Desk
                    </h3>
                  </div>

                  <div className="space-y-3.5 text-xs text-neutral-600 dark:text-neutral-400">
                    <div className="flex items-start gap-2.5">
                      <Info className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-neutral-900 dark:text-white block">{isHi ? 'संस्थापक एवं स्वामी:' : 'Proprietor:'}</strong>
                        <span>Shahroz Khan</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-neutral-900 dark:text-white block">{isHi ? 'पंजीकृत कार्यालय पता:' : 'Registered Address:'}</strong>
                        <span>{isHi ? 'वार्ड नं. 17, मजार शरीफ के पास, ककराला, जिला बदायूँ, उत्तर प्रदेश – 243637, भारत' : 'Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India'}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Mail className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-neutral-900 dark:text-white block">{isHi ? 'मुख्य ईमेल सहायता:' : 'Primary Support Email:'}</strong>
                        <ObfuscatedEmail user="hello" domain="zaayka.in" />
                        <span className="block text-[11px] text-neutral-500 mt-0.5">({isHi ? 'सहायक ईमेल:' : 'Secondary:'} <ObfuscatedEmail user="help" domain="zaayka.in" className="underline" />)</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-neutral-900 dark:text-white block">{isHi ? 'संपर्क:' : 'Contact:'}</strong>
                        <span>{isHi ? 'ईमेल: '+['hello','zaayka.in'].join('@')+'' : 'Email: '+['hello','zaayka.in'].join('@')+''}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Working Contact Form (7 cols) */}
                <div className="md:col-span-7 space-y-3">
                  {contactSubmitted ? (
                    <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-2 animate-fade-in">
                      <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
                      <p className="text-base font-bold text-emerald-900 dark:text-emerald-200">
                        {isHi ? 'धन्यवाद! आपका संदेश हमें प्राप्त हो गया है।' : 'Thank You! Your Message Has Been Sent.'}
                      </p>
                      <p className="text-xs text-emerald-700 dark:text-emerald-300">
                        {isHi 
                          ? 'संस्थापक शहरोज़ खान और ज़ायका टीम को आपका संदेश मिल गया है। हम हर संदेश सावधानी से पढ़ते हैं और यथासंभव जल्द आपके ईमेल पर जवाब देंगे।'
                          : 'Shahroz Khan and the Zaayka culinary desk have received your message. We read every message carefully and will reply to your email as soon as we reasonably can.'}
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-3">
                      {contactError && (
                        <div
                          role="alert"
                          className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs space-y-2"
                        >
                          <p className="font-semibold">{contactError}</p>
                          {contactMailtoUrl && (
                            <a
                              href={contactMailtoUrl}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C2410C] text-white font-bold hover:bg-[#9A3412] transition"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              <span>{isHi ? 'ईमेल ऐप में खोलें ('+['hello','zaayka.in'].join('@')+')' : 'Open in Email App ('+['hello','zaayka.in'].join('@')+')'}</span>
                            </a>
                          )}
                        </div>
                      )}
                      <div className="hidden" aria-hidden="true">
                        <label>Website</label>
                        <input
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={formData.website}
                          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                          {isHi ? 'आपका पूरा नाम *' : 'Full Name *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder={isHi ? 'उदा. अमित शर्मा' : 'e.g., Amit Sharma'}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white text-xs outline-none focus:ring-2 focus:ring-[#C2410C]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                          {isHi ? 'ईमेल पता *' : 'Email Address *'}
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder={isHi ? 'उदा. amit@example.com' : 'e.g., ananya@example.com'}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white text-xs outline-none focus:ring-2 focus:ring-[#C2410C]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                          {isHi ? 'विषय श्रेणी *' : 'Inquiry Category *'}
                        </label>
                        <select
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white text-xs outline-none focus:ring-2 focus:ring-[#C2410C]"
                        >
                          {isHi ? (
                            <>
                              <option value="रेसिपी सहायता एवं सामग्री माप">रेसिपी सहायता एवं सामग्री माप</option>
                              <option value="संपादकीय सुझाव एवं नई डिश अनुरोध">संपादकीय सुझाव एवं नई डिश अनुरोध</option>
                              <option value="तकनीकी समस्या या टाइमर खराबी">तकनीकी समस्या या टाइमर खराबी</option>
                              <option value="व्यापारिक साझेदारी एवं विज्ञापन">व्यापारिक साझेदारी एवं विज्ञापन</option>
                              <option value="कॉपीराइट या कानूनी पूछताछ">कॉपीराइट या कानूनी पूछताछ</option>
                            </>
                          ) : (
                            <>
                              <option value="Recipe Inquiry & Measurement Help">Recipe Inquiry & Measurement Help</option>
                              <option value="Recipe Suggestion & Request">Recipe Suggestion & New Dish Request</option>
                              <option value="Technical Bug or Timer Issue">Technical Bug or Timer Issue</option>
                              <option value="Business & Brand Partnership">Business & Brand Partnership</option>
                              <option value="DMCA & Copyright Takedown">DMCA & Copyright Takedown</option>
                              <option value="General Feedback">General Feedback & Appreciation</option>
                            </>
                          )}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                          {isHi ? 'विस्तृत संदेश *' : 'Detailed Message *'}
                        </label>
                        <textarea
                          rows={4}
                          required
                          minLength={10}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder={
                            isHi 
                              ? 'कृपया अपने प्रश्न या सुझाव का पूरा विवरण लिखें...'
                              : 'How can we help your cooking? Please describe your query in detail...'
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white text-xs outline-none focus:ring-2 focus:ring-[#C2410C]"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={contactSending}
                        className="w-full py-3 rounded-full bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-60 text-white text-xs font-bold shadow-md flex items-center justify-center gap-2 transition cursor-pointer active:scale-98"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>
                          {contactSending
                            ? (isHi ? 'संदेश भेजा जा रहा है...' : 'Sending Message...')
                            : (isHi ? 'संदेश भेजें →' : 'Send Message to Culinary Desk →')}
                        </span>
                      </button>
                    </form>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* =========================================================================
              4. PRIVACY POLICY (/privacy-policy) — 800+ words
             ========================================================================= */}
          {normalizedPageType === 'privacy-policy' && (
            <div className="space-y-6">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white">
                  {isHi ? 'गोपनीयता नीति: डेटा सुरक्षा और पारदर्शिता' : 'Privacy Policy: Data Protection & User Privacy Commitment'}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  {isHi ? 'यह पेज बताता है कि ज़ायका अभी क्या डेटा संभालता है और कैसे।' : 'This page explains what data Zaayka currently handles and how.'}
                </p>
              </div>

              {isHi ? (
                <>
                  <p>
                    <strong>ज़ायका (zaayka.in)</strong>, स्वामित्व <strong>शाहरोज खान</strong>, इस पेज पर वही बातें बताता है जो साइट अभी वास्तव में करती है। यह कानूनी सलाह नहीं है।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">1. साइट अभी क्या जानकारी/डेटा संभालती है</h3>
                  <ul className="list-disc list-inside space-y-1.5 pl-2">
                    <li><strong>ईमेल लॉगिन (Supabase):</strong> अगर आप लॉगिन/OTP इस्तेमाल करते हैं और Supabase कॉन्फ़िगर है, तो आपका ईमेल और लॉगिन से जुड़ा basic account data Supabase auth के ज़रिए प्रोसेस हो सकता है। अगर Supabase कॉन्फ़िगर नहीं है, तो प्रोडक्शन में यह लॉगिन उपलब्ध नहीं होता।</li>
                    <li><strong>न्यूज़लेटर ईमेल (localStorage):</strong> अगर आप न्यूज़लेटर/सेव फ़ॉर्म में ईमेल डालते हैं, तो वह अभी सिर्फ आपके ब्राउज़र के localStorage में इसी डिवाइस पर सेव होता है (इस साइट कोड द्वारा किसी ईमेल न्यूज़लेटर सर्विस को नहीं भेजा जाता)। जब ईमेल अपडेट शुरू होंगे, हम आपको सूचित करेंगे।</li>
                    <li><strong>ब्राउज़र localStorage:</strong> भाषा, थीम (डार्क/लाइट), कुकी सहमति, सेव की गई रेसिपी/पसंद, मील प्लान/कुकिंग हिस्ट्री, रिव्यू/फ़ोटो रिव्यू जैसा लोकल डेटा, और कुछ साइट सेटिंग्स आपके डिवाइस के localStorage में रह सकती हैं।</li>
                    <li><strong>Google Analytics 4 (GA4):</strong> GA4 तभी लोड होता है जब साइट में GA4 Measurement ID कॉन्फ़िगर हो और आपने cookie consent में “Accept all” चुना हो।</li>
                    <li><strong>Signal analytics स्क्रिप्ट:</strong> Signal (Webotapp) ट्रैकर स्क्रिप्ट भी consent के बाद ही लोड की जाती है (जब consent “all” हो)।</li>
                    <li><strong>Google AdSense:</strong> AdSense स्क्रिप्ट/स्लॉट केवल तभी लोड होते हैं जब असली AdSense client ID कॉन्फ़िगर हो। कॉन्फ़िगर न होने पर कोई AdSense विज्ञापन स्क्रिप्ट/स्लॉट नहीं दिखता।</li>
                    <li><strong>संपर्क:</strong> संपर्क फ़ॉर्म “Send Email” पर आपका ईमेल ऐप (mailto) खोलता है, जो <ObfuscatedEmail user="hello" domain="zaayka.in" /> पर संदेश तैयार करता है।</li>
                  </ul>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">2. कुकी/ट्रैकिंग और विज्ञापन</h3>
                  <p>
                    ज़ायका पर analytics consent “all” होने पर ही GA4/Signal जैसी analytics स्क्रिप्ट लोड होती हैं। AdSense अभी तभी काम करेगा जब उसका असली client ID कॉन्फ़िगर हो। अगर भविष्य में AdSense सक्षम किया जाए, तो Google अपनी कुकी/टैग इस्तेमाल कर सकता है — उसकी जानकारी Google की अपनी नीतियों/सेटिंग्स में देखें:
                  </p>
                  <ul className="list-disc list-inside space-y-1 pl-2">
                    <li><a href="https://adssettings.google.com" target="_blank" rel="noreferrer" className="text-[#C2410C] font-bold underline inline-flex items-center gap-1">Google Ads Settings <ExternalLink className="w-3 h-3" /></a></li>
                    <li><a href="https://www.aboutads.info" target="_blank" rel="noreferrer" className="text-[#C2410C] font-bold underline inline-flex items-center gap-1">aboutads.info <ExternalLink className="w-3 h-3" /></a></li>
                  </ul>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">3. डेटा शेयरिंग</h3>
                  <p>
                    हम जानबूझकर आपका नाम/ईमेल डेटा ब्रोकर को बेचने के लिए नहीं बनाते। ऊपर बताई गई third-party सेवाएँ (जैसे Supabase, Google Analytics/AdSense जब कॉन्फ़िगर और consent/उपयोग हो) अपनी सेवा देने के लिए डेटा प्रोसेस कर सकती हैं।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">4. बच्चों की गोपनीयता</h3>
                  <p>
                    ज़ायका 13 वर्ष से कम उम्र के बच्चों से जानबूझकर व्यक्तिगत जानकारी लेने के लिए नहीं बनाया गया है। अगर आपको ऐसा लगे कि बच्चे ने जानकारी दी है, तो <ObfuscatedEmail user="hello" domain="zaayka.in" /> पर लिखें।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">5. ज़ायका Android ऐप (Google Play)</h3>
                  <p>
                    Google Play पर उपलब्ध <strong>Zaayka</strong> Android ऐप (<code>in.zaayka.app</code>) इसी वेबसाइट का ऐप संस्करण है। ऐप के बारे में:
                  </p>
                  <ul className="list-disc list-inside space-y-1.5 pl-2">
                    <li><strong>अनुमतियाँ:</strong> ऐप में Internet और Vibration (haptic) अनुमति का उपयोग है।</li>
                    <li><strong>स्थानीय संग्रहण:</strong> भाषा, थीम, पसंदीदा, शॉपिंग लिस्ट और कुकिंग हिस्ट्री जैसे डेटा आपके फ़ोन के local storage में रह सकते हैं।</li>
                    <li><strong>विज्ञापन:</strong> Android ऐप में AdSense/AdMob विज्ञापन SDK शामिल नहीं है।</li>
                    <li><strong>शेयर शीट:</strong> रेसिपी शेयर करने पर Android सिस्टम शेयर शीट खुलती है।</li>
                    <li><strong>डेटा हटाना:</strong> ऐप अनइंस्टॉल करने पर लोकल ऐप डेटा हट सकता है। अतिरिक्त अनुरोध के लिए <ObfuscatedEmail user="hello" domain="zaayka.in" /> पर ईमेल करें।</li>
                  </ul>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">6. संपर्क</h3>
                  <div className="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 text-xs space-y-1">
                    <p><strong>नाम:</strong> शाहरोज खान</p>
                    <p><strong>पता:</strong> वार्ड नं. 17, मजार शरीफ के पास, ककराला, जिला बदायूँ, उत्तर प्रदेश – 243637, भारत</p>
                    <p><strong>ईमेल:</strong> <ObfuscatedEmail user="hello" domain="zaayka.in" /></p>
                  </div>
                </>
              ) : (
                <>
                  <p>
                    <strong>Zaayka (zaayka.in)</strong>, owned and operated by <strong>Shahroz Khan</strong>, uses this page to describe what the site currently does with data. This is not legal advice.
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">1. What the site currently handles</h3>
                  <ul className="list-disc list-inside space-y-1.5 pl-2">
                    <li><strong>Email login (Supabase):</strong> If you use login/OTP and Supabase is configured, your email and basic account/auth data may be processed through Supabase Auth. If Supabase is not configured, this login is not available in production.</li>
                    <li><strong>Newsletter email (localStorage):</strong> If you enter an email in a newsletter/save form, it is currently saved only in your browser's localStorage on this device (not sent to an email newsletter service by this site code). We will notify you when email updates start.</li>
                    <li><strong>Browser localStorage:</strong> The site stores local preferences/data in your browser, such as language, theme (dark/light), cookie consent choice, saved recipes/favorites, meal plans/cooking history, local reviews/photo-review data, and some site settings.</li>
                    <li><strong>Google Analytics 4 (GA4):</strong> GA4 is loaded only when a GA4 Measurement ID is configured and you choose “Accept all” in the cookie consent.</li>
                    <li><strong>Signal analytics script:</strong> The Signal (Webotapp) tracker script is also loaded only after analytics consent (“all”).</li>
                    <li><strong>Google AdSense:</strong> AdSense scripts/slots are loaded only when a real AdSense client ID is configured. When not configured, no AdSense ad scripts/slots are shown.</li>
                    <li><strong>Contact:</strong> The contact form's “Send Email” action opens your email app (mailto) to <ObfuscatedEmail user="hello" domain="zaayka.in" />.</li>
                  </ul>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">2. Cookies/tracking and ads</h3>
                  <p>
                    Analytics scripts (GA4/Signal) are loaded only after “Accept all” cookie consent. AdSense works only when a real client ID is configured. If AdSense is enabled in future, Google may use its own cookies/tags according to Google’s policies/settings:
                  </p>
                  <ul className="list-disc list-inside space-y-1 pl-2">
                    <li><a href="https://adssettings.google.com" target="_blank" rel="noreferrer" className="text-[#C2410C] font-bold underline inline-flex items-center gap-1">Google Ads Settings <ExternalLink className="w-3 h-3" /></a></li>
                    <li><a href="https://www.aboutads.info" target="_blank" rel="noreferrer" className="text-[#C2410C] font-bold underline inline-flex items-center gap-1">aboutads.info <ExternalLink className="w-3 h-3" /></a></li>
                  </ul>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">3. Data sharing</h3>
                  <p>
                    We do not intentionally build Zaayka to sell your name/email to data brokers. The third-party services listed above (such as Supabase, and Google Analytics/AdSense when configured and used/consented) may process data needed to provide their service.
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">4. Children’s privacy</h3>
                  <p>
                    Zaayka is not intended to knowingly collect personal information from children under 13. If you believe a child provided information, contact <ObfuscatedEmail user="hello" domain="zaayka.in" />.
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">5. Zaayka Android App (Google Play)</h3>
                  <p>
                    The <strong>Zaayka</strong> Android app (<code>in.zaayka.app</code>) on Google Play is an app version of this website. App details:
                  </p>
                  <ul className="list-disc list-inside space-y-1.5 pl-2">
                    <li><strong>Permissions:</strong> The app uses Internet and Vibrate (haptic) permissions.</li>
                    <li><strong>On-device storage:</strong> Language, theme, favourites, shopping list and cooking history may be stored in local device storage.</li>
                    <li><strong>Advertising:</strong> The Android app does not include AdSense/AdMob ad SDKs.</li>
                    <li><strong>Share sheet:</strong> The Android share sheet opens when you tap Share on a recipe.</li>
                    <li><strong>Data deletion:</strong> Uninstalling the app can remove local app data. For additional requests, email <ObfuscatedEmail user="hello" domain="zaayka.in" />.</li>
                  </ul>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">6. Contact</h3>
                  <div className="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 text-xs space-y-1">
                    <p><strong>Name:</strong> Shahroz Khan</p>
                    <p><strong>Address:</strong> Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India</p>
                    <p><strong>Email:</strong> <ObfuscatedEmail user="hello" domain="zaayka.in" /></p>
                  </div>
                </>
              )}
            </div>
          )}

          {/* =========================================================================
              5. TERMS & CONDITIONS (/terms-and-conditions) — 750+ words
             ========================================================================= */}
          {normalizedPageType === 'terms-and-conditions' && (
            <div className="space-y-6">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white">
                  {isHi ? 'नियम एवं शर्तें: ज़ायका प्लेटफॉर्म उपयोग समझौता' : 'Terms & Conditions: Legal Agreement for Platform Use'}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  {isHi ? 'घरेलू उपयोग, कॉपीराइट सुरक्षा और वैधानिक अधिकार' : 'Fair Home Use, Recipe Intellectual Property & Jurisdiction Guidelines'}
                </p>
              </div>

              {isHi ? (
                <>
                  <p>
                    ज़ायका (zaayka.in) पर आने और इसका उपयोग करने के लिए धन्यवाद। इस वेबसाइट का उपयोग करके आप निम्नलिखित नियमों और शर्तों का पूर्णतः पालन करने के लिए अपनी सहमति प्रदान करते हैं। यदि आप इनमें से किसी भी शर्त से असहमत हैं, तो कृपया इस प्लेटफॉर्म का उपयोग न करें।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">1. बौद्धिक संपदा अधिकार एवं उचित उपयोग</h3>
                  <p>
                    ज़ायका पर प्रकाशित सभी मूल रेसिपी लेख, कदम-दर-कदम कुकिंग निर्देश, इन्फोग्राफिक्स, ब्रांडिंग लोगो, सॉफ्टवेयर कोड और तस्वीरें <strong>शाहरोज खान (ज़ायका)</strong> की विशेष बौद्धिक संपदा हैं।
                  </p>
                  <ul className="list-disc list-inside space-y-1 pl-2">
                    <li><strong>अनुमति है:</strong> आप अपने घर में खाना पकाने के लिए व्यक्तिगत और गैर-व्यावसायिक उपयोग हेतु किसी भी रेसिपी को देख सकते हैं, उसका प्रिंट ले सकते हैं या सोशल मीडिया पर हमारे मूल लिंक के साथ शेयर कर सकते हैं।</li>
                    <li><strong>निषेध है:</strong> बिना पूर्व लिखित अनुमति के ज़ायका की रेसिपीज को थोक में कॉपी करना, ऑटोमेटेड बॉट्स या स्क्रेपर्स द्वारा डेटा चुराना, किसी पुस्तक या ऐप में दोबारा प्रकाशित करना, या व्यावसायिक लाभ के लिए बेचना सख्त गैरकानूनी है।</li>
                  </ul>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">2. उपयोगकर्ता द्वारा भेजे गए विचार एवं सुझाव</h3>
                  <p>
                    जब आप ज़ायका पर कोई टिप्पणी, रेसिपी समीक्षा या सुझाव भेजते हैं, तो आप ज़ायका को उस सामग्री को अपने मंच पर प्रकाशित करने और प्रचारित करने का गैर-अनन्य, रॉयल्टी-मुक्त अधिकार प्रदान करते हैं। आप सहमत हैं कि आप कोई भी अपमानजनक, अश्लील या कॉपीराइट का उल्लंघन करने वाली सामग्री पोस्ट नहीं करेंगे।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">3. दायित्व की सीमा (Limitation of Liability)</h3>
                  <p>
                    ज़ायका और इसके संस्थापक शाहरोज खान रसोई में खाना बनाते समय होने वाली किसी भी आकस्मिक दुर्घटना (जैसे गैस स्टोव से जलना, तेल के छींटे, कट लगना), सामग्री की खराबी या किसी व्यक्ति को होने वाली खाद्य एलर्जी के लिए कानूनी रूप से उत्तरदायी नहीं होंगे। खाना पकाते समय घरेलू सुरक्षा नियमों का पालन करना पाठक की स्वयं की जिम्मेदारी है।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">4. लागू कानून एवं न्यायिक क्षेत्राधिकार</h3>
                  <p>
                    ये नियम और शर्तें <strong>भारत गणराज्य के कानूनों</strong> के अनुसार शासित और व्याख्यायित की जाएंगी। ज़ायका के उपयोग से उत्पन्न होने वाले किसी भी विवाद के समाधान का अनन्य क्षेत्राधिकार केवल <strong>बदायूँ, उत्तर प्रदेश, भारत</strong> के सक्षम न्यायालयों के अधीन होगा।
                  </p>
                </>
              ) : (
                <>
                  <p>
                    By accessing, browsing, or utilizing the services provided by <strong>Zaayka (zaayka.in)</strong>, you acknowledge that you have read, comprehended, and agreed to be bound by these Terms & Conditions. If you do not consent to these statutory provisions, please discontinue using the platform immediately.
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">1. Intellectual Property & Fair Home-Cooking License</h3>
                  <p>
                    All proprietary recipe content, culinary steps, customized infographics, live timers, software codebases, and platform layouts published on zaayka.in are the exclusive intellectual property of <strong>Shahroz Khan (Zaayka)</strong> protected under the Indian Copyright Act, 1957.
                  </p>
                  <ul className="list-disc list-inside space-y-1.5 pl-2">
                    <li><strong>Permitted Domestic Use:</strong> Home cooks are warmly granted a non-commercial, revocable license to view, bookmark, print, and cook from our recipes for family meals, social gatherings, and personal enjoyment. Direct social media sharing with canonical attribution is encouraged.</li>
                    <li><strong>Strictly Prohibited Acts:</strong> Systematic scraping, automated crawling, content mirroring, commercial syndication, compiling into physical/digital recipe books, or reselling Zaayka guides without explicit signed written authorization is strictly actionable under civil and criminal law.</li>
                  </ul>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">2. Reader Submissions & Community Conduct</h3>
                  <p>
                    By submitting comments, culinary modifications, recipe reviews, or feedback on Zaayka, you grant the platform a perpetual, worldwide license to display, adapt, translate, and feature your contributions across our digital channels. Users agree to refrain from submitting defamatory, harassing, or trademark-infringing material.
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">3. Limitation of Culinary & Kitchen Liability</h3>
                  <p>
                    Cooking involves heat, gas flames, pressure cookers, and sharp utensils. Zaayka and proprietor Shahroz Khan explicitly disclaim any liability for accidental kitchen burns, oil splatters, appliance breakdowns, or individual physiological allergic reactions resulting from executing published recipes. Home cooks must exercise standard kitchen safety practices.
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">4. Governing Law & Exclusive Legal Jurisdiction</h3>
                  <p>
                    These Terms & Conditions are governed in all respects by the <strong>substantive laws of the Republic of India</strong>. Any dispute, claim, or controversy arising out of or relating to the use of zaayka.in shall be subject to the exclusive jurisdiction of the competent courts situated in <strong>Budaun, Uttar Pradesh, India</strong>.
                  </p>
                </>
              )}
            </div>
          )}

          {/* =========================================================================
              6. DISCLAIMER (/disclaimer) — 750+ words
             ========================================================================= */}
          {normalizedPageType === 'disclaimer' && (
            <div className="space-y-6">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white">
                  {isHi ? 'अस्वीकरण एवं पोषण दिशानिर्देश: सुरक्षा और स्वास्थ्य सूचना' : 'Culinary, Allergy, Health & Nutritional Disclaimer'}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  {isHi ? 'पोषण संबंधी अनुमान, खाद्य एलर्जी चेतावनी और गैस चूल्हा सुरक्षा' : 'Transparent Guidelines on Nutrient Estimates, Severe Allergens & Kitchen Safety'}
                </p>
              </div>

              {isHi ? (
                <>
                  <h3 className="text-base font-bold text-[#C2410C]">1. सामान्य पाक कला अस्वीकरण</h3>
                  <p>
                    ज़ायका पर उपलब्ध कराई जाने वाली सभी रेसिपीज, मसालों के अनुपात और कुकिंग टिप्स केवल सामान्य घरेलू पाक शिक्षा और मार्गदर्शन के उद्देश्य से हैं। खाना पकाने का अंतिम परिणाम आपके मसालों की ताजगी, गैस चूल्हे की आंच, बर्तनों की धातु (जैसे लोहे की कड़ाही बनाम नॉन-स्टिक पैन) और विभिन्न ब्रांडों के दूध, पनीर या आटे की गुणवत्ता के आधार पर भिन्न हो सकता है।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">2. पोषण एवं स्वास्थ्य संबंधी अस्वीकरण</h3>
                  <p>
                    हमारी वेबसाइट पर प्रदर्शित कैलोरी, प्रोटीन, कार्बोहाइड्रेट और वसा (फैट) की गणना <em>इंडियन फूड कंपोजिशन टेबल्स (IFCT 2017)</em> पर आधारित अनुमान मात्र है, जो सामान्य घरेलू मार्गदर्शन के लिए प्रदान की गई है। <strong>यह किसी भी प्रकार की चिकित्सीय, नैदानिक या आहार विशेषज्ञ (Dietitian) की सलाह नहीं है।</strong> पोषण संबंधी मानकों और रेसिपी विवरण की देखरेख हमारे संस्थापक एवं पाक संपादक <a href="/hi/author/shahroz-khan" onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/hi/author/shahroz-khan'); else window.location.hash = '/hi/author/shahroz-khan'; }} className="text-[#C2410C] font-bold underline hover:text-[#9A3412]">शाहरोज खान</a> द्वारा की जाती है। यदि आप मधुमेह या रक्तचाप से पीड़ित हैं, तो आहार में परिवर्तन करने से पहले अपने चिकित्सक से परामर्श अवश्य लें।
                  </p>

                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                    <strong className="block font-bold">⚠️ गंभीर खाद्य एलर्जी (Food Allergies) महत्वपूर्ण चेतावनी:</strong>
                    <p>
                      यदि आपके परिवार में किसी भी सदस्य को मूंगफली (Peanuts), काजू-बादाम (Tree Nuts), दूध-दही (Lactose), सरसों, या ग्लूटेन (गेहूं) से एलर्जी है, तो बाजार से खरीदी गई सामग्री के मूल पैकेट पर दिए गए चेतावनी लेबल को अवश्य जांचें। ज़ायका इस बात की गारंटी नहीं ले सकता कि आपके द्वारा खरीदी गई सामग्री पूरी तरह से एलर्जी-मुक्त होगी।
                    </p>
                  </div>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">3. सामग्री लागत कैलकुलेटर अस्वीकरण</h3>
                  <p>
                    हमारा लागत कैलकुलेटर (Cost Calculator in ₹) ज़ायका की आधारभूत किराना सूची से प्रति-सामग्री इकाई दरें लेकर आपकी चुनी हुई सर्विंग के अनुसार अनुमान लगाता है। यह कोई लाइव या रीयल-टाइम मूल्य फ़ीड नहीं है। मौसमी उतार-चढ़ाव (जैसे बरसात में टमाटर का महंगा होना), आपका शहर और आप सामान्य मंडी से खरीद रहे हैं या प्रीमियम सुपरमार्केट से—इसके आधार पर वास्तविक खर्च भिन्न हो सकता है। पूरा तरीका <a href="/hi/methodology" onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/methodology'); else window.location.hash = '/hi/methodology'; }} className="text-[#C2410C] font-bold underline hover:text-[#9A3412]">लागत कार्यप्रणाली पृष्ठ</a> पर देखें।
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">4. बाहरी लिंक एवं विज्ञापन अस्वीकरण</h3>
                  <p>
                    ज़ायका वर्तमान में थर्ड-पार्टी विज्ञापन नहीं दिखाता है। भविष्य में गूगल ऐडसेंस सक्षम होने पर विज्ञापन स्वचालित रूप से दिखाए जाएँगे; हम किसी भी थर्ड-पार्टी विज्ञापनदाता के उत्पादों की गुणवत्ता या दावों की पुष्टि नहीं करते हैं।
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-base font-bold text-[#C2410C]">1. General Culinary Variation Disclaimer</h3>
                  <p>
                    The recipe ratios, cooking durations, and step-by-step videos on Zaayka are provided for informational, recreational, and domestic cooking guidance. Cooking results will inherently vary across domestic kitchens depending on ambient room temperature, the volatile oil potency of freshly ground spices, stove burner BTU output, and the thermal conductivity of your cookware.
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">2. Nutritional, Dietary & Medical Disclaimer</h3>
                  <p>
                    All nutritional figures (including total calories, dietary fiber, carbohydrates, and proteins) displayed on our recipe cards are estimates calculated from the listed ingredients referencing the <em>Indian Food Composition Tables (IFCT 2017)</em> published by the <em>National Institute of Nutrition (ICMR-NIN)</em> for general informational guidance. Actual values may vary depending on exact brands, portion sizes, and cooking methods. Nutrition estimates are overseen by culinary editor <a href="/author/shahroz-khan" onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/author/shahroz-khan'); else window.location.hash = '/author/shahroz-khan'; }} className="text-[#C2410C] font-bold underline hover:text-[#9A3412]">Shahroz Khan</a>. <strong>They do not represent certified clinical laboratory assays, nor do they constitute medical nutrition therapy or personalized dietary prescriptions.</strong> Home cooks managing clinical conditions (such as diabetes, hyperlipidemia, or renal ailments) must consult qualified healthcare providers before adjusting fat or sodium intake.
                  </p>

                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                    <strong className="block font-bold">⚠️ Critical Food Allergen & Cross-Contamination Notice:</strong>
                    <p>
                      Traditional Indian cooking frequently incorporates potent allergens, including tree nuts (cashews, almonds, pistachios), dairy (desi ghee, paneer, mawa), mustard seeds, sesame (til), and gluten (wheat flour). Cooks with diagnosed food allergies must inspect manufacturer packaging for cross-contamination warnings. Zaayka disclaims liability for adverse allergic episodes arising from commercial ingredients selected by the cook.
                    </p>
                  </div>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">3. Ingredient Cost Calculator Variance</h3>
                  <p>
                    The per-serving budget estimates produced by our ingredient calculator use Zaayka’s manually maintained baseline grocery basket, scaled to the servings you select. This is not a live or real-time price feed. Actual grocery receipts will vary based on geographic location (Tier 1 metros vs. regional towns), seasonal crop cycles (e.g. monsoon tomato and onion surges), and whether staples are purchased from local mandis or premium organic retailers. The full method, reference dates and update cycle are documented on the <a href="/methodology" onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/methodology'); else window.location.hash = '/methodology'; }} className="text-[#C2410C] font-bold underline hover:text-[#9A3412]">Cost Calculator Methodology page</a>.
                  </p>

                  <h3 className="text-base font-bold text-[#C2410C] pt-1">4. Third-Party Commercial Advertising Disclaimer</h3>
                  <p>
                    AdSense scripts/slots are loaded only when a real AdSense client ID is configured. If AdSense is enabled in future, ads shown may come from Google/third-party systems and their claims are not Zaayka’s own claims.
                  </p>
                </>
              )}
            </div>
          )}

          {/* =========================================================================
              7. FSSAI & FOOD SAFETY POLICY (/fssai-policy)
             ========================================================================= */}
          {normalizedPageType === 'fssai-policy' && (
            <div className="space-y-6">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white">
                  {isHi ? 'खाद्य सुरक्षा एवं एफएसएसएआई नीति' : 'FSSAI Compliance & Domestic Food Hygiene Guidelines'}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  {isHi ? 'खाद्य सुरक्षा और मानक अधिनियम 2006 एवं रसोई स्वच्छता' : 'Adherence to Food Safety and Standards Act, 2006 Principles'}
                </p>
              </div>

              <p>
                {isHi
                  ? 'ज़ायका भारतीय खाद्य सुरक्षा और मानक प्राधिकरण (FSSAI) के मूल सिद्धांतों का दृढ़ता से समर्थन करता है। हमारा उद्देश्य घरेलू रसोइयों में स्वच्छता, खाद्य सुरक्षा और स्वास्थ्यकर पाक आदतों को बढ़ावा देना है।'
                  : 'Zaayka operates in deep respect of the core hygiene and consumer welfare principles mandated by the Food Safety and Standards Authority of India (FSSAI) under the Food Safety and Standards Act, 2006.'}
              </p>

              <h3 className="text-base font-bold text-[#C2410C] pt-1">
                {isHi ? 'घरेलू रसोई स्वच्छता के 4 स्वर्णिम नियम' : 'Core Kitchen Safety & Hygiene Practices'}
              </h3>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  <strong>{isHi ? 'हाथों की नियमित धुलाई:' : 'Thorough Hand Hygiene:'}</strong> {isHi ? 'कच्चा मांस, चिकन या सब्जियां काटने से पहले और बाद में कम से कम 20 सेकंड तक साबुन से हाथ धोएं।' : 'Wash hands thoroughly with soap for at least 20 seconds before and after handling raw poultry, meats, and fresh produce.'}
                </li>
                <li>
                  <strong>{isHi ? 'अलग चॉपिंग बोर्ड का उपयोग:' : 'Cross-Contamination Prevention:'}</strong> {isHi ? 'कच्चे मांस और सलाद की हरी सब्जियों के लिए अलग-अलग कटिंग बोर्ड और चाकू का प्रयोग करें।' : 'Maintain designated cutting boards for raw meats separate from salad vegetables to prevent bacterial cross-contamination.'}
                </li>
                <li>
                  <strong>{isHi ? 'उचित तापमान पर पकाना:' : 'Adequate Thermal Processing:'}</strong> {isHi ? 'खाद्य पदार्थों को, विशेषकर दालों, चिकन और मीट को पूरी तरह पकाएं ताकि हानिकारक बैक्टीरिया नष्ट हो सकें।' : 'Ensure meats, poultry, and legumes are cooked thoroughly to safe internal temperatures.'}
                </li>
                <li>
                  <strong>{isHi ? 'बचे हुए भोजन का सही भंडारण:' : 'Safe Leftover Storage:'}</strong> {isHi ? 'पके हुए भोजन को 2 घंटे के भीतर फ्रिज में 4°C या उससे कम तापमान पर रखें और दोबारा गर्म करते समय पूरी तरह उबालें।' : 'Refrigerate perishable leftovers within 2 hours of preparation at or below 4°C.'}
                </li>
              </ul>
            </div>
          )}

          {/* =========================================================================
              8. RETURN & REFUND POLICY (/return-refund-policy)
             ========================================================================= */}
          {normalizedPageType === 'return-refund-policy' && (
            <div className="space-y-6">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white">
                  {isHi ? 'वापसी, रिफंड एवं रद्दीकरण नीति' : 'Return, Refund & Cancellation Policy'}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  {isHi ? 'ज़ायका स्टोर एवं डिजिटल उत्पादों के लिए स्पष्ट नियम' : 'Governing Physical Goods & Digital Recipe Purchases'}
                </p>
              </div>

              <p>
                {isHi
                  ? 'ज़ायका (zaayka.in) पर हमारे पाठकों और ग्राहकों की संतुष्टि हमारी सर्वोच्च प्राथमिकता है। यह नीति ज़ायका स्टोर से खरीदे गए बर्तनों, मसालों और डिजिटल डाउनलोड्स पर लागू होती है।'
                  : 'Customer trust is our cornerstone at Zaayka (zaayka.in). This policy defines return eligibility, replacement protocols, and refund processing timelines for items purchased through the platform.'}
              </p>

              <h3 className="text-base font-bold text-[#C2410C] pt-1">
                {isHi ? '1. 7-दिवसीय वापसी पात्रता (7-Day Return Window)' : '1. 7-Day Return Eligibility'}
              </h3>
              <p>
                {isHi 
                  ? 'यदि प्राप्त हुआ बर्तन या गैर-खाद्य उत्पाद क्षतिग्रस्त, टूटा हुआ या गलत आकार का है, तो डिलीवरी के 7 दिनों के भीतर unboxing वीडियो या तस्वीर के साथ '+['hello','zaayka.in'].join('@')+' पर लिखें।'
                  : 'Physical cookware or kitchen tools that arrive damaged, defective, or incorrect qualify for return or replacement within 7 calendar days of delivery with photo proof sent to '+['hello','zaayka.in'].join('@')+'.'}
              </p>

              <h3 className="text-base font-bold text-[#C2410C] pt-1">
                {isHi ? '2. गैर-वापसी योग्य वस्तुएं (Non-Returnable Items)' : '2. Non-Returnable Items'}
              </h3>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li>{isHi ? 'खुले हुए मसाले, तेल या खाने-पीने की वस्तुएं (खाद्य सुरक्षा कारणों से)।' : 'Perishable food goods, opened spice blends, and artisanal condiments (due to food hygiene standards).'}</li>
                <li>{isHi ? 'डिजिटल रेसिपी ई-बुक्स या डाउनलोड किए गए मील प्लानर्स।' : 'Instant digital e-books, meal plan downloads, and digital recipe printables.'}</li>
              </ul>
            </div>
          )}

          {/* =========================================================================
              9. COOKIE POLICY (/cookie-policy)
             ========================================================================= */}
          {normalizedPageType === 'cookie-policy' && (
            <div className="space-y-6">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white">
                  {isHi ? 'कुकी नीति: कुकीज़ एवं लोकल स्टोरेज' : 'Cookie Policy: Cookies & Local Storage'}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  {isHi ? 'ज़ायका पर अभी जो स्टोरेज/ट्रैकिंग इस्तेमाल होती है उसका विवरण' : 'What storage/tracking Zaayka currently uses'}
                </p>
              </div>

              <p>
                {isHi
                  ? 'यह पेज बताता है कि ज़ायका (zaayka.in) अभी किन ब्राउज़र स्टोरेज और स्क्रिप्ट्स का उपयोग करता है।'
                  : 'This page explains which browser storage and scripts Zaayka (zaayka.in) currently uses.'}
              </p>

              <h3 className="text-base font-bold text-[#C2410C] pt-1">
                {isHi ? 'ज़ायका पर अभी उपयोग होने वाली चीज़ें' : 'What Zaayka currently uses'}
              </h3>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  <strong>{isHi ? 'लोकल स्टोरेज (ज़रूरी/फ़ंक्शनल):' : 'Local storage (essential/functional):'}</strong> {isHi ? 'भाषा, डार्क/लाइट थीम, कुकी सहमति, सेव की गई रेसिपी/पसंद, मील प्लान/कुकिंग हिस्ट्री, लोकल रिव्यू/फ़ोटो-रिव्यू डेटा और कुछ साइट सेटिंग्स आपके ब्राउज़र के localStorage में रखी जा सकती हैं।' : 'Language, dark/light theme, cookie consent choice, saved recipes/favorites, meal plans/cooking history, local review/photo-review data, and some site settings may be stored in your browser localStorage.'}
                </li>
                <li>
                  <strong>{isHi ? 'Analytics (सहमति के बाद):' : 'Analytics (after consent):'}</strong> {isHi ? 'अगर आपने “Accept all” चुना है और GA4 Measurement ID कॉन्फ़िगर है, तो Google Analytics 4 (GA4) लोड हो सकता है। “Accept all” सहमति पर Signal (Webotapp) ट्रैकर स्क्रिप्ट भी लोड की जाती है।' : 'If you choose “Accept all” and a GA4 Measurement ID is configured, Google Analytics 4 (GA4) may load. The Signal (Webotapp) tracker script also loads after “all” consent.'}
                </li>
                <li>
                  <strong>{isHi ? 'Google AdSense (केवल कॉन्फ़िगर होने पर):' : 'Google AdSense (only when configured):'}</strong> {isHi ? 'AdSense स्क्रिप्ट/स्लॉट केवल तब लोड होते हैं जब असली AdSense client ID कॉन्फ़िगर हो। अगर भविष्य में AdSense सक्षम किया जाए, तो Google अपनी कुकी/टैग इस्तेमाल कर सकता है।' : 'AdSense scripts/slots are loaded only when a real AdSense client ID is configured. If AdSense is enabled in future, Google may use its own cookies/tags.'}
                </li>
              </ul>
            </div>
          )}

          {/* =========================================================================
              10. DMCA & COPYRIGHT POLICY (/dmca)
             ========================================================================= */}
          {normalizedPageType === 'dmca' && (
            <div className="space-y-6">
              <p>
                {isHi
                  ? 'ज़ायका अपने रेसिपी और फ़ोटो प्रकाशित करता है। यदि आपको लगता है कि इस साइट की कोई सामग्री आपकी है और बिना अनुमति के प्रयोग हुई है, तो कृपया '+['hello','zaayka.in'].join('@')+' पर पृष्ठ URL और विवरण के साथ ईमेल करें। हम समीक्षा करके जवाब देंगे।'
                  : 'Zaayka publishes its own recipes and photos. If you believe content on this site is yours and was used without permission, email '+['hello','zaayka.in'].join('@')+' with the page URL and details. We will review and respond.'}
              </p>

              <h3 className="text-base font-bold text-[#C2410C] pt-1">
                {isHi ? 'कॉपीराइट उल्लंघन की सूचना कैसे भेजें?' : 'Submitting a Formal Takedown Notice'}
              </h3>
              <p>
                {isHi
                  ? 'यदि आपको लगता है कि आपकी किसी रचना या तस्वीर का उपयोग बिना अनुमति के हुआ है, तो कृपया निम्नलिखित विवरण के साथ '+['hello','zaayka.in'].join('@')+' पर औपचारिक सूचना भेजें:'
                  : 'If you hold a good-faith belief that your copyrighted material has been utilized on zaayka.in without authorization, email a formal notice to '+['hello','zaayka.in'].join('@')+' containing:'}
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs">
                <li>{isHi ? 'उल्लंघन की गई मूल कृति का स्पष्ट विवरण और प्रमाण।' : 'Specific identification of the copyrighted work claimed to have been infringed.'}</li>
                <li>{isHi ? 'ज़ायका की वह सटीक URL लिंक जहां विवादित सामग्री स्थित है।' : 'The exact URL link on zaayka.in where the disputed material is located.'}</li>
                <li>{isHi ? 'आपका पूरा नाम, भौतिक पता, फोन नंबर और ईमेल।' : 'Your legal name, mailing address, telephone number, and official email.'}</li>
                <li>{isHi ? 'एक शपथ पत्र कि दी गई जानकारी सत्य और सही है।' : 'A statement made under penalty of perjury confirming authorization to act.'}</li>
              </ul>
            </div>
          )}

          {/* =========================================================================
              11. HTML SITEMAP (/sitemap)
             ========================================================================= */}
          {normalizedPageType === 'sitemap' && (
            <div className="space-y-6">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white">
                  {isHi ? 'ज़ायका संपूर्ण HTML साइटमैप' : 'Zaayka Comprehensive HTML Sitemap'}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  {isHi ? 'सभी प्रमुख पृष्ठों, त्योहारों और कुकिंग टूल्स की सूची' : 'Complete Index of All Recipes, Festivals, Tools & Policies for Users and Search Bots'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1">
                {/* Column 1: Main Features */}
                <div className="space-y-2.5">
                  <h3 className="font-bold text-[#C2410C] uppercase tracking-wider text-xs border-b border-[#C2410C]/30 pb-1">
                    🏠 {isHi ? 'मुख्य पृष्ठ एवं फीचर्स' : 'Main Hubs & Tools'}
                  </h3>
                  <ul className="space-y-2 text-xs pl-1">
                    <li><a href={isHi ? '/hi' : '/'} className="hover:text-[#C2410C] block">{isHi ? 'होम पेज (मुख्य व्यंजन)' : 'Home (Featured Dishes)'}</a></li>
                    <li><a href={isHi ? '/hi/recipes' : '/recipes'} className="hover:text-[#C2410C] block">{isHi ? 'सभी 58 प्रामाणिक रेसिपीज़' : 'All Recipes Catalog (58)'}</a></li>
                    <li><a href={isHi ? '/hi/pantry/recipes-by-ingredients' : '/pantry/recipes-by-ingredients'} className="hover:text-[#C2410C] block">{isHi ? 'स्मार्ट फ्रिज (सामग्री फाइंडर)' : 'What’s in My Fridge (Pantry Finder)'}</a></li>
                    <li><a href={isHi ? '/hi/festivals' : '/festivals'} className="hover:text-[#C2410C] block">{isHi ? 'भारतीय त्योहार कैलेंडर 2026' : 'Indian Festival Calendar 2026'}</a></li>
                    <li><a href={isHi ? '/hi/family-favorites' : '/family-favorites'} className="hover:text-[#C2410C] block">{isHi ? 'पारिवारिक पसंदीदा व्यंजन' : 'Family Favorites & Preferences'}</a></li>
                  </ul>
                </div>

                {/* Column 2: Popular Categories */}
                <div className="space-y-2.5">
                  <h3 className="font-bold text-[#C2410C] uppercase tracking-wider text-xs border-b border-[#C2410C]/30 pb-1">
                    🍛 {isHi ? 'लोकप्रिय श्रेणियां' : 'Popular Categories'}
                  </h3>
                  <ul className="space-y-2 text-xs pl-1">
                    <li><a href={isHi ? '/hi/category/biryani-rice-dishes-recipes' : '/category/biryani-rice-dishes-recipes'} className="hover:text-[#C2410C] block">🥘 {isHi ? 'शाही बिरयानी एवं पुलाव' : 'Biryani & Pulao'}</a></li>
                    <li><a href={isHi ? '/hi/category/paneer-recipes' : '/category/paneer-recipes'} className="hover:text-[#C2410C] block">🧀 {isHi ? 'ढाबा पनीर एवं शाकाहारी करी' : 'Paneer & Dhaba Curries'}</a></li>
                    <li><a href={isHi ? '/hi/category/mithai-sweets-recipes' : '/category/mithai-sweets-recipes'} className="hover:text-[#C2410C] block">🪔 {isHi ? 'त्योहारों की पारंपरिक मिठाइयाँ' : 'Festive Mithai & Sweets'}</a></li>
                    <li><a href={isHi ? '/hi/category/street-food-chaat' : '/category/street-food-chaat'} className="hover:text-[#C2410C] block">🥟 {isHi ? 'समोसा एवं चाट स्ट्रीट फूड' : 'Samosa & Indian Street Food'}</a></li>
                    <li><a href={isHi ? '/hi/category/south-indian-recipes' : '/category/south-indian-recipes'} className="hover:text-[#C2410C] block">🥥 {isHi ? 'दक्षिण भारतीय व्यंजन' : 'South Indian Classics'}</a></li>
                  </ul>
                </div>

                {/* Column 3: Trust & Legal */}
                <div className="space-y-2.5">
                  <h3 className="font-bold text-[#C2410C] uppercase tracking-wider text-xs border-b border-[#C2410C]/30 pb-1">
                    📜 {isHi ? 'नीतियां एवं कानूनी विवरण' : 'Trust & Legal Policies'}
                  </h3>
                  <ul className="space-y-2 text-xs pl-1">
                    <li><a href={isHi ? '/hi/about' : '/about'} className="hover:text-[#C2410C] block">{isHi ? 'हमारे बारे में (About Us)' : 'About Us (Zaayka & Shahroz Khan)'}</a></li>
                    <li><a href={isHi ? '/hi/editorial-policy' : '/editorial-policy'} className="hover:text-[#C2410C] block">{isHi ? 'संपादकीय एवं रेसिपी मानक नीति' : 'Editorial & Recipe Standards'}</a></li>
                    <li><a href={isHi ? '/hi/contact-us' : '/contact-us'} className="hover:text-[#C2410C] block">{isHi ? 'हमसे संपर्क करें (Contact Desk)' : 'Contact Us (Kitchen Desk)'}</a></li>
                    <li><a href={isHi ? '/hi/privacy-policy' : '/privacy-policy'} className="hover:text-[#C2410C] block">{isHi ? 'गोपनीयता नीति (Privacy Policy)' : 'Privacy Policy (Data Practices)'}</a></li>
                    <li><a href={isHi ? '/hi/terms-and-conditions' : '/terms-and-conditions'} className="hover:text-[#C2410C] block">{isHi ? 'नियम एवं शर्तें (Terms & Conditions)' : 'Terms & Conditions'}</a></li>
                    <li><a href={isHi ? '/hi/disclaimer' : '/disclaimer'} className="hover:text-[#C2410C] block">{isHi ? 'अस्वीकरण एवं पोषण दिशानिर्देश' : 'Recipe & Health Disclaimer'}</a></li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              CALLOUT BOX AT THE BOTTOM OF EVERY POLICY PAGE
             ========================================================================= */}
          <div className="pt-6 border-t border-[#F3E5D8] dark:border-[#2E2E2E]">
            <div className="p-5 rounded-2xl bg-[#FCEEE3] dark:bg-amber-950/30 border border-[#F5DDD0] dark:border-amber-900/40 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#C2410C] dark:text-orange-300">
                <ShieldCheck className="w-4 h-4 text-[#C2410C]" />
                <span>{isHi ? 'ज़ायका आधिकारिक अनुपालन एवं सहायता केंद्र' : 'Zaayka Compliance & Reader Care Desk'}</span>
              </div>
              <p className="text-xs text-neutral-800 dark:text-neutral-200 leading-relaxed">
                {isHi 
                  ? 'यदि आपके पास हमारी किसी भी नीति या रेसिपी के संबंध में कोई प्रश्न है, तो सीधे संस्थापक शाहरोज खान से संपर्क करें: '
                  : 'Have questions or require assistance regarding our recipes or policies? Reach out directly to founder Shahroz Khan at '}
                <strong>{isHi ? 'वार्ड नं. 17, मजार शरीफ के पास, ककराला, जिला बदायूँ, उत्तर प्रदेश – 243637' : 'Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India'}</strong>
                {', '}
                {isHi ? 'या हमें ईमेल भेजें: ' : 'or email us at '}
                <ObfuscatedEmail user="hello" domain="zaayka.in" />.
              </p>
            </div>
          </div>

        </article>
      </div>
    </div>
  );
}
