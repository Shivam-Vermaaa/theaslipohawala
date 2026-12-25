"use client";

import { type ReactNode, useState } from "react";

import { buttonStyles } from "@/components/ui/button-styles";

interface MapFacadeProps {
  /** From Google Maps: Share, then "Embed a map". Null keeps the illustration only. */
  embedUrl: string | null;
  title: string;
  children: ReactNode;
}

/** Shows the illustration first. Google Maps loads only if the visitor asks for it. */
export function MapFacade({ embedUrl, title, children }: MapFacadeProps) {
  const [open, setOpen] = useState(false);

  if (!embedUrl) return children;

  if (open) {
    return (
      <iframe
        src={embedUrl}
        title={title}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-x-[8%] inset-y-0 h-full w-[84%] rounded-card border-2 border-coriander"
      />
    );
  }

  return (
    <>
      {children}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={buttonStyles("secondary", "absolute bottom-[8%] left-1/2 -translate-x-1/2")}
      >
        Show the map
      </button>
    </>
  );
}
