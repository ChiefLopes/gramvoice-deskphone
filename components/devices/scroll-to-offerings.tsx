"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

/**
 * After the landing-page location form sends a visitor to /devices?scroll=...,
 * bring that phone section into view on mobile instead of leaving them at the
 * top of the page. The query param is also removed so a refresh doesn't jump.
 */
export default function ScrollToOfferings() {
  const params = useSearchParams();

  useEffect(() => {
    const target = params.get("scroll");
    if (!target) return;

    const clean = () => {
      const url = new URL(window.location.href);
      url.searchParams.delete("scroll");
      window.history.replaceState({}, "", url.toString());
    };

    if (!window.matchMedia("(max-width: 1023px)").matches) {
      clean();
      return;
    }

    const el = document.getElementById(target);
    if (!el) return;

    // Let Next finish its own navigation scroll reset before moving the page.
    const timer = window.setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      clean();
    }, 150);
    return () => window.clearTimeout(timer);
  }, [params]);

  return null;
}
