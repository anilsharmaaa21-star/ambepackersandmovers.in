import type { ReactNode } from "react";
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
  return (
    <>
      <PageHero crumbs={[{ name: title, href: path }]} eyebrow="Legal" title={title} lead={`Last updated: ${updated}`} image="/images/boxes-ready-to-move.webp" />
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
          <nav aria-label="On this page" className="self-start lg:sticky lg:top-32">
            <p className="mb-3 font-display text-sm font-medium tracking-[0.14em] text-brand-600 uppercase">On this page</p>
            <ol className="space-y-1 border-l border-line">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted hover:border-brand-600 hover:text-navy-900">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="legal max-w-3xl">
            <div className="t-lead">{intro}</div>
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-32">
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
