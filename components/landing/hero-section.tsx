"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  m,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Pause,
  PhoneIncoming,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import AddressSearch from "@/components/landing/address-search";
import HeroDeskphone from "@/components/landing/hero-deskphone";

export type HeroSurface = "light" | "dark";

/**
 * Magnetic CTA wrapper using Framer Motion motion values outside React's render cycle.
 */
function MagneticButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18 });

  return (
    <m.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        rawX.set(dx);
        rawY.set(dy);
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
      className={`inline-block ${className}`}>
      {children}
    </m.div>
  );
}

export default function HeroSection({
  surface = "light",
}: {
  surface?: HeroSurface;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageConstraintsRef = useRef<HTMLDivElement>(null);
  const [voicemailPlaying, setVoicemailPlaying] = useState(false);

  const isDark = surface === "dark";

  // Scroll-linked parallax for decorative vector squiggles
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const squiggleY1 = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const squiggleY2 = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const squiggleRotate = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section
      ref={sectionRef}
      data-surface={isDark ? "dark" : "light"}
      className={`relative min-h-[100svh] w-full overflow-hidden pb-16 pt-28 transition-colors duration-300 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-32 ${
        isDark ? "bg-[#090A0D] text-white" : "bg-[#FAF6F3] text-[#161719]"
      }`}>
      {/* Chowdeck-style Cartoonated Deskphone Illustration Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/hero-chowdeck-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover object-right transition-opacity duration-500 ${
            isDark ? "opacity-20" : "opacity-90"
          }`}
        />
        {isDark ? (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-[#090A0D] via-[#090A0D]/85 to-[#090A0D]/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090A0D] via-transparent to-[#090A0D]/60" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6F3] via-[#FAF6F3]/85 to-[#FAF6F3]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6F3] via-transparent to-[#FAF6F3]/40" />
          </>
        )}
      </div>

      {/* Decorative Hand-Drawn Vector Squiggles with Scroll Parallax */}
      <m.svg
        aria-hidden="true"
        style={{ y: squiggleY1, rotate: squiggleRotate }}
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute left-[4%] top-28 hidden h-20 w-20 text-[#FF9C4B]/70 lg:block">
        <path
          d="M14 68C22 30 56 14 78 36C96 54 68 88 48 74C32 62 48 34 86 24"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </m.svg>

      <m.svg
        aria-hidden="true"
        style={{ y: squiggleY2 }}
        viewBox="0 0 80 80"
        fill="none"
        className="pointer-events-none absolute bottom-14 left-[44%] hidden h-14 w-14 text-[#0C513F]/50 lg:block">
        <path
          d="M40 8L46 32L70 38L46 44L40 68L34 44L10 38L34 32L40 8Z"
          fill="currentColor"
        />
      </m.svg>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric 12-Column Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Playful Editorial Copy, Availability & Dual CTAs */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            className="mx-auto flex w-full max-w-[600px] flex-col items-start lg:col-span-6 lg:mx-0">
            {/* Sticker Badge */}
            <m.span
              whileHover={{ rotate: -2, scale: 1.03 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-[#161719] bg-[#0C513F] px-3.5 py-1.5 text-xs font-bold tracking-wide text-white shadow-[0_3px_0_#161719]">
              <Sparkles className="h-3.5 w-3.5 text-[#FF9C4B]" />
              NIGERIAN BUSINESS DID + INSTANT SIP
            </m.span>

            {/* Bold 800 Display Headline with Hand-Drawn SVG Squiggle Underline */}
            <h1
              className={`font-display font-extrabold tracking-tight ${
                isDark ? "text-white" : "text-[#161719]"
              }`}
              style={{
                fontSize: "clamp(38px, 4.8vw, 66px)",
                lineHeight: "1.03",
                letterSpacing: "-0.035em",
              }}>
              Smart deskphones, built for teams that{" "}
              <span className="relative inline-block">
                move.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 22"
                  fill="none"
                  className="absolute -bottom-2 left-0 w-full text-[#FF9C4B]">
                  <path
                    d="M3 15C38 4 82 20 118 8C144 0 162 12 177 9"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p
              className={`mt-6 max-w-[48ch] text-base font-medium leading-relaxed sm:text-lg ${
                isDark ? "text-white/75" : "text-[#67676A]"
              }`}>
              Claim a Nigerian business number, plug in your pre-configured IP
              deskphone, or take HD calls right from your desktop. Zero carrier
              headaches.
            </p>

            {/* Availability Search */}
            <div className="mt-7 w-full max-w-[540px]">
              <AddressSearch className="w-full" />
            </div>

            {/* Dual Tactile CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <MagneticButton>
                <Link
                  href="/devices"
                  className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-[#161719] bg-[#FF9C4B] px-6 text-sm font-extrabold text-[#161719] shadow-[0_4px_0_#161719] transition-all hover:bg-[#E88A3F] active:translate-y-[2px] active:shadow-[0_2px_0_#161719]">
                  Get Your Deskphone
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>

              <Link
                href="/#how"
                className={`inline-flex h-12 items-center gap-2 rounded-full border-2 px-6 text-sm font-bold transition-all active:scale-[0.97] ${
                  isDark
                    ? "border-[#0C513F] bg-[#0C513F]/25 text-[#34D399] hover:bg-[#0C513F]/40"
                    : "border-[#0C513F] bg-white text-[#0C513F] hover:bg-[#0C513F] hover:text-white"
                }`}>
                Explore Features
              </Link>
            </div>

            {/* Social Proof Sticker Row */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  isDark
                    ? "bg-white/10 text-white/85"
                    : "bg-white text-[#161719] ring-1 ring-[#E4DFDA]"
                }`}>
                500+ Nigerian teams
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  isDark
                    ? "bg-white/10 text-white/85"
                    : "bg-white text-[#161719] ring-1 ring-[#E4DFDA]"
                }`}>
                99.9% uptime SLA
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  isDark
                    ? "bg-white/10 text-[#FF9C4B]"
                    : "bg-[#FF9C4B]/15 text-accent"
                }`}>
                Plug &amp; play SIP
              </span>
            </div>
          </m.div>

          {/* Right Column: Playable Deskphone + Draggable Floating Call Pills */}
          <div
            ref={stageConstraintsRef}
            className="relative flex flex-col items-center justify-center py-6 sm:py-8 lg:col-span-6 lg:min-h-[540px]">
            {/* Playful Curved Arrow SVG pointing to the interactive phone */}
            <svg
              aria-hidden="true"
              viewBox="0 0 90 60"
              fill="none"
              className="pointer-events-none absolute -left-8 top-10 hidden h-12 w-20 text-[#0C513F] xl:block">
              <path
                d="M4 12C28 6 54 16 74 44M74 44L78 28M74 44L58 40"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Playable 2.5D Deskphone Centerpiece */}
            <HeroDeskphone dark={isDark} />

            {/* Mobile Call Pills (< sm) so mobile users get full interactivity */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:hidden">
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#161719] bg-[#0C513F] px-3 py-1.5 text-[11px] font-bold text-white shadow-[0_3px_0_#161719]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#34D399]" />
                <span>Incoming Call: VIP Client</span>
              </div>

              <button
                type="button"
                onClick={() => setVoicemailPlaying((p) => !p)}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#161719] bg-[#26172E] px-3 py-1.5 text-[11px] font-bold text-white shadow-[0_3px_0_#161719] active:scale-95"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FF9C4B] text-[#161719]">
                  {voicemailPlaying ? (
                    <Pause className="h-2.5 w-2.5" />
                  ) : (
                    <Play className="h-2.5 w-2.5 translate-x-[0.5px]" />
                  )}
                </span>
                <span>{voicemailPlaying ? "Playing VM" : "AI Voicemail"}</span>
              </button>

              <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#161719] bg-[#FF9C4B] px-3 py-1.5 text-[11px] font-extrabold text-[#161719] shadow-[0_3px_0_#161719]">
                <ShieldCheck className="h-3 w-3" />
                Zero Dropouts
              </div>
            </div>

            {/* Floating Pill 1: Incoming Call (Deep Forest Green, Draggable) */}
            <m.div
              drag
              dragConstraints={stageConstraintsRef}
              dragElastic={0.2}
              initial={{ opacity: 0, x: -24, y: -16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 20,
                delay: 0.15,
              }}
              whileHover={{ scale: 1.06, rotate: 0 }}
              whileDrag={{ scale: 1.08, cursor: "grabbing" }}
              style={{ rotate: -4 }}
              className="absolute -left-2 top-0 z-20 hidden cursor-grab items-center gap-2.5 rounded-full border-2 border-[#161719] bg-[#0C513F] px-3.5 py-2 text-xs font-bold text-white shadow-[0_4px_0_#161719] sm:flex lg:-left-6 lg:top-4">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#34D399]" />
              </span>
              <PhoneIncoming className="h-3.5 w-3.5 text-[#34D399]" />
              <span>Incoming Call: VIP Client</span>
            </m.div>

            {/* Floating Pill 2: AI Voicemail Transcribed (Espresso Plum, Interactive Playable Waveform) */}
            <m.div
              drag
              dragConstraints={stageConstraintsRef}
              dragElastic={0.2}
              initial={{ opacity: 0, x: 24, y: 16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 20,
                delay: 0.25,
              }}
              whileHover={{ scale: 1.05, rotate: 0 }}
              whileDrag={{ scale: 1.08, cursor: "grabbing" }}
              style={{ rotate: 3 }}
              className="absolute -bottom-1 right-0 z-20 hidden cursor-grab items-center gap-3 rounded-2xl border-2 border-[#161719] bg-[#26172E] px-3.5 py-2.5 text-white shadow-[0_5px_0_#161719] sm:flex lg:-right-4 lg:bottom-4">
              <button
                type="button"
                aria-label={
                  voicemailPlaying
                    ? "Pause voicemail preview"
                    : "Play voicemail preview"
                }
                onClick={(e) => {
                  e.stopPropagation();
                  setVoicemailPlaying((p) => !p);
                }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF9C4B] text-[#161719] transition-transform active:scale-90">
                {voicemailPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5 translate-x-[1px]" />
                )}
              </button>
              <div className="flex flex-col">
                <span className="text-[11px] font-extrabold tracking-tight text-white">
                  AI Voicemail Transcribed
                </span>
                <div className="mt-1 flex items-end gap-1" aria-hidden="true">
                  {[6, 12, 8, 14, 9, 11].map((h, i) => (
                    <m.span
                      key={i}
                      animate={
                        voicemailPlaying
                          ? { height: [4, h, 5, h - 2, 4] }
                          : { height: Math.max(4, Math.round(h * 0.6)) }
                      }
                      transition={
                        voicemailPlaying
                          ? {
                              repeat: Infinity,
                              duration: 0.65,
                              delay: i * 0.08,
                            }
                          : { duration: 0.2 }
                      }
                      className="w-1 rounded-full bg-[#FF9C4B]"
                    />
                  ))}
                  <span className="ml-1.5 font-mono text-[10px] text-white/65">
                    0:14
                  </span>
                </div>
              </div>
            </m.div>

            {/* Floating Pill 3: Zero Dropouts Sticker Badge */}
            <m.div
              drag
              dragConstraints={stageConstraintsRef}
              dragElastic={0.2}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 20,
                delay: 0.35,
              }}
              whileHover={{ scale: 1.07, rotate: 0 }}
              whileDrag={{ scale: 1.1, cursor: "grabbing" }}
              style={{ rotate: 5 }}
              className="absolute right-2 top-2 z-20 hidden cursor-grab items-center gap-1.5 rounded-full border-2 border-[#161719] bg-[#FF9C4B] px-3 py-1.5 text-xs font-extrabold text-[#161719] shadow-[0_3px_0_#161719] md:flex">
              <ShieldCheck className="h-3.5 w-3.5" />
              Zero Dropouts
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
