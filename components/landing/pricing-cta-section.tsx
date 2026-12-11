"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Minus,
  PhoneIncoming,
  PhoneMissed,
  PhoneOutgoing,
  Plus,
  Sparkles,
} from "lucide-react";
import type { HeroSurface } from "@/components/landing/hero-section";

type CallFilter = "incoming" | "outgoing" | "missed";

const CALL_PREVIEWS: Record<
  CallFilter,
  {
    label: string;
    badgeBg: string;
    badgeText: string;
    icon: typeof PhoneIncoming;
    summary: string;
    rows: { number: string; ext: string; time: string; status: string }[];
  }
> = {
  incoming: {
    label: "Incoming",
    badgeBg: "#FF9C4B",
    badgeText: "#161719",
    icon: PhoneIncoming,
    summary: "Route inbound Nigerian DID calls to your deskphone or desktop app.",
    rows: [
      { number: "+234 803 412 8890", ext: "Ext 1001 · Sales", time: "04:18", status: "Answered" },
      { number: "+234 1 888 0420", ext: "Ext 1006 · Lagos HQ", time: "02:45", status: "HD Audio" },
    ],
  },
  outgoing: {
    label: "Outgoing",
    badgeBg: "#0C513F",
    badgeText: "#FFFFFF",
    icon: PhoneOutgoing,
    summary: "Display your official business caller ID on every outbound call.",
    rows: [
      { number: "+234 9 888 0192", ext: "Abuja Client Desk", time: "06:12", status: "Completed" },
      { number: "+234 809 554 1102", ext: "Vendor Follow-up", time: "01:54", status: "Completed" },
    ],
  },
  missed: {
    label: "Missed",
    badgeBg: "#26172E",
    badgeText: "#FFFFFF",
    icon: PhoneMissed,
    summary: "Never lose a lead—missed calls trigger instant alerts and voicemail logs.",
    rows: [
      { number: "+234 701 992 3304", ext: "After-hours Queue", time: "0:18 VM", status: "Transcribed" },
      { number: "+234 812 309 7741", ext: "Ext 1002 · Support", time: "Callback", status: "Queued" },
    ],
  },
};

export default function PricingCtaSection({
  surface = "light",
  monthlyFeeLabel = "₦5,000",
}: {
  surface?: HeroSurface;
  monthlyFeeLabel?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<CallFilter>("incoming");
  const [lines, setLines] = useState(1);

  const isDark = surface === "dark";
  const activePreview = CALL_PREVIEWS[filter];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const tagYLeft = useTransform(scrollYProgress, [0, 1], [24, -28]);
  const tagYRight = useTransform(scrollYProgress, [0, 1], [-20, 26]);

  return (
    <section
      ref={sectionRef}
      data-surface={isDark ? "dark" : "light"}
      className={`relative overflow-hidden border-t-2 py-16 transition-colors duration-300 lg:py-24 ${
        isDark
          ? "border-white/10 bg-[#0D0E12] text-white"
          : "border-[#161719]/10 bg-white text-[#161719]"
      }`}
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Main Editorial Showcase Card */}
        <div
          className={`relative overflow-hidden rounded-[28px] border-2 px-6 pt-12 sm:px-10 lg:px-14 lg:pt-16 ${
            isDark
              ? "border-white/15 bg-[#14151B] shadow-[0_14px_0_#26172E]"
              : "border-[#161719] bg-[#FAF6F3] shadow-[0_14px_0_#161719]"
          }`}
        >
          {/* Floating Parallax Cursor Tags (Desktop) */}
          <motion.button
            type="button"
            style={{ y: tagYLeft }}
            onClick={() => setFilter("incoming")}
            className="absolute left-8 top-10 hidden items-center gap-1.5 rounded-full border-2 border-[#161719] bg-[#FF9C4B] px-3.5 py-1.5 text-xs font-extrabold text-[#161719] shadow-[0_3px_0_#161719] transition-transform hover:scale-105 lg:inline-flex"
          >
            <PhoneIncoming className="h-3.5 w-3.5" />
            Incoming
          </motion.button>

          <motion.button
            type="button"
            style={{ y: tagYRight }}
            onClick={() => setFilter("outgoing")}
            className="absolute right-8 top-14 hidden items-center gap-1.5 rounded-full border-2 border-[#161719] bg-[#0C513F] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-[0_3px_0_#161719] transition-transform hover:scale-105 lg:inline-flex"
          >
            <PhoneOutgoing className="h-3.5 w-3.5 text-[#34D399]" />
            Outgoing
          </motion.button>

          {/* Centered Editorial Heading */}
          <div className="mx-auto max-w-[780px] text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#161719] bg-[#26172E] px-3.5 py-1 text-xs font-bold text-white shadow-[0_3px_0_#161719]">
              <Sparkles className="h-3.5 w-3.5 text-[#FF9C4B]" />
              TRANSPARENT MONTHLY PRICING
            </span>

            <h2
              className={`font-display font-extrabold tracking-tight ${
                isDark ? "text-white" : "text-[#161719]"
              }`}
              style={{ fontSize: "clamp(30px, 4.4vw, 56px)", lineHeight: "1.06" }}
            >
              Get a Business deskphone for as low as{" "}
              <span className="relative inline-block rounded-2xl border-2 border-[#161719] bg-[#FF9C4B] px-3 py-0.5 text-[#161719] shadow-[0_4px_0_#161719]">
                {monthlyFeeLabel}
              </span>
              /month
            </h2>

            {/* Line Counter + Dual CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <div
                className={`inline-flex h-12 items-center gap-3 rounded-full border-2 px-3 ${
                  isDark
                    ? "border-white/15 bg-[#0D0E12] text-white"
                    : "border-[#161719] bg-white text-[#161719]"
                }`}
              >
                <button
                  type="button"
                  aria-label="Decrease lines"
                  onClick={() => setLines((l) => Math.max(1, l - 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF9C4B]/20 transition-colors hover:bg-[#FF9C4B] hover:text-[#161719]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[84px] font-mono text-xs font-extrabold">
                  {lines} {lines === 1 ? "Line" : "Lines"}
                </span>
                <button
                  type="button"
                  aria-label="Increase lines"
                  onClick={() => setLines((l) => Math.min(25, l + 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF9C4B]/20 transition-colors hover:bg-[#FF9C4B] hover:text-[#161719]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <Link
                href="/devices"
                className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-[#161719] bg-[#FF9C4B] px-6 text-sm font-extrabold text-[#161719] shadow-[0_4px_0_#161719] transition-all hover:bg-[#E88A3F] active:translate-y-[2px]"
              >
                Order {lines === 1 ? "Deskphone" : `${lines} Lines`}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/register"
                className={`inline-flex h-12 items-center rounded-full border-2 px-6 text-sm font-bold transition-colors ${
                  isDark
                    ? "border-[#0C513F] bg-[#0C513F]/30 text-[#34D399] hover:bg-[#0C513F]/50"
                    : "border-[#0C513F] bg-white text-[#0C513F] hover:bg-[#0C513F] hover:text-white"
                }`}
              >
                Create Account
              </Link>
            </div>
          </div>

          {/* Bottom Bleed Preview: Interactive Call-Type Explorer Window */}
          <div
            className={`mx-auto mt-10 max-w-[1040px] overflow-hidden rounded-t-[22px] border-2 border-b-0 ${
              isDark
                ? "border-white/15 bg-[#0D0E12]"
                : "border-[#161719] bg-white"
            }`}
          >
            {/* Filter Tabs */}
            <div
              className={`flex flex-wrap items-center justify-between gap-3 border-b-2 px-4 py-3 sm:px-6 ${
                isDark
                  ? "border-white/10 bg-[#26172E]"
                  : "border-[#161719] bg-[#FAF6F3]"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                {(Object.keys(CALL_PREVIEWS) as CallFilter[]).map((key) => {
                  const item = CALL_PREVIEWS[key];
                  const Icon = item.icon;
                  const active = filter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setFilter(key)}
                      className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-xs font-bold transition-all active:scale-95 ${
                        active
                          ? "border-[#161719] bg-[#FF9C4B] text-[#161719] shadow-[0_2px_0_#161719]"
                          : isDark
                          ? "border-white/15 bg-white/5 text-white/75 hover:text-white"
                          : "border-[#E4DFDA] bg-white text-[#67676A] hover:text-[#161719]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-[11px] font-bold opacity-75">
                {activePreview.summary}
              </span>
            </div>

            {/* Live Call Rows */}
            <div className="p-4 sm:p-6">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={filter}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                >
                  {activePreview.rows.map((row) => (
                    <div
                      key={row.number}
                      className={`flex items-center justify-between rounded-2xl border p-4 ${
                        isDark
                          ? "border-white/10 bg-[#14151B]"
                          : "border-[#E4DFDA] bg-[#FAF6F3]"
                      }`}
                    >
                      <div>
                        <p className="font-mono text-sm font-extrabold">
                          {row.number}
                        </p>
                        <p
                          className={`mt-0.5 text-xs ${
                            isDark ? "text-white/60" : "text-[#67676A]"
                          }`}
                        >
                          {row.ext} • {row.time}
                        </p>
                      </div>
                      <span className="rounded-full bg-[#0C513F] px-3 py-1 font-mono text-[11px] font-bold text-[#34D399]">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
