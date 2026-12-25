"use client";

import Image from "next/image";
import { type CSSProperties, type PointerEvent, type ReactNode, useState } from "react";

import { ContactButton } from "@/components/ui/contact-button";
import { type Dish, type DishTone, formatPrice, type MenuMode } from "@/data/menu";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

import styles from "./dish-card.module.css";
import { useMenuMode } from "./menu-mode";

export type DishCardVariant = "feature" | "tall" | "compact";

const MAX_TILT = 6;
/** Shared by both sides, so the browser downloads each dish once. */
const DISH_SIZES = "(min-width: 64rem) 40vw, 320px";

const tones: Record<DishTone, { surface: string; title: string; text: string; price: string }> = {
  haldi: {
    surface: "bg-haldi",
    title: "text-coriander",
    text: "text-ink",
    price: "text-coriander",
  },
  coriander: {
    surface: "bg-coriander on-dark",
    title: "text-cream",
    text: "text-cream",
    price: "text-haldi",
  },
  warm: { surface: "bg-warm", title: "text-coriander", text: "text-ink", price: "text-coriander" },
  light: {
    surface: "bg-haldi-light",
    title: "text-coriander",
    text: "text-ink",
    price: "text-coriander",
  },
};

/* Sizes from the Figma cards. On phones every card uses the same swipe layout. */
const layouts: Record<
  DishCardVariant,
  { card: string; front: string; frontDish: string; back: string; backDish: string; price: string }
> = {
  feature: {
    card: "lg:min-h-[calc(var(--u)*592)]",
    front: "lg:h-[calc(var(--u)*392)]",
    frontDish:
      "lg:top-[calc(var(--u)*-24)] lg:right-[calc(var(--u)*-80)] lg:w-[calc(var(--u)*560)]",
    back: "lg:h-[calc(var(--u)*326)]",
    backDish: "lg:top-[calc(var(--u)*-32)] lg:right-[calc(var(--u)*-8)] lg:w-[calc(var(--u)*460)]",
    price: "lg:text-[calc(var(--u)*160)] lg:top-[calc(var(--u)*24)]",
  },
  tall: {
    card: "lg:min-h-[calc(var(--u)*592)]",
    front: "lg:h-[calc(var(--u)*428)]",
    frontDish: "lg:top-[calc(var(--u)*-8)] lg:right-[calc(var(--u)*8)] lg:w-[calc(var(--u)*440)]",
    back: "lg:h-[calc(var(--u)*300)]",
    backDish: "lg:top-[calc(var(--u)*-16)] lg:right-[calc(var(--u)*-28)] lg:w-[calc(var(--u)*360)]",
    price: "lg:text-[calc(var(--u)*104)]",
  },
  compact: {
    card: "lg:min-h-[calc(var(--u)*464)]",
    front: "lg:h-[calc(var(--u)*262)]",
    frontDish:
      "lg:top-[calc(var(--u)*-32)] lg:right-[calc(var(--u)*-32)] lg:w-[calc(var(--u)*288)]",
    back: "lg:h-[calc(var(--u)*156)]",
    backDish: "lg:top-[calc(var(--u)*-40)] lg:right-[calc(var(--u)*-24)] lg:w-[calc(var(--u)*224)]",
    price: "lg:text-[calc(var(--u)*80)] lg:top-[calc(var(--u)*24)]",
  },
};

interface DishCardProps {
  dish: Dish;
  index: number;
  variant: DishCardVariant;
  headingLevel: "h2" | "h3";
  /** Extra layers over the dish on the taste side, such as ingredient labels. */
  callouts?: ReactNode;
}

export function DishCard({ dish, index, variant, headingLevel: Heading, callouts }: DishCardProps) {
  const { mode } = useMenuMode();
  // A card can be turned over by hand. The choice lasts until the menu view changes.
  const [turned, setTurned] = useState<{ during: MenuMode; view: MenuMode } | null>(null);
  const turnedByHand = turned?.during === mode;
  const view = turnedByHand ? turned.view : mode;
  const isFitness = view === "fitness";
  const tone = tones[dish.tone];
  const layout = layouts[variant];

  function flip() {
    const next: MenuMode = isFitness ? "swad" : "fitness";
    setTurned({ during: mode, view: next });
    track("3d_card_flip", { dish: dish.id, view: next });
  }

  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    card.style.setProperty("--tilt-y", `${(x * MAX_TILT * 2).toFixed(2)}deg`);
    card.style.setProperty("--tilt-x", `${(-y * MAX_TILT * 2).toFixed(2)}deg`);
  }

  function settle(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  }

  const face = cn(
    styles.face,
    "flex flex-col rounded-card px-6 pb-6 lg:px-[calc(var(--u)*24)]",
    variant !== "compact" && "lg:px-[calc(var(--u)*32)] lg:pb-8",
    tone.surface,
  );
  const price = cn(
    "absolute top-3 left-0 font-display text-[5.5rem] leading-[0.9] font-extrabold tracking-[-0.025em] tabular-nums",
    layout.price,
    tone.price,
  );
  const picture =
    "absolute top-15 left-1/2 h-auto w-80 max-w-none -translate-x-1/2 lg:left-auto lg:translate-x-0";

  return (
    <article
      onPointerMove={tilt}
      onPointerLeave={settle}
      style={{ "--flip-delay": turnedByHand ? "0ms" : `${index * 60}ms` } as CSSProperties}
      className={cn(styles.scene, "relative h-full min-h-127", layout.card)}
    >
      <button
        type="button"
        onClick={flip}
        aria-label={`${dish.name}: show the ${isFitness ? "taste" : "fitness"} view`}
        className="absolute inset-0 rounded-card"
      />

      <div data-flipped={isFitness} className={cn(styles.flipper, "pointer-events-none")}>
        <div className={cn(face, styles.front)} inert={isFitness}>
          <div className={cn("relative h-76 shrink-0", layout.front)}>
            <p
              className={cn(
                price,
                variant === "tall" && "lg:top-auto lg:bottom-[calc(var(--u)*-4)]",
              )}
            >
              {formatPrice(dish.price)}
            </p>
            <Image
              src={dish.image}
              alt={dish.alt}
              sizes={DISH_SIZES}
              className={cn(styles.dish, picture, layout.frontDish)}
            />
            {callouts}
          </div>
          <div className="mt-auto flex flex-col gap-2 lg:max-w-[calc(var(--u)*472)]">
            <Heading className={cn("type-h3", tone.title)}>{dish.name}</Heading>
            <p className={cn("type-body", tone.text)}>{dish.swad}</p>
          </div>
        </div>

        <div className={cn(face, styles.back)} inert={!isFitness}>
          <div className={cn("relative h-34 shrink-0", layout.back)}>
            <p className={cn(price, "max-lg:text-[4.25rem]")}>{formatPrice(dish.price)}</p>
            <Image
              src={dish.image}
              alt=""
              sizes={DISH_SIZES}
              className={cn("absolute top-2 -right-6 h-auto w-40 max-w-none", layout.backDish)}
            />
          </div>
          <div className="mt-auto flex flex-col items-start gap-3 lg:max-w-[calc(var(--u)*520)]">
            <Heading className={cn("type-h3", tone.title)}>{dish.name}</Heading>
            <p className={cn("type-label", tone.title)}>{dish.fitness.title}</p>
            <p className={cn("type-body", tone.text)}>{dish.fitness.text}</p>
            <ContactButton
              action="whatsapp"
              label="Pre-Order on WhatsApp"
              message={`Pre-Order: ${dish.name}`}
              variant={dish.tone === "coriander" ? "haldi" : "primary"}
              fallbackHref="/#pre-order"
              className="pointer-events-auto mt-1"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
