# Service pages: points the client must confirm before launch

All prices on the 6 service pages are **indicative Delhi NCR market ranges**. They were set by comparing the pages that already rank (Assureshift, NoBroker, Rehousing, Agarwal, BOXnMOVE and others), and every page says "final price after free survey, GST extra". Please have the client confirm or correct each figure. Edit them in `src/data/services/<slug>.ts`.

| Page | Target keyword |
|---|---|
| /services/household-shifting | house shifting services in Delhi NCR |
| /services/office-relocation | office shifting services in Delhi NCR |
| /services/car-transportation | car transport services in Delhi NCR |
| /services/bike-transportation | bike transport services in Delhi |
| /services/packing-unpacking | packing and unpacking services in Delhi NCR |
| /services/storage-warehousing | household goods storage services in Delhi NCR |

## Household shifting
- **Price table:** 1 RK to villa, at three distances: within NCR, up to 500 km and 1000+ km. For example, a 2 BHK within NCR is ₹6,000–12,000.
- **Delhi to Bangalore example:** a 2 BHK is put at ₹30,000–50,000.
- **Self-move comparison:** a tempo plus labour is put at ₹3,000–6,000.
- **Truck sizes:** 14, 17 and 19 ft.
- **Transit times:** 1–2 days to Jaipur or Chandigarh, 3–5 days to Mumbai, Pune or Hyderabad, 5–7 days to Bangalore or Chennai.
- **Included vs extra:** packing material is included. AC and chimney uninstallation, staircase charges, insurance and storage are quoted separately.
- **Updates on intercity moves:** the page says customers get updates on the way.

## Office relocation
- **Price table:** by office size (up to 10 workstations through 100+) at three distances.
- **Night, weekend or holiday premium:** about 10–20%.
- **Timing:** up to 15 workstations in one evening or day; 25–50 workstations over one weekend.
- **Quote turnaround:** within 24 hours of the survey.
- **Extras:** server racks, safes and staircase carries are quoted separately.

## Car transportation
- **Price table:** 10 routes from Delhi NCR, with open and closed carrier prices and transit days.
- **Markups:** SUVs cost 15–30% more; a closed carrier costs 40–60% more than an open one.
- **GST:** 18%.
- **Included vs extra:** pickup, tolls and delivery are included. Insurance and state entry fees are extra.
- **Optional services:** covering the car on request; towing or driving it to a loading point when the carrier can't reach the door.

## Bike transportation
- **Price table:** commuter bikes (up to 200cc) and premium bikes (200cc and above) by route, with transit days.
- **Packing:** described as "4 protective layers": foam, bubble wrap, corrugated sheet and stretch film.
- **Paperwork:** a signed condition report and a consignment receipt.
- **Loading:** bikes are tied down with soft straps at the frame.
- **Electric scooters:** customers are advised to charge the battery to 30–50%.

## Packing & unpacking
- **Price table:** packing-only and packing-plus-unpacking prices by home size. The meta description says "from ₹1,500".
- **Packing-only share:** packing alone is said to cost about 55–70% of the packing-plus-unpacking price.
- **Carton counts:** 10–20 cartons for a 1 RK, up to 80–120 for a 4 BHK.
- **Timings:** a 2 BHK takes 4–6 hours to pack with a crew of three to four.
- **Materials and services:** wooden crating on request, 7-ply cartons, and same-day debris removal.
- **Not included:** wall mounting, plumbing and electrical work.

## Storage & warehousing
- **Price table:** monthly rent plus one-time pickup-and-packing and delivery charges.
- **Billing:** storage is charged monthly, so the minimum is one month. Longer plans are said to be cheaper per month.
- **Retrievals:** each partial retrieval is charged separately.
- **Notice:** customers give 2–4 days' notice before delivery.
- **No facility details:** the page does not mention the warehouse location, its size, CCTV, climate control or insurance cover during storage.

## Images
The page images are the client's existing photos plus 12 free photos from Unsplash (Unsplash License), each credited under the image with links to the photographer and the photo. The credits are listed in `src/data/services/images.ts`. Real photos of the client's own trucks and crew would build more trust.
