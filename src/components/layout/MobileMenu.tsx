"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const noopSubscribe = () => () => {};
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { areas, branches, haryanaAreas, headOfficePage, serviceHref, services, site } from "@/data/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  // true only on the client – the drawer is portalled to <body> so the header's backdrop-filter can't trap it
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const link = "press block rounded-xl px-3 py-2.5 text-[0.92rem] text-navy-900 hover:bg-soft active:bg-soft";
  const group = "group border-b border-line py-1";
  const summary = "flex cursor-pointer list-none items-center justify-between px-3 py-3 font-heading text-[0.95rem] font-semibold text-navy-900";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="press grid size-11 place-items-center rounded-full bg-white text-navy-900 shadow-[0_6px_20px_-12px_rgb(10_23_38/0.5)] ring-1 ring-black/5"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <Menu className="size-5" aria-hidden />
      </button>

      {mounted &&
        createPortal(
          <>
      <div
        className={`fixed inset-0 z-50 bg-navy-950/50 transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={close}
        aria-hidden
      />
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col rounded-l-[var(--radius-xl)] bg-white pb-[env(safe-area-inset-bottom)] shadow-[var(--shadow-lift)] transition-transform duration-300 ease-[var(--ease-out-soft)] ${open ? "translate-x-0" : "translate-x-full"}`}
        inert={!open}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <span className="font-heading font-semibold text-navy-900">Menu</span>
          <button type="button" onClick={close} className="grid size-10 place-items-center rounded-full bg-soft" aria-label="Close menu">
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-2">
          <Link href="/" onClick={close} className={`${link} font-heading font-semibold`}>Home</Link>
          <Link href="/about" onClick={close} className={`${link} font-heading font-semibold`}>About Us</Link>

          <details className={group}>
            <summary className={summary}>Moving Services <ChevronDown className="size-4 transition group-open:rotate-180" aria-hidden /></summary>
            {services.map((s) => (
              <Link key={s.slug} href={serviceHref(s.slug)} onClick={close} className={link}>{s.name}</Link>
            ))}
            <Link href="/services" onClick={close} className={`${link} font-semibold text-brand-600`}>All services →</Link>
          </details>

          {(["Delhi", "Gurugram", "Greater Noida", "Hisar"] as const).map((r) => (
            <details key={r} className={group}>
              <summary className={summary}>Packers & Movers {r} <ChevronDown className="size-4 transition group-open:rotate-180" aria-hidden /></summary>
              {branches.filter((b) => b.region === r).map((b) => (
                <Link key={b.slug} href={`/${b.slug}`} onClick={close} className={link}>{b.name}</Link>
              ))}
              {r === "Delhi" && <Link href={`/${headOfficePage.slug}`} onClick={close} className={link}>{headOfficePage.name}</Link>}
              {r === "Delhi" && areas.map((a) => (
                <Link key={a.slug} href={`/${a.slug}`} onClick={close} className={link}>{a.name}</Link>
              ))}
              {r === "Hisar" && haryanaAreas.map((a) => (
                <Link key={a.slug} href={`/${a.slug}`} onClick={close} className={link}>{a.name}</Link>
              ))}
            </details>
          ))}

          <Link href="/blog" onClick={close} className={`${link} font-heading font-semibold`}>Blog</Link>
          <Link href="/contact" onClick={close} className={`${link} font-heading font-semibold`}>Contact</Link>
        </div>

        <div className="grid gap-2 border-t border-line p-4">
          <a href={`tel:${site.phone.tel}`} className="btn btn-dark"><Phone className="size-4" aria-hidden /> {site.phone.display}</a>
          <Link href="/#quote" onClick={close} className="btn btn-primary">Get Free Quote</Link>
        </div>
      </nav>
          </>,
          document.body,
        )}
    </div>
  );
}
