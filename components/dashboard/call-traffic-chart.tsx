"use client";

import { TrendingUp } from "lucide-react";
import type { TrafficSummary } from "@/lib/call-analytics";
import { Skeleton } from "@/components/ui/states";

function mins(n: number) {
  return `${Math.round(n).toLocaleString("en-NG")} mins`;
}

export default function CallTrafficChart({
  traffic,
  loading,
}: {
  traffic?: TrafficSummary;
  loading: boolean;
}) {
  const max = traffic ? Math.max(...traffic.buckets.map((b) => b.minutes)) : 0;
  const empty = !!traffic && max === 0;
  const change = traffic?.changePct;

  return (
    <div className="flex flex-col toon-card p-5">
      <div className="flex items-center gap-2 pb-3">
        <span className="toon-icon h-8 w-8 rounded-lg"><TrendingUp className="h-4 w-4" /></span>
        <span className="text-[13px] font-bold text-fg">Call Traffic &amp; Minutes</span>
      </div>

      <div className="flex items-start justify-between pb-6">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-fg/90" />
              <span className="text-xs text-fg-muted">Last 24h</span>
            </div>
            {loading || !traffic ? (
              <Skeleton className="h-8 w-28" />
            ) : (
              <span className="toon-title text-2xl leading-8">{mins(traffic.todayMinutes)}</span>
            )}
          </div>
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-fg-muted/60" />
              <span className="text-xs text-fg-muted">Previous 24h</span>
            </div>
            {loading || !traffic ? (
              <Skeleton className="h-8 w-28" />
            ) : (
              <span className="text-[24px] leading-8 tracking-[-0.6px] text-fg-muted">
                {mins(traffic.yesterdayMinutes)}
              </span>
            )}
          </div>
        </div>

        {change != null && (
          <div className="flex items-center gap-1" title="Change vs the previous 24 hours">
            <span className={`h-1.5 w-1.5 rounded-full ${change >= 0 ? "bg-[#34d399]" : "bg-[#ef4444]"}`} />
            <span className={`text-[12px] leading-4 ${change >= 0 ? "text-accent-success" : "text-red-700 dark:text-[#ef4444]"}`}>
              {change >= 0 ? "+" : "−"}
              {Math.abs(change).toFixed(1)}%
            </span>
          </div>
        )}
      </div>

      <div className="border-t border-line pt-4">
        {loading || !traffic ? (
          <Skeleton className="h-[200px] w-full" />
        ) : (
          <>
            <div className="relative flex h-[176px] items-end gap-1.5 px-1" role="img" aria-label="Minutes talked per hour over the last 24 hours">
              {traffic.buckets.map((b, i) => {
                const isPeak = i === traffic.peakIndex;
                const height = b.minutes > 0 ? Math.max((b.minutes / max) * 100, 2) : 0;
                return (
                  <div
                    key={b.start}
                    className="flex h-full min-w-px flex-1 flex-col items-center justify-end"
                    title={`${b.label} · ${Math.round(b.minutes)} min · ${b.calls} ${b.calls === 1 ? "call" : "calls"}`}
                  >
                    <div
                      className={`w-full max-w-[14px] rounded-t-[4px] transition-colors ${
                        isPeak ? "bg-[#FF9C4B]" : "bg-[#0C513F]/75 hover:bg-[#0C513F] dark:bg-white/25 dark:hover:bg-white/40"
                      }`}
                      style={{ height: b.minutes > 0 ? `${height}%` : "2px", opacity: b.minutes > 0 ? 1 : 0.5 }}
                    />
                  </div>
                );
              })}
              {empty && (
                <p className="absolute inset-0 flex items-center justify-center text-[13px] text-fg-muted">
                  No calls in the last 24 hours
                </p>
              )}
            </div>

            <div className="flex gap-1.5 px-1 pt-3">
              {traffic.buckets.map((b, i) => (
                <div
                  key={b.start}
                  className={`flex min-w-px flex-1 justify-center ${
                    i % 4 === 0 ? "" : i % 2 === 0 ? "hidden sm:flex" : "invisible"
                  }`}
                >
                  <span className="whitespace-nowrap text-xs text-fg-muted">
                    {b.label}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
