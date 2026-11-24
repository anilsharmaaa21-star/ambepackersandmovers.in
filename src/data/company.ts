/** Copy for company pages (About, Services, Contact). Facts come from src/data/site.ts. */

export const serviceDetails: Record<
  string,
  { headline: string; body: string; includes: string[]; idealFor: string }
> = {
  "household-shifting": {
    headline: "Home shifting handled room by room",
    body: "From a single room or 1 BHK flat to a 4 BHK house or villa, our crew packs every item with the right material, labels cartons room-wise, loads them safely and places everything back where you want it in your new home. Furniture is dismantled and reassembled where needed, and fragile items like glassware, mirrors and electronics get extra layers of protection.",
    includes: ["Free pre-move survey", "Room-wise packing and labelling", "Furniture dismantling and reassembly", "Loading, transport and unloading", "Unpacking and placement"],
    idealFor: "Families and individuals moving within Delhi NCR, to another city, or to another state.",
  },
  "office-relocation": {
    headline: "Office moves with minimal downtime",
    body: "We plan office and commercial moves around your working hours, including evenings, weekends and holidays, so your business keeps running. Workstations, IT equipment, servers, files and furniture are tagged and packed by department, moved in a planned sequence and set up again at the new premises.",
    includes: ["Move plan and timeline", "Department-wise tagging", "IT and electronics packing", "Furniture and workstation handling", "After-hours and weekend moves"],
    idealFor: "Offices, shops, showrooms, clinics and corporate teams of any size.",
  },
  "car-transportation": {
    headline: "Door-to-door car transport across India",
    body: "Your car is inspected and its condition documented before loading. It then travels on a dedicated car carrier, open or closed, and is delivered to your new address. We keep you updated through the journey, and transit insurance is available for extra protection.",
    includes: ["Pre-loading inspection report", "Open or closed car carriers", "Secure loading and lashing", "Door-to-door delivery", "Transit insurance option"],
    idealFor: "Car owners relocating within India, buying a car in another city, or sending a vehicle ahead of a move.",
  },
  "bike-transportation": {
    headline: "Scratch-free bike and scooter shifting",
    body: "Bikes and scooters are wrapped in foam, bubble wrap and stretch film, with extra padding on the handlebars, mirrors and tank. They are secured upright in the truck so they arrive without dents or scratches, together with your household goods or on their own.",
    includes: ["Multi-layer protective packing", "Upright, secured loading", "Moved with your goods or separately", "Door-to-door delivery", "Transit insurance option"],
    idealFor: "Motorcycles, scooters, superbikes and bicycles moving locally or intercity.",
  },
  "packing-unpacking": {
    headline: "Professional packing with premium materials",
    body: "The right packing is what keeps goods safe in transit. We use bubble wrap, foam sheets, corrugated sheets, stretch film and strong five-ply cartons chosen for each item, from kitchenware and books to TVs, sofas and wardrobes. Every carton is labelled, and at your new home we unpack and help you settle in quickly.",
    includes: ["Item-specific packing material", "Special care for fragile goods", "Carton labelling and inventory", "Packing-only service available", "Unpacking and debris removal"],
    idealFor: "Anyone who wants their goods packed by experts, even if they arrange their own transport.",
  },
  "storage-warehousing": {
    headline: "Safe storage for short and long periods",
    body: "When your move-out and move-in dates don't match, or you are moving abroad or renovating, we pack, list and store your belongings in a clean, secure and monitored storage facility. When you are ready, we deliver them to your new address.",
    includes: ["Packing and inventory list", "Clean, secure, monitored storage", "Short-term and long-term plans", "Household and business goods", "Pickup and delivery"],
    idealFor: "Moves with a gap between dates, home renovations, relocations abroad and business stock.",
  },
};

export const extraServices = [
  "Loading & unloading",
  "Furniture dismantling & reassembly",
  "Local shifting within Delhi NCR",
  "Intercity & interstate moves",
  "Transit insurance",
  "Packing-only service",
  "Same-week urgent moves",
  "Weekend & holiday moves",
];

export const costFactors = [
  { title: "Volume of goods", text: "The number and size of items, often summed up as 1 BHK, 2 BHK, 3 BHK or office size, decides the truck size and crew." },
  { title: "Distance", text: "Local shifting within Delhi NCR costs less than an intercity or interstate move, which also adds fuel and toll charges." },
  { title: "Floor & lift access", text: "Upper floors without a lift, long carry distances or narrow staircases need more time and labour." },
  { title: "Packing required", text: "Full packing with premium materials, or packing only fragile items, changes the material and labour cost." },
  { title: "Vehicle transport", text: "Adding a car or bike, and choosing an open or closed carrier, affects the total." },
  { title: "Insurance & storage", text: "Optional transit insurance and any storage days are added only if you choose them." },
];

export const servicesFaqs = [
  {
    q: "Which moving services do you offer?",
    a: "We offer household shifting, office and commercial relocation, car transportation, bike transportation, packing and unpacking, and storage and warehousing. We also handle loading and unloading, furniture dismantling and reassembly, and transit insurance.",
  },
  {
    q: "Do you move goods to other cities and states?",
    a: "Yes. Along with local shifting within Delhi, Gurugram and Greater Noida, we handle intercity and interstate relocation to cities across India.",
  },
  {
    q: "Can I book only packing, or only transportation?",
    a: "Yes. You can book a single service, such as packing only, car transport only or storage only, or combine them into a complete door-to-door move.",
  },
  {
    q: "How is the price of my move decided?",
    a: "The price depends on how much you are moving, the distance, floor and lift access, the packing needed, and any vehicle transport, insurance or storage you choose. After a free survey we give you a written quotation, so you know the cost upfront.",
  },
  {
    q: "Is transit insurance available?",
    a: "Yes. Transit insurance is available for household goods, office goods and vehicles. We recommend it, especially for long-distance moves and valuable items.",
  },
  {
    q: "What items can’t you move?",
    a: "For safety and legal reasons we do not transport hazardous, flammable, explosive or illegal goods, or perishable food. Please carry cash, jewellery and important documents with you personally.",
  },
];

export const values = [
  { title: "Care", text: "We handle every item, from a sofa to a single glass, as if it were our own." },
  { title: "Transparency", text: "Written quotations, clear terms and no hidden charges at delivery." },
  { title: "Reliability", text: "Planned timelines, a supervisor on every move and updates you can count on." },
  { title: "Accessibility", text: "Local branches across Delhi NCR and a team that answers when you call." },
];
