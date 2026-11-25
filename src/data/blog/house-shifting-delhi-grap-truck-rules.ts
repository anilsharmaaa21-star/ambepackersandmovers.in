import type { BlogImage, BlogPost } from "./types";

/*
 * Original data in this post comes from our own analysis (Nov 2026):
 * hourly PM2.5 and PM10 for central Delhi (28.6°N, 77.2°E) from the Open-Meteo Air Quality API
 * (CAMS global model), 1 Oct 2023 to 23 Nov 2026. Daily means were converted to India's National
 * AQI sub-indices with the CPCB breakpoints; the higher of the two is the day's AQI.
 */

const CC_BY_SA_4 = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const commonsFile = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

const gurgaonSmog: BlogImage = {
  src: "/images/blog/gurgaon-smog-highrise-view.webp",
  width: 1600,
  height: 1528,
  alt: "Thick morning smog over low-rise homes and a residential tower in Gurugram, seen from a high floor",
  credit: {
    name: "Saurabh Kumar",
    url: commonsFile("Smog_as_visible_in_the_Gurgaon_area_near_Delhi_on_Nov_2016.jpg"),
    source: "Wikimedia Commons",
    sourceUrl: commonsFile("Smog_as_visible_in_the_Gurgaon_area_near_Delhi_on_Nov_2016.jpg"),
    ...CC_BY_SA_4,
  },
};

const chelmsfordRoad: BlogImage = {
  src: "/images/blog/delhi-smog-chelmsford-road-traffic.webp",
  width: 1600,
  height: 1188,
  alt: "Auto-rickshaws, cars and cycle-rickshaws in heavy smog at the Chelmsford Road entry in New Delhi on a December morning",
  credit: {
    name: "Sumita Roy Dutta",
    url: "https://commons.wikimedia.org/wiki/User:Sumita_Roy_Dutta",
    source: "Wikimedia Commons",
    sourceUrl: commonsFile("Low_visibility_due_to_Smog_in_entry_of_Chelmsford_Road_New_Delhi_31st_Dec_2017_9AM_DSCN8819_1.jpg"),
    ...CC_BY_SA_4,
  },
};

const modisHaze: BlogImage = {
  src: "/images/blog/nasa-modis-haze-north-india-2024.webp",
  width: 1600,
  height: 1153,
  alt: "NASA satellite image of grey haze covering the plains of north India below the Himalaya on 31 October 2024",
  credit: {
    name: "NASA GSFC, MODIS Land Rapid Response Team",
    url: "https://www.nasa.gov/",
    source: "Wikimedia Commons",
    sourceUrl: commonsFile("Seasonal_Haze_over_Northern_India_(MODIS_2024-11-02).jpg"),
    license: "Public domain",
  },
};

const unloadingTruck: BlogImage = {
  src: "/images/services/household-unloading-truck.webp",
  width: 1600,
  height: 1065,
  alt: "Mover unloading household furniture from the back of a moving truck at the new home",
  credit: { name: "Egor Ivlev", url: "https://unsplash.com/@ger46", source: "Unsplash", sourceUrl: "https://unsplash.com/photos/rEqEQK_DFJE", license: "Unsplash License", licenseUrl: "https://unsplash.com/license" },
};

export const post: BlogPost = {
  slug: "house-shifting-delhi-grap-truck-rules",
  title: "House shifting in Delhi NCR during GRAP: winter truck rules and the best days to move",
  crumb: "Winter moves and GRAP truck rules",
  metaTitle: "House Shifting in Delhi During GRAP: Truck Rules 2026",
  metaDescription:
    "Can packers and movers work during GRAP Stage 3 and 4? The 2026 BS-VI truck rule, what each stage means for moving day, and 3 winters of Delhi AQI data.",
  excerpt:
    "Since 1 November 2026, goods trucks from Haryana and UP need BS-VI, CNG, LNG or electric power to enter Delhi. Here is what that and each GRAP stage mean for a winter move, with three winters of our own AQI counts.",
  lead:
    "From 1 November 2026, a goods truck registered in Haryana or Uttar Pradesh can enter Delhi only if it runs on BS-VI diesel, CNG, LNG or electricity. GRAP adds more curbs as the air gets worse, so a winter move between Gurugram, Noida and Delhi now depends on which truck turns up as much as on the date.",
  category: "Moving guides",
  primaryKeyword: "house shifting in Delhi during GRAP",
  keywords: [
    "can packers and movers work during GRAP stage 4",
    "BS-VI truck rule Delhi house shifting",
    "shifting from Gurgaon to Delhi in winter",
    "Noida to Delhi shifting truck rules",
    "best month to shift house in Delhi",
  ],
  published: "2026-11-24",
  hero: gurgaonSmog,
  ogImage: "/images/blog/grap-house-shifting-delhi-og.jpg",
  blocks: [
    { type: "h2", id: "what-changed", text: "What changed for moving trucks this winter" },
    {
      type: "p",
      text: "For one year, older trucks from outside Delhi had a reprieve. When the Commission for Air Quality Management (CAQM) barred non-BS-VI commercial goods vehicles registered outside Delhi from **1 November 2025**, it let BS-IV vehicles keep coming in until 31 October 2026. That window has now closed, and we have not seen any extension. Light, medium and heavy goods vehicles from other states need BS-VI, CNG, LNG or electric power to cross into Delhi. Goods vehicles registered in Delhi are outside this rule.",
    },
    {
      type: "p",
      text: "Two more changes sit on top of it. On **28 September 2026**, CAQM approved a revised Graded Response Action Plan (GRAP) with 48 actions: 25 at Stage I, 8 at Stage II, 10 at Stage III and 5 at Stage IV. The revision ended the exemption that let BS-IV and older goods vehicles carrying essential supplies keep running at Stage III (light and medium goods vehicles) and Stage IV (heavy goods vehicles). It also extended the Stage III curbs on BS-III petrol and BS-IV diesel cars to Gurugram, Faridabad, Ghaziabad, Gautam Budh Nagar and Sonipat. Separately, Delhi's transport department has said that vehicles from other states below BS-VI will be kept out from 1 November to 31 January every year.",
    },
    {
      type: "p",
      text: "For a family moving house, this boils down to one thing that is easy to miss on the day: the truck's registration state and emission norm now matter as much as its size.",
    },
    { type: "figure", img: gurgaonSmog },

    { type: "h2", id: "grap-stages", text: "GRAP stages and what each one means on moving day" },
    {
      type: "p",
      text: "GRAP is switched on stage by stage as Delhi's Air Quality Index (AQI) climbs, and CAQM often invokes a stage a day or two early when the forecast is bad. The table below sets out each stage as it affects a household move. The third column is the rule; the fourth is how we plan around it.",
    },
    {
      type: "table",
      caption: "GRAP stages and their effect on a house move in Delhi NCR (revised schedule, September 2026)",
      columns: ["Stage", "Delhi AQI", "What changes for goods vehicles", "What it means for your move"],
      rows: [
        ["Stage I", "201 to 300 (Poor)", "No curbs aimed at moving trucks beyond the year-round entry rule", "Move as planned. Keep cartons and sofas covered while they wait outside."],
        ["Stage II", "301 to 400 (Very Poor)", "Still nothing aimed at goods trucks; extra dust and parking measures", "Plan as normal, and book loading for the early afternoon, when the air is cleanest."],
        ["Stage III", "401 to 450 (Severe)", "BS-IV and older diesel light and medium goods vehicles from outside Delhi restricted, with no essential-goods exemption. BS-III petrol and BS-IV diesel cars restricted in Delhi and five NCR districts", "A small diesel tempo from Gurugram or Noida must be BS-VI, CNG or electric. Check that your own car is allowed if you plan to drive it to the new house."],
        ["Stage IV", "Above 450 (Severe+)", "Truck entry into Delhi stopped except BS-VI diesel, CNG, LNG and electric trucks. Delhi-registered BS-IV and older diesel medium and heavy goods vehicles kept off the road", "Large trucks are the problem. A big 3 BHK load may need two smaller clean-fuel vehicles, or a new date."],
      ],
      note: "AQI bands are CAQM's GRAP triggers. Vehicle rules summarise the CAQM orders and reports listed under Sources; always check the order in force on your date.",
    },
    {
      type: "p",
      text: "None of the four stages bans house shifting. The curbs fall on vehicles, so a move goes ahead when the vehicle qualifies. Last winter CAQM invoked Stage IV on 13 December 2025 and again on 18 January 2026, which is why we ask December and January customers to keep a spare day in their plan.",
    },

    { type: "h2", id: "aqi-data", text: "How many bad-air days a winter move runs into" },
    {
      type: "p",
      text: "Because GRAP follows the AQI, the practical question is how often Delhi's air crosses those lines in each month. We pulled hourly pollution estimates for central Delhi from October 2023 to 23 November 2026 and counted, month by month, the days when the estimated AQI went above 300 (Very Poor or worse). That is the range where Stage II applies and Stages III and IV become likely.",
    },
    {
      type: "table",
      caption: "Days per month with estimated Delhi AQI above 300, winters 2023-24 to 2026-27 (Ambe Packers and Movers analysis of CAMS data)",
      columns: ["Month", "2023-24", "2024-25", "2025-26", "2026-27"],
      rows: [
        ["October", "0", "0", "0", "1"],
        ["November", "4", "14", "8", "10 (to 23 Nov)"],
        ["December", "8", "11", "16", "Not yet"],
        ["January", "14", "16", "13", "Not yet"],
        ["February", "0", "0", "2", "Not yet"],
        ["October to February", "26", "41", "39", "In progress"],
      ],
      note: "Method: hourly PM2.5 and PM10 for 28.6°N, 77.2°E from the Open-Meteo Air Quality API (Copernicus CAMS model). Daily means converted to India's National AQI with CPCB breakpoints; the higher sub-index is the day's AQI. A model smooths out the sharpest spikes, so treat these counts as a floor. Official CPCB station readings show more Severe days.",
    },
    {
      type: "bars",
      title: "Average days per month with AQI above 300 (three winters, 2023-24 to 2025-26)",
      unit: "days",
      bars: [
        { label: "October", value: 0 },
        { label: "November", value: 8.7 },
        { label: "December", value: 11.7 },
        { label: "January", value: 14.3 },
        { label: "February", value: 0.7 },
      ],
      highlight: [3],
      note: "Source: Ambe Packers and Movers analysis of Open-Meteo / CAMS data for central Delhi.",
    },
    {
      type: "p",
      text: "January was the worst month in two of the three winters and never had fewer than 13 such days. October and February stayed almost clear every year. Counting the wider band of Poor-or-worse days (AQI above 200), the three winters had 69, 80 and 78. This November is already running ahead of last year, with 10 days above 300 by the 23rd against 8 in the whole of November 2025.",
    },
    {
      type: "p",
      text: "So if your date is flexible, the data points to two windows: before mid-November, or from the second week of February. A rental agreement or school term rarely gives that much choice, and the rest of this guide is for everyone who has to move in December or January anyway.",
    },
    {
      type: "p",
      text: "The reason the pattern repeats is mostly weather. On still winter nights, a layer of cold air settles over the Indo-Gangetic plain under warmer air above it, and smoke from traffic, industry and fires has nowhere to go. Crop-residue burning in Punjab and Haryana adds to it in late October and November, and Diwali fireworks add a spike of their own. The satellite image below shows the whole plain under haze on 31 October 2024; the first photo in this guide shows the same thing from a Gurugram balcony.",
    },
    { type: "figure", img: modisHaze },

    { type: "h2", id: "best-hours", text: "The best hours to pack and load, from the same data" },
    {
      type: "p",
      text: "The hourly numbers show when to keep the front door open. Across November to January in those three winters (276 days), PM2.5 in central Delhi averaged **65 µg/m³ at 3 PM and 142 µg/m³ at 10 PM**, more than double. On India's PM2.5 scale, that is the gap between Moderate and Very Poor. The air only starts to clear after 10 AM and is at its best from 1 PM to 5 PM.",
    },
    {
      type: "table",
      caption: "Average PM2.5 in central Delhi by time of day, November to January, three winters (Ambe Packers and Movers analysis)",
      columns: ["Time of day", "Average PM2.5 (µg/m³)", "Packing and loading advice"],
      rows: [
        ["Midnight to 10 AM", "123", "Keep windows shut. Pack inside with the doors closed."],
        ["10 AM to 1 PM", "94", "Start loading heavy furniture as the air improves."],
        ["1 PM to 5 PM", "69", "Best window. Load cartons and move goods in and out."],
        ["5 PM to 9 PM", "119", "Finish loading and seal the truck."],
        ["9 PM to midnight", "140", "Worst air. Only a sealed, loaded truck should be on the road."],
      ],
    },
    {
      type: "bars",
      title: "Average PM2.5 by hour, winter (Nov to Jan), central Delhi",
      unit: "µg/m³",
      bars: [134, 129, 124, 120, 116, 115, 117, 125, 128, 120, 108, 94, 81, 73, 68, 65, 69, 100, 116, 127, 134, 139, 142, 140].map((v, h) => ({
        label: h === 0 ? "12 AM" : h < 12 ? `${h} AM` : h === 12 ? "12 PM" : `${h - 12} PM`,
        value: v,
      })),
      highlight: [13, 14, 15, 16],
      note: "Source: Ambe Packers and Movers analysis of Open-Meteo / CAMS hourly data, Nov 2023 to Jan 2026.",
    },
    {
      type: "p",
      text: "This runs against the usual truck timetable. Big trucks often have to come into Delhi late at night, when the air is at its worst. Our way round it is to pack and load in the afternoon into a vehicle that can legally work in daylight, and let any large intercity truck do the night run with the goods already sealed inside. If someone at home has asthma, or you have small children or elderly parents, send them ahead to the new place before the packing starts.",
    },

    { type: "h2", id: "truck-routes", text: "Which truck can take which route this winter" },
    {
      type: "p",
      text: "We have 16 branches, nine in Gurugram, five in Delhi, one in Greater Noida and one in Hisar, so a lot of our moves cross the Delhi border. A move from [Sector 84, Gurugram](/packers-and-movers-sector-84-gurugram) to [Dwarka](/packers-and-movers-dwarka-sector-19) crosses into Delhi and falls under the entry rule. A move from Sector 84 to [Sector 106](/packers-and-movers-sector-106-gurugram) stays in Haryana and does not. Here is how the rules play out by route and vehicle.",
    },
    {
      type: "table",
      caption: "Which goods vehicle can do which NCR house move, winter 2026-27",
      columns: ["Route", "Delhi-registered BS-IV diesel truck", "Haryana or UP-registered BS-IV diesel truck", "BS-VI, CNG, LNG or electric truck (any state)"],
      rows: [
        ["Within Delhi", "Yes, except medium and heavy trucks at Stage IV", "No, cannot enter Delhi", "Yes, within no-entry hours"],
        ["Gurugram or Noida to Delhi", "Yes, except medium and heavy trucks at Stage IV", "No", "Yes"],
        ["Delhi to Gurugram or Noida", "Yes, except medium and heavy trucks at Stage IV", "No, cannot reach the pickup", "Yes"],
        ["Within Gurugram, or within Noida", "Delhi entry rule does not apply", "Delhi entry rule does not apply; check local GRAP orders at Stages III and IV", "Yes"],
        ["Delhi to another state", "Yes, except medium and heavy trucks at Stage IV", "No", "Yes"],
      ],
      note: "No-entry hours for goods vehicles on Delhi roads apply all year, on top of these rules.",
    },
    { type: "figure", img: chelmsfordRoad },
    {
      type: "p",
      text: "For an intercity move out of Delhi, the main risk is the day of loading. Once the truck is on the highway outside NCR, GRAP no longer applies to it. Our [house shifting service](/services/household-shifting) page covers how a full intercity move is planned and priced.",
    },

    { type: "h2", id: "checklist", text: "A checklist for a winter move in Delhi NCR" },
    {
      type: "ul",
      items: [
        "Ask for the truck's registration number with the quote. The RC details on the mParivahan app show its fuel type and emission norm, so you can confirm it is BS-VI, CNG or electric before paying an advance.",
        "Look at the AQI forecast three days ahead. The Air Quality Early Warning System run by IITM Pune publishes a Delhi forecast, and CAQM often acts on it before the AQI actually crosses a line.",
        "In December and January, keep the day after your moving date free. Last winter Stage IV came back twice.",
        "Load between 1 PM and 5 PM where the building allows it, and keep the front door shut between trips.",
        "If your own car is BS-III petrol or BS-IV diesel, plan another way to reach the new house at Stage III. The curbs now cover Gurugram, Faridabad, Ghaziabad, Gautam Budh Nagar and Sonipat as well as Delhi.",
        "Moving into a Gurugram high-rise? Book the society's lift and get the move-in NOC early, so that a GRAP delay does not also cost you the lift slot. Our [Gurgaon packers and movers](/packers-and-movers-gurgaon) page lists what most societies ask for.",
        "Wrap mattresses and sofas in stretch film even for a short local move. On smoggy days, fine dust settles on anything left open.",
      ],
    },
    {
      type: "callout",
      title: "How we plan a winter move",
      text: "At the free survey we note your route, building rules and date, and choose the vehicle and loading slot to fit the rules on that day. If a GRAP order lands after you book, we re-plan the vehicle or the date with you. Get a quote on the [contact page](/contact) or call +91 87969 53888.",
    },
    { type: "figure", img: unloadingTruck },
  ],
  faqs: [
    {
      q: "Can packers and movers work during GRAP Stage 4 in Delhi?",
      a: "Yes. GRAP Stage IV does not ban house shifting. It stops most trucks entering Delhi except BS-VI diesel, CNG, LNG and electric ones, and keeps Delhi-registered BS-IV and older diesel medium and heavy goods vehicles off the road. A move goes ahead when the vehicle used qualifies.",
    },
    {
      q: "Can a truck from Gurugram carry my household goods into Delhi this winter?",
      a: "Only if it runs on BS-VI diesel, CNG, LNG or electricity. The BS-IV allowance for goods vehicles registered outside Delhi ended on 31 October 2026, so from 1 November 2026 this applies whatever the GRAP stage.",
    },
    {
      q: "What is the best month to shift house in Delhi NCR in winter?",
      a: "In our count of three winters, October and February had almost no days with AQI above 300, while January averaged about 14 such days. If you can choose, move before mid-November or from the second week of February.",
    },
    {
      q: "Does GRAP affect a house move within Gurugram?",
      a: "The Delhi entry rule does not apply to a move that stays inside Gurugram. GRAP still applies across NCR, though: the Stage III curbs on BS-III petrol and BS-IV diesel cars now include Gurugram, and local orders can restrict older diesel goods vehicles at Stages III and IV.",
    },
    {
      q: "What is the best time of day to load a moving truck in Delhi in winter?",
      a: "Between 1 PM and 5 PM. Across November to January in the last three winters, PM2.5 in central Delhi averaged 65 µg/m³ at 3 PM and 142 µg/m³ at 10 PM.",
    },
    {
      q: "How do I check which GRAP stage is in force?",
      a: "CAQM publishes every GRAP order on its website, caqm.nic.in, and on its social media accounts. The daily Delhi AQI is in the Central Pollution Control Board's AQI bulletin.",
    },
  ],
  sources: [
    { title: "CAQM bans entry of non-Delhi registered non-BS-VI commercial goods vehicles from tomorrow", publisher: "All India Radio News", url: "https://www.newsonair.gov.in/caqm-bans-entry-of-non-delhi-registered-non-bs-vi-commercial-goods-vehicles-in-ncr-from-tomorrow/", date: "31 Oct 2025" },
    { title: "Panel bans entry of non-BS-VI commercial vehicles from Nov 1", publisher: "The Tribune", url: "https://www.tribuneindia.com/news/delhi/panel-bans-entry-of-non-bs-vi-commercial-vehicles-from-nov-1", date: "Oct 2025" },
    { title: "BS-IV trucks: Delhi entry curbs now in force", publisher: "Logistics Insider", url: "https://www.logisticsinsider.in/bs-iv-trucks-delhi-entry-curbs-take-effect/", date: "Nov 2026" },
    { title: "CAQM approves revised GRAP schedule", publisher: "Press Information Bureau", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2316597", date: "Sep 2026" },
    { title: "CAQM revises GRAP schedule for NCR pollution control", publisher: "GKToday", url: "https://www.gktoday.in/caqm-revises-grap-schedule-for-ncr-pollution-control/", date: "30 Sep 2026" },
    { title: "Delhi-NCR GRAP rules get tougher: old trucks, BS-IV vehicles no longer exempted", publisher: "India.com", url: "https://www.india.com/news/india/delhi-ncr-grap-rules-get-tougher-old-trucks-bs-iv-vehicles-no-longer-exempted-check-details-caqm-delhi-pollution-measures-8531396/", date: "30 Sep 2026" },
    { title: "Nov-Jan ban on non-Delhi vehicles below BS-VI standards to be in force every year", publisher: "ETV Bharat", url: "https://www.etvbharat.com/en/state/nov-jan-ban-on-non-delhi-vehicles-below-bs-vi-standards-to-be-in-force-every-year-enn26110703609", date: "Nov 2026" },
    { title: "Circular on Stage IV of GRAP (AQI above 450)", publisher: "Directorate of Education, Govt. of NCT of Delhi", url: "https://edudel.nic.in/upload/upload_2025_26/1054_dt_13122025a.pdf", date: "13 Dec 2025" },
    { title: "CAQM invokes Stage 4 of GRAP in Delhi-NCR", publisher: "All India Radio News", url: "https://www.newsonair.gov.in/caqm-invokes-stage-4-of-grap-in-delhi-ncr-as-aqi-crosses-400", date: "18 Jan 2026" },
    { title: "Commission for Air Quality Management in NCR and Adjoining Areas", publisher: "CAQM", url: "https://caqm.nic.in/" },
    { title: "Air Quality API (CAMS global atmospheric composition data)", publisher: "Open-Meteo", url: "https://open-meteo.com/en/docs/air-quality-api" },
  ],
  cta: {
    title: "Moving this winter? Get a GRAP-ready quote",
    text: "Tell us your route and date. We plan a vehicle that is allowed on your route and send a written quote.",
    inlineBefore: "truck-routes",
  },
  related: [
    { href: "/services/household-shifting", anchor: "House shifting in Delhi NCR and across India" },
    { href: "/packers-and-movers-delhi", anchor: "Packers and movers in Delhi" },
    { href: "/packers-and-movers-gurgaon", anchor: "Packers and movers in Gurugram" },
    { href: "/packers-and-movers-greater-noida", anchor: "Packers and movers in Greater Noida" },
  ],
};
