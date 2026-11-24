import { NextResponse, type NextRequest } from "next/server";
import { areas, branches, cityHubs, services } from "@/data/site";

/**
 * Real 404s for unknown URLs.
 * `/[location]` and `/services/[slug]` would otherwise accept any slug and render the not-found UI
 * with a 200 status (a "soft 404" that search engines index). Cache Components does not allow
 * `dynamicParams = false`, so unknown slugs are rewritten here to a path no route matches, which
 * Next.js answers with the site's not-found page and a proper 404 status.
 */
const TOP_LEVEL = new Set<string>([
  "about",
  "services",
  "contact",
  "privacy-policy",
  "terms-and-conditions",
  ...cityHubs.map((h) => h.slug),
  ...branches.map((b) => b.slug),
  ...areas.map((a) => a.slug),
]);
const SERVICE_SLUGS = new Set<string>(services.map((s) => s.slug));

export function proxy(request: NextRequest) {
  const parts = request.nextUrl.pathname.split("/").filter(Boolean);
  const known =
    parts.length === 0 ||
    (parts.length === 1 && TOP_LEVEL.has(parts[0])) ||
    (parts.length === 2 && parts[0] === "services" && SERVICE_SLUGS.has(parts[1]));
  // Deeper paths match no route at all, so Next.js already returns a 404 for them.
  if (known || parts.length > 2 || (parts.length === 2 && parts[0] !== "services")) return NextResponse.next();
  return NextResponse.rewrite(new URL("/__missing__/page", request.url));
}

export const config = {
  // Pages only: skip Next.js internals and any path with a file extension (images, txt, xml, icons).
  matcher: ["/((?!_next/|.*\\.[^/]+$).*)"],
};
