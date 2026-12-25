import Image from "next/image";
import { Fragment } from "react";

import flake from "@/assets/images/garnish-flake.webp";
import lemon from "@/assets/images/garnish-lemon.webp";
import pomegranate from "@/assets/images/garnish-pomegranate.webp";
import type { SectionProps } from "@/components/ui/section";
import { macros } from "@/data/content";

const parts = [
  { label: "Complex carbs", image: flake },
  { label: "natural iron", image: pomegranate },
  { label: "vitamin C (fresh lemon)", image: lemon },
];

export function MorningMacros({ id }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-coriander py-14 text-cream lg:py-[calc(var(--u)*64)]"
    >
      <div className="shell">
        <h2 id={`${id}-title`} className="type-h3 text-haldi">
          {macros.heading}
        </h2>
        <div className="mt-6 flex flex-col gap-2 md:mt-10 md:flex-row md:items-center md:justify-center lg:gap-8">
          {parts.map(({ label, image }, index) => (
            <Fragment key={label}>
              {index > 0 && <p className="type-h1 leading-none text-haldi max-md:type-h2">+</p>}
              <div className="flex items-center gap-4 md:w-1/3 md:flex-col md:gap-6 lg:w-[calc(var(--u)*336)]">
                <Image
                  src={image}
                  alt=""
                  sizes="(min-width: 48rem) 184px, 96px"
                  className="size-24 md:size-36 lg:size-46"
                />
                <p className="type-h3 md:min-h-[2.3em] md:text-center">{label}</p>
              </div>
            </Fragment>
          ))}
        </div>
        <p className="mt-4 type-lead md:text-center">{macros.result}</p>
      </div>
    </section>
  );
}
