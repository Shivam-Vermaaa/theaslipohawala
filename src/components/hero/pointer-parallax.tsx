"use client";

import { type ReactNode, useEffect, useRef } from "react";

/**
 * Writes the pointer position to CSS variables (-1 to 1). The movement itself is CSS,
 * so React never re-renders. Skipped for touch screens and reduced motion.
 */
export function PointerParallax({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!element || !allowed.matches) return;

    let frame = 0;
    function onMove(event: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element?.style.setProperty("--px", String((event.clientX / window.innerWidth) * 2 - 1));
        element?.style.setProperty("--py", String((event.clientY / window.innerHeight) * 2 - 1));
      });
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
