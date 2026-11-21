/**
 * Live Indian Rupee (₹) Ingredient & Recipe Cost Calculator
 * Based on realistic local Indian market retail rates (2025-2026 average grocery index)
 */

// Approximate benchmark prices per unit in Indian Rupees (₹)
const PRICE_MAP = {
  // Meats & Poultry
  'chicken': { baseRate: 0.26, perUnit: 'g' }, // ₹260/kg
  'mutton': { baseRate: 0.75, perUnit: 'g' },  // ₹750/kg

  // Dairy & Fats
  'paneer': { baseRate: 0.40, perUnit: 'g' }, // ₹400/kg
  'butter': { baseRate: 9, perUnit: 'tbsp' },  // ~₹55/100g
  'ghee': { baseRate: 12, perUnit: 'tbsp' },   // ~₹650/kg
  'oil': { baseRate: 3, perUnit: 'tbsp' },
  'cream': { baseRate: 8, perUnit: 'tbsp' },
  'malai': { baseRate: 6, perUnit: 'tbsp' },
  'yogurt': { baseRate: 15, perUnit: 'cup' },  // ~₹65/kg
  'curd': { baseRate: 15, perUnit: 'cup' },
  'milk': { baseRate: 16, perUnit: 'cup' },    // ~₹64/L
  'khoya': { baseRate: 0.35, perUnit: 'g' },   // ~₹350/kg
  'mawa': { baseRate: 0.35, perUnit: 'g' },

  // Grains & Flours
  'basmati': { baseRate: 22, perUnit: 'cup' }, // ~₹95/kg
  'rice': { baseRate: 16, perUnit: 'cup' },
  'besan': { baseRate: 18, perUnit: 'cup' },   // ~₹85/kg
  'maida': { baseRate: 9, perUnit: 'cup' },
  'flour': { baseRate: 8, perUnit: 'cup' },
  'atta': { baseRate: 8, perUnit: 'cup' },
  'dal': { baseRate: 25, perUnit: 'cup' },
  'chana': { baseRate: 24, perUnit: 'cup' },

  // Vegetables
  'potato': { baseRate: 6, perUnit: 'piece' },
  'aloo': { baseRate: 6, perUnit: 'piece' },
  'tomato': { baseRate: 7, perUnit: 'piece' },
  'tamatar': { baseRate: 7, perUnit: 'piece' },
  'onion': { baseRate: 6, perUnit: 'piece' },
  'pyaz': { baseRate: 6, perUnit: 'piece' },
  'cauliflower': { baseRate: 14, perUnit: 'cup' },
  'gobhi': { baseRate: 14, perUnit: 'cup' },
  'peas': { baseRate: 22, perUnit: 'cup' },
  'matar': { baseRate: 22, perUnit: 'cup' },
  'spinach': { baseRate: 18, perUnit: 'cup' },
  'palak': { baseRate: 18, perUnit: 'cup' },
  'okra': { baseRate: 0.05, perUnit: 'g' }, // ₹50/kg
  'bhindi': { baseRate: 0.05, perUnit: 'g' },
  'eggplant': { baseRate: 15, perUnit: 'piece' },
  'baingan': { baseRate: 15, perUnit: 'piece' },
  'capsicum': { baseRate: 10, perUnit: 'piece' },
  'carrot': { baseRate: 8, perUnit: 'piece' },
  'gajar': { baseRate: 8, perUnit: 'piece' },
  'ginger': { baseRate: 5, perUnit: 'tbsp' },
  'garlic': { baseRate: 5, perUnit: 'tbsp' },
  'chili': { baseRate: 2, perUnit: 'piece' },
  'chilli': { baseRate: 2, perUnit: 'piece' },
  'coriander': { baseRate: 6, perUnit: 'cup' },
  'mint': { baseRate: 6, perUnit: 'cup' },

  // Dry Fruits & Sweets
  'cashew': { baseRate: 0.85, perUnit: 'g' },  // ₹850/kg
  'kaju': { baseRate: 0.85, perUnit: 'g' },
  'almond': { baseRate: 0.80, perUnit: 'g' },
  'badam': { baseRate: 0.80, perUnit: 'g' },
  'pistachio': { baseRate: 1.2, perUnit: 'g' },
  'pista': { baseRate: 1.2, perUnit: 'g' },
  'sugar': { baseRate: 10, perUnit: 'cup' },
  'tagar': { baseRate: 12, perUnit: 'cup' },
  'boora': { baseRate: 12, perUnit: 'cup' },
  'coconut': { baseRate: 15, perUnit: 'cup' },

  // Spices & Seasonings
  'masala': { baseRate: 6, perUnit: 'tsp' },
  'kasuri': { baseRate: 5, perUnit: 'tsp' },
  'cardamom': { baseRate: 8, perUnit: 'tsp' },
  'elaichi': { baseRate: 8, perUnit: 'tsp' },
  'saffron': { baseRate: 35, perUnit: 'pinch' },
  'kesar': { baseRate: 35, perUnit: 'pinch' },
  'silver': { baseRate: 20, perUnit: 'sheet' },
  'vark': { baseRate: 20, perUnit: 'sheet' }
};

/**
 * Calculates estimated Indian Rupee (₹) price for a given ingredient
 */
export function estimateIngredientCost(ingredient, servingsMultiplier = 1) {
  if (!ingredient) return 10;
  
  const name = (ingredient.name || '').toLowerCase();
  const qty = (ingredient.quantity || 1) * servingsMultiplier;
  const unit = (ingredient.unit || '').toLowerCase();

  // Find matching entry from PRICE_MAP
  for (const [key, config] of Object.entries(PRICE_MAP)) {
    if (name.includes(key)) {
      if (unit === 'g' || unit === 'gram' || unit === 'grams') {
        if (config.perUnit === 'g') {
          return Math.max(5, Math.round(qty * config.baseRate));
        }
        return Math.max(5, Math.round((qty / 100) * 15));
      }

      if (unit.includes('cup')) {
        if (config.perUnit === 'cup') {
          return Math.max(5, Math.round(qty * config.baseRate));
        }
        return Math.max(5, Math.round(qty * 18));
      }

      if (unit.includes('tbsp')) {
        if (config.perUnit === 'tbsp') {
          return Math.max(4, Math.round(qty * config.baseRate));
        }
        return Math.max(4, Math.round(qty * 6));
      }

      if (unit.includes('tsp')) {
        return Math.max(3, Math.round(qty * 4));
      }

      if (unit.includes('piece') || unit.includes('slice')) {
        if (config.perUnit === 'piece') {
          return Math.max(4, Math.round(qty * config.baseRate));
        }
        return Math.max(4, Math.round(qty * 6));
      }

      // Default calculation with baseRate
      return Math.max(5, Math.round(qty * config.baseRate));
    }
  }

  // Fallback estimation
  if (unit === 'g' || unit.includes('gram')) {
    return Math.max(5, Math.round((qty / 100) * 12));
  }
  if (unit.includes('cup')) {
    return Math.max(6, Math.round(qty * 14));
  }
  if (unit.includes('tbsp')) {
    return Math.max(4, Math.round(qty * 5));
  }
  if (unit.includes('tsp')) {
    return Math.max(3, Math.round(qty * 3));
  }

  return Math.max(5, Math.round(qty * 6));
}

/**
 * Calculates total estimated recipe cost and cost per person
 */
export function estimateRecipeTotalCost(ingredients = [], servings = 4, baseServings = 4) {
  const multiplier = servings / baseServings;
  let total = 0;

  (ingredients || []).forEach(ing => {
    total += estimateIngredientCost(ing, multiplier);
  });

  const finalTotal = Math.max(25, Math.round(total));
  const costPerPerson = Math.max(10, Math.round(finalTotal / servings));

  return {
    totalCost: finalTotal,
    costPerPerson
  };
}
