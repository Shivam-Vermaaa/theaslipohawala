export type AnalyticsEvent =
  | "whatsapp_order_click"
  | "google_maps_directions_click"
  | "call_click"
  | "email_click"
  | "fitness_mode_toggle"
  | "3d_card_flip";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Pushes to a tag manager if one is installed. Until then nothing is collected or sent. */
export function track(event: AnalyticsEvent, detail: Record<string, string> = {}): void {
  window.dataLayer?.push({ event, ...detail });
}
