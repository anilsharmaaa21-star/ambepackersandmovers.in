import { Check, Phone } from "lucide-react";
import { BlogLeadForm } from "@/components/forms/QuoteForm";
import { WhatsAppIcon } from "@/components/ui/primitives";
import { site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/contact";

/** Lead-gen card for blog posts: sticky in the desktop sidebar, inline in the article on phones. */
export function BlogLeadCard({
  idPrefix,
  title,
  text,
  source,
  headingLevel = "p",
}: {
  idPrefix: string;
  title: string;
  text: string;
  /** Post title, sent with the lead */
  source: string;
  headingLevel?: "p" | "h2";
}) {
  const Heading = headingLevel;
  return (
    <div className="overflow-hidden rounded-[var(--radius-xl)] bg-white shadow-[var(--shadow-lift)] ring-1 ring-line">
      <div className="bg-navy-900 px-4 py-4 text-white sm:px-5">
        <p className="eyebrow text-gold-400">Free moving quote</p>
        <Heading className="mt-1.5 font-heading text-[1.1rem] leading-snug font-bold text-white sm:text-[1.2rem]">{title}</Heading>
        <p className="mt-1 text-[0.82rem] leading-relaxed text-white/75 sm:text-[0.86rem]">{text}</p>
      </div>
      <div className="p-4 sm:p-5">
        <BlogLeadForm idPrefix={idPrefix} source={source} />
        <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
          {["Free survey", "Written quote", "No hidden charges"].map((t) => (
            <li key={t} className="flex items-center gap-1">
              <Check className="size-3.5 shrink-0 text-success" aria-hidden /> {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-2.5 border-t border-line bg-soft/60 p-3 sm:p-4">
        <a href={telHref()} className="btn btn-dark btn-sm" aria-label={`Call ${site.phone.display}`}>
          <Phone className="size-4" aria-hidden /> Call now
        </a>
        <a href={whatsappHref(`Hi, I read your guide "${source}" and need a moving quote.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
