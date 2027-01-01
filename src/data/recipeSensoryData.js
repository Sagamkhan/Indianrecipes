/**
 * Comprehensive Recipe Sensory Guides & Step Cues for Zaayka (zaayka.in)
 * 
 * Provides:
 * 1. RECIPE_SENSORY_GUIDES: Machine-readable & human-friendly aroma, texture, visual, and doneness indicators for all 26 recipes.
 * 2. getRecipeSensoryGuide(slug, lang): Localized sensory guide lookup.
 * 3. getStepSensoryCue(step, slug, lang): Dynamic step-level sensory indicator.
 * 4. formatDualMeasurement(qty, unit, lang): Dual metric & volumetric ingredient measurement formatting.
 */

export const RECIPE_SENSORY_GUIDES = {
  'hyderabadi-dum-biryani': {
    aroma: 'Toasted green cardamom, blooming saffron milk & slow-caramelized ghee',
    aroma_hi: 'इलायची की भीनी महक, जाफरानी केसरिया दूध और देसी घी में भुने प्याज की खुशबू',
    texture: 'Fluffy, distinct long grains layered over tender, bone-yielding chicken',
    texture_hi: 'खिले-खिले लंबे बासमती चावल और अंदर से बेहद नरम व रसीला चिकन',
    visual: 'Alternating streaks of saffron-golden and pearly white basmati with crisp dark-golden birista',
    visual_hi: 'केसरिया सुनहरे और सफेद चावलों की सुंदर परतें तथा ऊपर कुरकुरा भूरा बरिस्ता',
    doneness: 'Steam escapes with a faint crackle from pot base; rice grain snaps into 3 tender pieces without chalkiness',
    doneness_hi: 'हांडी के पेंदे से हल्की चटकने की आवाज और दबाने पर चावल के दाने का 3 टुकड़ों में टूटना'
  },
  'butter-chicken': {
    aroma: 'Earthy crushed kasuri methi, sweet green cardamom & smoky tandoor-roasted spices',
    aroma_hi: 'हाथों से मसली कसूरी मेथी, हरी इलायची और तंदूरी धुएं की सौंधी सुगंध',
    texture: 'Velvety, satin-smooth makhani gravy coating tender, charred chicken morsels',
    texture_hi: 'मखमली चिकनी मखनी ग्रेवी में लिपटे हुए बेहद कोमल और रसदार चिकन के टुकड़े',
    visual: 'Vibrant deep orange-red glossy gravy with swirls of fresh ivory cream and melted butter',
    visual_hi: 'चमकदार नारंगी-लाल रंग की गाढ़ी तरी, ऊपर मलाई और पिघलते मक्खन की परत',
    doneness: 'Glistening drops of butter bead along the edges; gravy coats the back of a spoon smoothly without separating',
    doneness_hi: 'किनारों पर मक्खन की चमकदार बूंदें तैरने लगें और ग्रेवी चम्मच के पीछे एकसार टिके'
  },
  'paneer-butter-masala': {
    aroma: 'Warm mace, crushed green cardamom & roasted dried fenugreek leaves',
    aroma_hi: 'शाही जावित्री, कुटी हरी इलायची और तवे पर भुनी कसूरी मेथी की शाही महक',
    texture: 'Pillowy-soft, very tender paneer cubes suspended in thick, creamy cashew-tomato sauce',
    texture_hi: 'मुलायम रुई जैसे पनीर के टुकड़े और काजू-टमाटर की रेशमी गाढ़ी ग्रेवी',
    visual: 'Rich crimson-amber sauce finished with ivory cream drizzle and roasted kasuri methi flecks',
    visual_hi: 'गहरे केसरिया-लाल रंग की ग्रेवी, ऊपर ताज़ा क्रीम की सफेद लकीरें और मेथी के दाने',
    doneness: 'Fine beads of butter separate at the rim; paneer springs back gently without feeling rubbery',
    doneness_hi: 'ग्रेवी के किनारों से मक्खन अलग होने लगे और पनीर छूने पर एकदम स्पंजी व नरम लगे'
  },
  'veg-pulao': {
    aroma: 'Sweet star anise, cracked cloves, whole cinnamon & sizzling cumin in cow ghee',
    aroma_hi: 'चक्रफूल, लौंग, दालचीनी और देसी घी में चटकते जीरे की मनभावन खुशबू',
    texture: 'Separate, non-sticky long-grain basmati with crisp-tender vegetables',
    texture_hi: 'एक-एक दाना खिला हुआ बासमती चावल और हल्की कुरकुरी ताज़ी हरी सब्जियां',
    visual: 'Glistening ivory rice studded with bright orange carrots, emerald peas, and golden cashews',
    visual_hi: 'मोती जैसे सफेद चावलों के बीच नारंगी गाजर, हरी मटर और सुनहरे भुने काजू',
    doneness: 'Moisture craters fully absorb on pot surface; fluffed with a fork without a single clump',
    doneness_hi: 'सतह के सारे भाप के छेद सूख जाएं और कांटे से छेड़ने पर दाने अलग-अलग बिखरें'
  },
  'crispy-samosa': {
    aroma: 'Roasted carom seeds (ajwain), crushed coriander & tangy anardana potatoes',
    aroma_hi: 'अजवाइन की खुशबूदार परत, दरदरा कुटा धनिया और अनारदाने से महकता चटपटा आलू',
    texture: 'Crisp, flaky khasta pastry exterior with a warm, chunky spiced potato filling',
    texture_hi: 'मुंह में जाते ही टूटने वाली खस्ता कुरकुरी पपड़ी और अंदर गर्म दरदरे मसालेदार आलू',
    visual: 'Uniform pale golden-amber crust completely free of dark oil blisters',
    visual_hi: 'बिना किसी काले फफोले वाली एकसार हल्की बादामी सुनहरी खस्ता परत',
    doneness: 'Tapping the crust produces a hollow, crisp sound; no raw dough ring at base',
    doneness_hi: 'उंगली से थपथपाने पर खस्ता कुरकुरी आवाज आए और समोसे के जोड़ कच्चे न रहें'
  },
  'kaju-katli': {
    aroma: 'Toasted nutty cashew aroma mingled with warm desi ghee and green cardamom',
    aroma_hi: 'देसी घी में सिके ताज़ा काजू की सौंधी मिठास और हरी इलायची की भीनी सुगंध',
    texture: 'Silky, very tender diamond fudge that dissolves smoothly on the tongue',
    texture_hi: 'जीभ पर रखते ही घुल जाने वाली बेहद मुलायम, चिकनी और रेशमी बनावट',
    visual: 'Smooth ivory-beige diamond slices with a soft satin sheen',
    visual_hi: 'हल्के बादामी-सफेद रंग के चमकदार चिकने डायमंड कट पीस',
    doneness: 'Cashew paste pulls away cleanly from pan sides into a soft, non-sticky rolling ball',
    doneness_hi: 'कड़ाही से काजू का मिश्रण पूरी तरह छूटने लगे और उंगलियों में चिपके बिना गोली बने'
  },
  'besan-ladoo': {
    aroma: 'Intense nutty fragrance of slow-roasted gram flour enveloped in pure cow ghee',
    aroma_hi: 'धीमी आंच पर देसी घी में भुने दानेदार बेसन की मनमोहक सोंधी खुशबू',
    texture: "Signature 'danedar' sandy-grainy bite that melts effortlessly without sticking to palate",
    texture_hi: 'मुंह में बिना चिपके आसानी से घुलने वाला पारंपरिक दानेदार स्वाद',
    visual: 'Warm golden-brown rounded spheres glistening with pure ghee and studded with pistachios',
    visual_hi: 'घी की चमक से दमकते हुए सुनहरे गोल लड्डू, ऊपर पिस्ता और बादाम की कतरन',
    doneness: 'Water sprinkle sizzles and foams vigorously into millions of tiny crisp granules',
    doneness_hi: 'पानी की बूंदें छिड़कते ही बेसन में तेज छनछनाहट हो और बारीक दाने उभर आएं'
  },
  'mawa-gujiya': {
    aroma: 'Slow-roasted khoya, crushed chironji seeds, cardamom & warm ghee',
    aroma_hi: 'गुलाबी भुने मावे, चिरौंजी, इलायची और देसी घी में सिकती मैदे की पारंपरिक महक',
    texture: 'Crisp, multilayered flaky pastry shell filled with moist, crumbly sweet mawa and toasted nuts',
    texture_hi: 'ऊपर से एकदम खस्ता परत और अंदर रसीला, दानेदार मीठा मावा और सूखे मेवे',
    visual: 'Evenly fried pale golden-ivory crescent turnovers with delicate crimped edges',
    visual_hi: 'हल्के सुनहरे रंग की अर्धचंद्राकार गुजिया, किनारे पर सुंदर गूंथी हुई डिजाइन',
    doneness: 'Pastry bubbles settle; edges turn golden-ivory while remaining crisp and dry to touch',
    doneness_hi: 'तेल के बुलबुले शांत हो जाएं और गुजिया की परत हल्की सुनहरी व खस्ता हो जाए'
  },
  'curd-rice': {
    aroma: 'Crackling black mustard seeds, sizzling urad dal, fragrant hing & fresh curry leaves',
    aroma_hi: 'देसी घी में तड़कती काली राई, उड़द दाल, हींग और ताज़े करी पत्तों का तड़का',
    texture: 'Cool, velvety-soft mashed rice suspended in gentle yogurt and milk',
    texture_hi: 'दही और दूध में घुले हुए बेहद ठंडे, मखमली और मुलायम मैश किए हुए चावल',
    visual: 'Pearly white creamy rice speckled with emerald curry leaves, golden dal, and red pomegranate seeds',
    visual_hi: 'दूधिया सफेद क्रीमी चावल जिन पर हरे करी पत्ते और लाल अनार के ताज़ा दाने चमकें',
    doneness: 'Rice mashes completely with the back of a ladle; tempering sizzles and perfumes the entire bowl',
    doneness_hi: 'चावल करछी से पूरी तरह मैश हो जाएं और तड़का डालते ही सुगंधित छनछनाहट हो'
  },
  'chole-bhature': {
    aroma: 'Deep roasted cumin, pungent black salt, tea-tannins & sizzling ginger-ghee chhonk',
    aroma_hi: 'भुना जीरा, काला नमक, चाय की पत्ती की सौंधी खुशबू और घी-अदरक का तड़का',
    texture: 'Tender, very tender dark chickpeas with puffy, hollow, crisp balloon bhature',
    texture_hi: 'अंदर तक गले हुए मसालेदार काले छोले और हवा से फूले हुए क्रिस्पी भटूरे',
    visual: 'Dark earthy-brown chole coated in thick spiced sauce next to inflated golden bhature',
    visual_hi: 'गाढ़े मसाले से लिपटे गहरे भूरे पिंडी छोले और गुब्बारे जैसे फूले सुनहरे भटूरे',
    doneness: 'Chickpeas crush completely between thumb and index finger; bhatura inflates into a taut dome in 10 seconds',
    doneness_hi: 'अंगूठे से दबाने पर छोले मक्खन की तरह दब जाएं और भटूरा तेल में जाते ही फूल उठे'
  },
  'aloo-gobhi-matar': {
    aroma: 'Smoky sarson ka tel (mustard oil), cracked cumin seeds & freshly julienned ginger',
    aroma_hi: 'धुंआ उठते सरसों के तेल, साबुत जीरे और ताज़ी कटी अदरक के लच्छों की सोंधी महक',
    texture: 'Tender cauliflower florets with intact bite, soft potato edges, and juicy sweet peas',
    texture_hi: 'गोभी के साबुत नरम टुकड़े, पके हुए मुलायम आलू और रसीली मीठी मटर',
    visual: 'Vibrant yellow turmeric-coated florets with caramelized golden-brown edges',
    visual_hi: 'हल्दी की सुनहरी चमक में लिपटी गोभी और कड़ाही में भुने हुए सुनहरे किनारे',
    doneness: 'A fork pierces the thickest cauliflower stalk smoothly with zero sogginess or mush',
    doneness_hi: 'कांटा गोभी के डंठल में आसानी से धंस जाए और सब्जी में बिल्कुल भी गीलापन न रहे'
  },
  'matar-paneer': {
    aroma: 'Sweet green peas simmering with ginger, whole cumin & roasted coriander powder',
    aroma_hi: 'अदरक, जीरा और भुने धनिये के साथ धीमी आंच पर पकती मीठी हरी मटर की खुशबू',
    texture: 'Tender green peas and soft paneer cubes bathed in homestyle onion-tomato gravy',
    texture_hi: 'नरम रसीली मटर और स्पंजी पनीर के टुकड़े, घरेलू प्याज-टमाटर की रसीली तरी में',
    visual: 'Warm reddish-brown gravy with pops of bright green peas and white paneer',
    visual_hi: 'लालिमा युक्त भूरी तरी जिसमें खिली-खिली हरी मटर और सफेद पनीर के टुकड़े चमकें',
    doneness: 'Oil droplets glisten at the surface; peas are tender and sweet to the bite',
    doneness_hi: 'तरी की सतह पर तेल की चमकदार परत आ जाए और मटर दबाने पर पूरी तरह नरम लगे'
  },
  'palak-paneer': {
    aroma: 'Smoky golden garlic (lehsuni tadka), roasted cumin & earthy blanched spinach',
    aroma_hi: 'घी में भुने गुलाबी लहसुन, जीरे के तड़के और ताज़ा पिसी पालक की सोंधी महक',
    texture: 'Silky, vibrant spinach puree embracing delicate, succulent paneer cubes',
    texture_hi: 'मखमली चिकनी गाढ़ी पालक प्यूरी में डूबे हुए बेहद मुलायम पनीर के क्यूब्स',
    visual: 'Brilliant emerald-green sauce retaining its fresh hue without turning army-brown',
    visual_hi: 'चमकदार गहरा हरा रंग, जो काला या मटमैला पड़े बिना एकदम ताज़ा दिखे',
    doneness: 'Garlic turns light golden in ghee; sauce coats paneer without releasing water rings',
    doneness_hi: 'तड़के का लहसुन बादामी हो जाए और पालक की प्यूरी से अलग पानी न छूटे'
  },
  'bhindi-do-pyaza': {
    aroma: 'Tangy amchur (dry mango powder), blooming ajwain & sweet caramelized onion petals',
    aroma_hi: 'खटमीठे अमचूर, अजवाइन और तेल में कैरेमल होते प्याज की लाजवाब महक',
    texture: 'Crisp-tender okra slices with zero stickiness, paired with sweet, crunchy onion squares',
    texture_hi: 'बिना किसी चिपचिपापन के कुरकुरी भिंडी और कुरकुरे चौकोर प्याज के लच्छे',
    visual: 'Bright olive-green okra tossed with translucent pink-brown onion layers and slit chilies',
    visual_hi: 'चमकदार हरी भिंडी और हल्की गुलाबी भुनी हुई प्याज की दोहरी परतें',
    doneness: 'Okra tips are tender when pressed; no slime or stringiness remains on the spatula',
    doneness_hi: 'भिंडी का चिपचिपापन पूरी तरह खत्म हो जाए और वह दबाने पर आसानी से कट जाए'
  },
  'baingan-bharta': {
    aroma: 'Deep woodsmoke and charred eggplant skin mingled with sizzling green chilies and garlic',
    aroma_hi: 'चूल्हे पर भुने बैंगन के छिलके का धुआंधार सोंधापन, भुना लहसुन और हरी मिर्च',
    texture: 'Rustic, chunky mashed eggplant pulp interwoven with soft sautéed onions and tomatoes',
    texture_hi: 'दरदरा मैश किया हुआ रसीला बैंगन, तली हुई नरम प्याज और टमाटर का गाढ़ा मिश्रण',
    visual: 'Rich rustic reddish-brown mash studded with roasted garlic and green coriander',
    visual_hi: 'देसी गहरे लाल-भूरे रंग का भर्ता, ऊपर बारीक कटा हरा धनिया',
    doneness: 'Eggplant collapses completely on open flame until skin is charred black and flesh is silky',
    doneness_hi: 'आंच पर बैंगन का छिलका पूरी तरह काला होकर सिकुड़ जाए और गूदा मक्खन जैसा नरम हो'
  },
  'mix-veg-sabzi': {
    aroma: 'Rich shahi garam masala, kasuri methi & sweet sauteed bell peppers in ghee',
    aroma_hi: 'शाही गरम मसाला, भुनी कसूरी मेथी और शिमला मिर्च के साथ भुनते खड़े मसालों की महक',
    texture: 'Crunchy-tender medley of beans, carrots, and cauliflower in rich, clinging masala',
    texture_hi: 'सब्जियों का हल्का कुरकुरापन बरकरार, जो गाढ़े लिपटे हुए मसाले के साथ लाजवाब लगे',
    visual: 'Colorful rainbow array of green, orange, and red vegetables coated in glistening gravy',
    visual_hi: 'नारंगी गाजर, हरी बीन्स, गोभी और पनीर का रंग-बिरंगा खूबसूरत संगम',
    doneness: 'Carrots and beans bend with a gentle snap; gravy clings tightly to every vegetable piece',
    doneness_hi: 'गाजर और बीन्स हल्के दबते ही कट जाएं और मसाला पूरी सब्जी पर अच्छी तरह लिपटा हो'
  },
  '10-minute-paneer-stuffed-besan-cheela': {
    aroma: 'Nutty roasted gram flour, carom seeds & grated paneer warming with green chilies',
    aroma_hi: 'तवे पर सिकते बेसन की सोंधी खुशबू, अजवाइन और कद्दूकस किए पनीर की गर्माहट',
    texture: 'Crispy golden crepe exterior wrapping a soft, savory crumbly paneer center',
    texture_hi: 'बाहर से जालीदार कुरकुरी परत और अंदर नर्म, चटपटा कद्दूकस किया हुआ पनीर',
    visual: 'Lace-edged golden-brown pancake folded over seasoned white paneer stuffing',
    visual_hi: 'सुनहरे बादामी जालीदार चीले के बीच से झांकता सफेद ताजा पनीर और हरा धनिया',
    doneness: 'Edges curl upward away from tawa; underside displays uniform golden-amber lacing',
    doneness_hi: 'किनारे तवे को अपने आप छोड़ने लगें और नीचे की सतह पर सुनहरी जालीदार चित्तियां पड़ जाएं'
  },
  'bhandare-wali-aloo-tamatar-sabzi-cooker': {
    aroma: 'Pungent hing (asafoetida), roasted cumin, dried fenugreek & crushed coriander',
    aroma_hi: 'तेज हींग का झोंक, भुना जीरा, कसूरी मेथी और कुटे धनिये की हलवाई जैसी महक',
    texture: 'Coarsely hand-crushed potatoes naturally thickening a spicy, tangy tomato broth',
    texture_hi: 'हाथ से फोड़े हुए आलू की रसेदार, लटपटी और खट्टी-तीखी तरी',
    visual: 'Deep rusty-red thin gravy with floating golden potato chunks and fresh cilantro',
    visual_hi: 'गहरे लाल-नारंगी रंग का रसा जिसमें आलू के टुकड़े और हरा धनिया तैरते दिखें',
    doneness: 'Potatoes are soft enough to break with a spoon, releasing starch into the tangy broth',
    doneness_hi: 'आलू चम्मच से आसानी से टूटें और उनका स्टार्च तरी को प्राकृतिक गाढ़ापन दे'
  },
  'instant-suji-rava-uttapam-without-curd': {
    aroma: 'Toasted semolina, sizzling mustard seeds & sweet charred onions on iron tawa',
    aroma_hi: 'तवे पर सिकती सूजी, चटकती राई और हल्की सिकती मीठी प्याज की सौंधी खुशबू',
    texture: 'Crisp golden base with a soft, spongy honeycomb top studded with juicy vegetables',
    texture_hi: 'नीचे से कुरकुरा सुनहरा और ऊपर से जालीदार स्पंजी, सब्जियों से भरपूर',
    visual: 'Pancake speckled with ruby tomatoes, emerald capsicum, and golden-brown edges',
    visual_hi: 'लाल टमाटर, हरी शिमला मिर्च और प्याज से सजा हुआ सुनहरा उत्तपम',
    doneness: 'Center springs back when lightly pressed; base slides freely on the oiled griddle',
    doneness_hi: 'बीच से छूने पर स्पंज जैसा लचीला लगे और नीचे से तवे को आसानी से छोड़ दे'
  },
  'dhaba-style-yellow-dal-tadka-15-mins': {
    aroma: 'Sizzling desi ghee, crushed garlic cloves, whole red chilies & smoky cumin seeds',
    aroma_hi: 'देसी घी में कड़कड़ाते लहसुन, साबुत सूखी लाल मिर्च और जीरे के धुंआधार तड़के की महक',
    texture: 'Creamy, comforting yellow lentils emulsified into a velvety, spoon-coating soup',
    texture_hi: 'एकसार घोंटी हुई मखमली अरहर की दाल जो चम्मच पर आराम से टिके',
    visual: 'Bright sunshine-yellow toor dal crowned with a dramatic crimson chili-garlic oil swirl',
    visual_hi: 'सुनहरी पीली दाल के ऊपर तैरता हुआ लाल मिर्च और घी का कड़कड़ाता रोगन',
    doneness: 'Lentils break down completely without hard centers; the tadka hisses loudly when poured',
    doneness_hi: 'दाल का एक-एक दाना पूरी तरह गल जाए और तड़का डालते ही तेज सनसनाहट हो'
  },
  'street-style-masala-maggi-roasted-peanuts': {
    aroma: 'Toasted spicy tastemaker, crunchy roasted peanuts, blooming cumin & fresh butter',
    aroma_hi: 'मसालेदार टेस्टमेकर, कुरकुरी भुनी मूंगफली और पिघलते बटर की चटपटी खुशबू',
    texture: 'Springy, sauce-coated noodles punctuated by nutty peanut crunch and crisp onions',
    texture_hi: 'मसाले में लिपटी लचीली नूडल्स और हर बाइट में मूंगफली का कुरकुरापन',
    visual: 'Glossy golden-yellow noodles tossed with green peas, diced carrots, and roasted peanuts',
    visual_hi: 'चमकदार सुनहरी नूडल्स जिन पर हरी मटर, गाजर और भुनी मूंगफली का रंग बिखरा हो',
    doneness: 'Noodles are al dente with no watery puddle; sauce clings glossy and thick',
    doneness_hi: 'नूडल्स पूरी तरह पक जाएं, पानी सूखकर गाढ़ा सॉस नूडल्स से चिपक जाए'
  },
  'bina-oven-tandoori-paneer-tikka-on-tawa': {
    aroma: 'Smoky charcoal char, roasted besan marinade, carom seeds & tangy chaat masala',
    aroma_hi: 'भुने बेसन का सोंधापन, अजवाइन, चाट मसाला और तवे पर सिकते तंदूरी धुएं की खुशबू',
    texture: 'Succulent, juicy paneer cubes with blistered, crispy charred edges',
    texture_hi: 'अंदर से रसदार और मुलायम, बाहर से मसालों की कुरकुरी सिकी हुई परत',
    visual: 'Vibrant crimson-orange paneer cubes with authentic dark tandoor blister spots',
    visual_hi: 'गहरे नारंगी रंग के पनीर टिक्के जिन पर ढाबा स्टाइल काले भुने हुए तंदूरी निशान हों',
    doneness: 'Marinade sets firm and sizzles; paneer softens throughout while holding shape',
    doneness_hi: 'पनीर पर मैरिनेड पूरी तरह सूखकर चिपक जाए और तवे पर काले सुनहरे स्पॉट्स बन जाएं'
  },
  'halwai-style-crispy-khasta-moong-dal-kachori': {
    aroma: 'Heavily roasted moong dal with fennel seeds (saunf), hing & dry ginger',
    aroma_hi: 'धीमी आंच पर भुनी सौंफ, तेज हींग, सोंठ और दरदरी मूंग दाल की हलवाई जैसी सुगंध',
    texture: 'Ultra-flaky, hollow biscuit-crisp crust stuffed with aromatic spiced lentil paste',
    texture_hi: 'मुंह में जाते ही बिखरने वाली खस्ता पपड़ी और अंदर सुगंधित तीखा दाल का मसाला',
    visual: 'Puffy golden-brown rounds that stay inflated without wrinkling or softening',
    visual_hi: 'गुब्बारे की तरह फूली हुई सुनहरी-बादामी कचौड़ी जिसकी पपड़ी एकदम सख्त और खस्ता हो',
    doneness: 'Kachoris float to the surface and turn deeply golden on slow flame; crust shatters easily',
    doneness_hi: 'कचौड़ी तेल पर तैरने लगे और धीमी आंच पर सिककर गहरी बादामी व खस्ता हो जाए'
  },
  'mumbai-street-style-tawa-pulao-leftover-rice': {
    aroma: 'Pav bhaji masala, melting salted butter, sizzling garlic & sweet bell peppers',
    aroma_hi: 'पाव भाजी मसाला, तवे पर पिघलते अमूल बटर, लहसुन और शिमला मिर्च की महक',
    texture: 'Loose, individual grains of spicy butter-slicked basmati tossed with crisp veggies',
    texture_hi: 'बटर में लिपटे हुए अलग-अलग खिले चावल और सब्जियों का हल्का कुरकुरापन',
    visual: 'Fiery red-orange rice speckled with green capsicum, bright peas, and lemon wedges',
    visual_hi: 'चटख लाल-नारंगी रंग का पुलाव, ऊपर हरा धनिया, शिमला मिर्च और नींबू का टुकड़ा',
    doneness: 'Rice grains heat through without breaking; butter gloss coats every grain evenly',
    doneness_hi: 'चावल के दाने बिना टूटे पूरी तरह गर्म हो जाएं और बटर की चमक हर दाने पर दिखे'
  },
  'delhi-style-crispy-aloo-tikki-chaat': {
    aroma: 'Slow-roasted potato starch, desi ghee sizzle, roasted cumin & tangy saunth',
    aroma_hi: 'तवे पर देसी घी में सिकते आलू की सोंधी खुशबू, भुना जीरा और मीठी सौंठ की महक',
    texture: 'Glass-like crackling crunchy crust with a steaming, pillowy-soft spiced potato center',
    texture_hi: 'कांच की तरह चटकने वाली बेहद कुरकुरी बाहरी परत और अंदर नर्म, गर्म आलू',
    visual: 'Thick golden-brown discs topped with cool ivory curd, emerald mint, and ruby saunth',
    visual_hi: 'गहरे बादामी रंग की सिकी टिक्की, ऊपर गाढ़ा सफेद दही, हरी चटनी और लाल सौंठ',
    doneness: 'Edges turn deep golden-brown; tapping the surface makes a distinct crispy tapping sound',
    doneness_hi: 'चम्मच से ठोकने पर कुरकुरी "खट-खट" आवाज आए और टिक्की का पेंदा एकदम कड़क हो'
  },
  'bina-maida-atta-veg-momos-in-kadhai': {
    aroma: 'Steamed whole-wheat aroma, pungent garlic, fresh cabbage & spicy schezwan dip',
    aroma_hi: 'भाप में पकते गेहूं के आटे की सोंधी महक, बारीक कटी पत्तागोभी और लहसुन की खुशबू',
    texture: 'Thin, tender pleated dumpling skin wrapping a juicy, crunchy vegetable-ginger filling',
    texture_hi: 'पतली और कोमल आउटर लेयर, जिसके अंदर ताज़ी सब्जियों का रसीला कुरकुरापन भरा हो',
    visual: 'Glossy, translucent pale-tan pleated momos that look shiny and non-sticky',
    visual_hi: 'चमकदार, हल्के बादामी रंग के मोमोज जो भाप से चमकते हुए दिखें और चिपके नहीं',
    doneness: 'Skins turn shiny and slightly translucent; touching the pleat feels firm and non-sticky',
    doneness_hi: 'मोमोज की परत चमकदार दिखने लगे और उंगली लगाने पर आटा बिल्कुल न चिपके'
  },
  'sabudana-khichdi-navratri-vrat': {
    aroma: 'Sizzling cumin in pure cow ghee, crackling curry leaves & nutty roasted peanut warmth',
    aroma_hi: 'देसी घी में चटकता जीरा, कढ़ी पत्ता और भुनी मूंगफली की सौंधी सुगंध',
    texture: 'Separate, soft pearl-like moti grains with a crunchy peanut bite and tender potatoes',
    texture_hi: 'मोती जैसी खिली-खिली नरम साबूदाना बॉल्स, साथ में कुरकुरी मूंगफली और नर्म आलू',
    visual: 'Translucent glistening pearls speckled with golden crushed peanuts, emerald chilies, and fresh coriander',
    visual_hi: 'कांच जैसे पारदर्शी चमकते दाने, सुनहरी कुटी मूंगफली और हरी धनिया की ताज़गी',
    doneness: 'All white centers vanish and pearls turn translucent; pearls slide effortlessly off the kadhai without sticking',
    doneness_hi: 'सफेद दाने पारदर्शी दिखने लगें और कढ़ाई के पेंदे पर साबूदाना बिल्कुल न चिपके'
  },
  'restaurant-style-dal-makhani-cooker': {
    aroma: 'Rich slow-simmered butter, earthy crushed kasuri methi & sweet green cardamom notes',
    aroma_hi: 'मक्खन में धीमी आंच पर पकती दाल, हाथों से मसली कसूरी मेथी और सौंधी इलायची की महक',
    texture: 'Velvety, creamy slow-cooked black lentils that melt effortlessly on the tongue',
    texture_hi: 'मखमली, गाढ़ी और रेशमी ग्रेवी में घुली हुई मक्खन जैसी नरम काली उड़द दाल',
    visual: 'Deep mahogany-red glossy gravy crowned with a swirl of fresh ivory cream and melting white butter',
    visual_hi: 'गहरे लाल-भूरे रंग की चमकदार दाल, ऊपर ताज़ी सफेद मलाई और पिघलता मक्खन',
    doneness: 'Glistening butter beads along the pot edge; dal forms a rich, cohesive gravy that coats the spoon back without separating',
    doneness_hi: 'किनारों पर मक्खन की बूंदें तैरने लगें और दाल पानी से अलग न होकर गाढ़ी एकसार रहे'
  },
  'dhaba-style-rajma-chawal-cooker': {
    aroma: 'Pungent mustard oil bhunai, caramelized grated onions, roasted cumin & robust Punjabi spices',
    aroma_hi: 'सरसों के तेल में भुनते प्याज, भुना जीरा, लहसुन और पंजाबी गरम मसाले की जोरदार खुशबू',
    texture: 'Soft, creamy kidney beans in a thick onion-tomato gravy',
    texture_hi: 'मुंह में घुल जाने वाले कोमल राजमा और प्याज-टमाटर की गाढ़ी, लिपटी हुई ग्रेवी',
    visual: 'Vibrant rustic rust-red gravy with tender maroon rajma beans garnished with fresh green coriander',
    visual_hi: 'चटख लाल-भूरे रंग की गाढ़ी तरी, सुर्ख राजमा के दाने और ऊपर ताजा हरा धनिया',
    doneness: 'Rajma collapses with zero resistance when pressed; mashed bean starch binds the gravy into a velvety sauce',
    doneness_hi: 'उंगलियों से दबाने पर राजमा मक्खन की तरह दब जाए और तरी गाढ़ी मलाईदार बन जाए'
  },
  'restaurant-style-jeera-rice-fluffy': {
    aroma: 'Warm desi ghee, deeply toasted cumin seeds, fragrant bay leaf & floral green cardamom',
    aroma_hi: 'देसी घी में चटकते जीरे की भीनी सुगंध, तेजपत्ता और छोटी इलायची की महक',
    texture: 'Extra-long, individual, non-sticky basmati grains with a delicate buttery gloss',
    texture_hi: 'एक-एक दाना अलग खिला हुआ, लंबा और घी की हल्की चिकनाई वाला बासमती चावल',
    visual: 'Pearly white long basmati grains speckled with dark-golden toasted cumin seeds and green coriander',
    visual_hi: 'मोती जैसे चमकदार सफेद लंबे चावल, जिन पर सुनहरे भुने जीरे के दाने बिखरे हों',
    doneness: 'All steam craters disappear from surface; fluffed with a fork, each grain drops completely separate and intact',
    doneness_hi: 'चावल की सतह के सारे भाप वाले छेद सूख जाएं और कांटे से छेड़ने पर दाने अलग बिखरें'
  },
  'indori-kanda-poha-10-min-breakfast': {
    aroma: 'Crackling black mustard seeds, sizzling curry leaves, sweet onions & fresh lemon zest',
    aroma_hi: 'चटकती राई, कढ़ी पत्ता, मीठे प्याज की भाप और ताजे नींबू की खट्टी-मीठी खुशबू',
    texture: 'Pillowy-soft, moist flattened rice flakes with crunchy fried peanuts and tender potato cubes',
    texture_hi: 'रुई जैसे बेहद कोमल और रसीले पोहे, कुरकुरी तली मूंगफली और उबले आलू का स्वाद',
    visual: 'Bright sunshine-yellow fluffy flakes garnished with emerald coriander, golden sev, and ruby pomegranate',
    visual_hi: 'चमकीला पीला खिला-खिला पोहा, ऊपर बारीक भुजिया सेव, हरा धनिया और नींबू का टुकड़ा',
    doneness: 'Flakes feel steam-soft and warm throughout without clumps or dryness; pressing a flake yields instantly like silk',
    doneness_hi: 'पोहा छूने पर एकदम मुलायम व गर्म लगे और कढ़ाई में नीचे बिल्कुल चिपका न हो'
  },
  'warm-shahi-pulao': {
    aroma: 'Saffron milk, ghee-fried onions, green cardamom & toasted cashew sweetness',
    aroma_hi: 'केसरिया दूध, घी में तली प्याज, हरी इलायची और भुने काजू की शाही खुशबू',
    texture: 'Long, separate basmati grains with soft paneer cubes, plump raisins and crisp birista',
    texture_hi: 'लंबे खिले हुए बासमती दाने, मुलायम पनीर, फूले किशमिश और कुरकुरी बरिस्ता',
    visual: 'Golden saffron streaks across pearly rice, crowned with dark birista, cashews and green herbs',
    visual_hi: 'सफेद चावलों पर केसरिया सुनहरी लकीरें, ऊपर भूरी बरिस्ता, काजू और हरी पत्तियां',
    doneness: 'All water absorbed, grains spring back when pressed, and a gentle rest releases saffron steam',
    doneness_hi: 'पानी पूरी तरह सूख जाए, दाना दबाने पर लौटे और ढक्कन खोलते ही केसरिया भाप निकले'
  },
  'tikka-dum-biryani': {
    aroma: 'Charred paneer tikka, mustard oil, saffron milk & fresh mint under a sealed dum',
    aroma_hi: 'तवे पर सेका पनीर टिक्का, सरसों का तेल, केसरिया दूध और पुदीने की दमदार महक',
    texture: 'Fluffy separate rice over smoky, juicy paneer cubes with soft fried onions',
    texture_hi: 'खिले-खिले चावलों के नीचे स्मोकी और रसीला पनीर, साथ में मुलायम तली प्याज',
    visual: 'White and saffron rice layers with dark charred paneer, mint flecks and golden birista',
    visual_hi: 'सफेद और केसरिया चावल की परतें, काले सेके पनीर, हरी पुदीना और सुनहरी बरिस्ता',
    doneness: 'Rice is fully cooked but never mushy; paneer stays soft and the base releases ghee at the edges',
    doneness_hi: 'चावल पूरा पका हो पर चिपचिपा न हो, पनीर नरम रहे और तले की तरफ घी अलग दिखे'
  },
  'imli-ki-chutney': {
    aroma: 'Tangy tamarind, dark jaggery, roasted cumin & fennel with a hint of dry ginger',
    aroma_hi: 'खट्टी इमली, गहरे गुड़, भुने जीरे-सौंफ और सोंठ की चटपटी सोंधी महक',
    texture: 'Smooth, glossy syrup thick enough to coat a spoon but still pourable',
    texture_hi: 'चम्मच पर चढ़ने वाली चिकनी, चमकदार और बहने लायक गाढ़ी चटनी',
    visual: 'Deep amber-brown glossy chutney with a warm reddish tint',
    visual_hi: 'गहरे सुनहरे-भूरे रंग की चमकदार चटनी, जिसमें हल्की लालिमा हो',
    doneness: 'A finger drawn across the spoon leaves a clean line and the chutney drips slowly, not in a stream',
    doneness_hi: 'चम्मच पर उंगली फेरने से साफ लकीर बने और चटनी बूंद-बूंद गिरे, धार न बने'
  },
  'malai-kofta-curry': {
    aroma: 'Sweet tomato-cream gravy, cardamom, kasuri methi & toasted cashew richness',
    aroma_hi: 'मीठी टमाटर-मलाई ग्रेवी, इलायची, कसूरी मेथी और भुने काजू की मखमली महक',
    texture: 'Soft paneer koftas with a juicy cashew-raisin centre in a velvety, silky gravy',
    texture_hi: 'मुलायम पनीर के कोफ्ते, अंदर काजू-किशमिश और बाहर रेशम जैसी मखनी ग्रेवी',
    visual: 'Pale orange glossy gravy with round golden koftas, a cream swirl and coriander',
    visual_hi: 'हल्के नारंगी रंग की चमकदार ग्रेवी में सुनहरे कोफ्ते, ऊपर मलाई और हरा धनिया',
    doneness: 'Koftas hold their shape when nudged and the gravy coats the spoon without separating',
    doneness_hi: 'कोफ्ते छूने पर अपनी आकृति बनाए रखें और ग्रेवी चम्मच पर चढ़े, पानी अलग न छोड़े'
  },
  'panchamrit-recipe': {
    "aroma": "Pure cow ghee, floral wild honey, cardamom & fresh sacred tulsi leaves",
    "aroma_hi": "शुद्ध गाय के घी, शहद, इलायची और ताज़ी तुलसी की पावन सुगंध",
    "texture": "Silky, lump-free chilled nectar punctuated by crisp slivered almonds and plump raisins",
    "texture_hi": "चिकना, बिना गांठ वाला ठंडा अमृत और बीच में कुरकुरे बादाम व किशमिश",
    "visual": "Ivory creamy bowl dotted with golden saffron streaks, pistachios, and green tulsi",
    "visual_hi": "सफेद मलाईदार कटोरी में केसर की सुनहरी लकीरें, पिस्ता और हरी तुलसी",
    "doneness": "Completely smooth curd-milk emulsion with zero sourness or curdled flecks",
    "doneness_hi": "दही और दूध पूरी तरह एकसार मिल जाएं और कोई सफेद दाना अलग न दिखे"
  },
  'ragi-ambali-recipe': {
    "aroma": "Earthy roasted finger millet, tangy buttermilk, fresh curry leaves & toasted cumin",
    "aroma_hi": "सोंधी भुनी रागी, ताज़ी छाछ, करी पत्ते और भुने जीरे की ठंडी खुशबू",
    "texture": "Velvety, pourable probiotic drink with crisp crunch of finely diced shallots",
    "texture_hi": "मखमली चिकना पेय और हर घूंट में बारीक कटे प्याज का हल्का क्रंच",
    "visual": "Warm mauve-brown earthen cup garnished with green chili rings and curry leaves",
    "visual_hi": "मिट्टी के कुल्हड़ में हल्का गुलाबी-भूरा रागी पेय, ऊपर हरी मिर्च और करी पत्ता",
    "doneness": "Ragi porridge turns dark, glossy, and coats a spoon smoothly before cooling",
    "doneness_hi": "पकाते समय रागी का घोल गहरा चमकदार हो जाए और कच्चापन पूरी तरह निकल जाए"
  },
  'parsi-akuri-recipe': {
    "aroma": "Warm melted butter, sweet sautéed onions, toasted cumin & fresh coriander",
    "aroma_hi": "पिघले मक्खन, मीठे भुने प्याज, जीरा और ताज़े धनिये की मनभावन महक",
    "texture": "Soft, velvety, custard-like egg curds that spread effortlessly on buttered pav",
    "texture_hi": "बेहद नरम और मलाईदार कस्टर्ड जैसे अंडे जो मक्खन लगे पाव पर आसानी से फैलें",
    "visual": "Golden turmeric-tinted glossy ribbons flecked with red tomato and green herbs",
    "visual_hi": "सुनहरे पीले चमकदार अंडे, जिनमें लाल टमाटर और हरी धनिया साफ दिखे",
    "doneness": "Eggs look glossy and slightly soft off the flame; residual heat sets them without drying",
    "doneness_hi": "हल्के चमकदार और नरम रहते ही आंच बंद करें ताकि अंडे सूखे न हों"
  },
  'dhaniya-panjiri-recipe': {
    "aroma": "Warm toasted coriander seeds, pure cow ghee, green cardamom & tulsi",
    "aroma_hi": "घी में भुने ताज़े धनिये, इलायची और तुलसी की सौंधी खुशबू",
    "texture": "Light, sandy-fluffy roasted spice blend studded with crisp makhana and nuts",
    "texture_hi": "हल्का, दानेदार व भुरभुरा मिश्रण जिसमें कुरकुरे मखाने और मेवे हों",
    "visual": "Warm earthy-brown panjiri crowned with golden lotus seeds and slivered pistachios",
    "visual_hi": "हल्के भूरे रंग की पंजीरी, ऊपर सुनहरे मखाने, पिस्ता और तुलसी के पत्ते",
    "doneness": "Coriander turns a shade darker with nutty aroma and zero bitter burnt notes",
    "doneness_hi": "धनिया हल्का गहरा रंग ले ले और सोंधी महक आए, बिल्कुल जले नहीं"
  },
  'kolkata-jhalmuri-recipe': {
    "aroma": "Sharp pungent kachi ghani mustard oil, roasted bhaja masala & fresh lime",
    "aroma_hi": "कच्ची घानी सरसों के तेल की झन्नाटेदार महक, भाजा मसाला और नींबू",
    "texture": "Ultra-crisp puffed rice and crunchy peanuts contrasted with soft boiled potato",
    "texture_hi": "बेहद कुरकुरा मुरमुरा और मूंगफली, साथ में नरम उबले आलू के टुकड़े",
    "visual": "Golden-speckled muri in a paper cone studded with red onion, sev, and green chili",
    "visual_hi": "कागज़ के कोन में मसालेदार मुरमुरा, ऊपर चनाचूर, धनिया और नींबू की फांक",
    "doneness": "Every puff of muri is evenly coated in spice and oil while remaining crisp",
    "doneness_hi": "हर दाने पर मसाला और तेल बराबर लगे और मुरमुरा बिल्कुल कुरकुरा रहे"
  },
  'chakali-bhajani-recipe': {
    "aroma": "Toasted rice and lentils, carom seeds (ajwain) & nutty sesame seeds",
    "aroma_hi": "भुने चावल-दाल, अजवाइन और तले हुए तिल की सौंधी महक",
    "texture": "Light, airy, crisp spiral with hollow ridged crunch and zero greasiness",
    "texture_hi": "बेहद खस्ता, हल्की और अंदर से खोखली कुरकुरी चकली बिना किसी चिपचिपाहट के",
    "visual": "Uniform golden-brown pinwheel spirals dotted with white sesame seeds",
    "visual_hi": "एकसार सुनहरे-भूरे रंग की गोल स्पाइरल चकलियां जिन पर सफेद तिल चमकें",
    "doneness": "Oil bubbling subsides almost completely and chakli turns crisp golden-brown",
    "doneness_hi": "तेल में बुलबुले लगभग शांत हो जाएं और चकली एकसार सुनहरी हो जाए"
  },
  'peri-peri-aloo-paratha': {
    "aroma": "Smoky peri-peri paprika, roasted cumin, toasted whole wheat & melting butter",
    "aroma_hi": "स्मोकी पेरी-पेरी मसाला, भुना जीरा और तवे पर पिघलते मक्खन की महक",
    "texture": "Flaky, crisp blistered wheat crust giving way to soft, spicy potato filling",
    "texture_hi": "ऊपर से कुरकुरी सुनहरी परत और अंदर नरम व चटपटा पेरी-पेरी आलू भरावन",
    "visual": "Golden-spotted flatbread brushed with butter showing vibrant orange-red stuffing",
    "visual_hi": "मक्खन से चमकता सुनहरा पराठा जिसके अंदर लाल-नारंगी मसालेदार आलू दिखें",
    "doneness": "Both sides have crisp golden-brown spots and edges cook through without raw dough",
    "doneness_hi": "दोनों तरफ कुरकुरे सुनहरे चकत्ते आ जाएं और किनारे भी अच्छी तरह सिक जाएं"
  },
  'makhan-mishri-recipe': {
    "aroma": "Sweet fresh dairy cream, delicate saffron & crisp holy basil (tulsi)",
    "aroma_hi": "ताज़ी मलाई, केसर और पवित्र तुलसी दल की कोमल खुशबू",
    "texture": "Cloud-soft, airy whipped white butter contrasted with crunchy rock sugar crystals",
    "texture_hi": "रुई जैसा हल्का सफेद मक्खन और मुंह में घुलती कुरकुरी मिश्री के दाने",
    "visual": "Snow-white fluffy mound in an earthen matki topped with glistening mishri & pistachios",
    "visual_hi": "मिट्टी की मटकी में बर्फ जैसा सफेद मक्खन, ऊपर चमकती मिश्री और पिस्ता",
    "doneness": "Butter clumps separate cleanly from milky buttermilk with zero greasy melt",
    "doneness_hi": "सफेद मक्खन के गोले छाछ से पूरी तरह अलग हो जाएं और पिघलें नहीं"
  },
  'rajasthani-churma-ladoo': {
    "aroma": "Slow-fried whole wheat in cow ghee, warm jaggery, cardamom & nutmeg",
    "aroma_hi": "देसी घी में सिके गेहूं, गुड़, इलायची और जायफल की शाही खुशबू",
    "texture": "Coarse, sandy-grainy melt-in-mouth ladoo with crisp poppy seed coating",
    "texture_hi": "दानेदार, मुंह में घुल जाने वाला लड्डू और बाहर से खसखस का हल्का क्रंच",
    "visual": "Warm golden-brown spheres rolled in white khus khus and garnished with pistachios",
    "visual_hi": "सफेद खसखस में लिपटे सुनहरे गोल लड्डू, ऊपर पिस्ता और गुलाब की पंखुड़ियां",
    "doneness": "Ladoos bind firmly while warm without crumbling or turning hard when cool",
    "doneness_hi": "गुनगुने में आसानी से गोल बंध जाएं और ठंडा होने पर सख्त न हों"
  },
  'bihari-thekua-recipe': {
    "aroma": "Caramelized jaggery, sweet fennel seeds (saunf), dry coconut & desi ghee",
    "aroma_hi": "गुड़, मीठी सौंफ, सूखे नारियल और देसी घी की पारंपरिक सुगंध",
    "texture": "Crunchy, flaky biscuit-like exterior with a tender, crumbly wheat core",
    "texture_hi": "बाहर से खस्ता कुरकुरा और अंदर से बिस्किट जैसा भुरभुरा व नरम",
    "visual": "Deep golden-brown leaf and floral moulded discs with crisp edges",
    "visual_hi": "लकड़ी के सांचे की पत्ती व फूल की छाप वाले गहरे सुनहरे खस्ता ठेकुआ",
    "doneness": "Rich golden-brown in oil; turns crisp and snappy after 30 minutes of cooling",
    "doneness_hi": "धीमी आंच पर गहरा सुनहरा तला जाए और 30 मिनट ठंडा होने पर कुरकुरा हो जाए"
  },
  "gajar-ka-halwa-recipe": {
      "aroma": "Sweet caramelized milk curds, warm green cardamom & toasted desi ghee",
      "aroma_hi": "धीमी आंच पर भुने दूध, हरी इलायची और शुद्ध देसी घी की मीठी महक",
      "texture": "Moist, plump shredded carrots studded with rich milky khoya granules and crisp nuts",
      "texture_hi": "रसीले गाजर के लच्छे, दानेदार मावा और कुरकुरे भुने मेवे",
      "visual": "Deep ruby-crimson glossy halwa glistening with ghee droplets and golden cashews",
      "visual_hi": "चमकदार गहरा लाल हलवा जिसके ऊपर घी की चमक और सुनहरे काजू सजे हों",
      "doneness": "No pooling liquid at base when pressed with spatula; clean ghee sheen forms along edges",
      "doneness_hi": "कड़छी से दबाने पर पानी न निकले और किनारों पर घी की चमक दिखाई दे"
  },
  "sarson-ka-saag-makki-roti": {
      "aroma": "Earthy winter mustard greens, slow-browned garlic, roasted red chilies & pure desi ghee",
      "aroma_hi": "सरसों-बथुआ की सोंधी महक, घी में भुना लहसुन और सूखी लाल मिर्च का तड़का",
      "texture": "Velvety, softly grained lush saag paired with crisp, tender-centered corn flatbreads",
      "texture_hi": "मखमली हल्का दानेदार साग और बाहर से कुरकुरी व अंदर से नरम मक्की की रोटी",
      "visual": "Deep emerald-forest green saag crowned with melting ivory makhan beside golden spotted rotis",
      "visual_hi": "गहरे हरे रंग के साग पर पिघलता सफेद मक्खन और सुनहरी चित्तीदार मक्की की रोटियाँ",
      "doneness": "Saag coats spoon thickly without weeping water; Makki Roti puffs slightly with golden-brown blisters",
      "doneness_hi": "साग बिना पानी छोड़े चम्मच पर गाढ़ा टिके और मक्की की रोटी सुनहरी चित्ती आने तक सिक जाए"
  },
  "til-gud-ladoo-recipe": {
      "aroma": "Warm toasted white sesame seeds, earthy caramelized jaggery & sweet cardamom",
      "aroma_hi": "धीमे भुने सफेद तिल, पिघले गुड़ और हरी इलायची की सोंधी खुशबू",
      "texture": "Crisp toasted sesame crunch bound softly in melt-in-mouth jaggery without sticking to teeth",
      "texture_hi": "दांतों में न चिपकने वाले नरम गुड़ में लिपटे कुरकुरे तिल और मूंगफली",
      "visual": "Glossy golden-amber round ladoos speckled evenly with toasted sesame and crushed peanuts",
      "visual_hi": "भुने सफेद तिल और मूंगफली के दानों से सजे सुनहरे-भूरे चमकदार गोल लड्डू",
      "doneness": "Jaggery drop forms a soft pliable ball in water; ladoos hold spherical shape cleanly once cool",
      "doneness_hi": "पानी में गुड़ की नरम गोली बने और ठंडा होने पर लड्डू गोल आकार में टिकें"
  },
  "kadai-paneer-recipe": {
      "aroma": "Toasted coarse coriander seeds, charred bell peppers, kasuri methi & butter",
      "aroma_hi": "भुने साबुत धनिया, कश्मीरी मिर्च, कसूरी मेथी और मक्खन की धुआंधार खुशबू",
      "texture": "Plump golden-edged paneer cubes with crisp-tender peppers in thick glossy masala",
      "texture_hi": "नरम सुनहरे पनीर के टुकड़े, कुरकुरी शिमला मिर्च और गाढ़ा मसाला",
      "visual": "Deep crimson-rust spiced masala studded with vibrant green capsicum, purple onions & ginger slivers",
      "visual_hi": "गहरे लाल-नारंगी मसाले में हरी शिमला मिर्च, प्याज और अदरक के लच्छों की चमक",
      "doneness": "Oil separates cleanly along iron kadhai edges while capsicum stays crisp and bright green",
      "doneness_hi": "कढ़ाई के किनारों पर तेल चमकने लगे और शिमला मिर्च हरी व कुरकुरी बनी रहे"
  },
  "indian-masala-chai-recipe": {
      "aroma": "Pungent crushed ginger, sweet floral green cardamom, warm cinnamon & malty Assam tea",
      "aroma_hi": "ताज़ा कुटे अदरक, हरी इलायची, दालचीनी और असम चाय की तरोताजा करने वाली सुगंध",
      "texture": "Velvety, frothy, lightly creamy copper brew with clean mouthfeel",
      "texture_hi": "मखमली, झागदार और बिना किसी कसैलेपन वाली गाढ़ी कड़क चाय",
      "visual": "Rich terracotta-caramel hue topped with fine aerated milk foam in earthen kulhads",
      "visual_hi": "कुल्हड़ में तांबे जैसा गहरा बादामी रंग और ऊपर हल्का मखमली झाग",
      "doneness": "Tea reaches glossy caramel-tan color with frothy bubbles and rich spiced aroma without raw milk taste",
      "doneness_hi": "दूध का कच्चापन खत्म होकर चाय गहरा बादामी रंग व झाग पकड़ ले"
  },
  "garlic-butter-naan-tawa": {
      "aroma": "Toasted golden garlic, melting salted butter, fresh cilantro & smoky tandoor crust",
      "aroma_hi": "भुने लहसुन, पिघलते मक्खन, ताज़ा हरा धनिया और तंदूरी चकत्तों की महक",
      "texture": "Airy, pillowy-soft interior with crisp blistered spots and tender chew",
      "texture_hi": "अंदर से रुई जैसा मुलायम और बाहर से कुरकुरा तंदूरी चित्तीदार टेक्सचर",
      "visual": "Tear-drop flatbread dotted with golden-brown blisters, garlic flecks, cilantro & butter sheen",
      "visual_hi": "सुनहरे फफोलेदार चकत्तों, कटे लहसुन, धनिये और पिघले मक्खन से चमकता नान",
      "doneness": "Top puffs cleanly in large bubbles on tawa and develops amber-char blisters over direct flame",
      "doneness_hi": "ऊपर बड़े बुलबुले उठें और आंच पर उल्टा सेकने पर सुनहरे-काले तंदूरी चकत्ते दिखें"
  },
  "soft-idli-coconut-chutney": {
      "aroma": "Mild tangy fermented rice, fresh sweet coconut, roasted mustard seeds & crispy curry leaves",
      "aroma_hi": "हल्की फर्मेंटेड चावल-दाल की सौंधी खुशबू, ताज़ा नारियल और राई-करी पत्ते का तड़का",
      "texture": "Feather-light, pillowy spongy idli domes paired with creamy, crisp-tempered coconut chutney",
      "texture_hi": "बादल जैसी हल्की स्पंजी इडली और क्रीमी गाढ़ी नारियल चटनी",
      "visual": "Snow-white rounded domes arranged on emerald banana leaf beside snowy chutney with curry leaf garnish",
      "visual_hi": "हरे केले के पत्ते पर दूध जैसी सफेद गोल इडली और तड़केदार सफेद नारियल चटनी",
      "doneness": "Inserted toothpick emerges spotless after 10 mins steam; idli springs back when gently pressed",
      "doneness_hi": "10 मिनट बाद टूथपिक बिल्कुल साफ निकले और दबाने पर इडली स्पंज की तरह वापस उठे"
  },
  "tandoori-chicken-without-oven": {
      "aroma": "Smoky charred spices, warm Kashmiri chili, mustard oil, kasuri methi & sizzling butter",
      "aroma_hi": "तंदूरी धुएं, भुनी कश्मीरी मिर्च, कसूरी मेथी और पिघलते मक्खन की महक",
      "texture": "Char-blistered spiced crust yielding to tender, juicy bone-moist chicken inside",
      "texture_hi": "बाहर से भुने मसाले की परत और अंदर से बेहद नरम व जूसी चिकन",
      "visual": "Vibrant crimson-mahogany chicken legs marked with dark smoky blisters and bright chaat-masala gloss",
      "visual_hi": "गहरे लाल-भूरे तंदूरी रंग पर भुने काले-सुनहरे चकत्ते और मक्खन की चमक",
      "doneness": "Clear juices run cleanly when pricked near bone (74°C) and edges carry smoky blisters",
      "doneness_hi": "हड्डी के पास चाकू चुभाने पर साफ रस निकले और किनारों पर तंदूरी चकत्ते दिखें"
  },
  "chawal-ki-kheer-recipe": {
      "aroma": "Blooming saffron threads, crushed green cardamom, sweet simmered milk & toasted ghee nuts",
      "aroma_hi": "केसर, हरी इलायची, धीमी आंच पर पके दूध और घी में भुने मेवों की दिव्य खुशबू",
      "texture": "Silky, rabri-thick pudding with melt-in-mouth tender rice grains and crunchy almonds",
      "texture_hi": "रेशमी रबड़ी जैसी गाढ़ी खीर, मुंह में घुलते चावल और कुरकुरे बादाम-पिस्ता",
      "visual": "Ivory-saffron creamy pool topped with emerald pistachios, golden raisins & crimson rose petals",
      "visual_hi": "हल्का केसरिया क्रीमी रंग, ऊपर हरे पिस्ता, सुनहरी किशमिश और गुलाब की पंखुड़ियाँ",
      "doneness": "Milk reduces by a third and coats spoon cleanly while rice mashes effortlessly without chalky core",
      "doneness_hi": "दूध गाढ़ा होकर चम्मच पर टिकने लगे और चावल दबाते ही मक्खन जैसा मसल जाए"
  },
  "masala-moong-dal-khichdi": {
      "aroma": "Nutty toasted moong dal, sizzling golden garlic, roasted cumin, hing & pure desi ghee",
      "aroma_hi": "भुनी मूंग दाल, सुनहरे लहसुन, जीरा, हींग और शुद्ध देसी घी की तड़केदार महक",
      "texture": "Silky, flowing spoon-velvet rice & lentils punctuated by sweet green peas and crisp garlic",
      "texture_hi": "मखमली मलाईदार घी वाली खिचड़ी और ऊपर कुरकुरा भुना लहसुन",
      "visual": "Warm turmeric-gold khichdi gleaming with pooled melted ghee, toasted garlic chips, red chilies & cilantro",
      "visual_hi": "हल्दी के सुनहरे रंग की खिचड़ी पर चमकता घी, तली लाल मिर्च और हरा धनिया",
      "doneness": "Dal and rice melt cleanly into unified creamy flow with zero crunchy grains",
      "doneness_hi": "दाल और चावल एकसार मखमली घुल जाएं और कोई भी दाना कच्चा न रहे"
  }
};

/**
 * Returns sensory cues guide for a given recipe slug
 */
export function getRecipeSensoryGuide(slug, lang = 'en') {
  const guide = RECIPE_SENSORY_GUIDES[slug] || {
    aroma: 'Fragrant roasted spices, blooming whole aromatics & warm desi ghee',
    aroma_hi: 'देसी घी में भुनते खड़े मसालों और तड़के की मनभावन पारंपरिक सुगंध',
    texture: 'Harmonious, balanced texture true to authentic Indian home cooking',
    texture_hi: 'पारंपरिक भारतीय घरेलू स्वाद के अनुसार एकदम संतुलित और सटीक बनावट',
    visual: 'Rich, appetizing colors with glistening ghee or oil separation',
    visual_hi: 'आकर्षक प्राकृतिक रंग और मसालों से छूटती तेल या घी की चमकदार चमक',
    doneness: 'Spices are fully bloomed without raw notes; textures are tender and cohesive',
    doneness_hi: 'कच्चापन पूरी तरह खत्म हो चुका हो और व्यंजन का स्वाद एकसार हो'
  };

  const isHi = lang === 'hi';
  return {
    aroma: isHi ? guide.aroma_hi : guide.aroma,
    texture: isHi ? guide.texture_hi : guide.texture,
    visual: isHi ? guide.visual_hi : guide.visual,
    doneness: isHi ? guide.doneness_hi : guide.doneness
  };
}

/**
 * Extracts or generates a concise, crawlable sensory doneness cue for a specific step
 */
export function getStepSensoryCue(step, slug, lang = 'en') {
  const isHi = lang === 'hi';
  const text = `${step.title || ''} ${step.instruction || ''} ${step.tip || ''} ${step.caution || ''}`.toLowerCase();
  const stepNum = step.step_number;

  // 1. Dedicated Dish-Specific Milestones for High-Priority Missing Clusters
  if (slug === 'sabudana-khichdi-navratri-vrat') {
    if (stepNum === 1) {
      return isHi 
        ? 'धोने पर पानी बिल्कुल साफ निकले और साबूदाने से ढीला स्टार्च अलग हो जाए।'
        : 'Water drains crystal clear without milky cloudiness; rinsed pearls feel clean and separate.';
    }
    if (stepNum === 2) {
      return isHi
        ? 'अंगूठे और उंगली से दबाने पर दाना बिना किसी सख्त सफेद केंद्र के पूरी तरह मैश हो जाए।'
        : 'Pressed firmly between thumb and forefinger, pearl mashes completely flat with zero hard white core.';
    }
    if (stepNum === 3) {
      return isHi
        ? 'प्रत्येक दाने पर दरदरी भुनी मूंगफली का सूखा सुरक्षात्मक लेप चढ़ जाए जो चिपकने से रोके।'
        : 'Every pearl is evenly dusted with coarse roasted peanut powder, keeping pearls separate and dry.';
    }
    if (stepNum === 4) {
      return isHi
        ? 'देसी घी में जीरा सुनहरे रंग में चटकने लगे और आलू के टुकड़े किनारों से हल्के कुरकुरे हो जाएं।'
        : 'Cumin seeds crackle to deep golden in fragrant cow ghee; potato edges turn crisp and lightly golden.';
    }
    if (stepNum === 5) {
      return isHi
        ? 'साबूदाने के सफेद दाने पारदर्शी कांच की गोलियों जैसे चमकने लगें और कढ़ाई में बिल्कुल न चिपकें।'
        : 'All chalky white centers vanish as pearls turn glistening translucent like glass marbles, sliding easily off the pan.';
    }
    if (stepNum === 6) {
      return isHi
        ? 'धीमी भाप में दाने रुई जैसे कोमल हो जाएं और नींबू-धनिया की ताज़ा महक फैल जाए।'
        : 'Khichdi locks in steam-soft texture; lemon juice and fresh coriander impart bright, uplifting aroma.';
    }
  }

  if (slug === 'restaurant-style-dal-makhani-cooker') {
    if (stepNum === 1 || text.includes('soak') || text.includes('scrub')) {
      return isHi
        ? 'दाल का पानी पारदर्शी हो जाए और उड़द दाल के दाने फूलकर मुलायम हो जाएं।'
        : 'Water drains clean after firm palm scrubbing; black urad lentils feel plump and hydrated.';
    }
    if (stepNum === 2 || text.includes('pressure') || text.includes('whistle')) {
      return isHi
        ? 'उड़द और राजमा उंगलियों से दबाने पर मक्खन की तरह मुलायम पिस जाएं।'
        : 'Lentils and kidney beans yield to gentle finger pressure, completely buttery soft without graininess.';
    }
    if (stepNum === 3 || text.includes('bhunai') || text.includes('butter')) {
      return isHi
        ? 'मक्खन में टमाटर और लहसुन-अदरक का पेस्ट भुनकर किनारों पर चमक छोड़ने लगे।'
        : 'Tomato-butter bhunai releases fragrant sweet aroma; glossy butter drops bead along the pan edges.';
    }
    if (stepNum === 4 || text.includes('combine') || text.includes('mash')) {
      return isHi
        ? 'दाल और टमाटर का मसाला एकसार मिलकर गहरा महोगनी रंग ले लें।'
        : 'Lentils bind cohesively with the aromatic tomato base, developing a deep mahogany-red hue.';
    }
    if (stepNum === 5 || text.includes('simmer')) {
      return isHi
        ? 'दाल चम्मच के पीछे मखमली लेप की तरह जमने लगे और धीमी आंच पर रेशमी बन जाए।'
        : 'Slow simmer emulsifies natural bean starches into a glossy, velvety gravy that coats a wooden spoon.';
    }
    if (stepNum === 6 || text.includes('cream') || text.includes('methi')) {
      return isHi
        ? 'कसूरी मेथी की सोंधी खुशबू फैले और ताजी क्रीम की धार से ग्रेवी रेशमी हो जाए।'
        : 'Toasted kasuri methi releases sweet earthy aroma; cream swirl melts into a luxurious satin finish.';
    }
  }

  if (slug === 'dhaba-style-rajma-chawal-cooker') {
    if (stepNum === 2 || text.includes('bhunai') || text.includes('onion')) {
      return isHi
        ? 'सरसों के तेल में कसे हुए प्याज गहरे बादामी-लाल हो जाएं और कच्चापन खत्म हो जाए।'
        : 'Grated onions caramelize into an even, deep reddish-amber paste in pungent mustard oil.';
    }
    if (stepNum === 4 || text.includes('mash') || text.includes('thicken')) {
      return isHi
        ? 'मैश किए हुए राजमा से तरी गाढ़ी, मलाईदार और एकसार बन जाए।'
        : 'Ladle-mashed kidney beans naturally bind the broth into a rich, velvety restaurant-style gravy.';
    }
  }

  if (slug === 'restaurant-style-jeera-rice-fluffy') {
    if (stepNum === 1 || stepNum === 2 || text.includes('soak')) {
      return isHi
        ? 'चावल का दाना दूधिया सफेद और लंबा दिखे, अतिरिक्त स्टार्च धुल जाए।'
        : 'Grains turn milky opaque white; water drains crystal clear to prevent post-cooking stickiness.';
    }
    if (stepNum === 3 || text.includes('jeera') || text.includes('ghee')) {
      return isHi
        ? 'देसी घी में जीरा गहरे सुनहरे रंग में चटककर भीनी खुशबू फैलाने लगे।'
        : 'Whole cumin crackles to deep nutty amber in foaming desi ghee without darkening.';
    }
    if (stepNum === 4 || stepNum === 5 || text.includes('boil')) {
      return isHi
        ? 'चावल की सतह पर भाप के छोटे-छोटे गड्ढे दिखने लगें और पानी सूख जाए।'
        : 'Liquid absorbs until steam craters appear across the surface; grains elongate dramatically.';
    }
    if (stepNum === 6 || text.includes('fluff') || text.includes('rest')) {
      return isHi
        ? 'कांटे से छेड़ने पर एक-एक दाना अलग-अलग बिखरे और घी की चमक झलके।'
        : 'Fork fluffs extra-long, non-sticky grains that separate effortlessly with a delicate buttery sheen.';
    }
  }

  if (slug === 'indori-kanda-poha-10-min-breakfast') {
    if (stepNum === 1 || text.includes('rinse')) {
      return isHi
        ? 'पोहा पानी सोखकर रुई जैसा कोमल हो जाए लेकिन आपस में चिपके नहीं।'
        : 'Flakes hydrate into soft, separate individual flakes without turning mushy or sticky.';
    }
    if (stepNum === 2 || text.includes('peanut')) {
      return isHi
        ? 'मूंगफली के दाने चटककर कुरकुरे और लाल-सुनहरे हो जाएं।'
        : 'Raw peanuts crackle and toast to an even deep mahogany-gold with audible snaps.';
    }
    if (stepNum === 3 || text.includes('onion') || text.includes('potato')) {
      return isHi
        ? 'राई चटके और कटे प्याज पारदर्शी व मीठे हो जाएं।'
        : 'Mustard seeds pop vigorously; sweet onions soften to translucent tenderness without browning.';
    }
    if (stepNum === 4 || stepNum === 5 || text.includes('toss') || text.includes('steam')) {
      return isHi
        ? 'पोहा चमकीला पीला हो जाए और भाप की गर्माहट से एकदम मुलायम लगे।'
        : 'Flakes take on an even sunshine-yellow hue; gentle steam renders every flake pillowy-soft.';
    }
  }

  // 2. Contextual Cooking Phase Checks
  if (text.includes('marinat') && (slug.includes('chicken') || slug.includes('tikka') || slug.includes('biryani') || text.includes('curd'))) {
    return isHi
      ? 'मसाले अंदर तक समा जाते हैं और सामग्री पर एक समान चमकदार परत चढ़ जाती है।'
      : 'Marinade coats evenly; ground spices cling tightly without watery runoff.';
  }
  if (text.includes('rest') && (text.includes('dough') || text.includes('atta') || text.includes('knead') || text.includes('batter'))) {
    return isHi
      ? 'आटे का खिंचाव शांत हो जाता है, सतह चिकनी और बेलने के लिए एकदम लचीली हो जाती है।'
      : 'Gluten relaxes; dough turns smooth, supple, and rolls out effortlessly without springing back.';
  }
  if (text.includes('rest') && (text.includes('rice') || text.includes('pulao') || text.includes('biryani'))) {
    return isHi
      ? 'भाप चावल के दानों के अंदर समा जाती है और दाने छूने पर टूटते नहीं बल्कि खिले रहते हैं।'
      : 'Residual steam settles into grains; rice grains firm up slightly so they fork-fluff without breaking.';
  }
  if (text.includes('birista') || (text.includes('onion') && (text.includes('golden') || text.includes('brown')))) {
    return isHi
      ? 'प्याज हल्के गुलाबी से समान सुनहरे-भूरे रंग में बदल जाते हैं और हल्की मिठास छूटती है।'
      : 'Onions transition from translucent to an even, deep golden-amber with sweet aroma.';
  }
  if (text.includes('parboil') || (text.includes('rice') && text.includes('boil'))) {
    return isHi
      ? 'चावल का दाना दबाने पर 3 टुकड़ों में टूटता है, दाने में कोई सख्त कच्चापन नहीं रहता।'
      : 'Rice grain bends and breaks into 3 pieces without chalkiness; water smells fragrant.';
  }
  if (text.includes('dum') && (slug.includes('biryani') || text.includes('handi') || text.includes('seal'))) {
    return isHi
      ? 'हांडी से भाप की महकती खुशबू निकलती है और पेंदे से हल्की चटकने की आवाज आती है।'
      : 'Intense aromatic steam billows; pot base emits a subtle crackle signaling doneness.';
  }
  if (text.includes('steam') && (slug.includes('momos') || text.includes('strainer'))) {
    return isHi
      ? 'मोमोज़ की परत पारदर्शी, चमकदार दिखने लगे और उंगली लगाने पर आटा बिल्कुल न चिपके।'
      : 'Wrapper turns translucent and glossy; touching the surface reveals a firm, non-sticky texture.';
  }
  if (text.includes('fry') || text.includes('deep fry') || text.includes('samosa') || text.includes('kachori') || text.includes('tikki')) {
    return isHi
      ? 'तेल के तेज बुलबुले शांत हो जाते हैं और परत खस्ता, सुनहरी-बादामी हो जाती है।'
      : 'Vigorous oil bubbling subsides; crust turns evenly golden-amber and blister-free.';
  }
  if (text.includes('bhun') || text.includes('oil separate') || text.includes('ghee separate') || text.includes('roghan') || text.includes('sear')) {
    return isHi
      ? 'मसाला कड़ाही के किनारों से तेल/घी छोड़ने लगता है और कच्चेपन की महक खत्म हो जाती है।'
      : 'Glossy oil beads separate along the rim; raw aromatics yield to sweet, roasted notes.';
  }
  if (text.includes('tadka') || text.includes('temper')) {
    if (text.includes('cumin') || text.includes('jeera') && !text.includes('mustard')) {
      return isHi
        ? 'जीरा देसी घी में चटककर सुनहरा हो जाता है और सौंधी भीनी खुशबू छोड़ता है।'
        : 'Cumin seeds crackle to a fragrant golden-brown in warm ghee without burning.';
    }
    return isHi
      ? 'राई और जीरा तेज आवाज के साथ चटकते हैं और करी पत्ते कुरकुरे होकर महक छोड़ते हैं।'
      : 'Mustard seeds crackle vigorously; curry leaves turn crisp, releasing pungent aroma.';
  }
  if (text.includes('dough') || text.includes('knead')) {
    return isHi
      ? 'आटा चिकना और लचीला हो जाता है, दबाने पर धीरे से वापस उभरता है।'
      : 'Dough turns smooth, pliable, and springs back gently when pressed with a finger.';
  }
  if (text.includes('roast') || text.includes('besan') || text.includes('cashew')) {
    return isHi
      ? 'मिश्रण का रंग गहरा होकर झागदार हो जाता है और सोंधी नटी खुशबू फैलती है।'
      : 'Mixture turns frothy, warm golden-brown, releasing an intoxicating toasted nutty aroma.';
  }

  // Fallback to recipe sensory guide
  const guide = getRecipeSensoryGuide(slug, lang);
  return isHi
    ? `सुगंध: ${guide.aroma}; दृश्य संकेत: ${guide.visual}।`
    : `Aroma: ${guide.aroma}; Visual cue: ${guide.visual}.`;
}

/**
 * Returns formatted dual measurement (both volumetric and metric)
 */
export function formatDualMeasurement(quantity, unit, lang = 'en') {
  if (quantity === undefined || quantity === null) return '';
  const isHi = lang === 'hi';
  const q = Number(quantity);
  const u = (unit || '').toLowerCase().trim();

  // Cup conversions
  if (u.includes('cup') || u.includes('कप')) {
    const grams = Math.round(q * 200); // Standard Indian flour/rice/lentil cup ~200g
    return isHi
      ? `${quantity} कप (~${grams} ग्राम)`
      : `${quantity} ${q > 1 ? 'cups' : 'cup'} (~${grams}g)`;
  }

  // Tablespoon conversions
  if (u.includes('tbsp') || u.includes('बड़ा चम्मच')) {
    const ml = Math.round(q * 15);
    return isHi
      ? `${quantity} बड़ा चम्मच (~${ml} मिली)`
      : `${quantity} tbsp (~${ml}ml)`;
  }

  // Teaspoon conversions
  if (u.includes('tsp') || u.includes('छोटा चम्मच') || u.includes('चम्मच')) {
    const ml = Math.round(q * 5);
    return isHi
      ? `${quantity} छोटा चम्मच (~${ml} मिली)`
      : `${quantity} tsp (~${ml}ml)`;
  }

  // Grams
  if (u === 'g' || u === 'gram' || u === 'grams' || u === 'ग्राम') {
    return isHi
      ? `${quantity} ग्राम`
      : `${quantity}g`;
  }

  // Kilograms
  if (u === 'kg' || u === 'किग्रा' || u === 'किलो') {
    return isHi
      ? `${quantity} किग्रा (~${q * 1000} ग्राम)`
      : `${quantity} kg (~${q * 1000}g)`;
  }

  // Milliliters
  if (u === 'ml' || u === 'मिली') {
    return isHi
      ? `${quantity} मिली`
      : `${quantity}ml`;
  }

  // Strands (Saffron / Kesar)
  if (u.includes('strand') || u.includes('धागे') || u.includes('लच्छे')) {
    return isHi
      ? `${quantity} धागे (लच्छे)`
      : `${quantity} strands`;
  }

  // Tea Bags
  if (u.includes('tea bag') || u.includes('bag') || u.includes('बैग')) {
    return isHi
      ? `${quantity} टी बैग्स`
      : `${quantity} tea bags`;
  }

  // Sachets / Tastemakers
  if (u.includes('sachet') || u.includes('packet') || u.includes('सैशे') || u.includes('पैकेट')) {
    return isHi
      ? `${quantity} सैशे (पैकेट)`
      : `${quantity} sachets`;
  }

  // Cloves (Garlic / Spices)
  if (u.includes('clove') || u.includes('कली') || u.includes('कलियाँ')) {
    return isHi
      ? `${quantity} कलियाँ`
      : `${quantity} cloves`;
  }

  // Pieces / count
  if (u.includes('piece') || u.includes('pc') || u.includes('पीस') || u.includes('नग') || !unit) {
    return isHi
      ? `${quantity} ${q > 1 ? 'पीस' : 'पीस'}`
      : `${quantity} ${q > 1 ? 'pcs' : 'pc'}`;
  }

  return `${quantity} ${unit}`;
}
