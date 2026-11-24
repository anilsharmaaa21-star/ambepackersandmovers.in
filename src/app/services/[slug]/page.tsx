import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, Check, Clock, MapPin, Phone, Plus, ShieldCheck } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Md, mdToText } from "@/components/page/Md";
import { CtaBand, PageHero } from "@/components/page/PageParts";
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
  <h2 id={id} className="scroll-mt-32 text-[1.6rem] leading-tight font-bold sm:text-3xl 2xl:text-[2.1rem]">{children}</h2>
);

function Figure({ img, priority = false }: { img: ServiceImage; priority?: boolean }) {
  const tall = img.height > img.width;
  return (
    <figure className="my-8">
      <div className={`relative overflow-hidden rounded-[var(--radius-xl)] bg-soft ${tall ? "aspect-[4/3]" : "aspect-[16/9]"}`}>
        <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" loading={priority ? "eager" : "lazy"} />
      </div>
      <figcaption className="mt-2.5 flex flex-wrap justify-between gap-x-4 gap-y-1 text-[13px] text-muted">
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
    <div className="card my-6 overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-[0.94rem]">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="bg-navy-900 text-white">
              {columns.map((c, i) => (
                <th key={c} scope="col" className={`px-4 py-3.5 font-heading text-sm font-semibold ${i === 0 ? "" : ""}`}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri} className="border-b border-line last:border-0 odd:bg-white even:bg-soft/70">
                {r.map((cell, ci) =>
                  ci === 0 ? (
                    <th key={ci} scope="row" className="px-4 py-3 align-top font-semibold text-navy-900">{cell}</th>
                  ) : (
                    <td key={ci} className="px-4 py-3 align-top text-ink/85 tabular-nums">{cell}</td>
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
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={telHref()} className="btn btn-gold px-7 text-base"><Phone className="size-[18px]" aria-hidden /> Call {site.phone.display}</a>
          <a href={whatsappHref(`Hi, I need a quote for ${svc.name.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light px-7 text-base">
            <WhatsAppIcon className="size-[18px]" /> WhatsApp Us
          </a>
        </div>
      </PageHero>

      {/* Quick facts */}
      <div className="container-x relative z-10 -mt-8">
        <dl className="grid grid-cols-2 gap-3 rounded-[var(--radius-xl)] bg-white p-4 shadow-[var(--shadow-lift)] ring-1 ring-line sm:p-5 lg:grid-cols-4">
          {c.quickFacts.map((f) => (
            <div key={f.label} className="rounded-[var(--radius-md)] bg-soft px-4 py-3">
              <dt className="text-[13px] text-muted">{f.label}</dt>
              <dd className="mt-0.5 font-heading text-[0.98rem] font-semibold text-navy-900">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="container-x grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_380px] xl:gap-16 2xl:grid-cols-[minmax(0,1fr)_420px]">
        <article className="min-w-0 text-[1.02rem] leading-relaxed text-ink/85">
          {/* On this page */}
          <nav aria-label="On this page" className="mb-10 flex flex-wrap gap-2">
            {toc.map((t) => (
              <a key={t.id} href={`#${t.id}`} className="chip py-1.5 text-[13px] hover:border-navy-900">{t.label}</a>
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
          <section aria-labelledby="whats-included" className="mt-16">
            <H2 id="whats-included">{c.includes.heading}</H2>
            {c.includes.intro && <p className="mt-4"><Md text={c.includes.intro} /></p>}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.includes.items.map((it) => (
                <li key={it.title} className="card flex gap-3.5 p-5">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                    <Check className="size-4" strokeWidth={3} aria-hidden />
                  </span>
                  <span>
                    <span className="block font-heading font-semibold text-navy-900">{it.title}</span>
                    <span className="mt-1 block text-[0.94rem] leading-relaxed text-muted">{it.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Process */}
          <section aria-labelledby="process" className="mt-16">
            <H2 id="process">{c.process.heading}</H2>
            {c.process.intro && <p className="mt-4"><Md text={c.process.intro} /></p>}
            <ol className="relative mt-8 space-y-6 border-l-2 border-dashed border-line pl-8">
              {c.process.steps.map((s, i) => (
                <li key={s.title} className="relative">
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
                  <p className="mt-1.5 text-[0.97rem]">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Pricing */}
          <section aria-labelledby="charges" className="mt-16">
            <H2 id="charges">{c.pricing.heading}</H2>
            <p className="mt-4"><Md text={c.pricing.intro} /></p>
            <DataTable
              caption={c.pricing.heading}
              columns={c.pricing.columns}
              rows={c.pricing.rows.map((r) => [r.label, ...r.values])}
            />
            <RangeChart title={c.pricing.chart.title} bars={c.pricing.chart.bars} />
            <p className="mt-5 rounded-[var(--radius-md)] border-l-4 border-gold-400 bg-cream px-5 py-4 text-[0.94rem]">
              <Md text={c.pricing.note} />
            </p>
          </section>

          {/* Cost factors */}
          {c.costFactors && (
            <section aria-labelledby="cost-factors" className="mt-16">
              <H2 id="cost-factors">{c.costFactors.heading}</H2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {c.costFactors.items.map((f, i) => (
                  <li key={f.title} className="rounded-[var(--radius-lg)] bg-soft p-5">
                    <span className="font-display text-sm font-semibold text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1 font-heading font-semibold text-navy-900">{f.title}</h3>
                    <p className="mt-1.5 text-[0.94rem] text-muted">{f.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Comparison */}
          {c.comparison && (
            <section aria-labelledby="comparison" className="mt-16">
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
                <section key={d.heading} aria-labelledby={id} className="mt-16">
                  <H2 id={id}>{d.heading}</H2>
                  <div className="mt-5 space-y-4">
                    {d.paragraphs.map((p, j) => <p key={j}><Md text={p} /></p>)}
                  </div>
                  {d.bullets && (
                    <ul className="mt-5 space-y-2.5">
                      {d.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden />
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
            <section aria-labelledby="checklist" className="mt-16 rounded-[var(--radius-2xl)] bg-soft p-6 sm:p-8">
              <H2 id="checklist">{c.checklist.heading}</H2>
              {c.checklist.intro && <p className="mt-3"><Md text={c.checklist.intro} /></p>}
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {c.checklist.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 rounded-[var(--radius-md)] bg-white p-4 text-[0.95rem] text-navy-900 shadow-sm">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-[6px] border-2 border-brand-600" aria-hidden />
                    <span><Md text={it} /></span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Why us */}
          <section aria-labelledby="why-us" className="mt-16 rounded-[var(--radius-2xl)] bg-navy-900 p-6 text-white sm:p-10">
            <h2 id="why-us" className="text-[1.6rem] leading-tight font-bold text-white sm:text-3xl">{c.whyUs.heading}</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              {c.whyUs.points.map((p) => (
                <li key={p.title} className="flex gap-3.5">
                  <ShieldCheck className="mt-0.5 size-6 shrink-0 text-gold-400" aria-hidden />
                  <span>
                    <span className="block font-heading font-semibold text-white">{p.title}</span>
                    <span className="mt-1 block text-[0.94rem] text-white/70">{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Areas */}
          <section aria-labelledby="areas" className="mt-16">
            <H2 id="areas">{c.areas.heading}</H2>
            <p className="mt-4"><Md text={c.areas.paragraph} /></p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {branches.map((b) => (
                <li key={b.slug}>
                  <Link href={`/${b.slug}`} className="chip py-1.5 text-[13px] hover:border-navy-900">
                    <MapPin className="size-3.5 text-brand-600" aria-hidden /> {b.region === "Delhi" ? b.name : `${b.name}, ${b.region}`}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section aria-labelledby="faq" className="mt-16">
            <H2 id="faq">Frequently asked questions</H2>
            <div className="mt-6 space-y-3">
              {c.faqs.map((f, i) => (
                <details key={f.q} className="group rounded-[var(--radius-lg)] border border-line bg-white open:shadow-[var(--shadow-card)]" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-start gap-4 p-5">
                    <h3 className="flex-1 font-heading text-[1.02rem] font-semibold text-navy-900">{f.q}</h3>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-soft transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                      <Plus className="size-4" aria-hidden />
                    </span>
                  </summary>
                  <p className="-mt-1 px-5 pb-6 text-[0.96rem] leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Related */}
          <section aria-labelledby="related" className="mt-16">
            <H2 id="related">Related moving services</H2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {c.related.map((r) => {
                const s = services.find((x) => x.slug === r.slug);
                if (!s) return null;
                return (
                  <li key={r.slug}>
                    <Link href={serviceHref(s.slug)} className="group card flex h-full items-center gap-4 p-4 transition hover:shadow-[var(--shadow-lift)]">
                      <Image src={s.image} alt="" width={96} height={96} className="size-20 shrink-0 rounded-[var(--radius-md)] object-cover" />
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
        <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Get a quote">
          <div id="quote" className="scroll-mt-32 rounded-[var(--radius-xl)] bg-white p-6 shadow-[var(--shadow-lift)] ring-1 ring-line">
            <p className="text-center font-heading text-xl font-bold text-navy-900">Get a free {svc.name.toLowerCase()} quote</p>
            <p className="mt-1 mb-5 text-center text-sm text-muted">Free survey · Written quote · No hidden charges</p>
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
