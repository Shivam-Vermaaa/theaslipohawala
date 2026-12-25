import { type RefObject, useEffect, useEffectEvent } from "react";

type Gsap = typeof import("gsap").gsap;

/**
 * Loads GSAP only when the section is about to scroll into view, then runs `setup`
 * for as long as `query` matches. Everything `setup` creates is undone on unmount
 * or when the query stops matching. Nothing is downloaded with reduced motion on.
 */
export function useScrollMotion(
  root: RefObject<HTMLElement | null>,
  query: string,
  setup: (gsap: Gsap, root: HTMLElement) => void | (() => void),
): void {
  const onReady = useEffectEvent(setup);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const fullQuery = `${query} and (prefers-reduced-motion: no-preference)`;
    let media: gsap.MatchMedia | undefined;
    let cancelled = false;

    async function start(target: HTMLElement) {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      media = gsap.matchMedia(target);
      media.add(fullQuery, () => onReady(gsap, target));
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || !window.matchMedia(fullQuery).matches) return;
        observer.disconnect();
        void start(element);
      },
      { rootMargin: "150% 0px" },
    );
    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
      media?.revert();
    };
  }, [root, query]);
}
