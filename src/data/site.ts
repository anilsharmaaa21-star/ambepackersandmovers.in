/**
 * Single source of truth for business data.
 * Mirrors docs/business-data.md (client PDF + verified GMB listings).
 * Keep addresses EXACTLY as on Google Business Profile (NAP consistency).
 */

export const site = {
  name: "Ambe Packers and Movers",
  shortName: "Ambe Packers",
  url: "https://ambepackersandmovers.in",
  email: "ambepackersandmoversgora@gmail.com",
  /** Web3Forms public access key: every website lead is emailed to the Gmail above. Safe to ship client-side. */
  web3formsKey: "10484ec4-9f90-4d0d-829f-29f1c420590c",
  gstin: "07FIVPS9395J1ZT",
  /** Head office mobile: the main number in the header, footer, contact page and general call buttons. */
  phone: { display: "+91 81998 56001", tel: "+918199856001" },
  phoneAlt: { display: "+91 87969 53888", tel: "+918796953888" },
  /** WhatsApp chats go to this number (unchanged). */
  whatsapp: "918796953888",
  whatsappDisplay: "+91 87969 53888",
  hours: "Open 7 days · 7 AM – 11 PM",
  /** Head office (confirmed by the client 2026-11-25). Not a GMB branch listing. */
  headOffice: {
    street: "478, Sector 27 Dwarka, Bijwasan",
    locality: "New Delhi",
    region: "Delhi",
    postalCode: "110077",
    full: "478, Sector 27 Dwarka, Bijwasan, New Delhi, Delhi, 110077",
  },
  social: {
    facebook: "https://www.facebook.com/ambepackersgurugram/",
    instagram: "https://www.instagram.com/ambepackersgurugram/",
    pinterest: "https://www.pinterest.com/ambepackersgurugram/",
  },
  // Claims carried over from the old site — client to provide certificate proof.
  certifications: ["ISO 9001:2015 Certified", "IBA Approved"],
} as const;

export type Region = "Delhi" | "Gurugram" | "Greater Noida" | "Hisar";

export type Branch = {
  slug: string;
  name: string; // short display name
  region: Region;
  address: string; // exact GMB format
  street: string;
  locality: string;
  state: string;
  postalCode: string;
  phone: { display: string; tel: string };
  rating?: number;
  reviews?: number;
  hours: "7-23" | "24h" | "7-22";
  geo: { lat: number; lng: number };
  cid: string;
  /** Optional Google Maps share link for this listing. */
  mapShareUrl?: string;
};

/* Branch phones are pinned to what each Google Business Profile shows (NAP consistency),
   independent of which number the site uses as its main contact. */
const P1 = { display: "+91 87969 53888", tel: "+918796953888" };
const P2 = { display: "+91 81998 56001", tel: "+918199856001" };

export const branches: Branch[] = [
  {
    slug: "packers-and-movers-dwarka-sector-19",
    name: "Dwarka Sector 19",
    region: "Delhi",
    address: "Plot No.1, Sector 19B, Dwarka, Delhi, 110075",
    street: "Plot No.1, Sector 19B, Dwarka",
    locality: "New Delhi",
    state: "Delhi",
    postalCode: "110075",
    phone: P1,
    rating: 5.0,
    reviews: 12,
    hours: "24h",
    geo: { lat: 28.5773305, lng: 77.0416355 },
    cid: "0xa80270eda871b653:0x6652f2ee2f139878",
  },
  {
    slug: "packers-and-movers-dwarka-sector-7",
    name: "Dwarka Sector 7",
    region: "Delhi",
    address: "C-77, Dada Dev Colony, Sector 7 Dwarka, Dwarka, New Delhi, Delhi, 110075",
    street: "C-77, Dada Dev Colony, Sector 7 Dwarka",
    locality: "New Delhi",
    state: "Delhi",
    postalCode: "110075",
    phone: P2,
    rating: 5.0,
    reviews: 192,
    hours: "7-22",
    geo: { lat: 28.591148, lng: 77.072106 },
    cid: "0x390d1bf25660d903:0x3a51a2d510afb169",
  },
  {
    slug: "packers-and-movers-shahpur-jat",
    name: "Shahpur Jat",
    region: "Delhi",
    address: "Wing A, Building, Third, JP House Rd, Shahpur Jat, Siri Fort, New Delhi, Delhi 110049",
    street: "Wing A, Building, Third, JP House Rd, Shahpur Jat, Siri Fort",
    locality: "New Delhi",
    state: "Delhi",
    postalCode: "110049",
    phone: P1,
    rating: 5.0,
    reviews: 41,
    hours: "24h",
    geo: { lat: 28.550631, lng: 77.214162 },
    cid: "0x390ce33c3687f15f:0x6db8945c6d20ea13",
  },
  {
    slug: "packers-and-movers-dwarka-sector-9",
    name: "Dwarka Sector 9",
    region: "Delhi",
    address: "5, Sector 9, Pocket 2, Dwarka Sector 9, Dwarka, New Delhi, Delhi, 110077",
    street: "5, Sector 9, Pocket 2, Dwarka Sector 9",
    locality: "New Delhi",
    state: "Delhi",
    postalCode: "110077",
    phone: P2,
    hours: "24h",
    geo: { lat: 28.5809509, lng: 77.069812 },
    cid: "0xa65afb620d96cfd1:0x6480f9bcff1b2e1c",
  },
  {
    slug: "packers-and-movers-dwarka-sector-11",
    name: "Dwarka Sector 11",
    region: "Delhi",
    address: "35, Pocket 3, Sector 11 Dwarka, Dwarka, Delhi, 110075",
    street: "35, Pocket 3, Sector 11 Dwarka",
    locality: "New Delhi",
    state: "Delhi",
    postalCode: "110075",
    phone: P1,
    rating: 5.0,
    reviews: 20,
    hours: "7-23",
    geo: { lat: 28.5861794, lng: 77.0486548 },
    cid: "0x2de4cd38aaac686f:0xb039e6de3c48e8a9",
  },
  {
    slug: "packers-and-movers-sector-55-gurugram",
    name: "Sector 55",
    region: "Gurugram",
    address: "SCO 95, Huda Market Rd, Block B, Sector 55, Gurugram, Haryana 122011",
    street: "SCO 95, Huda Market Rd, Block B, Sector 55",
    locality: "Gurugram",
    state: "Haryana",
    postalCode: "122011",
    phone: { display: "+91 99585 35265", tel: "+919958535265" },
    rating: 5.0,
    reviews: 90,
    hours: "24h",
    geo: { lat: 28.4248654, lng: 77.1002081 },
    cid: "0x390d230196671431:0x189eb4cb090af5cf",
  },
  {
    slug: "packers-and-movers-sector-109-gurugram",
    name: "Sector 109 (Babupur)",
    region: "Gurugram",
    address: "D7, Babupur Village, Gurugram, Haryana 122006",
    street: "D7, Babupur Village",
    locality: "Gurugram",
    state: "Haryana",
    postalCode: "122006",
    phone: P1,
    rating: 5.0,
    reviews: 20,
    hours: "7-23",
    geo: { lat: 28.510924, lng: 77.002377 },
    cid: "0x55fa60c763e27f9:0x469786b49780bf97",
  },
  {
    slug: "packers-and-movers-sector-89a-gurugram",
    name: "Sector 89A",
    region: "Gurugram",
    address: "Shop, No. 408, Pataudi Rd, Sector 89A, Gurugram, Haryana 122505",
    street: "Shop, No. 408, Pataudi Rd, Sector 89A",
    locality: "Gurugram",
    state: "Haryana",
    postalCode: "122505",
    phone: P1,
    rating: 5.0,
    reviews: 21,
    hours: "7-23",
    geo: { lat: 28.4257373, lng: 76.9438665 },
    cid: "0xdf2897cf34a50dd:0x567a16d0a18c53de",
  },
  {
    slug: "packers-and-movers-sector-106-gurugram",
    name: "Sector 106",
    region: "Gurugram",
    address: "83654, Panwala Khusropur, Sector 106, Gurugram, Haryana 122006",
    street: "83654, Panwala Khusropur, Sector 106",
    locality: "Gurugram",
    state: "Haryana",
    postalCode: "122006",
    phone: P1,
    rating: 5.0,
    reviews: 19,
    hours: "7-23",
    geo: { lat: 28.5009837, lng: 77.0012423 },
    cid: "0x8304aaacbab2370d:0xd8d066e13996907e",
  },
  {
    slug: "packers-and-movers-sector-76-gurugram",
    name: "Sector 76",
    region: "Gurugram",
    address: "Tower C1, Suncity Avenue 76, Sector 76, Gurugram, Haryana 122012",
    street: "Tower C1, Suncity Avenue 76, Sector 76",
    locality: "Gurugram",
    state: "Haryana",
    postalCode: "122012",
    phone: P1,
    rating: 5.0,
    reviews: 1,
    hours: "7-23",
    geo: { lat: 28.3929351, lng: 76.9944979 },
    cid: "0x6d62b2ff18f0a599:0xa581072d0e6249f8",
  },
  {
    slug: "packers-and-movers-sector-84-gurugram",
    name: "Sector 84",
    region: "Gurugram",
    address: "84, Antriksh Heights Rd, Sector 84, Gurugram, Haryana 122012",
    street: "84, Antriksh Heights Rd, Sector 84",
    locality: "Gurugram",
    state: "Haryana",
    postalCode: "122012",
    phone: P1,
    rating: 5.0,
    reviews: 2,
    hours: "24h",
    geo: { lat: 28.4033243, lng: 76.9629306 },
    cid: "0xae17059c347b27b1:0x8fc70868978909c9",
  },
  {
    slug: "packers-and-movers-sector-99a-gurugram",
    name: "Sector 99A",
    region: "Gurugram",
    address: "Shop no.27, Sector 99A, Gopalpur, Gurugram, Haryana 122505",
    street: "Shop no.27, Sector 99A, Gopalpur",
    locality: "Gurugram",
    state: "Haryana",
    postalCode: "122505",
    phone: P1,
    hours: "7-23",
    geo: { lat: 28.4563561, lng: 76.9545244 },
    cid: "0x7bc7f707bf74d65:0xfc21e0ac92864eac",
  },
  {
    slug: "packers-and-movers-sector-47-gurugram",
    name: "Sector 47",
    region: "Gurugram",
    address: "209-a, Sector 47, Gurugram, Haryana 122018",
    street: "209-a, Sector 47",
    locality: "Gurugram",
    state: "Haryana",
    postalCode: "122018",
    phone: { display: "+91 99585 35265", tel: "+919958535265" },
    hours: "24h",
    geo: { lat: 28.4280478, lng: 77.0497787 },
    cid: "0x8eafc9f2e5b02e5f:0x6679dfc4dfcecffe",
  },
  {
    slug: "packers-and-movers-sector-91-gurugram",
    name: "Sector 91",
    region: "Gurugram",
    address: "Block E, 632, Sector 91, Gurugram, Haryana 122505",
    street: "Block E, 632, Sector 91",
    locality: "Gurugram",
    state: "Haryana",
    postalCode: "122505",
    phone: { display: "+91 99585 35265", tel: "+919958535265" },
    hours: "24h",
    geo: { lat: 28.4012698, lng: 76.9221887 },
    cid: "0xa9d47dabc66d8303:0x21a70e93418016a2",
  },
  {
    slug: "packers-and-movers-greater-noida",
    name: "Gaur City, Sector 4",
    region: "Greater Noida",
    address:
      "GF-50, City Plaza, Gaur City 1 Rd, Gaur City 1, West, Sector 4, Greater Noida, Ghaziabad, Uttar Pradesh 201016",
    street: "GF-50, City Plaza, Gaur City 1 Rd, Gaur City 1, West, Sector 4",
    locality: "Greater Noida",
    state: "Uttar Pradesh",
    postalCode: "201016",
    phone: { display: "+91 95995 76005", tel: "+919599576005" },
    rating: 5.0,
    reviews: 12,
    hours: "24h",
    geo: { lat: 28.615065, lng: 77.427693 },
    cid: "0x390cef79b1c27a49:0x8a564c3838e30482",
  },
  {
    slug: "packers-and-movers-hisar",
    name: "Hisar",
    region: "Hisar",
    address: "60, Sirsa Rd, Housing Board Colony, Sector 14, Hisar, Haryana 125001",
    street: "60, Sirsa Rd, Housing Board Colony, Sector 14",
    locality: "Hisar",
    state: "Haryana",
    postalCode: "125001",
    phone: { display: "+91 97280 08744", tel: "+919728008744" },
    rating: 5.0,
    reviews: 3,
    hours: "7-23",
    geo: { lat: 29.1772119, lng: 75.7127997 },
    cid: "0x2d422b878cb498bf:0x7e6d5616c83c982e",
    mapShareUrl: "https://maps.app.goo.gl/7FvuMhMcs8SFU8jP9",
  },
];

/** Location page for the head office's own sector (an "area" page: the head office has no GMB listing). */
export const headOfficePage = { slug: "packers-and-movers-dwarka-sector-27", name: "Dwarka Sector 27 (Head Office)" } as const;

/** Google Maps search link for the head office (it has no GMB listing of its own). */
export const headOfficeMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.headOffice.full)}`;

export const mapsUrl = (cid: string) =>
  `https://www.google.com/maps/place/data=!4m2!3m1!1s${cid}`;

/** Aggregate Google rating across all branches. */
export const reviewStats = (() => {
  const rated = branches.filter((b) => b.rating && b.reviews);
  const count = rated.reduce((n, b) => n + (b.reviews ?? 0), 0);
  const avg = rated.reduce((s, b) => s + (b.rating ?? 0) * (b.reviews ?? 0), 0) / count;
  return { count, avg: Math.floor(avg * 10) / 10 };
})();

/** Delhi neighbourhood pages (no GMB listing). */
export const areas = [
  { slug: "packers-and-movers-janakpuri", name: "Janakpuri" },
  { slug: "packers-and-movers-uttam-nagar", name: "Uttam Nagar" },
  { slug: "packers-and-movers-patel-nagar", name: "Patel Nagar" },
  { slug: "packers-and-movers-moti-nagar", name: "Moti Nagar" },
  { slug: "packers-and-movers-lajpat-nagar", name: "Lajpat Nagar" },
  { slug: "packers-and-movers-chhatarpur", name: "Chhatarpur" },
  { slug: "packers-and-movers-model-town", name: "Model Town" },
  { slug: "packers-and-movers-punjabi-bagh", name: "Punjabi Bagh" },
] as const;

/** Haryana area pages outside Delhi NCR (no GMB listing of their own; handled by Hisar branch). */
export const haryanaAreas = [
  { slug: "packers-and-movers-sirsa", name: "Sirsa" },
] as const;

export const cityHubs = [
  { slug: "packers-and-movers-delhi", name: "Delhi", image: "/images/delhi-india-gate.webp" },
  { slug: "packers-and-movers-gurgaon", name: "Gurugram", image: "/images/gurugram-skyline.webp" },
] as const;

export const services = [
  {
    slug: "household-shifting",
    name: "Household Shifting",
    short: "1, 2, 3 BHK and villa moves: local, intercity and all-India.",
    image: "/images/household-shifting.webp",
  },
  {
    slug: "office-relocation",
    name: "Office Relocation",
    short: "Workstations, IT and files moved after hours with minimal downtime.",
    image: "/images/office-relocation.webp",
  },
  {
    slug: "car-transportation",
    name: "Car Transportation",
    short: "Closed and open carriers, door-to-door with transit insurance.",
    image: "/images/car-transportation.webp",
  },
  {
    slug: "bike-transportation",
    name: "Bike Transportation",
    short: "Foam and stretch-film packed bikes, delivered scratch-free.",
    image: "/images/bike-transportation.webp",
  },
  {
    slug: "packing-unpacking",
    name: "Packing & Unpacking",
    short: "Bubble wrap, corrugated sheets and strong cartons, room-wise labels.",
    image: "/images/packing-service.webp",
  },
  {
    slug: "storage-warehousing",
    name: "Storage & Warehousing",
    short: "Clean, monitored storage for short and long durations.",
    image: "/images/storage-warehouse.webp",
  },
] as const;

export const serviceHref = (slug: string) => `/services/${slug}`;

export const nav = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "All Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
};
