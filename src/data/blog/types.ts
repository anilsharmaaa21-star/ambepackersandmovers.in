import type { Credit } from "@/data/services/images";

export type BlogImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Shown under the image. Required for every third-party photo. */
  credit?: Credit & { license?: string; licenseUrl?: string };
};

/**
 * Article body blocks. Text fields accept the Md subset: **bold**, [anchor](/internal) and
 * [anchor](https://external) links.
 */
export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; caption: string; columns: string[]; rows: string[][]; note?: string }
  | { type: "figure"; img: BlogImage }
  | {
      type: "bars";
      title: string;
      /** Unit shown after each value, e.g. "days" or "µg/m³" */
      unit: string;
      bars: { label: string; value: number }[];
      /** Index of the bar(s) to emphasise */
      highlight?: number[];
      note?: string;
    }
  | { type: "callout"; title?: string; text: string };

export type BlogSource = { title: string; publisher: string; url: string; date?: string };

export type BlogPost = {
  slug: string;
  /** H1 */
  title: string;
  /** Short name for the breadcrumb */
  crumb: string;
  /** <title>, ~60 chars max */
  metaTitle: string;
  metaDescription: string;
  /** Card text on /blog */
  excerpt: string;
  /** Hero lead under the H1 */
  lead: string;
  category: string;
  primaryKeyword: string;
  keywords: string[];
  /** YYYY-MM-DD */
  published: string;
  hero: BlogImage;
  /** 1200×630 JPG for social shares */
  ogImage: string;
  blocks: BlogBlock[];
  faqs: { q: string; a: string }[];
  sources: BlogSource[];
  related: { href: string; anchor: string }[];
  /** Lead form copy for this post. On phones the form also appears inside the article, before the h2 with id `inlineBefore`. */
  cta: { title: string; text: string; inlineBefore: string };
};
