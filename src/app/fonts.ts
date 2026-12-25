import localFont from "next/font/local";

/*
 * Self-hosted, subset variable fonts (SIL Open Font License).
 * Next.js reads these options at build time, so they must be literals.
 * The rupee sign lives in a separate 1 KB file so the main files stay small.
 */

const bricolage = localFont({
  src: "../assets/fonts/bricolage-grotesque-latin.woff2",
  weight: "600 800",
  variable: "--font-bricolage",
  display: "swap",
});

const bricolageRupee = localFont({
  src: "../assets/fonts/bricolage-grotesque-rupee.woff2",
  weight: "600 800",
  variable: "--font-bricolage-rupee",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

const jakarta = localFont({
  src: "../assets/fonts/plus-jakarta-sans-latin.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
  display: "swap",
});

const jakartaRupee = localFont({
  src: "../assets/fonts/plus-jakarta-sans-rupee.woff2",
  weight: "200 800",
  variable: "--font-jakarta-rupee",
  display: "swap",
  adjustFontFallback: false,
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

/** Subset to the tagline only. Re-subset it if the Hindi copy changes. */
const devanagari = localFont({
  src: "../assets/fonts/noto-sans-devanagari-tagline.woff2",
  weight: "600",
  variable: "--font-devanagari",
  display: "swap",
  adjustFontFallback: false,
  preload: false,
});

export const fontVariables = [bricolage, bricolageRupee, jakarta, jakartaRupee, devanagari]
  .map((font) => font.variable)
  .join(" ");
