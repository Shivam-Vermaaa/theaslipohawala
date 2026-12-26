import { dishes } from "@/data/menu";
import { shop } from "@/data/shop";

export interface PreOrderValues {
  name: string;
  phone: string;
  dishId: string;
  quantity: string;
  pickupDay: string;
  pickupTime: string;
}

export type PreOrderField = keyof PreOrderValues;
export type PreOrderErrors = Partial<Record<PreOrderField, string>>;

export const MAX_PLATES = 10;

export const fieldLabels: Record<PreOrderField, string> = {
  name: "Your name",
  phone: "Mobile number",
  dishId: "Your plate",
  quantity: "How many plates?",
  pickupDay: "Pick-up day",
  pickupTime: "Pick-up time",
};

function formatTime(minutes: number): string {
  const hour = Math.floor(minutes / 60);
  const minute = String(minutes % 60).padStart(2, "0");
  return `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
}

export const pickupDays: readonly string[] = ["Today", "Tomorrow"];

/** Half-hour slots from opening until half an hour before closing. */
export const pickupTimes: readonly string[] = Array.from(
  { length: (shop.closesAt - shop.opensAt) * 2 },
  (_, index) => formatTime(shop.opensAt * 60 + index * 30),
);

export const initialValues: PreOrderValues = {
  name: "",
  phone: "",
  dishId: "indori",
  quantity: "1",
  pickupDay: "Today",
  pickupTime: "7:00 AM",
};

const kanpurClock = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: shop.timeZone,
});

const kanpurDate = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: shop.timeZone,
});

const DAY_MS = 24 * 60 * 60 * 1000;

function hasPassed(values: PreOrderValues, now: Date): boolean {
  if (values.pickupDay !== "Today") return false;
  const [hour = 0, minute = 0] = kanpurClock.format(now).split(":").map(Number);
  const slot = shop.opensAt * 60 + pickupTimes.indexOf(values.pickupTime) * 30;
  return slot <= hour * 60 + minute;
}

/** The real date, because the shop may read "Tomorrow" a day later. */
export function pickupLabel(values: PreOrderValues, now: Date): string {
  const day = new Date(now.getTime() + (values.pickupDay === "Tomorrow" ? DAY_MS : 0));
  return `${kanpurDate.format(day)}, ${values.pickupTime}`;
}

/** Accepts spaces, dashes and a +91 or 0 prefix, and returns the bare 10 digits. */
export function normalisePhone(input: string): string {
  const digits = input.replace(/[\s()-]/g, "");
  return digits.replace(/^(?:\+?91|0)(?=\d{10}$)/, "");
}

/** Without `now`, a time that has already passed is not noticed. */
export function validatePreOrder(values: PreOrderValues, now?: Date | null): PreOrderErrors {
  const errors: PreOrderErrors = {};
  const quantity = Number(values.quantity);

  if (values.name.trim().length < 2) errors.name = "Type your name.";
  if (!/^[6-9]\d{9}$/.test(normalisePhone(values.phone))) {
    errors.phone = "Enter a 10-digit mobile number.";
  }
  if (!dishes.some((dish) => dish.id === values.dishId)) errors.dishId = "Choose a plate.";
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_PLATES) {
    errors.quantity = `Choose 1 to ${MAX_PLATES} plates.`;
  }
  if (!pickupDays.includes(values.pickupDay)) errors.pickupDay = "Choose a pick-up day.";
  if (!pickupTimes.includes(values.pickupTime)) errors.pickupTime = "Choose a pick-up time.";
  else if (now && hasPassed(values, now)) errors.pickupTime = "This time has passed today.";

  return errors;
}

function dishName(values: PreOrderValues): string {
  return dishes.find((dish) => dish.id === values.dishId)?.name ?? "";
}

/** Text for the visitor's own WhatsApp message. Leaves out their name and number. */
export function orderMessage(values: PreOrderValues, now: Date): string {
  return `Pre-Order: ${values.quantity} x ${dishName(values)}. Pick-up: ${pickupLabel(values, now)}.`;
}

/**
 * Emails the order to the shop through Web3Forms. True only when Web3Forms confirms it.
 * After a timeout the email may still arrive, so false means "not confirmed", not "not sent".
 */
export async function sendPreOrder(
  values: PreOrderValues,
  now: Date,
  accessKey: string,
): Promise<boolean> {
  const pickup = pickupLabel(values, now);
  const body = new FormData();
  body.set("access_key", accessKey);
  // The shop's Gmail filter looks for "[Pre-Order]".
  body.set("subject", `[Pre-Order] ${values.quantity} x ${dishName(values)}, ${pickup}`);
  body.set("from_name", shop.name);
  body.set("name", values.name.trim());
  body.set("phone", `+91${normalisePhone(values.phone)}`);
  body.set("plate", dishName(values));
  body.set("quantity", values.quantity);
  body.set("pickup", pickup);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(15_000),
    });
    const result: { success?: boolean } = await response.json();
    return response.ok && result.success === true;
  } catch {
    return false;
  }
}
