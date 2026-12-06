/**
 * Blog registry. Add a post: create src/data/blog/<slug>.ts exporting `post`, import it below.
 * Routes, sitemap, llms.txt, lastmod and the 404 proxy all read from this list.
 */
import { post as grapTruckRules } from "./house-shifting-delhi-grap-truck-rules";
import { post as hireDelhiRoom1bhk2bhk } from "./hire-packers-and-movers-delhi-room-1bhk-2bhk-cost";
import { post as modelTownCharges } from "./packers-and-movers-charges-model-town-delhi";
import { post as punjabiBaghCharges } from "./packers-and-movers-charges-punjabi-bagh-delhi";
import type { BlogBlock, BlogPost } from "./types";

export const posts: BlogPost[] = [grapTruckRules, hireDelhiRoom1bhk2bhk, modelTownCharges, punjabiBaghCharges].sort((a, b) => b.published.localeCompare(a.published));

export const postBySlug: Record<string, BlogPost> = Object.fromEntries(posts.map((p) => [p.slug, p]));

export const blogHref = (slug: string) => `/blog/${slug}`;

const blockText = (b: BlogBlock): string => {
  switch (b.type) {
    case "p":
    case "h2":
    case "h3":
    case "callout":
      return b.text;
    case "ul":
    case "ol":
      return b.items.join(" ");
    case "table":
      return [b.columns.join(" "), ...b.rows.map((r) => r.join(" "))].join(" ");
    default:
      return "";
  }
};

/** Visible word count of the article body (paragraphs, lists, tables, FAQs). */
export function wordCount(p: BlogPost) {
  const text = [p.lead, ...p.blocks.map(blockText), ...p.faqs.flatMap((f) => [f.q, f.a])].join(" ");
  return text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").split(/\s+/).filter(Boolean).length;
}

export const readMinutes = (p: BlogPost) => Math.max(1, Math.round(wordCount(p) / 220));
