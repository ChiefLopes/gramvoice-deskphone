"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  CreditCard,
  Phone,
  PhoneCall,
  Settings,
  Sparkles,
  Wifi,
} from "lucide-react";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { StepCallsArt, StepPaymentArt } from "@/components/landing/step-artwork";
import type { HeroSurface } from "@/components/landing/hero-section";

const WALKTHROUGH_STEPS = [
  {
    num: "01",
    badge: "Step 1",
    icon: Phone,
    title: "Choose your number",
    body: "Browse available Nigerian DID numbers and pick one that fits your business.",
  },
  {
    num: "02",
    badge: "Step 2",
    icon: CreditCard,
    title: "Complete payment",
    body: "Simple checkout — your SIP account is created instantly after payment.",
  },
  {
    num: "03",
    badge: "Step 3",
    icon: Settings,
    title: "Configure & connect",
    body: "Get your SIP credentials and setup instructions for any deskphone or softphone.",
  },
  {
    num: "04",
    badge: "Step 4",
    icon: PhoneCall,
    title: "Start making calls",
    body: "Connect your device and start making and receiving business calls right away.",
  },
];

const SAMPLE_NUMBERS = [
  { city: "Lagos", code: "01", number: "+234 1 888 0420" },
  { city: "Abuja", code: "09", number: "+234 9 888 0192" },
  { city: "Port Harcourt", code: "084", number: "+234 84 888 0310" },
];

const STEP_THEMES = [
  {
    lightBg: "bg-[#FAF6F3]",
    darkBg: "bg-[#12100D]",
    lightScrim: "from-[#FAF6F3] via-[#FAF6F3]/85 to-[#FAF6F3]/25",
    darkScrim: "from-[#12100D] via-[#12100D]/80 to-[#12100D]/40",
    image: "/step-1-number.jpg",
    lightImgOpacity: "opacity-85",
    darkImgOpacity: "opacity-30",
  },
  {
    lightBg: "bg-[#EAF4F0]",
    darkBg: "bg-[#081813]",
    lightScrim: "from-[#EAF4F0] via-[#EAF4F0]/80 to-[#EAF4F0]/25",
    darkScrim: "from-[#081813] via-[#081813]/80 to-[#081813]/40",
    image: null as string | null,
    lightImgOpacity: "opacity-90",
    darkImgOpacity: "opacity-35",
  },
  {
    lightBg: "bg-[#F3ECF6]",
    darkBg: "bg-[#170E1C]",
    lightScrim: "from-[#F3ECF6] via-[#F3ECF6]/85 to-[#F3ECF6]/25",
    darkScrim: "from-[#170E1C] via-[#170E1C]/80 to-[#170E1C]/40",
    image: "/step-3-connect.jpg",
    lightImgOpacity: "opacity-85",
    darkImgOpacity: "opacity-30",
  },
  {
    lightBg: "bg-[#FFF1E4]",
    darkBg: "bg-[#1B1109]",
    lightScrim: "from-[#FFF1E4] via-[#FFF1E4]/80 to-[#FFF1E4]/25",
    darkScrim: "from-[#1B1109] via-[#1B1109]/80 to-[#1B1109]/40",
    image: null as string | null,
    lightImgOpacity: "opacity-90",
    darkImgOpacity: "opacity-35",
  },
];

export default function StepsSection({
  surface = "light",
  monthlyFeeLabel = "₦5,000",
}: {
  surface?: HeroSurface;
  monthlyFeeLabel?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const manualLockUntilRef = useRef(0);
  const [active, setActive] = useState(0);
  const [selectedNumIdx, setSelectedNumIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const isDark = surface === "dark";
  const selectedNumber = SAMPLE_NUMBERS[selectedNumIdx];
  const progressPct = ((active + 1) / WALKTHROUGH_STEPS.length) * 100;
  const theme = STEP_THEMES[active] ?? STEP_THEMES[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (typeof window === "undefined") return;
    if (Date.now() < manualLockUntilRef.current) return;
    const stepIdx = Math.min(3, Math.max(0, Math.floor(latest * 3.99)));
    setActive((prev) => (prev === stepIdx ? prev : stepIdx));
  });

  const selectStep = (idx: number) => {
    setActive(idx);
    if (typeof window !== "undefined" && sectionRef.current) {
      manualLockUntilRef.current = Date.now() + 900;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(sectionRef.current.offsetHeight - window.innerHeight, 1);
      const targetProgress = idx === 0 ? 0.02 : idx === 1 ? 0.34 : idx === 2 ? 0.64 : 0.92;
      window.scrollTo({
        top: sectionTop + scrollable * targetProgress,
        behavior: "smooth",
      });
    }
  };

  const handleCopySip = () => {
    navigator.clipboard?.writeText("sip.gramvoice.com").catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section
      ref={sectionRef}
      data-surface={isDark ? "dark" : "light"}
      className={`relative h-[260vh] border-t-2 transition-colors duration-700 ease-out ${
        isDark
          ? `border-white/10 text-white ${theme.darkBg}`
          : `border-[#161719]/10 text-[#161719] ${theme.lightBg}`
      }`}
    >
      <div className="sticky top-14 flex min-h-[calc(100svh-3.5rem)] items-center overflow-hidden py-6 lg:py-12">
        {/* Dynamic Cross-Fading Cartoonated Background per Step (pre-mounted for zero flash) */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {STEP_THEMES.map((item, idx) => {
            const isActive = idx === active;
            return (
              <m.div
                key={idx}
                initial={false}
                animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 1.03 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="100vw"
                    className={`object-cover object-right ${
                      isDark ? item.darkImgOpacity : item.lightImgOpacity
                    }`}
                  />
                ) : idx === 1 ? (
                  <StepPaymentArt isDark={isDark} />
                ) : (
                  <StepCallsArt isDark={isDark} />
                )}
              </m.div>
            );
          })}
          <div
            className={`absolute inset-0 bg-gradient-to-r transition-colors duration-700 ${
              isDark ? theme.darkScrim : theme.lightScrim
            }`}
          />
        </div>

        <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Header */}
        <ScrollReveal
          variant="rise"
          className="mb-5 flex flex-col justify-between gap-4 lg:mb-14 lg:flex-row lg:items-end lg:gap-6"
        >
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#161719] bg-[#0C513F] px-3.5 py-1 text-xs font-bold text-white shadow-[0_3px_0_#161719]">
              <Sparkles className="h-3.5 w-3.5 text-[#FF9C4B]" />
              UNDER 5 MINUTES SETUP
            </span>
            <h2
              className={`font-display max-w-[18ch] font-extrabold tracking-tight ${
                isDark ? "text-white" : "text-[#161719]"
              }`}
              style={{ fontSize: "clamp(30px, 4.2vw, 52px)", lineHeight: "1.06" }}
            >
              Your business number is just{" "}
              <span className="relative inline-block">
                4 steps
                <svg
                  aria-hidden="true"
                  viewBox="0 0 140 16"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 w-full text-[#FF9C4B]"
                >
                  <path
                    d="M3 11C36 3 92 14 137 6"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              away
            </h2>
          </div>

          <p
            className={`max-w-[42ch] rounded-2xl border px-4 py-3 text-sm font-semibold leading-relaxed backdrop-blur-md transition-colors duration-300 sm:text-base ${
              isDark
                ? "border-white/15 bg-[#0D0E12]/90 text-white/90"
                : "border-[#161719]/15 bg-white/90 text-[#161719] shadow-sm"
            }`}
          >
            Click through each step below to preview how fast you go from picking
            a Nigerian number to taking your first HD call.
          </p>
        </ScrollReveal>

        {/* Animated Progress Rail */}
        <div
          className={`mb-6 h-2 w-full overflow-hidden rounded-full ${
            isDark ? "bg-white/10" : "bg-[#FAF6F3] ring-1 ring-[#E4DFDA]"
          }`}
        >
          <m.div
            className="h-full rounded-full bg-[#FF9C4B]"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
          />
        </div>

        {/* Mobile Compact Step Switcher + Active Card (< lg) */}
        <div className="space-y-3 lg:hidden">
          <div className="grid grid-cols-4 gap-2">
            {WALKTHROUGH_STEPS.map((item, i) => {
              const isCurrent = i === active;
              const isCompleted = i < active;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => selectStep(i)}
                  aria-pressed={isCurrent}
                  className={`flex h-9 items-center justify-center rounded-full border-2 font-mono text-xs font-extrabold transition-all active:scale-95 ${
                    isCurrent
                      ? "border-[#161719] bg-[#FF9C4B] text-[#161719] shadow-[0_2px_0_#161719]"
                      : isCompleted
                      ? "border-[#0C513F] bg-[#0C513F] text-white"
                      : isDark
                      ? "border-white/15 bg-[#14151B] text-white/75"
                      : "border-[#E4DFDA] bg-white text-[#67676A]"
                  }`}
                >
                  {item.num}
                </button>
              );
            })}
          </div>

          {(() => {
            const currentItem = WALKTHROUGH_STEPS[active];
            const ActiveIcon = currentItem.icon;
            return (
              <div
                className={`rounded-2xl border-2 p-4 ${
                  isDark
                    ? "border-white/20 bg-[#14151B] text-white shadow-[0_6px_0_#26172E]"
                    : "border-[#161719] bg-[#FAF6F3] text-[#161719] shadow-[0_6px_0_#161719]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#161719] bg-[#FF9C4B] text-[#161719]">
                      <ActiveIcon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-base font-extrabold tracking-tight">
                      {currentItem.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#161719] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                    {currentItem.badge}
                  </span>
                </div>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isDark ? "text-white/75" : "text-[#67676A]"
                  }`}
                >
                  {currentItem.body}
                </p>
              </div>
            );
          })()}
        </div>

        {/* 4 Interactive Step Cards (Desktop) */}
        <div className="hidden grid-cols-4 gap-4 lg:grid">
          {WALKTHROUGH_STEPS.map((item, i) => {
            const Icon = item.icon;
            const isCurrent = i === active;
            const isCompleted = i < active;

            return (
              <m.button
                key={item.num}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => selectStep(i)}
                aria-pressed={isCurrent}
                className={`group flex flex-col justify-between rounded-2xl border-2 p-5 text-left transition-all ${
                  isCurrent
                    ? "border-[#161719] bg-[#FAF6F3] text-[#161719] shadow-[0_6px_0_#161719]"
                    : isDark
                    ? "border-white/15 bg-[#14151B] text-white hover:border-white/30"
                    : "border-[#E4DFDA] bg-[#FAF6F3]/60 text-[#161719] hover:border-[#161719]/40 hover:bg-[#FAF6F3]"
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 transition-colors ${
                        isCurrent
                          ? "border-[#161719] bg-[#FF9C4B] text-[#161719]"
                          : isCompleted
                          ? "border-[#0C513F] bg-[#0C513F] text-white"
                          : isDark
                          ? "border-white/15 bg-white/5 text-white/70"
                          : "border-[#E4DFDA] bg-white text-[#67676A]"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Icon className="h-4 w-4" />
                      )}
                    </span>

                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                        isCurrent
                          ? "bg-[#161719] text-white"
                          : isDark
                          ? "bg-white/10 text-white/70"
                          : "bg-white text-[#67676A] ring-1 ring-[#E4DFDA]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-lg font-extrabold tracking-tight ${
                      isCurrent || !isDark ? "text-[#161719]" : "text-white"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      isCurrent || !isDark ? "text-[#67676A]" : "text-white/70"
                    }`}
                  >
                    {item.body}
                  </p>
                </div>
              </m.button>
            );
          })}
        </div>

        {/* Live Interactive Step Stage */}
        <div
          className={`mt-6 overflow-hidden rounded-[24px] border-2 p-5 transition-colors sm:p-7 ${
            isDark
              ? "border-white/15 bg-[#14151B] shadow-[0_10px_0_#26172E]"
              : "border-[#161719] bg-[#FAF6F3] shadow-[0_10px_0_#161719]"
          }`}
        >
          <AnimatePresence mode="wait">
            {active === 0 && (
              <m.div
                key="step-0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center"
              >
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0C513F] dark:text-[#34D399]">
                    Step 01 Preview • Pick a DID
                  </span>
                  <h4 className="mt-1 font-display text-xl font-extrabold">
                    Tap a Nigerian city number to reserve it
                  </h4>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {SAMPLE_NUMBERS.map((item, idx) => {
                      const picked = idx === selectedNumIdx;
                      return (
                        <button
                          key={item.number}
                          type="button"
                          onClick={() => setSelectedNumIdx(idx)}
                          className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 font-mono text-xs font-bold transition-all active:scale-95 ${
                            picked
                              ? "border-[#161719] bg-[#FF9C4B] text-[#161719] shadow-[0_3px_0_#161719]"
                              : isDark
                              ? "border-white/15 bg-[#0D0E12] text-white/85 hover:border-white/35"
                              : "border-[#E4DFDA] bg-white text-[#161719] hover:border-[#161719]"
                          }`}
                        >
                          <span className="rounded bg-black/10 px-1.5 py-0.5 text-[10px]">
                            {item.city}
                          </span>
                          {item.number}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => selectStep(1)}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border-2 border-[#161719] bg-[#0C513F] px-6 text-sm font-bold text-white shadow-[0_4px_0_#161719] transition-transform active:translate-y-[2px]"
                >
                  Continue with {selectedNumber.city}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </m.div>
            )}

            {active === 1 && (
              <m.div
                key="step-1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center"
              >
                <div className="space-y-1.5">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0C513F] dark:text-[#34D399]">
                    Step 02 Preview • Instant Activation
                  </span>
                  <h4 className="font-display text-xl font-extrabold">
                    Selected: <span className="font-mono">{selectedNumber.number}</span>
                  </h4>
                  <p className={isDark ? "text-sm text-white/70" : "text-sm text-[#67676A]"}>
                    Plan starts at <strong className="text-[#FF9C4B]">{monthlyFeeLabel}/month</strong> — SIP
                    credentials generate automatically right after checkout.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => selectStep(2)}
                    className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-[#161719] bg-[#FF9C4B] px-6 text-sm font-extrabold text-[#161719] shadow-[0_4px_0_#161719] transition-transform active:translate-y-[2px]"
                  >
                    Simulate Checkout
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </m.div>
            )}

            {active === 2 && (
              <m.div
                key="step-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center"
              >
                <div className="space-y-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0C513F] dark:text-[#34D399]">
                    Step 03 Preview • SIP Credentials Ready
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div
                      className={`inline-flex items-center gap-3 rounded-xl border px-3.5 py-2 font-mono text-xs ${
                        isDark
                          ? "border-white/15 bg-[#0D0E12] text-white"
                          : "border-[#E4DFDA] bg-white text-[#161719]"
                      }`}
                    >
                      <span>sip.gramvoice.com • Ext 1006</span>
                      <button
                        type="button"
                        onClick={handleCopySip}
                        className="inline-flex items-center gap-1 rounded-md bg-[#FF9C4B]/20 px-2 py-0.5 text-[11px] font-bold text-[#7A4218] dark:text-[#FF9C4B]"
                      >
                        <Copy className="h-3 w-3" />
                        {copied ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0C513F] px-3 py-1 font-mono text-[11px] font-bold text-[#34D399]">
                      <Wifi className="h-3 w-3" />
                      Auto-Provisioned
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => selectStep(3)}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border-2 border-[#161719] bg-[#0C513F] px-6 text-sm font-bold text-white shadow-[0_4px_0_#161719] transition-transform active:translate-y-[2px]"
                >
                  Connect &amp; Go Live
                  <ArrowRight className="h-4 w-4" />
                </button>
              </m.div>
            )}

            {active === 3 && (
              <m.div
                key="step-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center"
              >
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0C513F] dark:text-[#34D399]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#34D399]" />
                    Step 04 Preview • Line Active
                  </span>
                  <h4 className="font-display text-xl font-extrabold">
                    <span className="font-mono">{selectedNumber.number}</span> is ready for calls!
                  </h4>
                  <p className={isDark ? "text-sm text-white/70" : "text-sm text-[#67676A]"}>
                    Receive calls on your physical IP deskphone or desktop softphone with full call logs.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => selectStep(0)}
                    className={`inline-flex h-11 items-center rounded-full border-2 px-5 text-sm font-bold transition-colors ${
                      isDark
                        ? "border-white/20 text-white hover:bg-white/10"
                        : "border-[#161719]/20 bg-white text-[#161719] hover:border-[#161719]"
                    }`}
                  >
                    Replay Steps
                  </button>
                  <Link
                    href="/devices"
                    className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-[#161719] bg-[#FF9C4B] px-6 text-sm font-extrabold text-[#161719] shadow-[0_4px_0_#161719] transition-transform active:translate-y-[2px]"
                  >
                    Get Your Number Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
        </div>
      </div>
    </section>
  );
}
