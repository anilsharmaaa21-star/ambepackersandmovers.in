import type { Metadata } from "next";
import { Check, Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { PageHero } from "@/components/page/PageParts";
import { ServiceAreas } from "@/components/home/Sections2";
import { WhatsAppIcon } from "@/components/ui/primitives";
import { branches, mapsUrl, site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/contact";
import { JsonLd, pageSchema } from "@/lib/schema";

const description = `Contact ${site.name} for a free moving quote. Call ${site.phone.display}, WhatsApp us, email ${site.email} or visit one of our 11 branches in Delhi, Gurugram and Greater Noida.`;

export const metadata: Metadata = {
  title: "Contact Us – Free Moving Quote",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: `Contact ${site.name}`, description },
};

const head = branches[0]; // Dwarka Sector 19 – head office

const quoteTips = [
  "A list of large items: beds, sofas, wardrobes, appliances",
  "Your current and new floor, and whether there is a lift",
  "Any car or bike that needs to move",
  "Your preferred moving date and time",
  "Fragile or high-value items that need special care",
  "Whether you need storage or insurance",
];

export default function ContactPage() {
  const cards = [
    { icon: Phone, label: "Call us 24×7", value: site.phone.display, sub: site.phoneAlt.display, href: telHref(), subHref: telHref(site.phoneAlt.tel) },
    { icon: MessageCircle, label: "WhatsApp", value: site.phone.display, sub: "Send photos or a video of your items", href: whatsappHref(), external: true },
    { icon: Mail, label: "Email", value: site.email, sub: "We reply within one working day", href: `mailto:${site.email}` },
    { icon: Clock, label: "Working hours", value: "7 AM – 11 PM, all 7 days", sub: "Phone support available 24×7" },
  ];

  return (
    <>
      <JsonLd data={pageSchema("ContactPage", "/contact", `Contact ${site.name}`, description)} />
      <PageHero
        crumbs={[{ name: "Contact", href: "/contact" }]}
        eyebrow="Contact us"
        title={<>Let’s plan your <span className="text-gold-400">move together.</span></>}
        lead="Call, WhatsApp or send the form. A moving coordinator will get back to you quickly with a free survey and a written quotation."
        image="/images/hero-movers-loading.webp"
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={telHref()} className="btn btn-gold px-7 text-base"><Phone className="size-[18px]" aria-hidden /> Call {site.phone.display}</a>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light px-7 text-base">
            <WhatsAppIcon className="size-[18px]" /> WhatsApp Us
          </a>
        </div>
      </PageHero>

      {/* Contact cards + form */}
      <section className="section" aria-labelledby="reach-title">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_480px] lg:gap-14">
          <div>
            <p className="eyebrow mb-4">Get in touch</p>
            <h2 id="reach-title" className="t-h2">Talk to a <span className="accent">moving expert</span></h2>
            <p className="mt-4 t-lead">
              Whether you are moving a 1 BHK across Delhi or an entire office to another state, tell us what you need.
              We will arrange a free survey, in person or on a video call, and send a clear written quotation.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {cards.map(({ icon: Icon, label, value, sub, href, subHref, external }) => (
                <li key={label} className="card flex gap-4 p-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-muted">{label}</p>
                    {href ? (
                      <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-0.5 block font-heading font-semibold break-words text-navy-900 hover:text-brand-600">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-heading font-semibold text-navy-900">{value}</p>
                    )}
                    {subHref ? (
                      <a href={subHref} className="text-sm font-medium text-navy-900 hover:text-brand-600">{sub}</a>
                    ) : (
                      <p className="text-sm text-muted">{sub}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Head office */}
            <div className="card mt-4 overflow-hidden">
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-gold-400">
                    <MapPin className="size-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm text-muted">Head office</p>
                    <p className="font-heading font-semibold text-navy-900">{head.address}</p>
                  </div>
                </div>
                <a href={mapsUrl(head.cid)} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm shrink-0">
                  <Navigation className="size-4" aria-hidden /> Directions
                </a>
              </div>
              <iframe
                title={`Map of ${site.name} head office, Dwarka Sector 19B, Delhi`}
                src={`https://www.google.com/maps?q=${head.geo.lat},${head.geo.lng}&z=15&output=embed`}
                className="h-72 w-full border-0 md:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div id="quote" className="scroll-mt-32 self-start lg:sticky lg:top-32">
            <div className="rounded-[var(--radius-xl)] bg-white p-6 shadow-[var(--shadow-lift)] ring-1 ring-line sm:p-8">
              <h2 className="text-center text-2xl font-bold">Request a free moving estimate</h2>
              <p className="mt-1.5 mb-6 text-center text-sm text-muted">Takes 30 seconds. We reply on call or WhatsApp.</p>
              <QuoteForm idPrefix="contact" />
            </div>
          </div>
        </div>
      </section>

      <ServiceAreas />

      {/* Quote tips – closing soft section */}
      <section className="bg-soft pt-16 pb-36 md:pt-24 md:pb-44" aria-labelledby="tips-title">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-4">Quick tip</p>
            <h2 id="tips-title" className="t-h2">Get the most <span className="accent">accurate quote</span></h2>
            <p className="mt-4 t-lead">
              Share these details when you call or WhatsApp us. Photos or a short video of your rooms help us quote
              accurately, even before the survey.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {quoteTips.map((t) => (
              <li key={t} className="card flex items-start gap-3 p-5 text-[0.95rem] font-medium text-navy-900">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
