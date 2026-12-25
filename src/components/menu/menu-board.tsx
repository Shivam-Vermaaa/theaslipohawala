"use client";

import Link from "next/link";
import { useState } from "react";

import { buttonStyles } from "@/components/ui/button-styles";
import { hero, menuHeadings, offers } from "@/data/content";
import { filterDishes, type MenuFilter, menuFilters } from "@/data/menu";
import { cn } from "@/lib/cn";

import { DishCard, type DishCardVariant } from "./dish-card";
import { useMenuMode } from "./menu-mode";
import { ModeToggle } from "./mode-toggle";

/** Placement on the 12-column grid when every dish is shown. */
const showcase: { variant: DishCardVariant; span: string }[] = [
  { variant: "feature", span: "lg:col-span-7" },
  { variant: "tall", span: "lg:col-span-5" },
  { variant: "compact", span: "lg:col-span-4" },
  { variant: "compact", span: "lg:col-span-4" },
  { variant: "compact", span: "lg:col-span-4" },
];

const callouts = [
  { label: "Desi Ghee", position: "top-[1%] left-[60%]" },
  { label: "Roasted Peanuts", position: "top-[54%] left-[40%]" },
  { label: "Fresh Lemon", position: "top-[53%] left-[83%]" },
  { label: "Fluffy Poha", position: "top-[68%] left-[62%]" },
];

function Callouts() {
  return (
    <ul aria-hidden className="hidden xl:block">
      {callouts.map(({ label, position }) => (
        <li
          key={label}
          className={cn(
            "absolute flex items-center gap-2 rounded-full bg-cream px-4 py-2 type-caption whitespace-nowrap text-coriander",
            position,
          )}
        >
          <span className="size-2 rounded-full bg-tadka" />
          {label}
        </li>
      ))}
    </ul>
  );
}

export function MenuBoard({ headingLevel: Heading }: { headingLevel: "h1" | "h2" }) {
  const { mode } = useMenuMode();
  const [filter, setFilter] = useState<MenuFilter>("all");
  const visible = filterDishes(filter);
  const cardHeading = Heading === "h1" ? "h2" : "h3";

  return (
    <div className="mx-auto max-w-400">
      <div className="shell flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <Heading className="type-h2 text-coriander xl:w-[calc(var(--u)*584)] xl:shrink-0">
          {menuHeadings[mode]}
        </Heading>
        <div className="flex min-w-0 flex-col gap-4 xl:items-end xl:gap-6">
          <ModeToggle swadLabel="Swad Mode" className="hidden md:flex" />
          <div
            role="group"
            aria-label="Filter the menu"
            className="-mx-6 flex [scrollbar-width:none] gap-2 overflow-x-auto px-6 py-1.5 md:mx-0 md:flex-wrap md:px-0 xl:justify-end"
          >
            {menuFilters.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={cn(
                  "min-h-11 shrink-0 rounded-full border px-4 py-2 type-label transition-colors duration-200 lg:min-h-10",
                  filter === id
                    ? "border-coriander bg-coriander text-cream"
                    : "border-field text-coriander hover:border-coriander hover:bg-warm",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {filter === "combos" ? "Showing combos" : `Showing ${visible.length} dishes`}
      </p>

      {filter === "combos" ? (
        <div className="shell mt-8 lg:mt-14">
          <div className="flex flex-col items-start gap-6 rounded-card bg-tadka p-6 text-cream on-dark lg:p-10">
            <ul className="flex flex-col gap-4">
              {hero.offers.map((offer) => (
                <li key={offer} className="type-h2">
                  {offer}
                </li>
              ))}
            </ul>
            <p className="type-lead">{offers.group.text}</p>
            <Link href="/#offers" className={buttonStyles("haldi")}>
              Combos & Offers
            </Link>
          </div>
        </div>
      ) : (
        <ul
          className={cn(
            "mt-6 flex snap-x snap-mandatory scroll-px-6 [scrollbar-width:none] gap-4 overflow-x-auto px-6 pt-2 pb-4",
            "md:grid md:snap-none md:grid-cols-2 md:gap-6 md:overflow-visible md:px-10",
            "lg:mt-14 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-12 lg:px-[calc(var(--u)*64)]",
          )}
        >
          {visible.map((dish, index) => {
            const placement = filter === "all" ? showcase[index] : undefined;
            const variant = placement?.variant ?? "compact";
            return (
              <li
                key={dish.id}
                className={cn(
                  "w-76 shrink-0 snap-start md:w-auto md:max-lg:last:odd:col-span-2",
                  placement?.span ?? "lg:col-span-4",
                )}
              >
                <DishCard
                  dish={dish}
                  index={index}
                  variant={variant}
                  headingLevel={cardHeading}
                  callouts={variant === "feature" ? <Callouts /> : undefined}
                />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
