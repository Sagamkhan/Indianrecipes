# 🌶️ Zaayka (ज़ायका / ذائقہ) — Authentic Indian Culinary Platform & PWA

**Zaayka** is a production-ready, mobile-first Indian culinary web application and Progressive Web App (PWA) designed to celebrate the diverse, sacred, and rich flavors of traditional Indian cooking.

---

## 🌟 Key Features & Architecture

### 1. 🇮🇳 12 Indian Languages Translation System
Seamless real-time language switcher supporting 12 Indian languages:
- **हिन्दी (Hindi)**
- **English**
- **اردو (Urdu)** *(with automatic RTL layout support)*
- **मराठी (Marathi)**
- **ગુજરાતી (Gujarati)**
- **தமிழ் (Tamil)**
- **తెలుగు (Telugu)**
- **বাংলা (Bengali)**
- **ਪੰਜਾਬੀ (Punjabi)**
- **ಕನ್ನಡ (Kannada)**
- **മലയാളം (Malayalam)**
- **ଓଡ଼ିଆ (Odia)**

### 2. 🍲 Aaj Ki Recipe (Today's Featured Dish)
- Dynamic daily spotlight dish with prep time, difficulty, calorie count, and instant 1-tap "Start Cooking Mode" launch.

### 3. 🧺 Mere Ghar Me Jo Hai (What's in My Kitchen)
- Interactive ingredient-based pantry recipe finder.
- Category filters (Veggies, Dairy, Spices, Lentils, Grains).
- Live calculation of `% Match` with green tags for available ingredients and red tags for missing ingredients.

### 4. 👨‍🍳 Rasoi Mode (Distraction-Free Cooking Mode)
- Fullscreen high-contrast step cards designed for kitchen counters.
- Built-in interactive countdown timers with sound chime and confetti celebration.
- **Screen Wake Lock API (`navigator.wakeLock`)** to prevent the mobile screen from sleeping while cooking.
- Interactive ingredient checklist to tick off spices and items as you add them.

### 5. 🪔 Tyohar Calendar (Sacred Indian Festival Delicacies)
- Month-by-month culinary guide for major Indian festivals:
  - **Diwali** (Kaju Katli, Mithai, Chakli)
  - **Eid-ul-Fitr** (Hyderabadi Dum Biryani, Sheer Khurma)
  - **Holi** (Mawa Gujiya, Thandai)
  - **Ganesh Chaturthi** (Ukadiche Modak, Puran Poli)
  - **Navratri & Durga Puja** (Satvik Vrat recipes, Kolkata Rasgulla)
  - **Makar Sankranti & Pongal** (Chakkara Pongal, Til Ladoo)
  - **Onam** (Kerala Sadya, Vegetable Stew)

### 6. ❤️ Parivar Ki Pasand (Family Preferences & Meal Planner)
- Saved recipes & bookmarks.
- Individual family member dietary profiles (Jain/Satvik, Low Oil/Diabetic, Kids Friendly).
- 7-day interactive weekly meal schedule (Breakfast, Lunch, Dinner, Snack).

### 7. 🛡️ Protected Admin & Monetization Dashboard
- **Bulk Recipe Upload**: Supports uploading multiple recipes at once via CSV or JSON with instant schema validation and preview table.
- **Google AdSense & Monetization Controls**: Toggle banner slots (Header, In-Feed, Recipe Footer) and update Client ID dynamically.
- **Analytics Dashboard**: Metric cards and visual charts for active users, total recipe views, and top searched dishes.
- **User Management**: View users, toggle roles (User, Chef, Admin), and account moderation.

### 8. 🗄️ Supabase PostgreSQL Database & RLS
- Complete PostgreSQL schema located in `supabase/schema.sql`.
- Configured with Row Level Security (RLS) policies for users, chefs, and admins.
- Built-in local offline fallback so the app is immediately usable offline without blocking.

---

## 📱 How to Run on Android (AntiGem / Termux)

### Start Dev Server:
```bash
cd /data/user/0/ai.antigem/files/home/Recipe
pnpm dev
```
Open **`http://localhost:5173`** in Chrome on your phone.

### Install as Android App (PWA):
1. In Chrome, open `http://localhost:5173`
2. Tap the **"Install App"** prompt banner at the top, or tap Chrome menu (⋮) -> **"Install app"** / **"Add to Home screen"**.
3. Zaayka will now launch in standalone fullscreen app mode with offline caching!

### 📦 Native Android APK + Play Store AAB (Capacitor)

Ye project ab sirf PWA nahi — ek real Android app bhi hai (`in.zaayka.app`).

```bash
pnpm check:android     # Android toolchain verify
pnpm cap:sync          # web build + native assets sync
pnpm android:debug     # debug APK (phone testing)
pnpm android:release   # signed release APK + Play Store AAB
```

Ready outputs (after `pnpm android:release`):

```
release/zaayka-1.0.0-debug.apk     # direct install
release/zaayka-1.0.0-release.apk   # share / sideload
release/zaayka-1.0.0-release.aab   # Google Play Console upload
```

- 3D + physics + animations app ke andar bundled hain (offline bhi chalega)
- Native: splash, adaptive icons, status bar, hardware back, haptics, share sheet, App Links
- Cloud build: `.github/workflows/android-release.yml` (GitHub Actions se signed APK + AAB)

Puri guide: [`docs/android-play-store-hindi.md`](docs/android-play-store-hindi.md)
3D stack guide: [`docs/3d-setup-hindi.md`](docs/3d-setup-hindi.md)
