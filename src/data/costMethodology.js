/**
 * Cost Calculator Methodology — single source of truth.
 *
 * Used by:
 *  - src/pages/MethodologyPage.jsx (client-rendered SPA route)
 *  - scripts/prerender-seo.mjs (static HTML for /methodology and /hi/methodology)
 *
 * Keep this file free of JSX so it can be imported by the Node prerenderer.
 */

export const COST_METHODOLOGY_LAST_UPDATED = '2026-12-03';

export const COST_METHODOLOGY = {
  lastUpdated: COST_METHODOLOGY_LAST_UPDATED,
  lastUpdatedDisplay: {
    en: '3 December 2026',
    hi: '3 दिसंबर 2026'
  },
  nextReview: {
    en: 'March 2027',
    hi: 'मार्च 2027'
  },
  referenceRegion: {
    en: 'India-wide retail baseline, anchored to Delhi NCR (Tier-1 metro)',
    hi: 'भारत-व्यापी खुदरा आधार, दिल्ली एनसीआर (टियर-1 महानगर) को आधार मानकर'
  },
  en: {
    eyebrow: 'Transparency & Data Sources',
    title: 'Cost Calculator Methodology & Data Sources',
    description:
      'How Zaayka calculates ₹ ingredient cost estimates: reference basket, unit prices, serving scaling, city basis, update frequency, and price-variation limits.',
    intro:
      'Zaayka’s ₹ ingredient cost figures are planning estimates for home cooking. This page explains exactly what the numbers are based on, how they are calculated, and how often they are reviewed. We do not claim live, real-time, or automated multi-city pricing.',
    lastUpdatedLabel: 'Last Updated',
    jumpLabel: 'On this page',
    sections: [
      {
        id: 'what-estimates-are-based-on',
        heading: '1. What the Estimates Are Based On',
        blocks: [
          {
            type: 'p',
            text: 'Every cost figure is an ingredient-based estimate for a home-cooking preparation. It is built from three inputs: the ingredient quantity listed in the recipe, the reference unit price for that ingredient, and the serving size you select.'
          },
          {
            type: 'p',
            text: 'Estimates cover the edible ingredients listed on the recipe card. They exclude basic salt and water, cooking fuel (LPG or electricity), optional garnishes, and cookware depreciation.'
          },
          {
            type: 'ul',
            items: [
              'Ingredient quantities come from the recipe’s own ingredient list.',
              'Unit prices come from Zaayka’s internal baseline grocery basket (see Section 2).',
              'Changing the serving count scales every ingredient proportionally before the total is summed.'
            ]
          }
        ]
      },
      {
        id: 'data-sources',
        heading: '2. Data Sources and Reference Dates',
        blocks: [
          {
            type: 'p',
            text: 'The calculator currently uses a manually maintained baseline grocery basket compiled by the Zaayka editorial team. It is not connected to a live retailer API, a government price feed, or an automated scraping pipeline.'
          },
          {
            type: 'table',
            caption: 'Reference sources, reference dates and current status',
            headers: ['Reference source', 'Reference / documented date', 'Current status'],
            rows: [
              [
                'Zaayka baseline grocery basket (internal, manual)',
                '2025–2026 average retail levels; documented 3 Dec 2026',
                'Active — powers all current estimates'
              ],
              [
                'Public online grocery catalogs (BigBasket, Blinkit, Amazon Fresh)',
                'Documented 3 Dec 2026; source verification: [needs real information from the author]',
                'Editorial benchmark only; not scraped or synced'
              ],
              [
                'APMC / mandi wholesale bulletins',
                'Not connected yet',
                'Planned reference; not currently used'
              ]
            ]
          },
          {
            type: 'note',
            text: 'The underlying unit prices were compiled from 2025–2026 average retail levels and have not been re-verified against live prices on the documentation date. Until a dated, source-specific price list is connected, every figure should be read as a baseline estimate — not a quotation.'
          }
        ]
      },
      {
        id: 'how-prices-are-calculated',
        heading: '3. How Prices Are Calculated',
        blocks: [
          {
            type: 'p',
            text: 'Each ingredient line is priced individually, then scaled and summed. The formulas below are the exact logic used by the calculator.'
          },
          {
            type: 'formula',
            items: [
              {
                label: 'Base ingredient cost',
                code: 'Base Ingredient Cost = (Required Quantity in Standard Unit) × (Unit Price)'
              },
              {
                label: 'Unit conversion',
                code: '1 kg = 1,000 g   •   1 L = 1,000 ml   •   1 cup ≈ 240 ml   •   1 tbsp ≈ 15 ml   •   1 tsp ≈ 5 ml'
              },
              {
                label: 'Serving scaling',
                code: 'Scaled Ingredient Quantity = Base Quantity × (Target Servings ÷ Base Recipe Servings)'
              },
              {
                label: 'Total estimated cost',
                code: 'Total Estimated Cost = Σ (Scaled Ingredient Cost)'
              },
              {
                label: 'Per-serving cost',
                code: 'Per-Serving Cost = Total Estimated Cost ÷ Target Servings'
              }
            ]
          },
          {
            type: 'ul',
            items: [
              'Prices are stored per standard unit (per gram, cup, tablespoon, teaspoon or piece) and converted before multiplication.',
              'Each ingredient line has a small minimum floor of ₹3–₹5 depending on unit, so trace quantities such as a pinch of saffron or a teaspoon of spice do not display as ₹0.',
              'The recipe total has a minimum floor of ₹25. These floors are presentation safeguards, not market prices.',
              'Displayed totals and per-serving figures are rounded to the nearest rupee.'
            ]
          }
        ]
      },
      {
        id: 'city-or-region-basis',
        heading: '4. City and Region Basis',
        blocks: [
          {
            type: 'p',
            text: 'Reference region: India-wide retail baseline. Anchor city: Delhi NCR (Tier-1 metro). Exact anchor-city price verification: [needs real information from the author].'
          },
          {
            type: 'p',
            text: 'Zaayka does not yet maintain separate price tables for individual cities. The same baseline is applied to every recipe and every visitor, regardless of location.'
          },
          {
            type: 'p',
            text: 'If you shop in a Tier-2 or Tier-3 town, a local mandi, or a premium organic store, expect your actual spend to differ — sometimes materially.'
          }
        ]
      },
      {
        id: 'update-frequency',
        heading: '5. Update Frequency',
        blocks: [
          {
            type: 'p',
            text: 'Prices are reviewed manually at least once per quarter. There is no automated scheduler, live feed, or daily refresh.'
          },
          {
            type: 'p',
            text: 'Last documentation review: 3 December 2026. Next scheduled review: March 2027. A documentation review confirms the formulas and disclosed sources; it does not imply every price was re-verified that day.'
          },
          {
            type: 'p',
            text: 'Recipe quantities, unit conversions and calculation formulas are re-checked whenever a recipe is edited.'
          }
        ]
      },
      {
        id: 'price-variation-disclaimer',
        heading: '6. Disclaimer on Price Variation',
        blocks: [
          {
            type: 'p',
            text: 'Actual market prices vary by city, neighbourhood, retail format (mandi, kirana, supermarket, quick-commerce), season, festival demand, fuel costs and supply conditions.'
          },
          {
            type: 'p',
            text: 'These estimates are for budgeting and comparison only. They are not quotations, invoices or financial advice, and they do not guarantee what you will pay at checkout.'
          },
          {
            type: 'p',
            text: 'Branded, organic, packaged or pre-cut ingredients usually cost more than the baseline.'
          }
        ]
      },
      {
        id: 'last-updated',
        heading: '7. Last Updated',
        blocks: [
          {
            type: 'p',
            text: 'This methodology page was last reviewed and its documentation updated on 3 December 2026. The underlying baseline unit prices reflect 2025–2026 average retail levels.'
          },
          {
            type: 'p',
            text: 'Found an outdated price? Email hello@zaayka.in with the recipe URL and the price you observed, and the editorial team will review it.'
          }
        ]
      }
    ],
    cta: {
      title: 'See the estimates in context',
      body: 'Open any recipe to view its per-ingredient breakdown and per-serving estimate.',
      primaryLabel: 'Browse All Recipes',
      primaryPath: '/recipes',
      secondaryLabel: 'Contact the Editorial Desk',
      secondaryPath: '/contact-us'
    }
  },
  hi: {
    eyebrow: 'पारदर्शिता एवं डेटा स्रोत',
    title: 'लागत कैलकुलेटर कार्यप्रणाली एवं डेटा स्रोत',
    description:
      'ज़ायका ₹ सामग्री लागत अनुमान कैसे निकालता है: संदर्भ सूची, इकाई दरें, सर्विंग स्केलिंग, शहर आधार, अपडेट आवृत्ति और मूल्य भिन्नता की सीमाएँ।',
    intro:
      'ज़ायका के ₹ सामग्री लागत आँकड़े घरेलू खाना पकाने के लिए योजना-संबंधी अनुमान हैं। यह पृष्ठ स्पष्ट बताता है कि ये संख्याएँ किस पर आधारित हैं, कैसे निकाली जाती हैं और कितनी बार समीक्षित होती हैं। हम लाइव, रीयल-टाइम या स्वचालित बहु-शहर मूल्य निर्धारण का दावा नहीं करते।',
    lastUpdatedLabel: 'अंतिम अपडेट',
    jumpLabel: 'इस पृष्ठ पर',
    sections: [
      {
        id: 'what-estimates-are-based-on',
        heading: '1. अनुमान किस पर आधारित हैं',
        blocks: [
          {
            type: 'p',
            text: 'हर लागत आँकड़ा घरेलू पकाने के लिए सामग्री-आधारित अनुमान है। यह तीन इनपुट से बनता है: रेसिपी में दी गई सामग्री की मात्रा, उस सामग्री की संदर्भ इकाई दर, और आपकी चुनी हुई सर्विंग संख्या।'
          },
          {
            type: 'p',
            text: 'अनुमान रेसिपी कार्ड में सूचीबद्ध खाद्य सामग्री को कवर करते हैं। इनमें साधारण नमक व पानी, पकाने का ईंधन (एलपीजी या बिजली), वैकल्पिक गार्निश और बर्तनों का घिसाव शामिल नहीं है।'
          },
          {
            type: 'ul',
            items: [
              'सामग्री की मात्राएँ रेसिपी की अपनी सामग्री सूची से ली जाती हैं।',
              'इकाई दरें ज़ायका की आंतरिक आधारभूत किराना सूची से आती हैं (धारा 2 देखें)।',
              'सर्विंग संख्या बदलने पर कुल जोड़ने से पहले हर सामग्री आनुपातिक रूप से स्केल होती है।'
            ]
          }
        ]
      },
      {
        id: 'data-sources',
        heading: '2. डेटा स्रोत एवं संदर्भ तिथियाँ',
        blocks: [
          {
            type: 'p',
            text: 'कैलकुलेटर वर्तमान में ज़ायका संपादकीय टीम द्वारा मैन्युअली संभाली जाने वाली आधारभूत किराना सूची का उपयोग करता है। यह किसी लाइव रिटेलर एपीआई, सरकारी मूल्य फ़ीड या स्वचालित स्क्रैपिंग पाइपलाइन से जुड़ा नहीं है।'
          },
          {
            type: 'table',
            caption: 'संदर्भ स्रोत, संदर्भ तिथियाँ और वर्तमान स्थिति',
            headers: ['संदर्भ स्रोत', 'संदर्भ / प्रलेखन तिथि', 'वर्तमान स्थिति'],
            rows: [
              [
                'ज़ायका आधारभूत किराना सूची (आंतरिक, मैन्युअल)',
                '2025–2026 औसत खुदरा स्तर; प्रलेखित 3 दिसंबर 2026',
                'सक्रिय — सभी वर्तमान अनुमानों का आधार'
              ],
              [
                'सार्वजनिक ऑनलाइन किराना कैटलॉग (BigBasket, Blinkit, Amazon Fresh)',
                'प्रलेखित 3 दिसंबर 2026',
                'केवल संपादकीय मानक; स्क्रैप या सिंक नहीं किया जाता'
              ],
              [
                'एपीएमसी / मंडी थोक बुलेटिन',
                'अभी जुड़ा नहीं है',
                'नियोजित संदर्भ; वर्तमान में उपयोग नहीं होता'
              ]
            ]
          },
          {
            type: 'note',
            text: 'आधारभूत इकाई दरें 2025–2026 औसत खुदरा स्तरों से संकलित हैं और प्रलेखन तिथि पर लाइव भावों से दोबारा सत्यापित नहीं की गई हैं। जब तक कोई तिथि-युक्त, स्रोत-विशिष्ट मूल्य सूची नहीं जुड़ती, हर आँकड़े को आधारभूत अनुमान के रूप में पढ़ें — कोटेशन के रूप में नहीं।'
          }
        ]
      },
      {
        id: 'how-prices-are-calculated',
        heading: '3. कीमतें कैसे निकाली जाती हैं',
        blocks: [
          {
            type: 'p',
            text: 'हर सामग्री पंक्ति की कीमत अलग से निकाली जाती है, फिर स्केल करके जोड़ी जाती है। नीचे दिए सूत्र कैलकुलेटर का वास्तविक तर्क हैं।'
          },
          {
            type: 'formula',
            items: [
              {
                label: 'आधार सामग्री लागत',
                code: 'आधार सामग्री लागत = (मानक इकाई में आवश्यक मात्रा) × (इकाई दर)'
              },
              {
                label: 'इकाई रूपांतरण',
                code: '1 किग्रा = 1,000 ग्राम   •   1 लीटर = 1,000 मिली   •   1 कप ≈ 240 मिली   •   1 टेबलस्पून ≈ 15 मिली   •   1 टीस्पून ≈ 5 मिली'
              },
              {
                label: 'सर्विंग स्केलिंग',
                code: 'स्केल की गई सामग्री मात्रा = आधार मात्रा × (लक्ष्य सर्विंग ÷ रेसिपी की आधार सर्विंग)'
              },
              {
                label: 'कुल अनुमानित लागत',
                code: 'कुल अनुमानित लागत = Σ (स्केल की गई सामग्री लागत)'
              },
              {
                label: 'प्रति-सर्विंग लागत',
                code: 'प्रति-सर्विंग लागत = कुल अनुमानित लागत ÷ लक्ष्य सर्विंग'
              }
            ]
          },
          {
            type: 'ul',
            items: [
              'दरें मानक इकाई (प्रति ग्राम, कप, टेबलस्पून, टीस्पून या पीस) में संग्रहित होती हैं और गुणा करने से पहले रूपांतरित की जाती हैं।',
              'हर सामग्री पंक्ति पर इकाई के अनुसार ₹3–₹5 का न्यूनतम फ़्लोर लगता है, ताकि केसर की एक चुटकी या मसाले का एक टीस्पून ₹0 न दिखे।',
              'रेसिपी कुल पर ₹25 का न्यूनतम फ़्लोर है। ये फ़्लोर प्रस्तुति-सुरक्षा हैं, बाज़ार दरें नहीं।',
              'प्रदर्शित कुल और प्रति-सर्विंग आँकड़े निकटतम रुपये में राउंड किए जाते हैं।'
            ]
          }
        ]
      },
      {
        id: 'city-or-region-basis',
        heading: '4. शहर एवं क्षेत्र आधार',
        blocks: [
          {
            type: 'p',
            text: 'संदर्भ क्षेत्र: भारत-व्यापी खुदरा आधार। आधार शहर: दिल्ली एनसीआर (टियर-1 महानगर)।'
          },
          {
            type: 'p',
            text: 'ज़ायका अभी अलग-अलग शहरों के लिए अलग मूल्य तालिकाएँ नहीं रखता। एक ही आधार हर रेसिपी और हर आगंतुक पर लागू होता है, चाहे स्थान कोई भी हो।'
          },
          {
            type: 'p',
            text: 'यदि आप टियर-2 या टियर-3 शहर, स्थानीय मंडी या प्रीमियम ऑर्गेनिक स्टोर से खरीदते हैं, तो आपका वास्तविक खर्च अलग हो सकता है — कभी-कभी काफ़ी अधिक।'
          }
        ]
      },
      {
        id: 'update-frequency',
        heading: '5. अपडेट आवृत्ति',
        blocks: [
          {
            type: 'p',
            text: 'दरों की समीक्षा कम से कम हर तीन महीने में मैन्युअली की जाती है। कोई स्वचालित शेड्यूलर, लाइव फ़ीड या दैनिक रिफ़्रेश नहीं है।'
          },
          {
            type: 'p',
            text: 'अंतिम प्रलेखन समीक्षा: 3 दिसंबर 2026। अगली निर्धारित समीक्षा: मार्च 2027। प्रलेखन समीक्षा का अर्थ है कि सूत्र और घोषित स्रोत जाँचे गए; इसका अर्थ यह नहीं कि उस दिन हर दर दोबारा सत्यापित हुई।'
          },
          {
            type: 'p',
            text: 'रेसिपी संपादित होने पर उसकी मात्राएँ, इकाई रूपांतरण और गणना सूत्र दोबारा जाँचे जाते हैं।'
          }
        ]
      },
      {
        id: 'price-variation-disclaimer',
        heading: '6. मूल्य भिन्नता पर अस्वीकरण',
        blocks: [
          {
            type: 'p',
            text: 'वास्तविक बाज़ार भाव शहर, मोहल्ले, खुदरा स्वरूप (मंडी, किराना, सुपरमार्केट, क्विक-कॉमर्स), मौसम, त्योहारी माँग, ईंधन लागत और आपूर्ति स्थितियों के अनुसार बदलते हैं।'
          },
          {
            type: 'p',
            text: 'ये अनुमान केवल बजट और तुलना के लिए हैं। ये कोटेशन, इनवॉइस या वित्तीय सलाह नहीं हैं, और चेकआउट पर आप जो भुगतान करेंगे उसकी गारंटी नहीं देते।'
          },
          {
            type: 'p',
            text: 'ब्रांडेड, ऑर्गेनिक, पैकेज्ड या प्री-कट सामग्री आमतौर पर आधार दर से अधिक महँगी होती है।'
          }
        ]
      },
      {
        id: 'last-updated',
        heading: '7. अंतिम अपडेट',
        blocks: [
          {
            type: 'p',
            text: 'यह कार्यप्रणाली पृष्ठ अंतिम बार 3 दिसंबर 2026 को समीक्षित और प्रलेखित किया गया था। आधारभूत इकाई दरें 2025–2026 औसत खुदरा स्तरों को दर्शाती हैं।'
          },
          {
            type: 'p',
            text: 'पुरानी दर मिली? रेसिपी का URL और देखी गई कीमत hello@zaayka.in पर भेजें; संपादकीय टीम समीक्षा करेगी।'
          }
        ]
      }
    ],
    cta: {
      title: 'अनुमानों को संदर्भ में देखें',
      body: 'किसी भी रेसिपी में प्रति-सामग्री विवरण और प्रति-सर्विंग अनुमान देखें।',
      primaryLabel: 'सभी रेसिपीज़ देखें',
      primaryPath: '/recipes',
      secondaryLabel: 'संपादकीय डेस्क से संपर्क करें',
      secondaryPath: '/contact-us'
    }
  }
};

export function getCostMethodology(lang = 'en') {
  return lang === 'hi' ? COST_METHODOLOGY.hi : COST_METHODOLOGY.en;
}
