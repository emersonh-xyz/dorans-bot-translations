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

/** Anything that becomes clickable or pings someone once Discord shows it. */
const linksAndMentions = (value) =>
  value.match(/https?:\/\/[^\s)>]+|www\.\S+|discord\.gg\/\S+|\]\([^)]*\)|@everyone|@here|<[@#][^>]*>/gi) ?? [];

/** What is wrong with one translated line, as messages to show. Empty means it is fine. */
export function check(key, value, english) {
  if (!Object.hasOwn(english, key)) {
    return [
      "This key is not in en.json. If you did not add it, it was renamed or removed in the bot;" +
        "\n     delete the line. If you changed the left-hand side, change it back.",
    ];
  }
  if (typeof value !== "string") return [`Value must be text, got ${typeof value}.`];

  const found = [];
  if (placeholders(value) !== placeholders(english[key])) {
    found.push(
      "Placeholders do not match English." +
        `\n       English:    ${placeholders(english[key]) || "(none)"}` +
        `\n       This file:  ${placeholders(value) || "(none)"}` +
        "\n     Keep {placeholders} exactly as written. They get replaced with real values,\n" +
        "     so a changed or missing one ships a literal { } to users.",
    );
  }

  const allowed = linksAndMentions(english[key]);
  const added = linksAndMentions(value).filter((x) => !allowed.includes(x));
  if (added.length) {
    found.push(`Adds a link or mention that English does not have: ${added.join(" ")}`);
  }

  if (key.endsWith(".description") && value.length > DESCRIPTION_LIMIT) {
    found.push(
      `${value.length} characters, limit is ${DESCRIPTION_LIMIT}.` +
        "\n     Discord rejects the whole command list if any description is too long." +
        "\n     Shorten it, even if that loses some nuance.",
    );
  }
  return found;
}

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

function main() {
  const english = load("en.json");
  const total = Object.keys(english).length;
  const files = readdirSync(LOCALES)
    .filter((f) => f.endsWith(".json") && f !== "en.json")
    .sort();
  let problems = 0;

  for (const file of files) {
    const translated = load(file);
    const found = Object.entries(translated).flatMap(([key, value]) =>
      check(key, value, english).map((message) => `${key}\n     ${message}`),
    );
    const done = Object.keys(translated).filter((k) => Object.hasOwn(english, k)).length;
    const progress = `${done}/${total} translated (${Math.round((done / total) * 100)}%)`;

    problems += found.length;
    if (found.length) {
      console.log(`\n${file}  ${progress}  ${found.length} problem(s)`);
      for (const f of found) console.log(`  - ${f}`);
    } else {
      console.log(`${file.padEnd(12)} ${progress.padStart(26)}  OK`);
    }
  }

  if (problems) {
    console.log(`\n${problems} problem(s) found. Nothing here is about translation quality, only formatting.`);
    process.exit(1);
  }
  console.log(`\nAll ${files.length} translation files pass.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
