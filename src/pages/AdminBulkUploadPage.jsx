import React, { useState, useMemo, useRef } from 'react';
import { 
  Flame, Edit3, UploadCloud, Download, Upload, CheckCircle2, 
  AlertCircle, Calendar, Plus, X, Search, Heart, Moon, Sun, 
  ArrowLeft, Lightbulb, Check, RefreshCw, FileText, LogOut
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useRecipes } from '../context/RecipeContext';
import { ADMIN_BASE_ROUTE, performZaaykaAdminLogout } from '../utils/adminAuth';
import { ZaaykaEmblem } from '../components/ZaaykaLogo';

// Initial Active Festival List
const INITIAL_FESTIVALS = [
  {
    id: 'diwali',
    name: 'Diwali',
    date: '31 Oct 2025',
    recipesCount: 12,
    dishes: 'Biryani, Laddu, Jalebi',
    icon: '🪔'
  },
  {
    id: 'holi',
    name: 'Holi',
    date: '14 March 2026',
    recipesCount: 8,
    dishes: 'Gujiya, Thandai, Dahi Bhalla',
    icon: '🎨'
  },
  {
    id: 'eid',
    name: 'Eid',
    date: '31 March 2026',
    recipesCount: 3,
    dishes: 'Sevaiyan, Biryani, Kheer',
    icon: '🌙'
  }
];

export default function AdminBulkUploadPage({ onNavigate, darkMode, setDarkMode }) {
  const { user, logout } = useAuth();
  const { recipes } = useRecipes();
  const fileInputRef = useRef(null);

  // Dynamic Today's Date
  const todayFormatted = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  }, []);

  // Toast / notification state
  const [toastMessage, setToastMessage] = useState('');
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4000);
  };

  // ---------------------------------------------------------------------------
  // LEFT COLUMN: Bulk Upload State
  // ---------------------------------------------------------------------------
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(68.7);
  const [uploadedCount, setUploadedCount] = useState(687);
  const totalGoal = 1000;
  const remainingCount = totalGoal - uploadedCount;

  // Recent Activity Log
  const [activityLogs, setActivityLogs] = useState([
    {
      id: 1,
      type: 'success',
      text: '250 recipes uploaded successfully',
      meta: 'just now • 2 minutes ago'
    },
    {
      id: 2,
      type: 'success',
      text: '300 recipes uploaded successfully',
      meta: 'Batch 2 • 15 minutes ago'
    },
    {
      id: 3,
      type: 'error',
      text: '137 recipes with errors in row 892',
      meta: 'Invalid entries • 18 minutes ago'
    }
  ]);

  // Handle File Selection
  const handleFileSelect = (file) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      showToast('Error: File exceeds maximum allowed size of 10MB.');
      return;
    }
    setSelectedFile(file);
    showToast(`Selected file: "${file.name}" ready for upload.`);
  };

  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  // Download Sample Template (.xlsx/.csv)
  const handleDownloadTemplate = () => {
    const csvContent = 
      "Title,Cuisine_Region,Dietary_Type,Prep_Time_Mins,Cook_Time_Mins,Servings,Description,Ingredients,Steps\n" +
      '"Hyderabadi Dum Biryani","Hyderabadi","non_veg",30,45,4,"Royal aromatic basmati rice layered with spiced chicken","Basmati rice 500g, Chicken 500g, Onions 2, Yogurt 100g, Ghee 3tbsp","Soak rice for 30 mins; Marinate chicken with yogurt and spices; Layer and cook on dum for 25 mins"\n' +
      '"Shahi Paneer Butter Masala","North Indian","veg",15,25,4,"Rich creamy cottage cheese gravy cooked in butter and tomatoes","Paneer 250g, Butter 50g, Tomato puree 1 cup, Fresh cream 2tbsp","Saute ginger-garlic paste in butter; Add tomato puree and spices; Simmer with paneer cubes for 10 mins"\n' +
      '"Ukadiche Modak","Maharashtrian","veg",25,20,6,"Steamed rice flour dumplings filled with grated coconut and jaggery","Rice flour 1 cup, Grated coconut 1 cup, Jaggery 3/4 cup, Cardamom 1/2 tsp","Cook coconut and jaggery filling; Knead soft rice dough; Stuff filling and steam for 12 mins"';

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'zaayka_recipe_template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Template downloaded: zaayka_recipe_template.csv');
  };

  // Download Errors Log
  const handleDownloadErrors = () => {
    const errorCsv = 
      "Row_Number,Recipe_Title,Error_Type,Error_Details\n" +
      '892,"Untitled Korma","Missing Field","Recipe Title is empty or undefined."\n' +
      '914,"Spicy Chaat","Invalid Value","Cook time contains invalid characters (NaN)."\n' +
      '945,"Kesar Halwa","Format Error","Ingredients list JSON schema mismatch."';

    const blob = new Blob([errorCsv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'zaayka_error_log_row_892.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Error log downloaded: zaayka_error_log_row_892.csv');
  };

  // Complete Upload Action
  const handleCompleteUpload = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setUploadedCount(prev => Math.min(totalGoal, prev + 150));
      const newProgress = Math.min(100, Math.round(((uploadedCount + 150) / totalGoal) * 1000) / 10);
      setUploadProgress(newProgress);

      setActivityLogs(prev => [
        {
          id: Date.now(),
          type: 'success',
          text: '150 recipes uploaded successfully',
          meta: 'just now • Batch Complete'
        },
        ...prev
      ]);
      setSelectedFile(null);
      showToast('Complete Upload: 150 new recipes successfully imported into Zaayka!');
    }, 1200);
  };

  // ---------------------------------------------------------------------------
  // RIGHT COLUMN: Festival Management & Festival List State
  // ---------------------------------------------------------------------------
  const [festivalsList, setFestivalsList] = useState(INITIAL_FESTIVALS);

  // Form State for "+ Add New Festival"
  const [festName, setFestName] = useState('Eid');
  const [festDate, setFestDate] = useState('31 March 2026');
  const [festDesc, setFestDesc] = useState('Sweet sevaiyan, biryani — add special recipe links');
  const [linkedRecipes, setLinkedRecipes] = useState(['Biryani', 'Sevaiyan', 'Kheer']);
  const [newRecipeInput, setNewRecipeInput] = useState('');

  const handleAddLinkedRecipe = (recipeTitle) => {
    const trimmed = recipeTitle.trim();
    if (!trimmed || linkedRecipes.includes(trimmed)) return;
    setLinkedRecipes(prev => [...prev, trimmed]);
    setNewRecipeInput('');
  };

  const handleRemoveLinkedRecipe = (rec) => {
    setLinkedRecipes(prev => prev.filter(r => r !== rec));
  };

  // Handle Add Festival Form Submit
  const handleAddFestivalSubmit = (e) => {
    e.preventDefault();
    if (!festName.trim()) {
      showToast('Please enter a festival name.');
      return;
    }

    const newFest = {
      id: 'fest-' + Date.now(),
      name: festName.trim(),
      date: festDate.trim() || 'Upcoming 2026',
      recipesCount: linkedRecipes.length,
      dishes: linkedRecipes.length > 0 ? linkedRecipes.join(', ') : 'Special festival dishes',
      icon: festName.toLowerCase().includes('diwali') ? '🪔' : 
            festName.toLowerCase().includes('holi') ? '🎨' : 
            festName.toLowerCase().includes('eid') ? '🌙' : '✨'
    };

    setFestivalsList(prev => [newFest, ...prev]);
    showToast(`Festival "${newFest.name}" added successfully!`);

    // Reset Form
    setFestName('');
    setFestDate('');
    setFestDesc('');
    setLinkedRecipes([]);
  };

  const handleEditFestival = (fest) => {
    setFestName(fest.name);
    setFestDate(fest.date);
    setFestDesc(fest.dishes);
    showToast(`Editing "${fest.name}" in form above.`);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-bg dark:bg-brand-darkBg text-brand-charcoal dark:text-neutral-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* =====================================================================
          1. Dedicated Top Admin Navigation Bar
         ===================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#161616]/95 backdrop-blur-md border-b border-[#F3E5D8] dark:border-[#2E2E2E] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 gap-3">
            
            {/* Left: Zaayka logo + orange "ADMIN PANEL" badge */}
            <div 
              onClick={() => onNavigate('/')}
              className="flex items-center gap-2.5 cursor-pointer shrink-0 select-none group"
            >
              <ZaaykaEmblem className="h-9 w-auto object-contain group-hover:scale-105 transition-transform" />
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-[#F97316]">
                  Zaayka
                </span>
                <span className="bg-[#F97316] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full tracking-wider uppercase shadow-xs">
                  ADMIN PANEL
                </span>
              </div>
            </div>

            {/* Center Navigation Tabs */}
            <nav className="hidden xl:flex items-center gap-1.5 text-xs font-bold py-1 overflow-x-auto">
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
                className="px-3.5 py-1.5 rounded-full text-neutral-600 dark:text-[#A1A1AA] hover:text-[#F97316] hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] transition"
              >
                Admin Dashboard
              </button>
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/recipes/new`)}
                className="px-3.5 py-1.5 rounded-full text-neutral-600 dark:text-[#A1A1AA] hover:text-[#F97316] hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] transition"
              >
                Recipe Management
              </button>
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/users`)}
                className="px-3.5 py-1.5 rounded-full text-neutral-600 dark:text-[#A1A1AA] hover:text-[#F97316] hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] transition"
              >
                User Management
              </button>
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/bulk-upload`)}
                className="px-3.5 py-1.5 rounded-full bg-[#F97316] text-white shadow-xs"
              >
                Festival Management
              </button>
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
                className="px-3.5 py-1.5 rounded-full text-neutral-600 dark:text-[#A1A1AA] hover:text-[#F97316] hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] transition"
              >
                Analytics & Reports
              </button>
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
                className="px-3.5 py-1.5 rounded-full text-neutral-600 dark:text-[#A1A1AA] hover:text-[#F97316] hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] transition"
              >
                Settings
              </button>
            </nav>

            {/* Right Controls & Primary CTA Button */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button 
                onClick={() => onNavigate('/recipes')}
                title="Search"
                className="p-2 rounded-full hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] text-neutral-700 dark:text-neutral-200 transition"
              >
                <Search className="w-4 h-4" />
              </button>

              <button 
                onClick={() => onNavigate('/family-favorites')}
                title="Favorites"
                className="p-2 rounded-full hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] text-neutral-700 dark:text-neutral-200 transition"
              >
                <Heart className="w-4 h-4" />
              </button>

              {setDarkMode && (
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  title="Toggle Dark Mode"
                  className="p-2 rounded-full hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] text-[#F97316] transition"
                >
                  {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 fill-current" />}
                </button>
              )}

              {/* User Avatar */}
              <div 
                title={user?.email || 'Admin'}
                className="w-8 h-8 rounded-full bg-[#F97316] text-white font-black text-xs flex items-center justify-center shadow-xs cursor-pointer select-none"
              >
                {user?.avatar_initial || 'A'}
              </div>

              {/* Header Logout Button */}
              <button
                onClick={() => performZaaykaAdminLogout(onNavigate)}
                className="p-1.5 sm:px-3 sm:py-1.5 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 dark:hover:bg-rose-900/50 transition flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-xs"
                title="Logout from Admin Panel"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Logout</span>
              </button>

              {/* Solid Orange Primary CTA: "BULK UPLOAD RECIPE +" */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold uppercase tracking-wider shadow-warm hover:shadow-warm-hover transition transform active:scale-95 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>BULK UPLOAD RECIPE +</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-20">
        
        {/* =====================================================================
            Page Header (Centered bold heading & dynamic subtitle)
           ===================================================================== */}
        <div className="text-center space-y-1.5 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-1">
            <button
              onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#F97316] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Admin Dashboard
            </button>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] dark:text-white tracking-tight">
            Bulk Upload & Festival Management • Zaayka Admin
          </h1>

          <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#A1A1AA] font-medium">
            Bulk recipe upload via CSV/Excel • Festival calendar and recipe link management • Today: {todayFormatted}
          </p>
        </div>

        {/* Action toast notice */}
        {toastMessage && (
          <div className="max-w-md mx-auto p-3.5 rounded-xl bg-neutral-900 text-white text-xs font-bold shadow-2xl flex items-center justify-between border border-neutral-700 animate-fade-up">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              {toastMessage}
            </span>
            <button onClick={() => setToastMessage('')} className="text-neutral-400 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* =====================================================================
            Two-Column Layout:
            Left: Bulk Upload Card (lg:col-span-6)
            Right: Festival Management & Festival List (lg:col-span-6)
           ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ===================================================================
              LEFT COLUMN — Bulk Upload Card (lg:col-span-6)
             =================================================================== */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm overflow-hidden">
              
              {/* Card Header: Solid vibrant orange bar with a pencil icon & white pill badge */}
              <div className="bg-[#F97316] text-white px-5 sm:px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
                    <Edit3 className="w-4 h-4 text-white stroke-[2.5]" />
                  </div>
                  <h2 className="text-base font-extrabold tracking-tight text-white leading-tight">
                    Bulk Upload
                  </h2>
                </div>

                <span className="bg-white text-[#F97316] font-extrabold text-xs px-3 py-1 rounded-full shadow-xs">
                  {uploadedCount}/{totalGoal} uploaded
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-6">
                
                {/* Drag & Drop File Upload Zone */}
                <div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={(e) => handleFileSelect(e.target.files?.[0])}
                    accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                    className="hidden"
                  />

                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-7 text-center cursor-pointer transition-all duration-200 group ${
                      isDragging
                        ? 'border-[#F97316] bg-[#FCEEE3] dark:bg-amber-950/40 scale-[1.01]'
                        : 'border-[#F97316]/50 bg-[#FCEEE3]/30 dark:bg-neutral-800/40 hover:border-[#F97316] hover:bg-[#FCEEE3]/50'
                    }`}
                  >
                    <div className="w-14 h-14 mx-auto rounded-full bg-[#FCEEE3] dark:bg-neutral-800 flex items-center justify-center text-[#F97316] group-hover:scale-110 transition-transform mb-3 shadow-xs">
                      <UploadCloud className="w-7 h-7" />
                    </div>

                    <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">
                      Drag & Drop Excel/CSV file here
                    </h3>

                    <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-1">
                      or click to select file • Maximum 10MB, .csv, .xlsx supported
                    </p>

                    {selectedFile && (
                      <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-neutral-900 border border-[#F97316] text-xs font-bold text-[#F97316] shadow-xs">
                        <FileText className="w-3.5 h-3.5" />
                        <span>{selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)</span>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}
                          className="hover:text-red-500 ml-1"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons Row (Directly Below Dropzone) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Solid orange "↑ Select File" button */}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold shadow-warm flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
                  >
                    <Upload className="w-4 h-4 stroke-[2.5]" />
                    <span>↑ Select File</span>
                  </button>

                  {/* Soft-peach outline "Download Template (.xlsx)" button */}
                  <button
                    type="button"
                    onClick={handleDownloadTemplate}
                    className="w-full py-2.5 px-4 rounded-xl border border-[#F5DDD0] dark:border-neutral-700 bg-[#FCEEE3] dark:bg-[#2E2E2E] text-[#EA580C] dark:text-orange-300 hover:bg-[#F97316] hover:text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-2xs active:scale-95 cursor-pointer"
                  >
                    <Download className="w-4 h-4 stroke-[2.5]" />
                    <span>Download Template (.xlsx)</span>
                  </button>
                </div>

                {/* Bulk Upload Progress Section */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#FCEEE3]/40 dark:bg-neutral-800/60 border border-[#F3E5D8] dark:border-neutral-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1F2937] dark:text-white uppercase tracking-wider">
                      Bulk Upload Progress
                    </span>
                    <span className="text-sm font-black text-[#C2410C] dark:text-[#FB923C]">
                      {uploadProgress}% Complete
                    </span>
                  </div>

                  {/* Smooth horizontal orange progress bar */}
                  <div className="w-full h-3 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#F97316] to-[#EA580C] rounded-full transition-all duration-500 ease-out shadow-xs"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>

                  {/* Bottom status row */}
                  <div className="flex items-center justify-between text-xs font-semibold pt-1">
                    <span className="text-[#6B7280] dark:text-[#A1A1AA]">
                      {uploadedCount} / {totalGoal} recipes uploaded
                    </span>
                    <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 font-bold px-2.5 py-0.5 rounded-full text-[11px] shadow-2xs">
                      {remainingCount} Remaining
                    </span>
                  </div>
                </div>

                {/* Recent Activity Log */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-[#1F2937] dark:text-white uppercase tracking-wider">
                    Recent Activity
                  </h4>

                  <div className="divide-y divide-[#F3E5D8] dark:divide-neutral-800 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900/60 border border-[#F3E5D8] dark:border-neutral-800">
                    {activityLogs.map((log) => (
                      <div key={log.id} className="p-3 sm:px-4 flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {log.type === 'success' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          ) : (
                            <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                          )}
                          <span className="font-semibold text-[#1F2937] dark:text-neutral-200 truncate">
                            {log.text}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#6B7280] dark:text-[#A1A1AA] flex-shrink-0">
                          {log.meta}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Row: Two equal-width buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {/* Muted gray "Download Errors" button */}
                  <button
                    type="button"
                    onClick={handleDownloadErrors}
                    className="w-full py-2.5 px-4 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-[#1F2937] dark:text-neutral-200 text-xs font-bold transition flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Errors</span>
                  </button>

                  {/* Solid orange "Complete Upload" button */}
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={handleCompleteUpload}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold shadow-warm flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4 stroke-[2.5]" />
                        <span>Complete Upload</span>
                      </>
                    )}
                  </button>
                </div>

              </div>

            </div>

          </div>

          {/* ===================================================================
              RIGHT COLUMN — 2 Stacked Festival Cards (lg:col-span-6)
             =================================================================== */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* -----------------------------------------------------------------
                Card 1 — Festival Management (+ Add New Festival)
               ----------------------------------------------------------------- */}
            <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm overflow-hidden">
              
              {/* Solid orange header bar with calendar icon & white pill badge */}
              <div className="bg-[#F97316] text-white px-5 sm:px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
                    <Calendar className="w-4 h-4 text-white stroke-[2.5]" />
                  </div>
                  <h2 className="text-base font-extrabold tracking-tight text-white leading-tight">
                    Festival Management
                  </h2>
                </div>

                <span className="bg-white text-[#F97316] font-extrabold text-xs px-3 py-1 rounded-full shadow-xs">
                  {festivalsList.length} Festivals
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                
                {/* Bold sub-heading "+ Add New Festival" */}
                <h3 className="text-sm font-extrabold text-[#1F2937] dark:text-white uppercase tracking-wider">
                  + Add New Festival
                </h3>

                {/* Clean 2-column label-and-input form */}
                <form onSubmit={handleAddFestivalSubmit} className="space-y-4">
                  
                  {/* Row 1: Festival Name & Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-[#1F2937] dark:text-neutral-200 uppercase tracking-wider mb-1">
                        Festival Name <span className="text-[#F97316]">*</span>
                      </label>
                      <input
                        type="text"
                        value={festName}
                        onChange={(e) => setFestName(e.target.value)}
                        placeholder="e.g., Eid"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-700 text-xs font-medium text-[#1F2937] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#F97316]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1F2937] dark:text-neutral-200 uppercase tracking-wider mb-1">
                        Date <span className="text-[#F97316]">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={festDate}
                          onChange={(e) => setFestDate(e.target.value)}
                          placeholder="31 March 2026"
                          className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-700 text-xs font-medium text-[#1F2937] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#F97316]"
                        />
                        <Calendar className="w-3.5 h-3.5 text-[#F97316] absolute left-2.5 top-3" />
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Description */}
                  <div>
                    <label className="block text-xs font-bold text-[#1F2937] dark:text-neutral-200 uppercase tracking-wider mb-1">
                      Description
                    </label>
                    <input
                      type="text"
                      value={festDesc}
                      onChange={(e) => setFestDesc(e.target.value)}
                      placeholder="Sweet sevaiyan, biryani — add special recipe links"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-700 text-xs font-medium text-[#1F2937] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#F97316]"
                    />
                  </div>

                  {/* Row 3: Link Recipes (Multi-select) */}
                  <div>
                    <label className="block text-xs font-bold text-[#1F2937] dark:text-neutral-200 uppercase tracking-wider mb-1.5">
                      Link Recipes ({linkedRecipes.length} selected)
                    </label>

                    {/* Currently Selected Removable Pills */}
                    <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-700 min-h-[38px] mb-2">
                      {linkedRecipes.length > 0 ? (
                        linkedRecipes.map((rec) => (
                          <span
                            key={rec}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FCEEE3] text-[#C2410C] dark:bg-amber-950/60 dark:text-orange-300 text-xs font-bold shadow-2xs border border-[#F5DDD0] dark:border-amber-900/40"
                          >
                            <span>{rec}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveLinkedRecipe(rec)}
                              className="hover:text-red-600 transition"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-[#6B7280] italic px-1">
                          No recipes linked yet. Pick below or type:
                        </span>
                      )}
                    </div>

                    {/* Quick suggestion recipes to add */}
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="text-[#6B7280] font-semibold">Quick Link:</span>
                      {['Biryani', 'Sevaiyan', 'Kheer', 'Kaju Katli', 'Gujiya', 'Pulao', 'Dahi Bhalla'].map((sug) => (
                        <button
                          key={sug}
                          type="button"
                          onClick={() => handleAddLinkedRecipe(sug)}
                          disabled={linkedRecipes.includes(sug)}
                          className={`px-2 py-0.5 rounded-full border transition font-medium ${
                            linkedRecipes.includes(sug)
                              ? 'bg-neutral-200 text-neutral-400 border-transparent cursor-not-allowed dark:bg-neutral-800'
                              : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border-[#F3E5D8] dark:border-neutral-700 hover:border-[#F97316]'
                          }`}
                        >
                          + {sug}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Full-width solid orange submit button: "+ Add Festival" */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-2.5 px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold uppercase tracking-wider shadow-warm flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                      <span>+ Add Festival</span>
                    </button>
                  </div>

                </form>

              </div>

            </div>

            {/* -----------------------------------------------------------------
                Card 2 — Festival List
               ----------------------------------------------------------------- */}
            <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm overflow-hidden">
              
              {/* Solid orange header bar with calendar icon & white pill badge "Active" */}
              <div className="bg-[#F97316] text-white px-5 sm:px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
                    <Calendar className="w-4 h-4 text-white stroke-[2.5]" />
                  </div>
                  <h2 className="text-base font-extrabold tracking-tight text-white leading-tight">
                    Festival List
                  </h2>
                </div>

                <span className="bg-white text-[#F97316] font-extrabold text-xs px-3 py-1 rounded-full shadow-xs">
                  Active
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                
                {/* Vertical List of Active Festivals */}
                <div className="divide-y divide-[#F3E5D8] dark:divide-neutral-800 border border-[#F3E5D8] dark:border-neutral-800 rounded-xl overflow-hidden bg-[#FDF8F2] dark:bg-neutral-900/40">
                  {festivalsList.map((fest) => (
                    <div 
                      key={fest.id} 
                      className="p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:bg-white/60 dark:hover:bg-neutral-800/50 transition"
                    >
                      {/* Left: Colorful Festive Icon */}
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-800 flex items-center justify-center text-xl shadow-xs border border-[#F3E5D8] dark:border-neutral-700 flex-shrink-0">
                        {fest.icon}
                      </div>

                      {/* Center: Bold Festival Name + Date + Linked Recipes Summary */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-xs sm:text-sm font-bold text-[#1F2937] dark:text-white">
                            {fest.name}
                          </h4>
                          <span className="text-[11px] text-[#6B7280] dark:text-[#A1A1AA]">
                            • {fest.date}
                          </span>
                        </div>

                        <p className="text-[11px] text-[#6B7280] dark:text-[#A1A1AA] truncate mt-0.5">
                          <span className="font-semibold text-[#F97316]">{fest.recipesCount} recipes added</span> • {fest.dishes}
                        </p>
                      </div>

                      {/* Right: Soft-Green "Edit" Button */}
                      <button
                        type="button"
                        onClick={() => handleEditFestival(fest)}
                        className="px-3 py-1 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 dark:hover:bg-emerald-900/60 font-bold text-xs transition shadow-2xs cursor-pointer flex-shrink-0"
                      >
                        Edit
                      </button>
                    </div>
                  ))}
                </div>

                {/* Bottom Soft-Peach Info Strip with Lightbulb Icon */}
                <div className="p-3.5 rounded-xl bg-[#FCEEE3]/70 dark:bg-neutral-800/70 border border-[#F5DDD0] dark:border-neutral-700 flex items-center gap-2.5 text-xs text-[#7C2D12] dark:text-amber-200">
                  <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span className="font-medium leading-relaxed">
                    <strong>Tip:</strong> Linking recipes to a festival will feature them specially during that festival period.
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </main>

      {/* =====================================================================
          3. Single-Row Minimal Admin Footer
         ===================================================================== */}
      <footer className="mt-auto py-5 border-t border-[#F3E5D8] dark:border-[#2E2E2E] bg-white/70 dark:bg-[#161616]/70 text-center text-xs text-[#6B7280] dark:text-[#A1A1AA] font-medium">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="font-bold text-[#F97316]">Zaayka Admin Panel v2.1</span>
          <span>•</span>
          <button onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/users`)} className="hover:text-[#F97316] transition">User Management</button>
          <span>•</span>
          <button onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)} className="hover:text-[#F97316] transition">Help</button>
          <span>•</span>
          <button onClick={() => performZaaykaAdminLogout(onNavigate)} className="hover:text-[#F97316] transition">Logout</button>
          <span>•</span>
          <button onClick={() => onNavigate('/about')} className="hover:text-[#F97316] transition">Privacy</button>
          <span>•</span>
          <button onClick={() => onNavigate('/about')} className="hover:text-[#F97316] transition">Terms</button>
        </div>
      </footer>

    </div>
  );
}
