#!/usr/bin/env node
/**
 * Copies the freshly built Android binaries into ./release/ with clean names.
 * Run: pnpm android:collect  (also runs automatically after android:debug/android:release)
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const gradleFile = path.join(root, 'android/app/build.gradle');

function readVersion() {
  try {
    const gradle = fs.readFileSync(gradleFile, 'utf8');
    const name = gradle.match(/versionName\s+"([^"]+)"/)?.[1] || '1.0.0';
    const code = gradle.match(/versionCode\s+(\d+)/)?.[1] || '1';
    return { name, code };
  } catch {
    return { name: '1.0.0', code: '1' };
  }
}

const { name: versionName } = readVersion();
const outDir = path.join(root, 'release');
fs.mkdirSync(outDir, { recursive: true });

const outputs = [
  ['android/app/build/outputs/apk/debug/app-debug.apk', `zaayka-${versionName}-debug.apk`],
  ['android/app/build/outputs/apk/release/app-release.apk', `zaayka-${versionName}-release.apk`],
  ['android/app/build/outputs/bundle/release/app-release.aab', `zaayka-${versionName}-release.aab`],
];

let copied = 0;
for (const [from, to] of outputs) {
  const src = path.join(root, from);
  if (!fs.existsSync(src)) {
    console.log(`SKIP ${from} (not built)`);
    continue;
  }
  const dest = path.join(outDir, to);
  fs.copyFileSync(src, dest);
  const mb = (fs.statSync(dest).size / (1024 * 1024)).toFixed(1);
  console.log(`OK   release/${to} (${mb} MB)`);
  copied += 1;
}

if (copied === 0) {
  console.error('No Android binaries found. Run pnpm android:debug or pnpm android:release first.');
  process.exitCode = 1;
} else {
  console.log(`\n${copied} file(s) ready in ./release/`);
}
