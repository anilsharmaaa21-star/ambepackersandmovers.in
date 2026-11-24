# Current Site — Complete Page List

Checked 2026-11-22 against the WordPress database (REST API), the XML sitemaps, the menus and every link on every page.
WordPress reports **15 published pages + 1 blog post**. There are no other blog posts, tags, or custom pages.

## A. Pages to rebuild (14)

### Company pages (6)
| # | Page | Current URL | Last updated |
|---|---|---|---|
| 1 | Home | `/` | 2026-05-06 |
| 2 | About | `/about.html` | 2026-02-06 |
| 3 | Services (hub) | `/services.html` | 2026-02-08 |
| 4 | Contact | `/contact.html` | 2026-02-13 |
| 5 | Privacy Policy | `/privacy-policy.html` | 2026-02-08 |
| 6 | Terms and Conditions | `/terms-and-conditions.html` | 2026-02-08 |

### Service pages (6)
| # | Page | Current URL |
|---|---|---|
| 7 | Residential Moving | `/residential-moving.html` |
| 8 | Business Relocation | `/business-relocation.html` |
| 9 | Car Transportation Services | `/car-transportation-services.html` |
| 10 | Bike Transportation Services | `/bike-transportation-services.html` |
| 11 | Packing Service | `/packing-service.html` |
| 12 | Storage Service | `/storage-service.html` |

### Location pages (2) — menu "Our Network"
| # | Page | Current URL | Last updated |
|---|---|---|---|
| 13 | Packers and Movers Delhi | `/packers-and-movers-delhi.html` | 2026-04-25 |
| 14 | Packers and Movers Gurgaon | `/packers-and-movers-gurgaon.html` | 2026-05-06 |

### Blog
No real blog. The only post is the WordPress default "Hello world!".

## B. Junk pages (do not rebuild, redirect/remove)
| Page | URL |
|---|---|
| Sample Page (WordPress default) | `/sample-page.html` |
| Hello world! (WordPress default post) | `/hello-world/` |
| Category: Uncategorized | `/category/uncategorized/` |

## C. Shared parts that appear on every page
- **Top bar**: "ISO 9001:2015 Certified | IBA Approved" text, phones +91-8796953888 / +91-9958535265, social icons
- **Header menu**: Home · About · Services (6 sub-items) · Our Network (Delhi, Gurgaon) · Contact · "Free Moving Quote" button
  - Note: Privacy Policy and Terms are also inside the main menu right now
- **Quote form** (on Home and Contact): Name, Phone, Email, Service, Moving From, Moving To, Shifting Date
- **Footer**: About text, Quick Links, Our Services, Contact (Gurugram address, 099585 35265, email)
- **Floating** WhatsApp and Call buttons

## D. Links and details found along the way
- Social links that work: facebook.com/ambepackersgurugram, instagram.com/ambepackersgurugram, pinterest.com/ambepackersgurugram
- YouTube, LinkedIn and Twitter icons link to `#` (nowhere)
- Broken email link `mailto:ambepackersandmovers.in` (missing `info@`)
- Phone numbers used in links: 9958535265 (33×), 8796953888 (18×), 8527800251 (18×)
- Probed common URLs (blog, gallery, faq, pricing, careers, other cities, etc.): none exist. Some returned 500 errors only because the server fails randomly.

Page text from the current site is saved in `docs/current-site/content/` (one `.txt` per page), and images in `docs/current-site/images/`.
