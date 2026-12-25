import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type FieldStatus = "idle" | "error" | "valid";

interface FormFieldProps {
  id: string;
  label: string;
  status?: FieldStatus;
  message?: string;
  children: ReactNode;
}

export const messageId = (id: string) => `${id}-message`;

export function controlStyles(status: FieldStatus = "idle"): string {
  return cn(
    "min-h-15 w-full appearance-none rounded-field border-[1.5px] bg-cream px-4 py-3.5 type-body text-ink transition-colors duration-150 placeholder:text-olive placeholder:opacity-100",
    "focus-visible:border-coriander focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-coriander",
    status === "idle" && "border-field hover:border-coriander",
    status === "error" && "border-tadka pr-12",
    status === "valid" && "border-coriander pr-12",
  );
}

export function FormField({ id, label, status = "idle", message, children }: FormFieldProps) {
  return (
    <div className="relative flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="type-label">
        {label}
      </label>
      <div className="relative">
        {children}
        {status !== "idle" && <StatusIcon status={status} />}
      </div>
      {/* Sits in the gap below the field. If it took up space, the submit button would move
          as the field loses focus and the visitor's click would miss it. */}
      {message && (
        <p
          id={messageId(id)}
          className={cn(
            "absolute top-full pt-0.5 type-caption",
            status === "error" ? "text-tadka" : "text-coriander",
          )}
        >
          {message}
        </p>
      )}
    </div>
  );
}

function StatusIcon({ status }: { status: "error" | "valid" }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 22 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "pointer-events-none absolute top-1/2 right-4 size-5.5 -translate-y-1/2",
        status === "error" ? "text-tadka" : "text-coriander",
      )}
    >
      <circle cx="11" cy="11" r="9.5" strokeWidth="2" />
      {status === "error" ? <path d="M11 6v6M11 15.4v.2" /> : <path d="M6.8 11.3l3 3 5.4-6" />}
    </svg>
  );
}

export function SelectChevron() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      fill="none"
      className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-coriander"
    >
      <path
        d="M4 7l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
