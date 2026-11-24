#!/usr/bin/env node
/**
 * Keeps src/data/lastmod.json in sync: one "last modified" date per indexable URL.
 *
 * A page's date changes ONLY when that page's own content changes. Each page has a short list of
 * source files; the script hashes their content (with styling stripped: className/style attributes
 * and whitespace are ignored, so design tweaks do not count as content updates). If the hash differs
 * from the stored one, the page gets today's date (India time); otherwise its date is left alone.
 *
 * Runs automatically before every build (npm "prebuild") and before every commit (.githooks/pre-commit).
 * Manual run: node scripts/update-lastmod.mjs
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(root, "src/data/lastmod.json");
const rel = (p) => join(root, p);

const istDate = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(d); // YYYY-MM-DD

/* ---------- which files make up each page's content ---------- */
const HOME = ["src/app/page.tsx", "src/data/home.ts", "src/components/home/Hero.tsx", "src/components/home/Sections.tsx", "src/components/home/Sections2.tsx"];
const pages = {
  "/": HOME,
  "/about": ["src/app/about/page.tsx", "src/data/company.ts"],
  "/services": ["src/app/services/page.tsx", "src/data/company.ts"],
  "/contact": ["src/app/contact/page.tsx"],
  "/privacy-policy": ["src/app/privacy-policy/page.tsx"],
  "/terms-and-conditions": ["src/app/terms-and-conditions/page.tsx"],
};
const contentFiles = (dir) =>
  readdirSync(rel(dir)).filter((f) => f.endsWith(".ts") && !["index.ts", "types.ts", "images.ts"].includes(f));
for (const f of contentFiles("src/data/services")) pages[`/services/${f.slice(0, -3)}`] = [`src/data/services/${f}`];
for (const f of contentFiles("src/data/locations")) pages[`/${f.slice(0, -3)}`] = [`src/data/locations/${f}`];
const blogFiles = contentFiles("src/data/blog");
pages["/blog"] = ["src/app/blog/page.tsx", ...blogFiles.map((f) => `src/data/blog/${f}`)];
for (const f of blogFiles) pages[`/blog/${f.slice(0, -3)}`] = [`src/data/blog/${f}`];

/* ---------- content fingerprint (styling-insensitive) ---------- */
const normalise = (src) =>
  src
    .replace(/className=\{`[^`]*`\}/g, "")
    .replace(/className=\{[^{}]*\}/g, "")
    .replace(/className="[^"]*"/g, "")
    .replace(/style=\{\{[^}]*\}\}/g, "")
    .replace(/style=\{[^{}]*\}/g, "")
    .replace(/\s+/g, " ")
    .trim();

const hashOf = (files) => {
  const h = createHash("sha256");
  for (const f of files) h.update(f + "\0" + normalise(readFileSync(rel(f), "utf8")) + "\0");
  return h.digest("hex").slice(0, 16);
};

/* ---------- update ---------- */
const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
const today = istDate(new Date());
const next = {};
const changed = [];

for (const [path, files] of Object.entries(pages).sort(([a], [b]) => a.localeCompare(b))) {
  const hash = hashOf(files);
  const old = prev[path];
  if (old && old.hash === hash) {
    next[path] = old;
  } else {
    // First time we see a page: use its newest source file's date. Afterwards: the day it changed.
    const date = old ? today : istDate(new Date(Math.max(...files.map((f) => statSync(rel(f)).mtimeMs))));
    next[path] = { lastmod: date, hash };
    changed.push(`${path} -> ${date}`);
  }
}

const removed = Object.keys(prev).filter((p) => !(p in next));
const out = JSON.stringify(next, null, 2) + "\n";
if (out !== (existsSync(OUT) ? readFileSync(OUT, "utf8") : "")) writeFileSync(OUT, out);

console.log(
  changed.length || removed.length
    ? `lastmod: ${changed.length} updated${changed.length ? `\n  ${changed.join("\n  ")}` : ""}${removed.length ? `\n  removed: ${removed.join(", ")}` : ""}`
    : "lastmod: no page content changed",
);
