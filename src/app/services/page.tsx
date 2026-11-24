import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import { CtaBand, PageHero } from "@/components/page/PageParts";
import { Process } from "@/components/home/Sections";
import { SectionHeading } from "@/components/ui/primitives";
import { costFactors, extraServices, serviceDetails, servicesFaqs } from "@/data/company";
import { serviceHref, services, site } from "@/data/site";
import { faqSchema, JsonLd, pageSchema } from "@/lib/schema";

const description =
  "Household shifting, office relocation, car and bike transportation, packing and unpacking, and storage. Complete moving services across Delhi, Gurugram, Greater Noida and India.";

export const metadata: Metadata = {
  title: "Moving Services – House Shifting, Office, Car & Bike, Storage",
  description,
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: `Moving Services | ${site.name}`, description },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={pageSchema("CollectionPage", "/services", `Moving services by ${site.name}`, description, {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.name,
              url: `${site.url}${serviceHref(s.slug)}`,
            })),
          },
        })}
      />
      <JsonLd data={faqSchema(servicesFaqs, "/services")} />

      <PageHero
        crumbs={[{ name: "Services", href: "/services" }]}
        eyebrow="Our services"
        title={<>Packing &amp; moving services, <span className="text-gold-400">built around you.</span></>}
        lead="From a single room to a full office, choose the service you need: complete door-to-door shifting, vehicle transport, packing only or storage. One team handles it all."
        image="/images/labelled-moving-boxes.webp"
      >
        <ul className="mt-8 flex flex-wrap gap-2">
          {services.map((s) => (
            <li key={s.slug}>
              <a href={`#${s.slug}`} className="chip chip-dark hover:bg-white/15">{s.name}</a>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Detailed service rows */}
      <section className="section" aria-label="Service details">
        <div className="container-x space-y-16 md:space-y-24">
          {services.map((s, i) => {
            const d = serviceDetails[s.slug];
            const reverse = i % 2 === 1;
            return (
              <article key={s.slug} id={s.slug} className="grid scroll-mt-32 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={`relative aspect-[16/11] overflow-hidden rounded-[var(--radius-2xl)] ${reverse ? "lg:order-2" : ""}`}>
                  <Image src={s.image} alt={`${s.name} by ${site.name}`} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
                  <span className="pill-tag absolute top-5 left-5">{String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
                </div>
                <div>
                  <p className="eyebrow mb-3">{s.name}</p>
                  <h2 className="text-2xl font-bold sm:text-3xl 2xl:text-[2.2rem]">{d.headline}</h2>
                  <p className="mt-4 t-lead">{d.body}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {d.includes.map((x) => (
                      <li key={x} className="flex items-start gap-2.5 text-[0.95rem] font-medium text-navy-900">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                          <Check className="size-3.5" strokeWidth={3} aria-hidden />
                        </span>
                        {x}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 rounded-[var(--radius-md)] bg-soft px-4 py-3 text-sm text-muted">
                    <span className="font-semibold text-navy-900">Ideal for: </span>{d.idealFor}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link href={serviceHref(s.slug)} className="btn btn-dark">
                      Explore {s.name} <ArrowRight className="size-4" aria-hidden />
                    </Link>
                    <Link href="/contact#quote" className="btn btn-outline">Get a quote</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Extra services */}
      <section className="bg-navy-900 py-14 md:py-20" aria-labelledby="extra-title">
        <div className="container-x grid items-center gap-8 lg:grid-cols-[0.9fr_1.6fr]">
          <div>
            <p className="eyebrow mb-3 text-gold-400">Also included</p>
            <h2 id="extra-title" className="t-h2 text-white">Everything else your move needs</h2>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {extraServices.map((x) => (
              <li key={x} className="chip chip-dark py-2 text-[0.95rem]">
                <Plus className="size-4 text-gold-400" aria-hidden /> {x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cost factors */}
      <section className="section" aria-labelledby="cost-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="Pricing"
            title={<span id="cost-title">What decides the <span className="accent">cost of your move</span></span>}
            lead="Every move is different, so we quote only after a free survey, in person or on a video call. Here is what we look at."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {costFactors.map((c, i) => (
              <li key={c.title} className="card p-6">
                <span className="grid size-11 place-items-center rounded-2xl bg-brand-600 font-display text-lg font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 t-h3">{c.title}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-2xl text-center text-[0.95rem] text-muted">
            You get a written quotation before the move. GST is billed as applicable, and there are no hidden charges on
            delivery day.
          </p>
        </div>
      </section>

      <Process />

      {/* FAQ */}
      <section className="pb-16 md:pb-24" aria-labelledby="sfaq-title">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="FAQ" title={<span id="sfaq-title">Questions about <span className="accent">our services</span></span>} />
          <div className="space-y-3">
            {servicesFaqs.map((f, i) => (
              <details key={f.q} className="group rounded-[var(--radius-lg)] border border-line bg-white open:shadow-[var(--shadow-card)]" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start gap-4 p-5 md:p-6">
                  <span className="flex-1 font-heading text-[1.02rem] font-semibold text-navy-900">{f.q}</span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-soft transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                    <Plus className="size-4" aria-hidden />
                  </span>
                </summary>
                <p className="-mt-1 px-5 pb-6 text-[0.95rem] leading-relaxed text-muted md:px-6">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
