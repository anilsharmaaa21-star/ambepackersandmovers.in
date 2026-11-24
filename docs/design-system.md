# Design System — Ambe Packers and Movers

The layout is inspired by applelogisticspackers.in: rounded image cards, a navy stats band, a condensed-type trust strip, numbered FAQs and a navy footer with a callback band. The colours are re-themed to the Ambe logo.
Tokens live in `src/app/globals.css` (`@theme`). Shared classes are in the `@layer components` block of the same file.

## Colour
| Token | Hex | Use |
|---|---|---|
| `brand-600` | #d0121a | Logo red: primary buttons, heading accents, eyebrows |
| `brand-700` | #ad0d14 | Primary hover |
| `gold-400` | #fbc531 | Logo marigold: accents on navy, "Call" hero button, estimate card |
| `gold-700` | #a76f00 | Gold text on white (AA contrast) |
| `navy-900` | #0f2238 | Headings, dark sections, footer |
| `navy-950` | #0a1726 | Top bar |
| `ink` / `muted` / `subtle` | #1c2a3a / #5a6a7b / #8494a5 | Body / secondary / placeholder text |
| `line` / `soft` / `cream` | #e1e7ee / #f5f7fa / #fff8ec | Borders / alt sections / rating card |

## Type
- **Poppins 600/700**: headings (`font-heading`)
- **Inter**: body (`font-sans`)
- **Oswald 500/600**: numbers, eyebrows, trust strip (`font-display`)
- Scale classes: `t-display` (H1), `t-h2`, `t-h3`, `t-lead`, `eyebrow`

## Components (CSS classes)
`container-x`, `section`, `btn` + `btn-primary | btn-gold | btn-dark | btn-outline | btn-ghost-light | btn-whatsapp | btn-sm`, `card`, `chip`, `chip-dark`, `pill-tag`, `arrow-dot`, `field`, `field-dark`, `scrim`, `scrim-hero`.
Radius: `--radius-sm 10 / md 14 / lg 20 / xl 28 / 2xl 36`. Shadows: `--shadow-card`, `--shadow-lift`, `--shadow-cta`.

## React building blocks
- `components/ui/primitives.tsx`: `Logo`, `SectionHeading`, `Stars`, `GoogleG`, `WhatsAppIcon`
- `components/layout/`: `Header` (top bar + mega menus), `MobileMenu`, `Footer`, `FloatingActions`
- `components/forms/QuoteForm.tsx`: `QuoteForm`, `CallbackForm` (currently send the lead to WhatsApp)
- `lib/schema.tsx`: JSON-LD helpers (`homeSchema`, `branchSchema`, `JsonLd`)
- All business data is in `src/data/site.ts`; home copy is in `src/data/home.ts`

## URL plan
Clean URLs with 301s from old `.html` URLs (see `next.config.ts`):
`/services/<slug>`, `/<branch-slug>` (e.g. `/packers-and-movers-sector-55-gurugram`), `/<area-slug>` (e.g. `/packers-and-movers-janakpuri`), plus `/packers-and-movers-delhi` and `/packers-and-movers-gurgaon`.
