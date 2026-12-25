/**
 * Everything about the outlet itself. Contact details come from the environment
 * (see .env.example): a missing value turns the matching action off, so the site
 * never shows a made-up number, address or link.
 */

function optional(name: string, value: string | undefined, pattern: RegExp): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  if (!pattern.test(trimmed)) {
    throw new Error(`${name} is set to "${trimmed}", which is not in the expected format.`);
  }
  return trimmed;
}

const E164 = /^\+\d{10,15}$/;
const HTTPS_URL = /^https:\/\/\S+$/;
const MAPS_EMBED = /^https:\/\/www\.google\.com\/maps\/embed\S+$/;
const ORIGIN = /^https?:\/\/[^\s/]+$/;

export const SITE_URL =
  optional("NEXT_PUBLIC_SITE_URL", process.env.NEXT_PUBLIC_SITE_URL, ORIGIN) ??
  "http://localhost:3000";

export const shop = {
  name: "The Asli Poha Wala",
  tagline: "Asli Indori Swad, Shuddh Desi Ghee Ka Tadka!",
  taglineHindi: "हर सुबह का असली स्वाद",
  city: "Kanpur",
  country: "IN",
  opensAt: 7,
  closesAt: 21,
  hoursLabel: "7:00 AM – 9:00 PM",
  /** India has a single time zone and no daylight saving. */
  timeZone: "Asia/Kolkata",
  phone: optional("NEXT_PUBLIC_PHONE_NUMBER", process.env.NEXT_PUBLIC_PHONE_NUMBER, E164),
  whatsapp: optional("NEXT_PUBLIC_WHATSAPP_NUMBER", process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, E164),
  mapsUrl: optional("NEXT_PUBLIC_MAPS_URL", process.env.NEXT_PUBLIC_MAPS_URL, HTTPS_URL),
  mapsEmbedUrl: optional(
    "NEXT_PUBLIC_MAPS_EMBED_URL",
    process.env.NEXT_PUBLIC_MAPS_EMBED_URL,
    MAPS_EMBED,
  ),
  streetAddress: process.env.NEXT_PUBLIC_STREET_ADDRESS?.trim() || null,
} as const;
