import React, { useRef } from 'react';
import { 
  FileText, X, Printer, Download, Clock, 
  CheckCircle2, Lightbulb, AlertTriangle, Sparkles, ChefHat
} from 'lucide-react';
import { ZaaykaEmblem } from './ZaaykaLogo';
import { useLanguage } from '../context/LanguageContext';

function getPrintCardData(isHi, servings, recipeTitle, recipeTitleHi = '') {
  const displayTitle = isHi ? (recipeTitleHi || recipeTitle) : recipeTitle;
  const riceQty = Math.round((400 * servings) / 4);

  if (isHi) {
    return {
      displayTitle,
      docTitle: `ज़ायका रेसिपी कार्ड - ${displayTitle}`,
      brandLabel: 'ज़ायका • zaayka.in',
      subtitle: 'प्रिंट प्रीव्यू • प्रिंटेबल रेसिपी PDF कार्ड',
      closeLabel: 'मॉडल बंद करें',
      cardBadge: 'किचन रेसिपी कार्ड',
      servingsLabel: `${servings} लोग`,
      summaryPill: `रसोई मोड | बिरयानी | ${servings} लोगों के लिए | लगभग 45 मिनट`,
      metaLine: `परिवार की पसंदीदा • ${servings} लोग | 45 मिनट | आसान`,
      ingredientsHeading: 'सामग्री',
      ingredients: [
        { name: 'बासमती चावल', amount: `${riceQty} ग्राम` },
        { name: 'चिकन / मीट', amount: `${riceQty} ग्राम` },
        { name: 'प्याज', amount: '2 मध्यम (स्लाइस किए हुए)' },
        { name: 'दही', amount: '½ कप' },
        { name: 'अदरक-लहसुन पेस्ट', amount: '1 बड़ा चम्मच' },
        { name: 'हल्दी, धनिया, बिरयानी मसाला', amount: '' },
        { name: 'दूध', amount: '½ कप (वैकल्पिक)' }
      ],
      methodHeading: 'बनाने की विधि',
      steps: [
        {
          title: 'प्याज और मसाले भूनें',
          time: '8-10 मिनट',
          text: 'पैन में 2 बड़े चम्मच तेल गर्म करें, कटा हुआ प्याज सुनहरा भूरा होने तक भूनें। अदरक-लहसुन पेस्ट, हल्दी, धनिया और बिरयानी मसाला डालें। खुशबू आने तक 1–2 मिनट भूनें।'
        },
        {
          title: 'चावल 70% उबालें',
          time: '12 मिनट',
          text: 'चावल को 70% पकने तक उबालें, फिर पानी छानकर अलग रख दें। लगभग 12 मिनट पकाएं।'
        },
        {
          title: 'परत लगाना और दम देना',
          time: '15 मिनट',
          text: 'चावल और चिकन की बराबर परत लगाएं, ऊपर से ताज़ा हरा धनिया और दूध छिड़कें। ढक्कन बंद करके बिल्कुल धीमी आंच पर 15 मिनट पकाएं।'
        }
      ],
      tipLabel: 'सुझाव:',
      tipText: 'दम के दौरान धीमी आंच पर पकाएं | मसालों को जलने से बचाएं',
      footerBrand: 'ज़ायका • प्रामाणिक भारतीय पाक कला मंच एवं PWA',
      printBtn: 'प्रिंट करें',
      downloadBtn: 'PDF डाउनलोड करें'
    };
  }

  return {
    displayTitle,
    docTitle: `Zaayka Recipe Card - ${displayTitle}`,
    brandLabel: 'Zaayka • zaayka.in',
    subtitle: 'Print Preview • Printable Recipe PDF Card',
    closeLabel: 'Close modal',
    cardBadge: 'Kitchen Recipe Card',
    servingsLabel: `${servings} Servings`,
    summaryPill: `Cooking Mode | Biryani | Serves ${servings} | Approx 45 Minutes`,
    metaLine: `Family Favorite • ${servings} Servings | 45 Minutes | Easy`,
    ingredientsHeading: 'Ingredients',
    ingredients: [
      { name: 'Basmati Rice', amount: `${riceQty}g` },
      { name: 'Chicken/Meat', amount: `${riceQty}g` },
      { name: 'Onion', amount: '2 Medium (Sliced)' },
      { name: 'Yogurt', amount: '½ Cup' },
      { name: 'Ginger-Garlic Paste', amount: '1 Tbsp' },
      { name: 'Turmeric, Coriander, Biryani Masala', amount: '' },
      { name: 'Milk', amount: '½ Cup (Optional)' }
    ],
    methodHeading: 'Step-by-Step Method',
    steps: [
      {
        title: 'Saute Onions & Spices',
        time: '8-10 mins',
        text: 'Heat 2 tbsp oil in pan, add sliced onion until golden brown. Add ginger-garlic paste, turmeric, coriander, and biryani masala. Sauté 1–2 minutes until fragrant.'
      },
      {
        title: 'Boil Rice 70%',
        time: '12 mins',
        text: 'Boil rice until 70% cooked, then drain and set aside. Cook about 12 minutes.'
      },
      {
        title: 'Layering & Dum',
        time: '15 mins',
        text: 'Layer the rice and chicken evenly, sprinkle fresh herbs and milk. Seal with lid and cook on very low heat for 15 minutes.'
      }
    ],
    tipLabel: 'Tip:',
    tipText: 'Cook on low heat during dum | Avoid burning spices',
    footerBrand: 'Zaayka • Authentic Indian Culinary Platform & PWA',
    printBtn: 'Print',
    downloadBtn: 'Download PDF'
  };
}

export default function PrintPreviewModal({ 
  isOpen, 
  onClose, 
  servings = 5,
  recipeTitle = 'Basmati Biryani',
  recipeTitleHi = '',
  dishPhoto = ''
}) {
  const { currentLang } = useLanguage() || { currentLang: 'en' };
  const isHi = currentLang === 'hi';
  const cardData = getPrintCardData(isHi, servings, recipeTitle, recipeTitleHi);
  const cardRef = useRef(null);

  if (!isOpen) return null;

  // Handle native browser print dialog
  const handlePrint = () => {
    window.print();
  };

  // Handle direct PDF Download
  const handleDownloadPdf = () => {
    // Generate clean, self-contained printable HTML document
    const htmlContent = `
<!DOCTYPE html>
<html${isHi ? ' lang="hi"' : ''}>
<head>
  <meta charset="utf-8">
  <title>${cardData.docTitle}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
    body {
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      margin: 0;
      padding: 24px;
      background: #FFFFFF;
      color: #1F2937;
    }
    .card {
      max-width: 650px;
      margin: 0 auto;
      border: 1px solid #F2E8DC;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(249, 115, 22, 0.08);
    }
    .header {
      background: #F97316;
      color: #FFFFFF;
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-weight: 800;
    }
    .body {
      padding: 24px;
    }
    .summary-pill {
      background: #FCEEE3;
      color: #7C2D12;
      font-size: 11px;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 9999px;
      display: table;
      margin: 0 auto 16px auto;
    }
    .dish-img {
      width: 100%;
      height: 220px;
      object-fit: cover;
      border-radius: 16px;
      margin-bottom: 16px;
    }
    .title {
      color: #EA580C;
      font-size: 24px;
      font-weight: 800;
      text-align: center;
      margin: 0 0 4px 0;
    }
    .meta {
      text-align: center;
      font-size: 12px;
      color: #6B7280;
      font-weight: 600;
      margin-bottom: 16px;
    }
    .divider {
      border-top: 1px solid #E5E7EB;
      margin: 16px 0;
    }
    .grid {
      display: flex;
      gap: 24px;
    }
    .col-left {
      flex: 5;
    }
    .col-right {
      flex: 7;
    }
    h3 {
      font-size: 13px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin: 0 0 10px 0;
      color: #111827;
    }
    .ing-row {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      font-weight: 600;
      margin-bottom: 6px;
      color: #374151;
    }
    .dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #10B981;
    }
    .step-box {
      margin-bottom: 12px;
      font-size: 12px;
      line-height: 1.5;
    }
    .step-badge {
      background: #F97316;
      color: #FFFFFF;
      font-size: 10px;
      font-weight: 800;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-right: 6px;
    }
    .step-title {
      font-weight: 700;
      color: #111827;
    }
    .step-text {
      color: #4B5563;
      margin-top: 2px;
    }
    .tip-box {
      background: #FCEEE3;
      color: #7C2D12;
      font-size: 11px;
      font-weight: 600;
      padding: 10px 14px;
      border-radius: 12px;
      margin-top: 16px;
      border: 1px solid #F5DDD0;
    }
    .footer-brand {
      text-align: center;
      font-size: 10px;
      color: #9CA3AF;
      margin-top: 20px;
    }
    @media print {
      body { padding: 0; }
      .card { border: none; box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="/zaayka-logo.webp" style="height:32px;width:auto;border-radius:50%;background:#ffffff;padding:2px;" alt="${isHi ? 'ज़ायका' : 'Zaayka'}" />
        <span style="font-family:'Poppins',sans-serif;font-weight:800;letter-spacing:-0.5px;">${cardData.brandLabel}</span>
      </div>
      <span style="font-size:12px;opacity:0.95;">${cardData.servingsLabel}</span>
    </div>
    <div class="body">
      <div class="summary-pill">${cardData.summaryPill}</div>
      ${dishPhoto ? `<img src="${dishPhoto}" class="dish-img" alt="${cardData.displayTitle}">` : ''}
      <h1 class="title">${cardData.displayTitle}</h1>
      <div class="meta">${cardData.metaLine}</div>
      <div class="divider"></div>
      <div class="grid">
        <div class="col-left">
          <h3>${cardData.ingredientsHeading}</h3>
          ${cardData.ingredients
            .map((ing) => `<div class="ing-row"><span class="dot"></span> ${ing.name}${ing.amount ? ` — ${ing.amount}` : ''}</div>`)
            .join('\n          ')}
        </div>
        <div class="col-right">
          <h3>${cardData.methodHeading}</h3>
          ${cardData.steps
            .map(
              (step, idx) => `<div class="step-box">
            <span class="step-badge">${idx + 1}</span>
            <span class="step-title">${step.title} (${step.time})</span>
            <div class="step-text">${step.text}</div>
          </div>`
            )
            .join('\n          ')}
        </div>
      </div>
      <div class="tip-box">
        💡 <strong>${cardData.tipLabel}</strong> ${cardData.tipText}
      </div>
      <div class="footer-brand">
        ${cardData.footerBrand}
      </div>
    </div>
  </div>
  <script>
    window.onload = function() {
      setTimeout(function() { window.print(); }, 300);
    };
  </script>
</body>
</html>
    `;

    // Create a blob and trigger browser print/download
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    
    // Open in new window for immediate printing/saving as PDF
    const printWindow = window.open(blobUrl, '_blank');
    if (!printWindow) {
      // Fallback: download the file
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = `Zaayka_${recipeTitle.replace(/\s+/g, '_')}_Photo_Card.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    /* 1. Modal Overlay & Container */
    <div 
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="rounded-[20px] bg-white dark:bg-[#1E1E1E] shadow-2xl border border-[#F2E8DC] dark:border-neutral-800 max-w-[680px] w-full overflow-hidden my-auto transition-all transform scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* 2. Modal Header Bar: Full-width solid vibrant orange (#C2410C) with Zaayka Emblem */}
        <div className="w-full bg-[#C2410C] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2.5">
            <ZaaykaEmblem className="h-8 w-auto object-contain" />
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
                {cardData.brandLabel}
              </h2>
              <p className="text-[10px] text-orange-100 font-medium">
                {cardData.subtitle}
              </p>
            </div>
          </div>

          {/* Clickable white close (X) button */}
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition active:scale-95 cursor-pointer"
            aria-label={cardData.closeLabel}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Printable Card Content Container */}
        <div className="p-5 sm:p-7 space-y-5 max-h-[80vh] overflow-y-auto" id="printable-photo-card" ref={cardRef}>
          
          {/* Crisp Branded Header Watermark */}
          <div className="flex items-center justify-between pb-3 border-b border-[#F3E5D8] dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <ZaaykaEmblem className="h-6 w-auto object-contain" />
              <span className="text-xs font-black text-[#C2410C] font-sans tracking-tight">
                {cardData.brandLabel}
              </span>
            </div>
            <span className="text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
              {cardData.cardBadge}
            </span>
          </div>

          {/* 3. Top Meta Pill & Dish Hero Section */}
          <div className="text-center space-y-3">
            
            {/* Top Summary Pill: Soft-peach rounded badge */}
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FCEEE3] dark:bg-amber-950/40 text-[#7C2D12] dark:text-amber-200 text-xs font-bold shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>{cardData.summaryPill}</span>
            </div>

            {/* Dish Photo: only when a real photo exists (no stock fallback) */}
            {dishPhoto ? (
              <div className="overflow-hidden rounded-2xl border border-neutral-150 dark:border-neutral-800 shadow-sm">
                <img
                  src={dishPhoto}
                  alt={cardData.displayTitle}
                  className="w-full h-48 sm:h-56 object-cover hover:scale-102 transition duration-300"
                />
              </div>
            ) : null}

            {/* Recipe Title & Metadata */}
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#C2410C] dark:text-orange-400 tracking-tight">
                {cardData.displayTitle}
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-semibold mt-1">
                {cardData.metaLine}
              </p>
            </div>

            {/* Subtle horizontal divider line */}
            <div className="border-b border-neutral-200/80 dark:border-neutral-800 pt-1" />

          </div>

          {/* 4. Two-Column Printable Card Body */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 text-left items-start pt-1">
            
            {/* Left Column — Ingredients List */}
            <div className="sm:col-span-5 space-y-3">
              <h3 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <span>{cardData.ingredientsHeading}</span>
              </h3>

              <div className="space-y-2 text-xs">
                {cardData.ingredients.map((ing, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-neutral-800 dark:text-neutral-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="font-medium">
                      {ing.name}{ing.amount ? ` — ${ing.amount}` : ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column — Step-by-Step Method */}
            <div className="sm:col-span-7 space-y-3">
              <h3 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#C2410C]" />
                <span>{cardData.methodHeading}</span>
              </h3>

              <div className="space-y-3.5">
                {cardData.steps.map((step, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#C2410C] text-white text-[10px] font-black flex items-center justify-center shrink-0">
                        {idx + 1}.
                      </span>
                      <h4 className="text-xs font-bold text-neutral-900 dark:text-white flex items-center gap-1.5">
                        <span>{step.title}</span>
                        <span className="text-[10px] text-neutral-400 font-normal flex items-center gap-0.5">
                          <Clock className="w-3 h-3 text-[#C2410C]" />
                          {step.time}
                        </span>
                      </h4>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 pl-7 leading-relaxed font-normal">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>

            </div>

          </div>

          {/* 5. Bottom Tip Bar */}
          <div className="rounded-xl p-3 bg-[#FCEEE3] dark:bg-amber-950/30 border border-[#F5DDD0] dark:border-amber-900/40 flex items-center gap-2.5 text-xs text-[#7C2D12] dark:text-amber-200 font-semibold">
            <div className="w-5 h-5 rounded-md bg-[#C2410C]/15 flex items-center justify-center shrink-0 text-[#EA580C]">
              <Lightbulb className="w-3.5 h-3.5" />
            </div>
            <p>
              <strong>{cardData.tipLabel}</strong> {cardData.tipText}
            </p>
          </div>

          {/* Footer Buttons Row: Two equal-width solid orange rounded buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3 no-print">
            
            {/* Print Button */}
            <button
              onClick={handlePrint}
              className="flex-1 w-full py-3 px-4 rounded-xl bg-[#C2410C] hover:bg-[#ea580c] active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm shadow-sm transition flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4 stroke-[2.5]" />
              <span>{cardData.printBtn}</span>
            </button>

            {/* Download PDF Button */}
            <button
              onClick={handleDownloadPdf}
              className="flex-1 w-full py-3 px-4 rounded-xl bg-[#C2410C] hover:bg-[#ea580c] active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm shadow-sm transition flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 stroke-[2.5]" />
              <span>{cardData.downloadBtn}</span>
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}
