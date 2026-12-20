import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { CallbackForm } from "@/components/forms/QuoteForm";
import { WhatsAppIcon } from "@/components/ui/primitives";
import { areas, branches, cityHubs, haryanaAreas, nav, serviceHref, services, site, headOfficeMapsUrl, headOfficePage } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/contact";

const head = "mb-3 font-display text-xs font-medium tracking-[0.14em] text-gold-400 uppercase md:mb-5 md:text-sm";
const fl = "text-[0.85rem] text-white/70 transition hover:text-white md:text-[0.94rem]";

export function Footer() {
  const year = 2026;
  return (
    <footer className="relative -mt-[90px] bg-[linear-gradient(to_bottom,transparent_0,transparent_90px,var(--color-navy-900)_90px)] text-white">
      {/* Callback band – its top 90px overlaps the last page section (which must end with ≥ pb-36) */}
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[var(--radius-xl)] bg-navy-800 px-5 py-6 shadow-[var(--shadow-lift)] ring-1 ring-white/10 md:rounded-[var(--radius-2xl)] md:px-12 md:py-10">
          <div className="pointer-events-none absolute -top-16 -right-10 size-56 rounded-full bg-brand-600/30 blur-3xl" aria-hidden />
          <div data-reveal="zoom" className="relative grid items-center gap-4 md:gap-6 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="font-heading text-xl leading-tight font-bold text-white md:text-3xl">
                Need a quick callback? <span className="text-gold-400">Leave your number.</span>
              </p>
              <p className="mt-1.5 text-[0.85rem] text-white/70 md:mt-2 md:text-base">A moving coordinator will call you back, usually within 15 minutes.</p>
            </div>
            <CallbackForm />
          </div>
        </div>
      </div>

      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-9 pt-10 pb-10 md:gap-12 md:pt-16 md:pb-14 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="col-span-2 md:col-span-1">
          <div className="inline-block rounded-2xl bg-white p-2.5 md:p-3">
            <Image src="/brand/ambe-packers-and-movers-logo.png" alt={site.name} width={1200} height={602} sizes="160px" className="h-12 w-auto md:h-16" />
          </div>
          <p className="mt-4 max-w-sm text-[0.85rem] text-white/70 md:mt-5 md:text-[0.94rem]">
            {site.name} is a Delhi NCR relocation company with 16 branches in Delhi, Gurugram, Greater Noida and Hisar,
            handling safe, insured home, office and vehicle moves across India.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 md:mt-6">
            {[
              ["Facebook", site.social.facebook],
              ["Instagram", site.social.instagram],
              ["Pinterest", site.social.pinterest],
            ].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="chip chip-dark hover:bg-white/15">
                {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className={head}>Company</p>
          <ul className="space-y-2.5 md:space-y-3">
            {[...nav.company, ...cityHubs.map((c) => ({ label: `Packers & Movers ${c.name}`, href: `/${c.slug}` })), ...nav.legal].map((l) => (
              <li key={l.href}><Link href={l.href} className={fl}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <p className={head}>Our Services</p>
          <ul className="space-y-2.5 md:space-y-3">
            {services.map((s) => (
              <li key={s.slug}><Link href={serviceHref(s.slug)} className={fl}>{s.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 md:col-span-1">
          <p className={head}>Head Office</p>
          <ul className="space-y-3 text-[0.85rem] text-white/75 md:space-y-4 md:text-[0.94rem]">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-gold-400" aria-hidden />
              <a href={headOfficeMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">{site.headOffice.full}</a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 size-4 shrink-0 text-gold-400" aria-hidden />
              <span>
                <a href={telHref()} className="font-semibold text-white hover:text-gold-300">{site.phone.display}</a> <span className="text-white/50">(Mobile)</span><br />
                <a href={telHref(site.phoneAlt.tel)} className="hover:text-white">{site.phoneAlt.display}</a>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 size-4 shrink-0 text-gold-400" aria-hidden />
              <a href={`mailto:${site.email}`} className="break-all hover:text-white">{site.email}</a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 size-4 shrink-0 text-gold-400" aria-hidden />
              <span>{site.hours}</span>
            </li>
          </ul>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm mt-6">
            <WhatsAppIcon className="size-4" /> WhatsApp Us
          </a>
        </div>
      </div>

      {/* Locations index – strong internal linking for local SEO */}
      <div className="border-t border-white/10">
        <div className="container-x grid gap-6 py-8 md:grid-cols-2 md:gap-8 lg:grid-cols-4 md:py-10">
          {(["Delhi", "Gurugram", "Greater Noida", "Hisar"] as const).map((r) => (
            <div key={r}>
              <p className={head}>Packers & Movers {r}</p>
              <ul className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-sm md:gap-x-4 md:gap-y-2">
                {branches.filter((b) => b.region === r).map((b) => (
                  <li key={b.slug}><Link href={`/${b.slug}`} className={fl}>{b.name}</Link></li>
                ))}
                {r === "Delhi" && <li><Link href={`/${headOfficePage.slug}`} className={fl}>{headOfficePage.name}</Link></li>}
                {r === "Delhi" && areas.map((a) => (
                  <li key={a.slug}><Link href={`/${a.slug}`} className={fl}>{a.name}</Link></li>
                ))}
                {r === "Hisar" && haryanaAreas.map((a) => (
                  <li key={a.slug}><Link href={`/${a.slug}`} className={fl}>{a.name}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-1.5 py-5 text-xs text-white/55 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-4 md:py-6 md:text-[13px]">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>
            Designed and Developed by{" "}
            <a
              href="https://www.marketingpulse.in/web-design-development"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/80 underline-offset-4 transition hover:text-white hover:underline"
            >
              Marketing Pulse
            </a>
          </p>
          <p>GSTIN: {site.gstin}</p>
        </div>
      </div>
    </footer>
  );
}
