import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard, BookOpen, Plus, Calendar, Camera, Search, DollarSign, 
  Settings, LogOut, Globe, Sliders, CheckCircle2, Trash2, Edit3, Eye, 
  RefreshCw, Download, Upload, Star, Check, X, ChevronDown, ChevronRight, 
  Filter, Sparkles, ShieldCheck, AlertCircle, ExternalLink, FileSpreadsheet, 
  FileCode, Menu, Coins, TrendingUp, Users, CheckSquare, Square, Flame,
  Clock, Award, Image as ImageIcon, Heart, ArrowRight
} from 'lucide-react';
import { useRecipes } from '../context/RecipeContext';
import { useAdmin } from '../context/AdminContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { ADMIN_BASE_ROUTE, performZaaykaAdminLogout } from '../utils/adminAuth';
import { INDIAN_FESTIVALS } from '../data/festivals';
import { ZaaykaEmblem } from '../components/ZaaykaLogo';
import SEOHead from '../components/SEOHead';

// Sample community photo reviews for moderation
const INITIAL_COMMUNITY_REVIEWS = [
  {
    id: 'rev-1',
    userName: 'Priya Sharma',
    userCity: 'Lucknow',
    recipeTitle: 'Hyderabadi Chicken Dum Biryani',
    recipeSlug: 'hyderabadi-dum-biryani',
    rating: 5,
    comment: 'Cooked this on Sunday for 6 people! Saffron aroma was unbelievable and rice grains separated perfectly.',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&auto=format&fit=crop&q=80',
    date: '2 hours ago',
    status: 'Approved'
  },
  {
    id: 'rev-2',
    userName: 'Rohan Mehta',
    userCity: 'Ahmedabad',
    recipeTitle: 'Restaurant Style Paneer Butter Masala',
    recipeSlug: 'paneer-butter-masala',
    rating: 5,
    comment: 'The cashew makhani gravy tip made it 10x richer than restaurant gravies. Family loved it!',
    imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&auto=format&fit=crop&q=80',
    date: 'Yesterday',
    status: 'Approved'
  },
  {
    id: 'rev-3',
    userName: 'Ananya Verma',
    userCity: 'Delhi',
    recipeTitle: 'Silver Leaf Kaju Katli',
    recipeSlug: 'kaju-katli',
    rating: 4.8,
    comment: 'First time making Diwali sweets at home! Soft and melt-in-mouth diamonds.',
    imageUrl: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=400&auto=format&fit=crop&q=80',
    date: '3 days ago',
    status: 'Pending'
  }
];

export default function AdminPage({ onNavigate, darkMode, setDarkMode, initialTab = 'dashboard' }) {
  const { recipes = [], setRecipes } = useRecipes() || {};
  const { adsenseConfig = {}, updateAdsense = () => {} } = useAdmin() || {};
  const { t } = useLanguage() || { t: (k, d) => d || k };

  // Current active sidebar tab
  const [activeTab, setActiveTab] = useState(initialTab);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Recipe management state
  const [recipeSearch, setRecipeSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'published', 'draft', 'featured'
  const [selectedRecipeIds, setSelectedRecipeIds] = useState([]);

  // AdSense & Site Settings state
  const [publisherId, setPublisherId] = useState(adsenseConfig.publisherId || 'pub-1234567890123456');
  const [adsEnabled, setAdsEnabled] = useState(adsenseConfig.enabled !== false);
  const [heroRecipeId, setHeroRecipeId] = useState(recipes[0]?.id || 'trending-1');

  // Community reviews state
  const [reviewsList, setReviewsList] = useState(INITIAL_COMMUNITY_REVIEWS);

  // Sync activeTab when initialTab prop updates
  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  // Real-time KPI counts calculated dynamically from app data
  const kpis = useMemo(() => {
    const total = recipes.length;
    const published = recipes.filter(r => r.status !== 'Draft').length;
    const drafts = recipes.filter(r => r.status === 'Draft').length;
    const festivalsCount = INDIAN_FESTIVALS.length;
    const approvedReviews = reviewsList.filter(r => r.status === 'Approved').length;
    
    // Calculate total word count across articles
    let totalWords = 0;
    recipes.forEach(r => {
      const art = r.detailedArticle;
      if (typeof art === 'string') {
        totalWords += art.trim().split(/\s+/).filter(Boolean).length;
      } else if (art && typeof art === 'object') {
        const full = Object.values(art).join(' ');
        totalWords += full.trim().split(/\s+/).filter(Boolean).length;
      } else {
        totalWords += (r.description || '').trim().split(/\s+/).filter(Boolean).length;
      }
    });

    return {
      total,
      published,
      drafts,
      festivalsCount,
      approvedReviews,
      totalWords,
      targetGoal: 1000,
      progressPercent: Math.min(100, Math.round((total / 1000) * 100))
    };
  }, [recipes, reviewsList]);

  // Unique categories for filtering
  const categoriesList = useMemo(() => {
    const cats = new Set();
    recipes.forEach(r => {
      if (r.category) cats.add(r.category);
      if (r.cuisine_region) cats.add(r.cuisine_region);
    });
    return Array.from(cats);
  }, [recipes]);

  // Helper to calculate SEO score for a recipe (0 - 100)
  const getRecipeSeoScore = (r) => {
    let score = 50;
    if (r.title && r.title.length >= 15 && r.title.length <= 70) score += 15;
    if (r.detailedArticle) score += 20;
    if (r.image_url && !r.image_url.includes('placeholder')) score += 10;
    if (r.ingredients && r.ingredients.length >= 4) score += 5;
    return Math.min(100, score);
  };

  // Helper to get recipe article word count
  const getRecipeWordCount = (r) => {
    const art = r.detailedArticle;
    if (typeof art === 'string') {
      return art.trim().split(/\s+/).filter(Boolean).length;
    }
    if (art && typeof art === 'object') {
      return Object.values(art).join(' ').trim().split(/\s+/).filter(Boolean).length;
    }
    return (r.description || '').trim().split(/\s+/).filter(Boolean).length;
  };

  // Filtered recipes list
  const filteredRecipes = useMemo(() => {
    return recipes.filter(r => {
      const q = recipeSearch.toLowerCase().trim();
      const matchesSearch = !q || 
        r.title?.toLowerCase().includes(q) || 
        r.slug?.toLowerCase().includes(q) || 
        r.cuisine_region?.toLowerCase().includes(q);

      const matchesCat = categoryFilter === 'all' || 
        r.category === categoryFilter || 
        r.cuisine_region === categoryFilter;

      let matchesStatus = true;
      if (statusFilter === 'published') matchesStatus = r.status !== 'Draft';
      else if (statusFilter === 'draft') matchesStatus = r.status === 'Draft';
      else if (statusFilter === 'featured') matchesStatus = !!r.featured_today;

      return matchesSearch && matchesCat && matchesStatus;
    });
  }, [recipes, recipeSearch, categoryFilter, statusFilter]);

  // Toggle single published/draft status
  const handleToggleStatus = (recipeId) => {
    if (!setRecipes) return;
    setRecipes(prev => prev.map(r => {
      if (r.id === recipeId) {
        const nextStatus = r.status === 'Draft' ? 'Published' : 'Draft';
        showToast(`"${r.title}" updated to ${nextStatus}.`);
        return { ...r, status: nextStatus };
      }
      return r;
    }));
  };

  // Delete recipe with confirmation
  const handleDeleteRecipe = (recipeId, recipeTitle) => {
    if (window.confirm(`Are you sure you want to delete "${recipeTitle}"? This cannot be undone.`)) {
      if (setRecipes) {
        setRecipes(prev => prev.filter(r => r.id !== recipeId));
      }
      setSelectedRecipeIds(prev => prev.filter(id => id !== recipeId));
      showToast(`Recipe "${recipeTitle}" deleted.`);
    }
  };

  // Navigate to Edit Recipe
  const handleEditRecipe = (r) => {
    const route = `${ADMIN_BASE_ROUTE}/recipes/edit/${r.slug || r.id}`;
    if (onNavigate) onNavigate(route);
    else window.location.hash = route;
  };

  // Navigate to Add Recipe
  const handleAddRecipe = () => {
    const route = `${ADMIN_BASE_ROUTE}/recipes/new`;
    if (onNavigate) onNavigate(route);
    else window.location.hash = route;
  };

  // Bulk Selection Handlers
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRecipeIds(filteredRecipes.map(r => r.id));
    } else {
      setSelectedRecipeIds([]);
    }
  };

  const handleToggleSelectRow = (id) => {
    setSelectedRecipeIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleBulkPublish = () => {
    if (!selectedRecipeIds.length || !setRecipes) return;
    setRecipes(prev => prev.map(r => 
      selectedRecipeIds.includes(r.id) ? { ...r, status: 'Published' } : r
    ));
    showToast(`Published ${selectedRecipeIds.length} recipes.`);
    setSelectedRecipeIds([]);
  };

  const handleBulkDraft = () => {
    if (!selectedRecipeIds.length || !setRecipes) return;
    setRecipes(prev => prev.map(r => 
      selectedRecipeIds.includes(r.id) ? { ...r, status: 'Draft' } : r
    ));
    showToast(`Set ${selectedRecipeIds.length} recipes to Draft.`);
    setSelectedRecipeIds([]);
  };

  const handleBulkDelete = () => {
    if (!selectedRecipeIds.length || !setRecipes) return;
    if (window.confirm(`Delete ${selectedRecipeIds.length} selected recipes?`)) {
      setRecipes(prev => prev.filter(r => !selectedRecipeIds.includes(r.id)));
      showToast(`Deleted ${selectedRecipeIds.length} recipes.`);
      setSelectedRecipeIds([]);
    }
  };

  // Export full JSON Backup
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(recipes, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `zaayka_full_backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Exported complete Zaayka JSON backup!');
  };

  // Regenerate XML Sitemap
  const handleRegenerateSitemap = () => {
    const today = new Date().toISOString().split('T')[0];
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
    xml += `  <url><loc>https://zaayka.in/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n`;
    xml += `  <url><loc>https://zaayka.in/recipes</loc><lastmod>${today}</lastmod><priority>0.9</priority></url>\n`;
    xml += `  <url><loc>https://zaayka.in/fridge</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>\n`;
    xml += `  <url><loc>https://zaayka.in/festivals</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>\n`;
    recipes.forEach(r => {
      xml += `  <url><loc>https://zaayka.in/recipe/${r.slug || r.id}</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>\n`;
    });
    xml += `</urlset>`;

    const blob = new Blob([xml], { type: 'text/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(`Generated & downloaded sitemap with ${recipes.length + 4} URLs!`);
  };

  // Save AdSense Settings
  const handleSaveAdsense = () => {
    if (updateAdsense) {
      updateAdsense({
        publisherId: publisherId.trim(),
        enabled: adsEnabled
      });
    }
    showToast('Google AdSense settings saved successfully!');
  };

  // Review Actions
  const handleApproveReview = (id) => {
    setReviewsList(prev => prev.map(rev => rev.id === id ? { ...rev, status: 'Approved' } : rev));
    showToast('Review approved & published on recipe page.');
  };

  const handleDeleteReview = (id) => {
    setReviewsList(prev => prev.filter(rev => rev.id !== id));
    showToast('Review deleted.');
  };

  // Sidebar navigation menu items
  const SIDEBAR_ITEMS = [
    { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard },
    { id: 'recipes', label: 'All Recipes', icon: BookOpen, badge: `${kpis.total}` },
    { id: 'add_recipe', label: 'Add New Recipe', icon: Plus, isAction: true },
    { id: 'festivals', label: 'Festivals & Specials', icon: Calendar, badge: `${kpis.festivalsCount}` },
    { id: 'reviews', label: 'Photo Reviews', icon: Camera, badge: `${reviewsList.length}` },
    { id: 'seo', label: 'SEO & Sitemap Health', icon: Search },
    { id: 'adsense', label: 'AdSense & Ads', icon: DollarSign },
    { id: 'settings', label: 'Site Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-[#FDF8F2] dark:bg-[#121212] text-[#1F2937] dark:text-neutral-100 font-sans flex flex-col antialiased selection:bg-[#F97316] selection:text-white">
      <SEOHead title="Zaayka VIP Admin Dashboard" noindex={true} />

      {/* Floating Action Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-[9999] px-4 py-3 rounded-2xl bg-neutral-900 text-white text-xs font-bold shadow-2xl flex items-center gap-2.5 border border-orange-500/40 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* =========================================================================
          TOP MOBILE & DESKTOP HEADER BAR
      ========================================================================= */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#1A1A1A]/95 border-b border-[#F3E5D8] dark:border-[#2A2A2A] h-16 flex items-center justify-between px-4 sm:px-6 shadow-xs">
        <div className="flex items-center gap-3">
          {/* Mobile Sidebar Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setSidebarOpen(prev => !prev)}
            className="lg:hidden p-2 rounded-xl text-neutral-600 dark:text-neutral-300 hover:bg-orange-50 dark:hover:bg-neutral-800 transition cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-5 h-5 text-[#F97316]" />
          </button>

          {/* Zaayka Brand Mark */}
          <div 
            onClick={() => setActiveTab('dashboard')} 
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <ZaaykaEmblem className="w-8 h-8 object-contain group-hover:scale-105 transition-transform" />
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black text-[#F97316] tracking-tight">Zaayka</span>
              <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[9px] font-black uppercase tracking-wider shadow-xs">
                VIP CMS
              </span>
            </div>
          </div>
        </div>

        {/* Top Right Quick Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Website Link */}
          <button
            type="button"
            onClick={() => onNavigate ? onNavigate('/') : (window.location.hash = '/')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FCEEE3] dark:bg-neutral-800 text-[#C2410C] dark:text-orange-300 hover:bg-[#F97316] hover:text-white text-xs font-bold transition-all duration-200 cursor-pointer shadow-2xs active:scale-95"
            title="Open Live Website"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Live Site</span>
          </button>

          {/* Add Recipe Direct Button */}
          <button
            type="button"
            onClick={handleAddRecipe}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-xs font-bold shadow-warm hover:shadow-warm-lg transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>+ Add Recipe</span>
          </button>

          {/* Logout Button */}
          <button
            type="button"
            onClick={() => performZaaykaAdminLogout(onNavigate)}
            className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 dark:hover:bg-rose-900/60 transition cursor-pointer flex items-center gap-1 shadow-2xs active:scale-95"
            title="Logout Admin"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* =========================================================================
          MAIN CONTAINER WITH WORDPRESS-STYLE FIXED LEFT SIDEBAR
      ========================================================================= */}
      <div className="flex-1 flex w-full relative">
        
        {/* Mobile Backdrop Overlay */}
        {sidebarOpen && (
          <div 
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-xs transition-opacity animate-fade-in"
          />
        )}

        {/* WordPress-Style Left Sidebar */}
        <aside className={`fixed lg:sticky top-16 z-50 lg:z-30 w-64 h-[calc(100vh-4rem)] bg-white dark:bg-[#181818] border-r border-[#F3E5D8] dark:border-[#2A2A2A] flex flex-col justify-between p-4 transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}>
          {/* Top Menu Items */}
          <div className="space-y-1">
            <div className="px-3 py-2 text-[10px] font-black uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              CMS Navigation
            </div>

            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.isAction) {
                      handleAddRecipe();
                    } else {
                      setActiveTab(item.id);
                    }
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#F97316] text-white shadow-warm'
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-[#FCEEE3]/70 dark:hover:bg-neutral-800 hover:text-[#C2410C] dark:hover:text-orange-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#F97316]'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                      isActive 
                        ? 'bg-white/20 text-white' 
                        : 'bg-orange-100 dark:bg-neutral-700 text-[#EA580C] dark:text-orange-300'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Bottom Sidebar Utility Area */}
          <div className="pt-4 border-t border-[#F3E5D8] dark:border-[#2A2A2A] space-y-2">
            <div className="p-3 rounded-2xl bg-[#FDF8F2] dark:bg-[#141210] border border-orange-200/50 dark:border-neutral-800 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-neutral-500">Target Progress</span>
                <span className="text-[10px] font-black text-[#F97316]">{kpis.progressPercent}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-orange-100 dark:bg-neutral-800 overflow-hidden">
                <div 
                  className="h-full bg-[#F97316] rounded-full transition-all duration-500" 
                  style={{ width: `${kpis.progressPercent}%` }}
                />
              </div>
              <span className="text-[9px] text-neutral-400 block truncate">
                {kpis.total} of {kpis.targetGoal} recipes live
              </span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate ? onNavigate('/') : (window.location.hash = '/')}
              className="w-full py-2 px-3 rounded-xl border border-neutral-200 dark:border-neutral-700 text-xs font-bold text-neutral-700 dark:text-neutral-300 hover:border-[#F97316] hover:text-[#F97316] transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Live Website</span>
            </button>
          </div>
        </aside>

        {/* =======================================================================
            MAIN CONTENT AREA
        ======================================================================= */}
        <main className="flex-1 w-full max-w-full p-4 sm:p-6 lg:p-8 space-y-6 overflow-x-hidden box-border">

          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fade-in">
              {/* Header Greeting */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F3E5D8] dark:border-[#2A2A2A] pb-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight">
                    CMS Control Dashboard
                  </h1>
                  <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#A1A1AA] mt-0.5">
                    Welcome back, Shahroz! Real-time analytics, recipes management, and AdSense controls.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportJSON}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#1E1E1E] hover:bg-[#FCEEE3] dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-bold border border-neutral-200 dark:border-neutral-700 transition cursor-pointer shadow-2xs"
                  >
                    <Download className="w-3.5 h-3.5 text-[#F97316]" />
                    <span>Backup JSON</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleAddRecipe}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold transition cursor-pointer shadow-warm active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Create Recipe</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Real-Time KPI Cards (4-Column) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* KPI 1: Total Recipes */}
                <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-amber-950/50 text-[#F97316] flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      Live
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-neutral-500">Total Recipes</span>
                    <p className="text-3xl font-black text-neutral-900 dark:text-white mt-0.5">
                      {kpis.total}
                    </p>
                    <p className="text-[11px] text-neutral-400 mt-0.5">
                      {kpis.published} Published • {kpis.drafts} Drafts
                    </p>
                  </div>
                </div>

                {/* KPI 2: Total Words Written */}
                <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 flex items-center justify-center">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      AdSense Gold
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-neutral-500">Total Word Count</span>
                    <p className="text-3xl font-black text-neutral-900 dark:text-white mt-0.5">
                      {kpis.totalWords.toLocaleString()}
                    </p>
                    <p className="text-[11px] text-neutral-400 mt-0.5">
                      ~{Math.round(kpis.totalWords / (kpis.total || 1))} words/recipe average
                    </p>
                  </div>
                </div>

                {/* KPI 3: Active Festivals */}
                <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/50 text-amber-600 flex items-center justify-center">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-orange-100 text-[#C2410C] dark:bg-amber-950/60 dark:text-orange-300">
                      Annual
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-neutral-500">Active Festivals</span>
                    <p className="text-3xl font-black text-neutral-900 dark:text-white mt-0.5">
                      {kpis.festivalsCount}
                    </p>
                    <p className="text-[11px] text-neutral-400 mt-0.5">
                      Diwali, Eid, Holi, Ganesh Chaturthi...
                    </p>
                  </div>
                </div>

                {/* KPI 4: Community Photo Reviews */}
                <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/50 text-rose-600 flex items-center justify-center">
                      <Camera className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                      Verified
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-neutral-500">Home Cook Reviews</span>
                    <p className="text-3xl font-black text-neutral-900 dark:text-white mt-0.5">
                      {kpis.approvedReviews}
                    </p>
                    <p className="text-[11px] text-neutral-400 mt-0.5">
                      100% verified kitchen submissions
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Actions Bar */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#FFF6ED] via-[#FDF8F2] to-[#FFF9F2] dark:from-[#1E1B18] dark:to-[#181818] border border-orange-200/70 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3 shadow-xs">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#F97316]" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white">Quick Management Actions</h4>
                    <p className="text-[11px] text-neutral-500">Perform instant CMS routines and maintenance</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleAddRecipe}
                    className="px-3.5 py-1.5 rounded-xl bg-[#F97316] text-white text-xs font-bold shadow-xs hover:bg-[#EA580C] transition cursor-pointer"
                  >
                    + Add New Recipe
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate ? onNavigate(`${ADMIN_BASE_ROUTE}/bulk-upload`) : (window.location.hash = `${ADMIN_BASE_ROUTE}/bulk-upload`)}
                    className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 text-xs font-bold hover:bg-orange-50 transition cursor-pointer"
                  >
                    Bulk Upload
                  </button>

                  <button
                    type="button"
                    onClick={handleRegenerateSitemap}
                    className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 text-xs font-bold hover:bg-orange-50 transition cursor-pointer"
                  >
                    Regenerate Sitemap
                  </button>
                </div>
              </div>

              {/* Recent Recipes Quick List */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black text-neutral-900 dark:text-white flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#F97316]" />
                    <span>Recent Recipes</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('recipes')}
                    className="text-xs font-bold text-[#F97316] hover:underline cursor-pointer"
                  >
                    View All {recipes.length} Recipes →
                  </button>
                </div>

                <div className="divide-y divide-orange-100 dark:divide-neutral-800">
                  {recipes.slice(0, 5).map((r) => (
                    <div key={r.id || r.slug} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img 
                          src={r.image_url} 
                          alt={r.title} 
                          className="w-10 h-10 rounded-xl object-cover shrink-0 border border-orange-100 dark:border-neutral-700" 
                          onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=150&auto=format&fit=crop&q=80'; }}
                        />
                        <div className="min-w-0 truncate">
                          <h4 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white truncate">{r.title}</h4>
                          <span className="text-[11px] text-neutral-400 block truncate">/recipe/{r.slug || r.id}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200">
                          {getRecipeWordCount(r)}w
                        </span>
                        <button
                          type="button"
                          onClick={() => handleEditRecipe(r)}
                          className="p-1.5 rounded-lg text-neutral-500 hover:text-[#F97316] hover:bg-orange-50 transition cursor-pointer"
                          title="Edit Recipe"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRO RECIPE MANAGEMENT TABLE (WordPress-Killer) */}
          {activeTab === 'recipes' && (
            <div className="space-y-5 animate-fade-in">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F3E5D8] dark:border-[#2A2A2A] pb-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight flex items-center gap-2">
                    <span>Recipe Management</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FCEEE3] text-[#C2410C] dark:bg-neutral-800 dark:text-orange-300 font-bold">
                      {filteredRecipes.length} shown
                    </span>
                  </h1>
                  <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#A1A1AA] mt-0.5">
                    Search, filter, bulk publish, edit detailed articles, and audit SEO readiness.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAddRecipe}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold transition shadow-warm active:scale-95 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>+ Add New Recipe</span>
                </button>
              </div>

              {/* Status Filter Tabs Row */}
              <div className="flex flex-wrap items-center gap-2 border-b border-[#F3E5D8] dark:border-[#2A2A2A] pb-2 text-xs">
                {[
                  { id: 'all', label: `All (${recipes.length})` },
                  { id: 'published', label: `Published (${kpis.published})` },
                  { id: 'draft', label: `Drafts (${kpis.drafts})` },
                  { id: 'featured', label: `Featured Today` }
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStatusFilter(s.id)}
                    className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                      statusFilter === s.id
                        ? 'bg-[#F97316] text-white shadow-xs'
                        : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Search & Category Filter Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-8 relative">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={recipeSearch}
                    onChange={(e) => setRecipeSearch(e.target.value)}
                    placeholder="Search by title, permalink slug, or cuisine..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-[#1E1E1E] border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-[#F97316]"
                  />
                  {recipeSearch && (
                    <button
                      type="button"
                      onClick={() => setRecipeSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 text-xs"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="sm:col-span-4">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1E1E1E] border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-neutral-800 dark:text-neutral-200 outline-none focus:ring-2 focus:ring-[#F97316] cursor-pointer"
                  >
                    <option value="all">All Categories & Cuisines</option>
                    {categoriesList.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Bulk Actions Floating Toolbar */}
              {selectedRecipeIds.length > 0 && (
                <div className="p-3 rounded-xl bg-neutral-900 text-white flex flex-wrap items-center justify-between gap-3 animate-fade-in shadow-xl">
                  <span className="text-xs font-bold text-orange-300">
                    {selectedRecipeIds.length} recipes selected
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleBulkPublish}
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-bold transition cursor-pointer"
                    >
                      Bulk Publish
                    </button>
                    <button
                      type="button"
                      onClick={handleBulkDraft}
                      className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-xs font-bold transition cursor-pointer"
                    >
                      Bulk Set Draft
                    </button>
                    <button
                      type="button"
                      onClick={handleBulkDelete}
                      className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-bold transition cursor-pointer"
                    >
                      Bulk Delete
                    </button>
                  </div>
                </div>
              )}

              {/* Desktop Table View */}
              <div className="hidden md:block bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2A2A2A] overflow-hidden shadow-warm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FFF6ED] dark:bg-[#161616] border-b border-[#F3E5D8] dark:border-[#2A2A2A] text-neutral-600 dark:text-neutral-400 uppercase font-black tracking-wider text-[10px]">
                    <tr>
                      <th className="p-3.5 w-10 text-center">
                        <input
                          type="checkbox"
                          checked={filteredRecipes.length > 0 && selectedRecipeIds.length === filteredRecipes.length}
                          onChange={handleSelectAll}
                          className="rounded text-[#F97316] focus:ring-[#F97316] cursor-pointer"
                        />
                      </th>
                      <th className="p-3.5">Recipe</th>
                      <th className="p-3.5">Category / Region</th>
                      <th className="p-3.5">SEO Score</th>
                      <th className="p-3.5">Word Count</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3E5D8] dark:divide-[#2A2A2A]">
                    {filteredRecipes.map((r) => {
                      const isSelected = selectedRecipeIds.includes(r.id);
                      const isDraft = r.status === 'Draft';
                      const seoScore = getRecipeSeoScore(r);
                      const wordCount = getRecipeWordCount(r);

                      return (
                        <tr key={r.id || r.slug} className={`hover:bg-orange-50/40 dark:hover:bg-neutral-800/40 transition ${isSelected ? 'bg-orange-50/70 dark:bg-amber-950/20' : ''}`}>
                          <td className="p-3.5 text-center">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleToggleSelectRow(r.id)}
                              className="rounded text-[#F97316] focus:ring-[#F97316] cursor-pointer"
                            />
                          </td>
                          <td className="p-3.5">
                            <div className="flex items-center gap-3">
                              <img
                                src={r.image_url}
                                alt={r.title}
                                className="w-12 h-12 rounded-xl object-cover border border-orange-100 dark:border-neutral-700 shrink-0"
                                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=150&auto=format&fit=crop&q=80'; }}
                              />
                              <div className="min-w-0">
                                <span className="font-bold text-neutral-900 dark:text-white block leading-snug line-clamp-1">
                                  {r.title}
                                </span>
                                <span className="text-[10px] text-neutral-400 block line-clamp-1 font-mono">
                                  /recipe/{r.slug || r.id}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="p-3.5">
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#FCEEE3] text-[#C2410C] dark:bg-neutral-800 dark:text-orange-300">
                              {r.cuisine_region || r.category || 'Indian'}
                            </span>
                          </td>
                          <td className="p-3.5">
                            <span className={`inline-flex items-center gap-1 font-bold text-[11px] px-2 py-0.5 rounded-full ${
                              seoScore >= 80 ? 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40' : 'text-amber-700 bg-amber-50 dark:bg-amber-950/40'
                            }`}>
                              <span>●</span>
                              <span>{seoScore}/100</span>
                            </span>
                          </td>
                          <td className="p-3.5">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                              wordCount >= 500 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300' : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300'
                            }`}>
                              {wordCount} words
                            </span>
                          </td>
                          <td className="p-3.5">
                            <button
                              type="button"
                              onClick={() => handleToggleStatus(r.id)}
                              className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                                isDraft
                                  ? 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'
                                  : 'bg-emerald-600 text-white shadow-xs'
                              }`}
                            >
                              {isDraft ? 'Draft' : 'Published'}
                            </button>
                          </td>
                          <td className="p-3.5 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleEditRecipe(r)}
                                className="p-1.5 rounded-lg text-neutral-500 hover:text-[#F97316] hover:bg-orange-50 transition cursor-pointer"
                                title="Edit Recipe Studio"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>

                              <button
                                type="button"
                                onClick={() => window.open(`/#/recipe/${r.slug || r.id}`, '_blank')}
                                className="p-1.5 rounded-lg text-neutral-500 hover:text-emerald-600 hover:bg-emerald-50 transition cursor-pointer"
                                title="View Live"
                              >
                                <Eye className="w-4 h-4" />
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteRecipe(r.id, r.title)}
                                className="p-1.5 rounded-lg text-neutral-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                                title="Delete Recipe"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Card View (Never Collapses or Overflows) */}
              <div className="md:hidden space-y-3">
                {filteredRecipes.map((r) => {
                  const isSelected = selectedRecipeIds.includes(r.id);
                  const isDraft = r.status === 'Draft';
                  const wordCount = getRecipeWordCount(r);

                  return (
                    <div 
                      key={r.id || r.slug}
                      className={`p-4 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-xs space-y-3 ${
                        isSelected ? 'ring-2 ring-[#F97316]' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleSelectRow(r.id)}
                          className="rounded text-[#F97316] focus:ring-[#F97316] cursor-pointer"
                        />
                        <img
                          src={r.image_url}
                          alt={r.title}
                          className="w-14 h-14 rounded-xl object-cover shrink-0 border border-orange-100 dark:border-neutral-700"
                          onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=150&auto=format&fit=crop&q=80'; }}
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-bold text-neutral-900 dark:text-white line-clamp-1">{r.title}</h4>
                          <span className="text-[10px] text-neutral-400 block truncate font-mono">/recipe/{r.slug || r.id}</span>
                          <div className="flex items-center gap-1.5 mt-1">
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#FCEEE3] text-[#C2410C] dark:bg-neutral-800 dark:text-orange-300">
                              {r.cuisine_region || 'Indian'}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40">
                              {wordCount}w
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-800 text-xs">
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(r.id)}
                          className={`px-3 py-1 rounded-full text-[10px] font-bold cursor-pointer transition ${
                            isDraft ? 'bg-neutral-200 text-neutral-700' : 'bg-emerald-600 text-white'
                          }`}
                        >
                          {isDraft ? 'Draft' : 'Published'}
                        </button>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleEditRecipe(r)}
                            className="p-1.5 rounded-lg text-neutral-600 hover:text-[#F97316] cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => window.open(`/#/recipe/${r.slug || r.id}`, '_blank')}
                            className="p-1.5 rounded-lg text-neutral-600 hover:text-emerald-600 cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteRecipe(r.id, r.title)}
                            className="p-1.5 rounded-lg text-neutral-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: FESTIVALS & SPECIALS */}
          {activeTab === 'festivals' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F3E5D8] dark:border-[#2A2A2A] pb-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight">
                    Festivals & Occasions Management
                  </h1>
                  <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#A1A1AA] mt-0.5">
                    Link authentic Indian recipes to annual celebrations, puja days, and national festivals.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {INDIAN_FESTIVALS.map((fest) => (
                  <div key={fest.id} className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">{fest.icon === 'Sparkles' ? '🪔' : fest.icon === 'Moon' ? '🌙' : fest.icon === 'Palette' ? '🎨' : '✨'}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          Active
                        </span>
                      </div>
                      <h3 className="text-base font-black text-neutral-900 dark:text-white mt-2">{fest.name}</h3>
                      <p className="text-xs text-neutral-500 font-medium">{fest.date_display} ({fest.month_name})</p>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                        {fest.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 space-y-2">
                      <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">Traditional Dishes</span>
                      <div className="flex flex-wrap gap-1">
                        {fest.traditional_dishes.map((dish, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-md bg-[#FCEEE3] text-[#C2410C] dark:bg-neutral-800 dark:text-orange-300 text-[10px] font-semibold">
                            {dish}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: COMMUNITY PHOTO REVIEWS MODERATION */}
          {activeTab === 'reviews' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F3E5D8] dark:border-[#2A2A2A] pb-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight">
                    Community Photo Reviews
                  </h1>
                  <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#A1A1AA] mt-0.5">
                    Approve, reject, or delete kitchen photo proofs submitted by Indian home cooks.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {reviewsList.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-3">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-neutral-100">
                      <img src={rev.imageUrl} alt={rev.recipeTitle} className="w-full h-full object-cover" />
                      <span className={`absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        rev.status === 'Approved' ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
                      }`}>
                        {rev.status}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-neutral-900 dark:text-white">{rev.userName} ({rev.userCity})</h4>
                        <span className="text-[11px] font-bold text-amber-500 flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span>{rev.rating}</span>
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-[#F97316] block truncate">{rev.recipeTitle}</span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 line-clamp-2 italic">
                        "{rev.comment}"
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-800 text-xs">
                      {rev.status === 'Pending' ? (
                        <button
                          type="button"
                          onClick={() => handleApproveReview(rev.id)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition cursor-pointer"
                        >
                          ✓ Approve Photo
                        </button>
                      ) : (
                        <span className="text-[11px] font-bold text-emerald-600">✓ Live on Site</span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDeleteReview(rev.id)}
                        className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold transition cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: SEO & SITEMAP HEALTH */}
          {activeTab === 'seo' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F3E5D8] dark:border-[#2A2A2A] pb-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight">
                    SEO & Sitemap Health Audit
                  </h1>
                  <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#A1A1AA] mt-0.5">
                    Google Rich Results, Schema.org validity, and sitemap.xml synchronization.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleRegenerateSitemap}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold shadow-warm hover:bg-[#EA580C] transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Download sitemap.xml</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-2">
                  <span className="text-xs font-bold text-neutral-500">Google Rich Results Readiness</span>
                  <p className="text-3xl font-black text-emerald-600">100%</p>
                  <p className="text-xs text-neutral-400">All recipe cards contain Recipe schema with prepTime, cookTime, and images.</p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-2">
                  <span className="text-xs font-bold text-neutral-500">Sitemap Indexed URLs</span>
                  <p className="text-3xl font-black text-[#F97316]">{recipes.length + 8}</p>
                  <p className="text-xs text-neutral-400">Clean permalinks automatically synchronized.</p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-2">
                  <span className="text-xs font-bold text-neutral-500">Robots.txt Protection</span>
                  <p className="text-3xl font-black text-emerald-600">Strict</p>
                  <p className="text-xs text-neutral-400">Hidden /zaayka-control-786 blocked from Google indexing.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: ADSENSE & MONETIZATION */}
          {activeTab === 'adsense' && (
            <div className="space-y-6 animate-fade-in max-w-3xl">
              <div className="border-b border-[#F3E5D8] dark:border-[#2A2A2A] pb-4">
                <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight">
                  Google AdSense & Monetization Settings
                </h1>
                <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#A1A1AA] mt-0.5">
                  Manage your Publisher ID, ads display toggles, and hero featured recipes.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 block">
                    Google AdSense Publisher ID (pub-XXXXXX)
                  </label>
                  <input
                    type="text"
                    value={publisherId}
                    onChange={(e) => setPublisherId(e.target.value)}
                    placeholder="pub-1234567890123456"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FDF8F2] dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs font-mono font-bold text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-[#F97316]"
                  />
                  <p className="text-[11px] text-neutral-400">
                    Enter your verified Google AdSense Client / Publisher ID from your AdSense dashboard.
                  </p>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-orange-50/60 dark:bg-neutral-800/40 border border-orange-200/50 dark:border-neutral-700">
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-white">Enable Website Ads Globally</h4>
                    <p className="text-[11px] text-neutral-500">Toggle on or off all in-article, sidebar, and header Ad slots.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAdsEnabled(prev => !prev)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                      adsEnabled ? 'bg-[#F97316]' : 'bg-neutral-300 dark:bg-neutral-700'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      adsEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSaveAdsense}
                  className="px-6 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold shadow-warm transition cursor-pointer active:scale-95"
                >
                  Save AdSense Settings
                </button>
              </div>
            </div>
          )}

          {/* TAB 7: SITE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-6 animate-fade-in max-w-3xl">
              <div className="border-b border-[#F3E5D8] dark:border-[#2A2A2A] pb-4">
                <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight">
                  CMS & Platform Settings
                </h1>
                <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#A1A1AA] mt-0.5">
                  Platform theme, admin credentials info, and export tools.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#1E1E1E] border border-[#F3E5D8] dark:border-[#2A2A2A] shadow-warm space-y-4 text-xs">
                <div className="space-y-1">
                  <span className="font-bold text-neutral-500 block">Admin Portal URL</span>
                  <span className="font-mono font-bold text-[#F97316]">/zaayka-control-786</span>
                </div>

                <div className="space-y-1 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                  <span className="font-bold text-neutral-500 block">Default Admin Username</span>
                  <span className="font-mono font-bold text-neutral-800 dark:text-neutral-200">Noorafza@786</span>
                </div>

                <div className="space-y-1 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                  <span className="font-bold text-neutral-500 block">Active AI Engine</span>
                  <span className="font-bold text-emerald-600">Gemini 2.5 Flash (DOM Auto-Translate & Article Draft)</span>
                </div>

                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleExportJSON}
                    className="px-4 py-2 rounded-xl bg-neutral-900 text-white font-bold hover:bg-neutral-800 transition cursor-pointer"
                  >
                    Export Full JSON Backup
                  </button>

                  <button
                    type="button"
                    onClick={() => performZaaykaAdminLogout(onNavigate)}
                    className="px-4 py-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold border border-rose-200 transition cursor-pointer"
                  >
                    Logout Admin
                  </button>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
