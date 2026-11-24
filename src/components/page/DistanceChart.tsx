/** Horizontal bar chart of road distances (single series, server-rendered HTML/CSS). */
export function DistanceChart({ title, items, from }: { title: string; items: { name: string; km: number }[]; from: string }) {
  const sorted = [...items].sort((a, b) => a.km - b.km);
  const raw = Math.max(...sorted.map((i) => i.km));
  const step = raw > 60 ? 20 : raw > 30 ? 10 : 5;
  const max = Math.ceil((raw * 1.08) / step) * step;
  const ticks = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step).filter((t, i, a) => a.length <= 6 || i % 2 === 0);
  const pct = (v: number) => `${(v / max) * 100}%`;

  return (
    <figure data-reveal className="card p-4 sm:p-6" aria-label={`${title}. ${sorted.map((i) => `${i.name}: about ${i.km} km`).join("; ")}`}>
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
        <span className="font-heading text-[0.92rem] font-semibold text-navy-900 sm:text-base">{title}</span>
        <span className="text-xs text-muted">Approx. road distance from {from}</span>
      </figcaption>
      <div className="grid grid-cols-[minmax(96px,32%)_1fr] gap-x-4 sm:grid-cols-[minmax(130px,28%)_1fr]">
        {sorted.map((i) => (
          <div key={i.name} className="contents">
            <div className="flex items-center py-1.5 pr-1 text-[13px] leading-tight font-medium text-navy-900">{i.name}</div>
            <div className="group relative flex items-center py-1.5" title={`${i.name}: about ${i.km} km`} tabIndex={0}>
              {ticks.slice(1).map((t) => (
                <span key={t} className="absolute inset-y-0 w-px bg-line/70" style={{ left: pct(t) }} aria-hidden />
              ))}
              <span className="absolute inset-y-0 left-0 w-px bg-line" aria-hidden />
              <span className="relative h-3.5 rounded-r-[4px] bg-navy-700 transition group-hover:bg-navy-900 group-focus:bg-navy-900" style={{ width: pct(i.km) }} aria-hidden />
              <span className="relative ml-2 text-xs whitespace-nowrap text-muted tabular-nums">{i.km} km</span>
            </div>
          </div>
        ))}
        <div />
        <div className="relative mt-1 h-5 text-[11px] text-subtle tabular-nums" aria-hidden>
          {ticks.map((t, idx) => (
            <span key={t} className="absolute top-0" style={{ left: pct(t), transform: idx === 0 ? "none" : idx === ticks.length - 1 ? "translateX(-100%)" : "translateX(-50%)" }}>
              {t} km
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}
