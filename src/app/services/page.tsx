import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import { CtaBand, PageHero } from "@/components/page/PageParts";
import { Process } from "@/components/home/Sections";
import { delay, SectionHeading } from "@/components/ui/primitives";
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
        <ul className="chip-row mt-5 md:mt-8">
          {services.map((s) => (
            <li key={s.slug}>
              <a href={`#${s.slug}`} className="chip chip-dark whitespace-nowrap hover:bg-white/15">{s.name}</a>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Detailed service rows */}
      <section className="section" aria-label="Service details">
        <div className="container-x space-y-12 md:space-y-20">
          {services.map((s, i) => {
            const d = serviceDetails[s.slug];
            const reverse = i % 2 === 1;
            return (
              <article key={s.slug} id={s.slug} className="grid scroll-mt-24 items-center gap-5 md:gap-8 lg:grid-cols-2 lg:gap-14">
                <div data-reveal className={`group relative aspect-[16/10] overflow-hidden rounded-[var(--radius-xl)] md:rounded-[var(--radius-2xl)] ${reverse ? "lg:order-2" : ""}`}>
                  <Image src={s.image} alt={`${s.name} by ${site.name}`} fill sizes="(min-width:1024px) 45vw, 100vw" className="zoom-img object-cover" />
                  <span className="pill-tag absolute top-3 left-3 md:top-5 md:left-5">{String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
                </div>
                <div data-reveal style={delay(1)}>
                  <p className="eyebrow mb-2 md:mb-3">{s.name}</p>
                  <h2 className="text-[1.3rem] leading-tight font-bold sm:text-[1.6rem] lg:text-[1.85rem]">{d.headline}</h2>
                  <p className="mt-3 t-lead md:mt-4">{d.body}</p>
                  <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 md:mt-6 md:gap-2.5">
                    {d.includes.map((x) => (
                      <li key={x} className="flex items-start gap-2 text-[0.8rem] leading-snug font-medium text-navy-900 sm:gap-2.5 sm:text-[0.95rem]">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                          <Check className="size-3.5" strokeWidth={3} aria-hidden />
                        </span>
                        {x}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 rounded-[var(--radius-md)] bg-soft px-3.5 py-2.5 text-[0.8rem] text-muted md:mt-6 md:px-4 md:py-3 md:text-sm">
                    <span className="font-semibold text-navy-900">Ideal for: </span>{d.idealFor}
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3 md:mt-7">
                    <Link href={serviceHref(s.slug)} className="btn btn-dark">
                      <span className="sm:hidden">View details</span><span className="hidden sm:inline">Explore {s.name}</span> <ArrowRight className="size-4" aria-hidden />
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
      <section className="bg-navy-900 py-10 md:py-20" aria-labelledby="extra-title">
        <div className="container-x grid items-center gap-5 md:gap-8 lg:grid-cols-[0.9fr_1.6fr]">
          <div>
            <p className="eyebrow mb-3 text-gold-400">Also included</p>
            <h2 id="extra-title" className="t-h2 text-white">Everything else your move needs</h2>
          </div>
          <ul data-reveal className="flex flex-wrap gap-2 md:gap-2.5">
            {extraServices.map((x) => (
              <li key={x} className="chip chip-dark py-1.5 text-[0.8rem] md:py-2 md:text-[0.95rem]">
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
          <ul className="grid gap-2.5 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {costFactors.map((c, i) => (
              <li key={c.title} data-reveal style={delay(i % 3)} className="card lift flex gap-3.5 p-4 md:block md:p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-600 font-display text-base font-semibold text-white md:size-11 md:rounded-2xl md:text-lg">
                  {i + 1}
                </span>
                <div className="min-w-0"><h3 className="t-h3 md:mt-4">{c.title}</h3>
                <p className="mt-1 text-[0.86rem] text-muted md:mt-2 md:text-[0.95rem]">{c.text}</p></div>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-2xl text-center text-[0.84rem] text-muted md:mt-8 md:text-[0.95rem]">
            You get a written quotation before the move. GST is billed as applicable, and there are no hidden charges on
            delivery day.
          </p>
        </div>
      </section>

      <Process />

      {/* FAQ */}
      <section className="pb-10 md:pb-20" aria-labelledby="sfaq-title">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="FAQ" title={<span id="sfaq-title">Questions about <span className="accent">our services</span></span>} />
          <div className="space-y-2.5">
            {servicesFaqs.map((f, i) => (
              <details key={f.q} data-reveal className="group rounded-[var(--radius-lg)] border border-line bg-white transition duration-300 hover:border-navy-700/30 open:shadow-[var(--shadow-card)]" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start gap-3 p-4 md:gap-4 md:p-6">
                  <span className="flex-1 font-heading text-[0.92rem] leading-snug font-semibold text-navy-900 md:text-[1.02rem]">{f.q}</span>
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-soft transition md:size-8 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                    <Plus className="size-4" aria-hidden />
                  </span>
                </summary>
                <p className="-mt-1 px-4 pb-5 text-[0.88rem] leading-relaxed text-muted md:px-6 md:pb-6 md:text-[0.95rem]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
