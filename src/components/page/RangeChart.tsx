/**
 * Horizontal range-bar chart (min–max) for indicative prices. Pure HTML/CSS, server-rendered.
 * Single series → no legend (title names it); the pricing table above is the table view.
 * Hover/focus a row to see its exact range (native tooltip + visible end labels).
 */
const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
const short = (n: number) => (n >= 100000 ? `₹${+(n / 100000).toFixed(1)}L` : n >= 1000 ? `₹${+(n / 1000).toFixed(1)}k` : `₹${n}`);

function niceMax(v: number) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const steps = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  for (const s of steps) if (s * p >= v) return s * p;
  return 10 * p;
}

export function RangeChart({
  title,
  bars,
}: {
  title: string;
  unit?: string;
  bars: { label: string; min: number; max: number }[];
}) {
  const max = niceMax(Math.max(...bars.map((b) => b.max)) * 1.04);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max);
  const pct = (v: number) => `${(v / max) * 100}%`;
  const summary = bars.map((b) => `${b.label}: ${inr(b.min)} to ${inr(b.max)}`).join("; ");

  return (
    <figure data-reveal className="card p-4 sm:p-6" aria-label={`${title}. ${summary}`}>
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
        <span className="font-heading text-[0.92rem] font-semibold text-navy-900 sm:text-base">{title}</span>
        <span className="text-xs text-muted">Indicative range · GST extra</span>
      </figcaption>

      <div className="grid grid-cols-[minmax(84px,30%)_1fr] gap-x-4 sm:grid-cols-[minmax(110px,26%)_1fr]">
        {/* plot rows */}
        {bars.map((b) => (
          <div key={b.label} className="contents">
            <div className="flex items-center py-2 pr-1 text-[13px] leading-tight font-medium text-navy-900">{b.label}</div>
            <div
              className="group relative flex items-center py-2"
              title={`${b.label}: ${inr(b.min)} – ${inr(b.max)}`}
              tabIndex={0}
            >
              {/* recessive grid */}
              {ticks.slice(1).map((t) => (
                <span key={t} className="absolute inset-y-0 w-px bg-line/70" style={{ left: pct(t) }} aria-hidden />
              ))}
              <span className="absolute inset-y-0 left-0 w-px bg-line" aria-hidden />
              <span
                className="relative h-3.5 rounded-[4px] bg-brand-600/85 transition group-hover:bg-brand-700 group-focus:bg-brand-700"
                style={{ marginLeft: pct(b.min), width: `calc(${pct(b.max - b.min)} + 2px)` }}
                aria-hidden
              />
              <span className="relative ml-2 text-xs whitespace-nowrap text-muted tabular-nums">
                {short(b.min)}–{short(b.max)}
              </span>
            </div>
          </div>
        ))}
        {/* axis */}
        <div />
        <div className="relative mt-1 h-5 text-[11px] text-subtle tabular-nums" aria-hidden>
          {ticks.map((t, i) => (
            <span key={t} className="absolute top-0" style={{ left: pct(t), transform: i === 0 ? "none" : i === ticks.length - 1 ? "translateX(-100%)" : "translateX(-50%)" }}>
              {short(t)}
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}
