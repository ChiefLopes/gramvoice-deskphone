import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Pieces of the cartoon look that need markup rather than a class. The classes
 * themselves (.toon-card, .toon-btn, …) are in app/globals.css.
 */

/** Hand-drawn orange stroke under a word or two of a headline. */
export function Underline({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 18"
        fill="none"
        preserveAspectRatio="none"
        className="absolute -bottom-2 left-0 h-[0.28em] w-full text-[#FF9C4B]"
      >
        <path
          d="M3 12C45 3 115 16 177 7"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

const stickerTones = {
  forest: "",
  plum: "bg-[#26172E]",
  orange: "bg-[#FF9C4B] text-[#161719]",
};

/** Outlined badge with a hard drop, used above headlines. */
export function Sticker({
  tone = "forest",
  className,
  children,
}: {
  tone?: keyof typeof stickerTones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span className={cn("toon-sticker", stickerTones[tone], className)}>{children}</span>
  );
}

/**
 * Opening band for the public pages: cream ground, the landing hero's phone
 * artwork on the right, copy on the left. The artwork is dropped below `lg`,
 * where it would sit behind the text.
 */
export function PageHero({
  sticker,
  title,
  lede,
  children,
  art = "/hero-chowdeck-bg.jpg",
}: {
  sticker?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  /** Artwork whose subject sits in the right half; null for a plain ground. */
  art?: string | null;
}) {
  return (
    <section
      className="relative w-full overflow-hidden border-b-2 bg-[#FAF6F3] dark:bg-[#090A0D]"
      style={{ borderColor: "var(--toon-edge)" }}
    >
      {art && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          <Image src={art} alt="" fill priority sizes="100vw" className="object-cover object-right dark:opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6F3] via-[#FAF6F3]/80 to-transparent dark:from-[#090A0D] dark:via-[#090A0D]/80" />
          {/* Keeps the nav readable where it crosses the artwork. */}
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#FAF6F3] via-[#FAF6F3]/85 to-transparent dark:from-[#090A0D] dark:via-[#090A0D]/85" />
        </div>
      )}
      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-14 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pb-24 lg:pt-44">
        <div className="flex max-w-[680px] flex-col items-start">
          {sticker && <div className="mb-5">{sticker}</div>}
          <h1
            className="toon-title text-balance"
            style={{ fontSize: "clamp(36px, 4.8vw, 62px)", lineHeight: 1.05, letterSpacing: "-0.035em" }}
          >
            {title}
          </h1>
          {lede && (
            <p className="mt-6 max-w-[54ch] text-base font-medium leading-relaxed text-fg-muted sm:text-lg">
              {lede}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
