"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircleQuestion,
  Minus,
  Plus,
  Sparkles,
} from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

const defaultFaqs: FaqItem[] = [
  {
    question: "What is a DID number?",
    answer:
      "A DID (Direct Inward Dialing) number is a virtual phone number that allows you to receive calls directly without a physical phone line. It routes calls over the internet to your device.",
  },
  {
    question: "How quickly can I get started?",
    answer:
      "You can start immediately. Simply choose your number, complete payment, and you'll receive your SIP credentials instantly.",
  },
  {
    question: "What devices can I use?",
    answer:
      "You can use any SIP-compatible device including IP deskphones, softphone apps on computers, or mobile apps on iOS and Android devices.",
  },
  {
    question: "Can I port my existing number?",
    answer:
      "Currently, we provide new Nigerian DID numbers. Number porting may be available in the future. Contact our support team for more information.",
  },
  {
    question: "What's included in the monthly fee?",
    answer:
      "The monthly fee includes your DID number, SIP account access, call logs, dashboard access, and basic support. Call charges are separate and billed based on usage.",
  },
];

export default function FAQSection({
  items = defaultFaqs,
  heading = "Frequently Asked Questions",
  headingClassName,
  defaultExpandedIndex = 1,
  containerClassName = "mx-auto w-full max-w-[1400px]",
  surface,
}: {
  items?: FaqItem[];
  heading?: string;
  headingClassName?: string;
  defaultExpandedIndex?: number | null;
  containerClassName?: string;
  surface?: "light" | "dark";
} = {}) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(
    defaultExpandedIndex
  );

  const isDark = surface === "dark";
  const hasExplicitSurface = surface !== undefined;

  const toggleExpand = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      data-surface={hasExplicitSurface ? surface : undefined}
      className={`relative border-t-2 px-5 py-16 transition-colors duration-300 sm:px-8 lg:px-12 lg:py-24 ${
        hasExplicitSurface
          ? isDark
            ? "border-white/10 bg-[#090A0D] text-white"
            : "border-[#161719]/10 bg-[#FAF6F3] text-[#161719]"
          : "border-line bg-surface text-fg"
      }`}
    >
      <div className={containerClassName}>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Sticky Editorial Header & Support Card */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#161719] bg-[#0C513F] px-3.5 py-1 text-xs font-bold text-white shadow-[0_3px_0_#161719]">
              <Sparkles className="h-3.5 w-3.5 text-[#FF9C4B]" />
              GOT QUESTIONS?
            </span>

            <h2
              className={`font-display font-extrabold tracking-tight ${
                hasExplicitSurface
                  ? isDark
                    ? "text-white"
                    : "text-[#161719]"
                  : "text-fg"
              } ${headingClassName ?? ""}`}
              style={{
                fontSize: "clamp(30px, 4vw, 50px)",
                lineHeight: "1.06",
              }}
            >
              {heading}
            </h2>

            <p
              className={`mt-4 max-w-[42ch] text-base font-medium leading-relaxed ${
                hasExplicitSurface
                  ? isDark
                    ? "text-white/70"
                    : "text-[#67676A]"
                  : "text-fg-muted"
              }`}
            >
              Everything you need to know about Nigerian DID numbers, SIP
              provisioning, deskphone compatibility, and billing.
            </p>

            {/* Support Callout Card */}
            <div
              className={`mt-8 rounded-[22px] border-2 p-5 transition-colors ${
                hasExplicitSurface
                  ? isDark
                    ? "border-white/15 bg-[#14151B] shadow-[0_8px_0_#26172E]"
                    : "border-[#161719] bg-white shadow-[0_8px_0_#26172E]"
                  : "border-line-strong bg-surface-raised"
              }`}
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#161719] bg-[#FF9C4B] text-[#161719]">
                  <MessageCircleQuestion className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold">
                    Still have a question?
                  </h3>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      hasExplicitSurface
                        ? isDark
                          ? "text-white/65"
                          : "text-[#67676A]"
                        : "text-fg-muted"
                    }`}
                  >
                    Our Lagos &amp; Abuja team can help you pick the right DID
                    or configure your SIP deskphone.
                  </p>
                  <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#161719] bg-[#0C513F] px-4 py-1.5 text-xs font-bold text-white shadow-[0_2px_0_#161719] transition-transform active:translate-y-[1px]"
                    >
                      Contact Support
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/devices"
                      className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                        hasExplicitSurface
                          ? isDark
                            ? "text-white/80 hover:text-[#FF9C4B]"
                            : "text-[#161719] hover:text-[#A85F28]"
                          : "text-fg hover:text-accent"
                      }`}
                    >
                      Browse Devices →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Accordion Stack */}
          <div className="flex flex-col gap-3.5 lg:col-span-7">
            {items.map((faq, index) => {
              const isExpanded = expandedIndex === index;
              const numLabel = String(index + 1).padStart(2, "0");

              return (
                <div
                  key={faq.question}
                  onMouseEnter={() => setExpandedIndex(index)}
                  className={`overflow-hidden rounded-[20px] border-2 transition-all duration-200 ${
                    isExpanded
                      ? hasExplicitSurface
                        ? isDark
                          ? "border-white/25 bg-[#14151B] shadow-[0_8px_0_#26172E]"
                          : "border-[#161719] bg-white shadow-[0_8px_0_#161719]"
                        : "border-line-strong bg-surface-raised shadow-card"
                      : hasExplicitSurface
                      ? isDark
                        ? "border-white/10 bg-[#111216]/75 hover:border-white/25"
                        : "border-[#E4DFDA] bg-white/80 hover:border-[#161719]/40 hover:bg-white"
                      : "border-line bg-surface-raised/60 hover:border-line-strong"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpand(index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold transition-colors ${
                          isExpanded
                            ? "border-2 border-[#161719] bg-[#FF9C4B] text-[#161719]"
                            : hasExplicitSurface
                            ? isDark
                              ? "bg-white/10 text-white/70"
                              : "bg-[#FAF6F3] text-[#67676A]"
                            : "bg-surface-sunken text-fg-muted"
                        }`}
                      >
                        {numLabel}
                      </span>
                      <h3 className="font-display text-base font-extrabold tracking-tight sm:text-lg">
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isExpanded
                          ? "border-[#161719] bg-[#0C513F] text-white"
                          : hasExplicitSurface
                          ? isDark
                            ? "border-white/15 text-white/70"
                            : "border-[#E4DFDA] text-[#67676A]"
                          : "border-line text-fg-muted"
                      }`}
                    >
                      {isExpanded ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p
                          className={`px-5 pb-5 pl-[66px] text-sm leading-relaxed sm:px-6 sm:pb-6 sm:pl-[70px] sm:text-base ${
                            hasExplicitSurface
                              ? isDark
                                ? "text-white/75"
                                : "text-[#67676A]"
                              : "text-fg-muted"
                          }`}
                        >
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
