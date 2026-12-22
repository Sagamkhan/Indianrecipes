#!/usr/bin/env node
/**
 * Verifies that the full 3D / animation toolchain is installed and wired up.
 * Run: pnpm check:3d
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const root = path.resolve(path.dirname(__filename), '..');

const requiredPackages = [
  'three',
  '@react-three/fiber',
  '@react-three/drei',
  '@react-three/postprocessing',
  'postprocessing',
  'gsap',
  'lenis',
  'framer-motion',
  '@react-three/rapier',
  '@capacitor/core',
  '@capacitor/android',
  '@capacitor/app',
  '@capacitor/haptics',
  '@capacitor/share',
  '@capacitor/splash-screen',
  '@capacitor/status-bar',
];

const requiredFiles = [
  'src/three/SpiceBowlScene.jsx',
  'src/components/ThreeDShowcase.jsx',
  'src/components/Tilt3D.jsx',
  'src/hooks/useSmoothScroll.js',
  'src/hooks/useScrollReveal.js',
  'src/data/spicePalettes.js',
  'src/utils/webglSupport.js',
  'src/lib/native.js',
  'public/draco/draco_decoder.wasm',
  'public/draco/draco_wasm_wrapper.js',
  'capacitor.config.json',
  'android/app/src/main/AndroidManifest.xml',
  'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png',
];

let failures = 0;

console.log('\nZaayka 3D setup check\n---------------------');

for (const pkg of requiredPackages) {
  try {
    const manifestPath = path.join(root, 'node_modules', pkg, 'package.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    console.log(`OK   ${pkg}@${manifest.version}`);
  } catch {
    failures += 1;
    console.log(`FAIL ${pkg} is missing — run: pnpm add ${pkg}`);
  }
}

for (const file of requiredFiles) {
  if (fs.existsSync(path.join(root, file))) {
    console.log(`OK   ${file}`);
  } else {
    failures += 1;
    console.log(`FAIL ${file} not found`);
  }
}

try {
  const viteConfig = fs.readFileSync(path.join(root, 'vite.config.js'), 'utf8');
  const checks = [
    ['vite-plugin-glsl', viteConfig.includes('vite-plugin-glsl')],
    ['three dedupe', viteConfig.includes("dedupe")],
    ['lazy 3D vendor chunk', viteConfig.includes('vendor-three')],
  ];
  for (const [label, passed] of checks) {
    if (passed) console.log(`OK   vite config: ${label}`);
    else {
      failures += 1;
      console.log(`FAIL vite config: ${label}`);
    }
  }
} catch {
  failures += 1;
  console.log('FAIL vite.config.js not readable');
}

try {
  const cap = JSON.parse(fs.readFileSync(path.join(root, 'capacitor.config.json'), 'utf8'));
  const checks = [
    ['Capacitor appId', cap.appId === 'in.zaayka.app'],
    ['Capacitor webDir', cap.webDir === 'dist'],
  ];
  for (const [label, passed] of checks) {
    if (passed) console.log(`OK   ${label}`);
    else {
      failures += 1;
      console.log(`FAIL ${label}`);
    }
  }
} catch {
  failures += 1;
  console.log('FAIL capacitor.config.json not readable');
}

try {
  const manifest = fs.readFileSync(
    path.join(root, 'android/app/src/main/AndroidManifest.xml'),
    'utf8'
  );
  const checks = [
    ['Android internet permission', manifest.includes('android.permission.INTERNET')],
    ['Android vibration permission', manifest.includes('android.permission.VIBRATE')],
    ['Android App Links', manifest.includes('android:autoVerify="true"')],
    ['Android hardware acceleration', manifest.includes('android:hardwareAccelerated="true"')],
  ];
  for (const [label, passed] of checks) {
    if (passed) console.log(`OK   ${label}`);
    else {
      failures += 1;
      console.log(`FAIL ${label}`);
    }
  }
} catch {
  failures += 1;
  console.log('FAIL AndroidManifest.xml not readable');
}

console.log('---------------------');
if (failures === 0) {
  console.log('3D website toolchain is complete and ready.\n');
} else {
  console.log(`${failures} issue(s) found. Fix them and run pnpm check:3d again.\n`);
  process.exitCode = 1;
}
