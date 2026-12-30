"use client";

import { PhoneIncoming } from "lucide-react";
import { Skeleton } from "@/components/ui/states";

export default function AnswerRateCard({
  answered,
  total,
  loading,
}: {
  answered: number;
  total: number;
  loading: boolean;
}) {
  const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
  // Keep the label on the track: past ~70% it sits to the left of its guide line.
  const labelOnLeft = pct > 70;

  return (
    <div className="flex flex-col toon-card p-5">
      <div className="flex items-center gap-2 pb-4">
        <span className="toon-icon h-8 w-8 rounded-lg"><PhoneIncoming className="h-4 w-4" /></span>
        <span className="text-[13px] font-bold text-fg">Answer rate · last 24h</span>
      </div>

      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-fg-muted">Answered</span>
          {loading ? (
            <Skeleton className="h-7 w-14" />
          ) : (
            <span className="toon-title text-2xl leading-8">{answered.toLocaleString("en-NG")}</span>
          )}
        </div>
        <div className="flex flex-col items-end gap-0.5">
          <span className="text-xs text-fg-muted">Total calls</span>
          {loading ? (
            <Skeleton className="h-7 w-14" />
          ) : (
            <span className="toon-title text-2xl leading-8">{total.toLocaleString("en-NG")}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1 pt-6">
        <div className="relative h-4">
          {total > 0 && (
            <>
              <span
                className="absolute -bottom-1 h-6 w-px bg-fg-muted"
                style={{ left: `${pct}%` }}
                aria-hidden
              />
              <span
                className="absolute top-0 whitespace-nowrap text-[12px] leading-4 text-fg/90"
                style={
                  labelOnLeft
                    ? { left: `${pct}%`, transform: "translateX(-100%)", paddingRight: 8 }
                    : { left: `${pct}%`, paddingLeft: 8 }
                }
              >
                {pct}% answered
              </span>
            </>
          )}
        </div>
        <div className="flex h-4 overflow-hidden rounded-full border-2 border-[#161719] bg-surface-elevated dark:border-white/20">
          <div
            className="h-full bg-[#FF9C4B] transition-[width] duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
