"use client";

import { type ReactNode, useRef } from "react";

import { useScrollMotion } from "@/lib/use-scroll-motion";

interface StoryMotionProps {
  children: ReactNode;
  className: string;
  id: string;
}

/**
 * Drives the live tadka story from the scroll position. The stages are rendered on the
 * server; this only adds the movement, on large screens without reduced motion.
 */
export function StoryMotion({ children, className, id }: StoryMotionProps) {
  const root = useRef<HTMLElement>(null);

  useScrollMotion(root, "(min-width: 64rem)", (gsap, section) => {
    section.dataset.motion = "on";

    // The timeline is 1 long, so the positions below read as "share of the story".
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
        },
      })
      .to("[data-story='sky']", { backgroundColor: "#ffd75e", duration: 0.25 }, 0.12)
      .to("[data-story='sun']", { backgroundColor: "#f4b400", duration: 0.25 }, 0.12)
      .to("[data-story='sun']", { scale: 1.3, yPercent: -28, duration: 0.42 }, 0.05)
      .to("[data-story='ghee']", { autoAlpha: 1, duration: 0.1 }, 0.24)
      .set("[data-story='steamed']", { autoAlpha: 0 }, 0.34)
      .to("[data-story='sun']", { scale: 3.6, duration: 0.28 }, 0.56)
      .to("[data-story='sky']", { backgroundColor: "#f4b400", duration: 0.2 }, 0.64)
      .to("[data-story='tadka']", { autoAlpha: 1, duration: 0.1 }, 0.7)
      .to("[data-story='ghee']", { autoAlpha: 0, duration: 0.04 }, 0.8)
      .set({}, {}, 1);

    return () => {
      delete section.dataset.motion;
    };
  });

  return (
    <section ref={root} id={id} aria-labelledby={`${id}-title`} className={className}>
      {children}
    </section>
  );
}
