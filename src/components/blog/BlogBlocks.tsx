import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { Info } from "lucide-react";
import { Md } from "@/components/page/Md";
import type { BlogBlock, BlogImage } from "@/data/blog/types";

const ext = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;
const creditLink = "underline underline-offset-2 hover:text-navy-900";

/** Photo with visible caption (alt text) and full attribution: author, source and licence. */
export function BlogFigure({ img, priority = false }: { img: BlogImage; priority?: boolean }) {
  const tall = img.height / img.width > 0.8;
  const c = img.credit;
  return (
    <figure data-reveal className="my-7 md:my-9">
      <div className={`relative overflow-hidden rounded-[var(--radius-xl)] bg-soft ${tall ? "aspect-[4/3]" : "aspect-[16/10]"}`}>
        <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" loading={priority ? "eager" : "lazy"} />
      </div>
      <figcaption className="mt-2 text-xs leading-relaxed text-muted md:mt-2.5 md:text-[13px]">
        <span className="text-ink/80">{img.alt}.</span>{" "}
        {c && (
          <span>
            {c.license === "Public domain" ? "Image" : "Photo"}:{" "}
            <a href={c.url} {...ext} className={creditLink}>{c.name}</a>, via{" "}
            <a href={c.sourceUrl} {...ext} className={creditLink}>{c.source}</a>
            {c.license && (
              <>
                {" "}·{" "}
                {c.licenseUrl ? <a href={c.licenseUrl} {...ext} className={creditLink}>{c.license}</a> : c.license}
                {c.license.startsWith("CC") && " (resized)"}
              </>
            )}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

function Table({ caption, columns, rows, note }: Extract<BlogBlock, { type: "table" }>) {
  return (
    <figure data-reveal className="my-6 md:my-8">
      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-[0.84rem] md:text-[0.92rem]">
            <caption className="border-b border-line bg-soft px-3 py-2.5 text-left font-heading text-[0.82rem] font-semibold text-navy-900 md:px-4 md:text-[0.9rem]">
              {caption}
            </caption>
            <thead>
              <tr className="bg-navy-900 text-white">
                {columns.map((c) => (
                  <th key={c} scope="col" className={`px-3 py-3 align-bottom font-heading text-[0.78rem] font-semibold md:px-4 md:text-[0.86rem] ${c.length <= 12 ? "whitespace-nowrap" : ""}`}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={ri} className="border-b border-line last:border-0 odd:bg-white even:bg-soft/70">
                  {r.map((cell, ci) =>
                    ci === 0 ? (
                      <th key={ci} scope="row" className="px-3 py-2.5 align-top font-semibold whitespace-nowrap text-navy-900 md:px-4 md:py-3">{cell}</th>
                    ) : (
                      <td key={ci} className="px-3 py-2.5 align-top text-ink/85 tabular-nums md:px-4 md:py-3"><Md text={cell} /></td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {note && <figcaption className="mt-2 text-xs leading-relaxed text-muted md:text-[13px]">{note}</figcaption>}
    </figure>
  );
}

/** Single-series bar chart. Few bars: horizontal rows. Many bars (e.g. 24 hours): vertical columns. */
function Bars({ title, unit, bars, highlight = [], note }: Extract<BlogBlock, { type: "bars" }>) {
  const max = Math.max(...bars.map((b) => b.value));
  const fmt = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
  const summary = bars.map((b) => `${b.label}: ${fmt(b.value)} ${unit}`).join("; ");
  const hi = (i: number) => highlight.includes(i);

  return (
    <figure data-reveal className="card my-6 p-4 sm:p-6 md:my-8" aria-label={`${title}. ${summary}`}>
      <figcaption className="mb-4 font-heading text-[0.92rem] font-semibold text-navy-900 sm:text-base">{title}</figcaption>
      {bars.length <= 8 ? (
        <div className="space-y-2.5">
          {bars.map((b, i) => (
            <div key={b.label} className="grid grid-cols-[84px_1fr] items-center gap-3 sm:grid-cols-[110px_1fr]" title={`${b.label}: ${fmt(b.value)} ${unit}`}>
              <span className="text-[13px] font-medium text-navy-900">{b.label}</span>
              <span className="flex items-center gap-2">
                <span
                  className={`h-4 rounded-[4px] ${hi(i) ? "bg-brand-600" : "bg-navy-700/70"}`}
                  style={{ width: `${Math.max(1, (b.value / max) * 85)}%` }}
                  aria-hidden
                />
                <span className="text-xs whitespace-nowrap text-muted tabular-nums">{fmt(b.value)} {unit}</span>
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <div className="flex h-40 items-end gap-[3px] border-b border-line sm:h-48 sm:gap-1">
            {bars.map((b, i) => (
              <span
                key={b.label}
                title={`${b.label}: ${fmt(b.value)} ${unit}`}
                className={`flex-1 rounded-t-[3px] ${hi(i) ? "bg-brand-600" : "bg-navy-700/60"}`}
                style={{ height: `${(b.value / max) * 100}%` }}
                aria-hidden
              />
            ))}
          </div>
          <div className="mt-1.5 flex gap-[3px] text-[10px] text-subtle sm:gap-1 sm:text-[11px]" aria-hidden>
            {bars.map((b, i) => (
              <span key={b.label} className="flex-1 text-center whitespace-nowrap">{i % 3 === 0 ? b.label : ""}</span>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">
            Lowest: {fmt(Math.min(...bars.map((b) => b.value)))} {unit} · Highest: {fmt(max)} {unit}
          </p>
        </div>
      )}
      {note && <p className="mt-3 text-xs text-muted">{note}</p>}
    </figure>
  );
}

/** Renders the article body. `slot` (e.g. a lead form) is inserted before the h2 whose id is `slotBefore`. */
export function BlogBlocks({ blocks, slot, slotBefore }: { blocks: BlogBlock[]; slot?: ReactNode; slotBefore?: string }) {
  return (
    <>
      {blocks.map((b, i) => (
        <Fragment key={i}>
          {slot && b.type === "h2" && b.id === slotBefore && slot}
          {renderBlock(b, i)}
        </Fragment>
      ))}
    </>
  );
}

function renderBlock(b: BlogBlock, i: number) {
        switch (b.type) {
          case "h2":
            return <h2 key={i} id={b.id} className="t-h2-sm mt-12 scroll-mt-28 md:mt-14">{b.text}</h2>;
          case "h3":
            return <h3 key={i} className="t-h3 mt-8">{b.text}</h3>;
          case "p":
            return <p key={i} className="mt-4"><Md text={b.text} /></p>;
          case "ul":
          case "ol":
            return (
              <ul key={i} className="mt-5 space-y-3">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-3">
                    {b.type === "ol" ? (
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-600 font-display text-xs font-semibold text-white">{j + 1}</span>
                    ) : (
                      <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-[6px] border-2 border-brand-600" aria-hidden />
                    )}
                    <span><Md text={it} /></span>
                  </li>
                ))}
              </ul>
            );
          case "table":
            return <Table key={i} {...b} />;
          case "figure":
            return <BlogFigure key={i} img={b.img} />;
          case "bars":
            return <Bars key={i} {...b} />;
          case "callout":
            return (
              <aside key={i} data-reveal className="mt-8 flex gap-3.5 rounded-[var(--radius-lg)] border-l-4 border-gold-400 bg-cream px-4 py-4 md:px-6 md:py-5">
                <Info className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden />
                <div>
                  {b.title && <p className="font-heading font-semibold text-navy-900">{b.title}</p>}
                  <p className="mt-1 text-[0.9rem] md:text-[0.96rem]"><Md text={b.text} /></p>
                </div>
              </aside>
            );
        }
}
