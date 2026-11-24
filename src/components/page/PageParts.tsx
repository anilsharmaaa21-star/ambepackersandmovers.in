import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { delay, WhatsAppIcon } from "@/components/ui/primitives";
import { site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/contact";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export type Crumb = { name: string; href: string };

/** Full-bleed inner-page hero with visible breadcrumbs + BreadcrumbList schema. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  image = "/images/hero-movers-loading.webp",
  imageCredit,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs: Crumb[];
  image?: string;
  /** Required when the hero photo is a licensed third-party image */
  imageCredit?: ReactNode;
  children?: ReactNode;
}) {
  const trail = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      <JsonLd data={breadcrumbSchema(trail)} />
      <Image src={image} alt="" fill preload sizes="100vw" className="ken-burns -z-10 object-cover object-[70%_center] opacity-80" />
      <div className="scrim-hero absolute inset-0 -z-10" aria-hidden />
      <div className="container-x py-8 md:py-16">
        <nav aria-label="Breadcrumb" style={delay(0)} className="anim-in mb-4 md:mb-6">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-white/70 md:gap-1.5 md:text-sm">
            {trail.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3 md:size-3.5" aria-hidden />}
                {i === trail.length - 1 ? (
                  <span aria-current="page" className="font-medium text-white">{c.name}</span>
                ) : (
                  <Link href={c.href} className="hover:text-white">{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl">
          {eyebrow && <p style={delay(1)} className="anim-in eyebrow mb-3 text-gold-400">{eyebrow}</p>}
          <h1 style={delay(2)} className="anim-in t-display text-white">{title}</h1>
          {lead && <p style={delay(3)} className="anim-in mt-3 max-w-2xl text-[0.92rem] leading-relaxed text-white/85 sm:mt-4 sm:text-[1rem]">{lead}</p>}
          {children && <div style={delay(4)} className="anim-in">{children}</div>}
        </div>
      </div>
      {imageCredit && (
        <p className="absolute right-3 bottom-1.5 max-w-[70%] text-right text-[10px] text-white/55 md:bottom-2 md:text-[11px] [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-white">
          {imageCredit}
        </p>
      )}
    </section>
  );
}

/** Closing call-to-action. Sits on the soft background the footer's callback band overlaps. */
export function CtaBand({
  title = <>Planning a move? <span className="accent">Get a free quote today.</span></>,
  text = "Tell us what you are moving and where. We arrange a free survey and send a written quotation with no hidden charges.",
}: {
  title?: ReactNode;
  text?: string;
}) {
  return (
    <section className="bg-soft pt-10 pb-32 md:pt-20 md:pb-40">
      <div className="container-x">
        <div data-reveal="zoom" className="card flex flex-col items-start gap-5 p-5 sm:p-8 md:gap-8 md:p-10 xl:flex-row xl:items-center xl:justify-between">
          <div className="max-w-2xl">
            <h2 className="t-h2">{title}</h2>
            <p className="mt-3 t-lead">{text}</p>
          </div>
          <div className="grid w-full shrink-0 grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:gap-3">
            <a href={telHref()} className="btn btn-primary col-span-2 sm:px-7"><Phone className="size-4" aria-hidden /> {site.phone.display}</a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp sm:px-7">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
            <Link href="/contact#quote" className="btn btn-outline sm:px-7">Get a quote</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Two-column text + media block used across company pages. */
export function Split({ children, media, reverse = false }: { children: ReactNode; media: ReactNode; reverse?: boolean }) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div className={reverse ? "lg:order-2" : ""}>{children}</div>
      <div className={reverse ? "lg:order-1" : ""}>{media}</div>
    </div>
  );
}

/** Call + WhatsApp buttons for inner-page heroes: side by side on phones, full labels from tablet up. */
export function HeroCtas({ tel = site.phone.tel, phone = site.phone.display, whatsapp }: { tel?: string; phone?: string; whatsapp: string }) {
  return (
    <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:gap-3">
      <a href={telHref(tel)} className="btn btn-gold">
        <Phone className="size-4" aria-hidden /> <span className="sm:hidden">Call now</span>
        <span className="hidden sm:inline">Call {phone}</span>
      </a>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
        <WhatsAppIcon className="size-4" /> WhatsApp<span className="hidden sm:inline">&nbsp;Us</span>
      </a>
    </div>
  );
}
