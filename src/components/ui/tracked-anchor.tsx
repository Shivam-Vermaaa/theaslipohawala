"use client";

import type { ComponentPropsWithoutRef } from "react";

import { type AnalyticsEvent, track } from "@/lib/analytics";

interface TrackedAnchorProps extends ComponentPropsWithoutRef<"a"> {
  event: AnalyticsEvent;
}

export function TrackedAnchor({ event, children, ...props }: TrackedAnchorProps) {
  return (
    <a {...props} onClick={() => track(event)}>
      {children}
    </a>
  );
}
