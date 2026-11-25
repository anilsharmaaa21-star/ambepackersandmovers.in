import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight, Check, Clock, Headset, MapPinned, Package, Phone, ReceiptText, ShieldCheck, Truck, Users,
} from "lucide-react";
import { delay, SectionHeading } from "@/components/ui/primitives";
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
      <div className="scroller grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
        {features.map((f, i) => (
          <Link key={f.title} href={f.href} data-reveal style={delay(i)} className="lift group relative isolate flex min-h-[270px] flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] p-4 md:min-h-[320px] lg:min-h-[340px]">
            <Image src={f.image} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="zoom-img -z-10 object-cover" />
            <div className="scrim absolute inset-0 -z-10 transition duration-500 group-hover:opacity-90" aria-hidden />
            <div className="flex items-start justify-between">
              <span className="pill-tag">{f.tag}</span>
              <span className="arrow-dot"><ArrowUpRight className="size-4" aria-hidden /></span>
            </div>
            <div className="text-white transition duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-1">
              <h3 className="text-lg font-bold text-white">{f.title}</h3>
              <p className="mt-1.5 text-[0.85rem] leading-relaxed text-white/80">{f.text}</p>
            </div>
          </Link>
        ))}
        <div data-reveal style={delay(features.length)} className="lift group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] bg-brand-600 p-4 text-white md:min-h-[320px] md:p-5 lg:min-h-[340px]">
          <div className="pointer-events-none absolute -right-14 -bottom-14 size-56 rounded-full border-[28px] border-white/10 transition duration-700 group-hover:scale-125" aria-hidden />
          <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">24×7 helpline</span>
          <div className="relative">
            <Headset className="mb-4 size-8 text-gold-300 transition duration-500 group-hover:-rotate-12 group-hover:scale-110" aria-hidden />
            <h3 className="text-lg font-bold text-white">Customer Support</h3>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-white/85">
              One dedicated coordinator keeps you updated from the survey to the last box.
            </p>
            <a href={telHref()} className="btn btn-sm mt-5 w-full bg-white text-brand-700 hover:bg-cream">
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
    "16 branches in Delhi NCR & Hisar",
  ];
  return (
    <section className="pb-10 md:pb-20" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div data-reveal="left">
          <p className="eyebrow mb-3">About {site.name}</p>
          <h2 id="about-title" className="t-h2">
            <span className="accent">Trusted</span> packers and movers in Delhi, Gurugram &amp; Noida
          </h2>
          <div className="mt-3 space-y-3 t-lead sm:mt-4">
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
          <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2 sm:mt-6 sm:gap-2.5">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2 text-[0.8rem] leading-snug font-medium text-navy-900 sm:gap-2.5 sm:text-[0.9rem]">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:gap-3">
            <Link href="/about" className="btn btn-dark">More about us</Link>
            <Link href="#quote" className="btn btn-outline">Get a free quote</Link>
          </div>
        </div>

        <div data-reveal="right" style={delay(1)} className="group relative mx-auto w-full max-w-[540px] pb-6 sm:pb-8 sm:pr-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] sm:aspect-[6/5] sm:rounded-[var(--radius-2xl)]">
            <Image src="/images/bright-room-boxes.webp" alt="Neatly packed and labelled cartons ready for shifting" fill sizes="(min-width:1024px) 45vw, 100vw" className="zoom-img object-cover" />
          </div>
          <div style={delay(12, 100)} className="float-y absolute right-0 -bottom-1 w-[42%] overflow-hidden rounded-[var(--radius-lg)] border-4 sm:w-[46%] sm:rounded-[var(--radius-xl)] sm:border-[5px] border-white shadow-[var(--shadow-lift)] sm:bottom-0">
            <Image src="/images/family-unpacking.webp" alt="Couple unpacking in their new home" width={800} height={401} sizes="300px" className="aspect-[4/3] object-cover" />
          </div>
          <div className="float-y absolute top-4 -left-1 rounded-[var(--radius-lg)] bg-white px-3 py-2 shadow-[var(--shadow-lift)] sm:top-5 sm:-left-6 sm:px-4 sm:py-3">
            <p className="font-display text-3xl leading-none font-semibold text-brand-600">{branches.length}</p>
            <p className="mt-1 text-[0.8rem] font-medium text-navy-900">Branches in<br />Delhi NCR</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services bento ---------------- */
export function Services() {
  const cls = [
    "row-span-2", // household – tall
    "", "", "", "",
    "col-span-2 md:col-start-2", // storage – wide, next to the estimate card
  ];
  return (
    <section className="pb-10 md:pb-20" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Services"
          title={<span id="services-title">Reliable packing &amp; moving services, <span className="accent">built around you</span></span>}
          lead="From a single room to a full corporate floor, choose the service you need and we handle the rest."
        />
        <div className="grid grid-cols-2 auto-rows-[150px] gap-3 sm:auto-rows-[190px] md:grid-cols-3 md:auto-rows-[230px] md:gap-4 lg:auto-rows-[240px]">
          {services.map((s, i) => (
            <Link key={s.slug} href={serviceHref(s.slug)} data-reveal style={delay(i)} className={`lift group relative isolate flex flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] p-3.5 sm:p-5 md:rounded-[var(--radius-xl)] ${cls[i]}`}>
              <Image src={s.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="zoom-img -z-10 object-cover" />
              <div className="scrim absolute inset-0 -z-10" aria-hidden />
              <span className="arrow-dot absolute top-3 right-3 size-7 sm:top-4 sm:right-4 sm:size-9"><ArrowUpRight className="size-4" aria-hidden /></span>
              <h3 className="text-[0.95rem] leading-tight font-bold text-white transition duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-1 sm:text-lg md:text-xl">{s.name}</h3>
              <p className="mt-1 hidden max-w-sm text-[0.85rem] leading-relaxed text-white/80 sm:block">{s.short}</p>
            </Link>
          ))}
          <div data-reveal="zoom" style={delay(services.length)} className="lift col-span-2 flex flex-col justify-between gap-2 rounded-[var(--radius-lg)] bg-gold-400 p-4 sm:p-5 md:col-span-1 md:row-start-3 md:col-start-1 md:rounded-[var(--radius-xl)]">
            <h3 className="text-lg font-bold sm:text-xl">Online estimate &amp; booking</h3>
            <p className="text-[0.88rem] text-navy-900/80">Share your move details and get a written quote with no hidden charges.</p>
            <Link href="#quote" className="btn btn-dark btn-sm w-fit">Get my estimate</Link>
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
    <section className="section bg-navy-900" aria-labelledby="why-title">
      <div className="container-x">
        <SectionHeading
          dark
          eyebrow="Why choose us"
          title={<span id="why-title">Why choose <span className="accent-gold">{site.name}</span></span>}
          lead="Eight reasons families and businesses across Delhi NCR trust us with their move."
        />
        <ul className="grid gap-2.5 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {whyChoose.map((w, i) => {
            const Icon = icons[w.icon];
            return (
              <li key={w.title} data-reveal style={delay(i % 4)} className="lift group flex gap-3.5 rounded-[var(--radius-lg)] border border-white/10 bg-white/[0.04] p-4 hover:border-gold-400/50 hover:bg-white/[0.08] md:block md:rounded-[var(--radius-xl)] md:p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold-400 text-navy-900 transition duration-500 ease-[var(--ease-out-soft)] group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0"><h3 className="text-[0.95rem] font-semibold text-white md:mt-4 md:text-[1.02rem]">{w.title}</h3>
                <p className="mt-1 text-[0.82rem] leading-relaxed text-white/70 md:mt-1.5 md:text-[0.85rem]">{w.text}</p></div>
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
        <ol className="relative grid gap-2.5 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
          <span className="dash-line absolute top-[2.85rem] right-[12%] left-[12%] hidden lg:block" aria-hidden />
          {steps.map((s, i) => (
            <li key={s.title} data-reveal style={delay(i, 120)} className="card lift group relative flex gap-3.5 p-4 hover:border-brand-100 md:block md:p-5 md:pt-6">
              <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-brand-600 font-display text-base md:size-11 md:text-lg transition duration-500 ease-[var(--ease-out-soft)] group-hover:scale-110 group-hover:-rotate-6 font-semibold text-white shadow-[var(--shadow-cta)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0"><h3 className="t-h3 md:mt-4">{s.title}</h3>
              <p className="mt-1 text-[0.85rem] leading-relaxed text-muted md:mt-1.5 md:text-[0.88rem]">{s.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
