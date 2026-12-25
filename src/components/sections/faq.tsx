import Image from "next/image";

import lemon from "@/assets/images/garnish-lemon.webp";
import { ContactButton } from "@/components/ui/contact-button";
import type { SectionProps } from "@/components/ui/section";
import { faqs } from "@/data/content";

/** Native <details> with a shared name: one answer open at a time, no JavaScript. */
export function Faq({ id }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-cream py-16 lg:bg-warm lg:py-[calc(var(--u)*80)]"
    >
      <div className="shell lg:grid lg:grid-cols-[1fr_calc(var(--u)*760)]">
        <div className="lg:flex lg:flex-col lg:items-start">
          <h2 id={`${id}-title`} className="type-shout text-coriander">
            FAQ
          </h2>
          <Image
            src={lemon}
            alt=""
            sizes="260px"
            className="my-[calc(var(--u)*56)] hidden h-auto w-[calc(var(--u)*260)] rotate-14 lg:ml-[calc(var(--u)*150)] lg:block"
          />
          <ContactButton
            action="whatsapp"
            label="WhatsApp Group Order"
            fallbackHref="/#pre-order"
            className="mt-auto max-lg:hidden"
          />
        </div>

        <div className="mt-6 lg:mt-4">
          {faqs.map(({ question, answer }, index) => (
            <details
              key={question}
              name={id}
              open={index === 0}
              className="group border-b border-coriander/35"
            >
              <summary className="flex list-none items-center justify-between gap-4 py-4 text-coriander lg:py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="type-h3 max-lg:text-[1.375rem]">{question}</h3>
                <svg
                  aria-hidden
                  viewBox="0 0 32 32"
                  className="size-7 shrink-0 lg:size-8"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <path d="M6 16h20" />
                  <path
                    d="M16 6v20"
                    className="origin-center transition-transform duration-200 group-open:scale-y-0"
                  />
                </svg>
              </summary>
              <p className="max-w-160 pb-5 type-lead lg:pb-7">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
