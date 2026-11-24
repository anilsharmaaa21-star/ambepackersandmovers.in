# Location pages: summary and points to confirm

## What is live
21 location pages, each prerendered as static HTML:

| Type | Pages | Google listing on page |
|---|---|---|
| City hubs | Delhi, Gurgaon | No. Each hub lists its branches and links to them. |
| Branch pages | Dwarka Sec 19, Dwarka Sec 7, Shahpur Jat, Gurugram Sec 55 / 7 / 89A / 84 / 76 / 106 / 99A, Greater Noida West | Yes, **only that branch's own listing**: card, map, directions, review link and branch phone. |
| Delhi area pages | Janakpuri, Uttam Nagar, Patel Nagar, Moti Nagar, Punjabi Bagh, Model Town, Lajpat Nagar, Chhatarpur | No. A card links to the branch that handles the area. Each page states that there is no office in that area. |

- **Length:** 1,500–1,760 words per page.
- **Keyword use:** the primary keyword appears 8–10 times, and "packers and movers" phrases 17–22 times. That is about 1–1.4% density, below the level Google treats as stuffing.
- **Uniqueness:** the highest overlap between any two pages is 7.8% of shared 5-word phrases (median 2.5%).
- **Images:** every page uses real local photos from Wikimedia Commons or Unsplash, credited with author, source and licence link.

## Please confirm with the client
1. **Sector 7 Gurugram listing location.** The "Sector 7 Gurugram" Google listing is at D7, Babupur Village. Babupur is near Sectors 106–109 on the Dwarka Expressway, not in old Gurgaon's Sector 7. The page targets "packers and movers in Sector 7 Gurgaon" as the client's sheet asks, and only says the branch is in Babupur. Consider checking the listing's pin and its name.
2. **Opening hours.** Dwarka Sector 19, Shahpur Jat, Sector 55, Sector 84 and Greater Noida are listed on Google as open 24 hours. The other branches show 7 AM–11 PM, and Dwarka Sector 7 closes at 10 PM. Each page shows that branch's own hours. If the real hours differ, update Google first, then `src/data/site.ts`.
3. **Greater Noida metro.** The page says the Aqua Line extension to Greater Noida West received approval in November 2026. Please verify this before launch.
4. **Distances and transit times.** These are approximate road estimates written by the researchers, not figures from a maps tool. Treat them as indicative.
5. **Prices.** The same indicative bands as the household-shifting page (GST extra). The client should confirm them, as with the service pages.

## Maintenance
- **Adding a location:** create `src/data/locations/<slug>.ts`, then run `node src/data/locations/gen-index.mjs`. The page, sitemap entry and links are generated automatically.
- **Checking quality:** `node src/data/locations/audit.mjs` checks words, keywords, links and banned phrases. `node src/data/locations/overlap.mjs` checks for duplicate content.
