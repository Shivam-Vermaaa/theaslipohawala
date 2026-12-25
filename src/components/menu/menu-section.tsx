import type { SectionProps } from "@/components/ui/section";

import { MenuBoard } from "./menu-board";

export function MenuSection({ id, headingLevel = "h2" }: SectionProps) {
  return (
    <section
      id={id}
      aria-label="Menu"
      className="overflow-x-clip bg-cream py-16 lg:py-[calc(var(--u)*96)]"
    >
      <MenuBoard headingLevel={headingLevel} />
    </section>
  );
}
