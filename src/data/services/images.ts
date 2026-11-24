/**
 * Service page images. Stock photos are from Unsplash (free to use under the Unsplash License,
 * https://unsplash.com/license). Credits are shown under each image on the page.
 */
export type Credit = { name: string; url: string; source: string; sourceUrl: string };
export type ServiceImage = { src: string; alt: string; width: number; height: number; credit?: Credit };

const unsplash = (name: string, username: string, photoId: string): Credit => ({
  name,
  url: `https://unsplash.com/@${username}`,
  source: "Unsplash",
  sourceUrl: `https://unsplash.com/photos/${photoId}`,
});

export const serviceImages: Record<string, { hero: string; gallery: ServiceImage[] }> = {
  "household-shifting": {
    hero: "/images/household-shifting.webp",
    gallery: [
      { src: "/images/services/household-family-packing.webp", width: 1600, height: 900, alt: "Woman carrying packed cartons through her living room while preparing for a house shift", credit: unsplash("Vitaly Gariev", "silverkblack", "wS40ELZROLE") },
      { src: "/images/services/household-unloading-truck.webp", width: 1600, height: 1065, alt: "Mover unloading household furniture from the back of a moving truck at the new home", credit: unsplash("Egor Ivlev", "ger46", "rEqEQK_DFJE") },
    ],
  },
  "office-relocation": {
    hero: "/images/office-relocation.webp",
    gallery: [
      { src: "/images/services/office-open-plan-desks.webp", width: 1600, height: 1067, alt: "Open-plan office with rows of white desks ready to be dismantled for an office shift", credit: unsplash("Adolfo Félix", "adolfofelix", "PG8NyM_Mcts") },
      { src: "/images/services/office-empty-cubicles.webp", width: 1600, height: 1063, alt: "Empty office cubicles and rolling chairs after workstations were packed for relocation", credit: unsplash("kate.sade", "kate_sade", "2zZp12ChxhU") },
    ],
  },
  "car-transportation": {
    hero: "/images/car-transportation.webp",
    gallery: [
      { src: "/images/services/car-carrier-loaded.webp", width: 1600, height: 901, alt: "Two cars secured on an open car carrier truck for intercity car transport", credit: unsplash("Nadja Thöner", "nadja_thoener", "vvnZdwe80EE") },
      { src: "/images/services/car-carrier-highway.webp", width: 1171, height: 1600, alt: "Car carrier truck transporting vehicles on a highway", credit: unsplash("Cooper White", "shot_by_cooper", "q36Yp9RpHa0") },
    ],
  },
  "bike-transportation": {
    hero: "/images/bike-transportation.webp",
    gallery: [
      { src: "/images/services/bike-covered-motorcycle.webp", width: 1067, height: 1600, alt: "Motorcycle covered with a protective white cover before transport", credit: unsplash("Sergey Kvint", "koshiera", "NMKHyORORS8") },
      { src: "/images/services/bike-covered-scooter.webp", width: 1600, height: 1333, alt: "Scooter wrapped in a protective sheet, ready for two-wheeler shifting", credit: unsplash("Anton Holmgren", "anthol01", "B47gmhvmo4g") },
    ],
  },
  "packing-unpacking": {
    hero: "/images/packing-service.webp",
    gallery: [
      { src: "/images/services/packing-taping-carton.webp", width: 900, height: 1600, alt: "Packer sealing a cardboard carton with tape on a packing table", credit: unsplash("GB The Green Brand", "gb_the_green_brand", "OmjHovNJvA8") },
      { src: "/images/services/packing-bubble-wrap.webp", width: 1600, height: 1067, alt: "Close-up of bubble wrap used to protect fragile items during packing", credit: unsplash("Donovan Simpkin", "divineproductionsfilms", "WX-yVSrRllU") },
    ],
  },
  "storage-warehousing": {
    hero: "/images/storage-warehouse.webp",
    gallery: [
      { src: "/images/services/storage-boxes-stacked.webp", width: 1600, height: 900, alt: "Large stack of sealed cardboard cartons stored in a warehouse", credit: unsplash("Rohit Choudhari", "iamrohitchoudhari", "qO2ztAz5g7A") },
      { src: "/images/services/storage-units-row.webp", width: 1600, height: 1200, alt: "Row of lockable storage units for household goods", credit: unsplash("Aga Adamek", "agaadamek", "9OfBsfty2x4") },
    ],
  },
};
