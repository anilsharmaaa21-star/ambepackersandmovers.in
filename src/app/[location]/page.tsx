import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, Clock, MapPin, Navigation, Phone, Plus, Star } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { DistanceChart } from "@/components/page/DistanceChart";
import { Md } from "@/components/page/Md";
import { CtaBand, HeroCtas, PageHero } from "@/components/page/PageParts";
import { RangeChart } from "@/components/page/RangeChart";
import { GoogleG, Stars, WhatsAppIcon } from "@/components/ui/primitives";
import { locationContents } from "@/data/locations";
import { fallbackImages, locationImages, type LocImage } from "@/data/locations/images";
import type { LocationContent } from "@/data/locations/types";
import { areas, branches, headOfficeMapsUrl, headOfficePage, mapsUrl, reviewStats, serviceHref, services, site, type Branch } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/contact";
import { bandFor, localBand, range } from "@/lib/pricing";
import { branchSchema, faqSchema, JsonLd, pageSchema } from "@/lib/schema";
import { social } from "@/lib/social";

/* Nearest branch for area pages (area pages have no GMB of their own). */
const NEAREST: Record<string, string> = {
  "packers-and-movers-janakpuri": "packers-and-movers-dwarka-sector-7",
  "packers-and-movers-uttam-nagar": "packers-and-movers-dwarka-sector-7",
  "packers-and-movers-patel-nagar": "packers-and-movers-dwarka-sector-7",
  "packers-and-movers-moti-nagar": "packers-and-movers-dwarka-sector-7",
  "packers-and-movers-punjabi-bagh": "packers-and-movers-dwarka-sector-7",
  "packers-and-movers-model-town": "packers-and-movers-dwarka-sector-7",
  "packers-and-movers-lajpat-nagar": "packers-and-movers-shahpur-jat",
  "packers-and-movers-chhatarpur": "packers-and-movers-shahpur-jat",
  "packers-and-movers-sirsa": "packers-and-movers-hisar",
};

const HUB_FOR: Record<LocationContent["city"], { name: string; href: string } | null> = {
  Delhi: { name: "Packers and Movers Delhi", href: "/packers-and-movers-delhi" },
  Gurugram: { name: "Packers and Movers Gurgaon", href: "/packers-and-movers-gurgaon" },
  "Greater Noida": null,
  Hisar: null,
  Sirsa: null,
};

const HOURS: Record<Branch["hours"], string> = { "24h": "Open 24 hours", "7-23": "7 AM – 11 PM, all days", "7-22": "Open till 10 PM, all days" };
const cidDec = (cid: string) => BigInt(cid.split(":")[1]).toString();

export function generateStaticParams() {
  return Object.keys(locationContents).map((location) => ({ location }));
}

export async function generateMetadata({ params }: PageProps<"/[location]">): Promise<Metadata> {
  const { location } = await params;
  const c = locationContents[location];
  if (!c) return {};
  const img = locationImages[location]?.hero ?? fallbackImages[c.city];
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    alternates: { canonical: `/${location}` },
    ...social({ url: `/${location}`, title: c.metaTitle, description: c.metaDescription, images: [{ url: img.src, alt: img.alt }] }),
  };
}

export default function LocationPage({ params }: PageProps<"/[location]">) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <LocationBody params={params} />
    </Suspense>
  );
}

/* ---------- blocks ---------- */

const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="t-h2-sm">{children}</h2>
);

function Photo({ img, eager = false }: { img: LocImage; eager?: boolean }) {
  return (
    <figure data-reveal className="my-6 md:my-8">
      <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-xl)] bg-soft">
        <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" loading={eager ? "eager" : "lazy"} />
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-0.5 text-xs text-muted md:mt-2.5 md:text-[13px]">
        <span>{img.alt}.</span>
        {img.credit && (
          <span className="[&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-navy-900">
            <CreditLine img={img} />
          </span>
        )}
      </figcaption>
    </figure>
  );
}

function CreditLine({ img }: { img: LocImage }) {
  const cr = img.credit!;
  return (
    <>
      Photo: <a href={cr.url} target="_blank" rel="noopener noreferrer nofollow">{cr.name}</a> /{" "}
      <a href={cr.sourceUrl} target="_blank" rel="noopener noreferrer nofollow">{cr.source}</a>
      {cr.license && (
        <>, {cr.licenseUrl ? <a href={cr.licenseUrl} target="_blank" rel="noopener noreferrer nofollow license">{cr.license}</a> : cr.license}</>
      )}
    </>
  );
}

/** The branch's own Google Business Profile – only rendered on that branch's page. */
function GmbCard({ b }: { b: Branch }) {
  return (
    <section aria-labelledby="gmb" data-reveal className="card mt-8 overflow-hidden md:mt-10">
      <div className="grid md:grid-cols-[1fr_1.1fr]">
        <div className="p-5 sm:p-7">
          <p className="flex items-center gap-2 text-sm font-medium text-muted"><GoogleG className="size-4" /> Google Business Profile</p>
          <h2 id="gmb" className="mt-2 text-lg leading-tight font-bold sm:text-2xl">{site.name}, {b.name}</h2>
          {b.rating ? (
            <p className="mt-2 flex items-center gap-2 text-sm text-navy-900">
              <b className="font-heading text-base">{b.rating.toFixed(1)}</b>
              <Stars value={b.rating} className="size-4" />
              <span className="text-muted">({b.reviews} Google {b.reviews === 1 ? "review" : "reviews"})</span>
            </p>
          ) : (
            <p className="mt-2 text-sm text-muted">New listing on Google. Be among the first to review us.</p>
          )}
          <ul className="mt-4 space-y-2.5 text-[0.88rem] md:mt-5 md:space-y-3 md:text-[0.95rem]">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden /><span>{b.address}</span></li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden /><a href={telHref(b.phone.tel)} className="font-semibold text-navy-900 hover:text-brand-600">{b.phone.display}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden /><span>{HOURS[b.hours]}</span></li>
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap md:mt-6">
            <a href={b.mapShareUrl ?? mapsUrl(b.cid)} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm"><Navigation className="size-4" aria-hidden /> Directions</a>
            <a href={telHref(b.phone.tel)} className="btn btn-primary btn-sm"><Phone className="size-4" aria-hidden /> Call branch</a>
            <a href={mapsUrl(b.cid)} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm"><Star className="size-4" aria-hidden /> Review us</a>
          </div>
        </div>
        <iframe
          title={`Google Map: ${site.name}, ${b.name}`}
          src={`https://maps.google.com/maps?cid=${cidDec(b.cid)}&output=embed`}
          className="h-56 w-full border-0 md:h-full md:min-h-[340px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

function NearestBranch({ b, place }: { b: Branch; place: string }) {
  return (
    <aside data-reveal className="mt-8 flex flex-col gap-4 rounded-[var(--radius-xl)] border border-line bg-soft p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6 md:mt-10">
      <div className="flex gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-gold-400"><MapPin className="size-5" aria-hidden /></span>
        <div>
          <p className="text-sm text-muted">Moves in {place} are handled by our branch at</p>
          <p className="font-heading text-lg font-semibold text-navy-900">{b.name}{b.region !== "Delhi" ? `, ${b.region}` : ""}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 shrink-0">
        {b.mapShareUrl && (
          <a href={b.mapShareUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
            <Navigation className="size-4" aria-hidden /> Google listing
          </a>
        )}
        <Link href={`/${b.slug}`} className="btn btn-dark btn-sm">View branch <ArrowRight className="size-4" aria-hidden /></Link>
      </div>
    </aside>
  );
}

/** Head office details – only on the page for the head office's own sector (it has no GMB listing). */
function HeadOfficeCard() {
  return (
    <section aria-labelledby="head-office" data-reveal className="card mt-8 overflow-hidden md:mt-10">
      <div className="grid md:grid-cols-[1fr_1.1fr]">
        <div className="p-5 sm:p-7">
          <p className="flex items-center gap-2 text-sm font-medium text-muted"><MapPin className="size-4 text-brand-600" aria-hidden /> Head office</p>
          <h2 id="head-office" className="mt-2 text-lg leading-tight font-bold sm:text-2xl">{site.name}, Head Office</h2>
          <ul className="mt-4 space-y-2.5 text-[0.88rem] md:mt-5 md:space-y-3 md:text-[0.95rem]">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden /><span>{site.headOffice.full}</span></li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden /><a href={telHref(site.phone.tel)} className="font-semibold text-navy-900 hover:text-brand-600">{site.phone.display}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden /><span>{site.hours} · phone support 24×7</span></li>
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap md:mt-6">
            <a href={headOfficeMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm"><Navigation className="size-4" aria-hidden /> Directions</a>
            <a href={telHref(site.phone.tel)} className="btn btn-primary btn-sm"><Phone className="size-4" aria-hidden /> Call head office</a>
          </div>
        </div>
        <iframe
          title={`Google Map: ${site.name}, Head Office`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.headOffice.full)}&z=15&output=embed`}
          className="h-56 w-full border-0 md:h-full md:min-h-[300px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

function BranchGrid({ city }: { city: LocationContent["city"] }) {
  const list = branches.filter((b) => b.region === city);
  return (
    <section aria-labelledby="branches" className="mt-12 md:mt-14">
      <H2 id="branches">Our branches in {city === "Gurugram" ? "Gurgaon (Gurugram)" : city}</H2>
      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 md:mt-6 md:gap-3">
        {list.map((b) => (
          <li key={b.slug} data-reveal>
            <Link href={`/${b.slug}`} className="group card lift flex h-full items-start gap-3 p-4 md:p-5">
              <MapPin className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden />
              <span className="flex-1">
                <span className="block font-heading font-semibold text-navy-900 group-hover:text-brand-600">Packers and movers in {b.name}{city === "Gurugram" ? ", Gurgaon" : ""}</span>
                <span className="mt-1 block text-sm text-muted">{b.street}</span>
              </span>
              <ArrowRight className="mt-0.5 size-5 shrink-0 text-subtle transition group-hover:translate-x-1 group-hover:text-brand-600" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      {city === "Delhi" && (
        <>
          <h3 className="mt-7 t-h3 md:mt-8">Delhi areas we cover</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {areas.map((a) => (
              <li key={a.slug}><Link href={`/${a.slug}`} className="chip py-1.5 text-[13px] whitespace-nowrap hover:border-navy-900">Packers and movers in {a.name}</Link></li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

/* ---------- page ---------- */

async function LocationBody({ params }: { params: Promise<{ location: string }> }) {
  const { location } = await params;
  const c = locationContents[location];
  if (!c) notFound();

  const path = `/${location}`;
  const branch = c.kind === "branch" ? branches.find((b) => b.slug === location) : undefined;
  const isHeadOffice = location === headOfficePage.slug;
  const nearest = c.kind === "area" ? branches.find((b) => b.slug === NEAREST[location]) : undefined;
  const imgs = locationImages[location];
  const hero = imgs?.hero ?? fallbackImages[c.city];
  const hub = c.kind === "hub" ? null : HUB_FOR[c.city];
  const crumbs = [...(hub ? [hub] : []), { name: c.kind === "hub" ? `Packers and Movers ${c.place === "Gurugram" ? "Gurgaon" : c.place}` : c.place, href: path }];

  const quickFacts = [
    branch
      ? { k: "Google rating", v: branch.rating ? `${branch.rating.toFixed(1)} ★ (${branch.reviews} ${branch.reviews === 1 ? "review" : "reviews"})` : "New on Google" }
      : { k: "Google rating", v: `${reviewStats.avg} ★ (${reviewStats.count}+ reviews)` },
    branch
      ? { k: "Branch hours", v: HOURS[branch.hours] }
      : isHeadOffice
        ? { k: "Head office", v: "Sector 27, Bijwasan" }
        : nearest
        ? { k: "Handled by branch", v: nearest.name }
        : { k: "Branches here", v: String(branches.filter((b) => b.region === c.city).length) },
    { k: "Local 2 BHK move", v: range(localBand.bhk2) },
    { k: "Phone support", v: "24×7" },
  ];

  const ld = branch
    ? { "@context": "https://schema.org", ...branchSchema(branch) }
    : {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${site.url}${path}#service`,
        name: `Packers and movers in ${c.place}`,
        serviceType: "Packers and movers",
        description: c.metaDescription,
        url: `${site.url}${path}`,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: { "@type": "Place", name: c.place, containedInPlace: { "@type": "City", name: c.city } },
      };

  return (
    <>
      <JsonLd data={ld} />
      <JsonLd data={pageSchema("WebPage", path, c.metaTitle, c.metaDescription, { primaryImageOfPage: `${site.url}${hero.src}` })} />
      <JsonLd data={faqSchema(c.faqs, path)} />

      <PageHero crumbs={crumbs} eyebrow={c.kind === "branch" ? `${c.place} branch` : c.city === c.place ? "City guide" : c.city} title={c.h1} lead={c.heroLead} image={hero.src} imageCredit={hero.credit && <CreditLine img={hero} />}>
        <HeroCtas tel={(branch?.phone ?? site.phone).tel} phone={(branch?.phone ?? site.phone).display} whatsapp={whatsappHref(`Hi, I need packers and movers in ${c.place}.`)} />
      </PageHero>

      <div className="container-x relative z-10 -mt-5 md:-mt-8">
        <dl className="grid grid-cols-2 gap-2 rounded-[var(--radius-xl)] bg-white p-2.5 shadow-[var(--shadow-lift)] ring-1 ring-line sm:gap-3 sm:p-5 lg:grid-cols-4">
          {quickFacts.map((f) => (
            <div key={f.k} className="rounded-[var(--radius-md)] bg-soft px-3 py-2.5 sm:px-4 sm:py-3">
              <dt className="text-[11px] text-muted sm:text-[13px]">{f.k}</dt>
              <dd className="mt-0.5 font-heading text-[0.84rem] leading-snug font-semibold text-navy-900 sm:text-[0.98rem]">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="container-x grid gap-10 py-10 md:py-16 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-14">
        <article className="t-body min-w-0">
          {/* Intro */}
          <section aria-labelledby="overview">
            <H2 id="overview">{c.intro.heading}</H2>
            <div className="mt-5 space-y-4">{c.intro.paragraphs.map((p, i) => <p key={i}><Md text={p} /></p>)}</div>
          </section>

          {branch && <GmbCard b={branch} />}
          {isHeadOffice && <HeadOfficeCard />}
          {nearest && <NearestBranch b={nearest} place={c.place} />}

          {/* Local knowledge */}
          <section aria-labelledby="local" className="mt-12 md:mt-14">
            <H2 id="local">{c.local.heading}</H2>
            <div className="mt-5 space-y-4">{c.local.paragraphs.map((p, i) => <p key={i}><Md text={p} /></p>)}</div>
            {c.local.bullets && (
              <ul className="mt-5 space-y-2.5">
                {c.local.bullets.map((b) => (
                  <li key={b} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-600 md:mt-2.5" aria-hidden /><span><Md text={b} /></span></li>
                ))}
              </ul>
            )}
            {imgs?.inline && <Photo img={imgs.inline} />}
          </section>

          {c.kind === "hub" && <BranchGrid city={c.city} />}

          {/* Services */}
          <section aria-labelledby="services" className="mt-12 md:mt-14">
            <H2 id="services">{c.services.heading}</H2>
            <p className="mt-4"><Md text={c.services.intro} /></p>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 md:mt-6 md:gap-4">
              {c.services.blurbs.map((sb) => {
                const s = services.find((x) => x.slug === sb.slug)!;
                return (
                  <li key={sb.slug} data-reveal className="card lift flex gap-3 p-3.5 md:gap-4 md:p-4">
                    <Image src={s.image} alt="" width={96} height={96} className="size-16 shrink-0 rounded-[var(--radius-md)] object-cover md:size-20" />
                    <div>
                      <h3 className="font-heading font-semibold text-navy-900">
                        <Link href={serviceHref(s.slug)} className="hover:text-brand-600">{sb.anchor.charAt(0).toUpperCase() + sb.anchor.slice(1)}</Link>
                      </h3>
                      <p className="mt-1 text-[0.86rem] leading-relaxed text-muted md:text-[0.93rem]">{sb.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Localities */}
          <section aria-labelledby="localities" className="mt-12 md:mt-14">
            <H2 id="localities">{c.localities.heading}</H2>
            <p className="mt-4"><Md text={c.localities.intro} /></p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {c.localities.items.map((l) => (
                <li key={l} className="chip py-1.5 text-[13px]"><MapPin className="size-3.5 text-brand-600" aria-hidden /> {l}</li>
              ))}
            </ul>
          </section>

          {/* Routes + costs */}
          <section aria-labelledby="routes" className="mt-12 md:mt-14">
            <H2 id="routes">{c.routes.heading}</H2>
            <p className="mt-4"><Md text={c.routes.intro} /></p>
            <div data-reveal className="card my-5 overflow-hidden p-0 md:my-6">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-[0.82rem] whitespace-nowrap md:min-w-[720px] md:text-[0.92rem]">
                  <caption className="sr-only">{c.routes.heading}: distance, transit time and indicative cost</caption>
                  <thead>
                    <tr className="bg-navy-900 text-white">
                      {["Moving to", "Distance", "Transit", "1 BHK", "2 BHK", "3 BHK"].map((h) => (
                        <th key={h} scope="col" className="px-3 py-3 font-heading text-[0.8rem] font-semibold md:px-4 md:py-3.5 md:text-sm">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {c.routes.rows.map((r) => {
                      const b = bandFor(r.km);
                      return (
                        <tr key={r.to} className="border-b border-line last:border-0 odd:bg-white even:bg-soft/70">
                          <th scope="row" className="px-3 py-2.5 font-semibold text-navy-900 md:px-4 md:py-3">{r.to}</th>
                          <td className="px-3 py-2.5 md:px-4 md:py-3 tabular-nums">~{r.km.toLocaleString("en-IN")} km</td>
                          <td className="px-3 py-2.5 md:px-4 md:py-3">{r.time}</td>
                          <td className="px-3 py-2.5 md:px-4 md:py-3 tabular-nums">{range(b.bhk1)}</td>
                          <td className="px-3 py-2.5 md:px-4 md:py-3 tabular-nums">{range(b.bhk2)}</td>
                          <td className="px-3 py-2.5 md:px-4 md:py-3 tabular-nums">{range(b.bhk3)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-xs text-muted md:text-[13px]">
              Indicative charges for a full move (packing, loading, transport, unloading). GST extra. The exact price is fixed after a free survey.
            </p>
            <div className="mt-6 grid gap-4 md:mt-8 xl:grid-cols-2">
              <DistanceChart title={c.nearbyChart.title} items={c.nearbyChart.items} from={c.place} />
              <RangeChart
                title={`Local shifting cost in ${c.place}`}
                bars={[
                  { label: "1 BHK", min: localBand.bhk1[0], max: localBand.bhk1[1] },
                  { label: "2 BHK", min: localBand.bhk2[0], max: localBand.bhk2[1] },
                  { label: "3 BHK", min: localBand.bhk3[0], max: localBand.bhk3[1] },
                ]}
              />
            </div>
          </section>

          {/* Tips */}
          <section aria-labelledby="tips" className="mt-12 md:mt-14">
            <H2 id="tips">{c.tips.heading}</H2>
            <ol className="mt-5 grid gap-2.5 sm:grid-cols-2 md:mt-6 md:gap-4">
              {c.tips.items.map((t, i) => (
                <li key={t.title} data-reveal className="lift rounded-[var(--radius-lg)] bg-soft p-4 md:p-5">
                  <span className="font-display text-sm font-semibold text-brand-600">Tip {String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1 font-heading font-semibold text-navy-900">{t.title}</h3>
                  <p className="mt-1 text-[0.88rem] text-muted md:mt-1.5 md:text-[0.94rem]"><Md text={t.text} /></p>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQ */}
          <section aria-labelledby="faq" className="mt-12 md:mt-14">
            <H2 id="faq">Questions about packers and movers in {c.place}</H2>
            <div className="mt-5 space-y-2.5 md:mt-6">
              {c.faqs.map((f, i) => (
                <details key={f.q} data-reveal className="group rounded-[var(--radius-lg)] border border-line bg-white transition duration-300 hover:border-navy-700/30 open:shadow-[var(--shadow-card)]" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-start gap-3 p-4 md:gap-4 md:p-5">
                    <h3 className="flex-1 font-heading text-[0.92rem] leading-snug font-semibold text-navy-900 md:text-[1.02rem]">{f.q}</h3>
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-soft transition md:size-8 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                      <Plus className="size-4" aria-hidden />
                    </span>
                  </summary>
                  <p className="-mt-1 px-4 pb-5 text-[0.88rem] leading-relaxed text-muted md:px-5 md:pb-6 md:text-[0.96rem]">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Related */}
          <section aria-labelledby="nearby" className="mt-12 md:mt-14">
            <H2 id="nearby">Packers and movers near {c.place}</H2>
            <ul className="mt-5 flex flex-wrap gap-2 md:mt-6 md:gap-2.5">
              {c.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="chip py-1.5 text-[0.85rem] hover:border-navy-900 md:py-2 md:text-[0.93rem]">
                    <MapPin className="size-4 text-brand-600" aria-hidden /> {r.anchor.charAt(0).toUpperCase() + r.anchor.slice(1)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside data-reveal className="lg:sticky lg:top-24 lg:self-start" aria-label="Get a quote">
          <div id="quote" className="scroll-mt-24 rounded-[var(--radius-xl)] bg-white p-4 shadow-[var(--shadow-lift)] ring-1 ring-line sm:p-6">
            <p className="text-center font-heading text-lg font-bold text-navy-900 sm:text-xl">Free moving quote in {c.place}</p>
            <p className="mt-1 mb-4 text-center text-[0.8rem] text-muted sm:mb-5 sm:text-sm">Free survey · Written quote · No hidden charges</p>
            <QuoteForm idPrefix={`loc-${location}`} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href={telHref(branch?.phone.tel)} className="btn btn-dark btn-sm"><Phone className="size-4" aria-hidden /> Call now</a>
            <a href={whatsappHref(`Hi, I need packers and movers in ${c.place}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          </div>
        </aside>
      </div>

      <CtaBand
        title={<>Moving from or to <span className="accent">{c.place}</span>?</>}
        text={`Share your move details and our team will arrange a free survey and a written quotation for your shift in ${c.place}, with no hidden charges.`}
      />
    </>
  );
}
