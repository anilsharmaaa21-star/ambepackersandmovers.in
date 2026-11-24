import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import { CtaBand, PageHero } from "@/components/page/PageParts";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({
  title,
  path,
  intro,
  updated,
  sections,
}: {
  title: string;
  path: string;
  intro: ReactNode;
  updated: string;
  sections: LegalSection[];
}) {
  const links = (cls: string) =>
    sections.map((s, i) => (
      <li key={s.id}>
        <a href={`#${s.id}`} className={cls}>
          {i + 1}. {s.title}
        </a>
      </li>
    ));

  return (
    <>
      <PageHero crumbs={[{ name: title, href: path }]} eyebrow="Legal" title={title} lead={`Last updated: ${updated}`} image="/images/boxes-ready-to-move.webp" />
      <section className="section">
        <div className="container-x grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-14">
          <div className="self-start lg:sticky lg:top-28">
            {/* Phones: a collapsible contents list so the policy text starts right away */}
            <details className="group rounded-[var(--radius-lg)] border border-line bg-soft lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-display text-xs font-medium tracking-[0.14em] text-brand-600 uppercase">
                On this page
                <span className="grid size-7 place-items-center rounded-full bg-white text-navy-900 transition group-open:rotate-45">
                  <Plus className="size-4" aria-hidden />
                </span>
              </summary>
              <ol className="space-y-0.5 px-2 pb-3">
                {links("press block rounded-lg px-2 py-1.5 text-[0.85rem] text-muted hover:bg-white hover:text-navy-900")}
              </ol>
            </details>
            <nav aria-label="On this page" className="hidden lg:block">
              <p className="mb-3 font-display text-sm font-medium tracking-[0.14em] text-brand-600 uppercase">On this page</p>
              <ol className="space-y-1 border-l border-line">
                {links("-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition hover:border-brand-600 hover:text-navy-900")}
              </ol>
            </nav>
          </div>
          <article className="legal max-w-3xl">
            <div className="t-lead">{intro}</div>
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2>{i + 1}. {s.title}</h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </section>
      <CtaBand
        title={<>Questions about this policy? <span className="accent">Talk to us.</span></>}
        text="Call, WhatsApp or email us and our team will help you with any question about your booking, your data or these terms."
      />
    </>
  );
}
