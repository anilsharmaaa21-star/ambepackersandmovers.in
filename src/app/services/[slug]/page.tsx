import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, Check, Clock, MapPin, Phone, Plus, ShieldCheck } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Md, mdToText } from "@/components/page/Md";
import { CtaBand, HeroCtas, PageHero } from "@/components/page/PageParts";
import { RangeChart } from "@/components/page/RangeChart";
import { WhatsAppIcon } from "@/components/ui/primitives";
import { serviceContents } from "@/data/services";
import { serviceImages, type ServiceImage } from "@/data/services/images";
import { branches, serviceHref, services, site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/contact";
import { faqSchema, JsonLd, pageSchema } from "@/lib/schema";

export function generateStaticParams() {
  return Object.keys(serviceContents).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = serviceContents[slug];
  if (!c) return {};
  const path = serviceHref(slug);
  const img = serviceImages[slug]?.hero;
  return {
    // Titles are written ~55 chars with the keyword first; adding the brand would push them past ~60 chars.
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: c.metaTitle,
      description: c.metaDescription,
      images: img ? [{ url: img, alt: c.h1 }] : undefined,
    },
  };
}

/* ---------- small building blocks ---------- */

const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="t-h2-sm">{children}</h2>
);

function Figure({ img, priority = false }: { img: ServiceImage; priority?: boolean }) {
  const tall = img.height > img.width;
  return (
    <figure data-reveal className="my-6 md:my-8">
      <div className={`relative overflow-hidden rounded-[var(--radius-xl)] bg-soft ${tall ? "aspect-[4/3]" : "aspect-[16/9]"}`}>
        <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" loading={priority ? "eager" : "lazy"} />
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-0.5 text-xs text-muted md:mt-2.5 md:text-[13px]">
        <span>{img.alt}.</span>
        {img.credit && (
          <span>
            Photo:{" "}
            <a href={img.credit.url} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-navy-900">
              {img.credit.name}
            </a>{" "}
            on{" "}
            <a href={img.credit.sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-navy-900">
              {img.credit.source}
            </a>
          </span>
        )}
      </figcaption>
    </figure>
  );
}

function DataTable({ columns, rows, caption }: { columns: string[]; rows: string[][]; caption: string }) {
  return (
    <div data-reveal className="card my-5 overflow-hidden p-0 md:my-6">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left text-[0.84rem] md:text-[0.94rem]">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="bg-navy-900 text-white">
              {columns.map((c) => (
                <th key={c} scope="col" className="px-3 py-3 font-heading text-[0.8rem] font-semibold md:px-4 md:py-3.5 md:text-sm">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri} className="border-b border-line last:border-0 odd:bg-white even:bg-soft/70">
                {r.map((cell, ci) =>
                  ci === 0 ? (
                    <th key={ci} scope="row" className="px-3 py-2.5 align-top font-semibold text-navy-900 md:px-4 md:py-3">{cell}</th>
                  ) : (
                    <td key={ci} className="px-3 py-2.5 align-top text-ink/85 tabular-nums md:px-4 md:py-3">{cell}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------- page ---------- */

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  // All slugs come from generateStaticParams, so the full page is still prerendered into static HTML.
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ServiceBody params={params} />
    </Suspense>
  );
}

async function ServiceBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = serviceContents[slug];
  const svc = services.find((s) => s.slug === slug);
  if (!c || !svc) notFound();

  const imgs = serviceImages[slug];
  const path = serviceHref(slug);
  const toc = [
    { id: "overview", label: "Overview" },
    { id: "whats-included", label: "What’s included" },
    { id: "process", label: "Process" },
    { id: "charges", label: "Charges" },
    ...(c.comparison ? [{ id: "comparison", label: "Comparison" }] : []),
    { id: "guide", label: "Guide" },
    ...(c.checklist ? [{ id: "checklist", label: "Checklist" }] : []),
    { id: "faq", label: "FAQs" },
  ];

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${path}#service`,
    name: svc.name,
    serviceType: c.primaryKeyword,
    description: c.metaDescription,
    url: `${site.url}${path}`,
    image: `${site.url}${imgs.hero}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: ["Delhi", "Gurugram", "Greater Noida", "Noida", "Ghaziabad", "Faridabad"].map((n) => ({ "@type": "City", name: n })),
    availableChannel: { "@type": "ServiceChannel", servicePhone: site.phone.tel, serviceUrl: `${site.url}/contact` },
  };

  return (
    <>
      <JsonLd data={serviceLd} />
      <JsonLd data={pageSchema("WebPage", path, c.metaTitle, c.metaDescription, { mainEntity: { "@id": `${site.url}${path}#service` }, primaryImageOfPage: `${site.url}${imgs.hero}` })} />
      <JsonLd data={faqSchema(c.faqs, path)} />

      <PageHero
        crumbs={[{ name: "Services", href: "/services" }, { name: svc.name, href: path }]}
        eyebrow={svc.name}
        title={c.h1}
        lead={c.heroLead}
        image={imgs.hero}
      >
        <HeroCtas whatsapp={whatsappHref(`Hi, I need a quote for ${svc.name.toLowerCase()}.`)} />
      </PageHero>

      {/* Quick facts */}
      <div className="container-x relative z-10 -mt-5 md:-mt-8">
        <dl className="grid grid-cols-2 gap-2 rounded-[var(--radius-xl)] bg-white p-2.5 shadow-[var(--shadow-lift)] ring-1 ring-line sm:gap-3 sm:p-5 lg:grid-cols-4">
          {c.quickFacts.map((f) => (
            <div key={f.label} className="rounded-[var(--radius-md)] bg-soft px-3 py-2.5 sm:px-4 sm:py-3">
              <dt className="text-[11px] text-muted sm:text-[13px]">{f.label}</dt>
              <dd className="mt-0.5 font-heading text-[0.84rem] leading-snug font-semibold text-navy-900 sm:text-[0.98rem]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="container-x grid gap-10 py-10 md:py-16 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-14">
        <article className="t-body min-w-0">
          {/* On this page */}
          <nav aria-label="On this page" className="chip-row mb-8 md:mb-10">
            {toc.map((t) => (
              <a key={t.id} href={`#${t.id}`} className="chip py-1.5 text-[13px] whitespace-nowrap hover:border-navy-900">{t.label}</a>
            ))}
          </nav>

          {/* Intro */}
          <section aria-labelledby="overview">
            <H2 id="overview">{c.intro.heading}</H2>
            <div className="mt-5 space-y-4">
              {c.intro.paragraphs.map((p, i) => <p key={i}><Md text={p} /></p>)}
            </div>
            {imgs.gallery[0] && <Figure img={imgs.gallery[0]} />}
          </section>

          {/* Includes */}
          <section aria-labelledby="whats-included" className="mt-12 md:mt-14">
            <H2 id="whats-included">{c.includes.heading}</H2>
            {c.includes.intro && <p className="mt-4"><Md text={c.includes.intro} /></p>}
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 md:mt-6 md:gap-3">
              {c.includes.items.map((it) => (
                <li key={it.title} data-reveal className="card lift flex gap-3 p-4 md:gap-3.5 md:p-5">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                    <Check className="size-4" strokeWidth={3} aria-hidden />
                  </span>
                  <span>
                    <span className="block font-heading font-semibold text-navy-900">{it.title}</span>
                    <span className="mt-1 block text-[0.88rem] leading-relaxed text-muted md:text-[0.94rem]">{it.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Process */}
          <section aria-labelledby="process" className="mt-12 md:mt-14">
            <H2 id="process">{c.process.heading}</H2>
            {c.process.intro && <p className="mt-4"><Md text={c.process.intro} /></p>}
            <ol className="relative mt-6 space-y-5 border-l-2 border-dashed border-line pl-8 md:mt-8 md:space-y-6">
              {c.process.steps.map((s, i) => (
                <li key={s.title} data-reveal className="relative">
                  <span className="absolute top-0 -left-[3.05rem] grid size-10 place-items-center rounded-full bg-brand-600 font-display text-base font-semibold text-white ring-4 ring-white">
                    {i + 1}
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="t-h3">{s.title}</h3>
                    {s.duration && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-soft px-2.5 py-0.5 text-xs font-medium text-muted">
                        <Clock className="size-3" aria-hidden /> {s.duration}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[0.9rem] md:mt-1.5 md:text-[0.97rem]">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Pricing */}
          <section aria-labelledby="charges" className="mt-12 md:mt-14">
            <H2 id="charges">{c.pricing.heading}</H2>
            <p className="mt-4"><Md text={c.pricing.intro} /></p>
            <DataTable
              caption={c.pricing.heading}
              columns={c.pricing.columns}
              rows={c.pricing.rows.map((r) => [r.label, ...r.values])}
            />
            <RangeChart title={c.pricing.chart.title} bars={c.pricing.chart.bars} />
            <p className="mt-5 rounded-[var(--radius-md)] border-l-4 border-gold-400 bg-cream px-4 py-3 text-[0.86rem] md:px-5 md:py-4 md:text-[0.94rem]">
              <Md text={c.pricing.note} />
            </p>
          </section>

          {/* Cost factors */}
          {c.costFactors && (
            <section aria-labelledby="cost-factors" className="mt-12 md:mt-14">
              <H2 id="cost-factors">{c.costFactors.heading}</H2>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 md:mt-6 md:gap-3">
                {c.costFactors.items.map((f, i) => (
                  <li key={f.title} data-reveal className="lift rounded-[var(--radius-lg)] bg-soft p-4 md:p-5">
                    <span className="font-display text-sm font-semibold text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1 font-heading font-semibold text-navy-900">{f.title}</h3>
                    <p className="mt-1 text-[0.88rem] text-muted md:mt-1.5 md:text-[0.94rem]">{f.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Comparison */}
          {c.comparison && (
            <section aria-labelledby="comparison" className="mt-12 md:mt-14">
              <H2 id="comparison">{c.comparison.heading}</H2>
              {c.comparison.intro && <p className="mt-4"><Md text={c.comparison.intro} /></p>}
              <DataTable caption={c.comparison.heading} columns={c.comparison.columns} rows={c.comparison.rows} />
            </section>
          )}

          {/* Deep dive */}
          <div id="guide" className="scroll-mt-32">
            {c.deepDive.map((d, i) => {
              const id = `guide-${i + 1}`;
              return (
                <section key={d.heading} aria-labelledby={id} className="mt-12 md:mt-14">
                  <H2 id={id}>{d.heading}</H2>
                  <div className="mt-5 space-y-4">
                    {d.paragraphs.map((p, j) => <p key={j}><Md text={p} /></p>)}
                  </div>
                  {d.bullets && (
                    <ul className="mt-5 space-y-2.5">
                      {d.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-600 md:mt-2.5" aria-hidden />
                          <span><Md text={b} /></span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {i === 0 && imgs.gallery[1] && <Figure img={imgs.gallery[1]} />}
                </section>
              );
            })}
          </div>

          {/* Checklist */}
          {c.checklist && (
            <section aria-labelledby="checklist" className="mt-12 md:mt-14 rounded-[var(--radius-xl)] bg-soft p-5 sm:p-8 md:rounded-[var(--radius-2xl)]">
              <H2 id="checklist">{c.checklist.heading}</H2>
              {c.checklist.intro && <p className="mt-3"><Md text={c.checklist.intro} /></p>}
              <ul className="mt-5 grid gap-2 sm:grid-cols-2 md:mt-6 md:gap-3">
                {c.checklist.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 rounded-[var(--radius-md)] bg-white p-3.5 text-[0.88rem] text-navy-900 shadow-sm md:p-4 md:text-[0.95rem]">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-[6px] border-2 border-brand-600" aria-hidden />
                    <span><Md text={it} /></span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Why us */}
          <section aria-labelledby="why-us" className="mt-12 md:mt-14 rounded-[var(--radius-xl)] bg-navy-900 p-5 text-white sm:p-8 md:rounded-[var(--radius-2xl)] md:p-10" data-reveal>
            <h2 id="why-us" className="text-[1.3rem] leading-tight font-bold text-white sm:text-[1.6rem] lg:text-[1.75rem]">{c.whyUs.heading}</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 md:mt-6 md:gap-5">
              {c.whyUs.points.map((p) => (
                <li key={p.title} className="flex gap-3.5">
                  <ShieldCheck className="mt-0.5 size-6 shrink-0 text-gold-400" aria-hidden />
                  <span>
                    <span className="block font-heading font-semibold text-white">{p.title}</span>
                    <span className="mt-1 block text-[0.86rem] text-white/70 md:text-[0.94rem]">{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Areas */}
          <section aria-labelledby="areas" className="mt-12 md:mt-14">
            <H2 id="areas">{c.areas.heading}</H2>
            <p className="mt-4"><Md text={c.areas.paragraph} /></p>
            <ul className="mt-5 flex flex-wrap gap-2 md:mt-6">
              {branches.map((b) => (
                <li key={b.slug}>
                  <Link href={`/${b.slug}`} className="chip py-1.5 text-[13px] whitespace-nowrap hover:border-navy-900">
                    <MapPin className="size-3.5 text-brand-600" aria-hidden /> {b.region === "Delhi" ? b.name : `${b.name}, ${b.region}`}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section aria-labelledby="faq" className="mt-12 md:mt-14">
            <H2 id="faq">Frequently asked questions</H2>
            <div className="mt-5 space-y-2.5 md:mt-6">
              {c.faqs.map((f, i) => (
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

          {/* Related */}
          <section aria-labelledby="related" className="mt-12 md:mt-14">
            <H2 id="related">Related moving services</H2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 md:mt-6 md:gap-4">
              {c.related.map((r) => {
                const s = services.find((x) => x.slug === r.slug);
                if (!s) return null;
                return (
                  <li key={r.slug} data-reveal>
                    <Link href={serviceHref(s.slug)} className="group card lift flex h-full items-center gap-3 p-3 md:gap-4 md:p-4">
                      <Image src={s.image} alt="" width={96} height={96} className="size-16 shrink-0 rounded-[var(--radius-md)] object-cover md:size-20" />
                      <span className="flex-1">
                        <span className="block font-heading font-semibold text-navy-900 group-hover:text-brand-600">{r.anchor}</span>
                        <span className="mt-1 block text-sm leading-snug text-muted">{s.short}</span>
                      </span>
                      <ArrowRight className="size-5 shrink-0 text-subtle transition group-hover:translate-x-1 group-hover:text-brand-600" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </article>

        {/* Sidebar */}
        <aside data-reveal className="lg:sticky lg:top-24 lg:self-start" aria-label="Get a quote">
          <div id="quote" className="scroll-mt-24 rounded-[var(--radius-xl)] bg-white p-4 shadow-[var(--shadow-lift)] ring-1 ring-line sm:p-6">
            <p className="text-center font-heading text-lg font-bold text-navy-900 sm:text-xl">Get a free {svc.name.toLowerCase()} quote</p>
            <p className="mt-1 mb-4 text-center text-[0.8rem] text-muted sm:mb-5 sm:text-sm">Free survey · Written quote · No hidden charges</p>
            <QuoteForm idPrefix={`svc-${slug}`} defaultService={svc.name} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href={telHref()} className="btn btn-dark btn-sm"><Phone className="size-4" aria-hidden /> Call now</a>
            <a href={whatsappHref(`Hi, I need a quote for ${svc.name.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          </div>
        </aside>
      </div>

      <CtaBand
        title={<>Ready to book <span className="accent">{svc.name.toLowerCase()}</span>?</>}
        text={mdToText(`Tell us what you need moved and where. We arrange a free survey and send a written quotation for your ${svc.name.toLowerCase()}, with no hidden charges.`)}
      />
    </>
  );
}
