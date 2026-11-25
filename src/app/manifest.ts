import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/** Web app manifest: name, icons and colours for "Add to home screen" and browser UI. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} | Packers and Movers in Delhi NCR`,
    short_name: site.shortName,
    description: "Packers and movers with 16 branches in Delhi, Gurugram, Greater Noida and Hisar.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f2238",
    lang: "en-IN",
    categories: ["business", "lifestyle"],
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
