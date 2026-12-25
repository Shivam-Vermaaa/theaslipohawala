import { faqs, hero } from "@/data/content";
import { dishes } from "@/data/menu";
import { shop, SITE_URL } from "@/data/shop";

const RESTAURANT_ID = `${SITE_URL}/#restaurant`;
const EVERY_DAY = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const clockTime = (hour: number) => `${String(hour).padStart(2, "0")}:00`;

/** Home page only. Google reads the site name shown above a search result from here. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: shop.name,
    alternateName: shop.otherNames,
    url: `${SITE_URL}/`,
    inLanguage: "en-IN",
    publisher: { "@id": RESTAURANT_ID },
  };
}

/** Only states what is known: contact details are left out until they are set. */
export function restaurantSchema() {
  const [latitude, longitude] = shop.coordinates?.split(",").map(Number) ?? [];

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": RESTAURANT_ID,
    name: shop.name,
    alternateName: shop.otherNames,
    description: hero.subheadline,
    slogan: shop.tagline,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/opengraph-image.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: shop.city,
      addressRegion: shop.region,
      addressCountry: shop.country,
      ...(shop.streetAddress && { streetAddress: shop.streetAddress }),
      ...(shop.postalCode && { postalCode: shop.postalCode }),
    },
    ...(shop.coordinates && { geo: { "@type": "GeoCoordinates", latitude, longitude } }),
    ...(shop.phone && { telephone: shop.phone }),
    ...(shop.mapsUrl && { hasMap: shop.mapsUrl }),
    ...(shop.profileUrls && { sameAs: shop.profileUrls }),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: EVERY_DAY,
      opens: clockTime(shop.opensAt),
      closes: clockTime(shop.closesAt),
    },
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
      image: `${SITE_URL}${dish.image.src}`,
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
