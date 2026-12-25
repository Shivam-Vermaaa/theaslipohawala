import type { ReactNode } from "react";

import { MenuModeProvider } from "@/components/menu/menu-mode";

import { ActionBar } from "./action-bar";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** Lives in the root layout, so the header and footer stay mounted between pages. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MenuModeProvider>
      <a
        href="#main"
        className="fixed top-2 left-2 z-60 -translate-y-24 rounded-full bg-coriander px-6 py-3 type-label text-cream focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="scroll-mt-(--header-h) outline-none">
        {children}
      </main>
      <SiteFooter />
      <ActionBar />
    </MenuModeProvider>
  );
}
