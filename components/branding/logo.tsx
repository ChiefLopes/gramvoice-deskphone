import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The GramVoice mark. "full" is the icon + wordmark (public/logo.png, white
 * text — built for a dark ground); "icon" is the mark alone
 * (public/gramvoiceicon.png), for tight spaces like the mobile bar or a
 * favicon-sized slot.
 */
export function Logo({
  variant = "full",
  className,
  priority,
}: {
  variant?: "full" | "icon";
  className?: string;
  priority?: boolean;
}) {
  if (variant === "icon") {
    return (
      <Image
        src="/gramvoiceicon.png"
        alt="GramVoice"
        width={32}
        height={32}
        className={cn("h-8 w-8 rounded-lg", className)}
        priority={priority}
      />
    );
  }
  return (
    <Image
      src="/logo.png"
      alt="GramVoice"
      width={140}
      height={24}
      className={cn("h-7 w-auto", className)}
      priority={priority}
    />
  );
}
