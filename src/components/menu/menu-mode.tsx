"use client";

import { usePathname } from "next/navigation";
import { createContext, type ReactNode, use, useState } from "react";

import type { MenuMode } from "@/data/menu";
import { track } from "@/lib/analytics";

interface MenuModeContextValue {
  mode: MenuMode;
  setMode: (mode: MenuMode) => void;
}

const FITNESS_PAGE = "/fitness-fuel";

const MenuModeContext = createContext<MenuModeContextValue | null>(null);

/**
 * Shares the Swad / Fitness choice between the header and the menu, and keeps it from page
 * to page. The fitness page opens in Fitness Mode, whatever was chosen elsewhere.
 */
export function MenuModeProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [choice, setChoice] = useState<{ mode: MenuMode; pathname: string } | null>(null);

  const mode =
    pathname === FITNESS_PAGE && choice?.pathname !== pathname
      ? "fitness"
      : (choice?.mode ?? "swad");

  function setMode(next: MenuMode) {
    if (next === mode) return;
    setChoice({ mode: next, pathname });
    track("fitness_mode_toggle", { mode: next });
  }

  return <MenuModeContext value={{ mode, setMode }}>{children}</MenuModeContext>;
}

export function useMenuMode(): MenuModeContextValue {
  const value = use(MenuModeContext);
  if (!value) throw new Error("useMenuMode must be used inside MenuModeProvider");
  return value;
}
