/** Marketing copy, kept apart from layout so it can change without touching components. */

export const navigation = [
  { label: "3D Menu", section: "/#menu", page: "/menu" },
  { label: "Fitness Fuel", section: "/#fitness-fuel", page: "/fitness-fuel" },
  { label: "Combos & Offers", section: "/#offers", page: "/offers" },
  { label: "Park Location", section: "/#visit", page: "/visit-us" },
] as const;

export const hero = {
  headline: {
    lead: "Steaming Desi Ghee",
    giant: "Poha.",
    tail: "Built for Morning Joggers & True Taste Lovers.",
  },
  subheadline:
    "Right in front of the park in Kanpur—100% pure desi ghee, zero refined oil, live tadka, and plates starting at ₹30.",
  offers: ["FREE Gajar Ka Halwa Tasting with Every Poha Plate", "Buy 3 Get 1 Free"],
} as const;

export const personas = {
  heading: ["Two Vibes,", "One Bowl"],
  fitness: {
    title: "For Fitness Freaks & Park Regulars",
    points: [
      "Clean Complex Carbs",
      "Zero Seed Oils",
      "Gut-Friendly Kadhi & Sambhar",
      "Instant Post-Run Energy",
      "Light on the Stomach, Never Bloating.",
    ],
  },
  foodie: {
    title: "For Asli Foodies",
    points: [
      "Authentic Indori Recipe",
      "Shuddh Desi Ghee Tadka",
      "Piping Hot Live Counter",
      "Unbeatable ₹30–₹45 Pricing",
      "Park-Side Morning Atmosphere.",
    ],
  },
} as const;

export const menuHeadings = {
  swad: "Asli Indori Swad, Live Tadka.",
  fitness: "Post-Workout Fuel, Not Junk.",
} as const;

export const offers = {
  group: {
    title: "Group / Walking Club Offer",
    text: "Morning walking groups, yoga batches, jogging buddies, and college friend circles.",
  },
  opening: {
    label: "Opening Special",
    title: "Free Gajar Ka Halwa Tasting with Every Poha Plate!",
  },
  addOns: {
    title: "Custom Fitness Add-Ons",
    items: [
      "Extra Roasted Peanuts",
      "Fresh Sprouts/Kala Chana",
      "Extra Lemon & Onion",
      "Controlled Ghee / Zero-Sev Prep",
    ],
  },
} as const;

export const story = {
  heading: "Why Poha + Pure Desi Ghee?",
  steamed: "Retains natural lightness so you feel energized, never sluggish.",
  ghee: "Only 100% Shuddh Desi Ghee—no reused street oil or inflammatory seed oils.",
  tadka: "Prepared fresh right in front of your eyes from 7:00 AM to 9:00 PM.",
} as const;

export const macros = {
  heading: "Balanced Morning Macros",
  result: "for better iron absorption.",
} as const;

export const visit = {
  heading: "Located right in front of the park gate in Kanpur",
  text: "Step out of your morning walk straight to a hot plate.",
} as const;

export const faqs = [
  {
    question: "What is The Asli Poha Wala?",
    answer:
      "The Asli Poha Wala is a pure veg poha outlet in Kanpur, right in front of the park gate. We serve Indori, kadhi, sambhar and cheese corn poha made with 100% pure desi ghee, with plates starting at ₹30.",
  },
  { question: "What are your timings?", answer: "Open Daily: 7:00 AM – 9:00 PM" },
  { question: "Is everything pure veg?", answer: "Yes. All 5 dishes on the menu are vegetarian." },
  {
    question: "Is it really pure desi ghee?",
    answer: "Only 100% Shuddh Desi Ghee—no reused street oil or inflammatory seed oils.",
  },
  {
    question: "Can I customise my plate for fitness?",
    answer:
      "Yes. Extra Roasted Peanuts, Fresh Sprouts/Kala Chana, Extra Lemon & Onion, Controlled Ghee / Zero-Sev Prep.",
  },
  {
    question: "Do you take bulk or group orders?",
    answer: "Yes. Use WhatsApp Group Order. BUY 3, GET 1 FREE!",
  },
  {
    question: "Where exactly are you in Kanpur?",
    answer: "Right in front of the park gate in Kanpur.",
  },
] as const;
