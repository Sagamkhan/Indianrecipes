# Zaayka — Android APK + AAB + Google Play Store (हिंदी गाइड)

Ye project **Capacitor 9** par Android app ke roop me puri tarah set up hai.
Ek hi codebase se teen cheezein banti hain:

| Output | File | Kaam |
| --- | --- | --- |
| Debug APK | `android/app/build/outputs/apk/debug/app-debug.apk` | Phone me direct install / testing |
| Release APK | `android/app/build/outputs/apk/release/app-release.apk` | Direct share / sideload |
| Release AAB | `android/app/build/outputs/bundle/release/app-release.aab` | **Google Play Store upload** |

Build ke baad ready copies yahan bhi rakhi jaati hain:

```
release/zaayka-1.0.0-debug.apk
release/zaayka-1.0.0-release.apk
release/zaayka-1.0.0-release.aab
```

> Play Store par **AAB** upload hota hai, APK nahi. APK testing/share ke liye hai.

---

## 1. Kya-kya set up hai

- App ID: **`in.zaayka.app`**
- App name: **Zaayka**
- Min Android: **8.0 (API 26)**
- Compile / Target SDK: **36 (Android 16)**
- Version: `versionCode 1`, `versionName 1.0.0`
- 3D (three.js / R3F / postprocessing), Lenis smooth scroll, GSAP reveals — sab app ke andar bundle hote hain
- Offline web assets APK ke andar hi hain (`dist/` → `android/app/src/main/assets/public`)
- Native features:
  - Splash screen + launcher icons (adaptive icons)
  - Status bar colour app theme ke saath match
  - Hardware back button (page back → app minimize)
  - Haptics on 3D spice buttons
  - Native share sheet (`@capacitor/share`)
  - Deep links: `https://zaayka.in/...` app me khulne ke liye
  - Service worker native app me band (taaki stale cache na aaye)
  - **AdSense app ke andar band** — Google AdSense WebView/apps me allowed nahi hai, isliye native shell ad-free hai (Play "No ads" declaration sach rahega). Website par ads waise hi chalte rahenge.
- Release signing (upload key) ready: `android/keystore/`

---

## 2. Local build commands

```bash
# Toolchain check (SDK, keystore, manifest, outputs)
pnpm check:android

# Debug APK (fastest, Play-signed nahi hota)
pnpm android:debug

# Release APK + AAB (upload key se signed)
pnpm android:release

# Sirf ready binaries ko ./release/ me copy karna
pnpm android:collect
```

> Termux / arm64 par Android SDK ka `aapt2` x86_64 hota hai. Is device par
> `~/.gradle/gradle.properties` me `android.aapt2FromMavenOverride` set hai.
> Ye setting repo ke bahar hai, isliye GitHub Actions / normal Linux build
> standard aapt2 hi use karta hai.

Build ke baad:

```bash
ls -lh android/app/build/outputs/apk/debug/
ls -lh android/app/build/outputs/apk/release/
ls -lh android/app/build/outputs/bundle/release/
```

Phone me install (USB debugging on):

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 3. Signing key — sabse important

Upload key yahan hai:

```
android/keystore/upload-keystore.jks
android/keystore/keystore.properties
```

- Ye folder `.gitignore` me hai — GitHub par kabhi nahi jayega.
- **Is folder ka backup rakho** (Google Drive private / pen drive / password manager).
- Password `android/keystore/keystore.properties` me hai.
- Key alias: `zaayka-upload`
- SHA-256 (upload key):
  `4E:3E:37:60:49:C0:78:FD:E4:56:37:05:F6:F9:C3:0D:E7:1C:25:CF:22:30:E1:D1:B4:22:96:3D:8A:43:D1:D8`

Key dubara generate karne ke liye (sirf tab jab purani kho jaye):

```bash
keytool -genkeypair -v \
  -keystore android/keystore/upload-keystore.jks \
  -storetype PKCS12 -alias zaayka-upload \
  -keyalg RSA -keysize 2048 -validity 10000
```

> Pehli baar Play Console par AAB upload karne ke baad Google **Play App Signing** enable karta hai.
> Uske baad app signing certificate ki SHA-256 fingerprint Play Console → App integrity se milegi.
> Wahi fingerprint `public/.well-known/assetlinks.json` me add karni hai (neeche dekho).

---

## 4. GitHub Actions se APK + AAB (recommended)

Workflow file: `.github/workflows/android-release.yml`

GitHub repo → Settings → Secrets and variables → Actions me ye 4 secrets add karo:

| Secret | Value |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | `base64 -w0 android/keystore/upload-keystore.jks` ka output |
| `ANDROID_KEYSTORE_PASSWORD` | keystore.properties ka `storePassword` |
| `ANDROID_KEY_ALIAS` | `zaayka-upload` |
| `ANDROID_KEY_PASSWORD` | keystore.properties ka `keyPassword` |

Base64 banane ke liye:

```bash
base64 -w0 android/keystore/upload-keystore.jks
```

Phir GitHub → Actions → **Android APK + AAB** → Run workflow.
Build ke baad `zaayka-android` artifact me APK + AAB mil jayenge.
Agar tag `android-v1.0.0` push karoge to files GitHub Release me bhi attach ho jayengi.

> Secrets na hone par workflow sirf **debug APK** banata hai (unsigned release nahi).

---

## 5. Play Console par upload (step-by-step)

1. [Play Console](https://play.google.com/console) me developer account banao (one-time $25).
2. **Create app**:
   - App name: `Zaayka — Authentic Indian Recipes`
   - Default language: English (Hindi baad me add kar sakte ho)
   - App / Game: **App**
   - Free / Paid: **Free**
3. **Testing → Internal testing → Create new release**
   - Upload `app-release.aab`
   - Release notes likho
   - Testers add karo (apna Gmail) → rollout
4. Internal test pass hone par **Production → Create new release** se same AAB promote karo.

Play Console me ye sections complete karne honge:

- **App content**
  - Privacy policy: `https://www.zaayka.in/privacy-policy`
  - Ads: **No ads** — AdSense native app me deliberately off hai
  - Content rating questionnaire
  - Target audience (13+ / 18+ jo apply ho)
  - Data safety form (neeche answers)
  - Government apps: No
  - Financial features: No
- **Store listing**
  - Short description (80 chars max)
  - Full description (4000 chars max)
  - App icon 512×512 → `store/play-icon-512.png` ready hai
  - Feature graphic 1024×500 → `store/feature-graphic-1024x500.png` ready hai
  - **Phone screenshots 2–8** — ye abhi banane honge (real device/emulator se)
  - Category: Food & Drink
- **App integrity**
  - Play App Signing: Google managed (recommended)
  - App Links: domain verify karne ke liye `assetlinks.json` deploy karo

### Ready-to-paste store listing copy

**Short description (73 chars):**

```
Authentic Indian recipes, 3D spice kitchen & smart cooking mode
```

**Full description:**

```
Zaayka brings real Indian home cooking to your phone — 87+ tested recipes with
step-by-step instructions, exact timings, and a beautiful 3D spice kitchen.

WHAT'S INSIDE
• 87+ authentic recipes — North Indian, South Indian, Bengali, Gujarati, Punjabi,
  Hyderabadi and more
• Interactive 3D spice bowl — rotate, switch spice palettes, add tadka
• Smart Cooking Mode — big screen-friendly steps, timers and progress
• Hindi + English — switch language anytime
• Fridge Finder — jo saman ghar me hai usse recipe dhundo
• Festival calendar — Raksha Bandhan, Diwali, Holi, Eid ke special dishes
• Offline access — recipes app ke andar save rehte hain
• Favorites, shopping list, cooking history and helpful guides

MADE FOR REAL KITCHENS
• Exact ingredient quantities and serving sizes
• Prep and cook time for every step
• Nutrition info, tips and common mistakes
• Clean, ad-free experience inside the app

Zaayka is built for people who love ghar ka khana — simple, honest and full of
swaad. Naye recipes regularly add hote hain.

Website: https://www.zaayka.in
Privacy: https://www.zaayka.in/privacy-policy
Contact: https://www.zaayka.in/contact
```

**Screenshots (2–8) — ye suggest kiye gaye shots hain:**

1. Home page with 3D spice bowl (spice palette open)
2. Recipe detail — Hyderabadi Dum Biryani
3. Cooking Mode step screen with timer
4. Recipe list / categories (grid)
5. Fridge Finder result
6. Festival calendar
7. Hindi language view
8. Favorites / shopping list

> Emulator/phone se 1080×1920 (ya 1080×2400) portrait screenshots lo.
> Play Console minimum 2 screenshots maangta hai; 6–8 best rehte hain.
> Status bar clean rakho (time 9:41 style), Hindi + English dono screenshots mix karo.

### Data safety (suggested answers)

| Question | Answer |
| --- | --- |
| Data collected | Email (agar login), name (profile), app activity (favorites) |
| Data shared | No (Supabase/backend ke alawa third-party ad broker nahi) |
| Encrypted in transit | Yes (HTTPS) |
| Users can request deletion | Yes (privacy policy me contact) |
| Ads | No third-party ads in app |

Apne actual backend ke hisaab se exact answers confirm karna.

---

## 6. App Links (zaayka.in → app)

`public/.well-known/assetlinks.json` me upload key ki SHA-256 hai.
Play App Signing enable hone ke baad:

1. Play Console → **App integrity → App signing key certificate** se SHA-256 copy karo.
2. `public/.well-known/assetlinks.json` ke array me wo fingerprint add karo.
3. `pnpm build` chalao aur `dist/.well-known/assetlinks.json` deploy karo.
4. Verify: `https://www.zaayka.in/.well-known/assetlinks.json` browser me khulna chahiye.
5. Phone par: Settings → Apps → Zaayka → Open by default → supported links verify.

---

## 7. Version bump (har Play update par)

`android/app/build.gradle` me:

```gradle
versionCode 2        // har upload par +1
versionName "1.0.1"  // user ko dikhne wala version
```

Phir `pnpm android:release` ya GitHub Actions run karo.

---

## 8. Jo abhi baaki hai (manual)

1. **Real phone par install + smoke test** — `release/zaayka-1.0.0-debug.apk` phone me daalo, 3D scene, back button, share, splash check karo. Is environment me device/emulator nahi hai.
2. **Phone screenshots** (2–8) — usi installed app se lo (suggested shots upar diye hain).
3. **Play App Signing fingerprint** — Play Console se milega, `public/.well-known/assetlinks.json` me add karna hai.
4. **Play Console account + $25 fee + identity verification** — ye aapke Google account se hoga.
5. **Privacy policy URL live** hona chahiye (`/privacy-policy` route app me hai; website par deployed hona chahiye).
6. **Data safety / content rating** forms aapke actual data practices ke hisaab se bharne honge.
7. **GitHub secrets** (optional) — agar cloud build chahiye to 4 signing secrets add karo (section 4).
8. Play review me **1–7 din** lag sakte hain.

Baaki sab — code, 3D, physics, icons, splash, signing, APK (debug + release), AAB, store icon/graphic, listing copy, build scripts, CI workflow — ready hai.
