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
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-2.5 backdrop-blur md:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a href={telHref()} className="btn btn-dark btn-sm px-2"><Phone className="size-4" aria-hidden /> Call</a>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm px-2">
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
          <Link href="/#quote" className="btn btn-primary btn-sm px-2">Quote</Link>
        </div>
      </div>
    </>
  );
}
