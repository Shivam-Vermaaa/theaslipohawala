import Image from "next/image";

import halwa from "@/assets/images/dish-gajar-halwa.webp";
import { ContactButton } from "@/components/ui/contact-button";
import type { SectionProps } from "@/components/ui/section";
import { offers } from "@/data/content";

import { OfferPlates } from "./offer-plates";

export function Offers({ id, headingLevel: Heading = "h2" }: SectionProps) {
  const { group, opening, addOns } = offers;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="overflow-hidden bg-tadka text-cream on-dark"
    >
      <div className="relative shell py-14 lg:min-h-[calc(var(--u)*1000)] lg:pt-[calc(var(--u)*48)] lg:pb-[calc(var(--u)*48)]">
        <Heading id={`${id}-title`} className="type-shout">
          BUY 3, <br className="lg:hidden" />
          GET <br className="max-lg:hidden" />
          <span className="lg:text-haldi">1 </span>
          <br className="lg:hidden" />
          <span className="text-haldi">FREE!</span>
        </Heading>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_calc(var(--u)*464)] lg:items-start lg:gap-x-12">
          <div>
            <OfferPlates />
            <h3 className="mt-6 type-h3 lg:mt-[calc(var(--u)*32)]">{group.title}</h3>
            <p className="mt-2 max-w-150 type-lead">{group.text}</p>
          </div>

          <div className="relative mt-24 rounded-card bg-cream p-6 pt-14 md:max-w-xl lg:-mt-[calc(var(--u)*150)] lg:max-w-none lg:p-8 lg:pt-[calc(var(--u)*264)]">
            <Image
              src={halwa}
              alt="Brass bowl of gajar halwa topped with cashews"
              sizes="(min-width: 64rem) 440px, 220px"
              className="absolute -top-21 -right-4 h-auto w-[min(52vw,13.75rem)] lg:-top-[calc(var(--u)*88)] lg:right-auto lg:left-[calc(var(--u)*12)] lg:w-[calc(var(--u)*440)] lg:max-w-none"
            />
            <p className="type-label text-tadka">{opening.label}</p>
            <h3 className="mt-4 mb-6 type-h3 text-coriander">{opening.title}</h3>
            <div className="[--focus:var(--color-coriander)]">
              <ContactButton
                action="whatsapp"
                label="Order on WhatsApp"
                fallbackHref="/#pre-order"
                className="max-lg:w-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-x-6 gap-y-2 border-cream/50 lg:mt-[calc(var(--u)*56)] lg:flex-row lg:justify-between lg:border-t lg:pt-6">
          <h3 className="type-label">{addOns.title}</h3>
          <ul className="contents">
            {addOns.items.map((item) => (
              <li key={item} className="type-body lg:type-label">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
