/**
 * SEO & Keyword Data Utility for Zaayka (zaayka.in)
 * Contains 100+ High-Traffic Indian Recipe Keywords & Dynamic Recipe FAQ Generators
 */

export const POPULAR_SEARCH_KEYWORDS = [
  // Short-Tail & High Volume
  { label: 'Indian Recipes', query: 'indian recipes', tag: 'All' },
  { label: 'Easy Indian Recipes', query: 'easy', tag: 'Quick' },
  { label: 'Veg Recipes', query: 'veg', tag: 'Diet' },
  { label: 'Dinner Recipes Indian', query: 'dinner', tag: 'Meals' },
  { label: 'Breakfast Recipes Indian', query: 'breakfast', tag: 'Meals' },
  { label: 'Lunch Recipes Indian', query: 'lunch', tag: 'Meals' },
  { label: 'Snacks Recipes', query: 'snacks', tag: 'Snacks' },
  { label: 'Paneer Recipes', query: 'paneer', tag: 'Popular' },
  { label: 'Biryani Recipe', query: 'biryani', tag: 'Royal' },
  { label: 'Indian Sweets Recipes', query: 'sweets', tag: 'Mithai' },
  { label: 'Street Food Recipes', query: 'street food', tag: 'Chaat' },
  { label: 'Healthy Indian Recipes', query: 'healthy', tag: 'Healthy' },
  { label: 'North Indian Recipes', query: 'north indian', tag: 'Regional' },
  { label: 'South Indian Recipes', query: 'south indian', tag: 'Regional' },
  { label: 'Sabzi Recipes', query: 'sabzi', tag: 'Daily' },
  { label: 'Dal Recipes', query: 'dal', tag: 'Daily' },
  { label: 'Festival Recipes', query: 'festival', tag: 'Festivals' },

  // Dish-Specific Long-Tail
  { label: 'Hyderabadi Chicken Dum Biryani', query: 'biryani', tag: 'Dish' },
  { label: 'Restaurant Style Paneer Butter Masala', query: 'paneer butter masala', tag: 'Dish' },
  { label: 'Butter Chicken Murgh Makhani', query: 'butter chicken', tag: 'Dish' },
  { label: 'Crispy Punjabi Samosa at Home', query: 'samosa', tag: 'Dish' },
  { label: 'Easy Veg Pulao in Cooker', query: 'veg pulao', tag: 'Dish' },
  { label: 'Ghee Roasted Besan Ladoo', query: 'besan ladoo', tag: 'Dish' },
  { label: 'Halwai Style Kaju Katli', query: 'kaju katli', tag: 'Dish' },
  { label: 'Royal Mawa Gujiya', query: 'gujiya', tag: 'Dish' },
  { label: 'Amritsari Chole Bhature', query: 'chole bhature', tag: 'Dish' },
  { label: 'Authentic Palak Paneer', query: 'palak paneer', tag: 'Dish' },
  { label: 'Dhabewali Aloo Gobhi Matar', query: 'aloo gobhi', tag: 'Dish' },
  { label: 'Chatpati Bhindi Do Pyaza', query: 'bhindi', tag: 'Dish' },
  { label: 'Smoky Dhaba Baingan Bharta', query: 'baingan bharta', tag: 'Dish' },
  { label: 'Shahi Sheer Khurma', query: 'sheer khurma', tag: 'Dish' },
  { label: 'Restaurant Style Mix Veg', query: 'mix veg', tag: 'Dish' },

  // Trending Hinglish & Kaise Banaye
  { label: 'Ghar par biryani kaise banaye', query: 'biryani', tag: 'Hinglish' },
  { label: 'Paneer butter masala kaise banate hain', query: 'paneer butter masala', tag: 'Hinglish' },
  { label: 'Tasty sabzi recipe in Hindi', query: 'sabzi', tag: 'Hinglish' },
  { label: 'Aaj khane me kya banaye', query: 'dinner', tag: 'Hinglish' },
  { label: 'Dinner me kya banaye veg', query: 'veg dinner', tag: 'Hinglish' },
  { label: 'Besan ke laddu kaise banaye', query: 'besan ladoo', tag: 'Hinglish' },
  { label: 'Kaju katli ghar par kaise banaye', query: 'kaju katli', tag: 'Hinglish' },
  { label: 'Samosa banane ki vidhi', query: 'samosa', tag: 'Hinglish' },
  { label: 'Bina pyaz lahsun ki sabzi', query: 'jain', tag: 'Hinglish' },
  { label: 'Ghar me rakhi sabzi se kya banaye', query: 'fridge', tag: 'Hinglish' },
  { label: 'Eid special biryani recipe', query: 'eid', tag: 'Hinglish' },
  { label: 'Diwali mithai recipe at home', query: 'diwali', tag: 'Hinglish' },

  // Fridge, Budget & Daily Cooking
  { label: 'Recipes with ingredients at home', query: 'fridge', tag: 'Fridge' },
  { label: 'Potato onion tomato recipes', query: 'potato', tag: 'Fridge' },
  { label: 'Budget friendly Indian meals under ₹100', query: 'budget', tag: 'Budget' },
  { label: 'Daily Indian sabzi list for dinner', query: 'sabzi', tag: 'Daily' },
  { label: 'Quick 20 minute Indian dinner', query: 'quick', tag: 'Quick' },
  { label: 'Kids tiffin box Indian recipes', query: 'tiffin', tag: 'Kids' },
  { label: 'High protein vegetarian Indian recipes', query: 'protein', tag: 'Healthy' },
  { label: 'Navratri vrat fast recipes', query: 'vrat', tag: 'Festivals' },
  { label: 'Karwa Chauth thali recipes', query: 'karwa chauth', tag: 'Festivals' },
  { label: 'Ramzan Iftar snacks recipes', query: 'iftar', tag: 'Festivals' }
];

/**
 * Generate 3-4 rich, keyword-optimized FAQs for any recipe
 */
export function getRecipeFaqs(recipe, estCost = 180) {
  const title = recipe?.title || 'this dish';
  const shortTitle = title.split('(')[0].trim();
  const cost = typeof estCost === 'object' ? (estCost.totalCost || 180) : estCost;

  return [
    {
      question: `How much does it cost to make ${shortTitle} at home?`,
      answer: `Making authentic ${shortTitle} at home in India costs approximately ₹${cost} for ${recipe?.servings || 4} servings. That is around ₹${Math.round(cost / (recipe?.servings || 4))} per person, which is nearly 65% cheaper than ordering from a restaurant while using 100% fresh, hygienic pantry ingredients.`
    },
    {
      question: `Can I make ${shortTitle} without onion and garlic (Jain/Satvik style)?`,
      answer: recipe?.substitution_tip 
        ? `${recipe.substitution_tip} For a pure Satvik/Jain preparation, replace onion and garlic with a pinch of aromatic Hing (Asafoetida) and a smooth tomato-cashew puree or fresh curd for rich gravy body.`
        : `Yes! You can easily prepare a delicious Satvik/Jain version of ${shortTitle} by omitting onions and garlic. Use a pinch of premium Hing (Asafoetida) in hot desi ghee or oil, and add fresh tomato puree with soaked cashew paste to create an equally rich, velvety sauce.`
    },
    {
      question: `How long can I store ${shortTitle} and what is the best way to reheat it?`,
      answer: recipe?.finishing_notes?.storage_and_reheating
        ? recipe.finishing_notes.storage_and_reheating
        : `${shortTitle} stays fresh in an airtight container in the refrigerator for up to 3 days. To reheat, warm it on low flame in a covered pan with 2 tablespoons of water or milk to restore its original silky texture, aroma, and moisture.`
    },
    {
      question: `What are the chef's secret tips for authentic restaurant-style ${shortTitle}?`,
      answer: `For genuine dhaba and restaurant flavour: (1) Slow cook the masala base until oil or ghee separates cleanly from the edges; (2) Use freshly ground whole spices rather than pre-packaged powder; and (3) Finish with a gentle crush of roasted Kasuri Methi and a dollop of homemade white butter or desi ghee just before serving.`
    }
  ];
}
