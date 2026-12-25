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

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_PHONE_NUMBER`
- `NEXT_PUBLIC_MAPS_URL`
- `NEXT_PUBLIC_MAPS_EMBED_URL` (optional, adds a map that loads on click)
- `NEXT_PUBLIC_STREET_ADDRESS`

Until a contact detail is set, its button is disabled or leads to the pre-order form. A value in
the wrong format stops the build. These values are built into the pages, so rebuild after a change.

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
- The pre-order form checks the details in the browser. It does not send, store or charge anything.
- `src/lib/analytics.ts` pushes events to `window.dataLayer` if you add a tag manager. Until then
  nothing is collected.
