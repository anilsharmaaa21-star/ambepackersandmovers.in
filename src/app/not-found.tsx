import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home, MapPin, Phone, Truck } from "lucide-react";
import { delay, WhatsAppIcon } from "@/components/ui/primitives";
import { branches, cityHubs, serviceHref, services, site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Page not found",
  description: `This page does not exist. Find packers and movers services, branches and contact details for ${site.name}.`,
  robots: { index: false, follow: true },
};

const popular = [
  ...cityHubs.map((h) => ({ href: `/${h.slug}`, label: `Packers and movers in ${h.name}` })),
  { href: `/${branches[0].slug}`, label: `Packers and movers in ${branches[0].name}` },
  { href: "/contact", label: "Contact and branch addresses" },
];

export default function NotFound() {
  return (
    <>
      <section className="hero-frame text-white">
        <div className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-brand-600/25 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-gold-400/15 blur-3xl" aria-hidden />
        <div className="container-x pt-[108px] pb-14 text-center md:pt-[150px] md:pb-24">
          <p style={delay(0)} className="anim-in font-display text-[5.5rem] leading-none font-semibold text-gold-400 md:text-[8rem]">
            4<span className="inline-block text-white"><Truck className="float-y mx-1 inline size-[0.8em] align-[-0.08em]" aria-hidden /></span>4
          </p>
          <h1 style={delay(1)} className="anim-in t-h2 mt-4 text-white">This page has moved, or never existed</h1>
          <p style={delay(2)} className="anim-in mx-auto mt-3 max-w-xl t-lead text-white/75">
            The link may be old or mistyped. Your move is still in safe hands: pick a page below, or call us and
            we will help straight away.
          </p>
          <div style={delay(3)} className="anim-in mx-auto mt-7 grid max-w-md grid-cols-2 gap-2.5 sm:flex sm:max-w-none sm:justify-center sm:gap-3">
            <Link href="/" className="btn btn-gold col-span-2"><Home className="size-4" aria-hidden /> Back to home</Link>
            <a href={telHref()} className="btn btn-ghost-light"><Phone className="size-4" aria-hidden /> Call us</a>
            <a href={whatsappHref("Hi, I need help finding the right page for my move.")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="bg-soft pt-10 pb-32 md:pt-16 md:pb-40" aria-labelledby="nf-links">
        <div className="container-x grid gap-4 md:grid-cols-2 md:gap-5">
          <h2 id="nf-links" className="sr-only">Popular pages</h2>
          <div data-reveal className="card p-5 md:p-6">
            <p className="eyebrow mb-3">Our services</p>
            <ul className="divide-y divide-line">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)} className="group flex items-center justify-between gap-3 py-2.5 text-[0.92rem] font-medium text-navy-900 hover:text-brand-600">
                    {s.name}
                    <ArrowRight className="size-4 text-subtle transition group-hover:translate-x-1 group-hover:text-brand-600" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={delay(1)} className="card p-5 md:p-6">
            <p className="eyebrow mb-3">Popular pages</p>
            <ul className="divide-y divide-line">
              {popular.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="group flex items-center justify-between gap-3 py-2.5 text-[0.92rem] font-medium text-navy-900 hover:text-brand-600">
                    <span className="flex items-center gap-2"><MapPin className="size-4 shrink-0 text-brand-600" aria-hidden /> {p.label}</span>
                    <ArrowRight className="size-4 text-subtle transition group-hover:translate-x-1 group-hover:text-brand-600" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
