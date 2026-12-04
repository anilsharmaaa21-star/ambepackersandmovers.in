import { site } from "@/data/site";
import type { BlogImage, BlogPost } from "./types";

/*
 * Prices in this post are the same indicative ranges published on the household-shifting service page
 * and the Punjabi Bagh location page. Keep all three in step when rates change.
 */

const UNSPLASH = { source: "Unsplash", license: "Unsplash License", licenseUrl: "https://unsplash.com/license" };

const punjabiBaghRoad: BlogImage = {
  src: "/images/locations/punjabi-bagh-road.webp",
  width: 1600,
  height: 1200,
  alt: "Traffic on a West Delhi road under direction signs for Punjabi Bagh",
  credit: {
    name: "Celestinesucess",
    url: "https://commons.wikimedia.org/wiki/File:Road_in_Delhi_(P1140578).jpg",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Road_in_Delhi_(P1140578).jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

const familyPacking: BlogImage = {
  src: "/images/services/household-family-packing.webp",
  width: 1600,
  height: 900,
  alt: "Woman carrying packed cartons through her living room while preparing for a house shift",
  credit: { name: "Vitaly Gariev", url: "https://unsplash.com/@silverkblack", sourceUrl: "https://unsplash.com/photos/wS40ELZROLE", ...UNSPLASH },
};

const storageUnits: BlogImage = {
  src: "/images/services/storage-units-row.webp",
  width: 1600,
  height: 1200,
  alt: "Row of lockable storage units for household goods kept during a kothi rebuild",
  credit: { name: "Aga Adamek", url: "https://unsplash.com/@agaadamek", sourceUrl: "https://unsplash.com/photos/9OfBsfty2x4", ...UNSPLASH },
};

const bubbleWrap: BlogImage = {
  src: "/images/services/packing-bubble-wrap.webp",
  width: 1600,
  height: 1067,
  alt: "Close-up of bubble wrap used to protect crystal, glass and chandelier parts during packing",
  credit: { name: "Donovan Simpkin", url: "https://unsplash.com/@divineproductionsfilms", sourceUrl: "https://unsplash.com/photos/WX-yVSrRllU", ...UNSPLASH },
};

export const post: BlogPost = {
  slug: "packers-and-movers-charges-punjabi-bagh-delhi",
  title: "Packers and Movers Charges in Punjabi Bagh Delhi: 1BHK, 2BHK, 3BHK Shifting Cost",
  crumb: "Punjabi Bagh shifting charges",
  metaTitle: "Packers and Movers Charges in Punjabi Bagh Delhi (2026)",
  metaDescription:
    "Punjabi Bagh shifting cost in 2026: 1BHK ₹4,000–₹8,500, 2BHK ₹6,000–₹12,000, 3BHK ₹8,000–₹16,000 within Delhi NCR. Kothi moves, extras and how to save.",
  excerpt:
    "What it costs to move a 1BHK, 2BHK, 3BHK or a full kothi out of East or West Punjabi Bagh in 2026, what the quote covers, and how marble stairs, the Ring Road and a rebuild change the price.",
  lead:
    "Moving out of Punjabi Bagh within Delhi NCR usually costs ₹4,000 to ₹8,500 for a 1BHK, ₹6,000 to ₹12,000 for a 2BHK and ₹8,000 to ₹16,000 for a 3BHK, with GST on top. A full kothi is priced after a survey. This guide shows where your home is likely to land in those ranges and why Punjabi Bagh houses, with their marble stairs, basements and terrace stores, often need more planning than a flat of the same size.",
  category: "Moving costs",
  primaryKeyword: "packers and movers charges in Punjabi Bagh Delhi",
  keywords: [
    "Punjabi Bagh shifting cost",
    "1BHK shifting charges Punjabi Bagh",
    "2BHK shifting cost Punjabi Bagh Delhi",
    "3BHK packers and movers charges West Delhi",
    "kothi shifting cost Punjabi Bagh",
    "house shifting charges East Punjabi Bagh",
  ],
  published: "2026-12-04",
  hero: punjabiBaghRoad,
  ogImage: "/images/blog/punjabi-bagh-shifting-charges-og.jpg",
  blocks: [
    { type: "h2", id: "price-table", text: "Punjabi Bagh shifting charges at a glance" },
    {
      type: "p",
      text: "These are the ranges we quote for homes in East and West Punjabi Bagh, Madipur, Shivaji Park, Raja Garden and the Paschim Vihar side. Each one covers a standard move: packing material, packing, loading, a dedicated vehicle, transport, unloading and reassembly of the main furniture. They match the price table on our [house shifting service page](/services/household-shifting), because a move from Punjabi Bagh to Rohini or Gurugram is priced like any other local move in Delhi NCR.",
    },
    {
      type: "table",
      caption: "Indicative packers and movers charges from Punjabi Bagh, Delhi (2026, GST extra)",
      columns: ["Home size", "Within Delhi NCR", "Up to 500 km", "1,000 km and more"],
      rows: [
        ["1 RK / single room", "₹3,000 – ₹6,500", "₹8,000 – ₹15,000", "₹14,000 – ₹25,000"],
        ["1BHK", "₹4,000 – ₹8,500", "₹10,000 – ₹20,000", "₹18,000 – ₹32,000"],
        ["2BHK", "₹6,000 – ₹12,000", "₹14,000 – ₹30,000", "₹25,000 – ₹50,000"],
        ["3BHK", "₹8,000 – ₹16,000", "₹20,000 – ₹40,000", "₹35,000 – ₹70,000"],
        ["4BHK", "₹11,000 – ₹22,000", "₹28,000 – ₹55,000", "₹48,000 – ₹90,000"],
        ["Kothi / independent house", "₹18,000 – ₹35,000", "₹40,000 – ₹75,000", "₹65,000 – ₹1,30,000"],
      ],
      note: "Ranges include standard packing material, labour, loading, transport and unloading. AC uninstallation, extra stair carrying, wooden crating, transit insurance, storage and car transport are quoted separately. The exact figure is confirmed in writing after a free survey.",
    },
    {
      type: "p",
      text: "Punjabi Bagh skews to the top of the table. Kothis here commonly stand on plots of 280 to 550 square yards, and one family home can spread over a ground floor, two upper floors, a basement and a terrace store. That is why many Punjabi Bagh moves are priced in the 4BHK or kothi rows even when the family only uses three bedrooms day to day.",
    },

    { type: "h2", id: "1bhk-cost", text: "1BHK shifting cost in Punjabi Bagh: ₹4,000 to ₹8,500" },
    {
      type: "p",
      text: "1BHK moves here mostly come from Madipur, the flats around Shivaji Park and rented rooms or annexes in larger houses. A typical 1BHK needs a small closed vehicle, a crew of three, and a few hours of work.",
    },
    {
      type: "ul",
      items: [
        "**Near ₹4,000:** a lightly furnished 1BHK on a lower floor, moving a short distance, for example to Pitampura, Rohini or Paschim Vihar.",
        "**Middle of the range:** an upper floor with no lift, or a Madipur lane where the truck cannot reach the door and the crew carries goods to the main road.",
        "**Near ₹8,500:** a fully furnished 1BHK with a sofa set, an almirah and a lot of kitchenware, going across NCR to Noida or Greater Noida West.",
      ],
    },
    {
      type: "p",
      text: "Moving a single room out of a family kothi, for example when a son or daughter sets up their own flat, is usually priced at the 1 RK or 1BHK rate, as long as the room's things are packed and listed separately from the rest of the house.",
    },

    { type: "h2", id: "2bhk-cost", text: "2BHK shifting cost in Punjabi Bagh: ₹6,000 to ₹12,000" },
    {
      type: "p",
      text: "A 2BHK in Punjabi Bagh is often one floor of a rebuilt builder floor, or a family that has rented a floor while their own kothi is under construction. It usually takes a closed truck, a crew of four and most of a day.",
    },
    { type: "figure", img: familyPacking },
    {
      type: "table",
      caption: "What goes into a 2BHK quote, for example from West Punjabi Bagh to Rohini",
      columns: ["Part of the job", "What it covers", "What makes it go up"],
      rows: [
        ["Packing material", "Cartons, bubble wrap, corrugated sheet, stretch film, tape, corner guards", "Crockery, crystal and showpieces that need extra layers"],
        ["Floor and stair protection", "Sheets on marble floors and stairs, padding on banisters", "Long marble staircases, polished wooden floors"],
        ["Packing and labour", "Packers, dismantling beds and wardrobes, loading and unloading", "No lift, heavy solid-wood furniture"],
        ["Vehicle", "Closed truck with driver, fuel and toll for the day", "A bigger truck, a longer drive, crossing the Ring Road at peak hours"],
      ],
      note: "Your written quote lists each part separately, plus GST.",
    },
    {
      type: "p",
      text: "Two things push a Punjabi Bagh 2BHK towards ₹12,000. One is the furniture: many families have carved beds, glass dining tables and display cabinets that must be dismantled and wrapped piece by piece. The other is the route. A move to Noida or Greater Noida West means a long cross-city drive, while a move to Rohini, about 10 km away, is quick.",
    },

    { type: "h2", id: "3bhk-cost", text: "3BHK shifting cost in Punjabi Bagh: ₹8,000 to ₹16,000" },
    {
      type: "p",
      text: "A 3BHK here is usually a full floor of a large house or a whole smaller kothi. Expect a large truck, sometimes with a second vehicle, a crew of five or six, and packing that may start the day before loading.",
    },
    {
      type: "ul",
      items: [
        "**Near ₹8,000:** a newer 3BHK builder floor with a lift and modern furniture, moving within West Delhi.",
        "**₹11,000 to ₹13,000:** a typical family 3BHK with a mix of older and newer furniture, full packing and a move to Gurugram or Dwarka.",
        "**Near ₹16,000:** a heavily furnished 3BHK with marble stairs, a chandelier, a home temple unit and a lot of glass and crystal, going to the far side of NCR.",
      ],
    },
    {
      type: "p",
      text: "A complete kothi is priced in the 4BHK or independent-house rows after a survey. The surveyor should walk through every floor, including the basement, terrace store and staff quarters. A storeroom of old trunks that is missed on the survey is the most common reason a quote changes on moving day.",
    },

    { type: "h2", id: "kothi-rebuild", text: "Rebuilding the kothi: moving in two lots" },
    {
      type: "p",
      text: "Many Punjabi Bagh families are rebuilding an old kothi as builder floors, or dividing a house between two households. That usually turns one move into two: part of the household goes to a rented flat, and the rest goes into storage until the new floors are ready. Each lot is packed with its own coloured labels and its own inventory, so nothing lands at the wrong address.",
    },
    { type: "figure", img: storageUnits },
    {
      type: "p",
      text: "The quote then has three parts: the move to the rented flat, the storage charge per month for the stored volume, and the delivery back to the new floors. Our [storage and warehousing service](/services/storage-warehousing) explains how stored goods are packed, listed and sealed. Tell the surveyor how long construction is expected to take, so the storage months are in the quote from the start.",
    },

    { type: "h2", id: "intercity", text: "Shifting from Punjabi Bagh to another city" },
    {
      type: "p",
      text: "Punjabi Bagh is close to the routes out towards GT Road, so moves to Chandigarh and Punjab are common, as are long moves to Mumbai and Kolkata. Intercity prices add diesel, tolls, state entry charges and the driver's days on the road.",
    },
    {
      type: "table",
      caption: "Popular moves from Punjabi Bagh: distance, transit time and 2BHK cost (GST extra)",
      columns: ["Destination", "Road distance", "Transit time", "2BHK indicative cost"],
      rows: [
        ["Rohini", "10 km", "Same day", "₹6,000 – ₹12,000"],
        ["Gurugram", "28 km", "Same day", "₹6,000 – ₹12,000"],
        ["Greater Noida West", "38 km", "Same day", "₹6,000 – ₹12,000"],
        ["Chandigarh", "250 km", "1–2 days", "₹14,000 – ₹30,000"],
        ["Ludhiana", "305 km", "1–2 days", "₹14,000 – ₹30,000"],
        ["Amritsar", "450 km", "2–3 days", "₹14,000 – ₹30,000"],
        ["Mumbai", "1,420 km", "5–7 days", "₹25,000 – ₹50,000"],
        ["Kolkata", "1,500 km", "5–7 days", "₹25,000 – ₹50,000"],
      ],
      note: "Local moves inside Delhi NCR are priced on volume, floors and access more than on distance, so Rohini and Greater Noida West share a range.",
    },
    {
      type: "bars",
      title: "Road distance from Punjabi Bagh to nearby hubs",
      unit: "km",
      bars: [
        { label: "Pitampura", value: 6 },
        { label: "Connaught Place", value: 9 },
        { label: "Rohini", value: 10 },
        { label: "IGI Airport", value: 16 },
        { label: "Dwarka", value: 20 },
        { label: "Gurugram", value: 28 },
        { label: "Noida Sector 18", value: 30 },
      ],
      highlight: [5],
      note: "Approximate road distances from Punjabi Bagh Chowk.",
    },
    {
      type: "p",
      text: "Families with more than one car can send them together on a carrier with the same booking. See our [car transportation service](/services/car-transportation). A scooter or motorcycle can travel with the household goods through our [bike transportation service](/services/bike-transportation).",
    },

    { type: "h2", id: "cost-factors", text: "What makes a Punjabi Bagh move cost more or less" },
    {
      type: "p",
      text: "Punjabi Bagh began as a colony for refugee families after Partition, on land near Madipur village, and took its present name in 1960. [Wikipedia's article on Punjabi Bagh](https://en.wikipedia.org/wiki/Punjabi_Bagh) gives the wider history. Its large plots and the Ring Road running through the middle shape most quotes.",
    },
    {
      type: "ol",
      items: [
        "**House size and floors.** Several floors plus a basement and terrace store add packing days and crew, more than distance does.",
        "**Marble and polished floors.** Covering steps and banisters before the first carton moves takes time but avoids repairs to a house you may be selling, letting out or rebuilding.",
        "**Delicate pieces.** Chandeliers, crystal, large mirrors, carved furniture and home temple units need separate cartons, extra padding and sometimes a wooden crate.",
        "**Crossing the Ring Road.** A move between East and West Punjabi Bagh, or out along Rohtak Road, goes through Punjabi Bagh Chowk, which is slow at peak hours. We time loading for late morning or early afternoon. Check the [Delhi Traffic Police](https://traffic.delhipolice.gov.in/) site for advisories, since no-entry hours for goods vehicles still apply.",
        "**Madipur lanes.** Narrower lanes mean the truck may park on the main road, adding a short hand carry.",
        "**Season and winter rules.** Month-end and festival weeks are busiest. From November to January the truck must also meet Delhi's entry and GRAP rules, explained in our guide to [house shifting in Delhi during GRAP](/blog/house-shifting-delhi-grap-truck-rules).",
      ],
    },
    { type: "figure", img: bubbleWrap },

    { type: "h2", id: "extra-charges", text: "Extra charges to settle before moving day" },
    {
      type: "table",
      caption: "Common add-ons on a Punjabi Bagh house move",
      columns: ["Add-on", "When you need it", "How it is charged"],
      rows: [
        ["Split AC, geyser and chandelier removal", "Fixtures you are taking with you", "Per item, best done by a technician the day before"],
        ["Floor and stair protection", "Marble or polished wooden floors", "Included in the labour line after the survey"],
        ["Wooden crating", "Glass tabletops, mirrors, marble idols, artwork", "Per crate, by size"],
        ["Transit insurance", "Valuable furniture, long moves", "A small percentage of the declared value"],
        ["Storage", "Kothi rebuilds, or a gap between two homes", "Per month, by volume"],
        ["Car or bike transport", "Vehicles going to another city", "Separate line on the same booking"],
        ["GST", "Every bill", "Added on top, shown as a separate line"],
      ],
    },
    {
      type: "callout",
      title: "Our quote rule",
      text: "Every Ambe quote is in writing and lists packing, labour, vehicle, add-ons and GST separately. The price you agree is the price you pay unless you add items on the day. Book a [free home or video survey](/contact) or call " + site.phone.display + ".",
    },

    { type: "h2", id: "save-money", text: "Six ways to bring your Punjabi Bagh shifting cost down" },
    {
      type: "ol",
      items: [
        "**Clear the basement and terrace first.** Old trunks, unused furniture and spare appliances add volume. Sell or give them away before the survey, not after.",
        "**Split lots early.** If some rooms are going to storage, decide which before the survey so the right volume is priced for each lot.",
        "**Get fixtures removed a day early.** An AC technician or electrician on the day before saves crew time on moving day.",
        "**Pick a mid-month weekday.** It is easier to book than a month-end weekend and can cost less.",
        "**Book two weeks ahead for a kothi.** Large houses need a bigger crew and more material, and a last-minute booking leaves less choice of date.",
        "**Compare written quotes line by line.** A cheaper phone figure that leaves out floor protection, packing material or GST is not cheaper.",
      ],
    },

    { type: "h2", id: "check-mover", text: "How to check a mover before paying an advance" },
    {
      type: "ul",
      items: [
        "**Verify the GSTIN** on the [GST portal's taxpayer search](https://services.gst.gov.in/services/searchtp) and match the name and address to the quote. Ours is " + site.gstin + ".",
        "**Check the vehicle** by its registration number on [Parivahan's Vahan services](https://vahan.parivahan.gov.in/vahanservice/vahan/), especially in winter, when emission norms decide whether a truck can enter Delhi.",
        "**Insist on an inventory** that notes each piece of furniture, appliance and carton, with existing marks, before loading.",
        "**Keep valuables with you.** Jewellery, cash, property papers and passports should travel with the family, not in the truck.",
        "**Know where to complain.** The [National Consumer Helpline](https://consumerhelpline.gov.in/) takes complaints if a mover holds goods back for extra money.",
      ],
    },

    { type: "h2", id: "book", text: "Getting an exact price for your Punjabi Bagh home" },
    {
      type: "p",
      text: "We have no office in Punjabi Bagh. Moves here are handled by our [Dwarka Sector 7 branch](/packers-and-movers-dwarka-sector-7), which sends the surveyor, crew and vehicle. After a free survey at home or by video call, you get a written quote for your actual floors, furniture and access. For more about how we work in the colony, see our [packers and movers in Punjabi Bagh](/packers-and-movers-punjabi-bagh) page. Nearby areas are covered on the [Moti Nagar](/packers-and-movers-moti-nagar) and [Janakpuri](/packers-and-movers-janakpuri) pages, and our [Model Town shifting charges guide](/blog/packers-and-movers-charges-model-town-delhi) covers North Delhi.",
    },
  ],
  faqs: [
    {
      q: "How much do packers and movers charge for a 1BHK in Punjabi Bagh?",
      a: "A 1BHK move from Punjabi Bagh within Delhi NCR usually costs ₹4,000 to ₹8,500, plus GST. Upper floors without a lift, narrow lanes in Madipur and longer drives push it towards the top of the range.",
    },
    {
      q: "What is the 2BHK shifting cost in Punjabi Bagh?",
      a: "Within Delhi NCR, a 2BHK usually costs ₹6,000 to ₹12,000 plus GST. Up to 500 km, for example to Chandigarh, Ludhiana or Amritsar, it is typically ₹14,000 to ₹30,000.",
    },
    {
      q: "How much does it cost to shift a 3BHK from Punjabi Bagh?",
      a: "A local 3BHK move costs ₹8,000 to ₹16,000 plus GST. Up to 500 km it is usually ₹20,000 to ₹40,000, and beyond 1,000 km, such as Mumbai or Kolkata, ₹35,000 to ₹70,000.",
    },
    {
      q: "How is a full kothi move in Punjabi Bagh priced?",
      a: "After a free survey of every floor, including the basement, terrace store and staff rooms. Within Delhi NCR, an independent house usually falls between ₹18,000 and ₹35,000 plus GST, depending on volume, floors and delicate items.",
    },
    {
      q: "Can you store part of our household while the kothi is rebuilt?",
      a: "Yes. The goods going into storage are packed and listed separately, stored for as many months as construction takes, and delivered back to the new floors. The monthly storage charge is in the written quote before you confirm.",
    },
    {
      q: "Is GST included in these shifting charges?",
      a: "No. The ranges are before GST, which appears on the invoice as a separate line. Check whether other quotes you compare include it.",
    },
  ],
  sources: [
    { title: "Punjabi Bagh", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Punjabi_Bagh" },
    { title: "Search taxpayer by GSTIN", publisher: "Goods and Services Tax Network", url: "https://services.gst.gov.in/services/searchtp" },
    { title: "Vahan citizen services (vehicle registration details)", publisher: "Ministry of Road Transport and Highways, Parivahan", url: "https://vahan.parivahan.gov.in/vahanservice/vahan/" },
    { title: "Delhi Traffic Police", publisher: "Delhi Police", url: "https://traffic.delhipolice.gov.in/" },
    { title: "National Consumer Helpline", publisher: "Department of Consumer Affairs, Government of India", url: "https://consumerhelpline.gov.in/" },
  ],
  cta: {
    title: "Get your Punjabi Bagh shifting price in writing",
    text: "Tell us your home size, floors and destination. We survey at home or by video and send you a written quote.",
    inlineBefore: "kothi-rebuild",
  },
  related: [
    { href: "/packers-and-movers-punjabi-bagh", anchor: "Packers and movers in Punjabi Bagh" },
    { href: "/services/household-shifting", anchor: "House shifting charges in Delhi NCR" },
    { href: "/services/storage-warehousing", anchor: "Storage during a kothi rebuild" },
    { href: "/blog/packers-and-movers-charges-model-town-delhi", anchor: "Packers and movers charges in Model Town" },
  ],
};
