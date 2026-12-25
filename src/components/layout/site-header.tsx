import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/images/logo.webp";
import { ModeToggle } from "@/components/menu/mode-toggle";
import { ContactButton } from "@/components/ui/contact-button";
import { navigation } from "@/data/content";
import { shop } from "@/data/shop";

import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 h-(--header-h) bg-cream short:static">
      <div className="shell flex h-full items-center gap-2 max-[24rem]:px-4 sm:gap-4 lg:gap-[calc(var(--u)*40)]">
        <Link href="/" className="shrink-0 rounded-full">
          <Image
            src={logo}
            alt={`${shop.name}, home`}
            sizes="72px"
            loading="eager"
            className="size-13 lg:size-18"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-5 xl:gap-8">
            {navigation.map(({ label, section }) => (
              <li key={section}>
                <Link
                  href={section}
                  className="inline-block py-2 type-label whitespace-nowrap text-coriander underline-offset-8 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          <ModeToggle size="compact" className="lg:hidden xl:flex" />
          <ContactButton
            action="whatsapp"
            label="Order on WhatsApp"
            fallbackHref="/#pre-order"
            className="max-lg:hidden"
          />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
