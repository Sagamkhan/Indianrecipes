// 23 Complete Essential Indian Kitchen Vegetables & Staples
export const INDIAN_VEGETABLES = [
  { id: 'potato', name: 'Potato', hindiName: 'Aloo', icon: '🥔', popular: true },
  { id: 'onion', name: 'Onion', hindiName: 'Pyaz', icon: '🧅', popular: true },
  { id: 'tomato', name: 'Tomato', hindiName: 'Tamatar', icon: '🍅', popular: true },
  { id: 'paneer', name: 'Paneer', hindiName: 'Cottage Cheese', icon: '🧀', popular: true },
  { id: 'cauliflower', name: 'Cauliflower', hindiName: 'Gobhi', icon: '🥦', popular: true },
  { id: 'green_peas', name: 'Green Peas', hindiName: 'Matar', icon: '🟢', popular: true },
  { id: 'spinach', name: 'Spinach', hindiName: 'Palak', icon: '🥬', popular: true },
  { id: 'okra', name: 'Okra', hindiName: 'Bhindi', icon: '🥢', popular: true },
  { id: 'capsicum', name: 'Capsicum', hindiName: 'Shimla Mirch', icon: '🫑', popular: true },
  { id: 'garlic_ginger', name: 'Garlic & Ginger', hindiName: 'Adrak-Lahsun', icon: '🧄', popular: true },
  // Expandable list
  { id: 'eggplant', name: 'Eggplant', hindiName: 'Baingan', icon: '🍆', popular: false },
  { id: 'carrot', name: 'Carrot', hindiName: 'Gajar', icon: '🥕', popular: false },
  { id: 'cabbage', name: 'Cabbage', hindiName: 'Patta Gobhi', icon: '🥗', popular: false },
  { id: 'bottle_gourd', name: 'Bottle Gourd', hindiName: 'Lauki', icon: '🥒', popular: false },
  { id: 'bitter_gourd', name: 'Bitter Gourd', hindiName: 'Karela', icon: '🍈', popular: false },
  { id: 'mushroom', name: 'Mushroom', hindiName: 'Khumb', icon: '🍄', popular: false },
  { id: 'beans', name: 'Beans', hindiName: 'French Beans', icon: '🫘', popular: false },
  { id: 'green_chilli', name: 'Green Chilli', hindiName: 'Hari Mirch', icon: '🌶️', popular: false },
  { id: 'coriander', name: 'Coriander', hindiName: 'Hara Dhaniya', icon: '🌿', popular: false },
  { id: 'curd', name: 'Curd / Yogurt', hindiName: 'Dahi', icon: '🥛', popular: false },
  { id: 'besan', name: 'Besan', hindiName: 'Gram Flour', icon: '🌾', popular: false },
  { id: 'rice', name: 'Rice', hindiName: 'Chawal', icon: '🍚', popular: false },
  { id: 'dal', name: 'Dal / Lentils', hindiName: 'Lentils', icon: '🥣', popular: false }
];

/**
 * Match recipes based on selected vegetable names or IDs
 */
export function matchRecipesByVegetables(recipes = [], selectedVegIds = []) {
  if (!selectedVegIds || selectedVegIds.length === 0) return [];

  const selectedVegetables = INDIAN_VEGETABLES.filter(v => selectedVegIds.includes(v.id));
  const searchKeywords = selectedVegetables.flatMap(v => [
    v.name.toLowerCase(),
    v.hindiName.toLowerCase(),
    v.id.toLowerCase().replace('_', ' ')
  ]);

  const scoredRecipes = recipes.map(recipe => {
    let matchCount = 0;
    const recipeText = [
      recipe.title,
      recipe.description,
      recipe.cuisine_region,
      ...(recipe.ingredients || []).map(i => i.name)
    ].join(' ').toLowerCase();

    const matchedVeggies = selectedVegetables.filter(v => {
      const nameLower = v.name.toLowerCase();
      const hindiLower = v.hindiName.toLowerCase();
      return recipeText.includes(nameLower) || recipeText.includes(hindiLower);
    });

    matchCount = matchedVeggies.length;
    const matchRatio = selectedVegIds.length > 0 ? matchCount / selectedVegIds.length : 0;

    return {
      recipe,
      matchCount,
      matchedVeggies,
      matchRatio,
      isExact: matchCount >= 2 && matchCount >= selectedVegIds.length * 0.5
    };
  });

  // Filter recipes that have at least 1 match, sorted by highest matches first
  return scoredRecipes
    .filter(item => item.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount || b.matchRatio - a.matchRatio);
}
