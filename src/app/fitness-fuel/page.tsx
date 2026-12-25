import type { Metadata } from "next";

import { MenuSection } from "@/components/menu/menu-section";
import { MorningMacros } from "@/components/sections/morning-macros";
import { TadkaStory } from "@/components/story/tadka-story";

export const metadata: Metadata = {
  title: "Fitness Fuel: Post-Workout Breakfast near the Park in Kanpur",
  description:
    "Post-Workout Fuel, Not Junk. Steamed poha, 100% pure desi ghee and zero refined oil, right in front of the park in Kanpur.",
  alternates: { canonical: "/fitness-fuel" },
};

export default function FitnessFuelPage() {
  return (
    <>
      <MenuSection id="fitness-page-menu" headingLevel="h1" />
      <MorningMacros id="fitness-page-macros" />
      <TadkaStory id="fitness-page-story" />
    </>
  );
}
