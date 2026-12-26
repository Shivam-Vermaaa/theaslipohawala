import "./globals.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { SiteShell } from "@/components/layout/site-shell";
import { InstallCard } from "@/components/pwa/install-card";
import { JsonLd } from "@/components/seo/json-ld";
import { hero } from "@/data/content";
import { shop, SITE_URL } from "@/data/shop";
import { catchInstallEvent } from "@/lib/install";
import { restaurantSchema } from "@/lib/structured-data";

import { fontVariables } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${shop.name} | Desi Ghee Indori Poha in Kanpur`,
    template: `%s | ${shop.name}`,
  },
  description: hero.subheadline,
  applicationName: shop.name,
  openGraph: {
    type: "website",
    siteName: shop.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  // Proves to Google and Bing that the site is yours. Not needed if you verify through DNS.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#fffdf7",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={fontVariables}>
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: catchInstallEvent }} />
        <SiteShell>{children}</SiteShell>
        <InstallCard />
        <JsonLd data={restaurantSchema()} />
      </body>
    </html>
  );
}
