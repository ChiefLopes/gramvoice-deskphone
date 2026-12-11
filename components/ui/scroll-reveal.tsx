"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealVariant = "rise" | "scale" | "slide-left" | "slide-right";

const HIDDEN_CLASS: Record<RevealVariant, string> = {
  rise: "opacity-0 translate-y-5",
  scale: "opacity-0 scale-[0.97] translate-y-3",
  "slide-left": "opacity-0 -translate-x-5",
  "slide-right": "opacity-0 translate-x-6",
};

/**
 * Hardware-accelerated scroll-reveal wrapper using IntersectionObserver.
 * Content remains visible if JS/observer hasn't mounted or if reduced motion is
 * preferred, and transitions with natural deceleration once in view.
 */
export default function ScrollReveal({
  children,
  variant = "rise",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  variant?: RevealVariant;
  /** Delay in milliseconds (capped at 400ms to avoid sluggishness). */
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"ssr" | "hidden" | "visible">("ssr");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setState("visible");
      return;
    }

    // If already in or above the viewport on mount, reveal immediately.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setState("visible");
      return;
    }

    setState("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState("visible");
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cappedDelay = Math.min(Math.max(delay, 0), 400);

  return (
    <div
      ref={ref}
      className={`transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:transform-none ${
        state === "hidden" ? HIDDEN_CLASS[variant] : "opacity-100 translate-x-0 translate-y-0 scale-100"
      } ${className}`}
      style={state === "visible" && cappedDelay > 0 ? { transitionDelay: `${cappedDelay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
