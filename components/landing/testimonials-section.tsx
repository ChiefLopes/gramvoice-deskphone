"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  animate,
  AnimatePresence,
  m,
  useInView,
} from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
  Quote,
  Sparkles,
} from "lucide-react";
import type { HeroSurface } from "@/components/landing/hero-section";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  city: string;
  shortCity: string;
  image: string;
  duration: string;
  accent: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "uyo",
    quote:
      "Since we started using the deskphone, staying connected with our customers has become much easier. The setup was straightforward, call quality has been reliable, and it has helped us handle our business communications more professionally.",
    author: "Emekar Okafor",
    role: "Business Owner",
    city: "Uyo, Akwa Ibom",
    shortCity: "Uyo",
    image: "/biz-uyo.jpg",
    duration: "0:24",
    accent: "#FF9C4B",
  },
  {
    id: "abuja",
    quote:
      "Having a dedicated 09 Abuja number on our reception desk changed how clients treat us from the very first ring. Plugged in the Ethernet cable and we were live.",
    author: "Amina Bello",
    role: "Operations Lead",
    city: "Abuja, FCT",
    shortCity: "Abuja",
    image: "/biz-abuja.jpg",
    duration: "0:19",
    accent: "#0C513F",
  },
  {
    id: "lagos",
    quote:
      "Our Lagos office uses the physical IP deskphones while our remote support leads answer the exact same business line from their desktops—zero missed customer calls.",
    author: "Tunde Adeyemi",
    role: "Customer Support Lead",
    city: "Lagos, Nigeria",
    shortCity: "Lagos",
    image: "/biz-lagos.jpg",
    duration: "0:21",
    accent: "#26172E",
  },
];

/**
 * Counts up smoothly from 0 to `target` when scrolled into view.
 */
function AnimatedCounter({
  target,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState("0" + suffix);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setDisplay(`${target.toFixed(decimals)}${suffix}`);
      return;
    }

    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplay(`${latest.toFixed(decimals)}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, target, decimals, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export default function TestimonialsSection({
  surface = "light",
}: {
  surface?: HeroSurface;
}) {
  const [index, setIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const isDark = surface === "dark";

  const current = TESTIMONIALS[index];
  const autoAdvanceActive = !isPaused && playingId === null && !prefersReduced;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const onChange = () => setPrefersReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const selectCity = (i: number) => {
    setPlayingId(null);
    setIndex(i);
  };

  const next = () => {
    setPlayingId(null);
    setIndex((i) => (i + 1) % TESTIMONIALS.length);
  };

  const prev = () => {
    setPlayingId(null);
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section
      data-surface={isDark ? "dark" : "light"}
      className={`relative overflow-hidden border-t-2 py-16 transition-colors duration-300 lg:py-24 ${
        isDark
          ? "border-white/10 bg-[#090A0D] text-white"
          : "border-[#161719]/10 bg-[#FAF6F3] text-[#161719]"
      }`}
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Top Row: Editorial Heading + Count-Up Telemetry Badges */}
        <div className="mb-12 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#161719] bg-[#26172E] px-3.5 py-1 text-xs font-bold text-white shadow-[0_3px_0_#161719]">
              <Sparkles className="h-3.5 w-3.5 text-[#FF9C4B]" />
              TRUSTED ACROSS NIGERIA
            </span>
            <h2
              className={`font-display max-w-[16ch] font-extrabold tracking-tight ${
                isDark ? "text-white" : "text-[#161719]"
              }`}
              style={{ fontSize: "clamp(32px, 4.4vw, 56px)", lineHeight: "1.04" }}
            >
              Supported by many businesses in{" "}
              <span className="relative inline-block">
                Nigeria
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 18"
                  fill="none"
                  className="absolute -bottom-2 left-0 w-full text-[#0C513F]"
                >
                  <path
                    d="M3 12C45 3 115 16 177 7"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>

          {/* Animated Count-Up Metrics */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-5">
            <div
              className={`rounded-2xl border-2 p-4 sm:px-6 sm:py-5 ${
                isDark
                  ? "border-white/15 bg-[#14151B] shadow-[0_5px_0_#26172E]"
                  : "border-[#161719] bg-white shadow-[0_5px_0_#161719]"
              }`}
            >
              <span className="inline-block rounded-full bg-[#FF9C4B] px-2.5 py-0.5 text-[11px] font-extrabold text-[#161719]">
                Businesses served
              </span>
              <p className="mt-2 font-mono text-3xl font-extrabold tracking-tight sm:text-4xl">
                <AnimatedCounter target={500} suffix="+" />
              </p>
              <p
                className={`mt-0.5 text-xs font-medium ${
                  isDark ? "text-white/60" : "text-[#67676A]"
                }`}
              >
                Active business accounts
              </p>
            </div>

            <div
              className={`rounded-2xl border-2 p-4 sm:px-6 sm:py-5 ${
                isDark
                  ? "border-white/15 bg-[#14151B] shadow-[0_5px_0_#0C513F]"
                  : "border-[#161719] bg-[#0C513F] text-white shadow-[0_5px_0_#161719]"
              }`}
            >
              <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-white">
                Uptime guarantee
              </span>
              <p className="mt-2 font-mono text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                <AnimatedCounter target={99.9} decimals={1} suffix="%" />
              </p>
              <p className="mt-0.5 text-xs font-medium text-white/75">
                Reliable service availability
              </p>
            </div>
          </div>
        </div>

        {/* Out-of-the-Box Asymmetric Stage: Left Visual Polaroid + Right Swipable Story Deck */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Tilted Editorial Photo Frame with Nigerian Business Locations */}
          <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:mx-0">
            <m.div
              whileHover={{ rotate: 0, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              style={{ rotate: -2 }}
              className={`relative overflow-hidden rounded-[26px] border-2 p-3 ${
                isDark
                  ? "border-white/20 bg-[#14151B] shadow-[0_14px_0_#26172E]"
                  : "border-[#161719] bg-white shadow-[0_14px_0_#26172E]"
              }`}
            >
              <div className="relative aspect-[695/620] w-full overflow-hidden rounded-[18px] bg-[#161719]">
                {TESTIMONIALS.map((item, i) => {
                  const isActive = i === index;
                  return (
                    <m.div
                      key={item.id}
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0,
                        scale: isActive ? 1 : 1.04,
                      }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                      style={{ zIndex: isActive ? 1 : 0 }}
                    >
                      <Image
                        src={item.image}
                        alt={`GramVoice Deskphone in ${item.city}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 460px"
                        className="object-cover"
                      />
                    </m.div>
                  );
                })}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#161719] bg-[#FAF6F3] px-3 py-1 text-xs font-extrabold text-[#161719]">
                    <MapPin className="h-3.5 w-3.5 text-[#FF9C4B]" />
                    {current.city}
                  </span>
                </div>

                {/* Live Auto-Cycle Progress Bar — drives index advance on completion */}
                {autoAdvanceActive && (
                  <div className="absolute bottom-0 left-0 right-0 z-10 h-1 bg-white/20">
                    <m.div
                      key={current.id}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 3.6, ease: "linear" }}
                      onAnimationComplete={() => {
                        setIndex((i) => (i + 1) % TESTIMONIALS.length);
                      }}
                      className="h-full bg-[#FF9C4B]"
                    />
                  </div>
                )}
              </div>
            </m.div>

            {/* Interactive Nigerian City Pill Switcher + Pause/Resume Control */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {TESTIMONIALS.map((item, i) => {
                const active = i === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectCity(i)}
                    className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition-all active:scale-95 ${
                      active
                        ? "border-[#161719] bg-[#FF9C4B] text-[#161719] shadow-[0_3px_0_#161719]"
                        : isDark
                        ? "border-white/15 bg-[#14151B] text-white/75 hover:border-white/35 hover:text-white"
                        : "border-[#E4DFDA] bg-white text-[#161719] hover:border-[#161719]"
                    }`}
                  >
                    <MapPin className="h-3 w-3" />
                    {item.shortCity}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-pressed={isPaused}
                aria-label={
                  isPaused ? "Resume auto-cycling" : "Pause auto-cycling"
                }
                className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition-all active:scale-95 ${
                  isPaused
                    ? "border-[#161719] bg-[#0C513F] text-white shadow-[0_3px_0_#161719]"
                    : isDark
                    ? "border-white/15 bg-[#14151B] text-white/75 hover:border-white/35 hover:text-white"
                    : "border-[#E4DFDA] bg-white text-[#67676A] hover:border-[#161719] hover:text-[#161719]"
                }`}
              >
                {isPaused ? (
                  <>
                    <Play className="h-3 w-3" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" />
                    Pause
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Interactive Stacked Story Deck */}
          <div className="lg:col-span-7">
            <div className="relative pb-6">
              {/* Back-of-deck decorative stack layers */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-4 bottom-3 top-4 rounded-[26px] border-2 ${
                  isDark
                    ? "border-white/10 bg-[#1A1B23]"
                    : "border-[#161719]/25 bg-[#EAE3DC]"
                }`}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-x-8 bottom-0 top-8 rounded-[26px] border-2 ${
                  isDark
                    ? "border-white/10 bg-[#14151B]"
                    : "border-[#161719]/15 bg-[#E2D9D0]"
                }`}
              />

              {/* Active Front Story Card (simultaneous overlap — zero blank flash) */}
              <div className="relative z-10 grid grid-cols-1 grid-rows-1">
                <AnimatePresence initial={false} mode="popLayout">
                  <m.div
                    key={current.id}
                    initial={{ opacity: 0, x: 24, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -24, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`col-start-1 row-start-1 rounded-[26px] border-2 p-6 sm:p-9 ${
                      isDark
                        ? "border-white/20 bg-[#14151B] text-white shadow-[0_10px_0_#26172E]"
                        : "border-[#161719] bg-white text-[#161719] shadow-[0_10px_0_#161719]"
                    }`}
                  >
                  {/* Top Quote Bar + Interactive Audio Snippet Player */}
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#161719] text-[#161719]"
                      style={{ backgroundColor: current.accent, color: current.accent === "#FF9C4B" ? "#161719" : "#FFFFFF" }}
                    >
                      <Quote className="h-4 w-4" />
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setPlayingId((p) => (p === current.id ? null : current.id))
                      }
                      className={`inline-flex items-center gap-2.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition-transform active:scale-95 ${
                        isDark
                          ? "border-white/15 bg-[#0D0E12] text-white hover:border-[#FF9C4B]"
                          : "border-[#161719] bg-[#FAF6F3] text-[#161719] hover:bg-[#FF9C4B]/20"
                      }`}
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF9C4B] text-[#161719]">
                        {playingId === current.id ? (
                          <Pause className="h-3 w-3" />
                        ) : (
                          <Play className="h-3 w-3 translate-x-[0.5px]" />
                        )}
                      </span>
                      <span>
                        {playingId === current.id ? "Playing note" : "Play voice note"}
                      </span>
                      <span className="flex items-end gap-0.5" aria-hidden="true">
                        {[6, 11, 8, 13, 7].map((h, i) => (
                          <m.span
                            key={i}
                            animate={
                              playingId === current.id
                                ? { height: [4, h, 5, h - 2, 4] }
                                : { height: Math.max(4, Math.round(h * 0.55)) }
                            }
                            transition={
                              playingId === current.id
                                ? { repeat: Infinity, duration: 0.65, delay: i * 0.08 }
                                : { duration: 0.2 }
                            }
                            className="w-0.5 rounded-full bg-[#FF9C4B]"
                          />
                        ))}
                      </span>
                      <span className="font-mono text-[10px] opacity-65">
                        {current.duration}
                      </span>
                    </button>
                  </div>

                  {/* Quote */}
                  <blockquote
                    className={`font-display text-lg font-bold leading-snug tracking-tight sm:text-2xl ${
                      isDark ? "text-white" : "text-[#161719]"
                    }`}
                  >
                    “{current.quote}”
                  </blockquote>

                  {/* Author + Deck Navigation */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                    <div>
                      <p className="font-display text-base font-extrabold">
                        {current.author}
                      </p>
                      <p
                        className={`text-xs font-medium ${
                          isDark ? "text-white/65" : "text-[#67676A]"
                        }`}
                      >
                        {current.role} · {current.city}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="mr-1 font-mono text-xs font-bold opacity-60">
                        {index + 1} / {TESTIMONIALS.length}
                      </span>
                      <button
                        type="button"
                        onClick={prev}
                        aria-label="Previous testimonial"
                        className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all active:scale-90 ${
                          isDark
                            ? "border-white/20 bg-[#0D0E12] text-white hover:border-white"
                            : "border-[#161719] bg-[#FAF6F3] text-[#161719] hover:bg-[#FF9C4B]"
                        }`}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={next}
                        aria-label="Next testimonial"
                        className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all active:scale-90 ${
                          isDark
                            ? "border-white/20 bg-[#FF9C4B] text-[#161719] hover:bg-[#ffad68]"
                            : "border-[#161719] bg-[#FF9C4B] text-[#161719] shadow-[0_2px_0_#161719] hover:bg-[#E88A3F]"
                        }`}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
