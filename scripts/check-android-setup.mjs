#!/usr/bin/env node
/**
 * Verifies that the Capacitor Android / Play Store toolchain is present.
 * Run: pnpm check:android
 */
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const exists = (rel) => fs.existsSync(path.join(root, rel));

let failures = 0;
let warnings = 0;

function ok(label) {
  console.log(`OK   ${label}`);
}
function fail(label) {
  failures += 1;
  console.log(`FAIL ${label}`);
}
function warn(label) {
  warnings += 1;
  console.log(`WARN ${label}`);
}

console.log('\nZaayka Android / Play Store setup check\n---------------------------------------');

const requiredFiles = [
  'capacitor.config.json',
  'android/build.gradle',
  'android/app/build.gradle',
  'android/app/src/main/AndroidManifest.xml',
  'android/gradle/wrapper/gradle-wrapper.properties',
  'android/gradlew',
  'resources/icon.png',
  'resources/splash.png',
  'public/.well-known/assetlinks.json',
];
for (const file of requiredFiles) {
  if (exists(file)) ok(file);
  else fail(`${file} missing`);
}

try {
  const cap = JSON.parse(fs.readFileSync(path.join(root, 'capacitor.config.json'), 'utf8'));
  if (cap.appId) ok(`appId = ${cap.appId}`);
  else fail('capacitor.config.json has no appId');
  if (cap.webDir === 'dist') ok('webDir = dist');
  else fail('webDir should be "dist"');
} catch {
  fail('capacitor.config.json is not valid JSON');
}

try {
  const manifest = fs.readFileSync(
    path.join(root, 'android/app/src/main/AndroidManifest.xml'),
    'utf8'
  );
  if (manifest.includes('android.permission.INTERNET')) ok('INTERNET permission');
  else fail('INTERNET permission missing');
  if (manifest.includes('android:hardwareAccelerated="true"')) ok('hardware acceleration');
  else fail('hardware acceleration missing');
  if (manifest.includes('android:autoVerify="true"')) ok('App Links intent filter');
  else warn('App Links intent filter not found');
} catch {
  fail('AndroidManifest.xml not readable');
}

if (exists('android/keystore/upload-keystore.jks') && exists('android/keystore/keystore.properties')) {
  ok('release upload keystore present (android/keystore/)');
} else {
  warn('no upload keystore found — GitHub Actions can supply it via secrets');
}

let platform = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
if (!platform) {
  try {
    const localProps = fs.readFileSync(path.join(root, 'android/local.properties'), 'utf8');
    const match = localProps.match(/^sdk\.dir=(.+)$/m);
    if (match) platform = match[1].trim();
  } catch {
    /* no local.properties */
  }
}
if (platform && fs.existsSync(path.join(platform, 'platforms/android-36/android.jar'))) {
  ok(`Android SDK platform 36 found at ${platform}`);
} else {
  warn('Android SDK platform 36 not found — local Gradle builds need ANDROID_HOME');
}

try {
  const version = execFileSync('java', ['-version'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  ok(`Java available (${version.split('\n')[0].trim()})`);
} catch {
  warn('java not on PATH — install openjdk-21 (Termux) or setup-java (CI)');
}

const apk = 'android/app/build/outputs/apk/release/app-release.apk';
const aab = 'android/app/build/outputs/bundle/release/app-release.aab';
if (exists(apk)) ok('release APK built');
else warn('release APK not built yet — run: pnpm android:release');
if (exists(aab)) ok('release AAB built');
else warn('release AAB not built yet — run: pnpm android:release');

console.log('---------------------------------------');
if (failures === 0) {
  console.log(
    `Android toolchain ready.${warnings ? ` ${warnings} warning(s) above.` : ''}\n`
  );
} else {
  console.log(`${failures} issue(s) found. Fix them and run pnpm check:android again.\n`);
  process.exitCode = 1;
}
