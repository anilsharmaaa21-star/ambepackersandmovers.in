# ambepackersandmovers.in — Current Site Analysis

Crawled 2026-11-22. Raw page text is in `docs/current-site/content/`, original images in `docs/current-site/images/`.

## 1. Stack

- WordPress on LiteSpeed hosting, Astra theme + **Elementor + Elementor Pro** page builder
- Add-ons: ElementsKit Lite, Essential Addons, Prime Slider, Header-Footer Elementor, Fluent Forms, WhatsApp Me, WP Call Button, Astra Sites
- SEO plugin: All in One SEO (AIOSEO)

## 2. URL map (what Google currently knows)

| URL | Type | Status |
|---|---|---|
| `/` | Home | 200 (slow) |
| `/about.html` | About | 200 |
| `/services.html` | Services hub | 200 |
| `/residential-moving.html` | Service | 200 |
| `/business-relocation.html` | Service | **intermittent 500** |
| `/car-transportation-services.html` | Service | 200 |
| `/bike-transportation-services.html` | Service | 200 |
| `/packing-service.html` | Service | 200 |
| `/storage-service.html` | Service | 200 |
| `/packers-and-movers-delhi.html` | Location | 200 |
| `/packers-and-movers-gurgaon.html` | Location | **intermittent 500 (also to Googlebot)** |
| `/contact.html` | Contact | 200 |
| `/privacy-policy.html`, `/terms-and-conditions.html` | Legal | intermittent 500 |
| `/sample-page.html`, `/hello-world/`, `/category/uncategorized/` | WordPress junk | **in sitemap, indexable** |

Site structure is flat: Home → 6 services, 2 locations ("Our Network"), About, Contact. No blog, no city-to-city routes, no pricing pages.

## 3. Technical SEO problems (why it doesn't rank)

**Critical**
1. **Server errors**: about 1 in 3 uncached requests return a WordPress "Error" page with HTTP 500, including to the Googlebot user agent. Google drops or demotes pages that 500.
2. **Very slow server**: TTFB ~1.9–2.4 s on every page. Full home load ~10.7 s, DOMContentLoaded ~8 s (measured in browser).
3. **Page weight**: home = 93 requests, ~3.75 MB. ~45 stylesheets, ~45 scripts per page, 222 KB of *inline* CSS. Images are unoptimised (`gurgaon.png` 877 KB, `delhi.png` 770 KB, a 677 KB stock photo).
4. **Two `<title>` tags on every page** — an Elementor widget injects `<title>Marquee Example</title>` into the body.
5. **Junk pages indexed**: Sample Page, Hello World post, Uncategorized category are in the sitemap.

**High**
6. **No LocalBusiness / MovingCompany schema** — only generic WebPage/Organization from AIOSEO. No FAQPage schema even though FAQs exist. No Service schema.
7. **NAP inconsistency** (hurts local / Google Maps ranking). → **Resolved: see `docs/business-data.md`** (11 GMB branches from the client PDF). The old site showed three addresses and three phone numbers:
   - Header/home "Delhi branch": JP House Rd, Shahpur Jat, Siri Fort, New Delhi 110049 — +91-8796953888
   - Contact page: 478, Sector 27 Dwarka, Bijwasan, New Delhi 110077 — +91-8527800251
   - Footer: SCO 95, Huda Market Rd, Block B, Sector 55, Gurugram 122011 — 099585 35265 / +91-9958535265
8. **Bad meta descriptions**: Services page says "repairs, installations, leak fixes, toilet setups" (copied from a plumbing template). Delhi/Gurgaon descriptions are auto-generated from body text. Privacy/Terms just repeat the title.
9. **Thin, duplicate service pages**: each service page is ~600 words with the same "Why Choose" / CTA blocks. H1s are bare ("About", "Contact", "Services") with no keyword or city.
10. `/about` (no extension) returns 200 with an empty body (soft-404 / duplicate risk); `/index.html` 404s.
11. Images missing alt text on most service pages; filenames like `WhatsApp-Image-2026-02-06...jpeg`, `07a9fa6449f6...jpg`.

**Medium**
12. Exposed WP endpoints (`xmlrpc.php`, `wp-json`, feeds, oEmbed links) in every page head.
13. Typos/quality: "Frequently Ask Questions", double space in "Ambe  Packers", encoding glitches.
14. Testimonials are text only — no ratings, dates, or Google review link (weak E-E-A-T).
15. Claims "ISO 9001:2015 Certified" and "IBA Approved" with no certificate number or proof shown.

What works and should be kept: HTTPS + www/http → apex 301s are correct; one H1 per page; canonicals present on main pages; decent long-form copy on Home, Delhi, Gurgaon pages.

## 4. Content inventory (to carry over)

- **Brand**: Ambe Packers and Movers. Colours: red + dark navy. Logo: `docs/current-site/images/WhatsApp-Image-2026-02-06-at-12.13.20-PM.jpeg` (low-res, 13 KB — need original).
- **Email**: info@ambepackersandmovers.in
- **Services (6)**: Residential Moving, Business Relocation, Car Transportation, Bike Transportation, Packing Service, Storage Service. Home copy also mentions Loading/Unloading and Unpacking.
- **Locations (2)**: Delhi, Gurgaon.
- **Quote form fields**: Name, Phone, Email, Service, Moving From, Moving To, Shifting Date.
- **6 FAQs**, **4 testimonials** (Rakesh Sharma, Neha Verma, Amit Khanna, Pooja Mehta).
- **Social**: Facebook, Instagram, Pinterest, YouTube, LinkedIn, Twitter (links to confirm).
- Floating WhatsApp + call buttons.

## 5. Rebuild plan (Next.js 16)

**Architecture**
- Next.js 16 App Router, TypeScript, Tailwind CSS v4, fully static (SSG) pages → TTFB < 100 ms from CDN. Host on Vercel (or Cloudflare).
- `next/image` with AVIF/WebP + explicit sizes, `next/font` (self-hosted, no layout shift), near-zero client JS (only the quote form and mobile menu are client components).
- Content in typed TS/MDX data files so new service/city pages are just data entries.
- Quote form → Server Action → email (Resend/SMTP) + WhatsApp deep link; honeypot + rate-limit instead of CAPTCHA.

**SEO foundation**
- `app/sitemap.ts`, `app/robots.ts`, per-page `generateMetadata` (unique title/description/canonical/OG), OG images.
- JSON-LD: `MovingCompany` (LocalBusiness) per branch with consistent NAP, geo, hours, `areaServed`; `Service` on service pages; `FAQPage`; `BreadcrumbList`; `WebSite`.
- 301 redirects in `next.config` for every old URL (including `.html` → clean URLs if we change them); junk WP URLs → 410/301.
- Keyword-targeted H1s (e.g. "Packers and Movers in Delhi", "Car Transportation Services in Delhi NCR"), internal linking between services ↔ cities.

**Proposed URL structure**
```
/                                   Home
/about
/services                           Hub
/services/household-shifting        (was residential-moving.html)
/services/office-relocation         (was business-relocation.html)
/services/car-transportation
/services/bike-transportation
/services/packing-unpacking
/services/storage-warehousing
/packers-and-movers-delhi           Location pages (keep the strong keyword slug)
/packers-and-movers-gurgaon
/packers-and-movers-noida, -faridabad, -ghaziabad, -dwarka ...   (phase 2, unique content each)
/delhi-to-mumbai-packers-movers ... (phase 2, popular routes)
/moving-cost-calculator             (phase 2, lead magnet)
/blog/[slug]                        (phase 2)
/contact, /privacy-policy, /terms-and-conditions
```

**Design direction**: clean white layout with the brand red as accent and navy for depth, big trust bar (ISO / IBA / years / moves done / Google rating), sticky call + WhatsApp CTAs on mobile, quote form above the fold, real photos of team and trucks.

**Targets**: Lighthouse 95+ on mobile, LCP < 2.0 s, CLS < 0.05, INP < 200 ms, zero 5xx.
