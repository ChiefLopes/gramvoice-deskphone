"use client";

import { useEffect, useState } from "react";

const TABS = [
  { id: "fixed", label: "Fixed Office Phone" },
  { id: "mobile", label: "Mobile Office Phone" },
] as const;

type TabId = (typeof TABS)[number]["id"];

/**
 * Browser-style window tabs that sit directly under the sticky nav and stick
 * with it. Clicking a tab scrolls to that section on the same page — up or
 * down — instead of swapping content.
 */
export default function OfferingsTabs() {
  const [active, setActive] = useState<TabId>("fixed");

  useEffect(() => {
    const sections = TABS.map((t) => document.getElementById(t.id)).filter(
      (el): el is HTMLElement => !!el
    );
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id as TabId);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const go = (id: TabId) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="sticky top-[64px] z-40 border-b border-line bg-surface lg:top-[94px]">
      <div role="tablist" aria-label="Office phone types" className="flex w-full items-end">
        {TABS.map((tab) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={tab.id}
              onClick={() => go(tab.id)}
              className={`relative -mb-px flex flex-1 basis-0 items-center justify-center rounded-t-[12px] border border-b-0 px-2 py-3 text-center text-[13px] font-semibold transition-colors sm:text-[14px] lg:py-4 lg:text-[16px] ${
                selected
                  ? "border-line bg-surface text-fg"
                  : "border-line bg-surface-raised/70 text-fg/55 hover:bg-surface-raised hover:text-fg"
              }`}
              style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}
            >
              {tab.label}
              {selected && (
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] bg-[#FF9C4B]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
