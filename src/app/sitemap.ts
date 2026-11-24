import type { MetadataRoute } from "next";
import { locationContents } from "@/data/locations";
import { serviceHref, services, site } from "@/data/site";

/** Only pages that exist. Location pages come from src/data/locations/index.ts. */
const locationRoutes = Object.values(locationContents)
  .sort((a, b) => ["hub", "branch", "area"].indexOf(a.kind) - ["hub", "branch", "area"].indexOf(b.kind))
  .map((c) => ({ path: `/${c.slug}`, priority: c.kind === "hub" ? 0.9 : 0.8 }));

const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.6 },
  { path: "/services", priority: 0.8 },
  ...services.map((s) => ({ path: serviceHref(s.slug), priority: 0.8 })),
  ...locationRoutes,
  { path: "/contact", priority: 0.7 },
  { path: "/privacy-policy", priority: 0.3 },
  { path: "/terms-and-conditions", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: "weekly",
    priority,
  }));
}
