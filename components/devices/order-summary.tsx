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
    <div className="flex h-fit w-full flex-col toon-card gap-4 p-5 sm:p-6 lg:sticky lg:top-24 lg:w-[400px] lg:shrink-0">
      <div className="flex flex-col gap-1">
        <h2 className="toon-title text-2xl">Order summary</h2>
        <span className="text-sm font-medium text-fg-muted">Bill of materials</span>
      </div>

      <div className="h-px w-full bg-fg/10" />

      <div className="flex flex-col gap-2.5 text-[15px]">
        {summary.lines.map((line) => (
          <div key={line.label} className="flex items-center justify-between gap-4">
            <span className="text-fg-muted">{line.label}</span>
            <span className="shrink-0 font-semibold text-fg">{formatNaira(line.amount)}</span>
          </div>
        ))}
      </div>

      {/* Selected Numbers & Org Preview */}
      {((selectedNumbers && selectedNumbers.length > 0) || organizationName) && (
        <>
          <div className="h-px w-full bg-fg/10" />
          <div className="flex flex-col gap-2">
            <span className="text-sm font-bold text-fg">
              Provisioning Details
            </span>
            {organizationName && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-fg-muted">Organization</span>
                <span className="truncate max-w-[220px] font-medium text-fg">{organizationName}</span>
              </div>
            )}
            {selectedNumbers && selectedNumbers.length > 0 && selectedNumbers.map((num, i) => (
              <div key={num} className="flex items-center justify-between text-sm">
                <span className="text-fg-muted">Line {i + 1}</span>
                <span className="font-mono text-fg font-medium">{formatPhoneNumber(num)}</span>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="h-px w-full bg-fg/10" />

      <div
        className="flex items-center justify-between rounded-2xl border-2 border-[#161719] bg-[#0C513F] px-4 py-3 font-display text-lg font-extrabold text-white"
      >
        <span>Total due today</span>
        <span>{formatNaira(summary.oneTimeTotal)}</span>
      </div>

      {monthlyLines.length > 0 && (
        <>
          <div className="h-px w-full bg-fg/10" />

          <div className="flex flex-col gap-1.5 text-[15px]">
            <span className="text-fg-muted">Monthly Unlimited plan (optional)</span>
            {monthlyLines.map((line) => (
              <div key={line.label} className="flex items-center justify-between gap-4">
                <span className="text-fg-muted">{line.label}</span>
                <span className="shrink-0 font-semibold text-fg">{formatNaira(line.amount)}</span>
              </div>
            ))}
          </div>

          <div className="h-px w-full bg-fg/10" />

          <div
            className="flex items-center justify-between text-base font-bold"
          >
            <span className="text-fg">Monthly Unlimited</span>
            <span className="font-bold text-accent">{formatNaira(summary.monthlyTotal)}</span>
          </div>
          <p className="text-[13px] leading-relaxed text-fg-muted">
            Not charged today. Turn it on per number after you order, or choose Pay As You Go instead.
          </p>
        </>
      )}

      {errorMessage && (
        <div className="toon-note p-3 text-center">
          <p className="text-sm font-bold text-accent" role="alert">{errorMessage}</p>
        </div>
      )}

      <button
        type="button"
        onClick={onCtaClick}
        disabled={ctaDisabled}
        className="toon-btn toon-btn-primary mt-2 h-12 w-full"
      >
        {ctaLabel}
      </button>
    </div>
  );
}
