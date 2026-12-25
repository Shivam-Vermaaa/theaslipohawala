import { dishes } from "@/data/menu";
import { shop } from "@/data/shop";

export interface PreOrderValues {
  name: string;
  phone: string;
  dishId: string;
  quantity: string;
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
  pickupTime: "Pick-up time",
};

function formatTime(minutes: number): string {
  const hour = Math.floor(minutes / 60);
  const minute = String(minutes % 60).padStart(2, "0");
  return `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
}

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
  pickupTime: "7:00 AM",
};

/** Accepts spaces, dashes and a +91 or 0 prefix, and returns the bare 10 digits. */
export function normalisePhone(input: string): string {
  const digits = input.replace(/[\s()-]/g, "");
  return digits.replace(/^(?:\+?91|0)(?=\d{10}$)/, "");
}

export function validatePreOrder(values: PreOrderValues): PreOrderErrors {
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
  if (!pickupTimes.includes(values.pickupTime)) errors.pickupTime = "Choose a pick-up time.";

  return errors;
}

/** Text for the visitor's own WhatsApp message. Leaves out their name and number. */
export function orderMessage(values: PreOrderValues): string {
  const dish = dishes.find((item) => item.id === values.dishId);
  return `Pre-Order: ${values.quantity} x ${dish?.name ?? ""}. Pick-up time: ${values.pickupTime}.`;
}
