import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";

import coriander from "@/assets/images/garnish-coriander.webp";
import flake from "@/assets/images/garnish-flake.webp";
import lemon from "@/assets/images/garnish-lemon.webp";
import peanut from "@/assets/images/garnish-peanut.webp";
import pomegranate from "@/assets/images/garnish-pomegranate.webp";
import bowl from "@/assets/images/hero-bowl.webp";
import steam from "@/assets/images/steam.webp";
import { ContactButton } from "@/components/ui/contact-button";
import { hero } from "@/data/content";
import { cn } from "@/lib/cn";

import styles from "./hero.module.css";
import { LiveStatus } from "./live-status";
import { PointerParallax } from "./pointer-parallax";

interface Garnish {
  image: StaticImageData;
  x: number;
  y: number;
  size: number;
  /** How far it follows the pointer, in pixels. Nearer pieces move more. */
  depth: number;
  turn?: string;
  drift: string;
  wait: string;
}

const garnishes: Garnish[] = [
  { image: pomegranate, x: 905, y: 120, size: 84, depth: 10, drift: "-8px", wait: "-1s" },
  {
    image: peanut,
    x: 330,
    y: 520,
    size: 96,
    depth: 26,
    turn: "12deg",
    drift: "-12px",
    wait: "-3s",
  },
  { image: coriander, x: 1262, y: 226, size: 110, depth: 16, drift: "-10px", wait: "-2s" },
  { image: lemon, x: 1310, y: 404, size: 150, depth: 30, drift: "-6px", wait: "-4s" },
  { image: flake, x: 120, y: 470, size: 90, depth: 12, turn: "-20deg", drift: "-9px", wait: "-5s" },
];

export function Hero() {
  const { lead, giant, tail } = hero.headline;

  return (
    <section aria-labelledby="hero-title" className={styles.hero}>
      <div aria-hidden className={styles.sun} />

      <div className={styles.stage}>
        <LiveStatus className="absolute top-3 left-4 z-10 min-[24rem]:left-6 md:-top-11 md:left-10 xl:top-[calc(var(--u)*48)] xl:right-[calc(var(--u)*64)] xl:left-auto" />

        <h1 id="hero-title" className="font-display font-extrabold text-coriander">
          <span className={styles.lead}>{lead} </span>
          <span className={styles.giant}>{giant} </span>
          <span className="sr-only">{tail}</span>
        </h1>

        <PointerParallax className={styles.art}>
          <Image
            src={steam}
            alt=""
            sizes="(min-width: 48rem) 440px, 49vw"
            className={cn(styles.steam, "animate-steam")}
          />
          <Image
            src={bowl}
            alt="Terracotta bowl heaped with Indori poha, sev, peanuts, pomegranate and lemon"
            preload
            fetchPriority="high"
            sizes="(min-width: 100rem) 1067px, (min-width: 48rem) 67vw, 149vw"
            className={styles.bowl}
          />
          {garnishes.map(({ image, x, y, size, depth, turn, drift, wait }) => (
            <Image
              key={image.src}
              src={image}
              alt=""
              sizes="150px"
              className={styles.garnish}
              style={
                {
                  "--x": x,
                  "--y": y,
                  "--size": size,
                  "--depth": depth,
                  "--turn": turn,
                  "--drift": drift,
                  "--wait": wait,
                } as CSSProperties
              }
            />
          ))}
        </PointerParallax>

        <div className={styles.copy}>
          {/* Read out as part of the heading above. */}
          <p
            aria-hidden
            className="hidden type-h3 text-coriander xl:absolute xl:top-[calc(var(--u)*620)] xl:left-[calc(var(--u)*64)] xl:block xl:w-[calc(var(--u)*300)] xl:max-[90rem]:text-[1.75rem]"
          >
            {tail}
          </p>
          <div className="hidden flex-col items-start gap-6 xl:absolute xl:right-[calc(var(--u)*64)] xl:bottom-[calc(var(--u)*126)] xl:flex xl:w-[calc(var(--u)*280)]">
            <p className="type-body xl:max-[90rem]:text-base">{hero.subheadline}</p>
            <ContactButton action="maps" label="Get Directions" fallbackHref="/#visit" />
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-2 px-6 pb-6 md:grid md:grid-cols-2 md:gap-8 md:bg-haldi md:px-10 md:py-8 xl:hidden">
        <p aria-hidden className="type-h3 text-coriander">
          {tail}
        </p>
        <div className="flex flex-col items-start gap-4">
          <p className="type-body">{hero.subheadline}</p>
          {/* Smaller screens have this button in the action bar. */}
          <ContactButton
            action="maps"
            label="Get Directions"
            fallbackHref="/#visit"
            className="max-lg:hidden"
          />
        </div>
      </div>

      <ul className="relative z-10 flex flex-col items-center justify-center gap-2 bg-tadka px-6 py-6 text-center type-label text-cream xl:absolute xl:inset-x-0 xl:bottom-0 xl:min-h-16 xl:flex-row xl:gap-6 xl:py-3">
        {hero.offers.map((offer, index) => (
          <li key={offer} className="flex gap-2 xl:gap-6">
            {index > 0 && <span aria-hidden>+</span>}
            {offer}
          </li>
        ))}
      </ul>
    </section>
  );
}
