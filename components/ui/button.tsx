import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
};

const variants = {
  // `primary` and `danger` keep literal ink: they sit on brand orange and red,
  // which are the same in both themes, so their text must not follow --fg.
  primary:
    "bg-brand text-neutral-950 hover:bg-brand/90 focus-visible:ring-brand/40 shadow-sm font-semibold",
  outline:
    "border border-line-strong bg-transparent text-fg/80 hover:bg-fg/5 hover:text-brand focus-visible:ring-brand/30",
  ghost: "text-fg-muted hover:bg-fg/5 hover:text-brand",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

const sizes = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium",
        "transition-[background-color,color,border-color,transform,box-shadow] duration-150 ease-out",
        "active:scale-[0.97]",
        "focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 disabled:active:scale-100",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
