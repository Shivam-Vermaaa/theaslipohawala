import type { MetadataRoute } from "next";

import { navigation } from "@/data/content";
import { SITE_URL } from "@/data/shop";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, ...navigation.map(({ page }) => ({ url: `${SITE_URL}${page}` }))];
}
