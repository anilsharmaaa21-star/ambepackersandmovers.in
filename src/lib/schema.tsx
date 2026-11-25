import { branches, mapsUrl, reviewStats, services, site, type Branch } from "@/data/site";

const ORG_ID = `${site.url}/#organization`;
const LOGO = {
  "@type": "ImageObject",
  "@id": `${site.url}/#logo`,
  url: `${site.url}/brand/ambe-packers-and-movers-logo.png`,
  width: 1200,
  height: 602,
  caption: site.name,
};
const IMAGE = `${site.url}/og/ambe-packers-and-movers.jpg`;
const LANGS = ["en", "hi"];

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
  image: IMAGE,
  logo: LOGO.url,
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  knowsLanguage: LANGS,
  parentOrganization: { "@id": ORG_ID },
  ...(b.rating && b.reviews
    ? { aggregateRating: { "@type": "AggregateRating", ratingValue: b.rating, reviewCount: b.reviews, bestRating: 5, worstRating: 1 } }
    : {}),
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
        alternateName: [site.shortName, "Ambe Packers & Movers"],
        description: "Packers and movers in Delhi, Gurugram, Greater Noida and Hisar with 16 branches.",
        publisher: { "@id": ORG_ID },
        inLanguage: "en-IN",
      },
      {
        "@type": "MovingCompany",
        "@id": ORG_ID,
        name: site.name,
        url: site.url,
        alternateName: site.shortName,
        description: `${site.name} is a GST-registered packers and movers company with ${branches.length} branches in Delhi, Gurugram, Greater Noida and Hisar, offering household shifting, office relocation, car and bike transport, packing and storage across India.`,
        logo: LOGO,
        image: IMAGE,
        email: site.email,
        telephone: site.phone.tel,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: site.phone.tel,
            email: site.email,
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
            hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" },
          },
          { "@type": "ContactPoint", contactType: "customer service", telephone: site.phoneAlt.tel, areaServed: "IN", availableLanguage: ["English", "Hindi"] },
        ],
        openingHoursSpecification: hoursSpec("7-23"),
        currenciesAccepted: "INR",
        knowsLanguage: LANGS,
        knowsAbout: ["House shifting", "Office relocation", "Car transportation", "Bike transportation", "Packing and unpacking", "Storage and warehousing", "Interstate relocation"],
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
        areaServed: ["Delhi", "Gurugram", "Greater Noida", "Noida", "Ghaziabad", "Faridabad", "Hisar", "India"].map((n) => ({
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
