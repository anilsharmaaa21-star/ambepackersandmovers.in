import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight, Check, Clock, Headset, MapPinned, Package, Phone, ReceiptText, ShieldCheck, Truck, Users,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/primitives";
import { features, steps, whyChoose } from "@/data/home";
import { branches, serviceHref, services, site } from "@/data/site";
import { telHref } from "@/lib/contact";

/* ---------------- Full-service feature cards ---------------- */
export function Features() {
  return (
    <section className="section container-x" aria-labelledby="features-title">
      <SectionHeading
        title={<span id="features-title">A full-service moving company in <span className="accent">Delhi NCR</span></span>}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <Link key={f.title} href={f.href} className="group relative isolate flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] p-5 2xl:min-h-[460px] 2xl:p-6">
            <Image src={f.image} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="-z-10 object-cover transition duration-700 group-hover:scale-105" />
            <div className="scrim absolute inset-0 -z-10" aria-hidden />
            <div className="flex items-start justify-between">
              <span className="pill-tag">{f.tag}</span>
              <span className="arrow-dot"><ArrowUpRight className="size-4" aria-hidden /></span>
            </div>
            <div className="text-white">
              <h3 className="text-xl font-bold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{f.text}</p>
            </div>
          </Link>
        ))}
        <div className="relative flex min-h-[400px] 2xl:min-h-[460px] flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] bg-brand-600 p-6 text-white">
          <div className="pointer-events-none absolute -right-14 -bottom-14 size-56 rounded-full border-[28px] border-white/10" aria-hidden />
          <span className="w-fit rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold">24×7 helpline</span>
          <div className="relative">
            <Headset className="mb-5 size-10 text-gold-300" aria-hidden />
            <h3 className="text-xl font-bold text-white">Customer Support</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              One dedicated coordinator keeps you updated from the survey to the last box.
            </p>
            <a href={telHref()} className="btn mt-6 w-full bg-white text-brand-700 hover:bg-cream">
              <Phone className="size-4" aria-hidden /> Talk to us now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
export function About() {
  const points = [
    "GST registered & transit-insured moves",
    "Free survey and written quotation",
    "Trained packers, loaders and drivers",
    "Room-wise labelling and unpacking",
    "Own trucks and car carriers",
    "11 branches across Delhi NCR",
  ];
  return (
    <section className="pb-16 md:pb-24" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow mb-4">About {site.name}</p>
          <h2 id="about-title" className="t-h2">
            <span className="accent">Trusted</span> packers and movers in Delhi, Gurugram &amp; Noida
          </h2>
          <div className="mt-6 space-y-4 t-lead">
            <p>
              {site.name} is a professionally managed relocation company offering dependable, secure and
              cost-effective packing and moving services. Our trained crew, quality packing materials and planned
              timelines keep your home and office goods safe from door to door.
            </p>
            <p>
              Whether it is a 1 BHK flat in Dwarka, a villa in Gurugram or a corporate office in Greater Noida,
              every move begins with a free survey and a clear quotation, so you know the price before we pack a single box.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[0.95rem] font-medium text-navy-900">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/about" className="btn btn-dark">More about us</Link>
            <Link href="#quote" className="btn btn-outline">Get a free quote</Link>
          </div>
        </div>

        <div className="relative pb-10 sm:pr-10">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-2xl)] sm:aspect-[5/5]">
            <Image src="/images/bright-room-boxes.webp" alt="Neatly packed and labelled cartons ready for shifting" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-2 left-4 w-[52%] overflow-hidden rounded-[var(--radius-xl)] border-[6px] border-white shadow-[var(--shadow-lift)] sm:left-auto sm:right-0 sm:bottom-0">
            <Image src="/images/family-unpacking.webp" alt="Couple unpacking in their new home" width={800} height={401} sizes="300px" className="aspect-[4/3] object-cover" />
          </div>
          <div className="absolute top-6 -left-2 rounded-[var(--radius-lg)] bg-white p-4 shadow-[var(--shadow-lift)] sm:-left-6">
            <p className="font-display text-4xl leading-none font-semibold text-brand-600">{branches.length}</p>
            <p className="mt-1 text-sm font-medium text-navy-900">Branches in<br />Delhi NCR</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services bento ---------------- */
export function Services() {
  const cls = [
    "md:row-span-2", // household – tall
    "", "", "", "",
    "md:col-span-2 md:col-start-2", // storage – wide, next to the estimate card
  ];
  return (
    <section className="pb-16 md:pb-24" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Services"
          title={<span id="services-title">Reliable packing &amp; moving services, <span className="accent">built around you</span></span>}
          lead="From a single room to a full corporate floor, choose the service you need and we handle the rest."
        />
        <div className="grid auto-rows-[280px] gap-4 md:grid-cols-3 2xl:auto-rows-[330px] 2xl:gap-5">
          {services.map((s, i) => (
            <Link key={s.slug} href={serviceHref(s.slug)} className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-[var(--radius-xl)] p-6 ${cls[i]}`}>
              <Image src={s.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="-z-10 object-cover transition duration-700 group-hover:scale-105" />
              <div className="scrim absolute inset-0 -z-10" aria-hidden />
              <span className="arrow-dot absolute top-5 right-5"><ArrowUpRight className="size-4" aria-hidden /></span>
              <h3 className="text-xl font-bold text-white md:text-2xl">{s.name}</h3>
              <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-white/80">{s.short}</p>
            </Link>
          ))}
          <div className="flex flex-col justify-between rounded-[var(--radius-xl)] bg-gold-400 p-6 md:col-span-1 md:row-start-3 md:col-start-1">
            <h3 className="text-2xl font-bold">Online estimate &amp; booking</h3>
            <p className="text-[0.95rem] text-navy-900/80">Share your move details and get a written quote with no hidden charges.</p>
            <Link href="#quote" className="btn btn-dark w-fit">Get my estimate</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why choose ---------------- */
const icons = { users: Users, package: Package, receipt: ReceiptText, shield: ShieldCheck, truck: Truck, map: MapPinned, clock: Clock, headset: Headset };

export function WhyChoose() {
  return (
    <section className="bg-navy-900 py-16 md:py-24" aria-labelledby="why-title">
      <div className="container-x">
        <SectionHeading
          dark
          eyebrow="Why choose us"
          title={<span id="why-title">Why choose <span className="accent-gold">{site.name}</span></span>}
          lead="Eight reasons families and businesses across Delhi NCR trust us with their move."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((w) => {
            const Icon = icons[w.icon];
            return (
              <li key={w.title} className="rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.04] p-6 transition hover:border-gold-400/40 hover:bg-white/[0.07]">
                <span className="grid size-12 place-items-center rounded-2xl bg-gold-400 text-navy-900">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{w.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
export function Process() {
  return (
    <section className="section" aria-labelledby="process-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="How it works"
          title={<span id="process-title">Your move in <span className="accent">4 simple steps</span></span>}
          lead="A clear plan, a dedicated crew and one point of contact, from the first call to the last box unpacked."
        />
        <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <span className="absolute top-10 right-[12%] left-[12%] hidden border-t-2 border-dashed border-line lg:block" aria-hidden />
          {steps.map((s, i) => (
            <li key={s.title} className="card relative p-6 pt-7">
              <span className="relative grid size-14 place-items-center rounded-2xl bg-brand-600 font-display text-2xl font-semibold text-white shadow-[var(--shadow-cta)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 t-h3">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
