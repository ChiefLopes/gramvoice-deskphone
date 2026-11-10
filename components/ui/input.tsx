import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(function Input({ className, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={cn(
        "flex h-10 w-full rounded-xl border border-line-strong bg-surface-elevated px-3 py-2 text-sm text-fg",
        "placeholder:text-fg-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20",
        "transition-[border-color,box-shadow] duration-150",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
});

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("mb-1.5 block text-sm font-medium text-fg/80", className)}
      {...props}
    />
  );
}
