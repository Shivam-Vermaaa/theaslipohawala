"use client";

import { useId } from "react";

import type { MenuMode } from "@/data/menu";
import { cn } from "@/lib/cn";

import { useMenuMode } from "./menu-mode";

interface ModeToggleProps {
  size?: "compact" | "default";
  swadLabel?: string;
  className?: string;
}

/** Native radio buttons, so arrow keys and screen readers work without extra code. */
export function ModeToggle({ size = "default", swadLabel = "Swad", className }: ModeToggleProps) {
  const { mode, setMode } = useMenuMode();
  const name = useId();
  const options: { value: MenuMode; label: string }[] = [
    { value: "swad", label: swadLabel },
    { value: "fitness", label: "Fitness Mode" },
  ];

  return (
    <fieldset className={cn("flex w-fit rounded-full border border-field bg-warm p-1", className)}>
      <legend className="sr-only">Menu view</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className={cn(
            "relative cursor-pointer rounded-full whitespace-nowrap transition-colors duration-200",
            "has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--focus)",
            size === "compact"
              ? "px-2 py-1.5 type-caption min-[24rem]:px-3 sm:px-4"
              : "px-4 py-2 type-label",
            mode === option.value ? "bg-haldi text-coriander" : "text-olive hover:text-coriander",
          )}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={mode === option.value}
            onChange={() => setMode(option.value)}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
