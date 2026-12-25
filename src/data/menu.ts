import type { StaticImageData } from "next/image";

import cheeseCorn from "@/assets/images/dish-cheese-corn.webp";
import gajarHalwa from "@/assets/images/dish-gajar-halwa.webp";
import indori from "@/assets/images/dish-indori.webp";
import kadhi from "@/assets/images/dish-kadhi.webp";
import sambhar from "@/assets/images/dish-sambhar.webp";

export type MenuMode = "swad" | "fitness";
export type DishCategory = "fitness" | "gravy" | "sweet";
export type DishTone = "haldi" | "coriander" | "warm" | "light";

export interface Dish {
  id: string;
  name: string;
  /** Full plate, in rupees. */
  price: number;
  swad: string;
  fitness: { title: string; text: string };
  categories: readonly DishCategory[];
  tone: DishTone;
  image: StaticImageData;
  alt: string;
}

export const dishes: readonly Dish[] = [
  {
    id: "indori",
    name: "Shuddh Desi Ghee Indori Poha",
    price: 30,
    swad: "Authentic fluffy Indori poha finished with pure desi ghee tadka, crunchy peanuts, fresh pomegranate, lemon, and crisp sev.",
    fitness: {
      title: "Clean Pre/Post-Workout Fuel:",
      text: "Light, iron-rich steamed carbs + healthy desi ghee fats + roasted peanut protein. Ask for Less Sev / Extra Peanuts.",
    },
    categories: ["fitness"],
    tone: "haldi",
    image: indori,
    alt: "Clay bowl of yellow poha topped with sev, peanuts, pomegranate and lemon",
  },
  {
    id: "kadhi",
    name: "Asli Kanpuri Tadka Kadhi Poha",
    price: 35,
    swad: "Kanpur's iconic comfort bowl—steaming poha drenched in tangy, spiced besan kadhi with live smoky tadka.",
    fitness: {
      title: "Gut-Friendly Probiotic Bowl:",
      text: "Yogurt-based kadhi supports gut digestion paired with steady-release carbs for morning walkers.",
    },
    categories: ["fitness", "gravy"],
    tone: "coriander",
    image: kadhi,
    alt: "Clay bowl of poha covered in yellow kadhi with red chillies and curry leaves",
  },
  {
    id: "sambhar",
    name: "South Style Sambhar Gravy Poha",
    price: 35,
    swad: "Aromatic lentil-and-veggie sambhar poured hot over soft poha for a bold, warming spice kick.",
    fitness: {
      title: "High-Fiber Plant Protein Boost:",
      text: "Dal-rich sambhar adds extra plant protein, electrolytes, and fiber—ideal post-run recovery meal.",
    },
    categories: ["fitness", "gravy"],
    tone: "warm",
    image: sambhar,
    alt: "Clay bowl of poha in orange sambhar with vegetables and curry leaves",
  },
  {
    id: "cheese-corn",
    name: "Cheese Corn Special Veg Poha",
    price: 45,
    swad: "Loaded with sweet golden corn, fresh chopped veggies, and melted cheese for rich, creamy indulgence.",
    fitness: {
      title: "High-Energy Bulk & Cheat-Clean Option:",
      text: "Extra calcium, veggie micronutrients, and calorie-dense energy for heavy lifters or active students.",
    },
    categories: [],
    tone: "light",
    image: cheeseCorn,
    alt: "Clay bowl of poha with golden corn, chopped capsicum and grated cheese",
  },
  {
    id: "gajar-halwa",
    name: "Shuddh Desi Ghee Gajar Halwa (50g)",
    price: 25,
    swad: "Slow-cooked seasonal carrots in pure desi ghee topped with crunchy nuts—warm, rich, and nostalgic.",
    fitness: {
      title: "Portion-Controlled Natural Sweet:",
      text: "Smart 50g serving packed with carrot beta-carotene and pure ghee—zero artificial syrups.",
    },
    categories: ["sweet"],
    tone: "warm",
    image: gajarHalwa,
    alt: "Brass bowl of orange gajar halwa topped with cashews",
  },
];

export const menuFilters = [
  { id: "all", label: "All Specialities" },
  { id: "fitness", label: "Fitness Picks" },
  { id: "gravy", label: "Gravy Specials" },
  { id: "sweet", label: "Sweet Finish" },
  { id: "combos", label: "Combos" },
] as const;

export type MenuFilter = (typeof menuFilters)[number]["id"];

export function filterDishes(filter: MenuFilter): readonly Dish[] {
  if (filter === "all") return dishes;
  if (filter === "combos") return [];
  return dishes.filter((dish) => dish.categories.includes(filter));
}

export const formatPrice = (rupees: number) => `₹${rupees}`;
