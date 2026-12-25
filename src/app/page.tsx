import type { Metadata } from "next";

import { Hero } from "@/components/hero/hero";
import { MenuSection } from "@/components/menu/menu-section";
import { Faq } from "@/components/sections/faq";
import { MorningMacros } from "@/components/sections/morning-macros";
import { Offers } from "@/components/sections/offers";
import { Personas } from "@/components/sections/personas";
import { JsonLd } from "@/components/seo/json-ld";
import { TadkaStory } from "@/components/story/tadka-story";
import { VisitSection } from "@/components/visit/visit-section";
import { faqSchema, menuSchema, websiteSchema } from "@/lib/structured-data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <Personas id="fitness-fuel" />
      <MenuSection id="menu" />
      <Offers id="offers" />
      <TadkaStory id="story" />
      <MorningMacros id="macros" />
      <VisitSection id="visit" formId="pre-order" />
      <Faq id="faq" />
      <JsonLd data={websiteSchema()} />
      <JsonLd data={menuSchema()} />
      <JsonLd data={faqSchema()} />
    </>
  );
}
