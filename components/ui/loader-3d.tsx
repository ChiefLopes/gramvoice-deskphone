import { cn } from "@/lib/utils";

/**
 * A 12-dot pushed/lifted-shadow loader, re-themed for the app's dark palette
 * and brand orange (the source used pure black-on-white; here the shadow is
 * brand-tinted so it stays visible against a near-black surface, and the two
 * push colors are the two brand tones instead of black/white).
 *
 * Sizing is em-based, so a wrapping text-size utility (text-lg, text-2xl…)
 * scales the whole thing.
 */
export function Component({
  label = "Loading…",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("pl", className)}>
      <div className="pl__dot" />
      <div className="pl__dot" />
      <div className="pl__dot" />
      <div className="pl__dot" />
      <div className="pl__dot" />
      <div className="pl__dot" />
      <div className="pl__dot" />
      <div className="pl__dot" />
      <div className="pl__dot" />
      <div className="pl__dot" />
      <div className="pl__dot" />
      <div className="pl__dot" />
      {label && <div className="pl__text">{label}</div>}
    </div>
  );
}

/** Friendlier name for importing elsewhere in the app. */
export const Loader3D = Component;
