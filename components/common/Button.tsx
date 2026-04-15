import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
}

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-accent-green text-deep-navy hover:bg-emerald-400",
        variant === "secondary" && "bg-hover-bg text-text-primary hover:bg-slate-600",
        variant === "ghost" && "bg-transparent text-text-secondary hover:bg-hover-bg",
        variant === "danger" && "bg-accent-red text-white hover:bg-red-500",
        className,
      )}
      {...props}
    />
  );
}
