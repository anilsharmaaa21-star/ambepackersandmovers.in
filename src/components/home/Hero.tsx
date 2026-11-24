import Image from "next/image";
import { BadgeCheck, Building2, Car, Home, Package, Phone, Truck, Warehouse, Bike } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { GoogleG, Stars, WhatsAppIcon } from "@/components/ui/primitives";
import { branches, mapsUrl, reviewStats, site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/contact";
import { trustItems } from "@/data/home";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900" aria-labelledby="hero-title">
      {/* Full-bleed background photo; content stays inside the site container */}
      <Image
        src="/images/hero-movers-loading.webp"
        alt="Ambe Packers and Movers crew loading packed cartons into a moving truck"
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover object-[70%_center]"
      />
      <div className="scrim-hero absolute inset-0 -z-10" aria-hidden />

      <div className="container-x">
        <div className="grid gap-10 pt-10 pb-12 md:pt-14 md:pb-16 lg:grid-cols-[1fr_430px] lg:gap-12 lg:py-20 xl:grid-cols-[1fr_450px] xl:py-24 2xl:grid-cols-[1fr_480px] 2xl:gap-20 2xl:py-28">
          <div className="flex flex-col justify-center text-white">
            <a
              href="#reviews"
              className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/95 py-1.5 pr-4 pl-1.5 text-sm font-medium text-navy-900 shadow-sm"
            >
              <span className="grid size-7 place-items-center rounded-full bg-white shadow-sm"><GoogleG className="size-4" /></span>
              <Stars value={5} className="size-3.5" />
              <span><b>{reviewStats.avg}</b> rated · {reviewStats.count}+ Google reviews</span>
            </a>

            <p className="eyebrow mb-4 text-gold-400">Delhi · Gurugram · Greater Noida</p>
            <h1 id="hero-title" className="t-display text-white">
              Packers &amp; Movers in <span className="text-gold-400">Delhi NCR.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-white/85 2xl:max-w-2xl 2xl:text-[1.15rem]">
              {site.name} moves homes, offices, cars and bikes safely across Delhi NCR and all of India.
              With {branches.length} local branches, trained crews and premium packing, every move starts with a
              free survey and a written quote with no hidden charges.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={telHref()} className="btn btn-gold px-7 text-base">
                <Phone className="size-[18px]" aria-hidden /> Call {site.phone.display}
              </a>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light px-7 text-base">
                <WhatsAppIcon className="size-[18px]" /> WhatsApp Us
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
              {["Free pre-move survey", "Transit insurance", "GST invoice"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <BadgeCheck className="size-4 text-gold-400" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div id="quote" className="scroll-mt-28 rounded-[var(--radius-xl)] bg-white p-6 shadow-[var(--shadow-lift)] sm:p-8">
            <h2 className="text-center text-2xl font-bold">Request a free moving estimate</h2>
            <p className="mt-1.5 mb-6 text-center text-sm text-muted">Takes 30 seconds. We reply on call or WhatsApp.</p>
            <QuoteForm idPrefix="hero" />
          </div>
        </div>
      </div>
    </section>
  );
}

const serviceChips = [
  { label: "Household", icon: Home },
  { label: "Office", icon: Building2 },
  { label: "Storage", icon: Warehouse },
  { label: "Car", icon: Car },
  { label: "Bike", icon: Bike },
  { label: "Packing", icon: Package },
];

export function StatsBand() {
  const top = branches.find((b) => b.reviews === 192)!;
  const stats = [
    { n: String(branches.length), suf: "", label: "Branches across Delhi, Gurugram & Greater Noida" },
    { n: String(Math.floor(reviewStats.count / 10) * 10), suf: "+", label: "Verified Google reviews from customers" },
    { n: "24", suf: "×7", label: "Support from survey to the last box" },
  ];
  return (
    <section className="container-x pt-6 md:pt-8" aria-label="Ambe Packers and Movers in numbers">
      <div className="grid gap-4 lg:grid-cols-[1fr_330px]">
        <div className="flex flex-col gap-8 rounded-[var(--radius-2xl)] bg-navy-900 p-6 text-white sm:p-8 md:flex-row md:items-center lg:p-10">
          <div className="relative mx-auto shrink-0 md:mx-0">
            <Image
              src="/images/family-unpacking.webp"
              alt="Family unpacking cartons in their new home"
              width={160}
              height={160}
              className="size-32 rounded-full object-cover ring-4 ring-white/10 lg:size-36"
            />
            <span className="absolute -top-1 -right-1 grid size-11 place-items-center rounded-full bg-gold-400 text-navy-900 shadow-lg">
              <Truck className="size-5" aria-hidden />
            </span>
          </div>
          <div className="hidden h-24 w-px bg-white/15 md:block" aria-hidden />
          <div className="flex-1">
            <dl className="grid grid-cols-3 gap-4 sm:gap-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-4xl leading-none font-semibold sm:text-5xl">
                    {s.n}<span className="text-gold-400">{s.suf}</span>
                  </dd>
                  <dd className="mt-2 text-[13px] leading-snug text-white/70 sm:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2">
              {serviceChips.map(({ label, icon: Icon }) => (
                <li key={label} className="chip chip-dark py-1 text-[13px]">
                  <Icon className="size-3.5 text-gold-400" aria-hidden /> {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-2xl)] bg-cream p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="grid size-12 place-items-center rounded-2xl bg-white shadow-sm"><GoogleG className="size-6" /></span>
            <a href={mapsUrl(top.cid)} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-navy-900 underline-offset-4 hover:underline">
              Write a review
            </a>
          </div>
          <div>
            <p className="font-display text-6xl leading-none font-semibold text-navy-900">{reviewStats.avg}</p>
            <Stars value={5} className="mt-2 size-5" />
            <p className="mt-2 text-sm text-muted">
              Average rating from {reviewStats.count}+ customers on Google, across all our branches
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}


export function TrustStrip() {
  // One "lap" must be wider than the widest screen, so repeat the list; the marquee then loops 2 laps by -50%.
  const lap = [...trustItems, ...trustItems];
  const items = [...lap, ...lap];
  return (
    <section className="mt-10 border-y border-line bg-white md:mt-14" aria-label="Why customers trust us">
      <div className="flex items-stretch">
        <p className="hidden shrink-0 items-center border-r border-line bg-soft py-5 pr-8 pl-6 font-display text-sm leading-tight font-semibold tracking-wide text-navy-900 uppercase sm:flex lg:pl-10 2xl:pl-14">
          Why Delhi NCR<br />trusts us
        </p>
        <div className="relative flex-1 overflow-hidden py-5 [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]">
          <ul className="flex w-max animate-marquee gap-12 pr-12 hover:[animation-play-state:paused]">
            {items.map((t, i) => (
              <li key={i} aria-hidden={i >= trustItems.length} className="flex items-center gap-3 font-display text-xl font-medium tracking-wide whitespace-nowrap text-navy-900 uppercase md:text-2xl">
                <BadgeCheck className="size-5 text-brand-600" aria-hidden /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
