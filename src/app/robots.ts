import type { MetadataRoute } from "next";

import { SITE_URL } from "@/data/shop";

/**
 * Every bot is welcome, so "*" alone would do. The names are listed to make the choice visible:
 * to block one, move it to a rule of its own with `disallow: "/"`.
 */
const bots = [
  "*",
  // Search engines
  "Googlebot",
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  // Search inside AI assistants
  "OAI-SearchBot",
  "Claude-SearchBot",
  "PerplexityBot",
  // An assistant opening the page because a person asked about it
  "ChatGPT-User",
  "Claude-User",
  "Perplexity-User",
  // AI training. Blocking these does not affect Google Search
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: bots, allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
