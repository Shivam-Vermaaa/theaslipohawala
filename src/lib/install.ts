/** Chrome, Edge and Samsung Internet send this when the site can be installed. Not in TypeScript yet. */
export interface InstallEvent extends Event {
  prompt(): Promise<unknown>;
}

declare global {
  interface Window {
    installEvent?: InstallEvent;
  }
}

/**
 * Runs in the HTML, before React: the event can arrive before the page is interactive, and it
 * is sent only once. preventDefault stops the browser from showing its own bar as well.
 */
export const catchInstallEvent = `addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  window.installEvent = event;
});
addEventListener("appinstalled", () => {
  window.installEvent = undefined;
});`;

const DISMISSED_KEY = "install-dismissed-at";
const ASK_AGAIN_MS = 30 * 24 * 60 * 60 * 1000;

/** localStorage throws when the visitor blocks site data. Then the card may simply show again. */
export function rememberDismissal(now = Date.now()): void {
  try {
    localStorage.setItem(DISMISSED_KEY, String(now));
  } catch {}
}

export function wasDismissedRecently(now = Date.now()): boolean {
  try {
    return now - Number(localStorage.getItem(DISMISSED_KEY)) < ASK_AGAIN_MS;
  } catch {
    return false;
  }
}

/**
 * iPhones and iPads never send the install event, so they get written steps instead. The browsers
 * inside Instagram and Facebook can't add to the Home Screen. iPads say they are a Mac, but no
 * Mac has a touch screen.
 */
export function canAddToIosHomeScreen(userAgent: string, touchPoints: number): boolean {
  if (/Instagram|FBAN|FBAV/.test(userAgent)) return false;
  return /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && touchPoints > 1);
}
