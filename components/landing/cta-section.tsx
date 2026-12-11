"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

const perks = [
  "Nigerian Business Number",
  "Instant SIP Credentials",
  "Dashboard & Call Logs",
];

export default function CTASection({
  surface,
}: {
  surface?: "light" | "dark";
} = {}) {
  const isDark = surface === "dark";
  const hasExplicitSurface = surface !== undefined;

  return (
    <section
      data-surface={hasExplicitSurface ? surface : undefined}
      className={`relative w-full overflow-hidden border-t-2 px-5 py-16 transition-colors duration-300 sm:px-8 lg:px-12 lg:py-24 ${
        hasExplicitSurface
          ? isDark
            ? "border-white/10 bg-[#0D0E12] text-white"
            : "border-[#161719]/10 bg-white text-[#161719]"
          : "border-line bg-surface text-fg"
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
                <svg
                  viewBox="0 0 360 320"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-auto w-full select-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)]"
                  aria-label="Cartoonated GramVoice Deskphone illustration"
                >
                  {/* Animated Ringing Soundwaves */}
                  <motion.path
                    animate={{ opacity: [0.35, 1, 0.35], scale: [0.96, 1.04, 0.96] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    d="M52 84C34 108 34 148 52 172"
                    stroke="#FF9C4B"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <motion.path
                    animate={{ opacity: [0.2, 0.85, 0.2], scale: [0.95, 1.06, 0.95] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 0.3, ease: "easeInOut" }}
                    d="M30 66C6 102 6 154 30 190"
                    stroke="#34D399"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />

                  {/* Coiled Handset Cord */}
                  <path
                    d="M84 226C60 232 48 250 62 262C76 274 96 254 82 246C68 238 56 268 74 282C92 296 122 284 134 268"
                    stroke="#161719"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M84 226C60 232 48 250 62 262C76 274 96 254 82 246C68 238 56 268 74 282C92 296 122 284 134 268"
                    stroke="#FF9C4B"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />

                  {/* Deskphone Base 2.5D Shadow */}
                  <rect
                    x="104"
                    y="62"
                    width="216"
                    height="208"
                    rx="30"
                    fill="#161719"
                  />

                  {/* Deskphone Main Body */}
                  <rect
                    x="94"
                    y="52"
                    width="216"
                    height="208"
                    rx="30"
                    fill="#FF9C4B"
                    stroke="#161719"
                    strokeWidth="6"
                  />

                  {/* Smart LCD Screen */}
                  <rect
                    x="148"
                    y="72"
                    width="140"
                    height="72"
                    rx="14"
                    fill="#26172E"
                    stroke="#161719"
                    strokeWidth="5"
                  />
                  {/* Screen Live Call Indicator & Waveform */}
                  <circle cx="166" cy="90" r="5" fill="#34D399" />
                  <rect x="178" y="86" width="58" height="8" rx="4" fill="#FAF6F3" />
                  <rect x="166" y="114" width="8" height="16" rx="4" fill="#FF9C4B" />
                  <rect x="180" y="106" width="8" height="24" rx="4" fill="#FF9C4B" />
                  <rect x="194" y="110" width="8" height="20" rx="4" fill="#34D399" />
                  <rect x="208" y="102" width="8" height="28" rx="4" fill="#FF9C4B" />
                  <rect x="222" y="112" width="8" height="18" rx="4" fill="#34D399" />
                  <rect x="236" y="108" width="8" height="22" rx="4" fill="#FF9C4B" />
                  <rect x="250" y="116" width="8" height="14" rx="4" fill="#FAF6F3" opacity="0.6" />

                  {/* Physical Keypad Grid */}
                  {[0, 1, 2].map((row) =>
                    [0, 1, 2].map((col) => (
                      <rect
                        key={`${row}-${col}`}
                        x={152 + col * 34}
                        y={160 + row * 26}
                        width="26"
                        height="18"
                        rx="6"
                        fill="#FAF6F3"
                        stroke="#161719"
                        strokeWidth="4"
                      />
                    ))
                  )}

                  {/* Green Call & Plum Action Keys */}
                  <rect
                    x="258"
                    y="160"
                    width="30"
                    height="44"
                    rx="10"
                    fill="#0C513F"
                    stroke="#161719"
                    strokeWidth="4"
                  />
                  <rect
                    x="258"
                    y="212"
                    width="30"
                    height="18"
                    rx="6"
                    fill="#26172E"
                    stroke="#161719"
                    strokeWidth="4"
                  />

                  {/* Sculpted Cartoon Handset on Left Cradle */}
                  <g transform="translate(56 42) rotate(-7)">
                    <rect
                      x="6"
                      y="8"
                      width="56"
                      height="184"
                      rx="26"
                      fill="#161719"
                    />
                    <rect
                      x="0"
                      y="0"
                      width="56"
                      height="184"
                      rx="26"
                      fill="#FAF6F3"
                      stroke="#161719"
                      strokeWidth="6"
                    />
                    {/* Earpiece & Mic Caps */}
                    <rect
                      x="14"
                      y="18"
                      width="28"
                      height="8"
                      rx="4"
                      fill="#26172E"
                    />
                    <rect
                      x="18"
                      y="32"
                      width="20"
                      height="6"
                      rx="3"
                      fill="#26172E"
                      opacity="0.45"
                    />
                    <circle cx="28" cy="156" r="6" fill="#FF9C4B" stroke="#161719" strokeWidth="3" />
                  </g>

                  {/* Playful Sparkle Stars */}
                  <path
                    d="M324 38L330 54L346 60L330 66L324 82L318 66L302 60L318 54L324 38Z"
                    fill="#FF9C4B"
                    stroke="#161719"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M206 20L210 31L221 35L210 39L206 50L202 39L191 35L202 31L206 20Z"
                    fill="#FAF6F3"
                    stroke="#161719"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
