# The Asli Poha Wala

The website for The Asli Poha Wala, Kanpur. Built with Next.js 16 (App Router), React 19,
TypeScript and Tailwind CSS v4.

## Run it

Needs Node.js 20.19 or newer.

```bash
npm install
cp .env.example .env.local   # Windows PowerShell: Copy-Item .env.example .env.local
npm run dev                  # http://localhost:3000
```

| Command             | What it does                                             |
| ------------------- | -------------------------------------------------------- |
| `npm run build`     | Production build. Run `npm start` afterwards to serve it |
| `npm run lint`      | ESLint                                                   |
| `npm run typecheck` | TypeScript                                               |
| `npm test`          | Unit tests                                               |
| `npm run test:e2e`  | Browser and accessibility tests at 1440, 768 and 390 px  |
| `npm run format`    | Prettier                                                 |

Before the first `test:e2e`, run `npm run build` and `npx playwright install chromium`.

## Before launch

Fill in `.env.local` (and the same variables in your host's settings):

- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_PHONE_NUMBER`
- `NEXT_PUBLIC_WEB3FORMS_KEY` (emails pre-orders to the inbox the key was created for)
- `NEXT_PUBLIC_MAPS_URL`
- `NEXT_PUBLIC_MAPS_EMBED_URL` (optional, adds a map that loads on click)
- `NEXT_PUBLIC_STREET_ADDRESS`

Optional, for search engines: `NEXT_PUBLIC_POSTAL_CODE`, `NEXT_PUBLIC_COORDINATES`,
`NEXT_PUBLIC_PROFILE_URLS`, `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`.
`NEXT_PUBLIC_SITE_URL` is only needed if the site moves away from `https://theaslipohawala.in`.

Until a contact detail is set, its button is disabled or leads to the pre-order form. A value in
the wrong format stops the build. These values are built into the pages, so rebuild after a change.

## Search engines and AI bots

| Address        | Made by                      | What it is for                                     |
| -------------- | ---------------------------- | -------------------------------------------------- |
| `/robots.txt`  | `src/app/robots.ts`          | Which bots may read the site. All are welcome      |
| `/sitemap.xml` | `src/app/sitemap.ts`         | List of pages and dish photos for search engines   |
| `/llms.txt`    | `src/app/llms.txt/route.ts`  | The shop, menu and FAQ as plain text for AI agents |
| JSON-LD tags   | `src/lib/structured-data.ts` | Site name, restaurant, menu and FAQ for machines   |

They are all built from `src/data/`, so a changed price or timing reaches them on the next deploy.
After the first deploy, verify the domain in Google Search Console, submit `sitemap.xml` there, and
request indexing of the home page. `e2e/seo.spec.ts` fails if any of these stop pointing at the
live domain.

## Install as an app

Visitors can install the site (`src/app/manifest.ts`, icons in `public/icons/`). The install card
(`src/components/pwa/install-card.tsx`) appears when the browser says the site can be installed. On
iPhones it explains "Add to Home Screen" after 30 seconds. Once closed, it stays away for 30 days.

The service worker (`src/app/sw.js/route.ts`) stores nothing. It only shows an offline page when
there is no internet, so prices are never out of date.

## Where things are

```
src/
  app/            Routes, metadata, sitemap, robots, fonts and design tokens (globals.css)
  assets/         Fonts and images
  components/
    layout/       Header, footer, mobile menu, action bar
    hero/         First screen
    menu/         Swad / Fitness toggle, filters, flip cards
    story/        Live tadka scroll story
    visit/        Location and pre-order form
    sections/     Personas, offers, macros, FAQ
    pwa/          Install card
    ui/, seo/     Buttons, structured data
  data/           All copy, dishes, prices and shop details. Edit text here
  lib/            Logic with unit tests: opening hours, form checks, contact links
e2e/              Browser tests
```

## How it is built

- Pages are static server components. Only the parts that react to the visitor run in the browser.
- One Figma pixel is the CSS variable `--u`, so large compositions scale with the screen. Body text
  uses `rem` and follows the visitor's font size.
- GSAP is downloaded only when an animated section is near, and never with reduced motion on.
- The pre-order form checks the details in the browser, then emails the order to the shop through
  [Web3Forms](https://web3forms.com). Without `NEXT_PUBLIC_WEB3FORMS_KEY` it sends nothing. It never
  charges anything.
- The browser tests block Web3Forms, so they never email a real order. To test sending, build with
  any key in the right format in `.env.local`.
- `src/lib/analytics.ts` pushes events to `window.dataLayer` if you add a tag manager. Until then
  nothing is collected.
