#!/usr/bin/env node
/**
 * Environment sanity check.
 *
 * - Warns when important public env vars are missing (local dev still works
 *   because the app falls back to local/mock mode).
 * - FAILS when a value is clearly a placeholder or malformed, or when
 *   STRICT_ENV=1 is set and required vars are missing.
 *
 * Never prints secret values.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const strict = process.env.STRICT_ENV === '1' || process.env.CI_STRICT_ENV === '1';

function loadDotEnv(file) {
  const full = path.join(root, file);
  if (!fs.existsSync(full)) return;
  for (const line of fs.readFileSync(full, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    const key = m[1];
    let val = m[2];
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = val;
  }
}

// Load local env files for developer convenience (shell env still wins).
loadDotEnv('.env');
loadDotEnv('.env.local');

const rules = [
  {
    key: 'VITE_SUPABASE_URL',
    required: true,
    validate: (v) =>
      /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(v) ||
      (/^https:\/\//.test(v) && !v.includes('demo-zaayka') && !v.includes('your-project-id')),
    badHint: 'must be a real https Supabase project URL',
  },
  {
    key: 'VITE_SUPABASE_ANON_KEY',
    required: true,
    validate: (v) => v.length > 20 && !v.includes('.dummy') && !v.includes('your_supabase'),
    badHint: 'must be a real Supabase anon key',
  },
  {
    key: 'GEMINI_API_KEY',
    required: false,
    validate: (v) => v.length > 10 && !v.includes('your_gemini'),
    badHint: 'must be a real Gemini API key or left unset',
    serverOnly: true,
  },
  {
    key: 'VITE_ADSENSE_CLIENT_ID',
    required: false,
    validate: (v) => v === '' || /^ca-pub-\d{16}$/.test(v),
    badHint: 'must be empty or ca-pub-<16 digits>',
  },
  {
    key: 'VITE_ERROR_REPORT_URL',
    required: false,
    validate: (v) => v === '' || /^https:\/\//.test(v),
    badHint: 'must be empty or an https URL',
  },
];

let warnings = 0;
let failures = 0;

console.log('\nZaayka env check');
console.log('----------------');

for (const rule of rules) {
  const raw = process.env[rule.key];
  const value = typeof raw === 'string' ? raw.trim() : '';
  const missing = !value;

  if (missing) {
    const msg = `${rule.key} is not set${rule.serverOnly ? ' (server-only; optional for local web dev)' : ''}`;
    if (rule.required && strict) {
      console.log(`FAIL ${msg}`);
      failures += 1;
    } else {
      console.log(`WARN ${msg}`);
      warnings += 1;
    }
    continue;
  }

  const looksPlaceholder = /your_|demo-zaayka|dummy|replace_me|changeme/i.test(value);
  if (looksPlaceholder || !rule.validate(value)) {
    console.log(`FAIL ${rule.key} looks invalid (${rule.badHint})`);
    failures += 1;
    continue;
  }

  console.log(`OK   ${rule.key} set`);
}

if (failures === 0) {
  console.log(`----------------\nEnv check passed${warnings ? ` with ${warnings} warning(s).` : '.'}\n`);
  if (warnings && !strict) {
    console.log('Tip: copy .env.example to .env.local and fill real values for full functionality.');
  }
} else {
  console.log(`----------------\n${failures} env issue(s) found. Fix .env/.env.local or deployment env vars.\n`);
  process.exitCode = 1;
}
