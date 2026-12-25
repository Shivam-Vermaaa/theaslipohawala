"use client";

import { useEffect } from "react";

import { buttonStyles } from "@/components/ui/button-styles";

interface ErrorPageProps {
  error: Error & { digest?: string };
  retry: () => void;
}

/** Replaces the page content if something breaks. The header and footer stay usable. */
export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="shell flex min-h-[60svh] flex-col items-start justify-center gap-8 py-20">
      <h1 className="type-h1 text-coriander">Something spilled.</h1>
      <p className="type-lead">This page did not load properly. Please try again.</p>
      <button type="button" onClick={() => retry()} className={buttonStyles("primary")}>
        Try again
      </button>
    </div>
  );
}
