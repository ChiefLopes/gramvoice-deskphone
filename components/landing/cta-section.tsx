"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Star = { w: number; h: number; top: number; left: number; opacity: number; delay: number; duration: number };

const perks = ["Nigerian Business Number", "SIP Credentials", "Dashboard & Call Logs"];

export default function CTASection() {
  const [stars, setStars] = useState<Star[]>([]);

  // Generated client-side only: random values during render would not match
  // the server-rendered markup and would trip a hydration mismatch.
  useEffect(() => {
    setStars(
      Array.from({ length: 50 }, () => ({
        w: Math.random() * 3 + 1,
        h: Math.random() * 3 + 1,
        top: Math.random() * 100,
        left: Math.random() * 100,
        opacity: Math.random() * 0.7 + 0.3,
        delay: Math.random() * 3,
        duration: Math.random() * 3 + 2,
      }))
    );
  }, []);

  return (
    // Dark in both themes: cta.png artwork plus the generated starfield.
    // `bg-surface` is load-bearing, not decoration — cta.png is 81% transparent,
    // so without a ground of its own this band would let the page background
    // through and render white text on white.
    <section
      data-surface="dark"
      className="relative w-full overflow-hidden border-t border-line bg-surface"
    >
      <div className="absolute inset-0">
        <Image src="/cta.png" alt="" fill className="object-cover" />
      </div>

      <div aria-hidden className="absolute inset-0">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute animate-pulse rounded-full bg-fg"
            style={{
              width: `${star.w}px`,
              height: `${star.h}px`,
              top: `${star.top}%`,
              left: `${star.left}%`,
              opacity: star.opacity,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 px-5 py-16 text-center sm:px-8 lg:py-[80px]">
        <h2
          className="text-fg"
          style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(32px, 6vw, 62px)", lineHeight: "1.1", letterSpacing: "-0.03em" }}
        >
          Ready for your business phone line?
        </h2>

        <p
          className="max-w-[648px] text-fg/80"
          style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
        >
          Get your Nigerian number and SIP credentials in minutes, with no hardware required. Set up your
          business phone system effortlessly and start making and receiving calls from anywhere.
        </p>

        <Link
          href="/devices"
          className="h-[58px] w-full rounded-[7px] bg-[#FF9C4B] font-semibold text-white transition-colors hover:bg-fg hover:text-surface sm:w-[233px]"
          style={{ fontFamily: "Arial", fontSize: "16px" }}
        >
          <span className="flex h-full w-full items-center justify-center">Get Started Now</span>
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          {perks.map((item) => (
            <div key={item} className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#FF9C4B]" />
              <span
                className="text-fg"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "1.5", letterSpacing: "-0.6px" }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
