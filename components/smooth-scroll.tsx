"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Marketing pages. The dashboard and forms scroll natively, with no per-frame work. */
const SMOOTH_ROUTES = ["/", "/about", "/blogs", "/contact", "/devices"];

/** Eased wheel scrolling for mouse users on the marketing pages. */
export default function SmoothScroll() {
  const pathname = usePathname();
  const enabled = SMOOTH_ROUTES.includes(pathname);

  useEffect(() => {
    if (!enabled) return;
    // Lenis only smooths the wheel, so touch devices would pay for nothing.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let stop: (() => void) | undefined;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      let frame = requestAnimationFrame(function raf(time) {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      });
      stop = () => {
        cancelAnimationFrame(frame);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, [enabled]);

  return null;
}
