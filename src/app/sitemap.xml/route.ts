import { absUrl, lastmodFor, seoRoutes } from "@/lib/seo-routes";

/**
 * /sitemap.xml – hand-written so it follows the sitemaps.org 0.9 schema exactly:
 * child elements in the required order (loc, lastmod, changefreq, priority), then the Google image
 * extension. Each <lastmod> is the date that page's own content last changed (src/data/lastmod.json),
 * so editing one page updates only that page's date. Prerendered at build time (static data only).
 */
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export function GET() {
  const urls = seoRoutes().map((r) => {
    const images = [...new Set(r.images)]
      .map((src) => `\n    <image:image>\n      <image:loc>${esc(absUrl(src))}</image:loc>\n    </image:image>`)
      .join("");
    return `  <url>
    <loc>${esc(absUrl(r.path))}</loc>
    <lastmod>${lastmodFor(r.path)}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>${images}
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
