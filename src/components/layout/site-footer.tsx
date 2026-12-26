import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/images/logo.webp";
import { navigation } from "@/data/content";
import { shop } from "@/data/shop";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-coriander text-cream on-dark">
      <div className="mx-auto max-w-400 lg:relative lg:min-h-[calc(var(--u)*800)]">
        <div className="relative z-10 shell pt-16 lg:pt-[calc(var(--u)*96)]">
          <p className="max-w-4xl type-h1 lg:max-w-[calc(var(--u)*1200)]">{shop.tagline}</p>
          <p
            lang="hi"
            className="mt-4 font-hindi text-[1.625rem] leading-snug font-semibold text-haldi lg:mt-[calc(var(--u)*120)] lg:text-[2.5rem]"
          >
            {shop.taglineHindi}
          </p>
          <nav aria-label="Footer" className="mt-6 lg:mt-[calc(var(--u)*56)]">
            <ul className="flex flex-col gap-x-8 gap-y-2 md:flex-row">
              {navigation.map(({ label, page }) => (
                <li key={page}>
                  <Link
                    href={page}
                    className="inline-block py-1.5 type-label underline-offset-8 hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-4 type-body lg:mt-6">Open Daily: {shop.hoursLabel}</p>
          <p className="mt-4 type-caption lg:mt-[calc(var(--u)*72)]">© 2026 {shop.name}</p>
          <p className="mt-1 type-caption lg:pb-10">
            Designed and built by{" "}
            <a
              href="https://shivam-vermaaa.github.io/"
              target="_blank"
              rel="noopener"
              className="underline underline-offset-4"
            >
              Shivam Verma
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>

        <div
          aria-hidden
          className="relative mx-auto mt-10 h-94 w-115 max-w-none max-md:left-1/2 max-md:-translate-x-1/2 lg:absolute lg:right-[calc(var(--u)*-20)] lg:bottom-0 lg:mt-0 lg:h-[calc(var(--u)*380)] lg:w-[calc(var(--u)*760)]"
        >
          <div className="absolute inset-x-0 top-0 aspect-square scroll-sink rounded-full bg-haldi" />
          <Image
            src={logo}
            alt=""
            sizes="(min-width: 64rem) 380px, 240px"
            className="absolute top-8 left-1/2 h-auto w-60 -translate-x-1/2 lg:top-[calc(var(--u)*30)] lg:w-[calc(var(--u)*330)]"
          />
        </div>
      </div>
    </footer>
  );
}
