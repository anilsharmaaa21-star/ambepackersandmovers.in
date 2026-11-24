// Near-duplicate check across location pages (5-word shingle overlap). Run: node src/data/locations/overlap.mjs
import { readFileSync, readdirSync } from "node:fs";
const dir = new URL(".", import.meta.url);
const files = readdirSync(dir).filter((f) => /^packers-and-movers-.+\.ts$/.test(f));
const shingles = (f) => {
  const words = [...readFileSync(new URL(`./${f}`, dir), "utf8").matchAll(/"((?:[^"\\]|\\.)*)"/g)]
    .map((m) => m[1])
    .filter((s) => s.split(" ").length > 3)
    .join(" ")
    .toLowerCase()
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[^a-z0-9₹ ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const set = new Set();
  for (let i = 0; i + 5 <= words.length; i++) set.add(words.slice(i, i + 5).join(" "));
  return set;
};
const S = Object.fromEntries(files.map((f) => [f.replace(/\.ts$/, "").replace("packers-and-movers-", ""), shingles(f)]));
const keys = Object.keys(S);
const pairs = [];
for (let i = 0; i < keys.length; i++)
  for (let j = i + 1; j < keys.length; j++) {
    let n = 0;
    for (const x of S[keys[i]]) if (S[keys[j]].has(x)) n++;
    pairs.push([n / Math.min(S[keys[i]].size, S[keys[j]].size), keys[i], keys[j]]);
  }
pairs.sort((a, b) => b[0] - a[0]);
console.log("Highest 5-word phrase overlap between pages:");
for (const [p, a, b] of pairs.slice(0, 8)) console.log(`${(p * 100).toFixed(1)}%  ${a} <-> ${b}`);
console.log(`Median: ${(pairs[Math.floor(pairs.length / 2)][0] * 100).toFixed(1)}%  (pairs: ${pairs.length})`);
