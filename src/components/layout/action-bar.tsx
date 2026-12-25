import { ContactButton } from "@/components/ui/contact-button";

/** Keeps the two main actions in thumb reach on phones and tablets. */
export function ActionBar() {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 flex min-h-(--bar-h) items-center justify-center gap-2 bg-cream px-3 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgb(22_74_44/0.14)] min-[24rem]:px-4 lg:hidden short:hidden"
    >
      <ContactButton
        action="whatsapp"
        label="Order on WhatsApp"
        fallbackHref="/#pre-order"
        className="max-w-72 min-w-0 flex-[1.2] px-2 text-[clamp(0.875rem,4.1vw,1rem)] whitespace-nowrap"
      />
      <ContactButton
        action="maps"
        label="Get Directions"
        variant="secondary"
        fallbackHref="/#visit"
        className="max-w-60 min-w-0 flex-1 px-2 text-[clamp(0.875rem,4.1vw,1rem)] whitespace-nowrap"
      />
    </div>
  );
}
