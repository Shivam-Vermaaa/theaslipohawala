import { shop } from "@/data/shop";

export type ContactAction = "whatsapp" | "call" | "maps";

export function whatsappUrl(number: string, message?: string): string {
  const url = new URL(`https://wa.me/${number.replace(/\D/g, "")}`);
  if (message) url.searchParams.set("text", message);
  return url.toString();
}

/** Returns null while the matching detail in src/data/shop.ts is not set. */
export function getContactHref(action: ContactAction, message?: string): string | null {
  switch (action) {
    case "whatsapp":
      return shop.whatsapp && whatsappUrl(shop.whatsapp, message);
    case "call":
      return shop.phone && `tel:${shop.phone}`;
    case "maps":
      return shop.mapsUrl;
  }
}
