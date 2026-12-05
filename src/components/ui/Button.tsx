import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
}

export function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-sans text-sm font-semibold whitespace-nowrap transition-[transform,box-shadow,background] duration-200",
        variant === "primary" && "bg-moss text-white hover:bg-moss-deep hover:shadow-[0_10px_24px_-10px_rgba(38,45,25,0.35)]",
        variant === "ghost" && "border border-moss-tint-deep bg-transparent text-moss-deep hover:bg-moss-tint",
        "active:translate-y-px active:scale-[0.98]",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-moss focus-visible:outline-offset-[3px]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
