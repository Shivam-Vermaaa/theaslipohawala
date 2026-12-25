import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "haldi";

const base =
  "inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-6 py-4 text-center type-label transition-colors duration-200";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-coriander text-cream hover:bg-coriander-deep hover:text-haldi-light active:text-cream",
  secondary:
    "border-2 border-coriander bg-cream text-coriander hover:bg-coriander hover:text-cream active:bg-coriander-deep",
  haldi: "bg-haldi text-coriander hover:bg-haldi-light hover:text-coriander-deep",
};

export function buttonStyles(variant: ButtonVariant = "primary", className?: string): string {
  return cn(
    base,
    variants[variant],
    "disabled:cursor-not-allowed disabled:border-2 disabled:border-dashed disabled:border-field disabled:bg-transparent disabled:text-olive",
    className,
  );
}
