"use client";

import Image from "next/image";
import { useRef } from "react";

import plate from "@/assets/images/plate-top.webp";
import { cn } from "@/lib/cn";
import { useScrollMotion } from "@/lib/use-scroll-motion";

const PLATES = [0, 1, 2, 3];

/** Three plates slide in, then the free one drops onto the sun. Plays once. */
export function OfferPlates() {
  const root = useRef<HTMLDivElement>(null);

  useScrollMotion(root, "(min-width: 1px)", (gsap, element) => {
    // Arrived by a direct link, so the plates are already on screen: leave them be.
    if (element.getBoundingClientRect().top < window.innerHeight * 0.8) return;

    gsap
      .timeline({ scrollTrigger: { trigger: element, start: "top 80%", once: true } })
      .from("[data-plate='paid']", {
        xPercent: -80,
        autoAlpha: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
      })
      .from("[data-plate='free']", {
        yPercent: -60,
        autoAlpha: 0,
        duration: 0.4,
        ease: "power2.out",
      });
  });

  return (
    <div
      ref={root}
      role="img"
      aria-label="Four plates of poha. The fourth is free."
      className="isolate mt-4 grid grid-cols-2 gap-x-2 md:grid-cols-4 lg:mt-[calc(var(--u)*66)] lg:-ml-4 lg:grid-cols-[repeat(4,calc(var(--u)*184))] lg:gap-0"
    >
      {PLATES.map((index) => {
        const free = index === PLATES.length - 1;
        return (
          <div key={index} className="relative aspect-square">
            {free && (
              <div className="absolute top-1/2 left-1/2 -z-10 size-[112%] -translate-1/2 rounded-full bg-haldi lg:size-[calc(var(--u)*280)]" />
            )}
            <div data-plate={free ? "free" : "paid"} className="absolute inset-0">
              <Image
                src={plate}
                alt=""
                sizes="(min-width: 64rem) 248px, (min-width: 48rem) 25vw, 50vw"
                className={cn(
                  "absolute top-1/2 left-1/2 h-auto w-[108%] max-w-none -translate-1/2",
                  "lg:w-[calc(var(--u)*248)]",
                )}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
