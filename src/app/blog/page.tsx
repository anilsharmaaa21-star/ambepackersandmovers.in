import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { CtaBand, PageHero } from "@/components/page/PageParts";
import { blogHref, posts, readMinutes } from "@/data/blog";
import { site } from "@/data/site";
import { JsonLd, pageSchema } from "@/lib/schema";
import { absUrl } from "@/lib/seo-routes";
import { social } from "@/lib/social";

const TITLE = "Moving guides and data for Delhi NCR";
const DESCRIPTION =
  "Practical guides for shifting house in Delhi, Gurugram and Greater Noida: truck rules, GRAP, society NOCs, costs and timing, backed by our own data.";

export const metadata: Metadata = {
  title: { absolute: `Blog: ${TITLE} | ${site.shortName}` },
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  ...social({ url: "/blog", title: `${site.name} blog: ${TITLE}`, description: DESCRIPTION }),
};

const date = (d: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(`${d}T12:00:00+05:30`));

export default function BlogIndex() {
  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${site.url}/blog#blog`,
    name: `${site.name} blog`,
    url: absUrl("/blog"),
    description: DESCRIPTION,
    inLanguage: "en-IN",
    publisher: { "@id": `${site.url}/#organization` },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      "@id": `${absUrl(blogHref(p.slug))}#article`,
      headline: p.title,
      url: absUrl(blogHref(p.slug)),
      datePublished: p.published,
      image: absUrl(p.ogImage),
    })),
  };

  return (
    <>
      <JsonLd data={blogLd} />
      <JsonLd data={pageSchema("CollectionPage", "/blog", `${site.name} blog`, DESCRIPTION, { mainEntity: { "@id": `${site.url}/blog#blog` } })} />

      <PageHero crumbs={[{ name: "Blog", href: "/blog" }]} eyebrow="Blog" title={TITLE} lead={DESCRIPTION} image="/images/labelled-moving-boxes.webp" />

      <section className="container-x py-10 md:py-16">
        <ul className="grid gap-5 md:grid-cols-2 md:gap-6">
          {posts.map((p, i) => (
            <li key={p.slug} data-reveal>
              <Link href={blogHref(p.slug)} className="group card lift flex h-full flex-col overflow-hidden p-0">
                <div className="relative aspect-[16/9] overflow-hidden bg-soft">
                  <Image src={p.hero.src} alt={p.hero.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="zoom-img object-cover" loading={i === 0 ? "eager" : "lazy"} />
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="eyebrow text-brand-600">{p.category}</p>
                  <h2 className="mt-2 font-heading text-[1.08rem] leading-snug font-bold text-navy-900 group-hover:text-brand-600 md:text-[1.2rem]">{p.title}</h2>
                  <p className="mt-2 flex-1 text-[0.9rem] text-muted md:text-[0.95rem]">{p.excerpt}</p>
                  <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted md:text-[13px]">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" aria-hidden /> <time dateTime={p.published}>{date(p.published)}</time></span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5" aria-hidden /> {readMinutes(p)} min read</span>
                    <span className="ml-auto inline-flex items-center gap-1 font-semibold text-brand-600">Read <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
