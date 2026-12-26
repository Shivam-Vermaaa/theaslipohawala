import type { MetadataRoute } from "next";

import { hero } from "@/data/content";
import { shop } from "@/data/shop";

/** Makes the site installable. Served as /manifest.webmanifest and linked from every page. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: shop.name,
    short_name: shop.shortName,
    description: hero.subheadline,
    lang: "en-IN",
    start_url: "/",
    display: "standalone",
    background_color: "#fffdf7",
    theme_color: "#fffdf7",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
