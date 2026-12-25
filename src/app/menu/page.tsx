import type { Metadata } from "next";

import { MenuSection } from "@/components/menu/menu-section";
import { Offers } from "@/components/sections/offers";
import { JsonLd } from "@/components/seo/json-ld";
import { menuSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Menu: Indori, Kadhi and Sambhar Poha in Kanpur",
  description:
    "Shuddh Desi Ghee Indori Poha ₹30, Asli Kanpuri Tadka Kadhi Poha ₹35, South Style Sambhar Gravy Poha ₹35, Cheese Corn Special Veg Poha ₹45 and Gajar Halwa ₹25.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <MenuSection id="menu-page" headingLevel="h1" />
      <Offers id="menu-page-offers" />
      <JsonLd data={menuSchema()} />
    </>
  );
}
