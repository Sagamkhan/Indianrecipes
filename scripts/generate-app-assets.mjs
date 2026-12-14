#!/usr/bin/env node
/**
 * Generates Play Store + Capacitor icon / splash source images from the
 * existing Zaayka brand artwork. Run: node scripts/generate-app-assets.mjs
 */
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const logoPath = path.join(root, 'public/zaayka-logo.png');
const resourcesDir = path.join(root, 'resources');
const storeDir = path.join(root, 'store');

fs.mkdirSync(resourcesDir, { recursive: true });
fs.mkdirSync(storeDir, { recursive: true });

const CREAM = '#FDF8F2';
const SAFFRON = '#E25822';
const DEEP = '#7C2D12';

const logo = sharp(logoPath).resize(1024, 1024, { fit: 'cover' });
await logo.clone().png().toFile(path.join(resourcesDir, 'icon.png'));

// Adaptive-icon foreground: brand mark with breathing room (Android masks edges).
const fgSize = 1024;
const fgInner = 700;
const fgBuffer = await sharp(logoPath)
  .resize(fgInner, fgInner, { fit: 'cover' })
  .png()
  .toBuffer();
await sharp({
  create: { width: fgSize, height: fgSize, channels: 4, background: CREAM },
})
  .composite([{ input: fgBuffer, gravity: 'center' }])
  .png()
  .toFile(path.join(resourcesDir, 'icon-only.png'));

// Splash: 2732x2732 cream canvas, centred brand lockup.
const splashSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732" viewBox="0 0 2732 2732">
  <defs>
    <radialGradient id="glow" cx="50%" cy="44%" r="55%">
      <stop offset="0%" stop-color="#FFEDD5"/>
      <stop offset="100%" stop-color="${CREAM}"/>
    </radialGradient>
  </defs>
  <rect width="2732" height="2732" fill="url(#glow)"/>
  <text x="1366" y="2070" text-anchor="middle" font-family="Georgia, serif" font-size="230" font-weight="700" fill="${DEEP}">Zaayka</text>
  <text x="1366" y="2225" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="72" letter-spacing="14" fill="${SAFFRON}">AUTHENTIC INDIAN RECIPES</text>
</svg>`;
const splashLogo = await sharp(logoPath)
  .resize(900, 900, { fit: 'cover' })
  .png()
  .toBuffer();
await sharp(Buffer.from(splashSvg))
  .composite([{ input: splashLogo, top: 700, left: 916 }])
  .png()
  .toFile(path.join(resourcesDir, 'splash.png'));

await sharp(logoPath)
  .resize(512, 512, { fit: 'cover' })
  .png()
  .toFile(path.join(storeDir, 'play-icon-512.png'));

// Play Store feature graphic (1024x500, no transparency).
const featureSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500" viewBox="0 0 1024 500">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#7C2D12"/>
      <stop offset="55%" stop-color="#C2410C"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
  </defs>
  <rect width="1024" height="500" fill="url(#bg)"/>
  <circle cx="895" cy="90" r="240" fill="#FFFFFF" opacity="0.08"/>
  <circle cx="120" cy="440" r="180" fill="#FFFFFF" opacity="0.06"/>
  <text x="340" y="235" font-family="Georgia, serif" font-size="118" font-weight="700" fill="#FFFDF9">Zaayka</text>
  <text x="344" y="300" font-family="Helvetica, Arial, sans-serif" font-size="34" letter-spacing="7" fill="#FFEDD5">AUTHENTIC INDIAN RECIPES</text>
  <text x="344" y="360" font-family="Helvetica, Arial, sans-serif" font-size="27" fill="#FDBA74">87 recipes · Hindi + English · offline cooking mode</text>
</svg>`;
const featureLogo = await sharp(logoPath)
  .resize(230, 230, { fit: 'cover' })
  .png()
  .toBuffer();
await sharp(Buffer.from(featureSvg))
  .composite([{ input: featureLogo, top: 135, left: 70 }])
  .png()
  .toFile(path.join(storeDir, 'feature-graphic-1024x500.png'));

console.log('Generated resources/icon.png, icon-only.png, splash.png');
console.log('Generated store/play-icon-512.png, feature-graphic-1024x500.png');
