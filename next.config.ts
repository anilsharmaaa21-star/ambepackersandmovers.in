import type { NextConfig } from "next";

/** Old WordPress URLs → new clean URLs (301). Keeps existing rankings and backlinks. */
const legacyRedirects: [string, string][] = [
  ["/about.html", "/about"],
  ["/services.html", "/services"],
  ["/contact.html", "/contact"],
  ["/privacy-policy.html", "/privacy-policy"],
  ["/terms-and-conditions.html", "/terms-and-conditions"],
  ["/residential-moving.html", "/services/household-shifting"],
  ["/business-relocation.html", "/services/office-relocation"],
  ["/car-transportation-services.html", "/services/car-transportation"],
  ["/bike-transportation-services.html", "/services/bike-transportation"],
  ["/packing-service.html", "/services/packing-unpacking"],
  ["/storage-service.html", "/services/storage-warehousing"],
  ["/packers-and-movers-delhi.html", "/packers-and-movers-delhi"],
  ["/packers-and-movers-gurgaon.html", "/packers-and-movers-gurgaon"],
  // The Babupur branch page was titled Sector 7 Gurugram until 2026-12-04; the branch is beside Sector 109.
  ["/packers-and-movers-sector-7-gurugram", "/packers-and-movers-sector-109-gurugram"],
  // WordPress leftovers
  ["/sample-page.html", "/"],
  ["/hello-world", "/"],
  ["/category/uncategorized", "/"],
  ["/index.html", "/"],
  // The llmstxt.org convention is /llms-full.txt; accept the other common spellings too.
  ["/full-llms.txt", "/llms-full.txt"],
  ["/llm.txt", "/llms.txt"],
  ["/sitemap_index.xml", "/sitemap.xml"],
  ["/wp-sitemap.xml", "/sitemap.xml"],
];

/** Security headers (also a trust signal for audits and browsers). No CSP: JSON-LD and the Maps embeds need inline content. */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Let AI tools and validators fetch the machine-readable files from any origin.
      { source: "/(llms.txt|llms-full.txt|sitemap.xml|robots.txt)", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
