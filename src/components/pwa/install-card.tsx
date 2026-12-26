"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

import logo from "@/assets/images/logo.webp";
import { buttonStyles } from "@/components/ui/button-styles";
import { canAddToIosHomeScreen, rememberDismissal, wasDismissedRecently } from "@/lib/install";

/** About how long Chrome waits before it sends its install event. */
const IOS_DELAY_MS = 30_000;

function subscribe(onChange: () => void) {
  window.addEventListener("beforeinstallprompt", onChange);
  window.addEventListener("appinstalled", onChange);
  return () => {
    window.removeEventListener("beforeinstallprompt", onChange);
    window.removeEventListener("appinstalled", onChange);
  };
}

const canPrompt = () => Boolean(window.installEvent) && !wasDismissedRecently();

/** Offers to install the site as an app. Shows only where that works and it isn't installed yet. */
export function InstallCard() {
  const promptReady = useSyncExternalStore(subscribe, canPrompt, () => false);
  const [showIosSteps, setShowIosSteps] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    // Without the service worker the site still works, only the offline page is missing.
    navigator.serviceWorker?.register("/sw.js").catch(() => {});

    const installed = window.matchMedia("(display-mode: standalone)").matches;
    const ios = canAddToIosHomeScreen(navigator.userAgent, navigator.maxTouchPoints);
    if (!ios || installed || wasDismissedRecently()) return;
    const timer = window.setTimeout(() => setShowIosSteps(true), IOS_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  if (closed || !(promptReady || showIosSteps)) return null;

  function close() {
    rememberDismissal();
    setClosed(true);
  }

  function install() {
    // The browser asks the visitor to confirm. Each event can be used only once.
    void window.installEvent?.prompt();
    window.installEvent = undefined;
    close();
  }

  return (
    <section
      aria-labelledby="install-title"
      className="fixed inset-x-3 bottom-[calc(var(--bar-h)+0.75rem)] z-40 mx-auto max-w-104 rounded-card border-2 border-coriander bg-cream p-4 shadow-[0_8px_32px_rgb(22_74_44/0.24)] lg:right-6 lg:bottom-6 lg:left-auto lg:mx-0 lg:w-104"
    >
      <div className="flex items-center gap-4">
        {/* Same `sizes` as in the header, so it is already downloaded. */}
        <Image src={logo} alt="" sizes="72px" loading="eager" className="size-14 shrink-0" />
        <div>
          <h2 id="install-title" className="type-label text-coriander">
            Install our app
          </h2>
          <p className="type-caption">
            {promptReady
              ? "Open the menu and pre-order straight from your home screen."
              : "Tap the Share button in your browser, then “Add to Home Screen”."}
          </p>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        {promptReady && (
          <button type="button" onClick={install} className={buttonStyles("primary", "flex-1")}>
            Install
          </button>
        )}
        <button type="button" onClick={close} className={buttonStyles("secondary", "flex-1")}>
          {promptReady ? "Not now" : "Got it"}
        </button>
      </div>
    </section>
  );
}
