import { shop } from "@/data/shop";

export type OpenStatus = "open" | "before-opening" | "after-closing";

const kanpurHour = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  hourCycle: "h23",
  timeZone: shop.timeZone,
});

/** Works from Kanpur time, whatever time zone the visitor is in. */
export function getOpenStatus(now: Date): OpenStatus {
  const hour = Number(kanpurHour.format(now));
  if (hour < shop.opensAt) return "before-opening";
  if (hour >= shop.closesAt) return "after-closing";
  return "open";
}

export const statusLabels: Record<OpenStatus, string> = {
  open: `Live Tadka Now Open • ${shop.hoursLabel}`,
  "before-opening": "Opens Today at 7:00 AM",
  "after-closing": "Opens Tomorrow at 7:00 AM",
};
