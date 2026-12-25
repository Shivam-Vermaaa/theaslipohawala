"use client";

import { useSyncExternalStore } from "react";

import { shop } from "@/data/shop";
import { cn } from "@/lib/cn";
import { getOpenStatus, statusLabels } from "@/lib/opening-hours";

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(timer);
}

const getSnapshot = () => getOpenStatus(new Date());
/** The static HTML can't know the time, so it states the hours until the browser takes over. */
const getServerSnapshot = () => null;

export function LiveStatus({ className }: { className?: string }) {
  const status = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <p
      className={cn(
        "flex w-fit items-center gap-[clamp(0.25rem,2vw,0.5rem)] rounded-full border-[1.5px] border-coriander bg-cream px-[clamp(0.625rem,4vw,1rem)] py-2 type-caption text-[clamp(0.75rem,3.58vw,0.875rem)] whitespace-nowrap text-coriander",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-2.5 rounded-full border-2 border-coriander",
          status === "open" && "bg-coriander",
        )}
      />
      {status ? statusLabels[status] : `Open Daily: ${shop.hoursLabel}`}
    </p>
  );
}
