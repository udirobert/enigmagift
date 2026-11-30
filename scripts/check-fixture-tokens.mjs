#!/usr/bin/env node
/* Repository guard: recipient/photo-gift bearer tokens are capabilities even
   when they point at test data. They must be injected locally or by CI, never
   committed into fixture files. */
import { readFileSync } from 'node:fs';

const file = process.argv[2] || 'spec/fixtures.json';
const fixture = JSON.parse(readFileSync(file, 'utf8'));
const tokenShape = /^[A-Za-z0-9_-]{43}$/;
const offenders = [];
function walk(value, path = []) {
  if (typeof value === 'string' && tokenShape.test(value)) offenders.push(path.join('.'));
  else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) walk(v, [...path, k]);
  }
}
walk(fixture);
if (offenders.length) {
  console.error(`live-looking bearer token(s) committed in ${file}: ${offenders.join(', ')}`);
  process.exit(1);
}
console.log('fixture token check passed');
