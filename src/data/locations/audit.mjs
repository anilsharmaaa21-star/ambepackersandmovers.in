// Quality audit for location content files. Run: node src/data/locations/audit.mjs
import { readFileSync, readdirSync } from "node:fs";

const dir = new URL(".", import.meta.url);
const plan = readFileSync(new URL("./PLAN.md", dir), "utf8");
const allowed = new Set([...plan.matchAll(/`(\/[a-z0-9-/]+)`/g)].map((m) => m[1]));
const files = readdirSync(dir).filter((f) => /^packers-and-movers-.+\.ts$/.test(f)).sort();

// related links required by the plan: "**`slug`** ... **Related:** `/a`, `/b`" (Related on its own bullet line)
const planRelated = {};
for (const block of plan.split(/\n(?=\*\*`packers-and-movers-)/)) {
  const slug = block.match(/^\*\*`(packers-and-movers-[a-z0-9-]+)`\*\*/)?.[1];
  const rel = block.match(/\*\*Related:\*\*([^\n]+)/)?.[1];
  if (slug && rel) planRelated[slug] = [...rel.matchAll(/`(\/[a-z0-9-]+)`/g)].map((m) => m[1]);
}

const banned = /\b(nestled|vibrant|bustling|hub of|seamless|in the heart of|hassle-free journey|delve|tapestry|testament|meticulous|pivotal|boasts|look no further|one-stop)\b/gi;
const risky = /\b(guarantee[ds]?|100%|years of experience|since \d{4}|award|CCTV|GPS|fleet of \d+|\d+\+? trucks|thousands of|lakhs? of|No\.? ?1|number one|best packers)\b/gi;

let problems = 0;
for (const f of files) {
  const src = readFileSync(new URL(`./${f}`, dir), "utf8");
  const slug = f.replace(".ts", "");
  const strings = [...src.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]).filter((s) => s.split(" ").length > 3);
  const text = strings.join(" ").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
  const words = text.split(/\s+/).filter(Boolean).length;
  const kw = (src.match(/primaryKeyword:\s*"([^"]+)"/) || [])[1] || "";
  const place = kw.replace(/^packers and movers (in )?/i, "");
  const kwCount = (text.match(new RegExp(`packers and movers (in )?${place.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "gi")) || []).length;
  const anyPM = (text.match(/packers and movers|movers and packers/gi) || []).length;
  const links = [...src.matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]);
  const badLinks = links.filter((l) => !allowed.has(l));
  const dupLinks = [...new Set(links.filter((l, i) => links.indexOf(l) !== i))];
  const related = [...src.matchAll(/href:\s*"(\/[^"]+)"/g)].map((m) => m[1]);
  const relMissing = (planRelated[slug] || []).filter((r) => !related.includes(r));
  const relExtra = related.filter((r) => !(planRelated[slug] || []).includes(r));
  const emDash = (text.match(/—/g) || []).length + (text.match(/[a-z] – [a-z]/gi) || []).length;
  const bannedHits = [...new Set((text.match(banned) || []).map((s) => s.toLowerCase()))];
  const riskyHits = [...new Set((text.match(risky) || []).map((s) => s.toLowerCase()))];
  const faqs = (src.match(/\bq:\s*"/g) || []).length;
  const flags = [];
  if (words < 1250 || words > 1750) flags.push(`words=${words}`);
  if (kwCount < 8) flags.push(`kw=${kwCount}`);
  if (badLinks.length) flags.push(`badLinks=${badLinks}`);
  if (dupLinks.length) flags.push(`dupLinks=${dupLinks}`);
  if (relMissing.length) flags.push(`relatedMissing=${relMissing}`);
  if (relExtra.length) flags.push(`relatedExtra=${relExtra}`);
  if (emDash) flags.push(`dashes=${emDash}`);
  if (bannedHits.length) flags.push(`banned=${bannedHits}`);
  if (riskyHits.length) flags.push(`risky=${riskyHits}`);
  problems += flags.length;
  console.log(`${slug.padEnd(44)} ${String(words).padStart(5)}w kw=${String(kwCount).padStart(2)} p&m=${String(anyPM).padStart(2)} links=${links.length} faqs=${faqs} ${flags.length ? "⚠ " + flags.join(" | ") : "ok"}`);
}
console.log(`\n${files.length} files, ${problems} flags`);
