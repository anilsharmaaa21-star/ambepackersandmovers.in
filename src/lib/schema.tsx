import { branches, mapsUrl, reviewStats, services, site, type Branch } from "@/data/site";

const ORG_ID = `${site.url}/#organization`;

const hoursSpec = (h: Branch["hours"]) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: h === "24h" ? "00:00" : "07:00",
  closes: h === "24h" ? "23:59" : h === "7-22" ? "22:00" : "23:00",
});

export const branchSchema = (b: Branch) => ({
  "@type": "MovingCompany",
  "@id": `${site.url}/${b.slug}#business`,
  name: `${site.name} – ${b.name}`,
  url: `${site.url}/${b.slug}`,
  telephone: b.phone.tel,
  email: site.email,
  image: `${site.url}/images/hero-movers-loading.webp`,
  logo: `${site.url}/brand/ambe-packers-and-movers-logo.png`,
  priceRange: "₹₹",
  parentOrganization: { "@id": ORG_ID },
  address: {
    "@type": "PostalAddress",
    streetAddress: b.street,
    addressLocality: b.locality,
    addressRegion: b.state,
    postalCode: b.postalCode,
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng },
  hasMap: mapsUrl(b.cid),
  openingHoursSpecification: hoursSpec(b.hours),
});

export function homeSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-IN",
      },
      {
        "@type": "MovingCompany",
        "@id": ORG_ID,
        name: site.name,
        url: site.url,
        logo: `${site.url}/brand/ambe-packers-and-movers-logo.png`,
        image: `${site.url}/images/hero-movers-loading.webp`,
        email: site.email,
        telephone: site.phone.tel,
        taxID: site.gstin,
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.headOffice.street,
          addressLocality: "New Delhi",
          addressRegion: site.headOffice.region,
          postalCode: site.headOffice.postalCode,
          addressCountry: "IN",
        },
        areaServed: ["Delhi", "Gurugram", "Greater Noida", "Noida", "Ghaziabad", "Faridabad", "India"].map((n) => ({
          "@type": "Place",
          name: n,
        })),
        sameAs: Object.values(site.social),
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: reviewStats.avg,
          reviewCount: reviewStats.count,
          bestRating: 5,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Moving services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` },
          })),
        },
        department: branches.map(branchSchema),
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export function breadcrumbSchema(trail: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.href === "/" ? "" : c.href}`,
    })),
  };
}

/** WebPage-type schema (AboutPage, ContactPage, CollectionPage, WebPage) linked to the organization. */
export function pageSchema(type: string, path: string, name: string, description: string, extra: object = {}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${site.url}${path}#webpage`,
    url: `${site.url}${path}`,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": ORG_ID },
    ...extra,
  };
}

export function faqSchema(faqs: { q: string; a: string }[], path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}${path}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
