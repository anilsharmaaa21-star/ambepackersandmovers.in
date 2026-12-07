import Link from "next/link";
import { ChevronDown, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/primitives";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ScrollFlag } from "@/components/layout/ScrollFlag";
import { areas, branches, haryanaAreas, headOfficePage, serviceHref, services, site } from "@/data/site";
import { telHref } from "@/lib/contact";

const dropPanel =
  "invisible absolute top-full left-1/2 z-50 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100";

const navLink =
  "relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.88rem] font-medium text-navy-900 transition hover:bg-soft hover:text-brand-600";

/** White "island" sitting on the glass header bar. */
const island = "rounded-full bg-white shadow-[0_6px_20px_-12px_rgb(10_23_38/0.5)] ring-1 ring-black/5";

/**
 * Floating glass header. It is fixed over the top of every page's dark hero; once the page
 * scrolls, ScrollFlag sets html[data-scrolled] and the bar turns into frosted white (see .hdr-bar).
 */
export function Header() {
  // Three menu columns; Greater Noida and Hisar have one branch each, so they share the last column.
  const columns = [["Delhi"], ["Gurugram"], ["Greater Noida", "Hisar"]] as const;
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 pt-3.5 md:pt-6">
      <ScrollFlag />
      <div className="container-x">
        <div className="hdr-bar pointer-events-auto flex items-center justify-between gap-2 rounded-full p-1.5 md:gap-4">
          <div className={`${island} flex h-11 items-center px-3.5 md:h-[52px] md:px-5`}>
            <Logo priority className="[&_img]:h-[34px] md:[&_img]:h-[42px]" />
          </div>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className={`${island} flex items-center gap-0.5 p-1`}>
              <li className="group relative">
                <Link href="/services" className={navLink} aria-haspopup="true">
                  Services <ChevronDown className="size-4 transition group-hover:rotate-180" aria-hidden />
                </Link>
                <div className={dropPanel}>
                  <ul className="card w-[340px] p-2">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link href={serviceHref(s.slug)} className="block rounded-[var(--radius-md)] px-4 py-3 transition hover:translate-x-1 hover:bg-soft">
                          <span className="block font-heading text-[0.95rem] font-semibold text-navy-900">{s.name}</span>
                          <span className="block text-sm leading-snug text-muted">{s.short}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>

              <li className="group relative">
                <Link href="/packers-and-movers-delhi" className={navLink} aria-haspopup="true">
                  Locations <ChevronDown className="size-4 transition group-hover:rotate-180" aria-hidden />
                </Link>
                <div className={dropPanel}>
                  <div className="card grid w-[760px] grid-cols-3 gap-6 p-6">
                    {columns.map((col) => (
                      <div key={col[0]} className="space-y-6">
                        {col.map((r) => (
                          <div key={r}>
                            <p className="mb-3 flex items-center gap-1.5 font-display text-xs font-medium tracking-[0.14em] text-brand-600 uppercase">
                              <MapPin className="size-3.5" aria-hidden /> {r}
                            </p>
                            <ul className="space-y-0.5">
                              {branches.filter((b) => b.region === r).map((b) => (
                                <li key={b.slug}>
                                  <Link href={`/${b.slug}`} className="block rounded-lg px-2 py-1.5 text-sm text-navy-900 hover:bg-soft">
                                    {b.name}
                                  </Link>
                                </li>
                              ))}
                              {r === "Delhi" && (
                                <li>
                                  <Link href={`/${headOfficePage.slug}`} className="block rounded-lg px-2 py-1.5 text-sm text-navy-900 hover:bg-soft">
                                    {headOfficePage.name}
                                  </Link>
                                </li>
                              )}
                              {r === "Delhi" &&
                                areas.map((a) => (
                                  <li key={a.slug}>
                                    <Link href={`/${a.slug}`} className="block rounded-lg px-2 py-1.5 text-sm text-muted hover:bg-soft hover:text-navy-900">
                                      {a.name}
                                    </Link>
                                  </li>
                                ))}
                              {r === "Hisar" &&
                                haryanaAreas.map((a) => (
                                  <li key={a.slug}>
                                    <Link href={`/${a.slug}`} className="block rounded-lg px-2 py-1.5 text-sm text-muted hover:bg-soft hover:text-navy-900">
                                      {a.name}
                                    </Link>
                                  </li>
                                ))}
                            </ul>
                            {(r === "Delhi" || r === "Gurugram") && (
                              <Link
                                href={r === "Delhi" ? "/packers-and-movers-delhi" : "/packers-and-movers-gurgaon"}
                                className="mt-3 inline-block px-2 text-sm font-semibold text-brand-600 hover:underline"
                              >
                                All of {r} →
                              </Link>
                            )}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </li>

              <li><Link href="/about" className={navLink}>About</Link></li>
              <li><Link href="/blog" className={navLink}>Blog</Link></li>
              <li><Link href="/contact" className={navLink}>Contact</Link></li>
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 md:gap-2">
            {/* Phone island with a hover panel for the second number, email and hours */}
            <div className="group relative hidden sm:block">
              <a href={telHref()} className={`${island} flex h-11 items-center gap-2 pr-3 pl-1.5 text-navy-900 md:h-[52px] md:pr-4 md:pl-2`} aria-label={`Call ${site.phone.display}`}>
                <span className="grid size-8 place-items-center rounded-full bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white md:size-9">
                  <Phone className="size-4" aria-hidden />
                </span>
                <span className="font-heading text-[0.88rem] font-semibold whitespace-nowrap">{site.phone.display}</span>
                <ChevronDown className="hidden size-4 text-muted transition group-hover:rotate-180 xl:block" aria-hidden />
              </a>
              <div className="invisible absolute top-full right-0 z-50 hidden translate-y-2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 xl:block">
                <ul className="card w-[280px] space-y-1 p-2 text-sm text-navy-900">
                  <li>
                    <a href={telHref()} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-soft">
                      <Phone className="size-4 text-brand-600" aria-hidden /> <span><b className="font-semibold">{site.phone.display}</b><span className="block text-xs text-muted">Head office, 24×7</span></span>
                    </a>
                  </li>
                  <li>
                    <a href={telHref(site.phoneAlt.tel)} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-soft">
                      <Phone className="size-4 text-brand-600" aria-hidden /> <span><b className="font-semibold">{site.phoneAlt.display}</b><span className="block text-xs text-muted">Bookings and quotes</span></span>
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${site.email}`} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-soft">
                      <Mail className="size-4 shrink-0 text-brand-600" aria-hidden /> <span className="truncate">{site.email}</span>
                    </a>
                  </li>
                  <li className="flex items-center gap-3 px-3 py-2 text-muted">
                    <Clock className="size-4 text-brand-600" aria-hidden /> {site.hours}
                  </li>
                </ul>
              </div>
            </div>
            <a href={telHref()} className={`${island} grid size-11 place-items-center text-brand-600 sm:hidden`} aria-label={`Call ${site.phone.display}`}>
              <Phone className="size-[18px]" aria-hidden />
            </a>
            <Link href="/#quote" className="hidden h-11 items-center rounded-full bg-brand-600 px-5 font-heading text-[0.88rem] font-semibold text-white shadow-[var(--shadow-cta)] transition hover:-translate-y-0.5 hover:bg-brand-700 md:inline-flex md:h-[52px] md:px-6">
              Free Quote
            </Link>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
