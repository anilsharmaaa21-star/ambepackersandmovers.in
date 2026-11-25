import Image from "next/image";
import { ArrowUpRight, BadgeCheck, Bike, Building2, Car, Home, Package, Phone, ShieldCheck, Truck, Video, Warehouse } from "lucide-react";
import { HeroSteps } from "@/components/home/HeroSteps";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { delay, GoogleG, Stars } from "@/components/ui/primitives";
import { CountUp } from "@/components/ui/Motion";
import { branches, mapsUrl, reviewStats, site } from "@/data/site";
import { telHref } from "@/lib/contact";
import { trustItems } from "@/data/home";

export function Hero() {
  return (
    <section className="hero-frame" aria-labelledby="hero-title">
      {/* Full-bleed photo; content stays inside the site container */}
      <Image
        src="/images/hero-truck-rural-road.webp"
        alt="A loaded tempo truck on a winding road through green fields"
        fill
        preload
        sizes="100vw"
        className="ken-burns -z-10 object-cover object-[58%_62%]"
      />
      <div className="scrim-glass absolute inset-0 -z-10" aria-hidden />

      {/* Floating glass chips pinned to the truck (wide screens only). They sit just left of the form column. */}
      <div className="pointer-events-none absolute inset-0 hidden min-[1360px]:block" aria-hidden>
        <div className="container-x relative h-full">
          <div style={delay(6, 120)} className="anim-in pin-chip top-[17%] right-[calc(400px+3.5rem+0.7rem)]">
            <span className="chip-bob glass relative z-10 flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 text-[0.8rem] font-medium text-white">
              <span className="grid size-6 place-items-center rounded-full bg-white text-navy-900"><ShieldCheck className="size-3.5" /></span>
              Insured transit
            </span>
            <span className="pin-line -mt-3 h-[7.75rem]" />
            <span className="pin-dot" />
          </div>
          <div style={delay(7, 120)} className="anim-in pin-chip top-[53%] right-[calc(400px+3.5rem-0.9rem)]">
            <span className="pin-dot" />
            <span className="pin-line -mb-3 h-[3.75rem] rotate-180" />
            <span style={{ animationDelay: "-2s" }} className="chip-bob glass relative z-10 flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 text-[0.8rem] font-medium text-white">
              <span className="grid size-6 place-items-center rounded-full bg-brand-600 text-white"><Video className="size-3.5" /></span>
              Free video survey
            </span>
          </div>
        </div>
      </div>

      <div className="container-x">
        <div className="grid gap-7 pt-[92px] pb-5 md:pt-[124px] md:pb-8 lg:min-h-[max(760px,calc(100svh-24px))] lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14 lg:pb-10">
          <div className="flex flex-col justify-between gap-10 text-white">
            <div className="lg:pt-6 xl:pt-10">
              <a
                href="#reviews"
                style={delay(0)}
                className="anim-in glass inline-flex w-fit items-center gap-2 rounded-full py-1 pr-3.5 pl-1 text-[0.74rem] font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/20 sm:text-[0.8rem]"
              >
                <span className="grid size-6 place-items-center rounded-full bg-white"><GoogleG className="size-3.5" /></span>
                <Stars value={5} className="size-3" />
                <span><b>5 star</b> rated · {reviewStats.count}+ Google reviews</span>
              </a>

              <h1 id="hero-title" style={delay(1)} className="anim-in mt-5 font-heading text-[2.55rem] leading-[1.02] font-bold tracking-[-0.035em] text-white sm:text-[3.6rem] md:mt-7 xl:text-[4.4rem]">
                <span className="block font-light">Safe &amp; On-Time</span>
                <span className="block">Packers and</span>
                <span className="block">Movers <span className="font-light">in Delhi NCR</span></span>
              </h1>

              <p style={delay(2)} className="anim-in mt-5 max-w-[34rem] text-[0.95rem] leading-relaxed text-white/85 sm:text-[1.05rem] md:mt-6">
                House shifting, office relocation, car and bike transport and storage by trained crews from {branches.length} local
                branches, with careful packing, optional transit insurance and a written quote after a free survey.
              </p>

              <div style={delay(3)} className="anim-in mt-7 flex flex-wrap gap-2.5 sm:gap-3 md:mt-8">
                <a href="#quote" className="group inline-flex items-center gap-3 rounded-full bg-brand-600 py-1.5 pr-1.5 pl-6 font-heading text-[0.95rem] font-semibold text-white shadow-[var(--shadow-cta)] transition hover:-translate-y-0.5 hover:bg-brand-700">
                  Get a Free Quote
                  <span className="grid size-10 place-items-center rounded-full bg-navy-950 transition duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="size-[18px]" aria-hidden />
                  </span>
                </a>
                <a href={telHref()} className="group glass inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-6 font-heading text-[0.95rem] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/20">
                  <span className="sm:hidden">Call now</span>
                  <span className="hidden sm:inline">Call {site.phone.display}</span>
                  <span className="grid size-10 place-items-center rounded-full bg-white text-navy-900 transition duration-300 group-hover:-rotate-12">
                    <Phone className="size-[18px]" aria-hidden />
                  </span>
                </a>
              </div>
            </div>

            <div style={delay(5)} className="anim-in hidden md:block">
              <HeroSteps />
            </div>
          </div>

          <div style={delay(3)} className="anim-in-right glass self-center rounded-[28px] p-1.5 lg:mt-6">
            <div id="quote" className="scroll-mt-28 rounded-[22px] bg-white p-4 sm:p-6">
              <h2 className="text-center text-lg font-bold sm:text-xl">Request a free moving estimate</h2>
              <p className="mt-1 mb-3 text-center text-[0.8rem] text-muted sm:mb-4 sm:text-[0.85rem]">Takes 30 seconds. We reply on call or WhatsApp.</p>
              <QuoteForm idPrefix="hero" />
            </div>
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
    { n: String(branches.length), count: branches.length, suf: "", label: "Branches in Delhi NCR & Hisar" },
    { n: String(Math.floor(reviewStats.count / 10) * 10), count: Math.floor(reviewStats.count / 10) * 10, suf: "+", label: "Verified Google reviews from customers" },
    { n: "24", count: 0, suf: "×7", label: "Support from survey to the last box" },
  ];
  return (
    <section className="container-x pt-4 md:pt-6" aria-label="Ambe Packers and Movers in numbers">
      <div className="grid gap-3 md:gap-4 lg:grid-cols-[1fr_290px]">
        <div data-reveal className="flex flex-col gap-6 rounded-[var(--radius-xl)] bg-navy-900 p-4 text-white sm:p-6 md:flex-row md:rounded-[var(--radius-2xl)] md:items-center lg:px-8 lg:py-7">
          <div className="relative mx-auto hidden shrink-0 md:mx-0 md:block">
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
            <dl className="grid grid-cols-3 gap-3 divide-x divide-white/10 sm:gap-6 sm:divide-x-0">
              {stats.map((s) => (
                <div key={s.label} className="pl-3 first:pl-0 sm:pl-0">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-[1.75rem] leading-none font-semibold sm:text-[2.5rem]">
                    {s.count ? <CountUp to={s.count} /> : s.n}<span className="text-gold-400">{s.suf}</span>
                  </dd>
                  <dd className="mt-1.5 text-[11px] leading-snug text-white/70 sm:text-[0.8rem]">{s.label}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-5 hidden flex-wrap gap-1.5 sm:flex">
              {serviceChips.map(({ label, icon: Icon }) => (
                <li key={label} className="chip chip-dark px-2.5 py-0.5 text-xs transition hover:border-gold-400/60 hover:bg-white/10">
                  <Icon className="size-3.5 text-gold-400" aria-hidden /> {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal style={delay(1)} className="lift flex flex-col justify-between gap-3 rounded-[var(--radius-xl)] bg-cream p-4 sm:gap-5 sm:p-6 md:rounded-[var(--radius-2xl)]">
          <div className="flex items-center justify-between">
            <span className="grid size-10 place-items-center rounded-xl bg-white shadow-sm"><GoogleG className="size-5" /></span>
            <a href={mapsUrl(top.cid)} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-navy-900 underline-offset-4 hover:underline">
              Write a review
            </a>
          </div>
          <div>
            <p className="font-display text-4xl leading-none font-semibold text-navy-900 sm:text-5xl"><CountUp to={reviewStats.avg} decimals={1} /></p>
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
    <section className="mt-6 border-y border-line bg-white md:mt-10" aria-label="Why customers trust us">
      <div className="flex items-stretch">
        <p className="hidden shrink-0 items-center border-r border-line bg-soft py-3 pr-6 pl-6 font-display text-xs leading-tight font-semibold tracking-wide text-navy-900 uppercase sm:flex lg:pl-8">
          Why Delhi NCR<br />trusts us
        </p>
        <div className="relative flex-1 overflow-hidden py-2.5 md:py-3.5 [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]">
          <ul className="flex w-max animate-marquee gap-7 pr-7 md:gap-10 md:pr-10 hover:[animation-play-state:paused]">
            {items.map((t, i) => (
              <li key={i} aria-hidden={i >= trustItems.length} className="flex items-center gap-2 font-display text-[0.85rem] font-medium tracking-wide whitespace-nowrap text-navy-900 uppercase md:gap-2.5 md:text-lg">
                <BadgeCheck className="size-3.5 text-brand-600 md:size-4" aria-hidden /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
