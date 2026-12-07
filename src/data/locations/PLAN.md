# Location pages: plan and writer rules

27 pages, one file each: `src/data/locations/<slug>.ts` exporting `const content: LocationContent` (see `types.ts`).
Location pages are the most important pages on the site. Every page must read as if written by someone who knows that neighbourhood, and must be clearly different from every other location page.

## Length and keywords
- **Your fields must total 1,300–1,650 words.** The template adds about 150 words of tables, the GMB card and the CTA, so the finished page lands at 1,400–1,800. Count the words, for example with a node one-liner over all the string values.
- **Primary keyword:** the "packers and movers in <place>" form is given per page below. Use it in the metaTitle, H1, first sentence of the intro, at least two section headings, one FAQ question and the closing tip. Aim for 12–16 uses of the primary keyword and its close variants in total across the page.
- **Close variants:** "packers and movers <place>" (no "in", as written in the client's sheet), "<place> packers and movers", "movers and packers in <place>", "house shifting in <place>", "shifting services in <place>".
- **Density:** stay around 1–1.5%. Never put the keyword in back-to-back sentences, and never list keywords.
- **Gurugram vs Gurgaon:** for Gurugram pages, use both "Gurugram" and "Gurgaon". People search "gurgaon" more often.

## Research (required)
1. Search Google with WebSearch for the primary keyword and one variant. Open the **top 3 organic results** with WebFetch (skip Justdial, Sulekha and IndiaMART listings unless one is in the top 3) and note:
   - their headings and length;
   - the local details they mention;
   - their prices;
   - their FAQs and People Also Ask questions;
   - what they miss.
2. Research the locality itself:
   - housing types (DDA flats, CGHS societies, builder floors, villas, high-rise societies);
   - its sectors, blocks and landmarks, and the nearest metro stations;
   - main roads, traffic and parking problems;
   - any society or RWA move-in rules that are commonly reported.

   Only state locality facts you saw in search results or that are common public knowledge. If you are unsure of something, leave it out.
3. Write content that covers everything the top 3 cover, plus the gaps you found, organised around what a person moving from or to that place actually needs.

## Humanizer (required)
After drafting, apply the humanizer skill to all prose. Invoke the `humanizer` skill if your tools allow it. Otherwise read `C:\Users\SHIVALIKA RUGS\.claude\skills\humanizer\SKILL.md` and follow it in embedded mode. In particular:
- no em or en dashes in prose (an en dash is allowed only inside number ranges like "₹6,000 – ₹12,000" or "2–3 days");
- no not-X-but-Y contrasts;
- no one-line closers;
- no forced triads;
- no "nestled", "vibrant", "bustling", "hub of", "seamless", "hassle-free journey" or "in the heart of";
- no bold-label lists;
- vary sentence length;
- plain, specific and local.

## Facts you may state about the business (and ONLY these)
- **Company:** Ambe Packers and Movers, GST registered (GSTIN 07FIVPS9395J1ZT).
- **Branches:** 16 (5 in Delhi, 9 in Gurugram, 1 in Greater Noida, 1 in Hisar), listed below. Do not write branch addresses into your copy; the template shows the branch card.
- **Reviews:** 430+ Google reviews, 5 average across branches.
- **Head office:** 478, Sector 27 Dwarka, Bijwasan, New Delhi 110077 (mobile +91 81998 56001). It has no GMB listing; its sector has an area page, `packers-and-movers-dwarka-sector-27`, which shows a head office card instead of a GMB card.
- **Contact and hours:** head office mobile +91 81998 56001 and bookings +91 87969 53888, open 7 days 7 AM–11 PM, phone support 24×7.
- **Services:**
  - household shifting, office relocation, car transport, bike transport, packing & unpacking, storage;
  - loading and unloading, furniture dismantling and reassembly;
  - transit insurance (optional);
  - local, intercity and interstate moves.
- **Quotes:** free pre-move survey (in person or video), written quotation, no hidden charges.
- **Never invent:**
  - years in business, number of moves done, fleet or warehouse details, or staff numbers;
  - named customers, awards or guarantees;
  - "our office is near X" statements, except that a branch page may say the branch is in that sector or area.

## Prices (keep consistent with the household shifting page)
These are indicative and GST is extra. The template adds a cost column to the routes table automatically, so do not put prices in the routes rows.

| Home size | Within Delhi NCR | Up to 500 km | 1000+ km |
|---|---|---|---|
| 1 BHK | ₹4,000 – ₹8,500 | ₹10,000 – ₹20,000 | ₹18,000 – ₹32,000 |
| 2 BHK | ₹6,000 – ₹12,000 | ₹14,000 – ₹30,000 | ₹25,000 – ₹50,000 |
| 3 BHK | ₹8,000 – ₹16,000 | ₹20,000 – ₹40,000 | ₹35,000 – ₹70,000 |

You may quote these in the copy or FAQs, for example "a 2 BHK within Delhi NCR usually costs ₹6,000 – ₹12,000".

## Allowed internal link paths (md fields and `related[].href`)
- **Services:**
  - `/services/household-shifting`
  - `/services/office-relocation`
  - `/services/car-transportation`
  - `/services/bike-transportation`
  - `/services/packing-unpacking`
  - `/services/storage-warehousing`
- **City hubs:** `/packers-and-movers-delhi`, `/packers-and-movers-gurgaon`
- **Branches:**
  - `/packers-and-movers-dwarka-sector-19`
  - `/packers-and-movers-dwarka-sector-7`
  - `/packers-and-movers-dwarka-sector-9`
  - `/packers-and-movers-dwarka-sector-11`
  - `/packers-and-movers-shahpur-jat`
  - `/packers-and-movers-sector-55-gurugram`
  - `/packers-and-movers-sector-109-gurugram`
  - `/packers-and-movers-sector-89a-gurugram`
  - `/packers-and-movers-sector-106-gurugram`
  - `/packers-and-movers-sector-76-gurugram`
  - `/packers-and-movers-sector-84-gurugram`
  - `/packers-and-movers-sector-99a-gurugram`
  - `/packers-and-movers-sector-47-gurugram`
  - `/packers-and-movers-sector-91-gurugram`
  - `/packers-and-movers-greater-noida`
  - `/packers-and-movers-hisar`
- **Areas:**
  - `/packers-and-movers-janakpuri`
  - `/packers-and-movers-uttam-nagar`
  - `/packers-and-movers-patel-nagar`
  - `/packers-and-movers-moti-nagar`
  - `/packers-and-movers-lajpat-nagar`
  - `/packers-and-movers-chhatarpur`
  - `/packers-and-movers-model-town`
  - `/packers-and-movers-punjabi-bagh`
  - `/packers-and-movers-sirsa`
- **Other:** `/contact`, `/blog/hire-packers-and-movers-delhi-room-1bhk-2bhk-cost`

**Link rules for md fields:** 3–5 in-body links, at most one per paragraph, no URL repeated. The services blurbs and the `related` list are linked by the template, so don't repeat those in the body. `related` must contain exactly the slugs given for your page below, with keyword anchors such as "packers and movers in Uttam Nagar".

## Page plan
`kind`, focus areas and links are fixed. Stay inside your focus localities so pages don't compete. Mention other pages' areas only as links.

### City hubs
**`packers-and-movers-delhi`** (hub, Delhi)
- **Keyword:** "packers and movers in Delhi"
- **Focus:** Delhi as a whole: zones (West, South, North, Central, East); DDA flats vs builder floors; Delhi truck entry timings and no-entry hours; parking and lift issues; intercity moves from Delhi.
- **Related:** `/packers-and-movers-gurgaon`, `/packers-and-movers-greater-noida`, `/packers-and-movers-dwarka-sector-19`, `/packers-and-movers-shahpur-jat`, `/packers-and-movers-janakpuri`, `/packers-and-movers-lajpat-nagar`
- **Template adds:** cards for the 3 Delhi branches and the 8 areas.

**`packers-and-movers-gurgaon`** (hub, Gurugram)
- **Keyword:** "packers and movers in Gurgaon" (also use "Gurugram")
- **Focus:** Gurugram as a whole: old Gurgaon vs new sectors; high-rise society rules (move-in NOC, lift booking, timings); Golf Course Road, Sohna Road, Dwarka Expressway, NH-48 and Pataudi Road corridors; corporate transfers.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-sector-55-gurugram`, `/packers-and-movers-sector-76-gurugram`, `/packers-and-movers-sector-106-gurugram`, `/packers-and-movers-dwarka-sector-19`
- **Template adds:** cards for the 7 Gurugram branches.

### Branch pages (each has its own Google Business Profile; the template shows that GMB card and map)
**`packers-and-movers-dwarka-sector-19`** (branch, Delhi; the head office is nearby at 478, Sector 27 Dwarka, Bijwasan)
- **Keyword:** "packers and movers in Dwarka Sector 19"
- **Focus:** Dwarka Sectors 17–25, Sector 19B, Dhulsiras, Kapashera, Delhi side of the Dwarka Expressway, near IGI Airport, CGHS society apartments. Sectors 26–29 and Bijwasan belong to the Sector 27 page (since 2026-12-05).
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-dwarka-sector-7`, `/packers-and-movers-dwarka-sector-27`, `/packers-and-movers-sector-106-gurugram`, `/packers-and-movers-sector-99a-gurugram`, `/packers-and-movers-uttam-nagar`

**`packers-and-movers-dwarka-sector-7`** (branch, Delhi)
- **Keyword:** "packers and movers in Dwarka Sector 7"
- **Focus:** old Dwarka Sectors 1–16, Dwarka Sector 7 and Dada Dev area, Palam, Dwarka Mor, Dabri, Mahavir Enclave, Sagarpur, Blue Line metro.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-dwarka-sector-19`, `/packers-and-movers-uttam-nagar`, `/packers-and-movers-janakpuri`, `/packers-and-movers-moti-nagar`

**`packers-and-movers-shahpur-jat`** (branch, Delhi)
- **Keyword:** "packers and movers in Shahpur Jat" (the sheet says "packers and movers Shahpur")
- **Focus:** Shahpur Jat village lanes, Siri Fort, Asiad Village, Hauz Khas, Green Park, Panchsheel, Malviya Nagar, Saket, narrow-lane moves.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-lajpat-nagar`, `/packers-and-movers-chhatarpur`, `/packers-and-movers-sector-55-gurugram`

**`packers-and-movers-sector-55-gurugram`** (branch, Gurugram)
- **Keyword:** "packers and movers in Sector 55 Gurgaon"
- **Focus:** Sectors 53, 54, 56, 57 and 43, Golf Course Road, Golf Course Extension Road, Sushant Lok, DLF Phase 5, the Huda Market area, Rapid Metro.
- **Related:** `/packers-and-movers-gurgaon`, `/packers-and-movers-sector-76-gurugram`, `/packers-and-movers-shahpur-jat`, `/packers-and-movers-chhatarpur`

**`packers-and-movers-sector-109-gurugram`** (branch, Gurugram; was `packers-and-movers-sector-7-gurugram` until 2026-12-04, which now 301-redirects here. The GMB branch at D7, Babupur Village is beside Sector 109, not in old Gurgaon's Sector 7)
- **Keyword:** "packers and movers in Sector 109 Gurgaon"
- **Focus:** north end of the Dwarka Expressway: Sectors 107–113, Babupur, New Palam Vihar, ATS Kocoon, Conscient One, Sobha City / Sobha International City, the Bijwasan border. Do not cover Sectors 102–106 (the Sector 106 page owns them).
- **Related:** `/packers-and-movers-gurgaon`, `/packers-and-movers-sector-106-gurugram`, `/packers-and-movers-sector-99a-gurugram`, `/packers-and-movers-dwarka-sector-19`

**`packers-and-movers-sector-89a-gurugram`** (branch, Gurugram)
- **Keyword:** "packers and movers in Sector 89A Gurgaon"
- **Focus:** Pataudi Road, Sectors 81–95 (New Gurgaon), Garhi Harsaru, new high-rise societies with fresh possessions.
- **Related:** `/packers-and-movers-gurgaon`, `/packers-and-movers-sector-84-gurugram`, `/packers-and-movers-sector-99a-gurugram`, `/packers-and-movers-sector-76-gurugram`

**`packers-and-movers-sector-84-gurugram`** (branch, Gurugram)
- **Keyword:** "packers and movers in Sector 84 Gurgaon"
- **Focus:** Sectors 82–86, the NH-48 / Kherki Daula side, the Vatika India Next area, large township societies.
- **Related:** `/packers-and-movers-gurgaon`, `/packers-and-movers-sector-89a-gurugram`, `/packers-and-movers-sector-76-gurugram`, `/packers-and-movers-sector-55-gurugram`

**`packers-and-movers-sector-76-gurugram`** (branch, Gurugram)
- **Keyword:** "packers and movers in Sector 76 Gurgaon"
- **Focus:** Sectors 70–79, Southern Peripheral Road (SPR), Sohna Road, Badshahpur, high-rise societies.
- **Related:** `/packers-and-movers-gurgaon`, `/packers-and-movers-sector-84-gurugram`, `/packers-and-movers-sector-55-gurugram`, `/packers-and-movers-sector-89a-gurugram`

**`packers-and-movers-sector-106-gurugram`** (branch, Gurugram)
- **Keyword:** "packers and movers in Sector 106 Gurgaon"
- **Focus:** Dwarka Expressway Sectors 102–106, Panwala Khusropur, Daulatabad, Bajghera, the Delhi border side, new societies.
- **Related:** `/packers-and-movers-gurgaon`, `/packers-and-movers-sector-99a-gurugram`, `/packers-and-movers-sector-109-gurugram`, `/packers-and-movers-dwarka-sector-19`

**`packers-and-movers-sector-99a-gurugram`** (branch, Gurugram)
- **Keyword:** "packers and movers in Sector 99A Gurgaon"
- **Focus:** Sectors 95–101, Gopalpur, Dhankot, the western part of the Dwarka Expressway, affordable housing societies.
- **Related:** `/packers-and-movers-gurgaon`, `/packers-and-movers-sector-106-gurugram`, `/packers-and-movers-sector-89a-gurugram`, `/packers-and-movers-dwarka-sector-19`

**`packers-and-movers-greater-noida`** (branch, Greater Noida)
- **Keyword:** "packers and movers in Greater Noida West" (also cover "Gaur City" and "Sector 4 Greater Noida")
- **Focus:** Gaur City 1 & 2, Greater Noida West (Noida Extension), Sector 1–16 GN West, Crossings Republik, Noida Sectors 62–78, Indirapuram, Ghaziabad, high-rise societies.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-lajpat-nagar`, `/packers-and-movers-gurgaon`, `/packers-and-movers-shahpur-jat`

**`packers-and-movers-dwarka-sector-9`** (branch, Delhi; added 2026-11-25)
- **Keyword:** "packers and movers in Dwarka Sector 9"
- **Focus:** Dwarka Sectors 8, 9 and 10 only: their pockets of DDA flats and CGHS group-housing societies, the Sector 8, 9 and 10 Blue Line metro stations, Bagdola village on the Sector 8 edge (Bharthal is near Sectors 21–27 and belongs to the Sector 19 page), the Sector 8 link toward the Dwarka Expressway and NH-48, pin code 110077. Do not cover Sector 7, Dada Dev, Palam or Sectors 11–16 (other pages own them).
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-dwarka-sector-7`, `/packers-and-movers-dwarka-sector-11`, `/packers-and-movers-dwarka-sector-19`, `/packers-and-movers-sector-106-gurugram`

**`packers-and-movers-dwarka-sector-11`** (branch, Delhi; added 2026-11-25)
- **Keyword:** "packers and movers in Dwarka Sector 11"
- **Focus:** Dwarka Sectors 11, 12, 13, 14 and 15: pocket-wise DDA flats and CGHS societies, Sector 11, 12, 13 and 14 metro stations, the Sector 12 and Sector 11 markets, Kakrola and Matiala on the edge, Dwarka Mor and the Najafgarh Road side. Do not cover Sectors 1–10, Palam or Mohan Garden / Hastsal (other pages own them).
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-dwarka-sector-9`, `/packers-and-movers-dwarka-sector-7`, `/packers-and-movers-uttam-nagar`, `/packers-and-movers-janakpuri`

**`packers-and-movers-sector-47-gurugram`** (branch, Gurugram; added 2026-11-25)
- **Keyword:** "packers and movers in Sector 47 Gurgaon"
- **Focus:** the Sohna Road stretch from Subhash Chowk to Vatika Chowk, Sectors 38, 39, 46, 47, 48, 49, 50 and 51, Malibu Town, Nirvana Country, South City 2, Mayfield Garden, HUDA plots, builder floors and the older group-housing societies there. Do not cover Golf Course Road / Sector 55 or SPR / Sectors 70–79 (other pages own them).
- **Related:** `/packers-and-movers-gurgaon`, `/packers-and-movers-sector-55-gurugram`, `/packers-and-movers-sector-76-gurugram`, `/packers-and-movers-sector-109-gurugram`

**`packers-and-movers-sector-91-gurugram`** (branch, Gurugram; added 2026-11-25)
- **Keyword:** "packers and movers in Sector 91 Gurgaon"
- **Focus:** Sectors 90, 91, 92 and 93 on the far west of New Gurgaon, Hayatpur and Wazirpur villages, the Farrukhnagar and KMP Expressway side, newly delivered high-rise and affordable societies, first-time possessions. Do not cover Pataudi Road / Sectors 81–89 or Sectors 95–101 (other pages own them).
- **Related:** `/packers-and-movers-gurgaon`, `/packers-and-movers-sector-89a-gurugram`, `/packers-and-movers-sector-84-gurugram`, `/packers-and-movers-sector-99a-gurugram`

**`packers-and-movers-hisar`** (branch, Hisar; added 2026-11-25)
- **Keyword:** "packers and movers in Hisar"
- **Focus:** Hisar city: HUDA urban estate sectors (Sector 14 and Sirsa Road, Sectors 13, 15, 16–17, Urban Estate I and II), Model Town, Housing Board Colony, the cantonment, CCS HAU and GJU campuses (staff and student moves), Hisar to Delhi NCR moves on NH-9, plus nearby towns (Hansi, Barwala, Fatehabad, Sirsa, Bhiwani, Jind). Hisar is ~165 km from Delhi, so intercity routes matter more here than on NCR pages; the nearby chart lists Haryana towns instead of NCR places.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-gurgaon`, `/packers-and-movers-dwarka-sector-19`, `/packers-and-movers-sector-109-gurugram`, `/packers-and-movers-sirsa`

### Area pages (no GMB of their own; the template shows a "nearest branch" link card only)
**`packers-and-movers-dwarka-sector-27`** (area, Delhi; head office page, added 2026-12-05; the template shows a head office card and map instead of a nearest-branch card; fields ~2,000 words at the client's request)
- **Keyword:** "packers and movers in Dwarka Sector 27" (also "packers and movers in Bijwasan")
- **Focus:** Dwarka Sectors 26, 27, 28 and 29, Bharthal, Bamnoli, Bijwasan village, Bijwasan Road farmhouses and Pushpanjali Farms, Bijwasan railway station, UER-II, independent houses, builder floors and farmhouse moves. Do not cover Sectors 17–25, Dhulsiras or Kapashera (the Sector 19 page owns them).
- **Related:** `/packers-and-movers-dwarka-sector-19`, `/packers-and-movers-dwarka-sector-9`, `/packers-and-movers-sector-109-gurugram`, `/packers-and-movers-sector-99a-gurugram`, `/packers-and-movers-uttam-nagar`

**`packers-and-movers-janakpuri`** (area, Delhi; nearest branch dwarka-sector-7)
- **Keyword:** "packers and movers in Janakpuri"
- **Focus:** A, B and C blocks, District Centre, Janakpuri East and West metro, DDA flats, Vikaspuri edge.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-dwarka-sector-7`, `/packers-and-movers-uttam-nagar`, `/packers-and-movers-punjabi-bagh`, `/packers-and-movers-moti-nagar`

**`packers-and-movers-uttam-nagar`** (area, Delhi; nearest branch dwarka-sector-7)
- **Keyword:** "packers and movers in Uttam Nagar"
- **Focus:** Uttam Nagar East and West, Mohan Garden, Om Vihar, Hastsal, Najafgarh Road, narrow lanes, builder floors.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-dwarka-sector-7`, `/packers-and-movers-janakpuri`, `/packers-and-movers-dwarka-sector-19`

**`packers-and-movers-patel-nagar`** (area, Delhi; nearest branch dwarka-sector-7)
- **Keyword:** "packers and movers in Patel Nagar"
- **Focus:** East, West and South Patel Nagar, Ranjit Nagar, Baljeet Nagar, Shadipur, Blue Line metro, Patel Road.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-moti-nagar`, `/packers-and-movers-punjabi-bagh`, `/packers-and-movers-model-town`

**`packers-and-movers-moti-nagar`** (area, Delhi; nearest branch dwarka-sector-7)
- **Keyword:** "packers and movers in Moti Nagar"
- **Focus:** Moti Nagar, Kirti Nagar furniture market, Ramesh Nagar, Karampura, Najafgarh Road.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-patel-nagar`, `/packers-and-movers-punjabi-bagh`, `/packers-and-movers-janakpuri`

**`packers-and-movers-punjabi-bagh`** (area, Delhi; nearest branch dwarka-sector-7)
- **Keyword:** "packers and movers in Punjabi Bagh"
- **Focus:** East and West Punjabi Bagh, Ring Road, Madipur, Paschim Vihar edge, large kothis and independent houses.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-moti-nagar`, `/packers-and-movers-patel-nagar`, `/packers-and-movers-model-town`, `/packers-and-movers-janakpuri`

**`packers-and-movers-model-town`** (area, Delhi; nearest branch dwarka-sector-7, served by our Delhi team)
- **Keyword:** "packers and movers in Model Town"
- **Focus:** Model Town I, II and III, Mall Road, Azadpur, Derawal Nagar, the Yellow Line metro, North Delhi.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-punjabi-bagh`, `/packers-and-movers-patel-nagar`, `/packers-and-movers-moti-nagar`

**`packers-and-movers-lajpat-nagar`** (area, Delhi; nearest branch shahpur-jat)
- **Keyword:** "packers and movers in Lajpat Nagar"
- **Focus:** Lajpat Nagar I–IV, Central Market, Amar Colony, Defence Colony edge, Moolchand, the Pink and Violet Line metro.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-shahpur-jat`, `/packers-and-movers-chhatarpur`, `/packers-and-movers-greater-noida`

**`packers-and-movers-chhatarpur`** (area, Delhi; nearest branch shahpur-jat)
- **Keyword:** "packers and movers in Chhatarpur"
- **Focus:** Chhatarpur Enclave, Chhatarpur Extension, the farmhouse belt, Satbari, Sultanpur, MG Road, Yellow Line metro, the Gurugram border.
- **Related:** `/packers-and-movers-delhi`, `/packers-and-movers-shahpur-jat`, `/packers-and-movers-lajpat-nagar`, `/packers-and-movers-sector-55-gurugram`

**`packers-and-movers-sirsa`** (area, Sirsa; nearest branch hisar)
- **Keyword:** "packers and movers in Sirsa"
- **Focus:** HSVP (HUDA) Sectors 19 and 20, Housing Board Colony, Barnala Road, Begu Road, Dabwali Road, Guru Nanak Nagar, Kalyan Nagar, Kirti Nagar, Auto Market, Sadar Bazaar / Rori Bazaar, CDLU campus, Air Force Station Sirsa, NH-9 & Sirsa Bypass, plus nearby towns (Rania, Ellenabad, Fatehabad, Mandi Dabwali). Handled by the Hisar branch (~95 km east on NH-9).
- **Related:** `/packers-and-movers-hisar`, `/packers-and-movers-delhi`, `/packers-and-movers-gurgaon`, `/packers-and-movers-dwarka-sector-19`

## Output
- **File header:** `import type { LocationContent } from "./types";` then `export const content: LocationContent = {...}`.
- **Type check:** the file must pass `npx tsc --noEmit -p .`. Ignore errors in other files.
- **Scope:** create only your own files.
- **Report back, briefly, for each page:**
  - the top 3 competitor URLs and the gaps you covered;
  - your field word count;
  - the primary keyword count;
  - any locality facts you were unsure about and left out.
