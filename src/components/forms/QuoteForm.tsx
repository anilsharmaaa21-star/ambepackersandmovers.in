"use client";

import { useState, type FormEvent } from "react";
import { Check, Flag, MapPin, Phone, User } from "lucide-react";
import { services } from "@/data/site";
import { whatsappHref } from "@/lib/contact";

/**
 * Lead form. Right now it hands the enquiry to WhatsApp (works with zero backend).
 * TODO: also POST to a Server Action that emails info@ once SMTP/Resend is configured.
 */
export function QuoteForm({ idPrefix = "q", defaultService = "Household Shifting" }: { idPrefix?: string; defaultService?: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const lines = [
      "New moving enquiry (website)",
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Service: ${get("service")}`,
      `From: ${get("from")}`,
      `To: ${get("to")}`,
      get("date") && `Date: ${get("date")}`,
      get("notes") && `Notes: ${get("notes")}`,
    ].filter(Boolean);
    window.open(whatsappHref(lines.join("\n")), "_blank", "noopener");
    setSent(true);
  }

  const id = (s: string) => `${idPrefix}-${s}`;
  const iconCls = "pointer-events-none absolute top-1/2 right-4 size-[18px] -translate-y-1/2 text-subtle";

  return (
    <form onSubmit={onSubmit} className="grid gap-3" aria-describedby={id("note")}>
      <div className="relative">
        <label htmlFor={id("name")} className="sr-only">Full name</label>
        <input id={id("name")} name="name" required autoComplete="name" placeholder="Full name*" className="field pr-11" />
        <User className={iconCls} aria-hidden />
      </div>
      <div className="relative">
        <label htmlFor={id("phone")} className="sr-only">Phone number</label>
        <input
          id={id("phone")} name="phone" type="tel" required inputMode="tel" autoComplete="tel"
          pattern="[+0-9\s\-]{10,15}" title="Enter a valid 10-digit mobile number"
          placeholder="Phone number*" className="field pr-11"
        />
        <Phone className={iconCls} aria-hidden />
      </div>
      <div className="grid gap-3 min-[420px]:grid-cols-[1.25fr_1fr]">
        <div>
          <label htmlFor={id("service")} className="sr-only">Service required</label>
          <select id={id("service")} name="service" className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%235a6a7b%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[position:right_10px_center] bg-no-repeat pr-7 pl-3 text-[0.9rem]" defaultValue={defaultService}>
            {services.map((s) => <option key={s.slug}>{s.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id("date")} className="sr-only">Moving date</label>
          <input id={id("date")} name="date" type="date" className="field pr-3" />
        </div>
      </div>
      <div className="relative">
        <label htmlFor={id("from")} className="sr-only">Moving from</label>
        <input id={id("from")} name="from" required placeholder="Moving from (city / area)*" className="field pr-11" />
        <MapPin className={iconCls} aria-hidden />
      </div>
      <div className="relative">
        <label htmlFor={id("to")} className="sr-only">Moving to</label>
        <input id={id("to")} name="to" required placeholder="Moving to (city / area)*" className="field pr-11" />
        <Flag className={iconCls} aria-hidden />
      </div>
      <label htmlFor={id("notes")} className="sr-only">Notes</label>
      <textarea id={id("notes")} name="notes" rows={2} placeholder="Anything we should know? (optional)" className="field resize-none" />

      <button type="submit" className="btn btn-primary mt-1 w-full py-4 text-base">
        {sent ? "Sent – we'll call you shortly" : "Get My Free Quote"}
      </button>

      <ul id={id("note")} className="mt-1 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13px] text-muted">
        {["Free pre-move survey", "Written quote", "Transit insurance", "No hidden charges"].map((t) => (
          <li key={t} className="flex items-center gap-1.5">
            <Check className="size-3.5 shrink-0 text-success" aria-hidden /> {t}
          </li>
        ))}
      </ul>
    </form>
  );
}

export function CallbackForm() {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const phone = String(new FormData(e.currentTarget).get("phone") ?? "");
    window.open(whatsappHref(`Please call me back about my move. My number: ${phone}`), "_blank", "noopener");
    setSent(true);
  }
  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
      <label htmlFor="cb-phone" className="sr-only">Your phone number</label>
      <input
        id="cb-phone" name="phone" type="tel" required inputMode="tel" autoComplete="tel"
        pattern="[+0-9\s\-]{10,15}" placeholder="Your phone number" className="field field-dark flex-1 rounded-full px-6"
      />
      <button type="submit" className="btn btn-gold shrink-0">{sent ? "Thanks! Calling soon" : "Call Me Back"}</button>
    </form>
  );
}
