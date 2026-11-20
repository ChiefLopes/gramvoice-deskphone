import * as React from "react";
import { cn } from "@/lib/utils";

export const BrutalInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(function BrutalInput({ className, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full border-brutal rounded-none bg-white px-4 py-3 text-lg text-cleva-black font-black",
        "placeholder:text-fg/50 placeholder-font-sans placeholder-tracking-normal",
        "focus:outline-none focus:border-cleva-ochre focus:ring-0",
        "disabled:bg-[#F4F1EA] disabled:text-fg/30 disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  );
});

export const BrutalTextarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function BrutalTextarea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(
        "w-full border-brutal rounded-none bg-white px-4 py-3 text-lg text-cleva-black font-black",
        "placeholder:text-fg/50 placeholder-font-sans placeholder-tracking-normal",
        "focus:outline-none focus:border-cleva-ochre focus:ring-0 resize-none",
        "disabled:bg-[#F4F1EA] disabled:text-fg/30 disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  );
});
