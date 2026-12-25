import type { MetadataRoute } from "next";

import { navigation } from "@/data/content";
import { dishes } from "@/data/menu";
import { SITE_URL } from "@/data/shop";

/** No priority or changeFrequency: Google ignores both. */
export default function sitemap(): MetadataRoute.Sitemap {
  const dishPhotos = dishes.map(({ image }) => `${SITE_URL}${image.src}`);

  return [
    { url: `${SITE_URL}/` },
    ...navigation.map(({ page }) => ({
      url: `${SITE_URL}${page}`,
      ...(page === "/menu" && { images: dishPhotos }),
    })),
  ];
}
