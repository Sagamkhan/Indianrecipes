#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const FORBIDDEN_PATTERNS = [
  { re: /\[needs\b/i, label: '[needs' },
  { re: /\bTODO\b/, label: 'TODO' },
  { re: /lorem ipsum/i, label: 'lorem' },
  { re: /\[VERIFY\b/i, label: '[VERIFY' },
  { re: /editor note/i, label: 'editor note' },
  { re: /internal note/i, label: 'internal note' },
  { re: /do not publish/i, label: 'do not publish' },
];

const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', 'reports', 'seo', 'photos', 'compliance']);

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (/\.(js|jsx|ts|tsx|mjs|cjs)$/.test(entry.name)) files.push(full);
  }
  return files;
}

const files = walk(path.join(rootDir, 'src'));
let failed = false;
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    for (const { re, label } of FORBIDDEN_PATTERNS) {
      if (re.test(lines[i])) {
        console.error(`${path.relative(rootDir, file)}:${i + 1}: found forbidden pattern "${label}": ${lines[i].slice(0, 120)}`);
        failed = true;
      }
    }
  }
}

if (failed) {
  console.error('\ncheck-content: FAILED');
  process.exit(1);
}
console.log('check-content: OK (no forbidden patterns found in src/)');
