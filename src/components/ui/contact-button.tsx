import Link from "next/link";

import type { AnalyticsEvent } from "@/lib/analytics";
import { type ContactAction, getContactHref } from "@/lib/contact";

import { type ButtonVariant, buttonStyles } from "./button-styles";
import { TrackedAnchor } from "./tracked-anchor";

const events: Record<ContactAction, AnalyticsEvent> = {
  whatsapp: "whatsapp_order_click",
  call: "call_click",
  maps: "google_maps_directions_click",
};

interface ContactButtonProps {
  action: ContactAction;
  label: string;
  variant?: ButtonVariant;
  className?: string;
  /** Prefilled WhatsApp text. */
  message?: string;
  /** Where to go on this site while the contact detail is not set. Without it the button is disabled. */
  fallbackHref?: string;
}

export function ContactButton({
  action,
  label,
  variant = "primary",
  className,
  message,
  fallbackHref,
}: ContactButtonProps) {
  const href = getContactHref(action, message);
  const styles = buttonStyles(variant, className);

  if (href) {
    const external = action !== "call";
    return (
      <TrackedAnchor
        href={href}
        event={events[action]}
        className={styles}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {label}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </TrackedAnchor>
    );
  }

  if (fallbackHref) {
    return (
      <Link href={fallbackHref} className={styles}>
        {label}
      </Link>
    );
  }

  return (
    <button type="button" disabled className={styles}>
      {label}
    </button>
  );
}
