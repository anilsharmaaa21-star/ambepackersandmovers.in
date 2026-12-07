import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, Check, FileText, Mail, MapPin, Phone } from "lucide-react";
import { CtaBand, PageHero } from "@/components/page/PageParts";
import { Process, WhyChoose } from "@/components/home/Sections";
import { Testimonials } from "@/components/home/Sections2";
import { delay, SectionHeading } from "@/components/ui/primitives";
import { values } from "@/data/company";
import { areas, branches, haryanaAreas, reviewStats, serviceHref, services, site, type Region } from "@/data/site";
import { telHref } from "@/lib/contact";
import { JsonLd, pageSchema } from "@/lib/schema";
import { social } from "@/lib/social";

const title = "About Us";
const description = `${site.name} is a GST-registered Delhi NCR moving company with 16 branches in Delhi, Gurugram, Greater Noida and Hisar for home, office and vehicle moves.`;

export const metadata: Metadata = {
  title: { absolute: "About Ambe Packers and Movers | Delhi NCR Movers" },
  description,
  alternates: { canonical: "/about" },
  ...social({ url: "/about", title: `About ${site.name}`, description }),
};

const regions: Region[] = ["Delhi", "Gurugram", "Greater Noida", "Hisar"];

export default function AboutPage() {
  const stats = [
    { n: String(branches.length), label: "Branches in Delhi NCR & Hisar" },
    { n: `${reviewStats.count}+`, label: "Google reviews" },
    { n: `${reviewStats.avg}★`, label: "Average rating" },
    { n: "24×7", label: "Customer support" },
  ];

  return (
    <>
      <JsonLd data={pageSchema("AboutPage", "/about", `About ${site.name}`, description)} />
      <PageHero
        crumbs={[{ name: title, href: "/about" }]}
        eyebrow="About us"
        title={<>Moving Delhi NCR <span className="text-gold-400">with care.</span></>}
        lead={`${site.name} is a professionally managed relocation company with ${branches.length} branches across Delhi, Gurugram, Greater Noida and Hisar, offering safe home, office and vehicle moves to every corner of India.`}
        image="/images/bright-room-boxes.webp"
      />

      {/* Who we are */}
      <section className="section" aria-labelledby="who-title">
        <div className="container-x grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div data-reveal="left">
            <p className="eyebrow mb-3">Who we are</p>
            <h2 id="who-title" className="t-h2">
              A trusted name in <span className="accent">packing and moving</span>
            </h2>
            <div className="mt-3 space-y-3 t-lead sm:mt-4">
              <p>
                {site.name} is a Delhi-based relocation company known for professional standards and a
                customer-first approach. Our trained packers, loaders, drivers and supervisors handle every stage of
                your move, from planning and packing to transport, delivery and final placement.
              </p>
              <p>
                Today we operate {branches.length} local branches in Delhi, Gurugram, Greater Noida and Hisar. Each branch has its own team, so we can reach you quickly
                for a survey and move you on the date you choose, whether it is across the street or across the country.
              </p>
              <p>
                Backed by well-maintained vehicles, quality packing materials and transparent pricing, we aim to make
                every relocation smooth, safe and stress-free.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
              <Link href="/services" className="btn btn-dark">Our services</Link>
              <Link href="/contact" className="btn btn-outline">Contact us</Link>
            </div>
          </div>
          <div data-reveal="right" style={delay(1)} className="group relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] md:rounded-[var(--radius-2xl)]">
              <Image src="/images/family-unpacking.webp" alt="Family settling into their new home after a move" fill sizes="(min-width:1024px) 45vw, 100vw" className="zoom-img object-cover" />
            </div>
            <dl className="mt-3 grid grid-cols-4 gap-2 sm:mt-4 sm:gap-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-[var(--radius-md)] bg-soft px-1.5 py-3 text-center sm:rounded-[var(--radius-lg)] sm:p-4">
                  <dd className="font-display text-xl font-semibold text-navy-900 sm:text-3xl">{s.n}</dd>
                  <dt className="mt-1 text-[10.5px] leading-snug text-muted sm:text-[13px]">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Mission + values */}
      <section className="section bg-soft" aria-labelledby="values-title">
        <div className="container-x grid gap-6 md:gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div data-reveal>
            <p className="eyebrow mb-3">Our mission</p>
            <h2 id="values-title" className="t-h2">Relocation you can <span className="accent">trust completely</span></h2>
            <p className="mt-3 t-lead md:mt-5">
              Our mission is simple: move every home and business safely, on time and at a fair, upfront price, so our
              customers can focus on starting their new chapter instead of worrying about their belongings.
            </p>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2 md:gap-4">
            {values.map((v, i) => (
              <li key={v.title} data-reveal style={delay(i % 2)} className="card lift p-4 md:p-6">
                <span className="font-display text-base font-semibold text-brand-600 md:text-lg">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 t-h3 md:mt-2">{v.title}</h3>
                <p className="mt-1 text-[0.86rem] text-muted md:mt-2 md:text-[0.95rem]">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we do */}
      <section className="section" aria-labelledby="do-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we do"
            title={<span id="do-title">Complete relocation services <span className="accent">under one roof</span></span>}
            lead="One team for packing, moving, vehicle transport and storage, with a single point of contact throughout."
          />
          <ul className="grid gap-2.5 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.slug} data-reveal style={delay(i % 3)}>
                <Link href={serviceHref(s.slug)} className="group card lift flex h-full items-center gap-3 p-3 md:gap-4 md:p-4">
                  <Image src={s.image} alt="" width={96} height={96} className="size-16 shrink-0 rounded-[var(--radius-md)] object-cover md:size-20" />
                  <span className="flex-1">
                    <span className="block font-heading font-semibold text-navy-900 group-hover:text-brand-600">{s.name}</span>
                    <span className="mt-1 block text-sm leading-snug text-muted">{s.short}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-subtle transition group-hover:translate-x-1 group-hover:text-brand-600" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WhyChoose />

      {/* Network */}
      <section className="section" aria-labelledby="network-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our network"
            title={<span id="network-title">{branches.length} branches across <span className="accent">Delhi NCR &amp; Hisar</span></span>}
            lead="Local teams mean faster surveys, flexible dates and movers who know your area. Every branch also handles intercity and interstate moves."
          />
          <div className="scroller grid items-start gap-3 [--col:84%] md:grid-cols-2 md:items-stretch md:gap-5 xl:grid-cols-4">
            {regions.map((r, i) => {
              const list = branches.filter((b) => b.region === r);
              return (
                <div key={r} data-reveal style={delay(i)} className="card lift p-5 md:p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold md:text-xl">{r}</h3>
                    <span className="chip py-1 text-xs">{list.length} {list.length > 1 ? "branches" : "branch"}</span>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {list.map((b) => (
                      <li key={b.slug}>
                        <Link href={`/${b.slug}`} className="flex items-start gap-2 text-[0.95rem] text-navy-900 hover:text-brand-600">
                          <MapPin className="mt-1 size-4 shrink-0 text-brand-600" aria-hidden /> {b.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {r === "Delhi" && (
                    <p className="mt-4 border-t border-line pt-4 text-sm text-muted">
                      Also serving{" "}
                      {areas.map((a, i) => (
                        <span key={a.slug}>
                          <Link href={`/${a.slug}`} className="text-navy-900 underline-offset-4 hover:underline">{a.name}</Link>
                          {i < areas.length - 1 ? ", " : "."}
                        </span>
                      ))}
                    </p>
                  )}
                  {r === "Hisar" && (
                    <p className="mt-4 border-t border-line pt-4 text-sm text-muted">
                      Also serving{" "}
                      {haryanaAreas.map((a, i) => (
                        <span key={a.slug}>
                          <Link href={`/${a.slug}`} className="text-navy-900 underline-offset-4 hover:underline">{a.name}</Link>
                          {i < haryanaAreas.length - 1 ? ", " : "."}
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Process />

      {/* Company details (E-E-A-T) */}
      <section className="pb-10 md:pb-20" aria-labelledby="details-title">
        <div className="container-x">
          <div data-reveal className="grid gap-6 rounded-[var(--radius-xl)] bg-navy-900 p-5 text-white sm:p-8 md:gap-8 md:rounded-[var(--radius-2xl)] md:p-12 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <p className="eyebrow mb-3 text-gold-400">Company details</p>
              <h2 id="details-title" className="t-h2 text-white">Registered, verified and <span className="text-gold-400">easy to reach</span></h2>
              <p className="mt-3 text-[0.9rem] text-white/70 md:mt-4 md:text-base">
                We are a GST-registered business. Our branch details are listed on Google Business Profile, so you can
                read verified customer reviews before you book.
              </p>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2 md:gap-5">
              {[
                { icon: Building2, k: "Business name", v: site.name },
                { icon: FileText, k: "GSTIN", v: site.gstin },
                { icon: MapPin, k: "Head office", v: `${site.headOffice.street}, ${site.headOffice.locality} ${site.headOffice.postalCode}` },
                { icon: BadgeCheck, k: "Certifications", v: site.certifications.join(" · ") },
                { icon: Phone, k: "Phone", v: <><a href={telHref()} className="hover:text-gold-300">{site.phone.display}</a>, <a href={telHref(site.phoneAlt.tel)} className="hover:text-gold-300">{site.phoneAlt.display}</a></> },
                { icon: Mail, k: "Email", v: <a href={`mailto:${site.email}`} className="break-all hover:text-gold-300">{site.email}</a> },
              ].map(({ icon: Icon, k, v }) => (
                <div key={k} className="flex gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold-400"><Icon className="size-5" aria-hidden /></span>
                  <div>
                    <dt className="text-sm text-white/60">{k}</dt>
                    <dd className="mt-0.5 text-[0.9rem] font-medium md:text-base">{v}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-[0.8rem] text-muted md:mt-6 md:gap-x-8 md:gap-y-2 md:text-sm">
            {["Free pre-move survey", "Written quotation", "Transit insurance available", "No hidden charges"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="size-4 text-success" aria-hidden /> {t}</li>
            ))}
          </ul>
        </div>
      </section>

      <Testimonials />
      <CtaBand />
    </>
  );
}
