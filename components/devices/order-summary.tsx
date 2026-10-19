"use client";

import { formatNaira, type OrderSummary } from "@/lib/device-order";

export default function OrderSummaryCard({
  summary,
  ctaLabel,
  onCtaClick,
  ctaDisabled,
}: {
  summary: OrderSummary;
  ctaLabel: string;
  onCtaClick: () => void;
  ctaDisabled?: boolean;
}) {
  const monthlyLines = summary.monthlyLines ?? [];

  return (
    <div className="flex h-fit w-full flex-col gap-4 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-[#0D0D10] px-[22px] py-[30px] lg:sticky lg:top-24 lg:w-[478px]">
      <div className="flex flex-col gap-1.5" style={{ fontFamily: "Arial" }}>
        <span className="text-white/70" style={{ fontSize: "18px", lineHeight: "24px", letterSpacing: "-0.16px" }}>
          Bill of materials
        </span>
        <span className="text-white" style={{ fontSize: "28px", lineHeight: "1.2" }}>
          Order summary
        </span>
      </div>

      <div className="h-px w-full bg-white/10" />

      <div className="flex flex-col gap-2.5" style={{ fontFamily: "Arial", fontSize: "16px", letterSpacing: "-0.28px" }}>
        {summary.lines.map((line) => (
          <div key={line.label} className="flex items-center justify-between gap-4">
            <span className="text-white/60">{line.label}</span>
            <span className="shrink-0 text-white/90">{formatNaira(line.amount)}</span>
          </div>
        ))}
      </div>

      <div className="h-px w-full bg-white/10" />

      <div
        className="flex items-center justify-between text-white"
        style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.16px" }}
      >
        <span>Total due today</span>
        <span>{formatNaira(summary.oneTimeTotal)}</span>
      </div>

      {monthlyLines.length > 0 && (
        <>
          <div className="h-px w-full bg-white/10" />

          <div className="flex flex-col gap-1.5" style={{ fontFamily: "Arial", fontSize: "16px", letterSpacing: "-0.28px" }}>
            <span className="text-white/60">Monthly Unlimited plan (optional)</span>
            {monthlyLines.map((line) => (
              <div key={line.label} className="flex items-center justify-between gap-4">
                <span className="text-white/60">{line.label}</span>
                <span className="shrink-0 text-white/90">{formatNaira(line.amount)}</span>
              </div>
            ))}
          </div>

          <div className="h-px w-full bg-white/10" />

          <div
            className="flex items-center justify-between"
            style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.16px" }}
          >
            <span className="text-white">Monthly Unlimited</span>
            <span className="font-bold text-[#FF9C4B]">{formatNaira(summary.monthlyTotal)}</span>
          </div>
          <p className="text-white/50" style={{ fontFamily: "Arial", fontSize: "13px", lineHeight: "1.5" }}>
            Not charged today. Turn it on per number after you order, or choose Pay As You Go instead.
          </p>
        </>
      )}

      <button
        type="button"
        onClick={onCtaClick}
        disabled={ctaDisabled}
        className="mt-2 flex h-[48px] w-full items-center justify-center rounded-[7px] bg-[#FF9C4B] text-white transition-colors hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#FF9C4B] disabled:hover:text-white"
        style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.54px" }}
      >
        {ctaLabel}
      </button>
    </div>
  );
}
