/**
 * Content model for a service page (/services/[slug]).
 *
 * Inline links: any string field marked (md) may contain markdown links like
 *   [house shifting services in Delhi](/services/household-shifting)
 * Only internal paths that exist in the site plan are allowed (see README in this folder).
 * Bold: **text** is allowed in (md) fields.
 */

export type Paragraphs = string[]; // (md)

export type ServiceContent = {
  slug: string;

  /* ---------- SEO ---------- */
  primaryKeyword: string; // the long-tail keyword this page targets
  secondaryKeywords: string[]; // 5–10 related long-tail / LSI terms used naturally in the copy
  metaTitle: string; // ≤ 60 chars, primary keyword first, brand at end handled by layout template (do NOT add brand)
  metaDescription: string; // 140–158 chars, includes primary keyword + a CTA
  h1: string; // contains the primary keyword, natural

  /* ---------- Hero ---------- */
  heroLead: string; // 1–2 sentences under H1
  quickFacts: { label: string; value: string }[]; // exactly 4, e.g. { label: "Local move time", value: "4–8 hours" }

  /* ---------- Body ---------- */
  intro: { heading: string; paragraphs: Paragraphs }; // 150–250 words, answers the search intent immediately

  includes: {
    heading: string;
    intro?: string; // (md)
    items: { title: string; text: string }[]; // 6–8
  };

  process: {
    heading: string;
    intro?: string; // (md)
    steps: { title: string; text: string; duration?: string }[]; // 5–7 steps
  };

  pricing: {
    heading: string;
    intro: string; // (md) explain that prices are indicative ranges, final quote after free survey
    columns: string[]; // header row, first column is the row label e.g. ["Home size", "Within Delhi NCR", "Up to 500 km", "1000+ km"]
    rows: { label: string; values: string[] }[]; // values as "₹X,XXX – ₹Y,YYY" strings, length = columns.length - 1
    chart: {
      title: string; // e.g. "Indicative local shifting cost within Delhi NCR"
      unit: string; // "₹"
      bars: { label: string; min: number; max: number }[]; // numeric version of one column, used for a range bar chart
    };
    note: string; // (md) what's included / excluded, GST note
  };

  costFactors?: { heading: string; items: { title: string; text: string }[] }; // optional, service-specific

  comparison?: {
    heading: string;
    intro?: string; // (md)
    columns: string[]; // e.g. ["Feature", "Open carrier", "Closed carrier"]
    rows: string[][]; // each row length = columns.length
  };

  deepDive: { heading: string; paragraphs: Paragraphs; bullets?: string[] }[]; // 3–5 in-depth sections, each 120–250 words

  checklist?: { heading: string; intro?: string; items: string[] }; // practical checklist 8–12 items

  whyUs: { heading: string; points: { title: string; text: string }[] }; // 4–6, only verifiable claims

  areas: { heading: string; paragraph: string }; // (md) local relevance, link to city hubs / branch / area pages

  faqs: { q: string; a: string }[]; // 8–10, answer-first, 40–90 words each, plain text (no markdown)

  related: { slug: string; anchor: string }[]; // 3–4 other service slugs with descriptive keyword anchor text

  /** Filled in by the site owner, not the writer */
  images?: {
    hero?: string;
    gallery?: { src: string; alt: string; credit?: { name: string; url: string; source: string; sourceUrl: string } }[];
  };
};
