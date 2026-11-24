import Link from "next/link";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/primitives";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { areas, branches, serviceHref, services, site } from "@/data/site";
import { telHref } from "@/lib/contact";

function TopBar() {
  return (
    <div className="hidden bg-navy-950 text-xs text-white/80 md:block">
      <div className="container-x flex h-9 items-center justify-between gap-4">
        <p className="hidden items-center gap-2 md:flex">
          <span className="size-1.5 rounded-full bg-gold-400" aria-hidden />
          {site.certifications.join(" · ")} · GST Registered
        </p>
        <div className="flex w-full items-center justify-between gap-5 md:w-auto md:justify-end">
          <a href={`mailto:${site.email}`} className="hidden items-center gap-1.5 hover:text-white sm:inline-flex">
            <Mail className="size-3.5" aria-hidden /> {site.email}
          </a>
          <a href={telHref()} className="inline-flex items-center gap-1.5 font-medium text-white hover:text-gold-300">
            <Phone className="size-3.5" aria-hidden /> {site.phone.display}
          </a>
          <a href={telHref(site.phoneAlt.tel)} className="inline-flex items-center gap-1.5 hover:text-white">
            <Phone className="size-3.5" aria-hidden /> {site.phoneAlt.display}
          </a>
        </div>
      </div>
    </div>
  );
}

const dropPanel =
  "invisible absolute top-full left-1/2 z-50 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100";

const navLink =
  "relative inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[0.9rem] font-medium text-navy-900 transition hover:text-brand-600 after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-600 after:transition-transform after:duration-300 hover:after:scale-x-100";

export function Header() {
  const regions = ["Delhi", "Gurugram", "Greater Noida"] as const;
  return (
    <>
      <TopBar />
      <header className="header-scroll sticky top-0 z-40 border-b border-line/70 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
        <div className="container-x flex h-[60px] items-center justify-between gap-4 md:h-[74px] md:gap-6">
          <Logo priority />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              <li><Link href="/about" className={navLink}>About Us</Link></li>

              <li className="group relative">
                <Link href="/services" className={navLink} aria-haspopup="true">
                  Moving Services <ChevronDown className="size-4 transition group-hover:rotate-180" aria-hidden />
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
                    {regions.map((r) => (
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
                          {r === "Delhi" &&
                            areas.map((a) => (
                              <li key={a.slug}>
                                <Link href={`/${a.slug}`} className="block rounded-lg px-2 py-1.5 text-sm text-muted hover:bg-soft hover:text-navy-900">
                                  {a.name}
                                </Link>
                              </li>
                            ))}
                        </ul>
                        {r !== "Greater Noida" && (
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
                </div>
              </li>

              <li><Link href="/blog" className={navLink}>Blog</Link></li>
              <li><Link href="/contact" className={navLink}>Contact</Link></li>
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={telHref()} className="ring-hover group hidden items-center gap-2.5 xl:flex" aria-label={`Call ${site.phone.display}`}>
              <span className="grid size-9 place-items-center rounded-full bg-brand-50 text-brand-600 transition duration-300 group-hover:bg-brand-600 group-hover:text-white">
                <Phone className="size-[18px]" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-muted">Call 24×7</span>
                <span className="block font-heading text-[0.9rem] font-semibold text-navy-900">{site.phone.display}</span>
              </span>
            </a>
            <Link href="/#quote" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Get Free Quote
            </Link>
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  );
}
