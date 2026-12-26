import { shop } from "@/data/shop";

/** Must work without any other file, because there is no internet when it is shown. */
const offlinePage = `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>You are offline | ${shop.name}</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-content: center; gap: 1rem; padding: 1.5rem;
    box-sizing: border-box; text-align: center; background: #fffdf7; color: #1c241e;
    font: 500 1.125rem/1.5 system-ui, sans-serif; }
  h1 { margin: 0; color: #164a2c; font-size: 2.25rem; line-height: 1.1; }
  p { margin: 0; }
  a { color: #164a2c; }
  button { justify-self: center; border: 0; border-radius: 99px; padding: 1rem 1.5rem;
    background: #164a2c; color: #fffdf7; font: 700 1rem system-ui, sans-serif; cursor: pointer; }
</style>
</head>
<body>
<h1>You are offline</h1>
<p>Check your internet connection and try again.</p>
<p>${shop.name}, ${shop.city}. Open daily: ${shop.hoursLabel}</p>
${shop.phone ? `<p>You can still call us: <a href="tel:${shop.phone}">${shop.phone}</a></p>` : ""}
<button type="button" onclick="location.reload()">Try again</button>
</body>
</html>`;

/**
 * Stores nothing, so nobody sees an old menu or price: pages always come from the internet, and the
 * offline page is part of this file. When its text changes, browsers pick up the new file themselves.
 */
const serviceWorker = `
const offlinePage = ${JSON.stringify(offlinePage)};

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  // Lets the browser request the page while this worker is still starting.
  const preload = self.registration.navigationPreload;
  event.waitUntil(Promise.all([preload && preload.enable(), self.clients.claim()]));
});

async function openPage(event) {
  try {
    return (await event.preloadResponse) || (await fetch(event.request));
  } catch {
    return new Response(offlinePage, {
      status: 503,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }
}

self.addEventListener("fetch", (event) => {
  if (event.request.mode === "navigate") event.respondWith(openPage(event));
});
`;

export function GET() {
  return new Response(serviceWorker, {
    headers: { "Content-Type": "text/javascript; charset=utf-8" },
  });
}
