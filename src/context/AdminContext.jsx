import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRecipes } from './RecipeContext';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const { recipes, setRecipes } = useRecipes();

  const [adsenseConfig, setAdsenseConfig] = useState(() => {
    const saved = localStorage.getItem('zaayka_adsense');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    return {
      enabled: true,
      clientId: '',
      publisherId: '',
      slotHeader: '',
      slotBelowContent: '',
      slotFooter: '',
      slotSidebar: '',
      headerBanner: true,
      inFeedAds: true,
      recipeFooter: true
    };
  });

  const [analytics] = useState({
    totalUsers: 4820,
    totalViews: 92430,
    topSearched: [
      { term: 'Hyderabadi Dum Biryani', count: 14200 },
      { term: 'Shahi Paneer Butter Masala', count: 11800 },
      { term: 'Ukadiche Modak', count: 8900 },
      { term: 'Mysore Masala Dosa', count: 7600 },
      { term: 'Mawa Gujiya', count: 6400 }
    ],
    dailyActiveUsers: 840,
    totalRecipesCooked: 3240
  });

  const [usersList, setUsersList] = useState(() => {
    const saved = localStorage.getItem('zaayka_admin_users');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [
      { id: 'usr-1', name: 'Ananya Sharma', email: 'ananya.sharma@gmail.com', role: 'admin', status: 'active', joined: '2026-01-10' },
      { id: 'usr-2', name: 'Chef Sanjeev Rao', email: 'sanjeev.chef@zaayka.in', role: 'chef', status: 'active', joined: '2026-02-14' },
      { id: 'usr-3', name: 'Aarav Mehta', email: 'aarav.m@gmail.com', role: 'user', status: 'active', joined: '2026-03-01' },
      { id: 'usr-4', name: 'Zoya Fatima', email: 'zoya.f@hotmail.com', role: 'user', status: 'active', joined: '2026-03-12' },
      { id: 'usr-5', name: 'Gautam Deshmukh', email: 'gautam.d@yahoo.com', role: 'chef', status: 'active', joined: '2026-04-05' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('zaayka_adsense', JSON.stringify(adsenseConfig));
  }, [adsenseConfig]);

  useEffect(() => {
    localStorage.setItem('zaayka_admin_users', JSON.stringify(usersList));
  }, [usersList]);

  const updateAdsense = (newConfig) => {
    setAdsenseConfig(prev => ({ ...prev, ...newConfig }));
  };

  const updateUserRole = (userId, newRole) => {
    setUsersList(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
  };

  const toggleUserStatus = (userId) => {
    setUsersList(prev => prev.map(u => u.id === userId ? { ...u, status: u.status === 'active' ? 'banned' : 'active' } : u));
  };

  // Bulk Recipe Import with CSV & JSON parsing and schema validation
  const parseAndValidateBulkRecipes = (fileContent, format = 'json') => {
    try {
      let parsed = [];
      if (format === 'json') {
        const json = JSON.parse(fileContent);
        parsed = Array.isArray(json) ? json : [json];
      } else {
        // Simple CSV parser: title, cuisine_region, dietary_type, difficulty, prep_time_mins, cook_time_mins, description
        const lines = fileContent.trim().split('\n');
        const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
        
        parsed = lines.slice(1).map((line, idx) => {
          const values = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''));
          const item = {};
          headers.forEach((h, i) => { item[h] = values[i]; });
          return {
            id: 'bulk-' + Date.now() + '-' + idx,
            slug: (item.title || 'recipe').toLowerCase().replace(/\s+/g, '-'),
            title: item.title || 'Untitled Recipe',
            description: item.description || 'Delicious traditional Indian recipe.',
            cuisine_region: item.cuisine_region || 'Indian',
            dietary_type: item.dietary_type || 'veg',
            difficulty: item.difficulty || 'Easy',
            prep_time_mins: Number(item.prep_time_mins) || 15,
            cook_time_mins: Number(item.cook_time_mins) || 30,
            servings: 4,
            image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
            ingredients: [
              { name: 'Potatoes (Aloo)', quantity: 2, unit: 'piece', category: 'Vegetables' },
              { name: 'Garam Masala', quantity: 1, unit: 'tsp', category: 'Spices' },
              { name: 'Ghee', quantity: 2, unit: 'tbsp', category: 'Dairy' }
            ],
            steps: [
              { step_number: 1, instruction: 'Prep all ingredients and heat oil or ghee.', timer_seconds: 180, tip: 'Keep heat medium.' },
              { step_number: 2, instruction: 'Cook until aromatic and serve fresh.', timer_seconds: 300, tip: 'Garnish with coriander.' }
            ]
          };
        });
      }

      // Validate required fields
      const validated = parsed.map((item, idx) => {
        const errors = [];
        if (!item.title) errors.push('Title missing');
        if (!item.cuisine_region) errors.push('Cuisine region missing');
        return {
          item: {
            ...item,
            id: item.id || 'bulk-' + Date.now() + '-' + idx,
            slug: item.slug || (item.title || 'recipe').toLowerCase().replace(/[^a-z0-9]/g, '-'),
            image_url: item.image_url || 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
            ingredients: item.ingredients || [{ name: 'Spices', quantity: 1, unit: 'tsp', category: 'Spices' }],
            steps: item.steps || [{ step_number: 1, instruction: 'Cook with passion.', timer_seconds: 120, tip: 'Enjoy hot.' }]
          },
          errors,
          isValid: errors.length === 0
        };
      });

      return { success: true, results: validated };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const importBulkRecipes = (validRecipes) => {
    setRecipes(prev => [...validRecipes, ...prev]);
  };

  return (
    <AdminContext.Provider value={{
      adsenseConfig,
      updateAdsense,
      analytics,
      usersList,
      updateUserRole,
      toggleUserStatus,
      parseAndValidateBulkRecipes,
      importBulkRecipes
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export const useAdmin = () => useContext(AdminContext);
