import Image from "next/image";

import bowl from "@/assets/images/split-bowl.webp";
import type { SectionProps } from "@/components/ui/section";
import { personas } from "@/data/content";
import { cn } from "@/lib/cn";

interface PersonaListProps {
  title: string;
  points: readonly string[];
  tone: "fitness" | "foodie";
}

function PersonaList({ title, points, tone }: PersonaListProps) {
  const isFitness = tone === "fitness";
  return (
    <div className="lg:w-60 xl:w-76">
      <h3 className={cn("type-h3", isFitness ? "text-haldi" : "text-coriander")}>{title}</h3>
      <ul className="mt-2 lg:mt-4">
        {points.map((point) => (
          <li
            key={point}
            className={cn(
              "py-1 type-body lg:mb-4 lg:border-t lg:pt-4 lg:pb-0",
              isFitness ? "border-cream/45 text-cream" : "border-coriander/45 text-coriander",
            )}
          >
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One bowl seen from above, split between the two audiences. */
export function Personas({ id }: SectionProps) {
  const [first, second] = personas.heading;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative isolate overflow-hidden bg-haldi lg:min-h-[max(calc(var(--u)*912),46rem)]"
    >
      <h2 id={`${id}-title`} className="sr-only">
        {first} {second}
      </h2>

      <div className="relative bg-coriander px-6 pt-14 pb-60 md:px-10 md:pb-72 lg:absolute lg:inset-y-0 lg:left-0 lg:w-1/2 lg:p-0">
        <p
          aria-hidden
          className="mb-4 type-h1 text-cream lg:absolute lg:top-[calc(var(--u)*64)] lg:right-[calc(var(--u)*20)] lg:mb-0 lg:whitespace-nowrap"
        >
          {first}
        </p>
        <div className="lg:absolute lg:top-[calc(var(--u)*484)] lg:right-[calc(var(--u)*352)]">
          <PersonaList {...personas.fitness} tone="fitness" />
        </div>
      </div>

      <div className="relative px-6 pt-60 pb-16 md:px-10 md:pt-72 lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 lg:p-0">
        {/* The bowl sits on the seam: left/right on desktop, top/bottom on phones. */}
        <Image
          src={bowl}
          alt="Bowl of poha from above: peanuts, herbs and lemon on one half, sev and pomegranate on the other"
          sizes="(min-width: 64rem) 45vw, 440px"
          className="absolute top-0 left-1/2 z-10 h-auto w-90 max-w-none -translate-1/2 scroll-turn [--turn-base:90deg] max-lg:rotate-90 md:w-110 lg:top-[calc(var(--u)*540)] lg:left-0 lg:w-[calc(var(--u)*640)] lg:[--turn-base:0deg]"
        />
        <p
          aria-hidden
          className="mb-4 type-h1 text-coriander lg:absolute lg:top-[calc(var(--u)*64)] lg:left-[calc(var(--u)*24)] lg:mb-0 lg:whitespace-nowrap"
        >
          {second}
        </p>
        <div className="lg:absolute lg:top-[calc(var(--u)*484)] lg:left-[calc(var(--u)*352)]">
          <PersonaList {...personas.foodie} tone="foodie" />
        </div>
      </div>
    </section>
  );
}
