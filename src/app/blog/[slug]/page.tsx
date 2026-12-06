import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, CalendarDays, Clock, Plus } from "lucide-react";
import { BlogBlocks } from "@/components/blog/BlogBlocks";
import { BlogLeadCard } from "@/components/blog/BlogLeadCard";
import { mdToText } from "@/components/page/Md";
import { CtaBand, PageHero } from "@/components/page/PageParts";
import { blogHref, postBySlug, posts, readMinutes, wordCount } from "@/data/blog";
import { site } from "@/data/site";
import { faqSchema, JsonLd, pageSchema } from "@/lib/schema";
import { absUrl, lastmodFor } from "@/lib/seo-routes";
import { social } from "@/lib/social";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug[slug];
  if (!p) return {};
  const path = blogHref(slug);
  const s = social({
    url: path,
    title: p.metaTitle,
    description: p.metaDescription,
    images: [{ url: p.ogImage, width: 1200, height: 630, alt: p.hero.alt }],
  });
  return {
    title: { absolute: p.metaTitle },
    description: p.metaDescription,
    keywords: [p.primaryKeyword, ...p.keywords],
    alternates: { canonical: path },
    ...s,
    openGraph: {
      ...s.openGraph,
      type: "article",
      publishedTime: p.published,
      modifiedTime: lastmodFor(path),
      authors: [site.url],
      section: p.category,
      tags: p.keywords,
    },
  };
}

const longDate = (d: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(`${d}T12:00:00+05:30`));

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <PostBody params={params} />
    </Suspense>
  );
}

async function PostBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = postBySlug[slug];
  if (!p) notFound();

  const path = blogHref(slug);
  const url = absUrl(path);
  const updated = lastmodFor(path);
  const toc = p.blocks.flatMap((b) => (b.type === "h2" ? [{ id: b.id, label: b.text }] : []));
  const c = p.hero.credit;

  const isGrap = slug === "house-shifting-delhi-grap-truck-rules";

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: p.title,
    description: p.metaDescription,
    image: [absUrl(p.ogImage), absUrl(p.hero.src)],
    datePublished: p.published,
    dateModified: updated,
    inLanguage: "en-IN",
    articleSection: p.category,
    keywords: [p.primaryKeyword, ...p.keywords].join(", "),
    wordCount: wordCount(p),
    author: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url },
    publisher: { "@id": `${site.url}/#organization` },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    isPartOf: { "@type": "Blog", "@id": `${site.url}/blog#blog`, name: `${site.name} blog`, url: absUrl("/blog") },
    citation: p.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url, publisher: s.publisher })),
    about: isGrap
      ? [{ "@type": "Thing", name: "Graded Response Action Plan (GRAP)" }, { "@type": "Thing", name: "House shifting in Delhi NCR" }]
      : [{ "@type": "Thing", name: p.primaryKeyword }, { "@type": "Thing", name: "House shifting in Delhi NCR" }],
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={pageSchema("WebPage", path, p.metaTitle, p.metaDescription, { mainEntity: { "@id": `${url}#article` }, primaryImageOfPage: absUrl(p.hero.src), datePublished: p.published, dateModified: updated })} />
      <JsonLd data={faqSchema(p.faqs, path)} />

      <PageHero
        crumbs={[{ name: "Blog", href: "/blog" }, { name: p.crumb, href: path }]}
        eyebrow={p.category}
        title={p.title}
        lead={p.lead}
        image={p.hero.src}
        imageCredit={
          c && (
            <>
              Photo: <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer nofollow">{c.name}</a>, {c.source}
              {c.license && <>, {c.licenseUrl ? <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer nofollow">{c.license}</a> : c.license}</>}
            </>
          )
        }
      >
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-white/80 sm:text-sm">
          <li>By <Link href="/about" className="font-medium text-white underline-offset-2 hover:underline">{site.name}</Link></li>
          <li className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" aria-hidden /> <time dateTime={p.published}>{longDate(p.published)}</time></li>
          {updated !== p.published && <li>Updated <time dateTime={updated}>{longDate(updated)}</time></li>}
          <li className="inline-flex items-center gap-1.5"><Clock className="size-4" aria-hidden /> {readMinutes(p)} min read</li>
        </ul>
      </PageHero>

      <div className="container-x grid gap-10 py-10 md:py-16 lg:grid-cols-[minmax(0,1fr)_340px] xl:gap-14">
        <article className="t-body min-w-0 max-w-[760px]">
          <nav aria-label="In this guide" className="rounded-[var(--radius-lg)] bg-soft p-4 md:p-5">
            <p className="font-heading text-sm font-semibold text-navy-900">In this guide</p>
            <ol className="mt-2 space-y-1.5 text-[0.88rem] md:text-[0.94rem]">
              {[...toc, { id: "faq", label: "Frequently asked questions" }, { id: "sources", label: "Sources and method" }].map((t, i) => (
                <li key={t.id} className="flex gap-2">
                  <span className="font-display text-brand-600 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <a href={`#${t.id}`} className="text-navy-900 hover:text-brand-600 hover:underline">{t.label}</a>
                </li>
              ))}
            </ol>
          </nav>

          <BlogBlocks
            blocks={p.blocks}
            slotBefore={p.cta.inlineBefore}
            slot={
              <div className="my-10 lg:hidden">
                <BlogLeadCard idPrefix={`blog-inline-${slug}`} title={p.cta.title} text={p.cta.text} source={p.title} />
              </div>
            }
          />

          <section aria-labelledby="faq" className="mt-12 md:mt-14">
            <h2 id="faq" className="t-h2-sm scroll-mt-28">Frequently asked questions</h2>
            <div className="mt-5 space-y-2.5 md:mt-6">
              {p.faqs.map((f, i) => (
                <details key={f.q} data-reveal className="group rounded-[var(--radius-lg)] border border-line bg-white transition duration-300 hover:border-navy-700/30 open:shadow-[var(--shadow-card)]" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-start gap-3 p-4 md:gap-4 md:p-5">
                    <h3 className="flex-1 font-heading text-[0.92rem] leading-snug font-semibold text-navy-900 md:text-[1.02rem]">{f.q}</h3>
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-soft transition md:size-8 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                      <Plus className="size-4" aria-hidden />
                    </span>
                  </summary>
                  <p className="-mt-1 px-4 pb-5 text-[0.88rem] leading-relaxed text-muted md:px-5 md:pb-6 md:text-[0.96rem]">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section aria-labelledby="sources" className="mt-12 md:mt-14">
            <h2 id="sources" className="t-h2-sm scroll-mt-28">Sources and method</h2>
            <p className="mt-4 text-[0.9rem] md:text-[0.96rem]">
              {isGrap
                ? `The AQI counts and hourly figures in this guide are our own analysis of modelled data, described under each table. Rules are taken from the orders and reports below; we checked them on ${longDate(updated)}. GRAP orders change at short notice, so confirm the stage in force before your moving day.`
                : `Indicative price ranges match our published Delhi NCR moving rates, and the official portals and references below were checked on ${longDate(updated)}. Final charges are confirmed in writing after a free pre-move survey.`}
            </p>
            <ol className="mt-4 space-y-2 text-[0.84rem] text-muted md:text-[0.9rem]">
              {p.sources.map((s, i) => (
                <li key={s.url} className="flex gap-2.5">
                  <span className="tabular-nums">{i + 1}.</span>
                  <span>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium text-navy-900 underline decoration-line underline-offset-2 hover:text-brand-600">{s.title}</a>
                    {" "}· {s.publisher}{s.date ? `, ${s.date}` : ""}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="related" className="mt-12 md:mt-14">
            <h2 id="related" className="t-h2-sm">Related pages</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {p.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="group card lift flex h-full items-center gap-3 p-4">
                    <span className="flex-1 font-heading font-semibold text-navy-900 group-hover:text-brand-600">{r.anchor}</span>
                    <ArrowRight className="size-5 shrink-0 text-subtle transition group-hover:translate-x-1 group-hover:text-brand-600" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>

        {/* Desktop: lead form stays in view while reading. Phones get the inline copy inside the article. */}
        <aside className="hidden lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:pb-1" aria-label="Get a free moving quote">
          <div id="quote" className="scroll-mt-24">
            <BlogLeadCard idPrefix={`blog-side-${slug}`} title={p.cta.title} text={p.cta.text} source={p.title} />
          </div>
        </aside>
      </div>

      <CtaBand
        title={isGrap ? <>Moving this winter? <span className="accent">We plan around GRAP.</span></> : <>Planning a move in <span className="accent">Delhi NCR?</span></>}
        text={mdToText(
          isGrap
            ? "Tell us your route and date. We arrange a free survey, pick a vehicle that is allowed on your route and send a written quotation with no hidden charges."
            : "Tell us your move size, floor access and destination. We arrange a free survey and send a written quotation with no hidden charges.",
        )}
      />
    </>
  );
}
