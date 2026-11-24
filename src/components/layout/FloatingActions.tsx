import Link from "next/link";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/primitives";
import { telHref, whatsappHref } from "@/lib/contact";

export function FloatingActions() {
  return (
    <>
      {/* Desktop / tablet floating WhatsApp */}
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-6 z-40 hidden size-12 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_28px_-8px_rgb(37_211_102/0.7)] pulse-ring transition hover:scale-110 md:grid"
      >
        <WhatsAppIcon className="size-6" />
      </a>

      {/* Mobile sticky action bar */}
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line/80 bg-white/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-14px_rgb(15_34_56/0.35)] backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-[1fr_1fr_1.5fr] items-center gap-2">
          <a href={telHref()} className="press flex flex-col items-center gap-0.5 rounded-xl py-1 text-[11px] font-semibold text-navy-900">
            <span className="grid size-8 place-items-center rounded-full bg-navy-900 text-white"><Phone className="size-4" aria-hidden /></span>
            Call
          </a>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="press flex flex-col items-center gap-0.5 rounded-xl py-1 text-[11px] font-semibold text-navy-900">
            <span className="grid size-8 place-items-center rounded-full bg-whatsapp text-white"><WhatsAppIcon className="size-4" /></span>
            WhatsApp
          </a>
          <Link href="/#quote" className="btn btn-primary h-11 py-0 text-[0.88rem]">Get Free Quote</Link>
        </div>
      </nav>
    </>
  );
}
