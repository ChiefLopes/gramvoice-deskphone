"use client";

import { formatNaira, type OrderSummary } from "@/lib/device-order";
import { formatPhoneNumber } from "@/lib/utils";

export default function OrderSummaryCard({
  summary,
  ctaLabel,
  onCtaClick,
  ctaDisabled,
  selectedNumbers,
  organizationName,
  errorMessage,
}: {
  summary: OrderSummary;
  ctaLabel: string;
  onCtaClick: () => void;
  ctaDisabled?: boolean;
  selectedNumbers?: string[];
  organizationName?: string;
  errorMessage?: string | null;
}) {
  const monthlyLines = summary.monthlyLines ?? [];

  return (
    <div className="flex h-fit w-full flex-col gap-4 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-surface-raised px-[22px] py-[30px] lg:sticky lg:top-24 lg:w-[478px]">
      <div className="flex flex-col gap-1.5" style={{ fontFamily: "Arial" }}>
        <span className="text-fg/70" style={{ fontSize: "18px", lineHeight: "24px", letterSpacing: "-0.16px" }}>
          Bill of materials
        </span>
        <span className="text-fg" style={{ fontSize: "28px", lineHeight: "1.2" }}>
          Order summary
        </span>
      </div>

      <div className="h-px w-full bg-fg/10" />

      <div className="flex flex-col gap-2.5" style={{ fontFamily: "Arial", fontSize: "16px", letterSpacing: "-0.28px" }}>
        {summary.lines.map((line) => (
          <div key={line.label} className="flex items-center justify-between gap-4">
            <span className="text-fg/60">{line.label}</span>
            <span className="shrink-0 text-fg/90">{formatNaira(line.amount)}</span>
          </div>
        ))}
      </div>

      {/* Selected Numbers & Org Preview */}
      {((selectedNumbers && selectedNumbers.length > 0) || organizationName) && (
        <>
          <div className="h-px w-full bg-fg/10" />
          <div className="flex flex-col gap-2" style={{ fontFamily: "Arial" }}>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-fg/50">
              Provisioning Details
            </span>
            {organizationName && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-fg/70">Organization</span>
                <span className="truncate max-w-[220px] font-medium text-fg">{organizationName}</span>
              </div>
            )}
            {selectedNumbers && selectedNumbers.length > 0 && selectedNumbers.map((num, i) => (
              <div key={num} className="flex items-center justify-between text-sm">
                <span className="text-fg/70">Line {i + 1}</span>
                <span className="font-mono text-fg font-medium">{formatPhoneNumber(num)}</span>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="h-px w-full bg-fg/10" />

      <div
        className="flex items-center justify-between text-fg"
        style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.16px" }}
      >
        <span>Total due today</span>
        <span>{formatNaira(summary.oneTimeTotal)}</span>
      </div>

      {monthlyLines.length > 0 && (
        <>
          <div className="h-px w-full bg-fg/10" />

          <div className="flex flex-col gap-1.5" style={{ fontFamily: "Arial", fontSize: "16px", letterSpacing: "-0.28px" }}>
            <span className="text-fg/60">Monthly Unlimited plan (optional)</span>
            {monthlyLines.map((line) => (
              <div key={line.label} className="flex items-center justify-between gap-4">
                <span className="text-fg/60">{line.label}</span>
                <span className="shrink-0 text-fg/90">{formatNaira(line.amount)}</span>
              </div>
            ))}
          </div>

          <div className="h-px w-full bg-fg/10" />

          <div
            className="flex items-center justify-between"
            style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.16px" }}
          >
            <span className="text-fg">Monthly Unlimited</span>
            <span className="font-bold text-accent">{formatNaira(summary.monthlyTotal)}</span>
          </div>
          <p className="text-fg/50" style={{ fontFamily: "Arial", fontSize: "13px", lineHeight: "1.5" }}>
            Not charged today. Turn it on per number after you order, or choose Pay As You Go instead.
          </p>
        </>
      )}

      {errorMessage && (
        <div className="rounded-[8px] bg-accent/10 border border-accent/30 p-2.5 text-center">
          <p className="text-xs font-semibold text-accent">{errorMessage}</p>
        </div>
      )}

      <button
        type="button"
        onClick={onCtaClick}
        disabled={ctaDisabled}
        className="mt-2 flex h-[48px] w-full items-center justify-center rounded-[7px] bg-[#FF9C4B] text-white transition-colors hover:bg-fg hover:text-surface disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#FF9C4B] disabled:hover:text-white"
        style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.54px" }}
      >
        {ctaLabel}
      </button>
    </div>
  );
}
