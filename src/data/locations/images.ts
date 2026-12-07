/**
 * Location page photos.
 * - Wikimedia Commons photos: Creative Commons licences, credited (author, source, licence link) on the page.
 * - Unsplash photos: Unsplash License, credited on the page.
 * - Own photos (no credit): images from the client's existing website.
 */
import type { Credit } from "@/data/services/images";

export type LocImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit?: Credit & { license?: string; licenseUrl?: string };
};

const L = "/images/locations";

const commons = (file: string, name: string, license: "CC BY 4.0" | "CC BY-SA 3.0" | "CC BY-SA 4.0") => ({
  name,
  url: `https://commons.wikimedia.org/wiki/File:${file}`,
  source: "Wikimedia Commons",
  sourceUrl: `https://commons.wikimedia.org/wiki/File:${file}`,
  license,
  licenseUrl: {
    "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
    "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
    "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  }[license],
});

const unsplash = (name: string, username: string, photoId: string) => ({
  name,
  url: `https://unsplash.com/@${username}`,
  source: "Unsplash",
  sourceUrl: `https://unsplash.com/photos/${photoId}`,
  license: "Unsplash License",
  licenseUrl: "https://unsplash.com/license",
});

const own = (src: string, alt: string): LocImage => ({ src, alt, width: 1600, height: 900 });

export const locationImages: Record<string, { hero: LocImage; inline?: LocImage }> = {
  /* ---------- City hubs ---------- */
  "packers-and-movers-delhi": {
    hero: own("/images/delhi-india-gate.webp", "India Gate, New Delhi, at sunset"),
    inline: { src: `${L}/delhi-hauz-khas-park.webp`, width: 1600, height: 1200, alt: "Hauz Khas lake and park seen from Hauz Khas Fort, South Delhi", credit: commons("Over_view_of_Hauz_khas_park_from_hauz_khas_fort.jpg", "Abdulhariss", "CC BY 4.0") },
  },
  "packers-and-movers-gurgaon": {
    hero: { src: `${L}/gurgaon-night-skyline.webp`, width: 1600, height: 1000, alt: "Gurgaon skyline and flyovers at night", credit: commons("Gurgaon-night-skyline.jpg", "Unknown23322", "CC BY-SA 4.0") },
    inline: { src: `${L}/gurgaon-cyber-city-traffic.webp`, width: 1600, height: 1067, alt: "Traffic on a Gurgaon expressway lined with office towers", credit: unsplash("Richard Khuptong", "richardkhuptong", "AyDBVDjnZ5Y") },
  },

  /* ---------- Delhi branches ---------- */
  "packers-and-movers-dwarka-sector-19": {
    hero: { src: `${L}/dwarka-sector-21-metro.webp`, width: 1600, height: 1200, alt: "Dwarka Sector 21 metro station, close to Dwarka Sector 19", credit: commons("Dwarka_Sector_21_Metro_Station.JPG", "Devesh Kumar", "CC BY-SA 3.0") },
    inline: { src: `${L}/dwarka-aerial-najafgarh-drain.webp`, width: 1600, height: 1067, alt: "Aerial view of south-west Delhi around Dwarka and the Najafgarh drain", credit: commons("Delhi_aerial_photo_08-2016_img1.jpg", "Sumita Roy Dutta", "CC BY-SA 4.0") },
  },
  "packers-and-movers-dwarka-sector-7": {
    hero: { src: `${L}/dwarka-sector-10-metro.webp`, width: 1600, height: 1200, alt: "Dwarka Sector 10 metro station on the Blue Line in old Dwarka", credit: commons("Dwarka_Sector_10_Metro_Station.jpg", "Trinidade", "CC BY-SA 4.0") },
    inline: { src: `${L}/dwarka-sector-9-metro.webp`, width: 1280, height: 960, alt: "Dwarka Sector 9 metro station with autorickshaws waiting outside", credit: commons("Dwarka_Sector_9_metro_station_(Delhi).jpg", "Santosh4118", "CC BY-SA 4.0") },
  },
  "packers-and-movers-shahpur-jat": {
    hero: { src: `${L}/siri-fort-wall.webp`, width: 1600, height: 900, alt: "Ruined walls of Siri Fort, next to Shahpur Jat in South Delhi", credit: commons("Siri_Fort,_New_Delhi,_India_(2018).jpg", "Yashvi Sahraya", "CC BY-SA 4.0") },
    inline: { src: `${L}/shahpur-jat-lane.webp`, width: 1600, height: 739, alt: "A narrow lane in Mahal Wala Mohalla, Shahpur Jat", credit: commons("Mahal_Wala_Mohalla,_Shahpur_Jat.jpg", "KhubsuratInsaan", "CC BY-SA 4.0") },
  },

  "packers-and-movers-dwarka-sector-27": {
    hero: { src: `${L}/dwarka-aerial-najafgarh-drain.webp`, width: 1600, height: 1067, alt: "Aerial view of south-west Delhi around Dwarka, Bijwasan and the Najafgarh drain", credit: commons("Delhi_aerial_photo_08-2016_img1.jpg", "Sumita Roy Dutta", "CC BY-SA 4.0") },
    inline: { src: "/images/services/household-unloading-truck.webp", width: 1600, height: 1065, alt: "Mover unloading furniture from the back of a moving truck", credit: unsplash("Egor Ivlev", "ger46", "rEqEQK_DFJE") },
  },
  "packers-and-movers-dwarka-sector-9": {
    hero: { src: `${L}/dwarka-sector-8-aerial.webp`, width: 1600, height: 1200, alt: "Aerial view of Dwarka Sector 8 metro station and the surrounding housing societies in Dwarka", credit: commons("Dwarka_Sector_8_metro_station_from_the_air_July_2023.jpg", "Nick-D", "CC BY-SA 4.0") },
    inline: { src: `${L}/dwarka-sector-8-metro.webp`, width: 1600, height: 900, alt: "Dwarka Sector 8 metro station with cycle-rickshaws parked outside", credit: commons("Dwarka_Sec.-8_metro_station.jpg", "Ashish itct", "CC BY-SA 4.0") },
  },
  "packers-and-movers-dwarka-sector-11": {
    hero: { src: `${L}/dwarka-sector-11-metro.webp`, width: 1600, height: 1200, alt: "Dwarka Sector 11 metro station with a DTC bus on the road outside", credit: commons("Dwarka_Sector_11_Metro_Station.jpg", "ArmouredCyborg", "CC BY-SA 4.0") },
    inline: { src: `${L}/dwarka-sector-12-metro.webp`, width: 1600, height: 1200, alt: "Dwarka Sector 12 metro station with e-rickshaws and pedestrians outside", credit: commons("Dwarka_Sector_12_Metro_Station.jpg", "ArmouredCyborg", "CC BY-SA 4.0") },
  },

  /* ---------- Gurugram branches ---------- */
  "packers-and-movers-sector-55-gurugram": {
    hero: { src: `${L}/gurgaon-tower-light-trails.webp`, width: 1600, height: 1067, alt: "Office tower and traffic light trails on a Gurgaon arterial road at night", credit: unsplash("Alok Sharma", "_aloksharma", "e27tbyMyCJU") },
    inline: { src: `${L}/gurgaon-golf-course-road-metro.webp`, width: 1200, height: 1600, alt: "Elevated Rapid Metro track above a busy Gurgaon road lined with towers", credit: unsplash("Abhishek Tanwar", "tanwar47", "EOVYEZXXUJs") },
  },
  "packers-and-movers-sector-109-gurugram": {
    hero: { src: `${L}/dwarka-expressway.webp`, width: 1600, height: 1200, alt: "The Dwarka Expressway in Gurugram, the main road past Sector 109 and Babupur", credit: commons("Dwarka_Expressway.jpg", "Baba Ovian", "CC BY-SA 3.0") },
    inline: { src: "/images/services/household-unloading-truck.webp", width: 1600, height: 1065, alt: "Mover unloading furniture from the back of a moving truck", credit: unsplash("Egor Ivlev", "ger46", "rEqEQK_DFJE") },
  },
  "packers-and-movers-sector-89a-gurugram": {
    hero: { src: `${L}/gurgaon-aerial-new-sectors.webp`, width: 1600, height: 1067, alt: "Aerial view of new residential sectors and roads in Gurgaon", credit: unsplash("Vishal Dhanda", "dhandavishal", "5z2JuLSFF_Q") },
    inline: { src: `${L}/gurgaon-towers-sunset.webp`, width: 1067, height: 1600, alt: "Residential towers in Gurgaon silhouetted at sunset", credit: unsplash("Arpit Rastogi", "arptrastogi", "98El7rldD4M") },
  },
  "packers-and-movers-sector-84-gurugram": {
    hero: { src: `${L}/gurgaon-highway-night.webp`, width: 1600, height: 1122, alt: "Traffic light trails on a Gurgaon highway at night", credit: unsplash("Daniel Joshua", "daniel_joshua_", "8bS5-X6FT14") },
    inline: own("/images/living-room-boxes.webp", "Packed cartons stacked in a living room before a move"),
  },
  "packers-and-movers-sector-76-gurugram": {
    hero: { src: `${L}/gurgaon-residential-skyline-sunset.webp`, width: 1600, height: 897, alt: "High-rise housing societies in Gurgaon at sunset", credit: unsplash("Sooraj Dev", "sooraj__dev", "SCnQIUbtFIk") },
    inline: { src: "/images/services/household-family-packing.webp", width: 1600, height: 900, alt: "Woman carrying packed cartons through her flat before moving", credit: unsplash("Vitaly Gariev", "silverkblack", "wS40ELZROLE") },
  },
  "packers-and-movers-sector-106-gurugram": {
    hero: { src: `${L}/gurgaon-highrise-societies.webp`, width: 1600, height: 900, alt: "A cluster of new high-rise residential towers in Gurgaon", credit: unsplash("Hitesh Kapoor", "hiteshkapoor", "ASyIRHeFHjM") },
    inline: own("/images/new-home-boxes.webp", "Cartons and a lamp in an empty new flat on moving day"),
  },
  "packers-and-movers-sector-99a-gurugram": {
    hero: { src: `${L}/dwarka-expressway.webp`, width: 1600, height: 1200, alt: "A stretch of the Dwarka Expressway in Gurugram", credit: commons("Dwarka_Expressway.jpg", "Baba Ovian", "CC BY-SA 3.0") },
    inline: { src: `${L}/gurgaon-apartment-towers.webp`, width: 900, height: 1600, alt: "Apartment towers in a Gurgaon housing society", credit: unsplash("Hitesh Kapoor", "hiteshkapoor", "xkqhfDwHqsc") },
  },

  "packers-and-movers-sector-47-gurugram": {
    hero: { src: `${L}/gurgaon-sector-47-view.webp`, width: 1600, height: 1200, alt: "Homes and tree-lined streets of Sector 47, Gurgaon, seen from a high-rise", credit: commons("Sector-47,_Gurgaon.jpg", "Slyronit", "CC BY-SA 4.0") },
    inline: { src: `${L}/gurgaon-sector-47-panorama-dusk.webp`, width: 1600, height: 754, alt: "Panorama of Sector 47, Gurgaon, at dusk from Uniworld Gardens 2", credit: commons("Panorama_of_Sector-47,_Gurgaon,_From_Uniworld_Gardens_2_at_dusk.jpg", "Slyronit", "CC BY-SA 4.0") },
  },
  "packers-and-movers-sector-91-gurugram": {
    hero: { src: `${L}/gurgaon-new-pataudi-road-towers.webp`, width: 1600, height: 1200, alt: "New residential towers beside New Pataudi Road in Gurgaon", credit: commons("New_Pataudi_Road.jpg", "Baba Ovian", "CC BY-SA 3.0") },
    inline: { src: `${L}/gurgaon-apartments-cloudy-sky.webp`, width: 1600, height: 1015, alt: "Apartment towers in Gurugram under a cloudy sky", credit: unsplash("Ishaan Sen", "ishaanthephotoman", "vGV8U2CuA-8") },
  },

  /* ---------- Greater Noida branch ---------- */
  "packers-and-movers-greater-noida": {
    hero: { src: `${L}/noida-new-towers-crane.webp`, width: 1202, height: 1600, alt: "New residential towers under construction with a crane in the Noida area", credit: unsplash("Prashant", "prashantbrahmbhatt", "jb_7u6dHmpo") },
    inline: { src: `${L}/noida-road-towers.webp`, width: 994, height: 1600, alt: "A wide road with high-rise housing in the Noida area", credit: unsplash("Bilal Ahmad", "bilalgraphyy", "_ua9kZBbjuw") },
  },

  /* ---------- Hisar branch ---------- */
  "packers-and-movers-hisar": {
    hero: { src: `${L}/hisar-firoz-shah-palace-gate.webp`, width: 1600, height: 1200, alt: "Gateway and stone walls of the Firoz Shah Palace complex in Hisar", credit: commons("Firoz_Shah_Palace_And_Tehkhana_01.jpg", "Madhaverma", "CC BY-SA 4.0") },
    inline: { src: `${L}/hisar-gujri-mahal-view.webp`, width: 1280, height: 960, alt: "View over Hisar town from the stone-paved terrace of Gujri Mahal", credit: commons("Gujri_Mahal_5.jpg", "FlankerH1", "CC BY-SA 4.0") },
  },
  "packers-and-movers-sirsa": {
    hero: { src: `${L}/sirsa-welcome-road.webp`, width: 800, height: 600, alt: "Welcome to Sirsa overhead sign on the highway entering Sirsa, Haryana", credit: commons("Welcome_to_Sirsa_sign_over_road.jpg", "RoyalJatt.Com", "CC BY-SA 3.0") },
    inline: own("/images/hero-truck-rural-road.webp", "Moving truck on a Haryana highway heading for household shifting"),
  },

  /* ---------- Delhi areas ---------- */
  "packers-and-movers-janakpuri": {
    hero: { src: `${L}/janakpuri-district-centre.webp`, width: 1600, height: 1200, alt: "Janakpuri District Centre in West Delhi", credit: commons("Janakpuri_District_Center.jpg", "ArmouredCyborg", "CC BY-SA 4.0") },
    inline: own("/images/family-unpacking.webp", "A couple unpacking cartons in their new home"),
  },
  "packers-and-movers-uttam-nagar": {
    hero: { src: `${L}/uttam-nagar-west-metro.webp`, width: 1600, height: 1425, alt: "Uttam Nagar West metro station sign on the Blue Line", credit: commons("Uttam_Nagar_West_(Delhi)_metro_station.jpg", "Santosh4118", "CC BY-SA 4.0") },
    inline: { src: `${L}/hastsal-minar.webp`, width: 1600, height: 1067, alt: "Hastsal Minar, the Mughal-era tower in Hastsal near Uttam Nagar", credit: commons("Hashtsal_Minar_05.jpg", "Indrajit Das", "CC BY-SA 4.0") },
  },
  "packers-and-movers-patel-nagar": {
    hero: { src: `${L}/patel-nagar-metro.webp`, width: 1337, height: 733, alt: "Patel Nagar metro station on the Blue Line", credit: commons("Patel_Nagar_metro_station_(Delhi.jpg", "Santosh4118", "CC BY-SA 4.0") },
    inline: own("/images/boxes-ready-to-move.webp", "Sealed cartons stacked and ready for loading"),
  },
  "packers-and-movers-moti-nagar": {
    hero: { src: `${L}/ramesh-nagar-metro.webp`, width: 1280, height: 544, alt: "Ramesh Nagar metro station, the Blue Line stop next to Moti Nagar", credit: commons("Ramesh_Nagar_metro_station_(Delhi).jpg", "Santosh4118", "CC BY-SA 4.0") },
    inline: own("/images/packing-service.webp", "Cartons and furniture packed for a house move"),
  },
  "packers-and-movers-punjabi-bagh": {
    hero: { src: `${L}/punjabi-bagh-road.webp`, width: 1600, height: 1200, alt: "Traffic on a West Delhi road under direction signs for Punjabi Bagh", credit: commons("Road_in_Delhi_(P1140578).jpg", "Celestinesucess", "CC BY-SA 4.0") },
    inline: own("/images/household-shifting.webp", "Furniture and cartons ready for household shifting"),
  },
  "packers-and-movers-model-town": {
    hero: { src: `${L}/model-town-metro.webp`, width: 1142, height: 772, alt: "Model Town metro station on the Yellow Line in North Delhi", credit: commons("Model_Town_metro_station.jpg", "Santosh4118", "CC BY-SA 4.0") },
    inline: own("/images/bright-room-boxes.webp", "Packed cartons in a bright room before a move"),
  },
  "packers-and-movers-lajpat-nagar": {
    hero: { src: `${L}/lajpat-nagar-metro.webp`, width: 1600, height: 1600, alt: "Platform of Lajpat Nagar metro station in South Delhi", credit: commons("Lajpat_Nagar_Metro_Station_Platform.jpg", "Tarun4u", "CC BY-SA 4.0") },
    inline: own("/images/labelled-moving-boxes.webp", "Cartons labelled by room for a house move"),
  },
  "packers-and-movers-chhatarpur": {
    hero: { src: `${L}/chhatarpur-temple.webp`, width: 1600, height: 1200, alt: "Chhatarpur Temple complex in South Delhi", credit: commons("Chhatarpur_temple.jpg", "Pooja Singh", "CC BY-SA 4.0") },
    inline: own("/images/hero-movers-loading.webp", "Movers loading packed cartons into a truck"),
  },
};

export const fallbackImages: Record<"Delhi" | "Gurugram" | "Greater Noida" | "Hisar" | "Sirsa", LocImage> = {
  Delhi: own("/images/delhi-india-gate.webp", "India Gate, New Delhi, at sunset"),
  Gurugram: own("/images/gurugram-skyline.webp", "Gurugram skyline with office towers and highways"),
  "Greater Noida": own("/images/hero-movers-loading.webp", "Movers loading packed cartons into a truck"),
  Hisar: { src: `${L}/hisar-firoz-shah-palace-gate.webp`, width: 1600, height: 1200, alt: "Gateway and stone walls of the Firoz Shah Palace complex in Hisar", credit: commons("Firoz_Shah_Palace_And_Tehkhana_01.jpg", "Madhaverma", "CC BY-SA 4.0") },
  Sirsa: { src: `${L}/sirsa-welcome-road.webp`, width: 800, height: 600, alt: "Welcome to Sirsa overhead sign on the highway entering Sirsa, Haryana", credit: commons("Welcome_to_Sirsa_sign_over_road.jpg", "RoyalJatt.Com", "CC BY-SA 3.0") },
};
