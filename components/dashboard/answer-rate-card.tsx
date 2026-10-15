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
    <div className="flex flex-col rounded-[12px] bg-[#161719] p-5">
      <div className="flex items-center gap-1.5 pb-3">
        <PhoneIncoming className="h-[14px] w-[14px] text-[#a3a3a3]" />
        <span className="text-[12px] leading-4 text-[#a3a3a3]">Answer rate · last 24h</span>
      </div>

      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-0.5">
          <span className="text-[11px] leading-[16.5px] text-[#737373]">Answered</span>
          {loading ? (
            <Skeleton className="h-7 w-14" />
          ) : (
            <span className="text-[20px] leading-7 tracking-[-0.5px] text-white">{answered.toLocaleString("en-NG")}</span>
          )}
        </div>
        <div className="flex flex-col items-end gap-0.5">
          <span className="text-[11px] leading-[16.5px] text-[#737373]">Total calls</span>
          {loading ? (
            <Skeleton className="h-7 w-14" />
          ) : (
            <span className="text-[20px] leading-7 tracking-[-0.5px] text-white">{total.toLocaleString("en-NG")}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1 pt-6">
        <div className="relative h-4">
          {total > 0 && (
            <>
              <span
                className="absolute -bottom-1 h-6 w-px bg-[#a3a3a3]"
                style={{ left: `${pct}%` }}
                aria-hidden
              />
              <span
                className="absolute top-0 whitespace-nowrap text-[12px] leading-4 text-[#e5e5e5]"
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
        <div className="flex h-3 overflow-hidden rounded-[2px] bg-[#2a2a2a]">
          <div
            className="h-full bg-gradient-to-r from-[#ea8838] via-[#ff9c4b] to-[#ff9c4b] transition-[width] duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
