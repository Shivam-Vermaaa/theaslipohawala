import { faqs, hero, navigation } from "@/data/content";
import { dishes, formatPrice } from "@/data/menu";
import { shop, SITE_URL } from "@/data/shop";

/** The site in plain text for AI agents (llmstxt.org). Google Search does not use this file. */
export function GET() {
  const lines = [
    `# ${shop.name}`,
    "",
    `> ${hero.subheadline}`,
    "",
    `- Also written as: ${shop.otherNames.join(", ")}`,
    `- Address: ${[shop.streetAddress, shop.city, shop.region, shop.postalCode].filter(Boolean).join(", ")}, India`,
    `- Open daily: ${shop.hoursLabel} (India time)`,
    ...(shop.phone ? [`- Phone: ${shop.phone}`] : []),
    ...(shop.mapsUrl ? [`- Map: ${shop.mapsUrl}`] : []),
    `- Offers: ${hero.offers.join("; ")}`,
    "",
    "## Menu",
    "",
    ...dishes.map(({ name, price, swad }) => `- ${name}, ${formatPrice(price)}: ${swad}`),
    "",
    "## Questions",
    "",
    ...faqs.map(({ question, answer }) => `- ${question} ${answer}`),
    "",
    "## Pages",
    "",
    `- [Home](${SITE_URL}/)`,
    ...navigation.map(({ label, page }) => `- [${label}](${SITE_URL}${page})`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
