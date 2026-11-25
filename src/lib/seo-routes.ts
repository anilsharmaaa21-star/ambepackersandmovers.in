/**
 * Single registry of every indexable URL on the site.
 * Feeds /sitemap.xml, /llms.txt and /llms-full.txt, so a new page only needs adding here once.
 * Per-page "last modified" dates come from src/data/lastmod.json (see scripts/update-lastmod.mjs).
 */
import { blogHref, posts } from "@/data/blog";
import lastmodData from "@/data/lastmod.json";
import { locationContents } from "@/data/locations";
import { fallbackImages, locationImages } from "@/data/locations/images";
import { serviceContents } from "@/data/services";
import { serviceImages } from "@/data/services/images";
import { branches, serviceHref, services, site } from "@/data/site";

export type SeoRoute = {
  path: string;
  title: string;
  description: string;
  group: "company" | "service" | "hub" | "branch" | "area" | "blog" | "legal";
  priority: number;
  changefreq: "weekly" | "monthly" | "yearly";
  images: string[];
};

const lastmods = lastmodData as Record<string, { lastmod: string; hash: string }>;

/** YYYY-MM-DD the page's own content last changed. */
export function lastmodFor(path: string): string {
  const d = lastmods[path]?.lastmod;
  if (!d) throw new Error(`No lastmod for ${path}. Run: node scripts/update-lastmod.mjs`);
  return d;
}

export const absUrl = (path: string) => (path === "/" ? `${site.url}/` : `${site.url}${path}`);

const KIND_ORDER = ["hub", "branch", "area"] as const;

export function seoRoutes(): SeoRoute[] {
  const svc = services.map<SeoRoute>((s) => {
    const c = serviceContents[s.slug];
    const img = serviceImages[s.slug];
    return {
      path: serviceHref(s.slug),
      title: c.h1,
      description: c.metaDescription,
      group: "service",
      priority: 0.9,
      changefreq: "monthly",
      images: [img.hero, ...img.gallery.map((g) => g.src)],
    };
  });

  const loc = Object.values(locationContents)
    .sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || a.place.localeCompare(b.place))
    .map<SeoRoute>((c) => {
      const img = locationImages[c.slug];
      return {
        path: `/${c.slug}`,
        title: c.h1,
        description: c.metaDescription,
        group: c.kind,
        priority: c.kind === "hub" ? 0.9 : 0.8,
        changefreq: "monthly",
        images: img ? [img.hero.src, ...(img.inline ? [img.inline.src] : [])] : [fallbackImages[c.city].src],
      };
    });

  const blog: SeoRoute[] = [
    {
      path: "/blog",
      title: `${site.name} blog: moving guides and data for Delhi NCR`,
      description: "Practical guides for shifting house in Delhi, Gurugram and Greater Noida, backed by our own data.",
      group: "blog",
      priority: 0.6,
      changefreq: "weekly",
      images: [],
    },
    ...posts.map<SeoRoute>((p) => ({
      path: blogHref(p.slug),
      title: p.title,
      description: p.metaDescription,
      group: "blog",
      priority: 0.7,
      changefreq: "monthly",
      images: [p.hero.src, ...p.blocks.flatMap((b) => (b.type === "figure" ? [b.img.src] : []))],
    })),
  ];

  return [
    {
      path: "/",
      title: `${site.name}: Packers and Movers in Delhi, Gurugram & Greater Noida`,
      description:
        "Ambe Packers and Movers: 16 branches across Delhi, Gurugram, Greater Noida and Hisar. House shifting, office relocation, car and bike transport, packing and storage with a free survey and written quote.",
      group: "company",
      priority: 1,
      changefreq: "weekly",
      images: ["/images/hero-movers-loading.webp", "/images/family-unpacking.webp", "/images/bright-room-boxes.webp"],
    },
    {
      path: "/services",
      title: "Moving services: house shifting, office, car and bike transport, packing, storage",
      description: "All moving services in one place, with what each includes, who it suits and what decides the cost of a move.",
      group: "company",
      priority: 0.9,
      changefreq: "monthly",
      images: ["/images/labelled-moving-boxes.webp"],
    },
    ...svc,
    ...loc,
    {
      path: "/about",
      title: `About ${site.name}`,
      description: `Who we are, how we work and the ${branches.length} branches of ${site.name} across Delhi NCR, with company registration details.`,
      group: "company",
      priority: 0.7,
      changefreq: "monthly",
      images: ["/images/family-unpacking.webp"],
    },
    {
      path: "/contact",
      title: `Contact ${site.name}`,
      description: "Phone, WhatsApp, email, head office map and every branch address for a free moving survey and quote.",
      group: "company",
      priority: 0.8,
      changefreq: "monthly",
      images: [],
    },
    ...blog,
    {
      path: "/privacy-policy",
      title: "Privacy Policy",
      description: "How we collect, use and protect personal data.",
      group: "legal",
      priority: 0.3,
      changefreq: "yearly",
      images: [],
    },
    {
      path: "/terms-and-conditions",
      title: "Terms and Conditions",
      description: "Booking, payment, insurance, liability and cancellation terms for our moving services.",
      group: "legal",
      priority: 0.3,
      changefreq: "yearly",
      images: [],
    },
  ];
}
