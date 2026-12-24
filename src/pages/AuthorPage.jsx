import React from 'react';
import { 
  Award, ChefHat, CheckCircle2, ShieldCheck, Flame, Scale, 
  BookOpen, Sparkles, Heart, ArrowLeft, Mail, MapPin, ExternalLink,
  Clock, Utensils
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { RECIPE_SUMMARIES } from '../data/recipeSummaries';
import { getTotalMins } from '../utils/recipeTime.js';
import { getRegionBadge } from '../utils/recipeLabels';
import ObfuscatedEmail from '../components/ObfuscatedEmail';

export default function AuthorPage({ onNavigate, onSelectRecipe }) {
  const { currentLang } = useLanguage();
  const isHi = currentLang === 'hi';

  const canonicalUrl = isHi ? '/hi/author/shahroz-khan' : '/author/shahroz-khan';
  const pageTitle = isHi 
    ? 'शहरोज़ खान — संस्थापक एवं प्रधान पाक संपादक | Zaayka'
    : 'Shahroz Khan — Founder & Culinary Editor | Zaayka';
  const pageDesc = isHi
    ? 'ज़ायका के संस्थापक शहरोज़ खान का परिचय। यहाँ रेसिपीज़ सटीक माप, संवेदी पकने के संकेतों, गैस व इंडक्शन के लिए आंच मार्गदर्शन और IFCT 2017 आधारित पोषण अनुमानों के साथ लिखी जाती हैं।'
    : 'Meet Shahroz Khan, Founder & Culinary Editor at Zaayka. Recipes are written with exact measurements, sensory doneness cues, heat guidance for gas and induction stoves, and IFCT 2017-based nutrition estimates.';

  // ProfilePage & Person Schema for Google E-E-A-T
  const authorSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: 'Shahroz Khan',
      jobTitle: 'Founder & Culinary Editor',
      worksFor: {
        '@type': 'Organization',
        name: 'Zaayka',
        url: 'https://www.zaayka.in'
      },
      homeLocation: {
        '@type': 'Place',
        name: 'Kakrala, Budaun, Uttar Pradesh, India'
      },
      description: 'Founder and Head Culinary Editor at Zaayka. Specializes in standardized Indian recipes, heat guidance for domestic gas and induction stoves, and IFCT 2017-based nutrition estimates.',
      knowsAbout: [
        'Authentic Indian Regional Cuisine',
        'Traditional Spice Blends (Masalas)',
        'Heat Guidance for Gas & Induction Cooktops',
        'Indian Food Composition Tables (IFCT 2017)',
        'Culinary Sensory Doneness Indicators'
      ],
      url: `https://www.zaayka.in${canonicalUrl}`,
      sameAs: [
        'https://www.youtube.com/@zaaykain',
        'https://www.instagram.com/zaayka.in',
        'https://www.pinterest.com/zaaykain/'
      ]
    }
  };

  // Curated Signature Recipes written by Shahroz
  const signatureSlugs = [
    'hyderabadi-dum-biryani',
    'butter-chicken',
    'paneer-butter-masala',
    'veg-pulao',
    'crispy-samosa',
    'dhaba-style-yellow-dal-tadka-15-mins',
    'besan-ladoo',
    'matar-paneer'
  ];
  const signatureRecipes = RECIPE_SUMMARIES.filter(r => signatureSlugs.includes(r.slug));

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <SEOHead
        title={pageTitle}
        description={pageDesc}
        canonical={canonicalUrl}
        ogType="profile"
        breadcrumbs={[
          { name: isHi ? 'होम' : 'Home', item: isHi ? '/hi' : '/' },
          { name: isHi ? 'संपादकीय टीम' : 'Editorial Team', item: isHi ? '/hi/about' : '/about' },
          { name: isHi ? 'शहरोज़ खान' : 'Shahroz Khan', item: canonicalUrl }
        ]}
        schema={[authorSchema]}
      />

      {/* Top Breadcrumb & Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            if (onNavigate) onNavigate(isHi ? '/hi/about' : '/about');
            else window.location.assign(isHi ? '/hi/about' : '/about');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#2A2A2A] hover:bg-[#FCEEE3] dark:hover:bg-[#333333] border border-[#F3E5D8] dark:border-[#383838] hover:border-[#F97316] text-xs font-bold text-[#1F2937] dark:text-neutral-200 hover:text-[#F97316] shadow-xs transition active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          <span>{isHi ? 'संपादकीय बोर्ड पर वापस' : 'Back to About & Editorial'}</span>
        </button>

        <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 hidden sm:flex items-center gap-1.5 font-medium">
          <a href={isHi ? '/hi' : '/'} className="hover:text-[#C2410C]">{isHi ? 'होम' : 'Home'}</a>
          <span>›</span>
          <a href={isHi ? '/hi/about' : '/about'} className="hover:text-[#C2410C]">{isHi ? 'हमारे बारे में' : 'About'}</a>
          <span>›</span>
          <span className="text-[#C2410C] font-semibold">{isHi ? 'शहरोज़ खान' : 'Shahroz Khan'}</span>
        </nav>
      </div>

      {/* Author Profile Header Card */}
      <header className="bg-white dark:bg-[#1E1E1E] rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] p-6 sm:p-10 shadow-warm space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          {/* Avatar / Badge */}
          <div className="relative shrink-0">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-[#FCEEE3] to-orange-200 dark:from-[#2E1A11] dark:to-[#452317] border-2 border-orange-300 dark:border-orange-800 flex items-center justify-center text-4xl sm:text-5xl shadow-md">
              👨‍🍳
            </div>
            <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1.5 rounded-full shadow" title="Verified Author & Culinary Editor">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>

          {/* Author Details */}
          <div className="space-y-3 flex-1">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FCEEE3] text-[#C2410C] dark:bg-orange-950/60 dark:text-orange-300 border border-orange-200/60">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{isHi ? 'संस्थापक एवं प्रधान पाक संपादक' : 'Founder & Head Culinary Editor'}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-[#1F2937] dark:text-white tracking-tight">
                {isHi ? 'शहरोज़ खान' : 'Shahroz Khan'}
              </h1>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center justify-center sm:justify-start gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#F97316]" />
                <span>{isHi ? 'ककराला, जिला बदायूँ, उत्तर प्रदेश, भारत' : 'Kakrala, District Budaun, Uttar Pradesh, India'}</span>
                <span>•</span>
                <ObfuscatedEmail user="hello" domain="zaayka.in" className="hover:underline" />
              </p>
            </div>

            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-3xl">
              {isHi
                ? 'शहरोज़ खान भारतीय डिजिटल पाक कला मंच ज़ायका (zaayka.in) के संस्थापक और प्रधान संपादक हैं। ऐतिहासिक शहर ककराला (बदायूं, उत्तर प्रदेश) में जन्मे शहरोज़ ने पारंपरिक उत्तर भारतीय, अवधी, हैदराबादी और दक्षिण भारतीय पारिवारिक व्यंजनों को वैज्ञानिक व घरेलू रसोई मानकों के अनुसार मानकीकृत किया है। इनका मुख्य उद्देश्य भारतीय कुकिंग को हर शुरुआती गृहणी और शौकिया कुक के लिए शत-प्रतिशत आसान, तनावमुक्त और स्वादिष्ट बनाना है। ज़ायका (zaayka.in) एक स्वतंत्र भारतीय घर-खाना प्रकाशन है और zaykakatadka.com या अन्य समान नाम वाली वेबसाइट/चैनलों से संबंधित नहीं है।'
                : 'Shahroz Khan is the founder and culinary editor of Zaayka (zaayka.in), an Indian cooking platform focused on making home recipes clear, practical, and approachable. Based in Kakrala, District Budaun, Uttar Pradesh, India, he leads Zaayka’s editorial direction for recipe presentation, including step-by-step instructions, sensory cooking cues, and ingredient guidance designed for domestic kitchens. His work emphasizes transparent recipe communication: measurements, timing, heat cues, and substitutions are written to help home cooks understand not just what to do, but why it matters. Zaayka also publishes estimated nutrition values and grocery-cost breakdowns as general guidance, with methodology and limitations disclosed on-site. Shahroz oversees recipe updates and reader feedback through Zaayka’s editorial process. Zaayka (zaayka.in) is an independent Indian home-cooking publication by Shahroz Khan, unaffiliated with zaykakatadka.com or other similarly named food websites and channels.'}
            </p>
          </div>
        </div>

        {/* Quick Highlights Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#F3E5D8] dark:border-[#2E2E2E]">
          <div className="p-3 bg-[#FAF5EE] dark:bg-neutral-800/40 rounded-2xl text-center">
            <span className="text-[10px] font-bold text-neutral-600 dark:text-neutral-300 uppercase tracking-wider block">
              {isHi ? 'प्रकाशित रेसिपीज़' : 'Published Recipes'}
            </span>
            <span className="text-lg font-black text-[#C2410C] dark:text-orange-400">
              {isHi ? `${RECIPE_SUMMARIES.length} रेसिपीज़` : `${RECIPE_SUMMARIES.length} Recipes`}
            </span>
          </div>
          <div className="p-3 bg-[#FAF5EE] dark:bg-neutral-800/40 rounded-2xl text-center">
            <span className="text-[10px] font-bold text-neutral-600 dark:text-neutral-300 uppercase tracking-wider block">
              {isHi ? 'पोषण स्रोत' : 'Nutrition Source'}
            </span>
            <span className="text-lg font-black text-[#C2410C] dark:text-orange-400">IFCT 2017</span>
          </div>
          <div className="p-3 bg-[#FAF5EE] dark:bg-neutral-800/40 rounded-2xl text-center">
            <span className="text-[10px] font-bold text-neutral-600 dark:text-neutral-300 uppercase tracking-wider block">
              {isHi ? 'आंच मार्गदर्शन' : 'Heat Guidance'}
            </span>
            <span className="text-lg font-black text-[#C2410C] dark:text-orange-400">
              {isHi ? 'गैस और इंडक्शन' : 'LPG & Induction'}
            </span>
          </div>
          <div className="p-3 bg-[#FAF5EE] dark:bg-neutral-800/40 rounded-2xl text-center">
            <span className="text-[10px] font-bold text-neutral-600 dark:text-neutral-300 uppercase tracking-wider block">
              {isHi ? 'स्वतंत्रता' : 'Independence'}
            </span>
            <span className="text-lg font-black text-[#C2410C] dark:text-orange-400">
              {isHi ? '100% निष्पक्ष' : '100% Unbiased'}
            </span>
          </div>
        </div>
      </header>

      {/* How Zaayka Writes Recipes */}
      <section className="bg-white dark:bg-[#1E1E1E] rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] p-6 sm:p-8 shadow-warm space-y-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ChefHat className="w-5 h-5 text-[#C2410C] dark:text-orange-400" />
            <h2 className="text-lg sm:text-xl font-black text-[#1F2937] dark:text-white">
              {isHi ? 'ज़ायका की रेसिपी लेखन विधि' : 'How Zaayka Writes Recipes'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            {isHi 
              ? 'शहरोज़ के नाम से प्रकाशित हर रेसिपी इन मानकों के साथ लिखी जाती है: सटीक माप, स्पष्ट आंच मार्गदर्शन, संवेदी पकने के संकेत और ईमानदार पोषण व लागत अनुमान।'
              : 'Every recipe published under Shahroz’s byline is written to these standards before going live: exact measurements, clear heat guidance, sensory doneness cues, and honest nutrition and cost estimates.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Stage 1 */}
          <div className="p-5 rounded-2xl bg-[#FFFDF9] dark:bg-neutral-800/50 border border-[#F3E5D8] dark:border-neutral-700 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#C2410C] text-white text-xs font-black flex items-center justify-center">1</span>
              <h3 className="font-bold text-sm text-[#1F2937] dark:text-white">
                {isHi ? 'पारंपरिक स्रोत एवं सटीक माप' : 'Heritage Sourcing & Exact Measurements'}
              </h3>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {isHi
                ? 'व्यंजन की प्रामाणिक क्षेत्रीय पहचान के अनुसार खड़े मसालों, तेल/घी और मुख्य सब्जियों के सटीक ग्राम/मिलीलीटर माप दिए जाते हैं।'
                : 'Heirloom family recipes and regional traditions are written with exact gram, milliliter, and domestic spoon measurements, so flavour balances stay clear and repeatable.'}
            </p>
          </div>

          {/* Stage 2 */}
          <div className="p-5 rounded-2xl bg-[#FFFDF9] dark:bg-neutral-800/50 border border-[#F3E5D8] dark:border-neutral-700 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#C2410C] text-white text-xs font-black flex items-center justify-center">2</span>
              <h3 className="font-bold text-sm text-[#1F2937] dark:text-white">
                {isHi ? 'गैस व इंडक्शन के लिए आंच मार्गदर्शन' : 'Heat Guidance for Gas & Induction Stoves'}
              </h3>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {isHi
                ? 'आंच के स्तर आम घरेलू रसोइयों के लिए बताए जाते हैं — एलपीजी बर्नर (धीमी, मध्यम, तेज) और सामान्य इंडक्शन (लगभग 1200W–1800W) — ताकि आप अपने चूल्हे पर आंच और पकने की गति समझ सकें।'
                : 'Heat levels are described for ordinary home kitchens — domestic LPG burners (low, medium, high) and common induction cooktops (about 1200W–1800W) — so you can judge flame size and cooking pace on the stove you have.'}
            </p>
          </div>

          {/* Stage 3 */}
          <div className="p-5 rounded-2xl bg-[#FFFDF9] dark:bg-neutral-800/50 border border-[#F3E5D8] dark:border-neutral-700 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#C2410C] text-white text-xs font-black flex items-center justify-center">3</span>
              <h3 className="font-bold text-sm text-[#1F2937] dark:text-white">
                {isHi ? 'सुगंध व बनावट के सटीक संकेत' : 'Sensory Aroma & Auditory Doneness Cues'}
              </h3>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {isHi
                ? 'केवल घड़ी के समय पर निर्भर रहने के बजाय, भूनने की सौंधी महक, घी अलग होने और सतह पर भाप के छिद्रों जैसे ठोस संकेत दिए जाते हैं।'
                : 'Rather than relying strictly on arbitrary clock timers, instructions detail real sensory indicators: blooming spice aroma, fat bead separation, and simmer sound shifts.'}
            </p>
          </div>

          {/* Stage 4 */}
          <div className="p-5 rounded-2xl bg-[#FFFDF9] dark:bg-neutral-800/50 border border-[#F3E5D8] dark:border-neutral-700 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#C2410C] text-white text-xs font-black flex items-center justify-center">4</span>
              <h3 className="font-bold text-sm text-[#1F2937] dark:text-white">
                {isHi ? 'IFCT 2017 पोषण एवं आधारभूत लागत अनुमान' : 'IFCT 2017 Nutrition & Baseline Cost Estimation'}
              </h3>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {isHi
                ? 'आईसीएमआर (ICMR) की राष्ट्रीय पोषण संस्थान द्वारा जारी भारतीय खाद्य संरचना तालिका (IFCT 2017) से पोषण मूल्य और ज़ायका की आधारभूत किराना दरों से खर्च का अनुमान लगाया जाता है।'
                : 'Nutritional macros (calories, protein, carbs, fat) are calculated using the Indian Food Composition Tables (IFCT 2017, ICMR-NIN), paired with Zaayka’s baseline Indian grocery rates.'}
            </p>
          </div>
        </div>
      </section>

      {/* Signature Tested Recipes by Shahroz Khan */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-[#1F2937] dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C2410C] dark:text-orange-400" />
              <span>{isHi ? 'शहरोज़ खान द्वारा मानकीकृत प्रमुख व्यंजन' : 'Signature Recipes Standardized by Shahroz Khan'}</span>
            </h2>
            <p className="text-xs text-neutral-600 dark:text-neutral-300">
              {isHi ? 'भारतीय घरेलू रसोइयों के लिए लिखी गई रेसिपीज़' : 'Written for home kitchens across India'}
            </p>
          </div>
          <button
            onClick={() => {
              if (onNavigate) onNavigate(isHi ? '/hi/recipes' : '/recipes');
              else window.location.hash = isHi ? '/hi/recipes' : '/recipes';
            }}
            className="text-xs font-bold text-[#C2410C] dark:text-orange-400 hover:underline cursor-pointer"
          >
            {isHi ? `सभी ${RECIPE_SUMMARIES.length} रेसिपीज़ देखें →` : 'View All Recipes →'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {signatureRecipes.map(recipe => (
            <div
              key={recipe.id || recipe.slug}
              onClick={() => {
                if (onSelectRecipe) onSelectRecipe(recipe);
                else if (onNavigate) onNavigate(isHi ? `/hi/recipe/${recipe.slug}` : `/recipe/${recipe.slug}`);
                else window.location.hash = isHi ? `/hi/recipe/${recipe.slug}` : `/recipe/${recipe.slug}`;
              }}
              className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] overflow-hidden hover:border-[#F97316] hover:shadow-warm transition group cursor-pointer flex flex-col justify-between"
            >
              <div className="p-4 space-y-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FCEEE3] text-[#C2410C] dark:bg-orange-950/60 dark:text-orange-300">
                  {getRegionBadge(recipe, isHi && recipe.title_hi ? recipe.title_hi : recipe.title, currentLang)}
                </span>
                <h3 className="font-bold text-sm text-[#1F2937] dark:text-white group-hover:text-[#F97316] transition line-clamp-2">
                  {isHi && recipe.title_hi ? recipe.title_hi : recipe.title}
                </h3>
                <p className="text-xs text-neutral-500 line-clamp-2">
                  {recipe.description}
                </p>
              </div>
              <div className="px-4 py-2.5 bg-[#FAF5EE] dark:bg-neutral-800/40 border-t border-[#F3E5D8] dark:border-[#2E2E2E] flex items-center justify-between text-[11px] text-neutral-600 dark:text-neutral-400">
                <span>⏱️ {getTotalMins(recipe)}m</span>
                <span className="font-bold text-[#C2410C]">₹{recipe.cost_per_serving}/serving</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Transparency & Contact */}
      <section className="bg-gradient-to-br from-[#FFF8F3] to-[#FCEEE3] dark:from-[#251A14] dark:to-[#1E1E1E] rounded-3xl border border-[#F3E5D8] dark:border-[#3E281C] p-6 sm:p-8 space-y-4 text-center sm:text-left">
        <h2 className="text-base sm:text-lg font-black text-[#1F2937] dark:text-white flex items-center justify-center sm:justify-start gap-2">
          <Mail className="w-5 h-5 text-[#F97316]" />
          <span>{isHi ? 'संपादक से सीधे संपर्क एवं पाक सुझाव' : 'Direct Editorial Contact & Reader Inquiries'}</span>
        </h2>
        <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-3xl">
          {isHi
            ? 'रेसिपी सुझाव, सुधार, साझेदारी या संपादकीय पूछताछ के लिए नीचे दिए ईमेल पर लिखें। कृपया रेसिपी URL और अपना सवाल स्पष्ट लिखें।'
            : 'For recipe feedback, corrections, partnerships, or editorial inquiries, please reach out via email below. Include the recipe URL and a clear description of your question.'}
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <ObfuscatedEmail
            user="hello"
            domain="zaayka.in"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold transition shadow-warm cursor-pointer"
          />
        </div>
      </section>
    </div>
  );
}
