import type { Metadata } from "next";

import { Offers } from "@/components/sections/offers";
import { VisitSection } from "@/components/visit/visit-section";

export const metadata: Metadata = {
  title: "Offers: Buy 3 Get 1 Free",
  description:
    "Buy 3 Get 1 Free, plus FREE Gajar Ka Halwa Tasting with Every Poha Plate. For walking groups, yoga batches and college friends in Kanpur.",
  alternates: { canonical: "/offers" },
};

export default function OffersPage() {
  return (
    <>
      <Offers id="offers-page" headingLevel="h1" />
      <VisitSection id="offers-page-visit" formId="offers-page-pre-order" />
    </>
  );
}
