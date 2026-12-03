import React from 'react';

// ============================================================================
// RECIPE VIDEO EMBED — Lazy-Loaded YouTube Facade
// ============================================================================
// Only renders a YouTube "facade" (thumbnail + play button) that loads the
// youtube-nocookie.com iframe on click. Prevents LCP/CLS degradation.
// VideoObject schema is injected into JSON-LD only when a real video ID exists.
// ============================================================================

const YOUTUBE_VIDEO_PLAN = {
  // Standardized title format: [Dish Name] Recipe in [Time] | [Key Style/USP] | Zaayka
  // Standardized description template with 2-line hook, recipe link, key ingredients, chapters
  // Standardized chapter list: 0:00 preview, 0:15 key technique, 0:45 final cooking, 1:05 recipe link

  // Top 10 recipe video mappings (URL paths → YouTube video IDs)
  // These are planned/proposed videos — no fake/placeholder videos on live pages
  mappings: {
    'hyderabadi-dum-biryani': {
      id: 'VIDEO_HYDERABADI_BIRYANI_ID', // Will be replaced with actual YouTube ID
      title: 'Hyderabadi Chicken Dum Biryani Recipe in 80 Minutes | Saffron Basmati & Crispy Birista | Zaayka',
      descriptionTemplate:
        '"Cook authentic Hyderabadi Chicken Dum Biryani at home with live step timers, saffron basmati rice, and crispy birista. Perfect for special occasions and family dinners."',
      keyIngredients: 'Aged basmati rice, chicken, saffron, birista (fried onions), yogurt, whole spices',
      chapters: [
        { timestamp: '0:00', title: 'Dish Preview & Prep' },
        { timestamp: '0:15', title: 'Key Technique: 70% Parboil & Dum Sealing' },
        { timestamp: '0:45', title: 'Final Cooking & Plating' },
        { timestamp: '1:05', title: 'Full Recipe on Zaayka.in' }
      ]
    },
    'butter-chicken': {
      id: 'VIDEO_BUTTER_CHICKEN_ID',
      title: 'Butter Chicken Recipe — Delhi Murgh Makhani in 55 Minutes | Zaayka',
      descriptionTemplate:
        '"Make silky Delhi-style Butter Chicken with charred tandoori chicken, tomato-cashew gravy and kasuri methi. Step timers and ₹ cost estimate included."',
      keyIngredients: 'Tandoori chicken, tomato-cashew gravy, kasuri methi, cream, butter',
      chapters: [
        { timestamp: '0:00', title: 'Dish Preview & Prep' },
        { timestamp: '0:15', title: 'Key Technique: Marinate & Tandoori Char' },
        { timestamp: '0:45', title: 'Final Cooking & Gravy Finish' },
        { timestamp: '1:05', title: 'Full Recipe on Zaayka.in' }
      ]
    },
    'paneer-butter-masala': {
      id: 'VIDEO_PANEER_BUTTER_MASALA_ID',
      title: 'Shahi Paneer Butter Masala Recipe in 40 Minutes | Cashew-Tomato Gravy | Zaayka',
      descriptionTemplate:
        '"Whip up velvety Shahi Paneer Butter Masala with cashew-tomato gravy, soft paneer cubes and live bhunai timers. Storage and FAQ tips included."',
      keyIngredients: 'Paneer, cashew paste, tomato purée, kasuri methi, cream',
      chapters: [
        { timestamp: '0:00', title: 'Dish Preview & Prep' },
        { timestamp: '0:15', title: 'Key Technique: Cashew Paste & Bhunai' },
        { timestamp: '0:45', title: 'Final Cooking & Gravy Finish' },
        { timestamp: '1:05', title: 'Full Recipe on Zaayka.in' }
      ]
    },
    'veg-pulao': {
      id: 'VIDEO_VEG_PULAO_ID',
      title: 'Royal Veg Pulao Recipe in 50 Minutes | Ghee Basmati & Whole Spices | Zaayka',
      descriptionTemplate:
        '"Cook fluffy Royal Veg Pulao with aged basmati, pure desi ghee and whole spices. Step-by-step timers, serving ideas and a ₹ cost breakdown."',
      keyIngredients: 'Aged basmati rice, pure desi ghee, whole spices, mixed vegetables, paneer',
      chapters: [
        { timestamp: '0:00', title: 'Dish Preview & Prep' },
        { timestamp: '0:15', title: 'Key Technique: Ghee Blooming & Rice Parboil' },
        { timestamp: '0:45', title: 'Final Cooking & Plating' },
        { timestamp: '1:05', title: 'Full Recipe on Zaayka.in' }
      ]
    },
    'crispy-samosa': {
      id: 'VIDEO_CRISPY_SAMOSA_ID',
      title: 'Crispy Samosa Recipe in 60 Minutes | Halwai Style | Zaayka',
      descriptionTemplate:
        '"Fry blister-free Halwai Style Samosa with a flaky ajwain crust and spiced potato-pea filling. Plus imli chutney tips and live frying timers."',
      keyIngredients: 'Maida/all-purpose flour, ajwain, potatoes, green peas, oil for frying',
      chapters: [
        { timestamp: '0:00', title: 'Dish Preview & Prep' },
        { timestamp: '0:15', title: 'Key Technique: Dough Rest & Flaky Crust' },
        { timestamp: '0:45', title: 'Final Frying & Chutney Pairing' },
        { timestamp: '1:05', title: 'Full Recipe on Zaayka.in' }
      ]
    },
    'kaju-katli': {
      id: 'VIDEO_KAJU_KATLI_ID',
      title: 'Kaju Katli Recipe in 30 Minutes | Halwai Style | Zaayka',
      descriptionTemplate:
        '"Make melt-in-mouth Kaju Katli with one-string sugar syrup, exact gram measurements and a 10-day shelf life. Step timers and ₹ cost included."',
      keyIngredients: 'Cashews, sugar, water, cardamom, edible silver leaf',
      chapters: [
        { timestamp: '0:00', title: 'Dish Preview & Prep' },
        { timestamp: '0:15', title: 'Key Technique: One-String Sugar Syrup' },
        { timestamp: '0:45', title: 'Final Setting & Cutting' },
        { timestamp: '1:05', title: 'Full Recipe on Zaayka.in' }
      ]
    },
    'besan-ladoo': {
      id: 'VIDEO_BESAN_LADOO_ID',
      title: 'Besan Ladoo Recipe in 45 Minutes | Danedar | Zaayka',
      descriptionTemplate:
        '"Roast coarse besan in pure desi ghee for nutty Danedar Besan Ladoo in 45 minutes—with a 4-week shelf life, exact measurements and a ₹ cost calculator."',
      keyIngredients: 'Coarse besan (gram flour), pure desi ghee, sugar, cardamom, nuts',
      chapters: [
        { timestamp: '0:00', title: 'Dish Preview & Prep' },
        { timestamp: '0:15', title: 'Key Technique: Low-Flame Besan Roast' },
        { timestamp: '0:45', title: 'Final Shaping & Setting' },
        { timestamp: '1:05', title: 'Full Recipe on Zaayka.in' }
      ]
    },
    'mix-veg-sabzi': {
      id: 'VIDEO_MIX_VEG_SABZI_ID',
      title: 'Mix Veg Sabzi Recipe in 45 Minutes | Shahi Restaurant Style | Zaayka',
      descriptionTemplate:
        '"Cook restaurant-style Shahi Mix Veg Sabzi with crisp seasonal vegetables, paneer and a rich makhani gravy—step timers, FAQs and ₹ cost included."',
      keyIngredients: 'Seasonal vegetables (carrot, beans, peas, potato), paneer, onion-tomato cashew gravy',
      chapters: [
        { timestamp: '0:00', title: 'Dish Preview & Prep' },
        { timestamp: '0:15', title: 'Key Technique: Separate Veg Fry & Makhani Gravy' },
        { timestamp: '0:45', title: 'Final Cooking & Combining' },
        { timestamp: '1:05', title: 'Full Recipe on Zaayka.in' }
      ]
    },
    'matar-paneer': {
      id: 'VIDEO_MATAR_PANEER_ID',
      title: 'Shahi Matar Paneer Recipe in 40 Minutes | Restaurant Style | Zaayka',
      descriptionTemplate:
        '"Cook restaurant-style Shahi Matar Paneer in 40 minutes with sweet peas, soft paneer and a rich onion-tomato-cashew gravy—step timers and storage tips."',
      keyIngredients: 'Paneer, sweet green peas, onion, tomato purée, cashew paste, kasuri methi',
      chapters: [
        { timestamp: '0:00', title: 'Dish Preview & Prep' },
        { timestamp: '0:15', title: 'Key Technique: Onion-Tomato Bhunai Base' },
        { timestamp: '0:45', title: 'Final Cooking & Gravy Finish' },
        { timestamp: '1:05', title: 'Full Recipe on Zaayka.in' }
      ]
    },
    'aloo-gobhi-matar': {
      id: 'VIDEO_ALOO GOBHI MATAR_ID',
      title: 'Aloo Gobi Matar Dhaba Style in 35 Minutes | Dry Sabzi | Zaayka',
      descriptionTemplate:
        '"Make Dhaba Style Aloo Gobi Matar in 35 minutes—crisp cauliflower, mustard-oil tempering and a no-water dry sabzi method with live timers and ₹ cost."',
      keyIngredients: 'Cauliflower, potato, green peas, mustard oil, cumin, amchur (dry mango powder)',
      chapters: [
        { timestamp: '0:00', title: 'Dish Preview & Prep' },
        { timestamp: '0:15', title: 'Key Technique: Mustard-Oil Tempering & Dry Sabzi Method' },
        { timestamp: '0:45', title: 'Final Cooking & Dry Finish' },
        { timestamp: '1:05', title: 'Full Recipe on Zaayka.in' }
      ]
    },
    'baingan-bharta': {
      id: 'VIDEO_BAingan BHARTA_ID',
      title: 'Baingan Bharta Dhaba Style in 40 Minutes | Smoky Eggplant | Zaayka',
      descriptionTemplate:
        '"Make smoky Dhaba Style Baingan Bharta in 40 minutes with fire-roasted eggplant, mustard oil and garlic—plus direct-flame tips, timers and a ₹ cost estimate."',
      keyIngredients: 'Eggplant, mustard oil, garlic, onion, tomato, green chili, coriander',
      chapters: [
        { timestamp: '0:00', title: 'Dish Preview & Prep' },
        { timestamp: '0:15', title: 'Key Technique: Direct-Flame Roasting of Eggplant' },
        { timestamp: '0:45', title: 'Final Cooking & Mashing' },
        { timestamp: '1:05', title: 'Full Recipe on Zaayka.in' }
    }
  }
};

// ============================================================================
// Facade Component — renders a clickable thumbnail that loads the iframe on click
// ============================================================================

export function RecipeVideoEmbed({ youtubeVideoId, recipeSlug, recipeTitle }) {
  if (!youtubeVideoId) {
    // No video yet — render nothing to avoid broken/empty video boxes
    return null;
  }

  const videoInfo = YOUTUBE_VIDEO_PLAN.mappings[youtubeVideoId];
  if (!videoInfo) {
    // Unknown video ID — render nothing
    return null;
  }

  const videoId = youtubeVideoId; // YouTube short ID (11 chars)
  const thumbnailURL = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  const iframeURL = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&controls=1&showinfo=0`;

  const [isLoaded, setIsLoaded] = useState(false);
  const ref = useRef(null);

  const handleLoad = () => setIsLoaded(true);

  return (
    <div
      ref={ref}
      className="rounded-2xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity duration-300"
      onClick={() => {
        // Load the iframe into a modal or replace the facade
        // For now, just set loaded state to trigger iframe render
        setIsLoaded(true);
      }}
      role="button"
      aria-label={`Watch ${recipeTitle} YouTube recipe video`}
    >
      {!isLoaded && (
        <div className="relative aspect-[16/9] bg-black">
          <img
            src={thumbnailURL}
            alt={}
            className="w-full h-full object-cover transition-opacity"
            loading="lazy"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-black/60 flex items-center justify-center mx-auto">
              <svg
                className="w-8 h-8 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-labelledby="play-button-label"
              >
                <path d="M8 5v8h8v5h5v-8h5v-5h-8V5H8zm7.5-3h-5v5h3v-5h5v5h-3v5h-5v-5H5.5zM5 9h5v5H5V9zm8 0h5v5h-5V9zm3-10h2v2h-2V-1z" />
              </svg>
              </svg>
              </div>
            </div>
          )}
          {isLoaded && (
            <iframe
              ref={ref}
              width="100%"
              height="100%"
              src={iframeURL}
              title={recipeTitle} || 'Zaayka Recipe Video'
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="w-full h-full"
            />
          )}
        </div>
      )}
    </div>
  );
}

// Export the video plan for use in other modules
export { YOUTUBE_VIDEO_PLAN };
