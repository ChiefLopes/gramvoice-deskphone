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
    "toon-btn-primary",
  outline:
    "toon-btn-plain",
  ghost: "border-transparent bg-transparent text-fg-muted shadow-none hover:bg-fg/5 hover:text-fg active:shadow-none",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

const sizes = {
  sm: "toon-btn-sm",
  md: "h-11 px-5 text-sm",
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
        "toon-btn",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
