/**
 * Content model for location pages (/packers-and-movers-<place>).
 *
 * (md) fields may contain markdown links [anchor](/path) and **bold**. See PLAN.md for allowed paths.
 * Everything not written here (GMB card, map, branch list, cost columns, cost chart, CTA) is rendered
 * by the template from src/data/site.ts so business facts stay consistent across pages.
 */

export type ServiceSlug =
  | "household-shifting"
  | "office-relocation"
  | "car-transportation"
  | "bike-transportation"
  | "packing-unpacking"
  | "storage-warehousing";

export type LocationContent = {
  slug: string;
  kind: "hub" | "branch" | "area";
  place: string; // short display name, e.g. "Janakpuri", "Sector 55, Gurugram", "Delhi"
  city: "Delhi" | "Gurugram" | "Greater Noida" | "Hisar" | "Sirsa";

  /* ---------- SEO ---------- */
  primaryKeyword: string; // e.g. "packers and movers in Janakpuri"
  secondaryKeywords: string[]; // 6–10 variants actually used in the copy
  metaTitle: string; // ≤ 60 chars, primary keyword first, no brand (template adds none)
  metaDescription: string; // 140–158 chars, keyword + local detail + CTA
  h1: string;

  /* ---------- Copy ---------- */
  heroLead: string; // 30–50 words, plain text
  intro: { heading: string; paragraphs: string[] }; // (md) 170–250 words, answers intent immediately
  local: { heading: string; paragraphs: string[]; bullets?: string[] }; // (md) 200–300 words of locality-specific moving knowledge
  services: {
    heading: string;
    intro: string; // (md) 1–2 sentences
    blurbs: { slug: ServiceSlug; anchor: string; text: string }[]; // exactly 6, one per service; anchor = keyword link text e.g. "house shifting in Janakpuri"; text 25–45 words, local angle
  };
  localities: { heading: string; intro: string; items: string[] }; // (md intro) 10–20 real sectors / blocks / colonies / societies / landmarks covered
  routes: {
    heading: string;
    intro: string; // (md) 1–3 sentences
    rows: { to: string; km: number; time: string }[]; // 8–10 popular moves FROM this place: ~4 within NCR + ~5 intercity. km = approx road distance. time = typical transit e.g. "Same day", "2–3 days"
  };
  nearbyChart: { title: string; items: { name: string; km: number }[] }; // 5–7 NCR destinations with approx road km (for a distance bar chart)
  tips: { heading: string; items: { title: string; text: string }[] }; // 5–6 local moving tips, 35–60 words each
  faqs: { q: string; a: string }[]; // 7–8, answer-first, 40–80 words each, plain text
  related: { href: string; anchor: string }[]; // 4–6 other location pages, keyword anchor text
};
