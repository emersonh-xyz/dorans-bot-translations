#!/usr/bin/env node
/**
 * Checks every translation file against locales/en.json.
 *
 *   node validate.mjs
 *
 * No dependencies, no install step. This runs on every pull request, so contributors
 * find out immediately rather than waiting on a review in a language the reviewer may
 * not read.
 *
 * It deliberately checks only things that are mechanically checkable. It cannot tell
 * whether a translation is *good*. That still needs a human who speaks the language.
 */
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LOCALES = join(dirname(fileURLToPath(import.meta.url)), "locales");
const DESCRIPTION_LIMIT = 100;

const placeholders = (value) =>
  [...value.matchAll(/\{(\w+)\}/g)]
    .map((m) => m[1])
    .sort()
    .join(", ");

function load(file) {
  const raw = readFileSync(join(LOCALES, file), "utf8");
  try {
    return JSON.parse(raw);
  } catch (error) {
    console.error(`\n${file} is not valid JSON.`);
    console.error(`  ${error.message}`);
    console.error("  A stray comma or an unescaped quote is the usual cause.");
    process.exit(1);
  }
}

const english = load("en.json");
const files = readdirSync(LOCALES)
  .filter((f) => f.endsWith(".json") && f !== "en.json")
  .sort();

let problems = 0;

for (const file of files) {
  const translated = load(file);
  const found = [];

  for (const [key, value] of Object.entries(translated)) {
    if (!(key in english)) {
      found.push(`${key}\n     This key is not in en.json. It was probably renamed or removed; delete it here too.`);
      continue;
    }

    if (typeof value !== "string") {
      found.push(`${key}\n     Value must be text, got ${typeof value}.`);
      continue;
    }

    if (placeholders(value) !== placeholders(english[key])) {
      found.push(
        `${key}\n     Placeholders do not match English.` +
          `\n       English:    ${placeholders(english[key]) || "(none)"}` +
          `\n       This file:  ${placeholders(value) || "(none)"}` +
          `\n     Keep {placeholders} exactly as written. They get replaced with real values,` +
          `\n     so a changed or missing one ships a literal { } to users.`,
      );
    }

    if (key.endsWith(".description") && value.length > DESCRIPTION_LIMIT) {
      found.push(
        `${key}\n     ${value.length} characters, limit is ${DESCRIPTION_LIMIT}.` +
          `\n     Discord rejects the whole command list if any description is too long.` +
          `\n     Shorten it, even if that loses some nuance.`,
      );
    }
  }

  const done = Object.keys(translated).filter((k) => k in english).length;
  const total = Object.keys(english).length;
  const pct = Math.round((done / total) * 100);

  if (found.length) {
    problems += found.length;
    console.log(`\n${file}  ${done}/${total} translated (${pct}%)  ${found.length} problem(s)`);
    for (const f of found) console.log(`  - ${f}`);
  } else {
    console.log(`${file.padEnd(12)} ${String(done).padStart(4)}/${total} translated (${pct}%)  OK`);
  }
}

if (problems) {
  console.log(`\n${problems} problem(s) found. Nothing here is about translation quality, only formatting.`);
  process.exit(1);
}

console.log(`\nAll ${files.length} translation files pass.`);
