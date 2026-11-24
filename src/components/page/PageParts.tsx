import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/ui/primitives";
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
      <Image src={image} alt="" fill preload sizes="100vw" className="-z-10 object-cover object-[70%_center] opacity-80" />
      <div className="scrim-hero absolute inset-0 -z-10" aria-hidden />
      <div className="container-x py-14 md:py-20 2xl:py-24">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
            {trail.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                {i === trail.length - 1 ? (
                  <span aria-current="page" className="font-medium text-white">{c.name}</span>
                ) : (
                  <Link href={c.href} className="hover:text-white">{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl 2xl:max-w-4xl">
          {eyebrow && <p className="eyebrow mb-4 text-gold-400">{eyebrow}</p>}
          <h1 className="t-display text-white">{title}</h1>
          {lead && <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-white/85 2xl:text-[1.15rem]">{lead}</p>}
          {children}
        </div>
      </div>
      {imageCredit && (
        <p className="absolute right-3 bottom-2 max-w-[70%] text-right text-[11px] text-white/55 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-white">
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
    <section className="bg-soft pt-16 pb-36 md:pt-24 md:pb-44">
      <div className="container-x">
        <div className="card flex flex-col items-start gap-8 p-8 md:p-12 xl:flex-row xl:items-center xl:justify-between">
          <div className="max-w-2xl">
            <h2 className="t-h2">{title}</h2>
            <p className="mt-3 t-lead">{text}</p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={telHref()} className="btn btn-primary px-7"><Phone className="size-4" aria-hidden /> {site.phone.display}</a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp px-7">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
            <Link href="/contact#quote" className="btn btn-outline px-7">Get a quote</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Two-column text + media block used across company pages. */
export function Split({ children, media, reverse = false }: { children: ReactNode; media: ReactNode; reverse?: boolean }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={reverse ? "lg:order-2" : ""}>{children}</div>
      <div className={reverse ? "lg:order-1" : ""}>{media}</div>
    </div>
  );
}
