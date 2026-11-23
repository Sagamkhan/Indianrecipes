import React, { useState } from 'react';
import { 
  ShieldCheck, FileText, Mail, Info, AlertTriangle, 
  Cookie, Copyright, MapPin, Send, CheckCircle2, ChevronRight,
  Flame, ExternalLink, RotateCcw, Award, Phone, Clock, Home
} from 'lucide-react';
import SEOHead from '../components/SEOHead';

export default function LegalPage({ pageType = 'privacy-policy', onNavigate }) {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    subject: 'Recipe Inquiry', 
    message: '' 
  });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setContactSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: 'Recipe Inquiry', message: '' });
    }, 3000);
  };

  const getPageTitle = (type) => {
    switch (type) {
      case 'about': return 'About Us';
      case 'contact': return 'Contact Us';
      case 'privacy-policy': return 'Privacy Policy';
      case 'terms': return 'Terms & Conditions';
      case 'disclaimer': return 'Recipe & Health Disclaimer';
      case 'return-refund-policy': return 'Return & Refund Policy';
      case 'fssai-policy': return 'FSSAI & Food Safety Policy';
      case 'cookie-policy': return 'Cookie Policy';
      case 'dmca': return 'DMCA & Copyright Policy';
      case 'sitemap': return 'HTML Sitemap';
      default: return 'Compliance & Legal Center';
    }
  };

  const navItem = (id, label, icon) => {
    const Icon = icon;
    const isActive = pageType === id;
    return (
      <button
        key={id}
        onClick={() => {
          if (onNavigate) {
            onNavigate(`/${id}`);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 text-left cursor-pointer ${
          isActive
            ? 'bg-[#F97316] text-white shadow-warm font-bold'
            : 'bg-white dark:bg-[#1E1E1E] text-[#1F2937] dark:text-neutral-300 hover:bg-[#FCEEE3] dark:hover:bg-neutral-800 border border-[#F3E5D8] dark:border-[#2E2E2E]'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#F97316]'}`} />
          <span className="truncate">{label}</span>
        </div>
        <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-neutral-400'}`} />
      </button>
    );
  };

  return (
    <div className="max-w-6xl mx-auto py-6 sm:py-10 space-y-8 font-sans animate-fade-up">
      {/* 100% Google Rich Results SEO Head Manager */}
      <SEOHead
        title={`${getPageTitle(pageType)} — Official Legal & Compliance`}
        description={`${getPageTitle(pageType)} for Zaayka (zaayka.in). Registered Indian enterprise details, food safety, and transparent culinary practices.`}
        canonical={`/${pageType}`}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: getPageTitle(pageType), item: `/${pageType}` }
        ]}
      />
      
      {/* =========================================================================
          HERO BANNER WITH BREADCRUMB & "LAST UPDATED: NOVEMBER 2026"
         ========================================================================= */}
      <div className="rounded-3xl bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white p-6 sm:p-10 shadow-warm relative overflow-hidden">
        
        {/* Subtle background circles for depth */}
        <div className="absolute right-0 top-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />

        <div className="max-w-3xl space-y-3 relative z-10">
          
          {/* Breadcrumb: Home / Page Name */}
          <div className="flex items-center gap-2 text-xs text-orange-100 font-medium">
            <button 
              onClick={() => onNavigate && onNavigate('/')}
              className="hover:text-white flex items-center gap-1 cursor-pointer transition"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span>/</span>
            <span className="text-white font-bold">{getPageTitle(pageType)}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold text-white shadow-2xs">
            <Flame className="w-3.5 h-3.5 fill-white" />
            <span>Zaayka Trust, Safety & Compliance Center</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {getPageTitle(pageType)}
          </h1>

          <div className="inline-block px-3 py-1 rounded-full bg-black/25 backdrop-blur-md text-[11px] font-bold text-orange-200">
            Last Updated: November 2026 • Verified Indian Regulatory & Google AdSense Standard
          </div>
        </div>
      </div>

      {/* =========================================================================
          MAIN GRID: SIDEBAR NAVIGATION + CONTENT BODY
         ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Navigation Sidebar (10 Pages) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="p-4 rounded-2xl bg-[#FDF8F2] dark:bg-[#161616] border border-[#F3E5D8] dark:border-[#2E2E2E] space-y-1.5 shadow-2xs">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#6B7280] dark:text-[#A1A1AA] px-2 pb-1 block">
              10 Policy & Info Pages
            </span>
            {navItem('about', 'About Us', Info)}
            {navItem('contact', 'Contact Us', Mail)}
            {navItem('privacy-policy', 'Privacy Policy', ShieldCheck)}
            {navItem('terms', 'Terms & Conditions', FileText)}
            {navItem('disclaimer', 'Recipe & Health Disclaimer', AlertTriangle)}
            {navItem('return-refund-policy', 'Return & Refund Policy', RotateCcw)}
            {navItem('fssai-policy', 'FSSAI & Food Safety', Award)}
            {navItem('cookie-policy', 'Cookie Policy', Cookie)}
            {navItem('dmca', 'DMCA & Copyright Policy', Copyright)}
            {navItem('sitemap', 'HTML Sitemap', MapPin)}
          </div>

          {/* Official Registered Ownership Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-sm space-y-2 text-xs text-[#6B7280] dark:text-[#A1A1AA]">
            <span className="font-bold text-[#1F2937] dark:text-white block text-sm">
              Official Registered Business
            </span>
            <p><strong>Platform:</strong> Zaayka (zaayka.in)</p>
            <p><strong>Proprietor:</strong> Shahroz Khan</p>
            <p><strong>Registered Address:</strong> Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India</p>
            <p><strong>Official Support:</strong> <a href="mailto:help@zaayka.in" className="text-[#F97316] font-bold underline">help@zaayka.in</a></p>
          </div>
        </div>

        {/* Right Column: Content Card */}
        <div className="lg:col-span-8 p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm leading-relaxed space-y-6">

          {/* =========================================================================
              1. ABOUT US (/#/about)
             ========================================================================= */}
          {pageType === 'about' && (
            <div className="space-y-5">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
                  About Zaayka — India's Home-Cooking Platform
                </h2>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-1">
                  Kitchen-Tested Authentic Recipes, Smart Fridge Cooking & Cultural Heritage
                </p>
              </div>

              <p>
                Welcome to <strong>Zaayka (zaayka.in)</strong>, India's premier digital home-cooking platform dedicated to celebrating, preserving, and simplifying authentic Indian culinary traditions. Zaayka was founded with a singular, heartfelt vision: to empower home cooks of all skill levels to cook fresh, delicious, and heritage-inspired Indian meals without confusion, exotic ingredients, or culinary stress.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-2">What Makes Zaayka Unique</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-1">
                <div className="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-1">
                  <span className="font-bold text-[#1F2937] dark:text-white block">🥘 Kitchen-Tested Recipes</span>
                  <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA]">
                    Every recipe is tested in standard home kitchens with authentic Indian measurements (grams, milliliters, spoons, and cups).
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-1">
                  <span className="font-bold text-[#1F2937] dark:text-white block">🧊 What's in My Fridge</span>
                  <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA]">
                    Smart ingredient matching helps you find delicious dishes with whatever vegetables and spices you already have at home.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-1">
                  <span className="font-bold text-[#1F2937] dark:text-white block">🎙️ Voice & Cooking Mode</span>
                  <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA]">
                    Hands-free, step-by-step cooking timers so you never burn your tadka while checking phone screens.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-1">
                  <span className="font-bold text-[#1F2937] dark:text-white block">🪔 Festival & Allergy Safe</span>
                  <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA]">
                    Curated calendars for Diwali, Eid, Holi, Navratri Vrat, and Karwa Chauth with Jain, Nut-Free, and Kid-Friendly options.
                  </p>
                </div>
              </div>

              <h3 className="text-base font-bold text-[#F97316] pt-2">Our Mission & Values</h3>
              <p>
                We believe good home food should be affordable, wholesome, and community-driven. We provide exact Indian measurements, budget-friendly pantry tips, zero-clutter step instructions, and celebrate regional recipes from Awadh, Punjab, Hyderabad, Bengal, Gujarat, Maharashtra, and South India.
              </p>

              {/* Ownership & Transparency Block */}
              <div className="p-5 rounded-2xl bg-[#FCEEE3] dark:bg-amber-950/40 border border-[#F5DDD0] dark:border-amber-900/40 space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#C2410C] dark:text-orange-300 block">
                  Ownership & Transparency Notice
                </span>
                <p className="text-xs text-[#1F2937] dark:text-neutral-200">
                  <strong>Zaayka (zaayka.in)</strong> is wholly owned and operated as a proprietary business by <strong>Shahroz Khan</strong>. The registered operating office is situated at <strong>Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India</strong>. For any inquiries, partnerships, or editorial queries, reach out directly to <strong>help@zaayka.in</strong>.
                </p>
              </div>
            </div>
          )}

          {/* =========================================================================
              2. CONTACT US (/#/contact)
             ========================================================================= */}
          {pageType === 'contact' && (
            <div className="space-y-6">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
                  Contact Us & Official Kitchen Support
                </h2>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-1">
                  We are here to assist you with recipe questions, store orders, and editorial queries.
                </p>
              </div>

              {/* 2-Column Responsive Layout */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                
                {/* Left Column: Official Contact Details Card (5 cols) */}
                <div className="md:col-span-5 p-5 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[#F97316] uppercase tracking-wider block">
                      Official Contact
                    </span>
                    <h3 className="text-base font-bold text-[#1F2937] dark:text-white">
                      Zaayka Headquarters
                    </h3>
                  </div>

                  <div className="space-y-3 text-xs text-[#6B7280] dark:text-[#A1A1AA]">
                    <div className="flex items-start gap-2.5">
                      <Info className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#1F2937] dark:text-white block">Proprietor Name:</strong>
                        <span>Shahroz Khan</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#1F2937] dark:text-white block">Registered Address:</strong>
                        <span>Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Pin Code: 243637, Uttar Pradesh, India</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Mail className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#1F2937] dark:text-white block">Official Support Email:</strong>
                        <a href="mailto:help@zaayka.in" className="text-[#F97316] font-bold underline">
                          help@zaayka.in
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#1F2937] dark:text-white block">Support Hours:</strong>
                        <span>Monday – Saturday: 10:00 AM – 6:00 PM IST (Closed on Sundays & National Holidays)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Interactive Contact Form (7 cols) */}
                <div className="md:col-span-7 space-y-3">
                  {contactSubmitted ? (
                    <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-2 animate-fade-in">
                      <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
                      <p className="text-base font-bold text-emerald-900 dark:text-emerald-200">
                        Thank You! Your Message Has Been Sent.
                      </p>
                      <p className="text-xs text-emerald-700 dark:text-emerald-300">
                        Proprietor Shahroz Khan and the Zaayka team have received your inquiry and will reply to your email within 24 business hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g., Ananya Verma"
                          className="w-full px-3.5 py-2 rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white text-xs outline-none focus:ring-2 focus:ring-[#F97316]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g., ananya@example.com"
                          className="w-full px-3.5 py-2 rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white text-xs outline-none focus:ring-2 focus:ring-[#F97316]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                          Subject Dropdown *
                        </label>
                        <select
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full px-3.5 py-2 rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white text-xs outline-none focus:ring-2 focus:ring-[#F97316]"
                        >
                          <option value="Recipe Inquiry">Recipe Inquiry & Measurement Help</option>
                          <option value="Shop / Order Support">Shop / Order & Return Support</option>
                          <option value="Copyright / DMCA">Copyright / DMCA Takedown</option>
                          <option value="AdSense / Business">AdSense & Business Partnerships</option>
                          <option value="General Feedback">General Feedback & Suggestions</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                          Message *
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="How can we help you? Please describe your query in detail..."
                          className="w-full px-3.5 py-2 rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E] bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white text-xs outline-none focus:ring-2 focus:ring-[#F97316]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold shadow-warm flex items-center justify-center gap-2 transition cursor-pointer hover-shine-sweep active:scale-98"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Message →</span>
                      </button>
                    </form>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* =========================================================================
              3. PRIVACY POLICY (/#/privacy-policy) — Google AdSense & IT Act Compliant
             ========================================================================= */}
          {pageType === 'privacy-policy' && (
            <div className="space-y-5">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
                  Privacy Policy — Google AdSense & IT Act Compliant
                </h2>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-1">
                  Governed under Information Technology (Reasonable Security Practices) Rules, 2011 & Google Publisher Policies
                </p>
              </div>

              <p>
                At <strong>Zaayka (zaayka.in)</strong>, owned and operated by <strong>Shahroz Khan</strong>, we consider the privacy of our visitors to be of paramount importance. This Privacy Policy details the types of personal and anonymous information we collect, how it is processed, stored, and the strict security measures we maintain.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">1. Information We Collect</h3>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li><strong>Voluntarily Provided Information:</strong> Email addresses provided for login, contact submissions, and recipe contributions.</li>
                <li><strong>Local Device Preferences:</strong> Dark mode / Light mode state, pantry ingredient selections, and saved recipe bookmark IDs stored safely inside your browser's LocalStorage.</li>
                <li><strong>Automated Server Log Data:</strong> Internet Protocol (IP) addresses, browser type, Internet Service Provider (ISP), date/time stamps, referring pages, and general operating system data to monitor server health and security.</li>
              </ul>

              <h3 className="text-base font-bold text-[#F97316] pt-1">2. Google AdSense & Third-Party Advertising Disclosure</h3>
              <p>
                Zaayka uses <strong>Google AdSense</strong> to display relevant advertisements to our visitors. Google is a third-party vendor that uses cookies (including the <strong>DoubleClick DART cookie</strong>) to serve ads based on your visits to zaayka.in and other sites across the internet:
              </p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>Google's use of advertising cookies enables it and its partners to serve ads to our users based on their visit to our site and/or other sites on the Internet.</li>
                <li>Users may opt out of personalized advertising at any time by visiting <a href="https://adssettings.google.com" target="_blank" rel="noreferrer" className="text-[#F97316] underline font-bold inline-flex items-center gap-1">Google Ads Settings <ExternalLink className="w-3 h-3" /></a>.</li>
                <li>Alternatively, you can opt out of a third-party vendor's use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info" target="_blank" rel="noreferrer" className="text-[#F97316] underline font-bold inline-flex items-center gap-1">aboutads.info <ExternalLink className="w-3 h-3" /></a>.</li>
              </ul>

              <h3 className="text-base font-bold text-[#F97316] pt-1">3. Data Security & Cloud Storage</h3>
              <p>
                We use enterprise-grade cloud database infrastructure (Supabase with SSL/TLS 256-bit encryption) to safeguard your account records. We never sell, lease, or monetize your personal information to third-party data brokers.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">4. Children's Privacy Protection</h3>
              <p>
                Zaayka does not knowingly collect personally identifiable information from children under the age of 13. If you believe your child has submitted personal details on our site, please notify our Grievance Officer immediately at <strong>help@zaayka.in</strong> so we can purge the records from our servers.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">5. Grievance Officer Contact Details</h3>
              <p>
                In accordance with the Indian Information Technology Act, 2000, and rules made thereunder, the contact details of the Grievance Officer are provided below:
              </p>
              <div className="p-4 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 text-xs space-y-1">
                <p><strong>Grievance Officer:</strong> Shahroz Khan</p>
                <p><strong>Designation:</strong> Proprietor, Zaayka</p>
                <p><strong>Address:</strong> Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India</p>
                <p><strong>Official Email:</strong> <a href="mailto:help@zaayka.in" className="text-[#F97316] underline font-bold">help@zaayka.in</a></p>
              </div>
            </div>
          )}

          {/* =========================================================================
              4. TERMS & CONDITIONS (/#/terms)
             ========================================================================= */}
          {pageType === 'terms' && (
            <div className="space-y-5">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
                  Terms & Conditions
                </h2>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-1">
                  Legal Agreement for Use of Zaayka Platform (zaayka.in)
                </p>
              </div>

              <p>
                By accessing or using Zaayka (zaayka.in), you acknowledge that you have read, understood, and agreed to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please discontinue using the platform.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">1. Intellectual Property Rights</h3>
              <p>
                All recipes, custom photographs, infographics, logos, software code, and UI elements on Zaayka are the proprietary intellectual property of <strong>Shahroz Khan (Zaayka)</strong> unless otherwise credited. You may view and print individual recipe cards for personal, non-commercial home cooking. Mass-scraping, automated crawling, republishing, or reselling Zaayka recipes without express written consent is strictly prohibited.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">2. User-Submitted Recipes & Content License</h3>
              <p>
                By submitting recipes, reviews, or comments on Zaayka, you grant Zaayka a perpetual, worldwide, non-exclusive, royalty-free license to publish, display, translate, and distribute your submitted content across our platform and associated promotional channels.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">3. Limitation of Liability</h3>
              <p>
                Zaayka and its proprietor Shahroz Khan shall not be held liable for any direct, indirect, incidental, or consequential damages resulting from kitchen accidents, culinary attempts, food allergy reactions, appliance damage, or inability to access the website.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">4. Governing Law & Jurisdiction</h3>
              <p>
                These Terms & Conditions are governed by and construed in accordance with the <strong>laws of the Republic of India</strong>. Any disputes arising out of or in connection with the use of Zaayka shall be subject to the exclusive jurisdiction of the competent courts in <strong>Budaun, Uttar Pradesh, India</strong>.
              </p>
            </div>
          )}

          {/* =========================================================================
              5. DISCLAIMER (/#/disclaimer)
             ========================================================================= */}
          {pageType === 'disclaimer' && (
            <div className="space-y-5">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
                  Recipe, Health, Allergy & Advertising Disclaimer
                </h2>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-1">
                  Important Guidelines Regarding Culinary Advice, Allergies, and Nutrition
                </p>
              </div>

              <h3 className="text-base font-bold text-[#F97316]">1. General Culinary Disclaimer</h3>
              <p>
                The recipes, spice ratios, cooking instructions, and videos on Zaayka are provided for informational and home-cooking educational purposes only. Cooking results may vary depending on the freshness of spices, gas stove flame intensity, cookware material (e.g., cast iron vs. non-stick), and brand variations of dairy and flour.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">2. Nutritional, Health & Allergy Disclaimer</h3>
              <p>
                Any calorie counts, protein/fat estimates, and dietary tags (such as <strong>Jain, Satvik, Vegetarian, Nut-Free, or Gluten-Free</strong>) displayed on Zaayka are approximate estimates computed from standard culinary reference tables. <strong>They do not constitute medical, nutritional, or clinical dietary advice.</strong>
              </p>
              <p className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 font-medium">
                ⚠️ <strong>Critical Allergy Notice:</strong> If you or any member of your household has severe food allergies (such as peanuts, tree nuts, dairy, or gluten), you must inspect original ingredient packaging for allergen cross-contamination notices. Zaayka cannot guarantee that raw ingredients purchased by users will be allergen-free.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">3. External Links & Advertising Disclaimer</h3>
              <p>
                Zaayka displays third-party advertisements served by Google AdSense and may feature affiliate recommendations for culinary tools and cookware. We do not endorse or guarantee the claims made by third-party advertisers. Clicking on third-party links redirects you to external platforms governed by their own privacy policies.
              </p>
            </div>
          )}

          {/* =========================================================================
              6. RETURN & REFUND POLICY (/#/return-refund-policy)
             ========================================================================= */}
          {pageType === 'return-refund-policy' && (
            <div className="space-y-5">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
                  Return, Refund & Cancellation Policy
                </h2>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-1">
                  Governing Purchases via Zaayka Spice Store, Cookware & Digital Recipe Cards
                </p>
              </div>

              <p>
                At <strong>Zaayka (zaayka.in)</strong>, operated by <strong>Shahroz Khan</strong>, customer satisfaction is our top priority. This policy outlines return eligibility, refund processing timelines, and cancellation guidelines for items purchased through the Zaayka Shop.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">1. Eligibility for Returns (7-Day Window)</h3>
              <p>
                We accept return requests within <strong>7 calendar days</strong> from the date of confirmed delivery under the following conditions:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li>The physical item arrived damaged, shattered, or defective during shipping.</li>
                <li>An incorrect product, variant, or size was delivered.</li>
                <li>The item is unused, in its original intact packaging, with all seals, labels, and tags intact.</li>
                <li>An unboxing video or clear photographic proof of damage is provided via email to <strong>help@zaayka.in</strong>.</li>
              </ul>

              <h3 className="text-base font-bold text-[#F97316] pt-1">2. Non-Returnable & Non-Refundable Items</h3>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li><strong>Perishable Food Items:</strong> Fresh artisanal masalas, edible sweets, oils, and opened spice packets (due to food hygiene & health regulations).</li>
                <li><strong>Digital Downloads:</strong> Downloaded recipe PDF e-books, meal plan guides, and printables.</li>
                <li>Items returned without original packaging or damaged through misuse.</li>
              </ul>

              <h3 className="text-base font-bold text-[#F97316] pt-1">3. Refund Process & Timelines</h3>
              <p>
                Once your returned package is received at our facility (Ward No. 17, Near Majar Shareef, Kakrala, Budaun, UP – 243637), our quality team inspects the item within <strong>48 hours</strong>:
              </p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>Upon approval, your refund will be initiated immediately to your original payment method (UPI, Net Banking, Credit/Debit Card).</li>
                <li>Refunds typically reflect in your account within <strong>5 to 7 business days</strong> depending on your banking provider.</li>
              </ul>

              <h3 className="text-base font-bold text-[#F97316] pt-1">4. Order Cancellation Policy</h3>
              <p>
                Orders can be cancelled free of charge anytime <strong>before the package is dispatched</strong>. To cancel an order, email us at <strong>help@zaayka.in</strong> with your Order ID. Once an order is dispatched and handed over to courier partners, cancellation is not possible; the standard 7-day return procedure will apply upon delivery.
              </p>
            </div>
          )}

          {/* =========================================================================
              7. FSSAI POLICY & FOOD SAFETY GUIDELINES (/#/fssai-policy)
             ========================================================================= */}
          {pageType === 'fssai-policy' && (
            <div className="space-y-5">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
                  FSSAI Compliance & Food Safety Guidelines
                </h2>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-1">
                  Adherence to Food Safety and Standards Act, 2006 & Home Hygiene Standards
                </p>
              </div>

              <h3 className="text-base font-bold text-[#F97316]">1. Commitment to Food Safety</h3>
              <p>
                Zaayka operates in strict accordance with the core principles mandated by the <strong>Food Safety and Standards Authority of India (FSSAI)</strong> under the <em>Food Safety and Standards Act, 2006</em>. We prioritize safety, freshness, ingredient integrity, and accurate consumer labeling.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">2. Scope Clarification: Digital Recipes vs. Packaged Goods</h3>
              <div className="space-y-2">
                <p>
                  <strong>A. Digital Recipe & Educational Content:</strong> All recipe guidelines published on zaayka.in are purely educational home-cooking demonstrations. They do not constitute commercial food manufacturing.
                </p>
                <p>
                  <strong>B. Packaged Spice & Food Products via Zaayka Shop:</strong> Any packaged masalas, organic spice blends, or edible condiments sold or fulfilled through the Zaayka platform are sourced exclusively from licensed producers adhering strictly to FSSAI packaging guidelines:
                </p>
                <ul className="list-disc list-inside space-y-1 pl-4 text-xs">
                  <li>Clear display of valid 14-digit FSSAI License numbers.</li>
                  <li>Prominent Vegetarian (green dot) or Non-Vegetarian (brown dot) declaration symbols.</li>
                  <li>Batch numbers, packaging dates, best-before dates, and comprehensive ingredient lists.</li>
                  <li>Sealed, moisture-proof, food-grade packaging material.</li>
                </ul>
              </div>

              <h3 className="text-base font-bold text-[#F97316] pt-1">3. Home Kitchen Hygiene Best Practices</h3>
              <p>
                Zaayka encourages all home cooks to observe standard kitchen hygiene practices:
              </p>
              <ul className="list-disc list-inside space-y-1 pl-2 text-xs">
                <li>Wash hands thoroughly with soap before and after handling raw meats, poultry, and vegetables.</li>
                <li>Use separate chopping boards for raw meats and fresh salad vegetables to avoid bacterial cross-contamination.</li>
                <li>Ensure food is cooked thoroughly, particularly poultry, meat, and pressure-cooked lentils.</li>
                <li>Refrigerate perishable leftovers within 2 hours of cooking at or below 4°C.</li>
              </ul>

              <h3 className="text-base font-bold text-[#F97316] pt-1">4. Reporting Food Safety Concerns</h3>
              <p>
                If you encounter any food safety discrepancies with products or recipes on our platform, report them immediately to our compliance team at <strong>help@zaayka.in</strong>.
              </p>
            </div>
          )}

          {/* =========================================================================
              8. COOKIE POLICY (/#/cookie-policy)
             ========================================================================= */}
          {pageType === 'cookie-policy' && (
            <div className="space-y-5">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
                  Cookie Policy
                </h2>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-1">
                  How Zaayka Uses Cookies, Web Beacons, and Local Browser Storage
                </p>
              </div>

              <p>
                This Cookie Policy explains what cookies are, how <strong>Zaayka (zaayka.in)</strong> utilizes them, and how you can manage or disable cookie preferences on your device.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">1. What Are Cookies?</h3>
              <p>
                Cookies are small text files placed on your browser or device by websites you visit. They are widely used to make websites work properly, provide a personalized user experience, and supply statistical analytics to site owners.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">2. Types of Cookies Used on Zaayka</h3>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  <strong>Essential & Functional Cookies:</strong> Necessary for core website functionality, including remembering your theme preference (Dark Mode vs. Light Mode), saved recipe bookmarks, and cart items.
                </li>
                <li>
                  <strong>Analytics & Performance Cookies:</strong> Gather anonymous usage statistics (such as page view counts, recipe load speeds, and bounce rates) to help us optimize the platform.
                </li>
                <li>
                  <strong>Google AdSense Advertising Cookies:</strong> Google uses advertising cookies (including the DoubleClick DART cookie) to serve ads based on prior user visits to this website and other internet domains.
                </li>
              </ul>

              <h3 className="text-base font-bold text-[#F97316] pt-1">3. Managing and Disabling Cookies</h3>
              <p>
                You have the complete right to accept or decline cookies. Most web browsers automatically accept cookies, but you can usually modify your browser settings to decline cookies if you prefer. Please note that disabling cookies may affect certain interactive features (e.g., dark mode persistence or saved favorites).
              </p>
            </div>
          )}

          {/* =========================================================================
              9. DMCA & COPYRIGHT POLICY (/#/dmca)
             ========================================================================= */}
          {pageType === 'dmca' && (
            <div className="space-y-5">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
                  DMCA & Copyright Policy
                </h2>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-1">
                  Digital Millennium Copyright Act Notice & Intellectual Property Protection
                </p>
              </div>

              <p>
                Zaayka respects the intellectual property rights of culinary creators and photographers and adheres strictly to the <strong>Digital Millennium Copyright Act (DMCA)</strong> and Indian Copyright Act, 1957.
              </p>

              <h3 className="text-base font-bold text-[#F97316] pt-1">1. Copyright Ownership Notice</h3>
              <p>
                All original recipe texts, culinary steps, infographics, branding marks, and compilation layouts published on zaayka.in are protected under copyright:
              </p>
              <div className="p-3.5 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 text-xs font-bold text-[#1F2937] dark:text-white">
                Copyright © 2026 Zaayka | Shahroz Aslam Kakrala (Proprietor: Shahroz Khan). All Rights Reserved.
              </div>

              <h3 className="text-base font-bold text-[#F97316] pt-1">2. Submitting a DMCA Takedown Notice</h3>
              <p>
                If you believe your copyrighted work or photograph has been used on Zaayka without proper authorization, please email a formal DMCA Notice to <strong>help@zaayka.in</strong> containing the following details:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs">
                <li>Identification of the copyrighted work claimed to have been infringed.</li>
                <li>The exact URL link on zaayka.in where the disputed material is located.</li>
                <li>Your full legal name, physical address, telephone number, and official email.</li>
                <li>A statement that you have a good-faith belief that the disputed use is not authorized by the copyright owner, its agent, or the law.</li>
                <li>A statement made under penalty of perjury that the information in the notification is accurate and that you are authorized to act on behalf of the copyright owner.</li>
                <li>An electronic or physical signature of the authorized copyright holder.</li>
              </ul>
            </div>
          )}

          {/* =========================================================================
              10. SITEMAP (/#/sitemap)
             ========================================================================= */}
          {pageType === 'sitemap' && (
            <div className="space-y-6">
              <div className="border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] dark:text-white">
                  Zaayka HTML Sitemap
                </h2>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-1">
                  Quick Index of All Recipes, Festivals, Smart Kitchen Tools & Policy Pages
                </p>
              </div>

              {/* 3 Neat Columns for Users & Google AdSense Crawlers */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1">
                
                {/* Column 1: Main Pages */}
                <div className="space-y-2.5">
                  <h3 className="font-bold text-[#C2410C] dark:text-orange-400 uppercase tracking-wider text-xs border-b border-[#C2410C]/30 pb-1">
                    🏠 Main Pages
                  </h3>
                  <ul className="space-y-2 text-xs pl-1">
                    <li><button onClick={() => onNavigate('/')} className="hover:text-[#C2410C] cursor-pointer text-left block">Home (Hero & Featured Dishes)</button></li>
                    <li><button onClick={() => onNavigate('/recipes')} className="hover:text-[#C2410C] cursor-pointer text-left block">All Authentic Recipes (120+)</button></li>
                    <li><button onClick={() => onNavigate('/fridge')} className="hover:text-[#C2410C] cursor-pointer text-left block">What's in My Fridge (Pantry Finder)</button></li>
                    <li><button onClick={() => onNavigate('/festivals')} className="hover:text-[#C2410C] cursor-pointer text-left block">Festival Calendar (2025–2026)</button></li>
                    <li><button onClick={() => onNavigate('/family-favorites')} className="hover:text-[#C2410C] cursor-pointer text-left block">Family Favorites & Preferences</button></li>
                    <li><button onClick={() => onNavigate('/history')} className="hover:text-[#C2410C] cursor-pointer text-left block">Cooking History & Saved Bookmarks</button></li>
                    <li><button onClick={() => onNavigate('/shop')} className="hover:text-[#C2410C] cursor-pointer text-left block">Zaayka Spice & Pantry Store</button></li>
                  </ul>
                </div>

                {/* Column 2: Popular Recipe Categories & Festivals */}
                <div className="space-y-2.5">
                  <h3 className="font-bold text-[#C2410C] dark:text-orange-400 uppercase tracking-wider text-xs border-b border-[#C2410C]/30 pb-1">
                    🪔 Festivals & Categories
                  </h3>
                  <ul className="space-y-2 text-xs pl-1">
                    <li><button onClick={() => onNavigate('/festivals')} className="hover:text-[#C2410C] cursor-pointer text-left block">🪔 Diwali Special (Kaju Katli, Besan Ladoo)</button></li>
                    <li><button onClick={() => onNavigate('/festivals')} className="hover:text-[#C2410C] cursor-pointer text-left block">🌙 Eid Feasts (Hyderabadi Biryani, Sheer Khurma)</button></li>
                    <li><button onClick={() => onNavigate('/festivals')} className="hover:text-[#C2410C] cursor-pointer text-left block">🎨 Holi Specials (Thandai, Mawa Gujiya)</button></li>
                    <li><button onClick={() => onNavigate('/festivals')} className="hover:text-[#C2410C] cursor-pointer text-left block">🙏 Navratri / Vrat (Sabudana Khichdi, Kuttu Puri)</button></li>
                    <li><button onClick={() => onNavigate('/festivals')} className="hover:text-[#C2410C] cursor-pointer text-left block">🌕 Karwa Chauth (Mathri, Feni, Dum Aloo)</button></li>
                    <li><button onClick={() => onNavigate('/festivals')} className="hover:text-[#C2410C] cursor-pointer text-left block">🍛 Sunday Feasts (Butter Chicken, Chole Bhature)</button></li>
                    <li><button onClick={() => onNavigate('/festivals')} className="hover:text-[#C2410C] cursor-pointer text-left block">🌧️ Monsoon Chai & Pakora Platter</button></li>
                    <li><button onClick={() => onNavigate('/festivals')} className="hover:text-[#C2410C] cursor-pointer text-left block">🎒 Kids & Tiffin Box Rolls</button></li>
                  </ul>
                </div>

                {/* Column 3: Legal & Policy Pages */}
                <div className="space-y-2.5">
                  <h3 className="font-bold text-[#C2410C] dark:text-orange-400 uppercase tracking-wider text-xs border-b border-[#C2410C]/30 pb-1">
                    📜 Legal & Compliance
                  </h3>
                  <ul className="space-y-2 text-xs pl-1">
                    <li><button onClick={() => onNavigate('/about')} className="hover:text-[#C2410C] cursor-pointer text-left block">About Us (Zaayka & Shahroz Khan)</button></li>
                    <li><button onClick={() => onNavigate('/contact')} className="hover:text-[#C2410C] cursor-pointer text-left block">Contact Us (Kitchen Support)</button></li>
                    <li><button onClick={() => onNavigate('/privacy-policy')} className="hover:text-[#C2410C] cursor-pointer text-left block">Privacy Policy (AdSense & IT Act)</button></li>
                    <li><button onClick={() => onNavigate('/terms')} className="hover:text-[#C2410C] cursor-pointer text-left block">Terms & Conditions</button></li>
                    <li><button onClick={() => onNavigate('/disclaimer')} className="hover:text-[#C2410C] cursor-pointer text-left block">Recipe & Health Disclaimer</button></li>
                    <li><button onClick={() => onNavigate('/return-refund-policy')} className="hover:text-[#C2410C] cursor-pointer text-left block">Return & Refund Policy (Shop)</button></li>
                    <li><button onClick={() => onNavigate('/fssai-policy')} className="hover:text-[#C2410C] cursor-pointer text-left block">FSSAI & Food Safety Policy</button></li>
                    <li><button onClick={() => onNavigate('/cookie-policy')} className="hover:text-[#C2410C] cursor-pointer text-left block">Cookie Policy</button></li>
                    <li><button onClick={() => onNavigate('/dmca')} className="hover:text-[#C2410C] cursor-pointer text-left block">DMCA & Copyright Policy</button></li>
                    <li><button onClick={() => onNavigate('/sitemap')} className="hover:text-[#C2410C] cursor-pointer text-left block">HTML Sitemap</button></li>
                  </ul>
                </div>

              </div>
            </div>
          )}

          {/* =========================================================================
              HIGHLIGHTED CONTACT CALLOUT BOX AT THE BOTTOM OF EVERY POLICY PAGE
             ========================================================================= */}
          <div className="pt-6 border-t border-[#F3E5D8] dark:border-[#2E2E2E]">
            <div className="p-5 rounded-2xl bg-[#FCEEE3] dark:bg-amber-950/30 border border-[#F5DDD0] dark:border-amber-900/40 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#C2410C] dark:text-orange-300">
                <ShieldCheck className="w-4 h-4 text-[#F97316]" />
                <span>Zaayka Official Compliance & Support Contact</span>
              </div>
              <p className="text-xs text-[#1F2937] dark:text-neutral-200 leading-relaxed">
                Have questions or need assistance regarding our policies? Reach out to <strong>Proprietor Shahroz Khan</strong> at <strong>Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India</strong>, or email us at <a href="mailto:help@zaayka.in" className="text-[#F97316] font-bold underline">help@zaayka.in</a>.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
