import Image from "next/image";
import { BadgeCheck, Building2, Car, Home, Package, Phone, Truck, Warehouse, Bike } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { delay, GoogleG, Stars, WhatsAppIcon } from "@/components/ui/primitives";
import { CountUp } from "@/components/ui/Motion";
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
        className="ken-burns -z-10 object-cover object-[70%_center]"
      />
      <div className="scrim-hero absolute inset-0 -z-10" aria-hidden />

      <div className="container-x">
        <div className="grid gap-8 pt-8 pb-10 md:pt-12 md:pb-14 lg:grid-cols-[1fr_390px] lg:gap-12 lg:py-12 xl:gap-16 xl:py-14">
          <div className="flex flex-col justify-center text-white">
            <a
              href="#reviews"
              style={delay(0)}
              className="anim-in mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-white/95 transition hover:-translate-y-0.5 hover:bg-white py-1 pr-3.5 pl-1 text-[0.8rem] font-medium text-navy-900 shadow-sm"
            >
              <span className="grid size-6 place-items-center rounded-full bg-white shadow-sm"><GoogleG className="size-3.5" /></span>
              <Stars value={5} className="size-3" />
              <span><b>{reviewStats.avg}</b> rated · {reviewStats.count}+ Google reviews</span>
            </a>

            <p style={delay(1)} className="anim-in eyebrow mb-3 text-gold-400">Delhi · Gurugram · Greater Noida</p>
            <h1 id="hero-title" style={delay(2)} className="anim-in t-display text-white">
              Packers &amp; Movers in <span className="text-gold-400">Delhi NCR.</span>
            </h1>
            <p style={delay(3)} className="anim-in mt-4 max-w-xl text-[1rem] leading-relaxed text-white/85">
              {site.name} moves homes, offices, cars and bikes safely across Delhi NCR and all of India.
              With {branches.length} local branches, trained crews and premium packing, every move starts with a
              free survey and a written quote with no hidden charges.
            </p>

            <div style={delay(4)} className="anim-in mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={telHref()} className="btn btn-gold">
                <Phone className="size-4" aria-hidden /> Call {site.phone.display}
              </a>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
                <WhatsAppIcon className="size-4" /> WhatsApp Us
              </a>
            </div>

            <ul style={delay(5)} className="anim-in mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.85rem] text-white/80">
              {["Free pre-move survey", "Transit insurance", "GST invoice"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <BadgeCheck className="size-4 text-gold-400" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div id="quote" style={delay(3)} className="anim-in-right scroll-mt-28 rounded-[var(--radius-xl)] bg-white p-5 shadow-[var(--shadow-lift)] sm:p-6">
            <h2 className="text-center text-xl font-bold">Request a free moving estimate</h2>
            <p className="mt-1 mb-4 text-center text-[0.85rem] text-muted">Takes 30 seconds. We reply on call or WhatsApp.</p>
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
    { n: String(branches.length), count: branches.length, suf: "", label: "Branches across Delhi, Gurugram & Greater Noida" },
    { n: String(Math.floor(reviewStats.count / 10) * 10), count: Math.floor(reviewStats.count / 10) * 10, suf: "+", label: "Verified Google reviews from customers" },
    { n: "24", count: 0, suf: "×7", label: "Support from survey to the last box" },
  ];
  return (
    <section className="container-x pt-5 md:pt-6" aria-label="Ambe Packers and Movers in numbers">
      <div className="grid gap-4 lg:grid-cols-[1fr_290px]">
        <div data-reveal className="flex flex-col gap-6 rounded-[var(--radius-2xl)] bg-navy-900 p-5 text-white sm:p-6 md:flex-row md:items-center lg:px-8 lg:py-7">
          <div className="relative mx-auto shrink-0 md:mx-0">
            <Image
              src="/images/family-unpacking.webp"
              alt="Family unpacking cartons in their new home"
              width={160}
              height={160}
              className="size-24 rounded-full object-cover ring-4 ring-white/10 lg:size-28"
            />
            <span className="float-y absolute -top-1 -right-1 grid size-9 place-items-center rounded-full bg-gold-400 text-navy-900 shadow-lg">
              <Truck className="size-4" aria-hidden />
            </span>
          </div>
          <div className="hidden h-20 w-px bg-white/15 md:block" aria-hidden />
          <div className="flex-1">
            <dl className="grid grid-cols-3 gap-4 sm:gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl leading-none font-semibold sm:text-[2.5rem]">
                    {s.count ? <CountUp to={s.count} /> : s.n}<span className="text-gold-400">{s.suf}</span>
                  </dd>
                  <dd className="mt-1.5 text-xs leading-snug text-white/70 sm:text-[0.8rem]">{s.label}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {serviceChips.map(({ label, icon: Icon }) => (
                <li key={label} className="chip chip-dark px-2.5 py-0.5 text-xs transition hover:border-gold-400/60 hover:bg-white/10">
                  <Icon className="size-3.5 text-gold-400" aria-hidden /> {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal style={delay(1)} className="lift flex flex-col justify-between gap-5 rounded-[var(--radius-2xl)] bg-cream p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="grid size-10 place-items-center rounded-xl bg-white shadow-sm"><GoogleG className="size-5" /></span>
            <a href={mapsUrl(top.cid)} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-navy-900 underline-offset-4 hover:underline">
              Write a review
            </a>
          </div>
          <div>
            <p className="font-display text-5xl leading-none font-semibold text-navy-900"><CountUp to={reviewStats.avg} decimals={1} /></p>
            <Stars value={5} className="mt-2 size-4" />
            <p className="mt-2 text-[0.85rem] text-muted">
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
    <section className="mt-8 border-y border-line bg-white md:mt-10" aria-label="Why customers trust us">
      <div className="flex items-stretch">
        <p className="hidden shrink-0 items-center border-r border-line bg-soft py-3 pr-6 pl-6 font-display text-xs leading-tight font-semibold tracking-wide text-navy-900 uppercase sm:flex lg:pl-8">
          Why Delhi NCR<br />trusts us
        </p>
        <div className="relative flex-1 overflow-hidden py-3.5 [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]">
          <ul className="flex w-max animate-marquee gap-10 pr-10 hover:[animation-play-state:paused]">
            {items.map((t, i) => (
              <li key={i} aria-hidden={i >= trustItems.length} className="flex items-center gap-2.5 font-display text-base font-medium tracking-wide whitespace-nowrap text-navy-900 uppercase md:text-lg">
                <BadgeCheck className="size-4 text-brand-600" aria-hidden /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
