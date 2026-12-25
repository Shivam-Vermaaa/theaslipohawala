import type { Metadata } from "next";

import { Faq } from "@/components/sections/faq";
import { JsonLd } from "@/components/seo/json-ld";
import { VisitSection } from "@/components/visit/visit-section";
import { faqSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Visit Us: In Front of the Park Gate, Kanpur",
  description:
    "Located right in front of the park gate in Kanpur. Open Daily: 7:00 AM – 9:00 PM. Step out of your morning walk straight to a hot plate.",
  alternates: { canonical: "/visit-us" },
};

export default function VisitUsPage() {
  return (
    <>
      <VisitSection id="visit-page" formId="visit-page-pre-order" headingLevel="h1" />
      <Faq id="visit-page-faq" />
      <JsonLd data={faqSchema()} />
    </>
  );
}
