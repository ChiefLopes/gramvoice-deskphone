"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, useInView, useMotionValueEvent, useScroll } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  CreditCard,
  MonitorSmartphone,
  Phone,
  Settings,
  Zap,
} from "lucide-react";
import ScrollReveal from "@/components/ui/scroll-reveal";
import type { HeroSurface } from "@/components/landing/hero-section";

const capabilities = [
  { icon: Phone, label: "Nigerian business numbers" },
  { icon: Zap, label: "Instant SIP credentials" },
  { icon: MonitorSmartphone, label: "Works with any SIP device" },
  { icon: BarChart3, label: "Dashboard & call logs" },
];

const workflowSteps = [
  {
    id: "number",
    icon: Phone,
    title: "Choose your Nigerian number",
    summary:
      "Browse available Lagos, Abuja, or nationwide DID numbers and pick one that fits your business.",
    detail: "Instant availability check by address or city.",
    badge: "DID Numbers",
    href: "/devices",
    cta: "Browse numbers",
    stats: [
      { label: "Active Lines", value: "10", delta: "+2 this wk" },
      { label: "Total Calls", value: "1,456", delta: "+7.8%" },
      { label: "Answer Rate", value: "96.4%", delta: "HD SIP" },
    ],
    chartSubtitle: "Today: 234 mins • Peak 11 AM – 1 PM",
    chartDelta: "+17.0%",
    bars: [32, 46, 40, 58, 52, 68, 86, 62, 74, 92, 64, 48],
    accentBars: [6, 9],
    lineNumber: "+234 1 888 0420",
    lineMeta: "Ext 1006 • Lagos HQ",
  },
  {
    id: "payment",
    icon: CreditCard,
    title: "Complete checkout in minutes",
    summary:
      "Pay once for hardware or activate a virtual line—your SIP account is provisioned right after payment.",
    detail: "No paperwork delays or multi-week carrier wait times.",
    badge: "SIP Provisioning",
    href: "/register",
    cta: "Create account",
    stats: [
      { label: "Active Lines", value: "14", delta: "+4 provisioned" },
      { label: "Total Calls", value: "1,890", delta: "+14.2%" },
      { label: "Answer Rate", value: "98.2%", delta: "Auto Auth" },
    ],
    chartSubtitle: "Today: 312 mins • Instant SIP Auth",
    chartDelta: "+24.5%",
    bars: [44, 62, 54, 78, 70, 88, 66, 94, 82, 74, 58, 68],
    accentBars: [3, 7],
    lineNumber: "+234 9 888 0192",
    lineMeta: "Ext 1012 • Abuja Desk",
  },
  {
    id: "connect",
    icon: Settings,
    title: "Plug in or sign into desktop",
    summary:
      "Get pre-configured IP deskphones ready for Ethernet, or copy your SIP credentials into any desktop softphone.",
    detail: "Track call volume, wallet balance, and extensions in real time.",
    badge: "Call Logs & Status",
    href: "/#how",
    cta: "View dashboard",
    stats: [
      { label: "Active Lines", value: "18", delta: "All synced" },
      { label: "Total Calls", value: "2,340", delta: "+22.1%" },
      { label: "Answer Rate", value: "99.1%", delta: "Desktop + IP" },
    ],
    chartSubtitle: "Today: 408 mins • Desktop & IP Sync",
    chartDelta: "+31.2%",
    bars: [50, 42, 68, 84, 90, 72, 78, 88, 96, 80, 74, 86],
    accentBars: [4, 8],
    lineNumber: "+234 1 888 0101",
    lineMeta: "Ext 1001 • Support Desk",
  },
];

export default function OverviewSection({
  surface = "light",
}: {
  surface?: HeroSurface;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const consoleRef = useRef<HTMLDivElement>(null);
  const manualLockUntilRef = useRef(0);
  const [activeStep, setActiveStep] = useState(0);
  const current = workflowSteps[activeStep];
  const isDark = surface === "dark";
  const chartInView = useInView(consoleRef, { once: true, amount: 0.25 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (typeof window === "undefined") return;
    if (Date.now() < manualLockUntilRef.current) return;
    const stepIdx = Math.min(2, Math.max(0, Math.floor(latest * 2.99)));
    setActiveStep((prev) => (prev === stepIdx ? prev : stepIdx));
  });

  const selectStep = (idx: number) => {
    setActiveStep(idx);
    if (typeof window !== "undefined" && sectionRef.current) {
      manualLockUntilRef.current = Date.now() + 900;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(
        sectionRef.current.offsetHeight - window.innerHeight,
        1
      );
      const targetProgress = idx === 0 ? 0.04 : idx === 1 ? 0.45 : 0.88;
      window.scrollTo({
        top: sectionTop + scrollable * targetProgress,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      {/* Business calling, made simple — Deep Forest Green Sticker Ribbon */}
      <section className="relative border-y-2 border-[#161719] bg-[#0C513F] text-white">
        <ScrollReveal
          variant="rise"
          className="mx-auto flex w-full max-w-[1400px] flex-col items-start justify-between gap-5 px-5 py-7 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-[#FF9C4B] ring-2 ring-[#161719]" />
            <h2 className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
              Business calling, made simple
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {capabilities.map(({ icon: Icon, label }) => (
              <m.div
                key={label}
                whileHover={{ y: -2, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#161719] bg-[#FAF6F3] px-3.5 py-1.5 text-xs font-bold text-[#161719] shadow-[0_3px_0_#161719] sm:text-sm">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FF9C4B] text-[#161719]">
                  <Icon className="h-3 w-3" />
                </span>
                <span>{label}</span>
              </m.div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* How it works — Asymmetric Split Showcase with Scroll-Driven Progression */}
      <section
        ref={sectionRef}
        id="how"
        data-surface={isDark ? "dark" : "light"}
        className={`relative h-[210vh] transition-colors duration-300 ${
          isDark ? "bg-[#090A0D] text-white" : "bg-[#FAF6F3] text-[#161719]"
        }`}>
        <div className="sticky top-14 flex min-h-[calc(100svh-3.5rem)] items-center overflow-hidden py-6 lg:py-12">
        {/* Playful, Mature Editorial Soundwave & Handset Backdrop */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true">
          <Image
            src="/overview-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            className={`object-cover object-center transition-opacity duration-500 ${
              isDark ? "opacity-15" : "opacity-65"
            }`}
          />
          {isDark ? (
            <div className="absolute inset-0 bg-gradient-to-b from-[#090A0D] via-[#090A0D]/75 to-[#090A0D]" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6F3] via-[#FAF6F3]/45 to-[#FAF6F3]" />
          )}
        </div>

        <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
          {/* Asymmetric Editorial Header */}
          <ScrollReveal
            variant="rise"
            className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
            <h2
              className={`font-display max-w-[18ch] font-extrabold tracking-tight ${
                isDark ? "text-white" : "text-[#161719]"
              }`}
              style={{
                fontSize: "clamp(30px, 4.2vw, 54px)",
                lineHeight: "1.05",
              }}>
              Everything you need for{" "}
              <span className="relative inline-block">
                clear
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 16"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 w-full text-[#FF9C4B]">
                  <path
                    d="M3 11C32 3 72 14 117 6"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              business calls
            </h2>
            <p
              className={`max-w-[46ch] text-base font-medium leading-relaxed ${
                isDark ? "text-white/75" : "text-[#67676A]"
              }`}>
              GramVoice Deskphone pairs reliable internet calling with a clean
              control dashboard—manage your numbers, call logs, and team
              extensions from one place.
            </p>
          </ScrollReveal>

          {/* Interactive 12-Column Split: Tactile Step Selector + Desktop Dashboard Frame */}
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-10">
            {/* Mobile Compact Step Switcher (< lg) */}
            <div className="flex flex-col gap-2.5 lg:hidden">
              <div className="grid grid-cols-3 gap-2">
                {workflowSteps.map((step, idx) => {
                  const active = idx === activeStep;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => selectStep(idx)}
                      aria-pressed={active}
                      className={`rounded-full border-2 px-2.5 py-1.5 text-[11px] font-extrabold transition-all active:scale-95 ${
                        active
                          ? "border-[#161719] bg-[#FF9C4B] text-[#161719] shadow-[0_2px_0_#161719]"
                          : isDark
                          ? "border-white/15 bg-[#14151B] text-white/75"
                          : "border-[#E4DFDA] bg-white text-[#67676A]"
                      }`}
                    >
                      0{idx + 1} · {step.badge.split(" ")[0]}
                    </button>
                  );
                })}
              </div>
              <p
                className={`rounded-xl border px-3.5 py-2 text-xs font-medium ${
                  isDark
                    ? "border-white/15 bg-[#14151B]/90 text-white/80"
                    : "border-[#161719]/15 bg-white/90 text-[#161719]"
                }`}
              >
                <strong className="font-extrabold">{current.title}:</strong>{" "}
                {current.summary}
              </p>
            </div>

            {/* Left: Interactive Step Cards (Desktop) */}
            <ScrollReveal
              variant="rise"
              className="hidden flex-col gap-3.5 lg:col-span-5 lg:flex">
              {workflowSteps.map((step, idx) => {
                const Icon = step.icon;
                const active = idx === activeStep;
                return (
                  <m.button
                    key={step.id}
                    type="button"
                    whileHover={active ? undefined : { x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => selectStep(idx)}
                    aria-pressed={active}
                    className={`group flex w-full items-start gap-4 rounded-2xl border-2 p-5 text-left backdrop-blur-sm transition-all ${
                      active
                        ? "border-[#161719] bg-white text-[#161719] shadow-[0_6px_0_#161719]"
                        : isDark
                          ? "border-white/15 bg-[#111216]/85 text-white hover:border-white/30"
                          : "border-[#E4DFDA] bg-white/85 text-[#161719] hover:border-[#161719]/40 hover:bg-white"
                    }`}>
                    <div
                      className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 transition-colors ${
                        active
                          ? "border-[#161719] bg-[#FF9C4B] text-[#161719]"
                          : isDark
                            ? "border-white/15 bg-white/5 text-white/70 group-hover:text-white"
                            : "border-[#E4DFDA] bg-[#FAF6F3] text-[#67676A] group-hover:text-[#161719]"
                      }`}>
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={`font-display text-lg font-extrabold tracking-tight ${
                            active || !isDark ? "text-[#161719]" : "text-white"
                          }`}>
                          {step.title}
                        </h3>
                        {active && (
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0C513F] text-white">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        )}
                      </div>
                      <p
                        className={`mt-1.5 text-sm leading-relaxed ${
                          active || !isDark ? "text-[#67676A]" : "text-white/70"
                        }`}>
                        {step.summary}
                      </p>
                      {active && (
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E4DFDA] pt-3">
                          <span className="font-mono text-xs font-semibold text-[#0C513F]">
                            {step.detail}
                          </span>
                          {step.href !== "/#how" && (
                            <Link
                              href={step.href}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-full bg-[#161719] px-3 py-1 text-xs font-bold text-white transition-colors hover:bg-[#FF9C4B] hover:text-[#161719]">
                              {step.cta}
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  </m.button>
                );
              })}
            </ScrollReveal>

            {/* Right: Theme-Aware Desktop Console Window with Lively Animated Charts */}
            <ScrollReveal variant="scale" delay={100} className="lg:col-span-7">
              <div
                ref={consoleRef}
                data-surface={isDark ? "dark" : "light"}
                className={`overflow-hidden rounded-[24px] border-2 transition-colors duration-300 ${
                  isDark
                    ? "border-white/15 bg-[#111216] shadow-[0_12px_0_#26172E,0_28px_60px_rgba(0,0,0,0.55)]"
                    : "border-[#161719] bg-white shadow-[0_12px_0_#161719,0_28px_60px_rgba(22,23,25,0.14)]"
                }`}>
                {/* Browser / Desktop Window Chrome */}
                <div
                  className={`flex items-center justify-between border-b-2 px-4 py-3 ${
                    isDark
                      ? "border-white/10 bg-[#26172E] text-white"
                      : "border-[#161719] bg-[#FAF6F3] text-[#161719]"
                  }`}>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF9C4B] ring-1 ring-[#161719]/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0C513F]" />
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        isDark ? "bg-white/30" : "bg-[#161719]/20"
                      }`}
                    />
                  </div>
                  <span className="font-mono text-[11px] font-bold">
                    GramVoice Console — {current.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0C513F] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#34D399]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                    Live
                  </span>
                </div>

                {/* Theme-Aware Interactive Console Body */}
                <div
                  className={`grid grid-cols-12 gap-4 p-4 sm:p-5 ${
                    isDark
                      ? "bg-[#0D0E12] text-white"
                      : "bg-white text-[#161719]"
                  }`}>
                  {/* Mini Sidebar */}
                  <div
                    className={`col-span-4 hidden flex-col justify-between rounded-2xl border p-3.5 sm:flex ${
                      isDark
                        ? "border-white/10 bg-[#14151B]"
                        : "border-[#E4DFDA] bg-[#FAF6F3]"
                    }`}>
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF9C4B] text-xs font-extrabold text-[#161719]">
                          G
                        </span>
                        <div>
                          <p className="font-display text-xs font-extrabold leading-none">
                            GramVoice
                          </p>
                          <p
                            className={`text-[10px] ${
                              isDark ? "text-white/50" : "text-[#67676A]"
                            }`}>
                            Deskphones
                          </p>
                        </div>
                      </div>

                      <div className="rounded-lg bg-[#FF9C4B] px-2.5 py-1.5 text-center text-[11px] font-extrabold text-[#161719]">
                        + Buy Number
                      </div>

                      <div className="space-y-1 pt-1 text-[11px] font-semibold">
                        {[
                          { label: "Overview", match: "Call Logs & Status" },
                          { label: "My Numbers", match: "DID Numbers" },
                          { label: "SIP & Auth", match: "SIP Provisioning" },
                          { label: "Call Logs", match: "Call Logs & Status" },
                        ].map((item) => {
                          const highlighted = current.badge === item.match;
                          return (
                            <div
                              key={item.label}
                              className={`rounded-lg px-2.5 py-1.5 transition-colors ${
                                highlighted
                                  ? isDark
                                    ? "bg-white/10 text-white"
                                    : "bg-white text-[#161719] ring-1 ring-[#161719]/10"
                                  : isDark
                                    ? "text-white/55"
                                    : "text-[#67676A]"
                              }`}>
                              {item.label}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div
                      className={`rounded-xl border p-2.5 ${
                        isDark
                          ? "border-white/10 bg-[#0D0E12]"
                          : "border-[#E4DFDA] bg-white"
                      }`}>
                      <p
                        className={`text-[9px] font-bold uppercase tracking-wider ${
                          isDark ? "text-white/50" : "text-[#67676A]"
                        }`}>
                        Credit Balance
                      </p>
                      <p className="mt-0.5 font-mono text-xs font-extrabold">
                        NGN 12,500
                      </p>
                    </div>
                  </div>

                  {/* Main Dashboard Area */}
                  <div className="col-span-12 space-y-3.5 sm:col-span-8">
                    <div className="grid grid-cols-3 gap-2.5">
                      {current.stats.map((stat) => (
                        <m.div
                          key={`${current.id}-${stat.label}`}
                          initial={{ opacity: 0.6, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25 }}
                          className={`rounded-xl border p-3 ${
                            isDark
                              ? "border-white/10 bg-[#14151B]"
                              : "border-[#E4DFDA] bg-[#FAF6F3]"
                          }`}>
                          <p
                            className={`text-[10px] font-semibold ${
                              isDark ? "text-white/55" : "text-[#67676A]"
                            }`}>
                            {stat.label}
                          </p>
                          <p className="mt-1 font-mono text-base font-extrabold tabular-nums">
                            {stat.value}
                          </p>
                          <p
                            className={`mt-0.5 text-[10px] font-semibold ${
                              isDark ? "text-[#34D399]" : "text-[#047857]"
                            }`}>
                            {stat.delta}
                          </p>
                        </m.div>
                      ))}
                    </div>

                    <div
                      className={`rounded-xl border p-3.5 ${
                        isDark
                          ? "border-white/10 bg-[#14151B]"
                          : "border-[#E4DFDA] bg-[#FAF6F3]"
                      }`}>
                      <div className="mb-3 flex items-center justify-between">
                        <div>
                          <p className="font-display text-xs font-extrabold">
                            Call Traffic &amp; Minutes
                          </p>
                          <p
                            className={`text-[10px] ${
                              isDark ? "text-white/55" : "text-[#67676A]"
                            }`}>
                            {current.chartSubtitle}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#0C513F] px-2 py-0.5 font-mono text-[10px] font-bold text-[#34D399]">
                          {current.chartDelta}
                        </span>
                      </div>
                      <div className="flex h-24 items-end gap-1.5">
                        {current.bars.map((pct, idx) => {
                          const accentBar = current.accentBars.includes(idx);
                          return (
                            <m.div
                              key={idx}
                              initial={{ height: "12%" }}
                              animate={{
                                height: chartInView ? `${pct}%` : "12%",
                              }}
                              whileHover={{ scaleY: 1.08 }}
                              transition={{
                                type: "spring",
                                stiffness: 230,
                                damping: 20,
                                delay: idx * 0.025,
                              }}
                              style={{ transformOrigin: "bottom" }}
                              className={`flex-1 rounded-t-md ${
                                accentBar
                                  ? "bg-[#FF9C4B]"
                                  : isDark
                                  ? "bg-white/15 hover:bg-white/30"
                                  : "bg-[#161719]/15 hover:bg-[#161719]/30"
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${
                        isDark
                          ? "border-white/10 bg-[#14151B]"
                          : "border-[#E4DFDA] bg-[#FAF6F3]"
                      }`}>
                      <div>
                        <p className="font-mono text-xs font-bold">
                          {current.lineNumber}
                        </p>
                        <p
                          className={`text-[10px] ${
                            isDark ? "text-white/55" : "text-[#67676A]"
                          }`}>
                          {current.lineMeta}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0C513F] px-2.5 py-1 font-mono text-[10px] font-bold text-[#34D399]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34D399]" />
                        Connected
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
