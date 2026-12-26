import Image from "next/image";

import park from "@/assets/images/park-gate.webp";
import { ContactButton } from "@/components/ui/contact-button";
import type { SectionProps } from "@/components/ui/section";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
import { visit } from "@/data/content";
import { shop } from "@/data/shop";
import { emailUrl } from "@/lib/contact";

import { MapFacade } from "./map-facade";
import { PreOrderForm } from "./pre-order-form";

export function VisitSection({
  id,
  formId,
  headingLevel: Heading = "h2",
}: SectionProps & { formId: string }) {
  const missingDetails = !shop.phone || !shop.whatsapp || !shop.mapsUrl;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="overflow-hidden bg-cream pt-16 lg:py-[calc(var(--u)*96)]"
    >
      <div className="mx-auto max-w-400 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-10 lg:pr-[calc(var(--u)*64)]">
        <div className="px-6 md:px-10 lg:pr-0 lg:pl-[calc(var(--u)*64)]">
          <Heading id={`${id}-title`} className="max-w-180 type-h2 text-coriander">
            {visit.heading}
          </Heading>
          <p className="relative z-10 mt-4 type-lead">{visit.text}</p>
          {shop.streetAddress && <p className="mt-2 type-label">{shop.streetAddress}</p>}

          <div className="relative isolate mx-auto mt-2 aspect-4/3 w-[115vw] max-w-160 max-md:-ml-[calc((115vw-100%)/2)] lg:mt-0 lg:-ml-[calc(var(--u)*64)] lg:w-[calc(var(--u)*760)] lg:max-w-none">
            <div className="absolute top-0 left-1/2 -z-10 aspect-square w-[68%] -translate-x-1/2 scroll-sink rounded-full bg-haldi" />
            <MapFacade embedUrl={shop.mapsEmbedUrl} title={`Map: ${shop.name}, ${shop.city}`}>
              <Image
                src={park}
                alt="Illustration of a poha stall with a striped awning beside a park gate"
                sizes="(min-width: 64rem) 53vw, 115vw"
                className="h-auto w-full"
              />
            </MapFacade>
          </div>

          <div className="mt-2 flex flex-col gap-2 md:flex-row md:flex-wrap lg:gap-4">
            <ContactButton action="maps" label="Open in Google Maps" />
            <ContactButton action="call" label="Call to Pre-Order" variant="secondary" />
            <ContactButton action="whatsapp" label="WhatsApp Group Order" variant="secondary" />
          </div>
          {missingDetails && (
            <p className="mt-3 type-caption text-olive">
              Buttons with a dashed outline switch on once the shop adds its contact details.
            </p>
          )}
          <p className="mt-3 type-body">
            Email:{" "}
            <TrackedAnchor
              href={emailUrl()}
              event="email_click"
              className="inline-block py-1.5 underline underline-offset-4"
            >
              {shop.email}
            </TrackedAnchor>
          </p>
        </div>

        <PreOrderForm id={formId} />
      </div>
    </section>
  );
}
