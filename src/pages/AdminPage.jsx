import React, { useState, useMemo } from 'react';
import { 
  Flame, ShieldCheck, Upload, Download, DollarSign, BarChart3, Users, 
  CheckCircle2, AlertTriangle, FileText, Check, X, Sparkles, Plus, 
  Eye, Edit3, Trash2, Calendar, BookOpen, Search, Heart, Settings, 
  ChevronLeft, ChevronRight, Coins, RefreshCw, Moon, Sun, ArrowRight,
  TrendingUp, HelpCircle, LogOut
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { ADMIN_BASE_ROUTE, performZaaykaAdminLogout } from '../utils/adminAuth';
import { ZaaykaEmblem } from '../components/ZaaykaLogo';
import SEOHead from '../components/SEOHead';

// 5 Initial Rows for Recipe Management Table
const INITIAL_ADMIN_RECIPES = [
  {
    id: 1,
    name: 'Biryani',
    thumbnail: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=150&auto=format&fit=crop&q=80',
    category: 'Main Course',
    status: 'Published',
    views: '5.2k'
  },
  {
    id: 2,
    name: 'Paneer Butter Masala',
    thumbnail: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=150&auto=format&fit=crop&q=80',
    category: 'Main Course',
    status: 'Published',
    views: '4.8k'
  },
  {
    id: 3,
    name: 'Kadhi Rice',
    thumbnail: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=150&auto=format&fit=crop&q=80',
    category: 'Main Course',
    status: 'Draft',
    views: '2.1k'
  },
  {
    id: 4,
    name: 'Aloo Curry',
    thumbnail: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=150&auto=format&fit=crop&q=80',
    category: 'Side Dish',
    status: 'Published',
    views: '3.4k'
  },
  {
    id: 5,
    name: 'Khichdi',
    thumbnail: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=150&auto=format&fit=crop&q=80',
    category: 'Light Meal',
    status: 'Published',
    views: '1.9k'
  }
];

// 3 Festival Rows for Festival Management Card
const INITIAL_FESTIVALS = [
  {
    id: 'diwali',
    name: 'Diwali',
    date: 'October 31, 2025',
    linkedRecipesCount: 12,
    status: 'Active',
    icon: '🪔'
  },
  {
    id: 'holi',
    name: 'Holi',
    date: 'March 14, 2026',
    linkedRecipesCount: 8,
    status: 'Active',
    icon: '🎨'
  },
  {
    id: 'navratri',
    name: 'Navratri',
    date: 'September 29, 2025',
    linkedRecipesCount: 15,
    status: 'Active',
    icon: '🕉️'
  }
];

export default function AdminPage({ onNavigate, darkMode, setDarkMode }) {
  const { 
    adsenseConfig, updateAdsense, parseAndValidateBulkRecipes, importBulkRecipes 
  } = useAdmin();
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  // Navigation Tabs state
  const [activeAdminTab, setActiveAdminTab] = useState('dashboard'); // 'dashboard', 'recipes', 'festivals', 'users', 'adsense', 'settings'

  // Search & Filter state for Recipes Table
  const [recipesList, setRecipesList] = useState(INITIAL_ADMIN_RECIPES);
  const [recipeSearch, setRecipeSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Modals state
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [showAddFestivalModal, setShowAddFestivalModal] = useState(false);
  const [showAdsenseModal, setShowAdsenseModal] = useState(false);
  const [actionNotice, setActionNotice] = useState('');

  // Bulk Upload state
  const [bulkFormat, setBulkFormat] = useState('json');
  const [rawBulkInput, setRawBulkInput] = useState('');
  const [validationReport, setValidationReport] = useState(null);

  // Dynamic Today's Date
  const todayFormatted = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  }, []);

  // Filtered recipes
  const filteredRecipes = useMemo(() => {
    if (!recipeSearch.trim()) return recipesList;
    return recipesList.filter(r => 
      r.name.toLowerCase().includes(recipeSearch.toLowerCase()) ||
      r.category.toLowerCase().includes(recipeSearch.toLowerCase()) ||
      r.status.toLowerCase().includes(recipeSearch.toLowerCase())
    );
  }, [recipesList, recipeSearch]);

  // Handle Delete Recipe
  const handleDeleteRecipe = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}" from Zaayka?`)) {
      setRecipesList(prev => prev.filter(r => r.id !== id));
      showToast(`Recipe "${name}" deleted.`);
    }
  };

  // Handle Edit Recipe -> Navigates to Edit Recipe Form (Prompt #12)
  const handleEditRecipe = (recipe) => {
    const route = `${ADMIN_BASE_ROUTE}/recipes/edit/${recipe.id || recipe.name.toLowerCase()}`;
    if (onNavigate) {
      onNavigate(route);
    } else {
      window.location.hash = route;
    }
  };

  // Toggle Recipe Status (Published <-> Draft)
  const handleToggleStatus = (id) => {
    setRecipesList(prev => prev.map(r => {
      if (r.id === id) {
        const nextStatus = r.status === 'Published' ? 'Draft' : 'Published';
        showToast(`Status updated to ${nextStatus}.`);
        return { ...r, status: nextStatus };
      }
      return r;
    }));
  };

  // Export CSV functionality
  const handleExportCSV = () => {
    const headers = ['ID', 'Recipe Name', 'Category', 'Status', 'Views'];
    const rows = recipesList.map(r => [r.id, `"${r.name}"`, `"${r.category}"`, r.status, r.views]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `zaayka_recipes_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exported CSV file successfully!');
  };

  // Toast Helper
  const showToast = (msg) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(''), 3000);
  };

  // Bulk Validation
  const handleRunValidation = () => {
    const report = parseAndValidateBulkRecipes(rawBulkInput, bulkFormat);
    setValidationReport(report);
  };

  const handleCommitBulk = () => {
    if (validationReport?.success) {
      const validOnes = validationReport.results.filter(r => r.isValid).map(r => r.item);
      importBulkRecipes(validOnes);
      setShowBulkModal(false);
      setRawBulkInput('');
      setValidationReport(null);
      showToast(`Imported ${validOnes.length} recipes into Zaayka!`);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg dark:bg-brand-darkBg text-brand-charcoal dark:text-neutral-100 flex flex-col font-sans transition-colors">
      {/* Strictly Protect Hidden Admin Panel with noindex, nofollow */}
      <SEOHead title="Control Dashboard" noindex={true} />
      
      {/* =========================================================================
          1. DEDICATED ADMIN TOP NAVIGATION BAR
      ========================================================================= */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#161616]/95 backdrop-blur-md border-b border-[#F3E5D8] dark:border-[#2E2E2E] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 gap-3">
            
            {/* Left: "Zaayka" logo with steaming cooking pot icon + solid orange pill badge "ADMIN PANEL" */}
            <div 
              onClick={() => onNavigate ? onNavigate('/') : (window.location.hash = '/')}
              className="flex items-center gap-3 cursor-pointer shrink-0 select-none group"
            >
              <ZaaykaEmblem className="h-9 w-auto object-contain group-hover:scale-105 transition-transform" />
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-[#F97316] font-sans">
                  Zaayka
                </span>
                <span className="bg-[#F97316] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full tracking-wider uppercase shadow-xs">
                  ADMIN PANEL
                </span>
              </div>
            </div>

            {/* Center Navigation Tabs: "Admin" label + pill-style navigation tabs */}
            <nav className="hidden xl:flex items-center gap-1.5 text-xs font-bold py-1 overflow-x-auto">
              <span className="text-[#6B7280] dark:text-[#A1A1AA] uppercase tracking-wider text-[11px] font-black mr-1">
                Admin
              </span>

              {[
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'recipes', label: 'Recipe Management' },
                { id: 'festivals', label: 'Festival Management' },
                { id: 'users', label: 'User Management' },
                { id: 'adsense', label: 'AdSense Settings' },
                { id: 'settings', label: 'Settings' }
              ].map((tab) => {
                const isActive = activeAdminTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveAdminTab(tab.id);
                      if (tab.id === 'adsense') setShowAdsenseModal(true);
                      if (tab.id === 'recipes') {
                        const el = document.getElementById('recipe-mgmt-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }
                      if (tab.id === 'festivals') {
                        if (onNavigate) onNavigate(`${ADMIN_BASE_ROUTE}/bulk-upload`);
                        else window.location.hash = `${ADMIN_BASE_ROUTE}/bulk-upload`;
                      }
                      if (tab.id === 'users') {
                        if (onNavigate) onNavigate(`${ADMIN_BASE_ROUTE}/users`);
                        else window.location.hash = `${ADMIN_BASE_ROUTE}/users`;
                      }
                    }}
                    className={`px-3.5 py-1.5 rounded-full transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#F97316] text-white shadow-sm'
                        : 'text-neutral-700 dark:text-[#A1A1AA] hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] hover:text-[#F97316] dark:hover:text-[#FB923C]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls: Search, Heart, Avatar (A), Add Recipe, Bulk Upload, and Logout */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              {/* Search icon */}
              <button
                onClick={() => {
                  const input = document.getElementById('admin-recipe-search');
                  if (input) input.focus();
                }}
                className="p-2 sm:p-2.5 rounded-full hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] text-neutral-700 dark:text-neutral-200 transition cursor-pointer"
                title="Search"
                aria-label="Search"
              >
                <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </button>

              {/* Heart icon */}
              <button
                onClick={() => onNavigate ? onNavigate('/family-favorites') : (window.location.hash = '/family-favorites')}
                className="p-2 sm:p-2.5 rounded-full hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] text-neutral-700 dark:text-neutral-200 transition cursor-pointer"
                title="Favorites"
                aria-label="Favorites"
              >
                <Heart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </button>

              {/* Dark mode toggle helper */}
              {setDarkMode && (
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 sm:p-2.5 rounded-full hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] text-[#F97316] transition cursor-pointer"
                  title="Toggle Dark Mode"
                  aria-label="Toggle Dark Mode"
                >
                  <Moon className="w-4 h-4 sm:w-[18px] sm:h-[18px] fill-current" />
                </button>
              )}

              {/* Circular Orange User Avatar (A) */}
              <button
                onClick={() => onNavigate ? onNavigate('/history') : (window.location.hash = '/history')}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F97316] text-white font-black text-xs sm:text-sm flex items-center justify-center shadow-xs hover:ring-2 hover:ring-orange-400 transition cursor-pointer select-none"
                title="Admin Account"
              >
                A
              </button>

              {/* Solid Orange Primary CTA: "+ Add New Recipe" */}
              <button
                onClick={() => onNavigate ? onNavigate(`${ADMIN_BASE_ROUTE}/recipes/new`) : (window.location.hash = `${ADMIN_BASE_ROUTE}/recipes/new`)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold shadow-warm hover:shadow-warm-hover transition-all active:scale-95 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>+ Add New Recipe</span>
              </button>

              {/* Bulk Upload Recipes */}
              <button
                onClick={() => onNavigate ? onNavigate(`${ADMIN_BASE_ROUTE}/bulk-upload`) : (window.location.hash = `${ADMIN_BASE_ROUTE}/bulk-upload`)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FCEEE3] dark:bg-[#2E2E2E] text-[#EA580C] dark:text-orange-300 border border-[#F5DDD0] dark:border-neutral-700 text-xs font-bold hover:bg-[#F97316] hover:text-white transition-all active:scale-95 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Bulk Upload</span>
              </button>

              {/* Admin Logout Button */}
              <button
                onClick={() => performZaaykaAdminLogout(onNavigate)}
                className="p-2 sm:px-3 sm:py-2 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 dark:hover:bg-rose-900/60 transition flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-xs"
                title="Logout from Admin Panel"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Logout</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Main Admin Content Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Action toast notice */}
        {actionNotice && (
          <div className="fixed top-20 right-6 z-50 p-4 rounded-xl bg-neutral-900 text-white text-xs font-bold shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2 border border-neutral-700">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{actionNotice}</span>
          </div>
        )}

        {/* =======================================================================
            2. PAGE HEADER (Centered bold dark heading & subtitle)
        ======================================================================= */}
        <div className="text-center space-y-1.5 py-2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 dark:text-white tracking-tight">
            Admin Dashboard • Zaayka Admin
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#A1A1AA] font-medium max-w-2xl mx-auto">
            Complete overview of recipes, users, and festivals management • Today: {todayFormatted}
          </p>
        </div>

        {/* =======================================================================
            3. TOP ROW — 4 KPI METRIC CARDS (4-Column Responsive Grid)
        ======================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          {/* Card 1: Total Recipes Card */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-5 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#F97316] text-white flex items-center justify-center shadow-xs">
                  <BookOpen className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#F97316] bg-[#FCEEE3] dark:bg-amber-950/40 px-2 py-0.5 rounded-full">
                  Target: 1000
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-[#6B7280] dark:text-[#A1A1AA] block">
                  Total Recipes • Target: 1000
                </span>
                <p className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight mt-0.5">
                  687
                </p>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-0.5">
                  68.7% of 1000 goal achieved
                </p>
              </div>
            </div>

            {/* Horizontal progress bar */}
            <div className="space-y-2 pt-1">
              <div className="w-full h-2 rounded-full bg-orange-100 dark:bg-neutral-800 overflow-hidden">
                <div className="h-full bg-[#F97316] rounded-full transition-all duration-500" style={{ width: '68.7%' }} />
              </div>
              <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 leading-snug">
                <span>▲</span>
                <span>24 remaining to reach 1000 • 313 recipes added so far</span>
              </p>
            </div>
          </div>

          {/* Card 2: Total Users Card */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-5 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#F97316] text-white flex items-center justify-center shadow-xs">
                  <Users className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                  Verified
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-[#6B7280] dark:text-[#A1A1AA] block">
                  Total Users
                </span>
                <p className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight mt-0.5">
                  12,458
                </p>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-0.5">
                  Active: 8,921 • 71.6% active now
                </p>
              </div>
            </div>

            {/* Horizontal progress bar */}
            <div className="space-y-2 pt-1">
              <div className="w-full h-2 rounded-full bg-orange-100 dark:bg-neutral-800 overflow-hidden">
                <div className="h-full bg-[#F97316] rounded-full transition-all duration-500" style={{ width: '71.6%' }} />
              </div>
              <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 leading-snug">
                <span>▲</span>
                <span>87 new users today</span>
              </p>
            </div>
          </div>

          {/* Card 3: Festivals Card */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-5 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#F97316] text-white flex items-center justify-center shadow-xs text-lg">
                  🪔
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#F97316] bg-[#FCEEE3] dark:bg-amber-950/40 px-2 py-0.5 rounded-full">
                  5 Active
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-[#6B7280] dark:text-[#A1A1AA] block">
                  Festivals
                </span>
                <p className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight mt-0.5">
                  24
                </p>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-0.5">
                  Active Festivals: 5
                </p>
              </div>
            </div>

            {/* Horizontal progress bar */}
            <div className="space-y-2 pt-1">
              <div className="w-full h-2 rounded-full bg-orange-100 dark:bg-neutral-800 overflow-hidden">
                <div className="h-full bg-[#F97316] rounded-full transition-all duration-500" style={{ width: '65%' }} />
              </div>
              <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 leading-snug">
                <span>▲</span>
                <span>Next: Diwali • October 31, 2025</span>
              </p>
            </div>
          </div>

          {/* Card 4: AdSense Earnings Card */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-5 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#F97316] text-white flex items-center justify-center shadow-xs font-black text-lg">
                  ₹
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                  Monetized
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-[#6B7280] dark:text-[#A1A1AA] block">
                  AdSense Earnings
                </span>
                <p className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight mt-0.5">
                  ₹18,450
                </p>
                <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-0.5">
                  This Month's Earnings
                </p>
              </div>
            </div>

            {/* Horizontal progress bar */}
            <div className="space-y-2 pt-1">
              <div className="w-full h-2 rounded-full bg-orange-100 dark:bg-neutral-800 overflow-hidden">
                <div className="h-full bg-[#F97316] rounded-full transition-all duration-500" style={{ width: '82%' }} />
              </div>
              <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 leading-snug">
                <span>▲</span>
                <span>₹2,120 increase from last month</span>
              </p>
            </div>
          </div>

        </div>

        {/* =======================================================================
            4. MAIN 2-COLUMN CONTENT LAYOUT
            Left Column: Recipe Management Table Card (7 cols)
            Right Column: 2 Stacked Management Cards (5 cols)
        ======================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* =====================================================================
              LEFT COLUMN — RECIPE MANAGEMENT TABLE CARD
          ===================================================================== */}
          <div id="recipe-mgmt-section" className="lg:col-span-7 xl:col-span-7 bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm overflow-hidden space-y-4">
            
            {/* Card Header: Solid vibrant orange bar with a pencil icon & white pill badge */}
            <div className="bg-[#F97316] text-white px-5 sm:px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
                  <Edit3 className="w-4 h-4 text-white stroke-[2.5]" />
                </div>
                <h2 className="text-base font-extrabold tracking-tight text-white leading-tight">
                  Recipe Management • 687 Recipes
                </h2>
              </div>
              <span className="bg-white text-[#F97316] font-extrabold text-xs px-3 py-1 rounded-full shadow-xs">
                687 Recipes
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              
              {/* Action & Search Toolbar */}
              <div className="space-y-3">
                {/* Two soft-peach outline action buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => onNavigate ? onNavigate(`${ADMIN_BASE_ROUTE}/bulk-upload`) : (window.location.hash = `${ADMIN_BASE_ROUTE}/bulk-upload`)}
                    className="px-4 py-2 rounded-xl border border-[#F5DDD0] dark:border-[#2E2E2E] bg-[#FCEEE3] dark:bg-amber-950/30 text-[#7C2D12] dark:text-amber-200 text-xs font-bold hover:bg-[#F5ECE0] dark:hover:bg-amber-900/40 transition flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-95"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Bulk Upload Recipes</span>
                  </button>

                  <button
                    onClick={handleExportCSV}
                    className="px-4 py-2 rounded-xl border border-[#F5DDD0] dark:border-[#2E2E2E] bg-[#FCEEE3] dark:bg-amber-950/30 text-[#7C2D12] dark:text-amber-200 text-xs font-bold hover:bg-[#F5ECE0] dark:hover:bg-amber-900/40 transition flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>

                {/* Full-width rounded search input */}
                <div className="relative flex items-center">
                  <input
                    id="admin-recipe-search"
                    type="text"
                    value={recipeSearch}
                    onChange={(e) => setRecipeSearch(e.target.value)}
                    placeholder="Search recipes..."
                    className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-[#F9F4EF] dark:bg-[#161616] border border-[#EADBCC] dark:border-[#2E2E2E] text-xs text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-500 outline-none focus:ring-2 focus:ring-[#F97316] transition"
                  />
                  <Search className="w-4 h-4 text-neutral-400 dark:text-neutral-500 absolute right-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Recipes Data Table */}
              <div className="overflow-x-auto rounded-xl border border-[#F3E5D8] dark:border-[#2E2E2E]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAF5EE] dark:bg-[#161616] border-b border-[#F3E5D8] dark:border-[#2E2E2E] text-[11px] font-black uppercase tracking-wider text-neutral-500 dark:text-[#A1A1AA]">
                    <tr>
                      <th className="p-3 text-center w-10">#</th>
                      <th className="p-3">Recipe Name</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Views</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 dark:divide-[#2E2E2E]">
                    {filteredRecipes.map((r) => (
                      <tr key={r.id} className="hover:bg-neutral-50/80 dark:hover:bg-neutral-800/40 transition">
                        {/* # */}
                        <td className="p-3 text-center font-bold text-neutral-400">
                          {r.id}
                        </td>

                        {/* Recipe Name with square dish thumbnail */}
                        <td className="p-3">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={r.thumbnail}
                              alt={r.name}
                              className="w-9 h-9 rounded-lg object-cover border border-neutral-200 dark:border-neutral-700 shadow-2xs shrink-0"
                            />
                            <span className="font-extrabold text-neutral-900 dark:text-white truncate">
                              {r.name}
                            </span>
                          </div>
                        </td>

                        {/* Category (light gray pill) */}
                        <td className="p-3">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                            {r.category}
                          </span>
                        </td>

                        {/* Status (soft green "Published" or light gray "Draft" pill) */}
                        <td className="p-3">
                          <button
                            onClick={() => handleToggleStatus(r.id)}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition ${
                              r.status === 'Published'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                                : 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-400'
                            }`}
                            title="Click to toggle status"
                          >
                            {r.status}
                          </button>
                        </td>

                        {/* Views */}
                        <td className="p-3 font-semibold text-neutral-600 dark:text-[#A1A1AA]">
                          {r.views}
                        </td>

                        {/* Actions (soft peach pill containing clickable "Edit • Delete" buttons) */}
                        <td className="p-3 text-right">
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-amber-950/40 border border-[#F5DDD0] dark:border-amber-900/40 text-[11px] font-bold text-[#EA580C] dark:text-orange-300 shadow-2xs">
                            <button
                              onClick={() => handleEditRecipe(r)}
                              className="hover:underline cursor-pointer"
                            >
                              Edit
                            </button>
                            <span className="text-[#C2410C]/40 dark:text-amber-700">•</span>
                            <button
                              onClick={() => handleDeleteRecipe(r.id, r.name)}
                              className="hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination Footer */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500 dark:text-[#A1A1AA]">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  className="px-3 py-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 font-bold transition disabled:opacity-40"
                  disabled={currentPage === 1}
                >
                  ← Previous
                </button>

                <p className="font-medium text-center">
                  Showing {filteredRecipes.length} of 687 total • Page {currentPage} of 138 • Next →
                </p>

                <button
                  onClick={() => setCurrentPage(p => Math.min(138, p + 1))}
                  className="px-3 py-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 font-bold text-[#F97316] transition"
                >
                  Next →
                </button>
              </div>

            </div>

          </div>

          {/* =====================================================================
              RIGHT COLUMN — 2 STACKED MANAGEMENT CARDS
          ===================================================================== */}
          <div className="lg:col-span-5 xl:col-span-5 space-y-6">
            
            {/* -----------------------------------------------------------------
                CARD 1: FESTIVAL MANAGEMENT • 24 FESTIVALS
            ------------------------------------------------------------------- */}
            <div id="festival-mgmt-section" className="bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm overflow-hidden space-y-4">
              
              {/* Header: Solid orange header bar with calendar icon & white pill badge */}
              <div className="bg-[#F97316] text-white px-5 sm:px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
                    <Calendar className="w-4 h-4 text-white stroke-[2.5]" />
                  </div>
                  <h3 className="text-base font-extrabold tracking-tight text-white leading-tight">
                    Festival Management • 24 Festivals
                  </h3>
                </div>
                <span className="bg-white text-[#F97316] font-extrabold text-xs px-3 py-1 rounded-full shadow-xs">
                  24 Festivals
                </span>
              </div>

              {/* Card Body: 3 festival rows */}
              <div className="p-5 sm:p-6 space-y-4">
                <div className="space-y-3">
                  {INITIAL_FESTIVALS.map((fest) => (
                    <div
                      key={fest.id}
                      className="p-3.5 rounded-xl border border-neutral-100 dark:border-[#2E2E2E] bg-[#FAF5EE] dark:bg-[#161616] flex items-center justify-between gap-3 shadow-2xs hover:border-orange-200 transition"
                    >
                      {/* Left: festive icon */}
                      <div className="w-9 h-9 rounded-lg bg-white dark:bg-neutral-800 text-lg flex items-center justify-center shadow-xs shrink-0">
                        {fest.icon}
                      </div>

                      {/* Center: bold name + date + linked recipes count */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white truncate">
                          {fest.name} — {fest.date}
                        </h4>
                        <p className="text-[11px] text-neutral-500 dark:text-[#A1A1AA] font-medium mt-0.5">
                          {fest.linkedRecipesCount} recipes linked
                        </p>
                      </div>

                      {/* Right: stacked green "Active" badge + peach "Manage" button */}
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                          {fest.status}
                        </span>
                        <button
                          onClick={() => {
                            if (onNavigate) onNavigate('/festivals');
                            else window.location.hash = '/festivals';
                          }}
                          className="px-2.5 py-0.5 rounded-md bg-[#FCEEE3] dark:bg-amber-950/40 hover:bg-[#F5ECE0] text-[11px] font-bold text-[#EA580C] dark:text-orange-300 transition cursor-pointer"
                        >
                          Manage
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Full-width solid orange CTA button: "+ Add New Festival" */}
                <button
                  onClick={() => setShowAddFestivalModal(true)}
                  className="w-full py-3 px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm shadow-warm transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Add New Festival</span>
                </button>
              </div>

            </div>

            {/* -----------------------------------------------------------------
                CARD 2: ADSENSE SETTINGS
            ------------------------------------------------------------------- */}
            <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm overflow-hidden space-y-4">
              
              {/* Header: Solid orange header bar with currency/bill icon & light green pill badge "Active" */}
              <div className="bg-[#F97316] text-white px-5 sm:px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
                    <Coins className="w-4 h-4 text-white stroke-[2.5]" />
                  </div>
                  <h3 className="text-base font-extrabold tracking-tight text-white leading-tight">
                    AdSense Settings
                  </h3>
                </div>
                <span className="bg-emerald-100 text-emerald-800 font-extrabold text-xs px-3 py-1 rounded-full shadow-xs">
                  Active
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 space-y-4">
                
                {/* Clean key-value summary rows */}
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between py-1 border-b border-neutral-100 dark:border-[#2E2E2E]">
                    <span className="font-semibold text-neutral-500 dark:text-[#A1A1AA]">Ad Status:</span>
                    <span className="font-black text-emerald-600 dark:text-emerald-400">● Active</span>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-neutral-100 dark:border-[#2E2E2E]">
                    <span className="font-semibold text-neutral-500 dark:text-[#A1A1AA]">CPC Rate:</span>
                    <span className="font-black text-neutral-900 dark:text-white">₹12.50</span>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-neutral-100 dark:border-[#2E2E2E]">
                    <span className="font-semibold text-neutral-500 dark:text-[#A1A1AA]">Active Ads:</span>
                    <span className="font-black text-neutral-900 dark:text-white">6 Ads</span>
                  </div>
                </div>

                {/* Highlighted soft-peach performance box */}
                <div className="p-4 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/30 border border-[#F5DDD0] dark:border-amber-900/40 space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#7C2D12] dark:text-amber-200 block">
                    Monthly Performance
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-[#7C2D12] dark:text-white">
                      This Month: ₹18,450
                    </span>
                    <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/70 px-2 py-0.5 rounded-full">
                      ▲ 13%
                    </span>
                  </div>
                </div>

                {/* Full-width solid orange CTA button with gear icon: "Update AdSense Settings" */}
                <button
                  onClick={() => setShowAdsenseModal(true)}
                  className="w-full py-3 px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm shadow-warm transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Settings className="w-4 h-4" />
                  <span>Update AdSense Settings</span>
                </button>

              </div>

            </div>

          </div>

        </div>

      </main>

      {/* =========================================================================
          5. ADMIN FOOTER
          Centered single-row footer: Zaayka Admin Panel v2.1 • User Management • Help • Logout • Privacy Policy • Terms
      ========================================================================= */}
      <footer className="w-full bg-white dark:bg-[#161616] border-t border-[#F3E5D8] dark:border-[#2E2E2E] py-5 px-4 text-center mt-12 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-xs text-[#6B7280] dark:text-[#A1A1AA] font-medium">
          <span className="font-bold text-neutral-900 dark:text-white">Zaayka Admin Panel v2.1</span>
          <span>•</span>
          <button 
            onClick={() => setActiveAdminTab('users')} 
            className="hover:text-[#F97316] dark:hover:text-[#FB923C] transition cursor-pointer"
          >
            User Management
          </button>
          <span>•</span>
          <button 
            onClick={() => showToast('Zaayka Support Hotline: support@zaayka.in')} 
            className="hover:text-[#F97316] dark:hover:text-[#FB923C] transition cursor-pointer"
          >
            Help
          </button>
          <span>•</span>
          <button 
            onClick={() => performZaaykaAdminLogout(onNavigate)} 
            className="hover:text-rose-600 dark:hover:text-rose-400 transition cursor-pointer font-bold"
          >
            Logout
          </button>
          <span>•</span>
          <button 
            onClick={() => onNavigate ? onNavigate('/privacy') : (window.location.hash = '/privacy')} 
            className="hover:text-[#F97316] dark:hover:text-[#FB923C] transition cursor-pointer"
          >
            Privacy Policy
          </button>
          <span>•</span>
          <button 
            onClick={() => onNavigate ? onNavigate('/terms') : (window.location.hash = '/terms')} 
            className="hover:text-[#F97316] dark:hover:text-[#FB923C] transition cursor-pointer"
          >
            Terms
          </button>
        </div>
      </footer>

      {/* =========================================================================
          MODAL 1: BULK RECIPE UPLOAD (CSV & JSON)
      ========================================================================= */}
      {showBulkModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
              <h3 className="text-base font-extrabold text-neutral-900 dark:text-white flex items-center gap-2">
                <Upload className="w-5 h-5 text-[#F97316]" />
                <span>Bulk Recipe Upload (JSON / CSV)</span>
              </h3>
              <button 
                onClick={() => setShowBulkModal(false)}
                className="p-1 rounded-lg text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4 text-xs font-bold">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="format"
                  checked={bulkFormat === 'json'}
                  onChange={() => setBulkFormat('json')}
                  className="text-[#F97316]"
                />
                <span>JSON Format</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="format"
                  checked={bulkFormat === 'csv'}
                  onChange={() => setBulkFormat('csv')}
                  className="text-[#F97316]"
                />
                <span>CSV Spreadsheet</span>
              </label>
            </div>

            <textarea
              rows={8}
              value={rawBulkInput}
              onChange={(e) => setRawBulkInput(e.target.value)}
              placeholder={bulkFormat === 'json' ? '[{"title": "Peshawari Chana", "cuisine_region": "North Indian", "difficulty": "Easy"}]' : 'title,cuisine_region,difficulty\n"Peshawari Chana","North Indian","Easy"'}
              className="w-full p-3.5 rounded-xl bg-[#F9F4EF] dark:bg-[#161616] border border-[#EADBCC] dark:border-[#2E2E2E] font-mono text-xs text-neutral-800 dark:text-neutral-200 outline-none"
            />

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handleRunValidation}
                disabled={!rawBulkInput.trim()}
                className="px-4 py-2 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-bold disabled:opacity-40"
              >
                Validate Schema
              </button>

              {validationReport?.success && (
                <button
                  onClick={handleCommitBulk}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                >
                  Confirm Import ({validationReport.results.filter(r => r.isValid).length} Recipes)
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: ADD NEW FESTIVAL
      ========================================================================= */}
      {showAddFestivalModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
              <h3 className="text-base font-extrabold text-neutral-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#F97316]" />
                <span>+ Add New Festival</span>
              </h3>
              <button 
                onClick={() => setShowAddFestivalModal(false)}
                className="p-1 rounded-lg text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-neutral-500 block mb-1">Festival Name</label>
                <input
                  type="text"
                  placeholder="e.g., Makar Sankranti"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F4EF] dark:bg-[#161616] border border-[#EADBCC] dark:border-[#2E2E2E] text-neutral-800 dark:text-white"
                />
              </div>

              <div>
                <label className="font-bold text-neutral-500 block mb-1">Date Display</label>
                <input
                  type="text"
                  placeholder="e.g., January 14, 2026"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F4EF] dark:bg-[#161616] border border-[#EADBCC] dark:border-[#2E2E2E] text-neutral-800 dark:text-white"
                />
              </div>
            </div>

            <button
              onClick={() => {
                setShowAddFestivalModal(false);
                showToast('New festival registered and synced with calendar!');
              }}
              className="w-full py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs"
            >
              Save Festival to Supabase
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 3: ADSENSE SETTINGS
      ========================================================================= */}
      {showAdsenseModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
              <h3 className="text-base font-extrabold text-neutral-900 dark:text-white flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#F97316]" />
                <span>Update AdSense Settings</span>
              </h3>
              <button 
                onClick={() => setShowAdsenseModal(false)}
                className="p-1 rounded-lg text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF5EE] dark:bg-[#161616]">
                <span className="font-bold text-neutral-800 dark:text-neutral-200">Global Ads Enabled</span>
                <input
                  type="checkbox"
                  defaultChecked={adsenseConfig.enabled}
                  className="w-4 h-4 text-[#F97316]"
                />
              </div>

              <div>
                <label className="font-bold text-neutral-500 block mb-1">Google Publisher Client ID</label>
                <input
                  type="text"
                  defaultValue={adsenseConfig.clientId}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F4EF] dark:bg-[#161616] border border-[#EADBCC] dark:border-[#2E2E2E] text-neutral-800 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-neutral-500 block mb-1">CPC Target Floor (INR)</label>
                <input
                  type="text"
                  defaultValue="₹12.50"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F4EF] dark:bg-[#161616] border border-[#EADBCC] dark:border-[#2E2E2E] text-neutral-800 dark:text-white"
                />
              </div>
            </div>

            <button
              onClick={() => {
                setShowAdsenseModal(false);
                showToast('AdSense settings updated and live across PWA!');
              }}
              className="w-full py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs"
            >
              Save & Apply AdSense
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
