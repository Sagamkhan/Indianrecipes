import React, { useState, useMemo } from 'react';
import { 
  Flame, BookOpen, Users, Ban, Sparkles, Plus, Download, 
  Search, Filter, CheckCircle2, AlertCircle, Eye, X, 
  ArrowLeft, ArrowRight, Heart, Moon, Sun, ShieldCheck, 
  Clock, ChefHat, Utensils, AlertTriangle, Check, LogOut
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ADMIN_BASE_ROUTE, performZaaykaAdminLogout } from '../utils/adminAuth';
import { ZaaykaEmblem } from '../components/ZaaykaLogo';

// 5 Initial Seeded Users as per Prompt #14
const INITIAL_USERS = [
  {
    id: 'USR1001',
    initials: 'RS',
    name: 'Rahul Sharma',
    email: 'rahul.sharma23@gmail.com',
    familyPreference: 'Vegetarian',
    allergy: 'None',
    hasAllergy: false,
    dishesCooked: 45,
    lastLogin: 'Today, 10:32 AM',
    status: 'Active',
    phone: '+91 98765 43210',
    joined: 'Jan 15, 2025',
    recentDishes: ['Shahi Paneer Butter Masala', 'Veg Pulao', 'Dal Tadka']
  },
  {
    id: 'USR1002',
    initials: 'PV',
    name: 'Priya Verma',
    email: 'priya.verma88@gmail.com',
    familyPreference: 'Jain',
    allergy: 'Peanut & Dairy',
    hasAllergy: true,
    dishesCooked: 32,
    lastLogin: 'Oct 12, 2025, 06:15 PM',
    status: 'Active',
    phone: '+91 98112 23344',
    joined: 'Feb 20, 2025',
    recentDishes: ['Jain Kadhi Khichdi', 'No-Onion Matar Paneer', 'Fruit Chaat']
  },
  {
    id: 'USR1003',
    initials: 'AK',
    name: 'Amit Kumar',
    email: 'amit.kumar90@yahoo.com',
    familyPreference: 'Non-Veg',
    allergy: 'Shellfish',
    hasAllergy: true,
    dishesCooked: 78,
    lastLogin: 'Oct 11, 2025, 09:04 PM',
    status: 'Blocked',
    phone: '+91 97234 56789',
    joined: 'Nov 05, 2024',
    recentDishes: ['Hyderabadi Chicken Dum Biryani', 'Mutton Korma', 'Butter Chicken']
  },
  {
    id: 'USR1004',
    initials: 'SN',
    name: 'Sneha Nair',
    email: 'sneha.nair7@outlook.com',
    familyPreference: 'Vegetarian',
    allergy: 'Gluten',
    hasAllergy: true,
    dishesCooked: 21,
    lastLogin: 'Oct 13, 2025, 08:10 AM',
    status: 'Active',
    phone: '+91 99887 76655',
    joined: 'Mar 10, 2025',
    recentDishes: ['Rice Rawa Upma', 'Avial & Brown Rice', 'Palak Paneer']
  },
  {
    id: 'USR1005',
    initials: 'VK',
    name: 'Vikas Singh',
    email: 'vikas.singh45@gmail.com',
    familyPreference: 'Non-Veg',
    allergy: 'None',
    hasAllergy: false,
    dishesCooked: 63,
    lastLogin: 'Oct 10, 2025, 11:45 PM',
    status: 'Unblocked',
    phone: '+91 98450 12345',
    joined: 'Dec 18, 2024',
    recentDishes: ['Chicken Tikka Masala', 'Egg Curry', 'Jeera Rice']
  }
];

export default function AdminUsersPage({ onNavigate, darkMode, setDarkMode }) {
  const { user, logout } = useAuth();

  // Dynamic Today's Date
  const todayFormatted = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  }, []);

  const currentMonthName = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });
  }, []);

  // User State
  const [users, setUsers] = useState(INITIAL_USERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All'); // All, Active, Blocked, Unblocked
  const [preferenceFilter, setPreferenceFilter] = useState('All'); // All, Vegetarian, Jain, Non-Veg
  const [allergyFilter, setAllergyFilter] = useState('All'); // All, None, Has Allergy
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  // Modals state
  const [viewingUser, setViewingUser] = useState(null);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Add User Form State
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPreference, setNewUserPreference] = useState('Vegetarian');
  const [newUserAllergy, setNewUserAllergy] = useState('None');
  const [newUserDishes, setNewUserDishes] = useState('10');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  // Block / Unblock Toggle Handler
  const handleToggleBlock = (userId) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const isBlocked = u.status === 'Blocked';
        const nextStatus = isBlocked ? 'Unblocked' : 'Blocked';
        showToast(`User ${u.name} has been ${nextStatus.toLowerCase()}.`);
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  // Dynamic KPI Calculations based on user state
  const kpiData = useMemo(() => {
    const total = 12458;
    const blockedCount = 124 + users.filter(u => u.status === 'Blocked').length - 1; // base 124
    const activeCount = 11892 - (blockedCount - 124);
    const activePercent = ((activeCount / total) * 100).toFixed(1);
    const blockedPercent = ((blockedCount / total) * 100).toFixed(1);

    return {
      totalUsers: total.toLocaleString(),
      activeUsers: activeCount.toLocaleString(),
      activePercent,
      blockedUsers: blockedCount.toString(),
      blockedPercent,
      newThisMonth: '326'
    };
  }, [users]);

  // Filtered Users List
  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchSearch = 
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (u.phone && u.phone.includes(searchTerm));

      const matchStatus = 
        statusFilter === 'All' || u.status.toLowerCase() === statusFilter.toLowerCase();

      const matchPref = 
        preferenceFilter === 'All' || u.familyPreference.toLowerCase() === preferenceFilter.toLowerCase();

      const matchAllergy = 
        allergyFilter === 'All' ? true :
        allergyFilter === 'None' ? !u.hasAllergy :
        u.hasAllergy;

      return matchSearch && matchStatus && matchPref && matchAllergy;
    });
  }, [users, searchTerm, statusFilter, preferenceFilter, allergyFilter]);

  // Export CSV Handler
  const handleExportCSV = () => {
    const headers = "ID,Name,Email,Family_Preference,Allergy_Data,Cooking_History,Last_Login,Status\n";
    const rows = filteredUsers.map(u => 
      `"${u.id}","${u.name}","${u.email}","${u.familyPreference}","${u.allergy}","${u.dishesCooked} dishes","${u.lastLogin}","${u.status}"`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'zaayka_users_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Export complete: zaayka_users_export.csv downloaded.');
  };

  // Add User Form Submission
  const handleAddUserSubmit = (e) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) {
      showToast('Name and Email are required.');
      return;
    }

    const initials = newUserName
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'U';

    const newUserObj = {
      id: 'USR' + (1000 + users.length + 1),
      initials,
      name: newUserName.trim(),
      email: newUserEmail.trim(),
      familyPreference: newUserPreference,
      allergy: newUserAllergy.trim() || 'None',
      hasAllergy: newUserAllergy.trim() && newUserAllergy.toLowerCase() !== 'none',
      dishesCooked: parseInt(newUserDishes, 10) || 0,
      lastLogin: 'Just now',
      status: 'Active',
      phone: '+91 98000 11223',
      joined: todayFormatted,
      recentDishes: ['Butter Chicken', 'Biryani']
    };

    setUsers(prev => [newUserObj, ...prev]);
    showToast(`User ${newUserObj.name} added successfully!`);
    setShowAddUserModal(false);
    setNewUserName('');
    setNewUserEmail('');
    setNewUserAllergy('None');
  };

  return (
    <div className="min-h-screen bg-brand-bg dark:bg-brand-darkBg text-brand-charcoal dark:text-neutral-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* =====================================================================
          1. Dedicated Top Admin Navigation Bar
         ===================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#161616]/95 backdrop-blur-md border-b border-[#F3E5D8] dark:border-[#2E2E2E] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 gap-3">
            
            {/* Left: "Zaayka" logo + orange "ADMIN PANEL" pill badge */}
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

            {/* Center Navigation Tabs: User Management is ACTIVE in solid orange */}
            <nav className="hidden xl:flex items-center gap-1.5 text-xs font-bold py-1 overflow-x-auto">
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
                className="px-3.5 py-1.5 rounded-full text-neutral-600 dark:text-[#A1A1AA] hover:text-[#F97316] hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] transition"
              >
                Dashboard
              </button>
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/recipes/new`)}
                className="px-3.5 py-1.5 rounded-full text-neutral-600 dark:text-[#A1A1AA] hover:text-[#F97316] hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] transition"
              >
                Recipe Management
              </button>
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/users`)}
                className="px-3.5 py-1.5 rounded-full bg-[#F97316] text-white shadow-xs"
              >
                User Management
              </button>
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/bulk-upload`)}
                className="px-3.5 py-1.5 rounded-full text-neutral-600 dark:text-[#A1A1AA] hover:text-[#F97316] hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] transition"
              >
                Festival Management
              </button>
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
                className="px-3.5 py-1.5 rounded-full text-neutral-600 dark:text-[#A1A1AA] hover:text-[#F97316] hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] transition"
              >
                Ad Center
              </button>
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/dashboard`)}
                className="px-3.5 py-1.5 rounded-full text-neutral-600 dark:text-[#A1A1AA] hover:text-[#F97316] hover:bg-[#FCEEE3] dark:hover:bg-[#2E2E2E] transition"
              >
                Settings
              </button>
            </nav>

            {/* Right Controls: Search, Heart, User Avatar, + Add New Recipe, Logout */}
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

              {/* Solid Orange Primary CTA: "+ Add New Recipe" */}
              <button
                onClick={() => onNavigate(`${ADMIN_BASE_ROUTE}/recipes/new`)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold shadow-warm hover:shadow-warm-hover transition transform active:scale-95 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>+ Add New Recipe</span>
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
              Back to Dashboard
            </button>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] dark:text-white tracking-tight">
            User Management • Zaayka Admin
          </h1>

          <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#A1A1AA] font-medium">
            User, Family Preferences & Allergy Data Management • Today: {todayFormatted}
          </p>
        </div>

        {/* Global Toast Notice */}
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
            2. Top Row — 4 User KPI Metric Cards (4-Column Responsive Grid)
           ===================================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          {/* Card 1: Total Users Card */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] p-5 border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-3 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-[#6B7280] dark:text-[#A1A1AA] uppercase tracking-wider block">
                  Total Users
                </span>
                <span className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight block mt-1">
                  {kpiData.totalUsers}
                </span>
                <span className="text-[11px] text-[#6B7280] dark:text-[#A1A1AA] font-medium block mt-0.5">
                  Active: {kpiData.activeUsers} • {kpiData.activePercent}%
                </span>
              </div>
              
              <div className="w-10 h-10 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 text-[#F97316] flex items-center justify-center shadow-xs">
                <BookOpen className="w-5 h-5 stroke-[2.5]" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="w-full h-1.5 bg-[#FCEEE3] dark:bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-[#F97316] rounded-full" style={{ width: `${kpiData.activePercent}%` }} />
              </div>
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <span>↑ 87 new users today</span>
              </span>
            </div>
          </div>

          {/* Card 2: Active Users Card */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] p-5 border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-3 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-[#6B7280] dark:text-[#A1A1AA] uppercase tracking-wider block">
                  Active Users
                </span>
                <span className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight block mt-1">
                  {kpiData.activeUsers}
                </span>
                <span className="text-[11px] text-[#6B7280] dark:text-[#A1A1AA] font-medium block mt-0.5">
                  Active in the last 7 days
                </span>
              </div>
              
              <div className="w-10 h-10 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 text-[#F97316] flex items-center justify-center shadow-xs">
                <Users className="w-5 h-5 stroke-[2.5]" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="w-full h-1.5 bg-[#FCEEE3] dark:bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-[#F97316] rounded-full w-[72%]" />
              </div>
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <span>↑ 5.2% this week</span>
              </span>
            </div>
          </div>

          {/* Card 3: Blocked Users Card */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] p-5 border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-3 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-[#6B7280] dark:text-[#A1A1AA] uppercase tracking-wider block">
                  Blocked Users
                </span>
                <span className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight block mt-1">
                  {kpiData.blockedUsers}
                </span>
                <span className="text-[11px] text-[#6B7280] dark:text-[#A1A1AA] font-medium block mt-0.5">
                  {kpiData.blockedPercent}% of total users
                </span>
              </div>
              
              <div className="w-10 h-10 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 text-[#F97316] flex items-center justify-center shadow-xs">
                <Ban className="w-5 h-5 stroke-[2.5]" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="w-full h-1.5 bg-[#FCEEE3] dark:bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full" style={{ width: `${Math.max(5, parseFloat(kpiData.blockedPercent) * 10)}%` }} />
              </div>
              <span className="text-[11px] font-bold text-rose-500 dark:text-rose-400 flex items-center gap-1">
                <span>▼ 12 from last month</span>
              </span>
            </div>
          </div>

          {/* Card 4: New This Month Card */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] p-5 border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-3 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-[#6B7280] dark:text-[#A1A1AA] uppercase tracking-wider block">
                  New This Month
                </span>
                <span className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight block mt-1">
                  {kpiData.newThisMonth}
                </span>
                <span className="text-[11px] text-[#6B7280] dark:text-[#A1A1AA] font-medium block mt-0.5">
                  {currentMonthName}
                </span>
              </div>
              
              <div className="w-10 h-10 rounded-xl bg-[#FCEEE3] dark:bg-amber-950/40 text-[#F97316] flex items-center justify-center shadow-xs">
                <Sparkles className="w-5 h-5 stroke-[2.5]" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="w-full h-1.5 bg-[#FCEEE3] dark:bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-[#F97316] rounded-full w-[65%]" />
              </div>
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <span>↑ 41 from last month</span>
              </span>
            </div>
          </div>

        </div>

        {/* =====================================================================
            3. Main Card — User List & Management Table
           ===================================================================== */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-[16px] border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm overflow-hidden space-y-4">
          
          {/* Card Header: Solid vibrant orange bar with a pencil icon & white pill badge */}
          <div className="bg-[#F97316] text-white px-5 sm:px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-xs">
                <Users className="w-4 h-4 text-white stroke-[2.5]" />
              </div>
              <h2 className="text-base font-extrabold tracking-tight text-white leading-tight">
                User List • User Management
              </h2>
            </div>

            <span className="bg-white text-[#F97316] font-extrabold text-xs px-3 py-1 rounded-full shadow-xs">
              12,458 users
            </span>
          </div>

          <div className="p-5 sm:p-6 space-y-4">
            
            {/* Toolbar Row (Actions, Search & Filter) */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              
              {/* Left Buttons: + Add User & Export CSV */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(true)}
                  className="px-4 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold shadow-warm flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>+ Add User</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportCSV}
                  className="px-4 py-2 rounded-xl border border-[#F5DDD0] dark:border-[#2E2E2E] bg-[#FCEEE3] dark:bg-amber-950/30 text-[#7C2D12] dark:text-amber-200 text-xs font-bold hover:bg-[#F97316] hover:text-white transition flex items-center gap-1.5 shadow-2xs active:scale-95 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Export CSV</span>
                </button>
              </div>

              {/* Right: Rounded Search Input & Filter Button */}
              <div className="flex items-center gap-2 relative">
                <div className="relative flex-1 sm:w-80">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search users... (by name, email, or phone)"
                    className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-700 text-xs text-[#1F2937] dark:text-white placeholder-[#6B7280] focus:outline-none focus:ring-1 focus:ring-[#F97316]"
                  />
                  <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-2.5" />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute right-2.5 top-2.5 text-neutral-400 hover:text-neutral-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Filter Button */}
                <button
                  type="button"
                  onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                    statusFilter !== 'All' || preferenceFilter !== 'All' || allergyFilter !== 'All'
                      ? 'bg-[#F97316] text-white border-[#F97316]'
                      : 'border-[#F3E5D8] dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:border-[#F97316]'
                  }`}
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span>Filter</span>
                </button>

                {/* Filter Popover Dropdown */}
                {showFilterDropdown && (
                  <div className="absolute right-0 top-11 z-30 w-72 p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-700 shadow-2xl space-y-3 animate-fade-up">
                    <div className="flex items-center justify-between pb-2 border-b border-neutral-100 dark:border-neutral-800">
                      <span className="text-xs font-bold text-[#1F2937] dark:text-white uppercase tracking-wider">
                        Filter Users
                      </span>
                      <button
                        onClick={() => {
                          setStatusFilter('All');
                          setPreferenceFilter('All');
                          setAllergyFilter('All');
                        }}
                        className="text-[10px] text-[#F97316] font-bold hover:underline"
                      >
                        Reset All
                      </button>
                    </div>

                    {/* Status */}
                    <div>
                      <label className="text-[11px] font-bold text-[#6B7280] dark:text-[#A1A1AA] block mb-1">
                        Status:
                      </label>
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full p-1.5 rounded-lg border border-[#F3E5D8] dark:border-neutral-700 text-xs bg-transparent dark:bg-neutral-800 text-[#1F2937] dark:text-white"
                      >
                        <option value="All">All Statuses</option>
                        <option value="Active">Active</option>
                        <option value="Blocked">Blocked</option>
                        <option value="Unblocked">Unblocked</option>
                      </select>
                    </div>

                    {/* Preference */}
                    <div>
                      <label className="text-[11px] font-bold text-[#6B7280] dark:text-[#A1A1AA] block mb-1">
                        Family Preference:
                      </label>
                      <select
                        value={preferenceFilter}
                        onChange={(e) => setPreferenceFilter(e.target.value)}
                        className="w-full p-1.5 rounded-lg border border-[#F3E5D8] dark:border-neutral-700 text-xs bg-transparent dark:bg-neutral-800 text-[#1F2937] dark:text-white"
                      >
                        <option value="All">All Preferences</option>
                        <option value="Vegetarian">Vegetarian</option>
                        <option value="Jain">Jain</option>
                        <option value="Non-Veg">Non-Veg</option>
                      </select>
                    </div>

                    {/* Allergy */}
                    <div>
                      <label className="text-[11px] font-bold text-[#6B7280] dark:text-[#A1A1AA] block mb-1">
                        Allergy Data:
                      </label>
                      <select
                        value={allergyFilter}
                        onChange={(e) => setAllergyFilter(e.target.value)}
                        className="w-full p-1.5 rounded-lg border border-[#F3E5D8] dark:border-neutral-700 text-xs bg-transparent dark:bg-neutral-800 text-[#1F2937] dark:text-white"
                      >
                        <option value="All">All Users</option>
                        <option value="None">No Allergies (None)</option>
                        <option value="Has Allergy">Has Allergies</option>
                      </select>
                    </div>

                    <button
                      onClick={() => setShowFilterDropdown(false)}
                      className="w-full py-1.5 rounded-lg bg-[#F97316] text-white text-xs font-bold"
                    >
                      Apply Filters
                    </button>
                  </div>
                )}
              </div>

            </div>

            {/* Responsive Data Table */}
            <div className="overflow-x-auto rounded-xl border border-[#F3E5D8] dark:border-neutral-800">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FDF8F2] dark:bg-neutral-900/60 border-b border-[#F3E5D8] dark:border-neutral-800 text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280] dark:text-[#A1A1AA]">
                    <th className="p-3.5">User</th>
                    <th className="p-3.5">Email</th>
                    <th className="p-3.5">Family Preference</th>
                    <th className="p-3.5">Allergy Data</th>
                    <th className="p-3.5">Cooking History</th>
                    <th className="p-3.5">Last Login</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F3E5D8] dark:divide-neutral-800 text-xs">
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((u) => {
                      const isBlocked = u.status === 'Blocked';

                      return (
                        <tr 
                          key={u.id}
                          className="hover:bg-[#FDF8F2]/60 dark:hover:bg-neutral-800/40 transition"
                        >
                          {/* 1. User: Circular orange initials avatar + bold Name + muted ID */}
                          <td className="p-3.5">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-[#F97316] text-white font-bold text-xs flex items-center justify-center flex-shrink-0 shadow-xs">
                                {u.initials}
                              </div>
                              <div className="min-w-0">
                                <span className="font-bold text-[#1F2937] dark:text-white block truncate">
                                  {u.name}
                                </span>
                                <span className="text-[10px] text-[#6B7280] dark:text-[#A1A1AA] font-mono block">
                                  ID: {u.id}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* 2. Email */}
                          <td className="p-3.5 text-neutral-600 dark:text-neutral-300 font-medium">
                            {u.email}
                          </td>

                          {/* 3. Family Preference: Soft gray pill badge */}
                          <td className="p-3.5">
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-bold text-[11px] border border-neutral-200 dark:border-neutral-700">
                              {u.familyPreference}
                            </span>
                          </td>

                          {/* 4. Allergy Data: Soft green "None" or soft red/coral alert pill */}
                          <td className="p-3.5">
                            {u.hasAllergy ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 font-bold text-[11px] border border-rose-200 dark:border-rose-900/40">
                                <AlertTriangle className="w-3 h-3 text-rose-500" />
                                <span>{u.allergy}</span>
                              </span>
                            ) : (
                              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold text-[11px]">
                                None
                              </span>
                            )}
                          </td>

                          {/* 5. Cooking History */}
                          <td className="p-3.5 font-bold text-[#1F2937] dark:text-neutral-200">
                            {u.dishesCooked} dishes
                          </td>

                          {/* 6. Last Login */}
                          <td className="p-3.5 text-neutral-500 dark:text-[#A1A1AA] font-medium text-[11px]">
                            {u.lastLogin}
                          </td>

                          {/* 7. Status */}
                          <td className="p-3.5">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase tracking-wider ${
                              u.status === 'Active'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                                : u.status === 'Blocked'
                                ? 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-400'
                                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                            }`}>
                              {u.status}
                            </span>
                          </td>

                          {/* 8. Actions: "Block" / "Unblock" toggle + "View" profile button */}
                          <td className="p-3.5 text-right">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-amber-950/40 border border-[#F5DDD0] dark:border-amber-900/40 text-[11px] font-bold text-[#EA580C] dark:text-orange-300 shadow-2xs">
                              <button
                                onClick={() => handleToggleBlock(u.id)}
                                className={`hover:underline cursor-pointer ${
                                  isBlocked ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-600 dark:text-neutral-400 hover:text-rose-600'
                                }`}
                              >
                                {isBlocked ? 'Unblock' : 'Block'}
                              </button>
                              <span className="text-[#C2410C]/40 dark:text-amber-700">•</span>
                              <button
                                onClick={() => setViewingUser(u)}
                                className="hover:underline cursor-pointer"
                              >
                                View
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-xs text-neutral-500">
                        No users match the search and filter criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-[#6B7280] dark:text-[#A1A1AA]">
              {/* Left text */}
              <div>
                Showing 5 of 12,458 • Page 1 of 2492
              </div>

              {/* Right Pagination Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled
                  className="px-3 py-1.5 rounded-lg border border-[#F3E5D8] dark:border-neutral-700 text-neutral-400 cursor-not-allowed text-xs font-bold"
                >
                  &lt; Previous
                </button>

                <button
                  type="button"
                  className="w-8 h-8 rounded-lg bg-[#F97316] text-white font-bold text-xs flex items-center justify-center shadow-xs"
                >
                  1
                </button>

                <button
                  type="button"
                  onClick={() => showToast('Navigating to Page 2...')}
                  className="w-8 h-8 rounded-lg hover:bg-[#FCEEE3] dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-bold text-xs flex items-center justify-center transition"
                >
                  2
                </button>

                <button
                  type="button"
                  onClick={() => showToast('Navigating to Page 3...')}
                  className="w-8 h-8 rounded-lg hover:bg-[#FCEEE3] dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-bold text-xs flex items-center justify-center transition"
                >
                  3
                </button>

                <span className="px-1 text-neutral-400">...</span>

                <button
                  type="button"
                  onClick={() => showToast('Navigating to Page 2492...')}
                  className="px-2 h-8 rounded-lg hover:bg-[#FCEEE3] dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-bold text-xs flex items-center justify-center transition"
                >
                  2492
                </button>

                <button
                  type="button"
                  onClick={() => showToast('Navigating to Next Page...')}
                  className="px-3.5 py-1.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs flex items-center gap-1 shadow-xs transition active:scale-95 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* =====================================================================
          View User Profile Modal
         ===================================================================== */}
      {viewingUser && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl max-w-lg w-full border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-2xl p-6 space-y-5 animate-fade-up">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#F3E5D8] dark:border-neutral-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F97316] text-white font-black text-sm flex items-center justify-center shadow-xs">
                  {viewingUser.initials}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#1F2937] dark:text-white">
                    {viewingUser.name}
                  </h3>
                  <span className="text-xs text-[#6B7280] dark:text-[#A1A1AA] font-mono">
                    ID: {viewingUser.id} • {viewingUser.email}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setViewingUser(null)}
                className="text-neutral-400 hover:text-neutral-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Body */}
            <div className="space-y-4 text-xs">
              
              {/* Status & Preference Strip */}
              <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800">
                <div>
                  <span className="text-[#6B7280] block font-semibold mb-0.5">Family Preference</span>
                  <span className="font-bold text-[#1F2937] dark:text-white text-sm">
                    {viewingUser.familyPreference}
                  </span>
                </div>
                <div>
                  <span className="text-[#6B7280] block font-semibold mb-0.5">Account Status</span>
                  <span className={`font-bold text-sm ${viewingUser.status === 'Blocked' ? 'text-rose-500' : 'text-emerald-600'}`}>
                    {viewingUser.status}
                  </span>
                </div>
              </div>

              {/* Allergy Information */}
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40">
                <span className="text-[#92400E] dark:text-amber-300 font-bold block mb-1">
                  ⚠️ Allergy & Dietary Restrictions
                </span>
                <p className="text-neutral-700 dark:text-neutral-300 font-medium">
                  {viewingUser.hasAllergy ? viewingUser.allergy : 'No known allergies reported.'}
                </p>
              </div>

              {/* Recent Cooking History */}
              <div>
                <span className="font-bold text-[#1F2937] dark:text-white uppercase tracking-wider block mb-2">
                  Recent Cooking Activity ({viewingUser.dishesCooked} total dishes)
                </span>
                <div className="space-y-2">
                  {viewingUser.recentDishes?.map((dish, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
                      <ChefHat className="w-3.5 h-3.5 text-[#F97316]" />
                      <span className="font-semibold text-neutral-800 dark:text-neutral-200">{dish}</span>
                      <span className="ml-auto text-[11px] text-emerald-600 font-bold">✓ Cooked</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact & Meta */}
              <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 flex justify-between text-[#6B7280]">
                <span>Joined: {viewingUser.joined}</span>
                <span>Last login: {viewingUser.lastLogin}</span>
              </div>

            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  handleToggleBlock(viewingUser.id);
                  setViewingUser(prev => ({
                    ...prev,
                    status: prev.status === 'Blocked' ? 'Unblocked' : 'Blocked'
                  }));
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  viewingUser.status === 'Blocked'
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-rose-500 text-white hover:bg-rose-600'
                }`}
              >
                {viewingUser.status === 'Blocked' ? 'Unblock User' : 'Block User'}
              </button>

              <button
                type="button"
                onClick={() => setViewingUser(null)}
                className="px-5 py-2 rounded-xl bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-bold"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* =====================================================================
          Add User Modal
         ===================================================================== */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl max-w-md w-full border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-2xl p-6 space-y-4 animate-fade-up">
            
            <div className="flex items-center justify-between border-b border-[#F3E5D8] dark:border-neutral-800 pb-3">
              <h3 className="text-base font-extrabold text-[#1F2937] dark:text-white">
                + Add New User
              </h3>
              <button onClick={() => setShowAddUserModal(false)} className="text-neutral-400 hover:text-neutral-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddUserSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-[#1F2937] dark:text-neutral-200 uppercase tracking-wider mb-1">
                  Full Name <span className="text-[#F97316]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="e.g. Meera Patel"
                  className="w-full px-3 py-2 rounded-xl border border-[#F3E5D8] dark:border-neutral-700 bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-[#1F2937] dark:text-neutral-200 uppercase tracking-wider mb-1">
                  Email Address <span className="text-[#F97316]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="meera.patel@gmail.com"
                  className="w-full px-3 py-2 rounded-xl border border-[#F3E5D8] dark:border-neutral-700 bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#1F2937] dark:text-neutral-200 uppercase tracking-wider mb-1">
                    Family Preference
                  </label>
                  <select
                    value={newUserPreference}
                    onChange={(e) => setNewUserPreference(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl border border-[#F3E5D8] dark:border-neutral-700 bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white"
                  >
                    <option value="Vegetarian">Vegetarian</option>
                    <option value="Jain">Jain</option>
                    <option value="Non-Veg">Non-Veg</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#1F2937] dark:text-neutral-200 uppercase tracking-wider mb-1">
                    Dishes Cooked
                  </label>
                  <input
                    type="number"
                    value={newUserDishes}
                    onChange={(e) => setNewUserDishes(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#F3E5D8] dark:border-neutral-700 bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#1F2937] dark:text-neutral-200 uppercase tracking-wider mb-1">
                  Allergy Data
                </label>
                <input
                  type="text"
                  value={newUserAllergy}
                  onChange={(e) => setNewUserAllergy(e.target.value)}
                  placeholder="e.g. Peanuts, Gluten or None"
                  className="w-full px-3 py-2 rounded-xl border border-[#F3E5D8] dark:border-neutral-700 bg-[#FDF8F2] dark:bg-neutral-900 text-neutral-800 dark:text-white"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-300 text-neutral-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#F97316] text-white font-bold"
                >
                  Add User
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* =====================================================================
          4. Single-Row Minimal Admin Footer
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
