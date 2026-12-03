# Zaayka 90-Day Off-Page SEO Plan (India) — White-Hat, Practical, Policy-Safe

**Brand:** Zaayka  
**Website:** https://www.zaayka.in  
**Primary market:** India (English + Hindi)  
**Bilingual routes:** `/recipe/[slug]` (EN) and `/hi/recipe/[slug]` (HI)  
**Plan window:** 12 weeks / 90 days  
**Prepared for:** Content, SEO, founder/community operations

---

## 1) 90-Day India Off-Page SEO Strategy Overview & White-Hat Guardrails

### Strategy overview
Zaayka already has strong on-page foundations (70 pre-rendered EN/HI recipe pages, schema, sitemap, hreflang, llms files, clear editorial/contact pages). The off-page goal for the next 90 days is **not** to chase raw backlink volume. The goal is to build **trusted brand discovery, referral traffic, and indexing signals** from relevant Indian food audiences by publishing useful recipe assets, distributing them on owned channels, and doing genuine outreach.

This plan focuses on:
- **Owned distribution:** YouTube, Pinterest, Instagram Reels with direct links back to exact Zaayka recipe pages.
- **Earned mentions:** Honest outreach to Indian food bloggers/creators/communities for recipe testing or editorial mention (no paid links, no swaps).
- **Legitimate listings:** Only quality Indian recipe/food platforms that allow genuine creator/profile/recipe submission with editorial review.
- **Conditional local SEO:** Google Business Profile only if Zaayka has a real, eligible physical location or in-person service area.

### Grounded repo facts (inspected)
- **Canonical/site URL:** `https://www.zaayka.in` (`src/components/SEOHead.jsx`, `src/utils/seoMetadata.js`, `src/utils/schemaGenerator.js`, `src/utils/recipeJsonLd.js`).
- **Bilingual routing:** EN `/recipe/...`, HI `/hi/recipe/...` (`src/context/LanguageContext.jsx`, `src/utils/routes.js`, `src/pages/RecipeDetailPage.jsx`).
- **Contact email:** `hello@zaayka.in` appears in Legal/Contact and Author surfaces (`src/pages/LegalPage.jsx`, `src/pages/AuthorPage.jsx`, `src/data/costMethodology.js`, `src/utils/schemaGenerator.js`).
- **Registered address in repo:** Ward No. 17, Near Majar Shareef, Kakrala, District Budaun, Uttar Pradesh – 243637, India (`src/pages/LegalPage.jsx`, `src/pages/AuthorPage.jsx`). **GBP eligibility/verification still requires author confirmation**: `[needs real information from the author]` whether this is a real customer-facing location or eligible in-person service area under current Google rules.
- **Existing social handles referenced in schema/code:** Pinterest `https://www.pinterest.com/zaaykain/`, YouTube `https://www.youtube.com/@zaaykain`, Instagram `https://www.instagram.com/zaayka.in`, Facebook `https://www.facebook.com/zaayka.in` (`src/utils/recipeJsonLd.js`). **Verify ownership/access before using in outreach**: `[needs real information from the author]`.
- **Content inventory:** 35 core recipes in data/sitemap build artifacts (`src/data/initialRecipes.js`, build output 70 EN+HI pages). Top 10 YouTube candidates already mapped in `src/data/youtubeVideoPlan.md`.
- **No public phone/WhatsApp business number confirmed in repo for GBP/outreach** — do not invent. `[needs real information from the author]`.

### Strict white-hat guardrails (non-negotiable)
- **NO paid link schemes.** Do not buy links, sponsored posts with dofollow link guarantees, "SEO packages," or link insertions.
- **NO link exchanges / reciprocal link swaps.** Do not offer "I'll link to you if you link to me," widget swaps, footer swaps, or barter-for-link deals.
- **NO spammy or low-quality guest posts / PBNs / automated link submissions.** No mass directory blasts, spun content, AI-generated guest post farms, comment spam, forum profile spam, or private blog networks.
- **No fake reviews, fake followers, fake engagement, or fake business details.** Never create GBP/listing profiles with fabricated addresses, phone numbers, or service areas.
- **No unverified claims.** Do not claim "top #1," "best in India," guaranteed rankings, guaranteed backlinks, or fabricated traffic/social proof.
- **Quality over quantity.** A few relevant editorial mentions, community shares, and properly indexed pins/videos are better than dozens of toxic links.
- **Relevance filter.** Only pursue platforms, creators, and communities genuinely related to Indian home cooking, recipes, regional cuisine, or food education.

### Google Business Profile eligibility rule (read before any GBP work)
**Google Business Profile (GBP) is only for businesses that have a real physical location customers can visit, or that serve customers in-person at a customer's location/service area during stated hours.** An online-only recipe/content website that does not provide in-person customer service is **generally not eligible** for GBP.

**For Zaayka:**
- **If Zaayka is online-only (no in-person classes, no storefront, no in-person customer visits/service calls):** **Do not create a GBP listing.** Use YouTube, Pinterest, Instagram, recipe directories, and community outreach instead. Creating an ineligible/fake-location GBP risks suspension.
- **If Zaayka has a real eligible physical location or in-person service area:** Only then create/claim GBP with accurate name, address/service area, hours, categories, and verification. **All location/service-area/hours/phone verification details are `[needs real information from the author]` before publishing.**
- **Repo note:** A registered address exists in Legal/Author pages, but that alone does not confirm GBP eligibility. **Confirm with author:** Is this a customer-facing location or eligible in-person service area? `[needs real information from the author]`.

---

## 2) Detailed Breakdown of All 6 Tactics

## Tactic 1 — Google Business Profile (Conditional on Real Location & Service Area)

### Eligibility & decision rule
| Scenario | Eligible for GBP? | Action |
|---|---|---|
| Online-only recipe/content site; no in-person customer service | **No (generally ineligible)** | Do **not** create GBP. Focus on Tactics 2–6. |
| Real physical storefront/studio/kitchen where customers visit | **Possibly eligible** | Verify address, hours, category, signage/real-world presence; create only if accurate. `[needs real information from the author]` |
| In-person service-area business (e.g., cooking classes/catering at customer locations) | **Possibly eligible** | Verify service area, hours, in-person delivery; follow GBP service-area rules. `[needs real information from the author]` |
| Registered office only, no customer visits/in-person service | **Usually not eligible as customer-facing GBP** | Do not create a misleading listing. `[needs real information from the author]` |

### Execution steps (only if eligible)
1. **Eligibility confirmation (Week 1):** Founder confirms in writing: real customer-facing location or in-person service area, business hours, public phone, and verification method. `[needs real information from the author]`.
2. **Claim/create profile:** Use exact business name "Zaayka" (or legal name used consistently). Add only real address/service area. No keyword stuffing in business name.
3. **Category selection:** Choose the most accurate primary category (e.g., cooking class/caterer/food consultant only if true). Do not choose irrelevant categories. `[needs real information from the author]`.
4. **Profile completeness:** Add website `https://www.zaayka.in`, real phone `[needs real information from the author]`, hours, description, logo, real photos, and services/products only if actually offered.
5. **Posts & Q&A:** Publish weekly GBP posts linking to real recipe pages (if eligible). Answer Q&A honestly. Never seed fake reviews.
6. **Review policy:** If real customers exist, ask for honest reviews after real interactions. No incentives for positive reviews, no review gating, no fake reviews.

### If online-only (recommended path for most content sites)
- Skip GBP creation.
- Invest the same time into YouTube, Pinterest, Instagram, and outreach.
- Ensure NAP consistency on-site: Author/Legal pages already show name, address, and `hello@zaayka.in`; keep factual and consistent.

### Expected effort per week
- **Online-only (no GBP):** 0 hours on GBP; reallocate 30–60 min/week to directory vetting/outreach.
- **Eligible & active GBP:** 1–2 hours/week (profile updates, 1 post, photo upload, Q&A/review monitoring).

### Expected result (90 days)
- **Online-only:** No GBP risk; better focus on channels that actually drive recipe discovery.
- **Eligible GBP:** Improved local brand trust, possible branded/local discovery for eligible queries, and referral clicks to Zaayka. **No ranking guarantees.**

### Risk note
- **Major risk:** Creating GBP for an ineligible online-only site can lead to suspension or trust issues. **Avoid by confirming eligibility first.**
- **Data risk:** Fake address/phone/hours = policy violation. Use only verified real info.
- **Reputation risk:** Fake/incentivized reviews can trigger penalties. Collect only genuine reviews from real interactions.

---

## Tactic 2 — YouTube Channel Setup with Links Back to Recipe Pages

### Execution steps
1. **Channel audit/setup (Week 1):** Confirm ownership/access to `@zaaykain` (referenced in `src/utils/recipeJsonLd.js`) or create/rename an official channel. `[needs real information from the author]` for channel access/branding assets.
2. **Brand basics:** Use Zaayka logo, banner, clear channel description: "Authentic Indian recipes in English & Hindi with step-by-step timers, ₹ cost calculator, and home-kitchen testing." Add website link `https://www.zaayka.in` and contact `hello@zaayka.in` for business inquiries.
3. **Channel structure:** Create playlists by category/dish intent: Biryani, Paneer, Dal, Breakfast, Snacks, Sweets, Hindi Recipes. Add channel sections for EN and HI playlists.
4. **Video production cadence:** Start with top 10 recipes from `src/data/youtubeVideoPlan.md` (Hyderabadi Dum Biryani, Butter Chicken, etc.). Produce Shorts/Reels-style vertical videos first; add long-form where useful.
5. **Per-video optimization:** 
   - **Title:** Use the standardized format from `youtubeVideoPlan.md`: `[Dish Name] Recipe in [Time] | [Key Style/USP] | Zaayka`.
   - **Description first 2 lines:** Hook + value. Include exact recipe link in first 2–3 lines: `Full recipe: https://www.zaayka.in/recipe/[slug]` and Hindi equivalent where relevant: `हिंदी रेसिपी: https://www.zaayka.in/hi/recipe/[slug]`.
   - **Chapters/timestamps:** Use the 4-chapter format from `youtubeVideoPlan.md`.
   - **Cards/end screen/pinned comment:** Pin a comment with the exact recipe URL and CTA. Add end screen to related video/playlist.
6. **Compliance & quality:** Use only original footage/photos or properly licensed assets. No clickbait medical claims. No copied narration/scripts from competitors.
7. **Measurement:** Track YouTube Studio clicks, watch time, top videos, and GA4 referral traffic/landing pages from YouTube.

### Expected effort per week
- **Setup weeks (1–2):** 3–5 hours/week (channel branding, templates, playlist setup, first video packaging).
- **Ongoing (3–12):** 2–4 hours/week (1 Short/week repurposed from recipe, thumbnail/title/description, pinned comment, community reply).

### Expected result (90 days)
- A branded, searchable Zaayka YouTube presence with 8–12 published videos/Shorts linked to exact recipe pages.
- Incremental referral traffic to recipe pages, better brand recall, and potential video indexing for recipe queries. **No view/subscriber guarantees.**
- Reusable video assets for Instagram/Pinterest.

### Risk note
- **Copyright risk:** Using unlicensed music/footage can cause takedowns. Use YouTube Audio Library/licensed assets only.
- **Low-quality risk:** Thin/slideshow videos may get poor retention. Prioritize clear steps, real home-kitchen visuals, and accurate recipe claims.
- **Policy risk:** Misleading titles/thumbnails hurt trust. Keep titles accurate and match on-page recipe.

---

## Tactic 3 — Pinterest Pins for Each Recipe

### Execution steps
1. **Profile setup (Week 1):** Confirm/access `pinterest.com/zaaykain` (referenced in schema) or create official profile. `[needs real information from the author]`. Complete profile: Zaayka name, logo, website claim/verification, India-relevant board descriptions.
2. **Board architecture:** Create boards by intent: "Indian Dinner Recipes", "Paneer Recipes", "Biryani Recipes", "Dal & Sabzi", "Breakfast Recipes", "Indian Sweets & Snacks", "Hindi Recipes | हिंदी रेसिपी". Keep boards relevant; avoid dumping unrelated content.
3. **Pin asset workflow:** For each recipe, create at least 1 fresh pin image (vertical 1000x1500 preferred) using real home-kitchen photo/original design. No stock-photo deception. Overlay readable dish name; keep branding subtle.
4. **Publish cadence:** 3–5 new pins/week (mix of new recipes and fresh creative for top recipes). Schedule consistently; avoid spammy bursts.
5. **Link integrity:** Every pin links to the exact canonical recipe URL (EN or HI). Do not link all pins to homepage.
6. **UTM tracking:** Use UTMs for campaign tracking where useful, e.g. `?utm_source=pinterest&utm_medium=social&utm_campaign=recipe_pin&utm_content=[slug]`.
7. **Community hygiene:** Repin only relevant, high-quality content sparingly. Focus on owned recipe pins.

### Pinterest Pin Format (Repeatable)

**Title format:**
`[Dish Name] Recipe | [Key Benefit/Style] | Zaayka`
- Examples:
  - `Hyderabadi Dum Biryani Recipe | Authentic Dum Style | Zaayka`
  - `Paneer Butter Masala Recipe | Creamy Restaurant-Style at Home | Zaayka`
  - `दाल तड़का रेसिपी | ढाबा स्टाइल | Zaayka` (for HI pins)

**Description format:**
`[1-line what it is]. Learn how to make [dish] with step-by-step instructions, live cooking timers, and ₹ cost per serving. [1 key tip/ingredient cue]. Full recipe on Zaayka.`
- Rules: natural Indian recipe keywords, no keyword stuffing, no hashtags stuffed into sentence, no misleading claims.
- Example (EN): `Authentic Hyderabadi Chicken Dum Biryani with saffron basmati and crispy birista. Learn how to make it with step-by-step instructions, live cooking timers, and ₹ cost per serving. Key tip: seal the handi for true dum. Full recipe on Zaayka.`
- Example (HI): `घर पर बनाएं असली हैदराबादी चिकन दम बिरयानी। स्टेप-बाय-स्टेप निर्देश, लाइव टाइमर और ₹ कॉस्ट कैलकुलेटर के साथ पूरी रेसिपी ज़ायका पर देखें।`

**Link format:**
- EN: `https://www.zaayka.in/recipe/[slug]`
- HI: `https://www.zaayka.in/hi/recipe/[slug]`
- Optional UTM: `https://www.zaayka.in/recipe/[slug]?utm_source=pinterest&utm_medium=social&utm_campaign=recipe_pin`

### Expected effort per week
- **Setup (Week 1):** 2–3 hours (profile, boards, templates, Canva/Figma template).
- **Ongoing:** 2–3 hours/week (3–5 pins, descriptions, scheduling, comment/analytics check).

### Expected result (90 days)
- 36–60 fresh pins across priority recipes, consistent brand presence, and referral traffic from Pinterest to exact recipe pages.
- Improved discovery for evergreen dish queries over time (Pinterest is a slow-burn channel). **No traffic guarantees.**

### Risk note
- **Spam risk:** Mass pinning, duplicate images, or keyword-stuffed descriptions can reduce distribution. Keep pins fresh and natural.
- **Link quality risk:** Broken/wrong links waste intent. QA every URL before publishing.
- **Image rights risk:** Only use Zaayka-owned/original/licensed images. No stock-photo misrepresentation.

---

## Tactic 4 — Instagram Reels Plan (1 Reel Per Week + Caption Template)

### Execution steps
1. **Profile setup (Week 1):** Confirm/access `@zaayka.in` (referenced in schema) or official handle. `[needs real information from the author]`. Optimize bio: "Authentic Indian Recipes | Live Timers | ₹ Cost per Serving | EN + HI" + link-in-bio to `https://www.zaayka.in` or a relevant recipe/link hub.
2. **Content pillars:** Quick recipe hook, 1 key technique, final plated shot, "full recipe link in bio" CTA. Rotate categories: biryani, paneer, dal, breakfast, snacks, sweets, regional.
3. **Cadence:** **1 Reel per week** (12 Reels in 12 weeks). Repurpose from YouTube Short production to save effort.
4. **Production checklist:** Vertical 9:16, clear first 2 seconds hook, captions/subtitles, real home-kitchen footage, no misleading claims. Include dish name on-screen.
5. **Publishing:** Post at consistent India-evening slot (test based on insights). Add cover image, alt text, location tag only if real/eligible, and 5–10 relevant hashtags.
6. **Community management:** Reply to genuine comments/DMs within 24–48 business hours. No engagement pods, no fake followers, no spammy comment tagging.
7. **Tracking:** Monitor saves, shares, profile visits, link clicks, and referral traffic. Track which dish themes get best saves/shares.

### 12-Reel Weekly Plan (1/week)
| Week | Reel Theme | Recipe/Slug Target | Hook Idea | CTA |
|---|---|---|---|---|
| 1 | Biryani dum technique | `/recipe/hyderabadi-dum-biryani` | "The dum seal mistake most home cooks make" | Full recipe link in bio |
| 2 | Paneer gravy texture | `/recipe/paneer-butter-masala` | "How to get silky paneer gravy at home" | Full recipe link in bio |
| 3 | Dal tadka tempering | `/recipe/dal-tadka` | "The 30-second tadka that changes everything" | Full recipe link in bio |
| 4 | Breakfast speed | `/recipe/masala-dosa` or top breakfast slug | "Crispy dosa, home-kitchen style" | Full recipe link in bio |
| 5 | Chole bhature tip | `/recipe/chole-bhature` | "Dark chole color without tea bags?" | Full recipe link in bio |
| 6 | Snack crunch | `/recipe/crispy-samosa` | "Samosa crust that stays crispy" | Full recipe link in bio |
| 7 | Chicken curry base | `/recipe/butter-chicken` | "Butter chicken: creaminess without heaviness" | Full recipe link in bio |
| 8 | Veg weeknight | `/recipe/aloo-gobhi-matar` | "Aloo gobi that isn't mushy" | Full recipe link in bio |
| 9 | Sweet/festival | `/recipe/kaju-katli` or seasonal | "Kaju katli texture check" | Full recipe link in bio |
| 10 | Rice technique | `/recipe/jeera-rice` or biryani variant | "Fluffy rice, no sticking" | Full recipe link in bio |
| 11 | Regional special | `/recipe/masala-dosa` / regional pick | "South Indian flavor at home" | Full recipe link in bio |
| 12 | Best-of recap | Top performing recipe | "Your most-cooked Zaayka recipe this month" | Full recipe link in bio |

*Adjust slugs to match actual published recipes and seasonal relevance. Confirm exact slugs before posting.*

### Instagram Reel Caption Template (Ready to Use)
```text
[HOOK - 1 line, specific and honest]
Example: "Stop guessing when your biryani dum is done — use this visual cue."

[KEY TAKEAWAY - 1-2 lines]
What you showed in the Reel + one practical tip. Keep it real, no hype.

[RECIPE CTA]
Full step-by-step recipe with live timers & ₹ cost per serving:
https://www.zaayka.in/recipe/[slug]
(हिंदी रेसिपी: https://www.zaayka.in/hi/recipe/[slug])

[SAVE/SHARE CTA]
Save this for your next cook, and share it with someone who loves [dish].

[HASHTAGS - 5-10 relevant, non-spam]
#IndianRecipes #HomeCooking #Zaayka #[DishName]Recipe #[Category] #EasyIndianRecipes #HindiRecipe #StepByStepCooking
```

**Caption rules:** No keyword stuffing, no misleading claims, no "guaranteed viral," no irrelevant trending hashtags. Use only hashtags relevant to the dish/content.

### Expected effort per week
- **Setup (Week 1):** 1–2 hours (bio, highlight covers, template, link-in-bio).
- **Ongoing:** 2–3 hours/week (shoot/edit 1 Reel, write caption, publish, reply to comments, check insights).

### Expected result (90 days)
- 12 consistent Reels building brand familiarity and saves/shares among Indian home-cooking audiences.
- Referral clicks via bio link/story links (if eligible), improved brand searches, and reusable short-form assets. **No follower/virality guarantees.**

### Risk note
- **Engagement quality risk:** Fake followers/engagement pods harm trust and can reduce reach. Grow organically only.
- **Content risk:** Over-edited/unrealistic food visuals damage E-E-A-T. Use real home-kitchen results.
- **Platform risk:** Account sharing/access issues. Secure account with 2FA; confirm owner access `[needs real information from the author]`.

---

## Tactic 5 — Outreach to Indian Food Bloggers & Recipe-Sharing Communities

### Execution steps
1. **Build a small, relevant target list (Week 1–2):** 15–30 Indian food bloggers, YouTube/home chefs, newsletter writers, or community moderators in niches matching Zaayka recipes (biryani, paneer, regional, beginner home cooking). Prioritize relevance over domain metrics.
2. **Qualification checklist:** Real author/site, recent activity, genuine audience, editorial standards, relevant to Indian recipes. Exclude PBNs, link farms, spun-content sites, and "pay for guest post" sellers.
3. **Personalize outreach:** Reference a specific post/recipe they made. Offer a relevant Zaayka recipe to test (e.g., Hyderabadi Dum Biryani or Dal Tadka). Ask for honest feedback, not a guaranteed link.
4. **Value-first angle:** Offer something useful: tested recipe with timers/cost calculator, Hindi/English version, ingredient substitution tip, or original photo/process note. Make it easy for them to verify.
5. **Follow-up:** One polite follow-up after 5–7 business days. If no response, stop. No spamming.
6. **Relationship logging:** Track in a simple sheet: name, site, contact, date sent, response, outcome, notes. No automated mass mail blasts.
7. **Community participation:** Join recipe-sharing communities only where self-promotion is allowed by rules. Share helpful tips first; share Zaayka link only when genuinely relevant and permitted.

### English Outreach Email Template (Ready to Use)
```text
Subject: Recipe test suggestion for [Blog/Community Name] — [Dish Name] from Zaayka

Hi [First Name],

I’m [Your Name] from Zaayka (https://www.zaayka.in), a bilingual Indian recipe platform with step-by-step instructions, live cooking timers, and a ₹ cost-per-serving calculator.

I came across your [specific post/recipe/video name] on [site/platform], and I really liked [specific genuine detail — e.g., your tip on birista crispness / your regional dal variation]. It felt practical and honest.

If it’s useful for your audience, I’d love to suggest our [Dish Name] recipe for you to try or review: https://www.zaayka.in/recipe/[slug] (Hindi version: https://www.zaayka.in/hi/recipe/[slug]). It includes [one concrete value point — e.g., exact dum timing, sensory doneness cues, or ingredient substitutions].

No pressure at all — and no paid placement or link exchange. If you try it, I’d genuinely appreciate any feedback on clarity, timing, or taste. If it’s a good fit for your readers/community, you’re welcome to mention it in your own words.

Thanks for your time,
[Your Name]
[Role], Zaayka
https://www.zaayka.in
hello@zaayka.in
```

### Expected effort per week
- **Weeks 1–2:** 2–3 hours/week (target research, list building, template personalization).
- **Weeks 3–12:** 1.5–3 hours/week (5–8 personalized outreaches, 3–5 follow-ups, relationship tracking, community replies).

### Expected result (90 days)
- 60–100 personalized outreach attempts, 5–15 genuine responses/conversations, and a small number of honest mentions, recipe tests, or community shares. **No link/coverage guarantees.**
- Qualitative feedback on recipes and improved brand awareness in Indian food creator circles.

### Risk note
- **Spam/reputation risk:** Mass generic emails damage brand. Personalize every message and respect no-reply.
- **Policy risk:** Offering money/gifts in exchange for links is a paid link scheme. Never do it. Product samples only if real, disclosed, and not conditional on a link.
- **Relevance risk:** Irrelevant outreach wastes time and can annoy creators. Target only food/cooking-relevant contacts.

---

## Tactic 6 — Listings on Indian Recipe or Food Directories Allowing a Website Link

### Execution steps
1. **Build vetting checklist before submitting anywhere:**
   - Is the platform real, active, and relevant to Indian food/recipes?
   - Does it allow genuine recipe/profile submission or creator listing?
   - Is editorial review/manual moderation present?
   - Is the link contextual (profile/recipe source), not a spammy footer/link farm?
   - Are terms clear about ownership, attribution, and content rights?
   - Is the site indexed and maintained (no obvious spam/ad farm)?
2. **Start with high-trust platforms:** Prioritize well-known Indian food/community platforms with editorial submission processes. Avoid "submit your link to 500 directories" services.
3. **Submit only real Zaayka assets:** Use real recipe, real author/profile (Shahroz Khan / Zaayka), real website URL, real contact email `hello@zaayka.in`. No fake profiles.
4. **Track submissions:** Maintain a sheet: platform, URL, submission type, date, status, link type (nofollow/dofollow/UGC — if visible), notes, next action.
5. **Quality control:** If a platform asks for payment for link placement, reciprocal links, or has low-quality/spam signals, **do not submit**.
6. **Refresh quarterly:** Re-check listings for accuracy, broken links, and duplicates.

### Indian Recipe/Food Directory Guidance (Vetting Criteria & Candidate Platforms)

| Platform (Candidate) | Type | Submission/Link Opportunity | Vetting Notes | Action |
|---|---|---|---|---|
| **Goya (goya.in)** | Indian food media/community | Recipe submission; editorial review; may publish with attribution | Check current submission terms, rights, and attribution format. Use original recipe/photos only. | **Candidate — verify current editorial policy before submitting.** |
| **IndianFoodRecipes.net** | Indian recipe site/community | Recipe submission/contact for bloggers (per their About/FAQ) | Verify editorial quality, response, and link attribution. Do not mass-submit. | **Candidate — verify manually.** |
| **IndianFoods.co.in** | Indian food/recipes | Recipe submission via email/form (per site pages) | Verify ownership, editorial standards, and whether links are contextual. | **Candidate — verify manually.** |
| **Bawarchi Rasoi / similar community recipe sites** | Community recipe platform | User recipe submission | Check moderation quality, spam level, and canonical/duplicate content risk. | **Candidate — low priority; verify quality.** |
| **Desi/Indian food blog communities** | Community/blog | Profile/recipe contribution where editorially accepted | Only where real editorial review exists; no paid guest post networks. | **Candidate — case-by-case.** |

**Important:** The above are **candidate platforms to evaluate**, not guaranteed endorsements or guaranteed link sources. Before any submission, verify current terms, editorial process, and quality. If a platform has become spammy, pay-to-post, or irrelevant, skip it.

### Expected effort per week
- **Weeks 1–2:** 1–2 hours/week (vetting criteria, platform research, sheet setup).
- **Weeks 3–12:** 30–60 min/week (1 quality submission or follow-up, status tracking).

### Expected result (90 days)
- 5–10 vetted submissions, 2–5 accepted listings/mentions/profiles (realistic, variable). **No guarantees.**
- Small but relevant referral/discovery signals and brand citations from food-related contexts.

### Risk note
- **Low-quality directory risk:** Spam directories can harm brand trust and create toxic link patterns. Use strict vetting.
- **Duplicate content risk:** Do not paste full Zaayka recipe text into third-party sites. Submit original summaries, unique adaptations where allowed, or profile links only.
- **Terms/rights risk:** Read submission rights carefully; do not grant broad content ownership unintentionally.

---

## 3) 12-Week Checklist (Weeks 1–12)

| Week | YouTube | Pinterest | Instagram Reels (1/week) | Blogger/Community Outreach | Directory Submissions | Search Console / Analytics Checks |
|---|---|---|---|---|---|---|
| **Week 1** | Confirm `@zaaykain` access; set logo/banner/description; add website `zaayka.in`; create playlists. | Confirm `zaaykain` profile access; claim website; create 5–7 boards; make pin template. | Confirm `@zaayka.in` access; optimize bio/link-in-bio; set Reel template & caption template. | Build target list (15–30); create outreach tracker; confirm `hello@zaayka.in` inbox owner. | Build vetting checklist + candidate platform sheet; reject any paid/link-swap options. | Baseline GSC: clicks, impressions, indexed pages, top queries/pages; GA4 baseline referrals. Confirm GBP eligibility decision (online-only vs eligible) `[needs real information from the author]`. |
| **Week 2** | Publish channel trailer/intro Short; upload first recipe Short from `youtubeVideoPlan.md`; pin recipe link comment. | Publish 3–5 pins for top recipes; QA links to exact `/recipe/[slug]`. | Publish **Reel #1** (Biryani dum). Reply to comments within 48h. | Send 5 personalized outreach emails; log responses. | Vet 3 candidate platforms; submit to 1 high-quality platform if terms are clean. | Check GSC indexing for key recipe pages; confirm sitemap/llms files healthy; annotate baseline. |
| **Week 3** | Publish Short #2 (Paneer); add end screen + playlist; update descriptions with EN/HI links. | Publish 3–5 pins; include 1 HI pin (`/hi/recipe/...`). | Publish **Reel #2** (Paneer gravy). | Send 5 outreaches + 2 follow-ups; engage helpfully in 1–2 communities (no spam). | Follow up on Week 2 submission status; vet 1 more platform. | Review GSC queries for dish terms; check YouTube/Pinterest referral landing pages in GA4. |
| **Week 4** | Publish Short #3 (Dal Tadka); check retention drop-off; improve hook. | Publish 3–5 pins; refresh 1 older top-recipe pin with new creative. | Publish **Reel #3** (Dal tadka). | Send 5 outreaches; record any feedback; update tracker. | Submit to 1 vetted platform/profile if appropriate. | Monthly check: GSC performance delta, indexed pages, crawl issues; note top referral sources. |
| **Week 5** | Publish Short #4 (Breakfast); add to breakfast playlist. | Publish 3–5 pins; test 2 title styles (keep natural). | Publish **Reel #4** (Breakfast). | 5 outreaches + follow-ups; thank any responders; no link pressure. | QA existing listings for NAP/link accuracy. | Check CTR for homepage/recipe pages; review "Last tested on" freshness opportunities (content, not off-page). |
| **Week 6** | Publish Short #5 (Chole Bhature); review top traffic-driving video. | Publish 3–5 pins; ensure all links canonical and working. | Publish **Reel #5** (Chole bhature). | 5 outreaches; prioritize creators who responded positively. | Submit to 1 new vetted platform only if quality is clear. | Check GSC video/index coverage signals; monitor branded query trend. |
| **Week 7** | Publish Short #6 (Snack); add pinned comment CTA to all videos. | Publish 3–5 pins; create board cover consistency. | Publish **Reel #6** (Samosa/snack). | 3–5 outreaches; nurture existing conversations; share useful tip, not just link. | Review submission outcomes; drop any low-quality platforms. | Mid-point review: referrals, top pages, best-performing channel; adjust cadence if needed. |
| **Week 8** | Publish Short #7 (Butter Chicken); optimize titles/descriptions based on Studio data. | Publish 3–5 pins; include seasonal/festival relevance if applicable. | Publish **Reel #7** (Butter chicken). | 5 outreaches; ask for honest recipe-testing feedback where appropriate. | Submit 1 quality listing/profile update. | GSC check: impressions for paneer/biryani/dal queries; GA4 engagement on referred sessions. |
| **Week 9** | Publish Short #8 (Veg weeknight); cross-link to related recipe playlist. | Publish 3–5 pins; refresh underperforming pin descriptions (no stuffing). | Publish **Reel #8** (Aloo gobi/sabzi). | 3–5 outreaches + follow-ups; document any editorial mentions. | Audit all submissions; ensure no duplicate/spammy listings. | Check crawl stats and indexing; verify hreflang/canonical health unchanged. |
| **Week 10** | Publish Short #9 (Sweet); add festival/occasion playlist if relevant. | Publish 3–5 pins; focus on sweets/snacks board. | Publish **Reel #9** (Sweet). | 3–5 outreaches; community participation with helpful answers. | Submit 1 final vetted directory/profile if worthwhile. | Review referral conversions/events (recipe view, timer start, cost calc) by source. |
| **Week 11** | Publish Short #10 (Regional/rice); create "Top 10 Zaayka Recipes" playlist. | Publish 3–5 pins; pin top performers to relevant board sections. | Publish **Reel #10** (Regional/rice). | Follow up on warm leads only; collect testimonials/feedback (no fake reviews). | Clean tracker; record accepted/pending/rejected. | GSC: check query growth, page performance, manual actions/security issues (should be none). |
| **Week 12** | Publish recap/community Short; compile 90-day YouTube learnings. | Publish 3–5 pins; audit top 10 pins by clicks/saves. | Publish **Reel #11** (best-of) and **Reel #12** (recap/next-month teaser) *or shift Reel #12 to Week 13 if strict 1/week; default plan keeps 1/week with Week 12 as Reel #12*. | Send final thank-you follow-ups; plan next-quarter relationships. | Final directory audit: keep quality listings, remove/avoid low-quality ones. | 90-day report: GSC clicks/impressions/indexing, GA4 referrals, top channels/pages, lessons, next 90-day plan. |

**Note on Reel count:** The plan is **1 Reel per week**. The table above lists Reel #1–#12 across Weeks 1–12 (12 Reels total). If a week is missed, do not "catch up" by spamming; resume next week.

---

## 4) Repository / File Note

### Files inspected (read-only, for grounding)
- `src/components/SEOHead.jsx` — canonical/site URL, hreflang, meta handling.
- `src/utils/seoMetadata.js` — homepage metadata and site URL constants.
- `src/utils/schemaGenerator.js` — organization/contact schema, `hello@zaayka.in`.
- `src/utils/recipeJsonLd.js` — sameAs social handles (Pinterest/YouTube/Instagram/Facebook), contact.
- `src/pages/LegalPage.jsx` — registered address, `hello@zaayka.in`, editorial/contact policies.
- `src/pages/AuthorPage.jsx` — author/founder details, contact, location.
- `src/pages/RecipeDetailPage.jsx` — recipe URL structure, share links.
- `src/components/Footer.jsx` — footer nav and language switch.
- `src/context/LanguageContext.jsx` and `src/utils/routes.js` — bilingual route behavior.
- `src/data/youtubeVideoPlan.md` — existing top 10 YouTube video mapping.
- `src/data/initialRecipes.js` (presence/structure) — recipe inventory.
- `public/robots.txt` — crawl rules/sitemaps/llms references.
- `package.json` — build/prerender scripts.

### Files created
- `offpage-seo-plan-india.md` — this 90-day off-page SEO plan (white-hat, India-focused, 12-week checklist, templates, and risk/effort/result breakdown).

### Items requiring author confirmation (`[needs real information from the author]`)
- GBP eligibility: Is any Zaayka location/service area real, customer-facing, and eligible under Google Business Profile rules?
- Public business phone/WhatsApp for profiles (if any).
- Ownership/access to social handles referenced in code: `@zaaykain` (YouTube/Pinterest), `@zaayka.in` (Instagram/Facebook).
- Confirmation that registered address is appropriate for public business listings (and not only legal correspondence).
- Any existing partnerships, press mentions, or community memberships that should be leveraged first.

---

*This plan is intentionally white-hat and conservative. It prioritizes trust, relevance, and consistency over volume. No paid links, no link exchanges, no spammy guest posts, and no fabricated claims.*
