# Photo briefs — one per recipe (author own photos only)

**Status (2026-12-13):** 7 recipes have a real photo; 67 show an AI-generated
placeholder dish image at `public/images/recipes/<slug>.webp`; `masoor-dal-tadka`,
`homestyle-vegetable-sambar`, `punjabi-aloo-paratha`, `delhi-style-pani-puri`,
`homestyle-pepper-rasam`, `homestyle-rava-upma`, `gujarati-methi-thepla`,
`maharashtrian-kesar-shrikhand`, `bengali-rasgulla`, `homestyle-jalebi`,
`maharashtrian-puran-poli`, `mumbai-style-sev-puri` and `kerala-style-payasam`
show designed "Photo coming soon" cards (no photo exists yet for any of them —
the older "Photo coming
soon" SVG cards remain in `public/images/thumbnails/` but are no longer referenced).
These briefs remain the shoot list for replacing each placeholder with a real photo —
see `photos/README.md` for the one-command delivery workflow.
**Rule for every brief:** shoot the actual home-cooked dish only. No stock photos, no AI images,
no garnish that is not in the recipe.

**Delivery spec (all briefs):** photo of the cooked dish, at least 1200 px wide, any
common format (JPEG / PNG / WebP). Save it as `photos/incoming/<slug>.jpg` and run
`npm run photos:intake` — it centre-crops to the site's standard WebP variants
(1200x900 base, 400x300 card, 1200x630 og) in `public/images/recipes/` and strips EXIF.
Then run `npm test`. (`image_url` already points at these files — no data edit needed.)

**Light (all briefs):** window daylight, soft shadows, no flash. Wipe the vessel rim clean before shooting.

**Coverage:** 87 recipes — 7 with a verified real photo, 67 with an AI-generated placeholder image, 13 with a designed placeholder card (no real photo exists yet in history or author-photos/).

Variety check (enforced by the generator): within each category, no two recipes share both vessel and angle; 10 different surfaces are used across the set.

## Biryani

### `lucknowi-chicken-biryani` — Chicken Biryani (Lucknowi Style, Dum Cooked)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/lucknowi-chicken-biryani.webp`
- **Vessel:** steel thali
- **Surface:** brass tray
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** coriander leaves; whole spices from the recipe
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Chicken Biryani (Lucknowi Style, Dum Cooked) served in a steel thali on brass tray
- **Alt text (HI):** चिकन बिरयानी (लखनऊई शैली, दम से पकी) — पीतल ट्रे पर स्टील थाली में परोसी हुई

## Biryani & Rice Dishes

### `mutton-dum-biryani` — Mutton Dum Biryani Recipe (Hyderabadi Style)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/mutton-dum-biryani.webp`
- **Vessel:** steel thali
- **Surface:** dark slate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** mint leaves; fried onions (only if in recipe)
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Mutton Dum Biryani Recipe (Hyderabadi Style) served in a steel thali on dark slate
- **Alt text (HI):** मटन दम बिरयानी रेसिपी (हैदराबादी स्टाइल) — गहरा स्लेट पर स्टील थाली में परोसी हुई

## Celebration Veg Feast

### `mix-veg-sabzi` — Mix Veg Recipe Restaurant Style (Shahi Makhani)

- **Status:** photo exists: `/images/recipes/mix-veg-sabzi.webp`
- **Target file:** `public/images/recipes/mix-veg-sabzi.webp`
- **Vessel:** steel thali
- **Surface:** brass tray
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** whole spices from the recipe; steel spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Mix Veg Recipe Restaurant Style (Shahi Makhani) served in a steel thali on brass tray
- **Alt text (HI):** शाही मिक्स वेज सब्ज़ी — पीतल ट्रे पर स्टील थाली में परोसी हुई

## Chaat & Street Food

### `dahi-bhalla` — Dahi Bhalla Recipe (Soft Bhalle, Sweet Dahi)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/dahi-bhalla.webp`
- **Vessel:** steel thali
- **Surface:** light kitchen counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** silver plate edge; rose petals (only if already in recipe)
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Dahi Bhalla Recipe (Soft Bhalle, Sweet Dahi) served in a steel thali on light kitchen counter
- **Alt text (HI):** दही भल्ला रेसिपी (नरम भल्ले, मीठा दही) — हल्का रसोई काउंटर पर स्टील थाली में परोसी हुई

### `aloo-pyaaz-pakora` — Aloo Pyaaz Pakora Recipe (Crisp Onion Fritters)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/aloo-pyaaz-pakora.webp`
- **Vessel:** banana leaf
- **Surface:** steel plate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** mint chutney bowl (only if served); lemon wedge
- **Colour palette:** street-food colours: chutney greens, tamarind browns, golden fried tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Aloo Pyaaz Pakora Recipe (Crisp Onion Fritters) served in a banana leaf on steel plate
- **Alt text (HI):** आलू प्याज़ पकोड़ा रेसिपी (कुरकुरे प्याज़ पकोड़े) — स्टील प्लेट पर केले का पत्ता में परोसी हुई

## Chai & Festive Favorite

### `crispy-samosa` — Halwai Style Samosa Recipe (Crispy, No Blisters)

- **Status:** photo exists: `/images/recipes/crispy-samosa.webp`
- **Target file:** `public/images/recipes/crispy-samosa.webp`
- **Vessel:** steel thali
- **Surface:** polished wood table
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** chopped onion bowl (only if served); lemon wedge
- **Colour palette:** street-food colours: chutney greens, tamarind browns, golden fried tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Halwai Style Samosa Recipe (Crispy, No Blisters) served in a steel thali on polished wood table
- **Alt text (HI):** हलवाई स्टाइल क्रिस्पी समोसा — पॉलिश लकड़ी मेज़ पर स्टील थाली में परोसी हुई

## Chicken Curry

### `home-style-chicken-curry` — Home-Style Chicken Curry (Onion Tomato Base)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/home-style-chicken-curry.webp`
- **Vessel:** steel thali
- **Surface:** brass tray
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** whole spices from the recipe; steel spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Home-Style Chicken Curry (Onion Tomato Base) served in a steel thali on brass tray
- **Alt text (HI):** घर जैसा चिकन करी (प्याज-टमाटर बेस) — पीतल ट्रे पर स्टील थाली में परोसी हुई

## Chutney & Condiment

### `imli-ki-chutney` — Imli Ki Chutney (Sweet & Tangy Tamarind Saunth)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/imli-ki-chutney.webp`
- **Vessel:** steel thali
- **Surface:** light kitchen counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** cardamom pods; pistachio slivers
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Imli Ki Chutney (Sweet & Tangy Tamarind Saunth) served in a steel thali on light kitchen counter
- **Alt text (HI):** इमली की चटनी (खट्टी-मीठी सोंठ चटनी) — हल्का रसोई काउंटर पर स्टील थाली में परोसी हुई

## Classic Veg Gravy

### `matar-paneer` — Shahi Matar Paneer Recipe (Restaurant Style)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/matar-paneer.webp`
- **Vessel:** steel thali
- **Surface:** white marble counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** kasuri methi leaves (only if in recipe); steel spoon
- **Colour palette:** orange-red gravy with white paneer contrast
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Shahi Matar Paneer Recipe (Restaurant Style) served in a steel thali on white marble counter
- **Alt text (HI):** शाही मटर पनीर — सफ़ेद संगमरमर काउंटर पर स्टील थाली में परोसी हुई

### `shahi-dum-aloo` — Shahi Dum Aloo Recipe (Royal Gravy Potatoes)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/shahi-dum-aloo.webp`
- **Vessel:** banana leaf
- **Surface:** brass tray
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** fresh coriander; steel serving spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Shahi Dum Aloo Recipe (Royal Gravy Potatoes) served in a banana leaf on brass tray
- **Alt text (HI):** शाही दम आलू रेसिपी (शाही ग्रेवी आलू) — पीतल ट्रे पर केले का पत्ता में परोसी हुई

## Comfort & Family Feast

### `veg-pulao` — Veg Pulao Recipe (Ghee Basmati, 50 Min)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/veg-pulao.webp`
- **Vessel:** steel thali
- **Surface:** light kitchen counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** mint leaves; fried onions (only if in recipe)
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Veg Pulao Recipe (Ghee Basmati, 50 Min) served in a steel thali on light kitchen counter
- **Alt text (HI):** वेजीटेबल पुलाव — हल्का रसोई काउंटर पर स्टील थाली में परोसी हुई

### `induction-veg-pulao` — Induction Veg Pulao: Fluffy Rice on an Induction Cooktop

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/induction-veg-pulao.webp`
- **Vessel:** banana leaf
- **Surface:** banana leaf
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; steel spoon
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Induction Veg Pulao: Fluffy Rice on an Induction Cooktop served in a banana leaf on banana leaf
- **Alt text (HI):** इंडक्शन वेज पुलाव: इंडक्शन कुकटॉप पर खिला चावल — केले का पत्ता पर केले का पत्ता में परोसी हुई

## Delhi Street Chaat

### `delhi-style-crispy-aloo-tikki-chaat` — Delhi Street-Style Crispy Aloo Tikki Chaat

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/delhi-style-crispy-aloo-tikki-chaat.webp`
- **Vessel:** steel thali
- **Surface:** polished wood table
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** mint chutney bowl (only if served); lemon wedge
- **Colour palette:** street-food colours: chutney greens, tamarind browns, golden fried tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Delhi Street-Style Crispy Aloo Tikki Chaat served in a steel thali on polished wood table
- **Alt text (HI):** दिल्ली स्टाइल कुरकुरी आलू टिक्की चाट — पॉलिश लकड़ी मेज़ पर स्टील थाली में परोसी हुई

## Desserts

### `gulab-jamun` — Soft Gulab Jamun from Milk Powder (Home Method)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/gulab-jamun.webp`
- **Vessel:** steel thali
- **Surface:** steel plate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** cardamom pods; pistachio slivers
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Soft Gulab Jamun from Milk Powder (Home Method) served in a steel thali on steel plate
- **Alt text (HI):** मिल्क पाउडर से बनी नरम गुलाब जामुन (घर का तरीका) — स्टील प्लेट पर स्टील थाली में परोसी हुई

### `eggless-ice-cream-cake` — Eggless Ice Cream Cake (No Oven Needed, Home Version)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/eggless-ice-cream-cake.webp`
- **Vessel:** banana leaf
- **Surface:** linen cloth over wood
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; linen napkin edge
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Eggless Ice Cream Cake (No Oven Needed, Home Version) served in a banana leaf on linen cloth over wood
- **Alt text (HI):** एगलेस आइसक्रीम केक (ओवन नहीं, घर का तरीका) — लकड़ी पर लिनन कपड़ा पर केले का पत्ता में परोसी हुई

## Diwali & Puja Special

### `besan-ladoo` — Besan Ladoo Recipe (Danedar, Diwali Special)

- **Status:** photo exists: `/images/recipes/besan-ladoo.webp`
- **Target file:** `public/images/recipes/besan-ladoo.webp`
- **Vessel:** steel thali
- **Surface:** woven mat
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** silver plate edge; rose petals (only if already in recipe)
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Besan Ladoo Recipe (Danedar, Diwali Special) served in a steel thali on woven mat
- **Alt text (HI):** दानेदार बेसन लड्डू — बुनी चटाई पर स्टील थाली में परोसी हुई

## Diwali Mithai

### `kaju-katli` — Silver Leaf Kaju Katli (Cashew Diamond Fudge)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/kaju-katli.webp`
- **Vessel:** steel thali
- **Surface:** brass tray
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** cardamom pods; pistachio slivers
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Silver Leaf Kaju Katli (Cashew Diamond Fudge) served in a steel thali on brass tray
- **Alt text (HI):** काजू कतली — पीतल ट्रे पर स्टील थाली में परोसी हुई

## Dosa & Breakfast

### `crispy-masala-dosa` — Crispy Masala Dosa with Spiced Potato Masala

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/crispy-masala-dosa.webp`
- **Vessel:** steel thali
- **Surface:** steel plate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** whole spices from the recipe; steel spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Crispy Masala Dosa with Spiced Potato Masala served in a steel thali on steel plate
- **Alt text (HI):** कुरकुरा मसाला दोसा (मसालेदार आलू भरावन के साथ) — स्टील प्लेट पर स्टील थाली में परोसी हुई

## Dum Biryani & Rice

### `tikka-dum-biryani` — Paneer Tikka Dum Biryani (Smoky Layered Rice)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/tikka-dum-biryani.webp`
- **Vessel:** steel thali
- **Surface:** linen cloth over wood
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** fresh coriander sprig; steel serving spoon
- **Colour palette:** orange-red gravy with white paneer contrast
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Paneer Tikka Dum Biryani (Smoky Layered Rice) served in a steel thali on linen cloth over wood
- **Alt text (HI):** पनीर टिक्का दम बिरयानी (स्मोकी लेयर्ड राइस) — लकड़ी पर लिनन कपड़ा पर स्टील थाली में परोसी हुई

## Egg Curry

### `anda-curry` — Anda Curry (Indian Egg Curry, Home Style)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/anda-curry.webp`
- **Vessel:** steel thali
- **Surface:** woven mat
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** fresh coriander; steel serving spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Anda Curry (Indian Egg Curry, Home Style) served in a steel thali on woven mat
- **Alt text (HI):** अंडा करी (भारतीय घर जैसी अंडा करी) — बुनी चटाई पर स्टील थाली में परोसी हुई

## Eid & Celebration Special

### `hyderabadi-dum-biryani` — Hyderabadi Chicken Dum Biryani

- **Status:** photo exists: `/images/recipes/hyderabadi-dum-biryani.webp`
- **Target file:** `public/images/recipes/hyderabadi-dum-biryani.webp`
- **Vessel:** steel thali
- **Surface:** banana leaf
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; steel spoon
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Hyderabadi Chicken Dum Biryani served in a steel thali on banana leaf
- **Alt text (HI):** शाही दम बिरयानी — केले का पत्ता पर स्टील थाली में परोसी हुई

## Festive Sweets

### `mysore-pak` — Mysore Pak (Soft Ghee Sweet, Home Method)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/mysore-pak.webp`
- **Vessel:** steel thali
- **Surface:** matte ceramic tile
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** cardamom pods; pistachio slivers
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Mysore Pak (Soft Ghee Sweet, Home Method) served in a steel thali on matte ceramic tile
- **Alt text (HI):** मेसुरे पाख (नरम घी मीठा, घर का तरीका) — मैट सिरेमिक टाइल पर स्टील थाली में परोसी हुई

### `malai-barfi` — Malai Barfi at Home: Soft, Milky, Simple

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/malai-barfi.webp`
- **Vessel:** banana leaf
- **Surface:** linen cloth over wood
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** cardamom pods; pistachio slivers
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Malai Barfi at Home: Soft, Milky, Simple served in a banana leaf on linen cloth over wood
- **Alt text (HI):** मलाई बर्फी घर पर: नरम, दूधिया, आसान — लकड़ी पर लिनन कपड़ा पर केले का पत्ता में परोसी हुई

### `mathri-meethi-feni` — Mathri Recipe (Khasta Mathri & Meethi Feni)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/mathri-meethi-feni.webp`
- **Vessel:** ceramic bowl
- **Surface:** polished wood table
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** silver plate edge; rose petals (only if already in recipe)
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Mathri Recipe (Khasta Mathri & Meethi Feni) served in a ceramic bowl on polished wood table
- **Alt text (HI):** मठरी रेसिपी (खस्ता मठरी और मीठी फेणी) — पॉलिश लकड़ी मेज़ पर सिरेमिक कटोरा में परोसी हुई

### `kesari-phirni` — Kesari Phirni Recipe (Saffron Rice Pudding)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/kesari-phirni.webp`
- **Vessel:** brass plate
- **Surface:** woven mat
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** steel spoon; cardamom pods
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Kesari Phirni Recipe (Saffron Rice Pudding) served in a brass plate on woven mat
- **Alt text (HI):** केसरी फिरनी रेसिपी (केसर चावल पुडिंग) — बुनी चटाई पर पीतल प्लेट में परोसी हुई

### `sheer-khurma` — Sheer Khurma Recipe (Vermicelli Milk Dessert)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/sheer-khurma.webp`
- **Vessel:** small kadhai
- **Surface:** matte ceramic tile
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** silver plate edge; rose petals (only if already in recipe)
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Sheer Khurma Recipe (Vermicelli Milk Dessert) served in a small kadhai on matte ceramic tile
- **Alt text (HI):** शीर खुरमा रेसिपी (सेवइयाँ दूध मिठाई) — मैट सिरेमिक टाइल पर छोटी कड़ाही में परोसी हुई

### `kesari-thandai` — Kesari Thandai Recipe (Almond Saffron Drink)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/kesari-thandai.webp`
- **Vessel:** handi
- **Surface:** banana leaf
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** cardamom pods; pistachio slivers
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Kesari Thandai Recipe (Almond Saffron Drink) served in a handi on banana leaf
- **Alt text (HI):** केसरी ठंडई रेसिपी (बादाम केसर पेय) — केले का पत्ता पर हांडी में परोसी हुई

### `seviyan-kheer` — Seviyan Kheer Recipe (Vermicelli Pudding)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/seviyan-kheer.webp`
- **Vessel:** slate board
- **Surface:** linen cloth over wood
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** silver plate edge; rose petals (only if already in recipe)
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Seviyan Kheer Recipe (Vermicelli Pudding) served in a slate board on linen cloth over wood
- **Alt text (HI):** सेवइयाँ खीर रेसिपी (सेवइयाँ पुडिंग) — लकड़ी पर लिनन कपड़ा पर स्लेट बोर्ड में परोसी हुई

### `ukadiche-modak` — Ukadiche Modak Recipe (Steamed Rice Flour Modak)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/ukadiche-modak.webp`
- **Vessel:** wooden board
- **Surface:** light kitchen counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** silver plate edge; rose petals (only if already in recipe)
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Ukadiche Modak Recipe (Steamed Rice Flour Modak) served in a wooden board on light kitchen counter
- **Alt text (HI):** उकड़ीचे मोदक रेसिपी (भापे चावल आटा मोदक) — हल्का रसोई काउंटर पर लकड़ी बोर्ड में परोसी हुई

### `maharashtrian-kesar-shrikhand` — Maharashtrian Kesar Shrikhand with Hung Curd

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/maharashtrian-kesar-shrikhand.webp`
- **Vessel:** steel bowl
- **Surface:** dark slate
- **Camera angle:** three-quarter (45°)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** small bowl of sliced nuts (garnish is in the recipe); saffron strands on top
- **Colour palette:** pale gold cream with green pistachio flecks
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Maharashtrian Kesar Shrikhand with hung curd served in a steel bowl on dark slate
- **Alt text (HI):** महाराष्ट्रीयन केसर श्रीखंड (टंगे दही के साथ) — गहरे स्लेट पर स्टील कटोरे में परोसा हुआ

### `bengali-rasgulla` — Bengali Rasgulla with Chenna in Cardamom Syrup

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/bengali-rasgulla.webp`
- **Vessel:** brass bowl
- **Surface:** brass tray
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** small bowl of syrup (syrup is served with the dish); cardamom pods (in the syrup)
- **Colour palette:** pale cream balls in clear syrup with green pistachio flecks
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Bengali Rasgulla in cardamom syrup served in a brass bowl on a brass tray
- **Alt text (HI):** बंगाली रसगुल्ला (इलायची चाशनी में) — पीतल ट्रे पर पीतल कटोरे में परोसा हुआ

### `homestyle-jalebi` — Homestyle Crispy Jalebi in Saffron Syrup

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/homestyle-jalebi.webp`
- **Vessel:** steel plate
- **Surface:** banana leaf
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** pistachio slivers (garnish is in the recipe)
- **Colour palette:** deep orange-gold spirals with a syrup sheen
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Homestyle Crispy Jalebi in saffron syrup served on a steel plate over a banana leaf
- **Alt text (HI):** घर जैसी कुरकुरी जलेबी (केसर चाशनी में) — केले के पत्ते पर स्टील प्लेट में परोसी हुई

### `maharashtrian-puran-poli` — Maharashtrian Puran Poli with Chana Dal & Jaggery

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/maharashtrian-puran-poli.webp`
- **Vessel:** steel thali
- **Surface:** light kitchen counter
- **Camera angle:** three-quarter (45°)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** small bowl of melted ghee (ghee is poured over this poli)
- **Colour palette:** golden-brown flatbread with darker roasted spots
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Maharashtrian Puran Poli with chana dal and jaggery filling served in a steel thali on a light kitchen counter
- **Alt text (HI):** महाराष्ट्रीयन पूरण पोली (चना दाल और गुड़ के साथ) — हल्के रसोई काउंटर पर स्टील थाली में परोसी हुई

### `kerala-style-payasam` — Kerala Style Payasam with Rice & Jaggery

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/kerala-style-payasam.webp`
- **Vessel:** brass bowl
- **Surface:** woven mat
- **Camera angle:** three-quarter (45°)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** small bowl of ghee-fried cashews and raisins (garnish is in the recipe)
- **Colour palette:** creamy beige with golden cashews and dark raisins
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Kerala Style Payasam with rice and jaggery served in a brass bowl on a woven mat
- **Alt text (HI):** केरल स्टाइल पायसम (चावल और गुड़ के साथ) — बुनी चटाई पर पीतल कटोरे में परोसा हुआ

## Fish Curry

### `fish-curry` — Homestyle Fish Curry (Onion-Tomato Gravy)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/fish-curry.webp`
- **Vessel:** steel thali
- **Surface:** dark slate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; linen napkin edge
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Homestyle Fish Curry (Onion-Tomato Gravy) served in a steel thali on dark slate
- **Alt text (HI):** घर जैसा फिश करी (प्याज-टमाटर ग्रेवी) — गहरा स्लेट पर स्टील थाली में परोसी हुई

### `easy-fish-curry` — Easy Fish Curry (Coconut or Tomato Base, Home Style)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/easy-fish-curry.webp`
- **Vessel:** banana leaf
- **Surface:** polished wood table
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** fresh coriander; steel serving spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Easy Fish Curry (Coconut or Tomato Base, Home Style) served in a banana leaf on polished wood table
- **Alt text (HI):** आसान मछली करी (नारियल या टमाटर बेस, घर जैसी) — पॉलिश लकड़ी मेज़ पर केले का पत्ता में परोसी हुई

## Gujarati Snacks & Breakfast

### `gujarati-khaman-dhokla` — Soft & Spongy Gujarati Khaman Dhokla (Steamed Besan Snack)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/gujarati-khaman-dhokla.webp`
- **Vessel:** steel thali
- **Surface:** dark slate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** fresh coriander; steel serving spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Soft & Spongy Gujarati Khaman Dhokla (Steamed Besan Snack) served in a steel thali on dark slate
- **Alt text (HI):** नरम और स्पंजी गुजराती खमन ढोकला (स्टीम्ड बेसन स्नैक) — गहरा स्लेट पर स्टील थाली में परोसी हुई

### `gujarati-methi-thepla` — Gujarati Methi Thepla with Fenugreek Leaves

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/gujarati-methi-thepla.webp`
- **Vessel:** steel plate
- **Surface:** banana leaf
- **Camera angle:** three-quarter (45°)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** small bowl of curd; pickle portion (only if served)
- **Colour palette:** golden-brown flatbread with green methi flecks
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Gujarati Methi Thepla with fenugreek leaves served on a steel plate over a banana leaf
- **Alt text (HI):** गुजराती मेथी थेपला (मेथी के पत्तों के साथ) — केले के पत्ते पर स्टील प्लेट में परोसा हुआ

## Halwai Street Snacks

### `halwai-style-crispy-khasta-moong-dal-kachori` — Halwai-Style Crispy Khasta Moong Dal Kachori

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/halwai-style-crispy-khasta-moong-dal-kachori.webp`
- **Vessel:** steel thali
- **Surface:** linen cloth over wood
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** steel spoon; lemon wedges
- **Colour palette:** yellow-orange with green accents
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Halwai-Style Crispy Khasta Moong Dal Kachori served in a steel thali on linen cloth over wood
- **Alt text (HI):** हलवाई जैसी खस्ता मूंग दाल कचौरी — लकड़ी पर लिनन कपड़ा पर स्टील थाली में परोसी हुई

## Healthy Snacks

### `edamame` — Garlic Chili Edamame (Steamed Snack)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/edamame.webp`
- **Vessel:** steel thali
- **Surface:** matte ceramic tile
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** fresh coriander; steel serving spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Garlic Chili Edamame (Steamed Snack) served in a steel thali on matte ceramic tile
- **Alt text (HI):** लहसुन मिर्च एडेमे (स्टीम्ड स्नैक) — मैट सिरेमिक टाइल पर स्टील थाली में परोसी हुई

### `masala-edamame` — Masala Edamame (Spiced Soybeans, Indian Style)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/masala-edamame.webp`
- **Vessel:** banana leaf
- **Surface:** linen cloth over wood
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** whole spices from the recipe; steel spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Masala Edamame (Spiced Soybeans, Indian Style) served in a banana leaf on linen cloth over wood
- **Alt text (HI):** मसाला एडामे (भारतीय स्टाइल स्पाइसी सोयाबीन) — लकड़ी पर लिनन कपड़ा पर केले का पत्ता में परोसी हुई

## Healthy Street Food & Dumplings

### `bina-maida-atta-veg-momos-in-kadhai` — Whole Wheat (Atta) Veg Momos in Kadhai (No Maida)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/bina-maida-atta-veg-momos-in-kadhai.webp`
- **Vessel:** steel thali
- **Surface:** brass tray
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** steel spoon; fresh coriander
- **Colour palette:** street-food colours: chutney greens, tamarind browns, golden fried tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Whole Wheat (Atta) Veg Momos in Kadhai (No Maida) served in a steel thali on brass tray
- **Alt text (HI):** कढ़ाई में बिना मैदा गेहूं के आटे के वेज मोमोज़ — पीतल ट्रे पर स्टील थाली में परोसी हुई

## Highway Dhaba Classics

### `dhaba-style-yellow-dal-tadka-15-mins` — Dhaba Dal Tadka Recipe in Cooker (Double Tadka)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/dhaba-style-yellow-dal-tadka-15-mins.webp`
- **Vessel:** steel thali
- **Surface:** matte ceramic tile
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** tadka ladle; onion rings (only if served with dish)
- **Colour palette:** yellow-orange with green accents
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Dhaba Dal Tadka Recipe in Cooker (Double Tadka) served in a steel thali on matte ceramic tile
- **Alt text (HI):** 15-मिनट ढाबा स्टाइल पीली दाल तड़का — मैट सिरेमिक टाइल पर स्टील थाली में परोसी हुई

### `induction-dal-tadka-pan` — Dal Tadka on Induction: Pan Method, No Cooker

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/induction-dal-tadka-pan.webp`
- **Vessel:** banana leaf
- **Surface:** white marble counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** steel spoon; lemon wedges
- **Colour palette:** yellow-orange with green accents
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Dal Tadka on Induction: Pan Method, No Cooker served in a banana leaf on white marble counter
- **Alt text (HI):** इंडक्शन पर दाल तड़का: पैन विधि, बिना कुकर — सफ़ेद संगमरमर काउंटर पर केले का पत्ता में परोसी हुई

## Holi & Diwali Festive Sweets

### `mawa-gujiya` — Crispy Mawa Gujiya (Karanji)

- **Status:** photo exists: `/images/recipes/mawa-gujiya.webp`
- **Target file:** `public/images/recipes/mawa-gujiya.webp`
- **Vessel:** steel thali
- **Surface:** steel plate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** cardamom pods; pistachio slivers
- **Colour palette:** warm golds and cream
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Crispy Mawa Gujiya (Karanji) served in a steel thali on steel plate
- **Alt text (HI):** मावा गुजिया — स्टील प्लेट पर स्टील थाली में परोसी हुई

## Homestyle Veg Classic

### `aloo-gobhi-matar` — Dhaba Style Aloo Gobhi Matar (Dry Sabzi, 35 Min)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/aloo-gobhi-matar.webp`
- **Vessel:** steel thali
- **Surface:** banana leaf
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** whole spices from the recipe; steel spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Dhaba Style Aloo Gobhi Matar (Dry Sabzi, 35 Min) served in a steel thali on banana leaf
- **Alt text (HI):** ढाबा स्टाइल आलू गोभी मटर — केले का पत्ता पर स्टील थाली में परोसी हुई

### `induction-aloo-matar-sabzi` — Induction Aloo Matar Sabzi at Home (Dry, No Gas)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/induction-aloo-matar-sabzi.webp`
- **Vessel:** banana leaf
- **Surface:** matte ceramic tile
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; linen napkin edge
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Induction Aloo Matar Sabzi at Home (Dry, No Gas) served in a banana leaf on matte ceramic tile
- **Alt text (HI):** इंडक्शन आलू मटर सब्जी घर पर (सूखी, बिना गैस) — मैट सिरेमिक टाइल पर केले का पत्ता में परोसी हुई

## Homestyle Veg Delicacy

### `bhindi-do-pyaza` — Bhindi Do Pyaza Recipe (Non-Slimy, 35 Min)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/bhindi-do-pyaza.webp`
- **Vessel:** steel thali
- **Surface:** light kitchen counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** whole spices from the recipe; steel spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Bhindi Do Pyaza Recipe (Non-Slimy, 35 Min) served in a steel thali on light kitchen counter
- **Alt text (HI):** चटपटी भिंडी दो प्याज़ा — हल्का रसोई काउंटर पर स्टील थाली में परोसी हुई

## Indo-Chinese Favourites

### `veg-fried-rice` — Indo-Chinese Veg Fried Rice (Non-Sticky, High-Heat Home Style)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/veg-fried-rice.webp`
- **Vessel:** steel thali
- **Surface:** woven mat
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** mint leaves; fried onions (only if in recipe)
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Indo-Chinese Veg Fried Rice (Non-Sticky, High-Heat Home Style) served in a steel thali on woven mat
- **Alt text (HI):** इंडो-चाइनीज़ वेज फ्राइड राइस (नॉन-स्टिकी, घर की विधि) — बुनी चटाई पर स्टील थाली में परोसी हुई

### `veg-manchurian` — Veg Manchurian (Dry and Gravy Versions)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/veg-manchurian.webp`
- **Vessel:** banana leaf
- **Surface:** white marble counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; linen napkin edge
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Veg Manchurian (Dry and Gravy Versions) served in a banana leaf on white marble counter
- **Alt text (HI):** वेज मंचूरियन (सूखा और ग्रेवी दोनों विधाएँ) — सफ़ेद संगमरमर काउंटर पर केले का पत्ता में परोसी हुई

## Instant South Indian Breakfast

### `instant-suji-rava-uttapam-without-curd` — Rava Uttapam Recipe Without Curd (5 Min Batter)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/instant-suji-rava-uttapam-without-curd.webp`
- **Vessel:** steel thali
- **Surface:** dark slate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** chopped onion bowl (only if served); lemon wedge
- **Colour palette:** street-food colours: chutney greens, tamarind browns, golden fried tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Rava Uttapam Recipe Without Curd (5 Min Batter) served in a steel thali on dark slate
- **Alt text (HI):** बिना दही और बिना फर्मेंटेशन के झटपट सूजी उत्तपम — गहरा स्लेट पर स्टील थाली में परोसी हुई

## Kadhi

### `punjabi-kadhi-pakora` — Punjabi Kadhi Pakora (Besan Curry with Fritters)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/punjabi-kadhi-pakora.webp`
- **Vessel:** steel thali
- **Surface:** woven mat
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedges; fresh coriander
- **Colour palette:** yellow-orange with green accents
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Punjabi Kadhi Pakora (Besan Curry with Fritters) served in a steel thali on woven mat
- **Alt text (HI):** पंजाबी कढ़ी पकौड़े (बेसन करी और पकौड़े) — बुनी चटाई पर स्टील थाली में परोसी हुई

## Mutton Curry

### `mutton-curry` — Homestyle Mutton Curry (Slow-Simmered)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/mutton-curry.webp`
- **Vessel:** steel thali
- **Surface:** steel plate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** whole spices from the recipe; steel spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Homestyle Mutton Curry (Slow-Simmered) served in a steel thali on steel plate
- **Alt text (HI):** घर जैसा मटन करी (धीमी आंच पर पकी) — स्टील प्लेट पर स्टील थाली में परोसी हुई

### `kashmiri-mutton-rogan-josh` — Kashmiri Mutton Rogan Josh (Home Method)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/kashmiri-mutton-rogan-josh.webp`
- **Vessel:** banana leaf
- **Surface:** light kitchen counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; linen napkin edge
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Kashmiri Mutton Rogan Josh (Home Method) served in a banana leaf on light kitchen counter
- **Alt text (HI):** काश्मीरी मटन रोगन जोश (घर की विधि) — हल्का रसोई काउंटर पर केले का पत्ता में परोसी हुई

## North Indian Special

### `restaurant-style-dal-makhani-cooker` — Creamy Dal Makhani Recipe in Cooker (Restaurant Style)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/restaurant-style-dal-makhani-cooker.webp`
- **Vessel:** steel thali
- **Surface:** steel plate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** steel spoon; lemon wedges
- **Colour palette:** yellow-orange with green accents
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Creamy Dal Makhani Recipe in Cooker (Restaurant Style) served in a steel thali on steel plate
- **Alt text (HI):** क्रीमी दाल मखनी कुकर में (रेस्टोरेंट स्टाइल) — स्टील प्लेट पर स्टील थाली में परोसी हुई

### `masoor-dal-tadka` — Homestyle Red Lentil Masoor Dal Tadka with Ghee Tempering

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/masoor-dal-tadka.webp`
- **Vessel:** steel katori
- **Surface:** rustic wooden board
- **Camera angle:** three-quarter (45°)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** steel spoon; small bowl of steamed rice (rice is served with this dal)
- **Colour palette:** red-orange dal with green coriander and golden ghee sheen
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Homestyle Masoor Dal Tadka with ghee tempering served in a steel katori on a rustic wooden board
- **Alt text (HI):** घर जैसा मसूर दाल तड़का — लकड़ी के बोर्ड पर स्टील कटोरी में परोसा हुआ

## One-Pot Meals

### `veg-dum-biryani` — Simple Vegetable Dum Biryani at Home

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/veg-dum-biryani.webp`
- **Vessel:** steel thali
- **Surface:** brass tray
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** mint leaves; fried onions (only if in recipe)
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Simple Vegetable Dum Biryani at Home served in a steel thali on brass tray
- **Alt text (HI):** सरल वेजिटेबल दम बिरयानी (घर की विधि) — पीतल ट्रे पर स्टील थाली में परोसी हुई

## Punjab Street Feast

### `chole-bhature` — Authentic Amritsari Pindi Chole & Bhature

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/chole-bhature.webp`
- **Vessel:** steel thali
- **Surface:** matte ceramic tile
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** tadka ladle; onion rings (only if served with dish)
- **Colour palette:** yellow-orange with green accents
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Authentic Amritsari Pindi Chole & Bhature served in a steel thali on matte ceramic tile
- **Alt text (HI):** अमृतसरी पिंडी छोले — मैट सिरेमिक टाइल पर स्टील थाली में परोसी हुई

## Punjabi Dhaba Special

### `dhaba-style-rajma-chawal-cooker` — Dhaba-Style Punjabi Rajma Chawal Recipe in Pressure Cooker

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/dhaba-style-rajma-chawal-cooker.webp`
- **Vessel:** steel thali
- **Surface:** dark slate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedges; fresh coriander
- **Colour palette:** yellow-orange with green accents
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Dhaba-Style Punjabi Rajma Chawal Recipe in Pressure Cooker served in a steel thali on dark slate
- **Alt text (HI):** ढाबा स्टाइल पंजाबी राजमा चावल कुकर में — गहरा स्लेट पर स्टील थाली में परोसी हुई

## Quick Breakfast & Snack

### `indori-kanda-poha-10-min-breakfast` — Indori & Mumbai Style Kanda Poha (15-Minute Soft Breakfast)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/indori-kanda-poha-10-min-breakfast.webp`
- **Vessel:** steel thali
- **Surface:** banana leaf
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** coriander leaves; whole spices from the recipe
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Indori & Mumbai Style Kanda Poha (15-Minute Soft Breakfast) served in a steel thali on banana leaf
- **Alt text (HI):** इंदौरी व मुंबई स्टाइल कांदा पोहा (15 मिनट में सॉफ्ट नाश्ता) — केले का पत्ता पर स्टील थाली में परोसी हुई

### `punjabi-aloo-paratha` — Punjabi Aloo Paratha with Spiced Potato Filling

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/punjabi-aloo-paratha.webp`
- **Vessel:** steel plate
- **Surface:** dark slate
- **Camera angle:** three-quarter (45°)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** small bowl of curd; pickle portion (only if served)
- **Colour palette:** golden-brown paratha with a butter sheen
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Punjabi Aloo Paratha with spiced potato filling served on a steel plate over dark slate
- **Alt text (HI):** पंजाबी आलू पराठा (मसालेदार आलू भरावन के साथ) — गहरे स्लेट पर स्टील प्लेट में परोसा हुआ

### `homestyle-rava-upma` — Homestyle Rava Upma with Vegetables

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/homestyle-rava-upma.webp`
- **Vessel:** steel bowl
- **Surface:** white marble counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** steel spoon; small bowl of coconut chutney (chutney is served with this upma)
- **Colour palette:** pale golden rava with green peas and coriander flecks
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Homestyle Rava Upma with vegetables served in a steel bowl on a white marble counter
- **Alt text (HI):** घर जैसा रवा उपमा (सब्ज़ियों के साथ) — सफ़ेद संगमरमर काउंटर पर स्टील कटोरे में परोसा हुआ

## Quick Breakfast & Tiffin

### `10-minute-paneer-stuffed-besan-cheela` — 10-Minute Paneer-Stuffed Besan Cheela

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/10-minute-paneer-stuffed-besan-cheela.webp`
- **Vessel:** steel thali
- **Surface:** woven mat
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** kasuri methi leaves (only if in recipe); steel spoon
- **Colour palette:** orange-red gravy with white paneer contrast
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** 10-Minute Paneer-Stuffed Besan Cheela served in a steel thali on woven mat
- **Alt text (HI):** 10-मिनट पनीर स्टफ्ड बेसन चीला — बुनी चटाई पर स्टील थाली में परोसी हुई

## Restaurant Classic

### `butter-chicken` — Butter Chicken (Murgh Makhani)

- **Status:** photo exists: `/images/recipes/butter-chicken.webp`
- **Target file:** `public/images/recipes/butter-chicken.webp`
- **Vessel:** steel thali
- **Surface:** white marble counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; linen napkin edge
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Butter Chicken (Murgh Makhani) served in a steel thali on white marble counter
- **Alt text (HI):** बटर चिकन (मुर्ग मखनी) — सफ़ेद संगमरमर काउंटर पर स्टील थाली में परोसी हुई

## Restaurant Vegetarian Classic

### `paneer-butter-masala` — Shahi Paneer Butter Masala

- **Status:** photo exists: `/images/recipes/paneer-butter-masala.webp`
- **Target file:** `public/images/recipes/paneer-butter-masala.webp`
- **Vessel:** steel thali
- **Surface:** linen cloth over wood
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** fresh coriander sprig; steel serving spoon
- **Colour palette:** orange-red gravy with white paneer contrast
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Shahi Paneer Butter Masala served in a steel thali on linen cloth over wood
- **Alt text (HI):** शाही पनीर बटर मसाला — लकड़ी पर लिनन कपड़ा पर स्टील थाली में परोसी हुई

## Rice & Biryani Special

### `restaurant-style-jeera-rice-fluffy` — Restaurant-Style Jeera Rice Recipe (Fluffy Non-Sticky Basmati)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/restaurant-style-jeera-rice-fluffy.webp`
- **Vessel:** steel thali
- **Surface:** matte ceramic tile
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** coriander leaves; whole spices from the recipe
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Restaurant-Style Jeera Rice Recipe (Fluffy Non-Sticky Basmati) served in a steel thali on matte ceramic tile
- **Alt text (HI):** रेस्टोरेंट स्टाइल जीरा राइस (खिले-खिले बासमती चावल) — मैट सिरेमिक टाइल पर स्टील थाली में परोसी हुई

## Rice & Pulao

### `royal-shahi-pulao` — Shahi Pulao (Nawabi Saffron Rice)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/royal-shahi-pulao.webp`
- **Vessel:** steel thali
- **Surface:** white marble counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; steel spoon
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Shahi Pulao (Nawabi Saffron Rice) served in a steel thali on white marble counter
- **Alt text (HI):** शाही रॉयल पुलाव (नवाबी केसरिया चावल) — सफ़ेद संगमरमर काउंटर पर स्टील थाली में परोसी हुई

## Rustic Punjabi Classic

### `baingan-bharta` — Dhaba Style Baingan Bharta (Smoky Direct Flame)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/baingan-bharta.webp`
- **Vessel:** steel thali
- **Surface:** polished wood table
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** whole spices from the recipe; steel spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Dhaba Style Baingan Bharta (Smoky Direct Flame) served in a steel thali on polished wood table
- **Alt text (HI):** ढाबा स्टाइल बैंगन का भर्ता — पॉलिश लकड़ी मेज़ पर स्टील थाली में परोसी हुई

## Sabzi & Curries

### `karela-sabzi` — Bharwa-Style Karela Sabzi (Less Bitter)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/karela-sabzi.webp`
- **Vessel:** steel thali
- **Surface:** banana leaf
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** fresh coriander; steel serving spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Bharwa-Style Karela Sabzi (Less Bitter) served in a steel thali on banana leaf
- **Alt text (HI):** भरवां स्टाइल करेले की सब्जी (कम कड़वी) — केले का पत्ता पर स्टील थाली में परोसी हुई

### `karela-fry` — Karela Fry (Bitter Gourd Stir-Fry, Less Bitter Home Style)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/karela-fry.webp`
- **Vessel:** banana leaf
- **Surface:** white marble counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; linen napkin edge
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Karela Fry (Bitter Gourd Stir-Fry, Less Bitter Home Style) served in a banana leaf on white marble counter
- **Alt text (HI):** करेला फ्राई (कम कड़वाहट, घर की विधि) — सफ़ेद संगमरमर काउंटर पर केले का पत्ता में परोसी हुई

## Shahi Makhani Curries

### `malai-kofta-curry` — Malai Kofta Curry (Restaurant Style)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/malai-kofta-curry.webp`
- **Vessel:** steel thali
- **Surface:** polished wood table
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** fresh coriander sprig; steel serving spoon
- **Colour palette:** orange-red gravy with white paneer contrast
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Malai Kofta Curry (Restaurant Style) served in a steel thali on polished wood table
- **Alt text (HI):** मलाई कोफ्ता करी (रेस्टोरेंट स्टाइल) — पॉलिश लकड़ी मेज़ पर स्टील थाली में परोसी हुई

## Snack & Street Food

### `chickpea-falafel-balls` — Crispy Chickpea Falafel Balls

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/chickpea-falafel-balls.webp`
- **Vessel:** steel thali
- **Surface:** dark slate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; linen napkin edge
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Crispy Chickpea Falafel Balls served in a steel thali on dark slate
- **Alt text (HI):** क्रिस्पी चना फलाफेल बॉल्स — गहरा स्लेट पर स्टील थाली में परोसी हुई

## South Indian Comfort Food

### `curd-rice` — Curd Rice Recipe (Thayir Sadam, Lunchbox Ready)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/curd-rice.webp`
- **Vessel:** steel thali
- **Surface:** dark slate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** mint leaves; fried onions (only if in recipe)
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Curd Rice Recipe (Thayir Sadam, Lunchbox Ready) served in a steel thali on dark slate
- **Alt text (HI):** दही चावल (थायिर सादम) — गहरा स्लेट पर स्टील थाली में परोसी हुई

### `homestyle-vegetable-sambar` — Homestyle Vegetable Sambar with Toor Dal & Tamarind

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/homestyle-vegetable-sambar.webp`
- **Vessel:** steel bowl
- **Surface:** banana leaf
- **Camera angle:** three-quarter (45°)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** steel ladle; small bowl of steamed rice (rice is served with this sambar)
- **Colour palette:** golden-yellow dal with green coriander and red chilli accents
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Homestyle Vegetable Sambar with toor dal and tamarind served in a steel bowl on a banana leaf
- **Alt text (HI):** घर जैसा सब्ज़ी सांबर (तूर दाल और इमली के साथ) — केले के पत्ते पर स्टील कटोरे में परोसा हुआ

### `homestyle-pepper-rasam` — Homestyle Tomato Pepper Rasam with Garlic

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/homestyle-pepper-rasam.webp`
- **Vessel:** steel bowl
- **Surface:** white marble counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** steel spoon; small bowl of steamed rice (rice is served with this rasam)
- **Colour palette:** reddish-brown broth with green coriander flecks
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Homestyle Tomato Pepper Rasam with garlic served in a steel bowl on a white marble counter
- **Alt text (HI):** घर जैसा टमाटर काली मिर्च रसम (लहसुन के साथ) — सफ़ेद संगमरमर काउंटर पर स्टील कटोरे में परोसा हुआ

## Spices & Masalas

### `homemade-garam-masala` — Homemade Garam Masala (Whole Spice Blend)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/homemade-garam-masala.webp`
- **Vessel:** steel thali
- **Surface:** banana leaf
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; linen napkin edge
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Homemade Garam Masala (Whole Spice Blend) served in a steel thali on banana leaf
- **Alt text (HI):** घर का गरम मसाला (साबुत मसाला मिश्रण) — केले का पत्ता पर स्टील थाली में परोसी हुई

## Street Food & Chaat

### `mumbai-vada-pav` — Mumbai Vada Pav with Dry Garlic Chutney

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/mumbai-vada-pav.webp`
- **Vessel:** steel thali
- **Surface:** light kitchen counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** mint chutney bowl (only if served); lemon wedge
- **Colour palette:** street-food colours: chutney greens, tamarind browns, golden fried tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Mumbai Vada Pav with Dry Garlic Chutney served in a steel thali on light kitchen counter
- **Alt text (HI):** मुंबई वड़ा पाव (सूखी लहसुन चटनी के साथ) — हल्का रसोई काउंटर पर स्टील थाली में परोसी हुई

### `pav-bhaji` — Mumbai Street Style Pav Bhaji with Butter-Toasted Pav

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/pav-bhaji.webp`
- **Vessel:** banana leaf
- **Surface:** polished wood table
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** mint chutney bowl (only if served); lemon wedge
- **Colour palette:** street-food colours: chutney greens, tamarind browns, golden fried tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Mumbai Street Style Pav Bhaji with Butter-Toasted Pav served in a banana leaf on polished wood table
- **Alt text (HI):** मुंबई स्ट्रीट स्टाइल पाव भाजी (मक्खन से सेंके पाव के साथ) — पॉलिश लकड़ी मेज़ पर केले का पत्ता में परोसी हुई

### `delhi-style-pani-puri` — Delhi Style Pani Puri with Semolina Puris & Mint Pani

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/delhi-style-pani-puri.webp`
- **Vessel:** steel thali
- **Surface:** dark slate
- **Camera angle:** three-quarter (45°)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** small bowl of pani; small bowl of tamarind chutney (both served with the dish)
- **Colour palette:** golden puris, green pani, brown chutney
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Delhi Style Pani Puri with semolina puris and mint pani served in a steel thali on dark slate
- **Alt text (HI):** दिल्ली स्टाइल पानी पूरी (सूजी की पूरियाँ और पुदीना पानी के साथ) — गहरे स्लेट पर स्टील थाली में परोसी हुई

### `mumbai-style-sev-puri` — Mumbai Style Sev Puri with Papdi & Chutneys

- **Status:** designed "Photo coming soon" card live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/mumbai-style-sev-puri.webp`
- **Vessel:** steel plate
- **Surface:** banana leaf
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** small bowls of green and tamarind chutneys (both served with the dish)
- **Colour palette:** golden papdi with green and brown chutney drizzle and yellow sev
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Mumbai Style Sev Puri with papdi and chutneys served on a steel plate over a banana leaf
- **Alt text (HI):** मुंबई स्टाइल सेव पूरी (पापड़ी और चटनी के साथ) — केले के पत्ते पर स्टील प्लेट में परोसी हुई

## Street Food & Late Night Cravings

### `street-style-masala-maggi-roasted-peanuts` — Masala Maggi Recipe Street Style (7 Min)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/street-style-masala-maggi-roasted-peanuts.webp`
- **Vessel:** steel thali
- **Surface:** banana leaf
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; linen napkin edge
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Masala Maggi Recipe Street Style (7 Min) served in a steel thali on banana leaf
- **Alt text (HI):** स्ट्रीट स्टाइल मसाला मैगी भुनी मूंगफली और सब्जियों के साथ — केले का पत्ता पर स्टील थाली में परोसी हुई

## Street-Style Rice & Quick Bowls

### `mumbai-street-style-tawa-pulao-leftover-rice` — Mumbai Street-Style Tawa Pulao with Leftover Rice

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/mumbai-street-style-tawa-pulao-leftover-rice.webp`
- **Vessel:** steel thali
- **Surface:** light kitchen counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** lemon wedge; steel spoon
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Mumbai Street-Style Tawa Pulao with Leftover Rice served in a steel thali on light kitchen counter
- **Alt text (HI):** बचे हुए चावल से मुंबई स्ट्रीट स्टाइल तवा पुलाव — हल्का रसोई काउंटर पर स्टील थाली में परोसी हुई

## Tandoori Starters & Snacks

### `bina-oven-tandoori-paneer-tikka-on-tawa` — Tandoori Paneer Tikka on Tawa (No Oven)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/bina-oven-tandoori-paneer-tikka-on-tawa.webp`
- **Vessel:** steel thali
- **Surface:** white marble counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** fresh coriander sprig; steel serving spoon
- **Colour palette:** orange-red gravy with white paneer contrast
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Tandoori Paneer Tikka on Tawa (No Oven) served in a steel thali on white marble counter
- **Alt text (HI):** तवे पर बिना ओवन तंदूरी पनीर टिक्का — सफ़ेद संगमरमर काउंटर पर स्टील थाली में परोसी हुई

## Temple & Bhandara Feast

### `bhandare-wali-aloo-tamatar-sabzi-cooker` — Bhandare Wali Aloo Tamatar Sabzi in Pressure Cooker

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/bhandare-wali-aloo-tamatar-sabzi-cooker.webp`
- **Vessel:** steel thali
- **Surface:** steel plate
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** fresh coriander; steel serving spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Bhandare Wali Aloo Tamatar Sabzi in Pressure Cooker served in a steel thali on steel plate
- **Alt text (HI):** कुकर में हलवाई जैसी भंडारे वाली आलू टमाटर सब्ज़ी — स्टील प्लेट पर स्टील थाली में परोसी हुई

## Vrat & Fasting Special

### `sabudana-khichdi-navratri-vrat` — Non-Sticky Sabudana Khichdi Recipe (Navratri Vrat Special)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/sabudana-khichdi-navratri-vrat.webp`
- **Vessel:** steel thali
- **Surface:** woven mat
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** mint leaves; fried onions (only if in recipe)
- **Colour palette:** saffron gold, white rice, green herbs
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Non-Sticky Sabudana Khichdi Recipe (Navratri Vrat Special) served in a steel thali on woven mat
- **Alt text (HI):** खिली-खिली साबूदाना खिचड़ी (नवरात्रि व्रत स्पेशल) — बुनी चटाई पर स्टील थाली में परोसी हुई

### `kuttu-puri-aloo` — Kuttu Puri Recipe (Vrat Aloo with Buckwheat Puri)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/kuttu-puri-aloo.webp`
- **Vessel:** banana leaf
- **Surface:** white marble counter
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** whole spices from the recipe; steel spoon
- **Colour palette:** warm earthy tones
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Kuttu Puri Recipe (Vrat Aloo with Buckwheat Puri) served in a banana leaf on white marble counter
- **Alt text (HI):** कुट्टू पूरी रेसिपी (व्रत आलू सब्ज़ी के साथ) — सफ़ेद संगमरमर काउंटर पर केले का पत्ता में परोसी हुई

## Wholesome Greens

### `palak-paneer` — Lehsuni Palak Paneer (Garlic Spinach Cottage Cheese)

- **Status:** AI placeholder photo live — real photo still needed (this brief)
- **Target file:** `public/images/recipes/palak-paneer.webp`
- **Vessel:** steel thali
- **Surface:** linen cloth over wood
- **Camera angle:** overhead (top-down)
- **Light:** window daylight, soft shadows, no flash
- **Props (2–3, serving only):** kasuri methi leaves (only if in recipe); steel spoon
- **Colour palette:** orange-red gravy with white paneer contrast
- **Framing:** 16:10 landscape; dish centred with headroom; show the vessel rim the way it is served
- **Realism notes:** shoot the dish exactly as cooked from the recipe; add nothing that is not in the recipe; steam is welcome only if the dish is served hot
- **Alt text (EN):** Lehsuni Palak Paneer (Garlic Spinach Cottage Cheese) served in a steel thali on linen cloth over wood
- **Alt text (HI):** लहसुनी पालक पनीर — लकड़ी पर लिनन कपड़ा पर स्टील थाली में परोसी हुई

