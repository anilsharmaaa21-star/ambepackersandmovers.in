"use client";

import { useState, type FormEvent } from "react";
import { Check, Flag, MapPin, Phone, User } from "lucide-react";
import { services } from "@/data/site";
import { whatsappHref } from "@/lib/contact";
import { sendLead } from "@/lib/leads";

type Status = "idle" | "sending" | "sent" | "error";

/** Hidden honeypot: real visitors never tick it, bots that fill every field do. */
function Honeypot() {
  return <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />;
}

/** Success / failure line under a form. On failure the lead is offered to WhatsApp so it is never lost. */
function FormStatus({ status, waText, dark = false }: { status: Status; waText: string; dark?: boolean }) {
  if (status !== "sent" && status !== "error") return <p role="status" aria-live="polite" className="sr-only" />;
  const link = dark ? "font-semibold text-gold-300 underline" : "font-semibold text-navy-900 underline";
  return (
    <p role="status" aria-live="polite" className={`text-sm ${dark ? "text-white/85" : "text-muted"}`}>
      {status === "sent" ? (
        <>
          Thank you! Your request has reached our team and we will call you shortly. Need it faster?{" "}
          <a href={whatsappHref(waText)} target="_blank" rel="noopener noreferrer" className={link}>Chat on WhatsApp</a>
        </>
      ) : (
        <>
          Sorry, that did not go through. Please{" "}
          <a href={whatsappHref(waText)} target="_blank" rel="noopener noreferrer" className={link}>send it on WhatsApp</a>{" "}
          or try again.
        </>
      )}
    </p>
  );
}

/**
 * Lead form. Every enquiry is emailed to site.email through Web3Forms;
 * WhatsApp stays available as the next step or fallback.
 */
export function QuoteForm({ idPrefix = "q", defaultService = "Household Shifting" }: { idPrefix?: string; defaultService?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [waText, setWaText] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const lead = {
      Name: get("name"),
      Phone: get("phone"),
      Service: get("service"),
      "Moving from": get("from"),
      "Moving to": get("to"),
      "Moving date": get("date"),
      Notes: get("notes"),
    };
    setWaText(
      ["New moving enquiry (website)", ...Object.entries(lead).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join("\n"),
    );
    if (f.get("botcheck")) return setStatus("sent");

    setStatus("sending");
    const ok = await sendLead(
      `New quote request: ${lead.Name} (${lead.Service}), ${lead["Moving from"]} to ${lead["Moving to"]}`,
      lead,
    );
    setStatus(ok ? "sent" : "error");
    if (ok) form.reset();
  }

  const id = (s: string) => `${idPrefix}-${s}`;
  const iconCls = "pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-subtle";

  return (
    <form onSubmit={onSubmit} className="grid gap-2.5" aria-describedby={id("note")}>
      <Honeypot />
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
      <div className="grid gap-2.5 min-[420px]:grid-cols-[1.25fr_1fr]">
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

      <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-1 w-full py-3 text-[0.95rem] disabled:opacity-70">
        {status === "sending" ? "Sending…" : status === "sent" ? "Sent – we'll call you shortly" : "Get My Free Quote"}
      </button>
      <FormStatus status={status} waText={waText} />

      <ul id={id("note")} className="mt-1 grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-muted">
        {["Free pre-move survey", "Written quote", "Transit insurance", "No hidden charges"].map((t) => (
          <li key={t} className="flex items-center gap-1.5">
            <Check className="size-3.5 shrink-0 text-success" aria-hidden /> {t}
          </li>
        ))}
      </ul>
    </form>
  );
}

const HOME_SIZES = ["1 BHK", "2 BHK", "3 BHK", "4 BHK / villa", "Office", "Car or bike only", "A few items"];
const selectCls =
  "field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%235a6a7b%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[position:right_10px_center] bg-no-repeat pr-7 pl-3 text-[0.9rem]";

/**
 * Short lead form for blog posts: six fields, fits a sticky sidebar on a laptop screen.
 * The email subject names the post, so the team knows which article brought the lead.
 */
export function BlogLeadForm({ idPrefix, source }: { idPrefix: string; source: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [waText, setWaText] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const lead = {
      Name: get("name"),
      Phone: get("phone"),
      "Home size": get("size"),
      "Moving from": get("from"),
      "Moving to": get("to"),
      "Moving date": get("date"),
      Source: `Blog: ${source}`,
    };
    setWaText(
      ["New moving enquiry (website blog)", ...Object.entries(lead).filter(([k, v]) => v && k !== "Source").map(([k, v]) => `${k}: ${v}`)].join("\n"),
    );
    if (f.get("botcheck")) return setStatus("sent");

    setStatus("sending");
    const ok = await sendLead(`Blog lead: ${lead.Name} (${lead["Home size"]}), ${lead["Moving from"]} to ${lead["Moving to"]}`, lead);
    setStatus(ok ? "sent" : "error");
    if (ok) form.reset();
  }

  const id = (s: string) => `${idPrefix}-${s}`;
  const iconCls = "pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-subtle";

  return (
    <form onSubmit={onSubmit} className="grid gap-2.5">
      <Honeypot />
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
      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label htmlFor={id("from")} className="sr-only">Moving from</label>
          <input id={id("from")} name="from" required placeholder="From*" className="field" />
        </div>
        <div>
          <label htmlFor={id("to")} className="sr-only">Moving to</label>
          <input id={id("to")} name="to" required placeholder="To*" className="field" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label htmlFor={id("size")} className="sr-only">Home size</label>
          <select id={id("size")} name="size" className={selectCls} defaultValue="2 BHK">
            {HOME_SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id("date")} className="sr-only">Moving date</label>
          <input id={id("date")} name="date" type="date" className="field pr-3" />
        </div>
      </div>

      <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-1 w-full py-3 text-[0.95rem] disabled:opacity-70">
        {status === "sending" ? "Sending…" : status === "sent" ? "Sent – we'll call you shortly" : "Get My Free Quote"}
      </button>
      <FormStatus status={status} waText={waText} />
    </form>
  );
}

export function CallbackForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [waText, setWaText] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const phone = String(f.get("phone") ?? "").trim();
    setWaText(`Please call me back about my move. My number: ${phone}`);
    if (f.get("botcheck")) return setStatus("sent");

    setStatus("sending");
    const ok = await sendLead(`Call-back request: ${phone}`, { Phone: phone, Request: "Please call me back about my move" });
    setStatus(ok ? "sent" : "error");
    if (ok) form.reset();
  }

  return (
    <div className="w-full">
      <form onSubmit={onSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
        <Honeypot />
        <label htmlFor="cb-phone" className="sr-only">Your phone number</label>
        <input
          id="cb-phone" name="phone" type="tel" required inputMode="tel" autoComplete="tel"
          pattern="[+0-9\s\-]{10,15}" placeholder="Your phone number" className="field field-dark flex-1 rounded-full px-6"
        />
        <button type="submit" disabled={status === "sending"} className="btn btn-gold shrink-0 disabled:opacity-70">
          {status === "sending" ? "Sending…" : status === "sent" ? "Thanks! Calling soon" : "Call Me Back"}
        </button>
      </form>
      <div className="mt-2"><FormStatus status={status} waText={waText} dark /></div>
    </div>
  );
}
