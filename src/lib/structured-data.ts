import { faqs, hero } from "@/data/content";
import { dishes } from "@/data/menu";
import { shop, SITE_URL } from "@/data/shop";

const RESTAURANT_ID = `${SITE_URL}/#restaurant`;

/** Only states what is known: contact details are left out until they are set. */
export function restaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": RESTAURANT_ID,
    name: shop.name,
    slogan: shop.tagline,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/opengraph-image.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: shop.city,
      addressCountry: shop.country,
      ...(shop.streetAddress && { streetAddress: shop.streetAddress }),
    },
    ...(shop.phone && { telephone: shop.phone }),
    ...(shop.mapsUrl && { hasMap: shop.mapsUrl }),
    openingHours: "Mo-Su 07:00-21:00",
    priceRange: "₹",
    servesCuisine: ["Indori", "Indian street food"],
    menu: `${SITE_URL}/menu`,
    makesOffer: hero.offers.map((name) => ({ "@type": "Offer", name })),
  };
}

export function menuSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${shop.name} menu`,
    url: `${SITE_URL}/menu`,
    hasMenuItem: dishes.map((dish) => ({
      "@type": "MenuItem",
      name: dish.name,
      description: dish.swad,
      suitableForDiet: "https://schema.org/VegetarianDiet",
      offers: { "@type": "Offer", price: dish.price, priceCurrency: "INR" },
    })),
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
