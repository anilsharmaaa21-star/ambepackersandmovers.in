import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Navigation, Phone, Plus, Star } from "lucide-react";
import { delay, GoogleG, SectionHeading, Stars } from "@/components/ui/primitives";
import { faqs, testimonials } from "@/data/home";
import { areas, branches, cityHubs, mapsUrl, reviewStats, site, type Region } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/contact";

/* ---------------- Testimonials ---------------- */
export function Testimonials() {
  const top = branches.find((b) => b.reviews === 192)!;
  return (
    <section id="reviews" className="section scroll-mt-28 bg-soft" aria-labelledby="reviews-title">
      <div className="container-x">
        <div className="mb-6 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div data-reveal className="max-w-2xl">
            <p className="eyebrow mb-3">Testimonials</p>
            <h2 id="reviews-title" className="t-h2">What our <span className="accent">customers say</span></h2>
          </div>
          <div data-reveal="zoom" style={delay(2)} className="lift flex items-center gap-3 rounded-[var(--radius-xl)] bg-white p-3 pr-5 shadow-[var(--shadow-card)]">
            <span className="grid size-10 place-items-center rounded-xl bg-soft"><GoogleG className="size-5" /></span>
            <div>
              <p className="flex items-center gap-2 font-heading text-lg font-bold text-navy-900">
                {reviewStats.avg} <Stars value={5} className="size-4" />
              </p>
              <p className="text-[0.82rem] text-muted">{reviewStats.count}+ Google reviews ·{" "}
                <a href={mapsUrl(top.cid)} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy-900 underline underline-offset-4">Read on Google</a>
              </p>
            </div>
          </div>
        </div>

        <ul className="scroller grid gap-3 [--col:84%] md:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <li key={t.name} data-reveal style={delay(i)} className="card lift relative isolate flex flex-col overflow-hidden p-5">
              <span className="pointer-events-none absolute -top-3 right-3 -z-10 font-heading text-7xl leading-none text-brand-50 select-none" aria-hidden>&rdquo;</span>
              <Stars value={5} />
              <blockquote className="mt-3 flex-1 text-[0.88rem] leading-relaxed text-ink">“{t.text}”</blockquote>
              <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <span className="grid size-9 place-items-center rounded-full bg-navy-900 font-heading text-xs font-semibold text-white">
                  {t.name.split(" ").map((w) => w[0]).join("")}
                </span>
                <span>
                  <span className="block font-heading text-[0.88rem] font-semibold text-navy-900">{t.name}</span>
                  <span className="block text-[0.8rem] text-muted">{t.place}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Gallery ---------------- */
export function Gallery() {
  const shots = [
    { src: "/images/living-room-boxes.webp", cap: "Apartment moves" },
    { src: "/images/car-transportation.webp", cap: "Car transport" },
    { src: "/images/labelled-moving-boxes.webp", cap: "Room-wise labelling" },
    { src: "/images/office-relocation.webp", cap: "Office shifting" },
    { src: "/images/new-home-boxes.webp", cap: "Happy new homes" },
  ];
  return (
    <section className="section overflow-hidden" aria-labelledby="gallery-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our work"
          title={<span id="gallery-title">Moving homes &amp; offices <span className="accent">across Delhi NCR</span></span>}
        />
      </div>
      <ul className="container-x grid snap-x snap-mandatory scroll-px-[var(--gutter)] auto-cols-[62%] grid-flow-col gap-3 overflow-x-auto pb-2 [scrollbar-width:none] sm:auto-cols-[40%] md:gap-4 lg:auto-cols-auto lg:grid-flow-row lg:grid-cols-5 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
        {shots.map((s, i) => (
          <li key={s.src} data-reveal style={delay(i)} className={`group relative snap-start overflow-hidden rounded-[var(--radius-xl)] ${i % 2 ? "lg:mt-8" : ""}`}>
            <Image src={s.src} alt={s.cap} width={480} height={600} sizes="(min-width:1024px) 20vw, 78vw" className="zoom-img aspect-[4/5] w-full object-cover" />
            <span className="pill-tag absolute bottom-3 left-3 transition duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-1 group-hover:bg-gold-400">{s.cap}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Service areas / branches ---------------- */
const regionMeta: Record<Region, { hub?: string; image?: string; blurb: string }> = {
  Delhi: { hub: "/packers-and-movers-delhi", image: cityHubs[0].image, blurb: "Dwarka, Shahpur Jat and every neighbourhood of Delhi." },
  Gurugram: { hub: "/packers-and-movers-gurgaon", image: cityHubs[1].image, blurb: "Nine branches covering old and new Gurugram sectors." },
  "Greater Noida": { blurb: "Gaur City and Greater Noida West, plus Noida and Ghaziabad." },
  Hisar: { blurb: "Our Haryana branch on Sirsa Road, for local shifts and moves to Delhi NCR." },
};

export function ServiceAreas() {
  return (
    <section className="pb-10 md:pb-20" aria-labelledby="areas-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Service area"
          title={<span id="areas-title">Packers and movers <span className="accent">near you</span></span>}
          lead={`${branches.length} branches across Delhi, Gurugram, Greater Noida and Hisar, so a local team reaches you fast for surveys and moves, with all-India relocation from every branch.`}
        />

        <div className="scroller-lg grid items-start gap-3 md:gap-4 lg:grid-cols-3 lg:items-stretch">
          {(Object.keys(regionMeta) as Region[]).map((r, i) => {
            const m = regionMeta[r];
            const list = branches.filter((b) => b.region === r);
            return (
              <article key={r} data-reveal style={delay(i, 120)} className={`card lift group flex flex-col overflow-hidden ${r === "Delhi" || r === "Gurugram" ? "lg:row-span-2" : ""}`}>
                <div className="relative h-28 bg-navy-900">
                  {m.image && <Image src={m.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="zoom-img object-cover opacity-80" />}
                  <div className="scrim absolute inset-0" aria-hidden />
                  <div className="absolute inset-x-4 bottom-3 flex items-end justify-between text-white">
                    <h3 className="text-xl font-bold text-white">{r}</h3>
                    <span className="chip chip-dark py-1 text-xs">{list.length} {list.length > 1 ? "branches" : "branch"}</span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="mb-2 text-[0.85rem] text-muted">{m.blurb}</p>
                  <ul className="divide-y divide-line">
                    {list.map((b) => (
                      <li key={b.slug} className="py-2.5 transition duration-300 hover:translate-x-1">
                        <div className="flex items-start justify-between gap-3">
                          <Link href={`/${b.slug}`} className="font-heading text-[0.9rem] font-semibold text-navy-900 hover:text-brand-600">
                            {b.name}
                          </Link>
                          {b.rating && (
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-navy-900">
                              <Star className="size-3.5 fill-gold-400 text-gold-400" aria-hidden /> {b.rating.toFixed(1)}
                              <span className="font-normal text-muted">({b.reviews})</span>
                            </span>
                          )}
                        </div>
                        <p className="mt-1 flex gap-1.5 text-xs leading-snug text-muted">
                          <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden /> {b.address}
                        </p>
                        <div className="mt-1.5 flex gap-4 text-xs font-semibold">
                          <a href={telHref(b.phone.tel)} className="inline-flex items-center gap-1 text-navy-900 hover:text-brand-600">
                            <Phone className="size-3.5" aria-hidden /> {b.phone.display}
                          </a>
                          <a href={mapsUrl(b.cid)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-navy-900 hover:text-brand-600">
                            <Navigation className="size-3.5" aria-hidden /> Directions
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {r === "Delhi" && (
                    <div className="mt-3 border-t border-line pt-4">
                      <p className="mb-2.5 text-xs font-semibold tracking-wide text-muted uppercase">Also serving</p>
                      <ul className="flex flex-wrap gap-2">
                        {areas.map((a) => (
                          <li key={a.slug}><Link href={`/${a.slug}`} className="chip px-2.5 py-0.5 text-xs hover:border-navy-900">{a.name}</Link></li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {r === "Greater Noida" && (
                    <div className="mt-3 border-t border-line pt-4">
                      <p className="mb-2.5 text-xs font-semibold tracking-wide text-muted uppercase">Nearby we cover</p>
                      <ul className="flex flex-wrap gap-2">
                        {["Greater Noida West", "Noida", "Noida Extension", "Ghaziabad", "Indirapuram", "Crossings Republik"].map((n) => (
                          <li key={n} className="chip px-2.5 py-0.5 text-xs">{n}</li>
                        ))}
                      </ul>
                      <a href={telHref(list[0].phone.tel)} className="btn btn-dark btn-sm mt-5 w-full">
                        <Phone className="size-4" aria-hidden /> Call Greater Noida branch
                      </a>
                    </div>
                  )}
                  {m.hub && (
                    <Link href={m.hub} className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.85rem] font-semibold text-brand-600 hover:gap-2.5">
                      Packers and movers in {r} <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function Faq() {
  return (
    <section className="bg-soft pt-10 pb-32 md:pt-20 md:pb-40" aria-labelledby="faq-title">
      <div className="container-x grid gap-6 lg:grid-cols-[340px_1fr] lg:gap-14">
        <div data-reveal="left" className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow mb-3">FAQ</p>
          <h2 id="faq-title" className="t-h2">Frequently asked <span className="accent">moving questions</span></h2>
          <p className="mt-3 t-lead">Can’t find your answer? Our team replies within minutes.</p>
          <div className="mt-5 grid grid-cols-2 gap-2.5 lg:mt-6 lg:grid-cols-1">
            <a href={telHref()} className="btn btn-primary"><Phone className="size-4" aria-hidden /> {site.phone.display}</a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Ask on WhatsApp</a>
          </div>
        </div>
        <div className="space-y-2.5">
          {faqs.map((f, i) => (
            <details key={f.q} data-reveal style={delay(i, 60)} className="group rounded-[var(--radius-lg)] border border-line bg-white transition duration-300 hover:border-navy-700/30 open:shadow-[var(--shadow-card)]" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start gap-2.5 p-3.5 md:gap-3 md:p-4 md:px-5">
                <span className="font-display text-sm font-semibold text-brand-600 md:text-base">{String(i + 1).padStart(2, "0")}.</span>
                <span className="flex-1 font-heading text-[0.88rem] leading-snug font-semibold text-navy-900 md:text-[0.95rem]">{f.q}</span>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-soft text-navy-900 transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                  <Plus className="size-4" aria-hidden />
                </span>
              </summary>
              <p className="-mt-1 px-3.5 pb-4 pl-[2.65rem] text-[0.84rem] leading-relaxed text-muted md:px-5 md:pb-5 md:pl-[3.4rem] md:text-[0.88rem]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
