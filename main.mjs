#!/usr/bin/env node
// Entry: JSON Cleanup Sprint - one program, perfect output.
// Reads a JSON array of objects, keeps the first record per id, sorts by id.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const VERSION = '1.1.0';

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function dedupeById(records) {
  const seen = new Set();
  const kept = [];
  for (const rec of records) {
    if (seen.has(rec.id)) continue;
    seen.add(rec.id);
    kept.push(rec);
  }
  return kept;
}

function sortById(records) {
  return records.sort((a, b) => a.id - b.id);
}

function clean(text) {
  const records = JSON.parse(text).filter(isRecord);
  return JSON.stringify(sortById(dedupeById(records)));
}

function readInput() {
  const dir = '/input';
  if (existsSync(dir)) {
    const files = readdirSync(dir).filter((f) => !f.startsWith('.'));
    if (files.length) return { text: readFileSync(join(dir, files[0]), 'utf8'), name: files[0] };
  }
  return { text: readFileSync(0, 'utf8'), name: null };
}

function writeOutput(text, name) {
  if (!name) { process.stdout.write(text); return; }
  mkdirSync('/output', { recursive: true });
  writeFileSync(join('/output', name.replace(/\.in$/, '.out')), text);
}

const input = readInput();
writeOutput(clean(input.text), input.name);
