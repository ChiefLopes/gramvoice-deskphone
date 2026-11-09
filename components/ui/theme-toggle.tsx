"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme, type ThemePreference } from "@/lib/theme";

const LABEL: Record<ThemePreference, string> = {
  system: "Theme: match device",
  light: "Theme: light",
  dark: "Theme: dark",
};

const NEXT: Record<ThemePreference, string> = {
  system: "light",
  light: "dark",
  dark: "match device",
};

/**
 * One button that cycles System -> Light -> Dark.
 *
 * "System" stays in the cycle on purpose: drop it and there is no way back to
 * following the device once someone has tapped the button once.
 *
 * Before the provider has read localStorage the monitor (system) icon renders,
 * which is what the server markup contains too, so hydration matches. The
 * colours themselves are already correct at that point — the inline bootstrap
 * script in app/layout.tsx sets `data-theme` before first paint.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { preference, cycle, ready } = useTheme();

  const Icon =
    !ready || preference === "system"
      ? Monitor
      : preference === "light"
        ? Sun
        : Moon;

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`${LABEL[preference]}. Switch to ${NEXT[preference]}.`}
      title={LABEL[preference]}
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
        "text-fg-muted transition-colors hover:text-accent",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
        className
      )}
    >
      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
    </button>
  );
}
