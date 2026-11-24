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
  // WordPress leftovers
  ["/sample-page.html", "/"],
  ["/hello-world", "/"],
  ["/category/uncategorized", "/"],
  ["/index.html", "/"],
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
