/**
 * Everything about the outlet itself. Contact details except the email come from the environment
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
const UUID = /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i;
const HTTPS_URL = /^https:\/\/\S+$/;
const MAPS_EMBED = /^https:\/\/www\.google\.com\/maps\/embed\S+$/;
const HTTPS_ORIGIN = /^https:\/\/[^\s/]+$/;
const POSTAL_CODE = /^\d{6}$/;
/** "latitude,longitude" with at least the 5 decimals Google asks for. */
const COORDINATES = /^-?\d{1,2}\.\d{5,},-?\d{1,3}\.\d{5,}$/;
const HTTPS_URL_LIST = /^https:\/\/[^\s,]+(,\s*https:\/\/[^\s,]+)*$/;

/**
 * Canonical tags, the sitemap and robots.txt are built from this. It defaults to the live domain,
 * never localhost: a missing setting once told Google that the real pages were on localhost.
 */
export const SITE_URL =
  optional("NEXT_PUBLIC_SITE_URL", process.env.NEXT_PUBLIC_SITE_URL, HTTPS_ORIGIN) ??
  "https://theaslipohawala.in";

export const shop = {
  name: "The Asli Poha Wala",
  /** Under the app icon, where phones cut off longer names. */
  shortName: "Asli Poha",
  /** Other ways people type the name into a search box. */
  otherNames: ["Asli Poha Wala", "The Asli Pohawala", "theaslipohawala", "द असली पोहा वाला"],
  tagline: "Asli Indori Swad, Shuddh Desi Ghee Ka Tadka!",
  taglineHindi: "हर सुबह का असली स्वाद",
  city: "Kanpur",
  region: "Uttar Pradesh",
  country: "IN",
  opensAt: 7,
  closesAt: 21,
  hoursLabel: "7:00 AM – 9:00 PM",
  /** India has a single time zone and no daylight saving. */
  timeZone: "Asia/Kolkata",
  phone: optional("NEXT_PUBLIC_PHONE_NUMBER", process.env.NEXT_PUBLIC_PHONE_NUMBER, E164),
  email: "theaslipohawala@gmail.com",
  whatsapp: optional("NEXT_PUBLIC_WHATSAPP_NUMBER", process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, E164),
  /** Sends pre-orders to the inbox this key was created for. Safe to be public. */
  web3formsKey: optional("NEXT_PUBLIC_WEB3FORMS_KEY", process.env.NEXT_PUBLIC_WEB3FORMS_KEY, UUID),
  mapsUrl: optional("NEXT_PUBLIC_MAPS_URL", process.env.NEXT_PUBLIC_MAPS_URL, HTTPS_URL),
  mapsEmbedUrl: optional(
    "NEXT_PUBLIC_MAPS_EMBED_URL",
    process.env.NEXT_PUBLIC_MAPS_EMBED_URL,
    MAPS_EMBED,
  ),
  streetAddress: process.env.NEXT_PUBLIC_STREET_ADDRESS?.trim() || null,
  postalCode: optional("NEXT_PUBLIC_POSTAL_CODE", process.env.NEXT_PUBLIC_POSTAL_CODE, POSTAL_CODE),
  coordinates: optional(
    "NEXT_PUBLIC_COORDINATES",
    process.env.NEXT_PUBLIC_COORDINATES,
    COORDINATES,
  ),
  profileUrls: optional(
    "NEXT_PUBLIC_PROFILE_URLS",
    process.env.NEXT_PUBLIC_PROFILE_URLS,
    HTTPS_URL_LIST,
  )?.split(/,\s*/),
} as const;
