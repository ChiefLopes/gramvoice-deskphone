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
        "flex h-10 w-full rounded-xl border border-neutral-700 bg-neutral-800/50 px-3 py-2 text-sm text-neutral-100",
        "placeholder:text-neutral-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20",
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
      className={cn("mb-1.5 block text-sm font-medium text-neutral-300", className)}
      {...props}
    />
  );
}
