import type { Metadata } from "next";
import { Check, Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { HeroCtas, PageHero } from "@/components/page/PageParts";
import { ServiceAreas } from "@/components/home/Sections2";
import { headOfficeMapsUrl, site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/contact";
import { JsonLd, pageSchema } from "@/lib/schema";
import { social } from "@/lib/social";

const description = `Contact ${site.name} for a free moving quote. Call our head office on ${site.phone.display}, WhatsApp ${site.whatsappDisplay}, or visit one of our 16 branches in Delhi NCR and Hisar.`;

export const metadata: Metadata = {
  title: "Contact Us – Free Moving Quote",
  description,
  alternates: { canonical: "/contact" },
  ...social({ url: "/contact", title: `Contact ${site.name}`, description }),
};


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
    { icon: Phone, label: "Call head office 24×7", value: site.phone.display, sub: site.phoneAlt.display, href: telHref(), subHref: telHref(site.phoneAlt.tel) },
    { icon: MessageCircle, label: "WhatsApp", value: site.whatsappDisplay, sub: "Send photos or a video of your items", href: whatsappHref(), external: true },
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
        <HeroCtas whatsapp={whatsappHref()} />
      </PageHero>

      {/* Contact cards + form */}
      <section className="section" aria-labelledby="reach-title">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_420px] lg:gap-14">
          <div>
            <p className="eyebrow mb-3">Get in touch</p>
            <h2 id="reach-title" className="t-h2">Talk to a <span className="accent">moving expert</span></h2>
            <p className="mt-3 t-lead md:mt-4">
              Whether you are moving a 1 BHK across Delhi or an entire office to another state, tell us what you need.
              We will arrange a free survey, in person or on a video call, and send a clear written quotation.
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-2.5 md:mt-8 md:gap-4">
              {cards.map(({ icon: Icon, label, value, sub, href, subHref, external }) => (
                <li key={label} data-reveal className="card lift flex min-w-0 flex-col gap-2.5 p-3.5 sm:flex-row sm:gap-4 sm:p-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 sm:size-12 sm:rounded-2xl">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted sm:text-sm">{label}</p>
                    {href ? (
                      <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-0.5 block font-heading text-[0.84rem] leading-snug font-semibold break-words text-navy-900 hover:text-brand-600 sm:text-base">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-heading text-[0.84rem] leading-snug font-semibold text-navy-900 sm:text-base">{value}</p>
                    )}
                    {subHref ? (
                      <a href={subHref} className="text-xs font-medium text-navy-900 hover:text-brand-600 sm:text-sm">{sub}</a>
                    ) : (
                      <p className="mt-0.5 text-xs leading-snug text-muted sm:text-sm">{sub}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Head office */}
            <div data-reveal className="card mt-3 overflow-hidden md:mt-4">
              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between md:gap-4 md:p-5">
                <div className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-400 md:size-12 md:rounded-2xl">
                    <MapPin className="size-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm text-muted">Head office</p>
                    <p className="font-heading text-[0.9rem] leading-snug font-semibold text-navy-900 md:text-base">{site.headOffice.full}</p>
                    <a href={telHref()} className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline"><Phone className="size-3.5" aria-hidden /> {site.phone.display}</a>
                  </div>
                </div>
                <a href={headOfficeMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm shrink-0">
                  <Navigation className="size-4" aria-hidden /> Directions
                </a>
              </div>
              <iframe
                title={`Map of ${site.name} head office, Sector 27 Dwarka, Bijwasan, New Delhi`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.headOffice.full)}&z=15&output=embed`}
                className="h-56 w-full border-0 md:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div id="quote" data-reveal className="scroll-mt-24 self-start lg:sticky lg:top-24">
            <div className="rounded-[var(--radius-xl)] bg-white p-4 shadow-[var(--shadow-lift)] ring-1 ring-line sm:p-6 md:p-8">
              <h2 className="text-center text-lg font-bold sm:text-2xl">Request a free moving estimate</h2>
              <p className="mt-1 mb-4 text-center text-[0.8rem] text-muted sm:mb-6 sm:text-sm">Takes 30 seconds. We reply on call or WhatsApp.</p>
              <QuoteForm idPrefix="contact" />
            </div>
          </div>
        </div>
      </section>

      <ServiceAreas />

      {/* Quote tips – closing soft section */}
      <section className="bg-soft pt-10 pb-32 md:pt-20 md:pb-40" aria-labelledby="tips-title">
        <div className="container-x grid gap-6 md:gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div data-reveal>
            <p className="eyebrow mb-3">Quick tip</p>
            <h2 id="tips-title" className="t-h2">Get the most <span className="accent">accurate quote</span></h2>
            <p className="mt-3 t-lead md:mt-4">
              Share these details when you call or WhatsApp us. Photos or a short video of your rooms help us quote
              accurately, even before the survey.
            </p>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2 md:gap-3">
            {quoteTips.map((t) => (
              <li key={t} data-reveal className="card lift flex items-start gap-3 p-3.5 text-[0.86rem] font-medium text-navy-900 md:p-5 md:text-[0.95rem]">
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
