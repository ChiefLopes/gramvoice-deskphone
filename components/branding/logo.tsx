import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The GramVoice mark.
 *
 * The shipped artwork (`logo.png`, `nav-logo.png`) has a WHITE wordmark on
 * transparency, built for a dark ground — on a light surface it is invisible.
 * A CSS filter cannot rescue it either: roughly half of each file's visible
 * pixels are saturated brand orange, so `invert()` would shift the hue and
 * `brightness(0)` would flatten the mark to black. So there is a second
 * asset per logo (`*-light.png`) with the wordmark re-inked to #161719 and
 * the orange mark left byte-identical, white badge glyph included.
 *
 * Rather than read the theme in JS (which would flash the wrong mark on first
 * paint, and cannot see `data-surface="dark"` regions at all), both files are
 * rendered and CSS picks one. The `dark:` variant here resolves against the
 * device theme, an explicit `data-theme`, and any always-dark region — so the
 * overlay header over the dark hero keeps the white wordmark while the sticky
 * header on a light page gets the dark one, with no JS and no flash.
 */
function ThemedImage({
  light,
  dark,
  alt,
  width,
  height,
  className,
  priority,
  forceSurface,
}: {
  light: string;
  dark: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  forceSurface?: "light" | "dark";
}) {
  if (forceSurface === "light") {
    return (
      <Image
        src={light}
        alt={alt}
        width={width}
        height={height}
        className={className}
        priority={priority}
      />
    );
  }
  if (forceSurface === "dark") {
    return (
      <Image
        src={dark}
        alt={alt}
        width={width}
        height={height}
        className={className}
        priority={priority}
      />
    );
  }
  return (
    <>
      <Image
        src={light}
        alt={alt}
        width={width}
        height={height}
        className={cn(className, "dark:hidden")}
        priority={priority}
      />
      <Image
        src={dark}
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        className={cn(className, "hidden dark:block")}
        priority={priority}
      />
    </>
  );
}

export function Logo({
  variant = "full",
  className,
  priority,
}: {
  variant?: "full" | "icon";
  className?: string;
  priority?: boolean;
}) {
  // The icon alone is an orange badge — it reads on either ground unchanged.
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
    <ThemedImage
      light="/logo-light.png"
      dark="/logo.png"
      alt="GramVoice"
      width={140}
      height={24}
      className={cn("h-7 w-auto", className)}
      priority={priority}
    />
  );
}

/** The wider nav/footer lockup (`nav-logo.png`), theme-aware. */
export function NavLogo({
  className,
  width = 220,
  height = 45,
  priority,
  forceSurface,
}: {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  forceSurface?: "light" | "dark";
}) {
  return (
    <ThemedImage
      light="/nav-logo-light.png"
      dark="/nav-logo.png"
      alt="Gramvoice"
      width={width}
      height={height}
      className={className}
      priority={priority}
      forceSurface={forceSurface}
    />
  );
}
