"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import CartoonDeskphone from "@/components/illustrations/cartoon-deskphone";
import { useTheme } from "@/lib/theme";

const perks = [
  "Nigerian Business Number",
  "Instant SIP Credentials",
  "Dashboard & Call Logs",
];

export default function CTASection() {
  const { resolved } = useTheme();
  const isDark = resolved === "dark";

  return (
    <section
      data-surface={isDark ? "dark" : "light"}
      className={`relative w-full overflow-hidden border-t-2 px-5 py-16 transition-colors duration-300 sm:px-8 lg:px-12 lg:py-24 ${
        isDark ? "border-white/10 bg-[#0D0E12] text-white" : "border-[#161719]/10 bg-white text-[#161719]"
      }`}
    >
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Deep Forest Green Editorial Finale Card */}
        <div className="relative overflow-hidden rounded-[28px] border-2 border-[#161719] bg-[#0C513F] p-8 text-white shadow-[0_14px_0_#161719] sm:p-12 lg:p-14">
          {/* Subtle Espresso Plum & Orange Decorative Shapes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#26172E]/50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 right-1/4 h-56 w-56 rounded-full bg-[#FF9C4B]/15"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy & Actions */}
            <div className="lg:col-span-7">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-[#161719] bg-[#26172E] px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_3px_0_#161719]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF9C4B]" />
                LAUNCH IN MINUTES
              </span>

              <h2
                className="font-display max-w-[15ch] font-extrabold tracking-tight text-white"
                style={{
                  fontSize: "clamp(32px, 4.4vw, 56px)",
                  lineHeight: "1.05",
                }}
              >
                Ready for your{" "}
                <span className="relative inline-block">
                  business
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 18"
                    fill="none"
                    className="absolute -bottom-2 left-0 w-full text-[#FF9C4B]"
                  >
                    <path
                      d="M3 12C45 3 115 16 177 7"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                phone line?
              </h2>

              <p className="mt-5 max-w-[48ch] text-base font-medium leading-relaxed text-white/80 sm:text-lg">
                Get your Nigerian DID number and instant SIP credentials in
                minutes. Plug in a physical IP deskphone or take calls directly
                from your desktop.
              </p>

              {/* Dual Tactile CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/devices"
                  className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-[#161719] bg-[#FF9C4B] px-7 text-sm font-extrabold text-[#161719] shadow-[0_4px_0_#161719] transition-all hover:bg-[#ffad68] active:translate-y-[2px]"
                >
                  Get Started Now
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/register"
                  className="inline-flex h-12 items-center rounded-full border-2 border-white/25 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Create Account
                </Link>
              </div>

              {/* Perks */}
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {perks.map((item) => (
                  <div
                    key={item}
                    className="inline-flex items-center gap-2 text-xs font-bold text-white/90 sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF9C4B]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual: Cartoonated Chowdeck-Style IP Deskphone */}
            <div className="relative flex items-center justify-center lg:col-span-5">
              <div className="relative w-[270px] sm:w-[320px] lg:w-[350px]">
                <CartoonDeskphone className="drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
