"use client";

import { Clock } from "lucide-react";
import { formatHour, type PeakWindow } from "@/lib/call-analytics";
import { Skeleton } from "@/components/ui/states";

export default function PeakHoursCard({
  peak,
  loading,
}: {
  peak: PeakWindow | null;
  loading: boolean;
}) {
  const hourly = peak?.hourly ?? new Array<number>(24).fill(0);
  const max = Math.max(...hourly, 1);

  return (
    <div className="flex flex-col justify-between gap-4 toon-card p-5">
      <div className="flex flex-col gap-0.5">
        <div className="flex items-center gap-2">
          <span className="toon-icon h-8 w-8 rounded-lg"><Clock className="h-4 w-4" /></span>
          <span className="text-[13px] font-bold text-fg">Peak Call Hours</span>
        </div>

        {loading ? (
          <Skeleton className="mt-2 h-6 w-36" />
        ) : peak ? (
          <>
            <p className="pt-1.5 toon-title text-xl">
              {formatHour(peak.startHour)} – {formatHour(peak.startHour + 2)}
            </p>
            <p className="text-xs text-fg-muted">
              ~{Math.round(peak.share * 100)}% of inbound calls during peak window
            </p>
          </>
        ) : (
          <>
            <p className="pt-1.5 toon-title text-xl">No data yet</p>
            <p className="text-xs text-fg-muted">Peak hours appear once you receive calls</p>
          </>
        )}
      </div>

      <div
        className="flex h-16 items-end justify-between"
        role="img"
        aria-label="Inbound calls by hour of day"
      >
        {hourly.map((count, hour) => {
          const inWindow = !!peak && (hour === peak.startHour || hour === peak.startHour + 1);
          return (
            <div
              key={hour}
              title={`${formatHour(hour)} · ${count} inbound ${count === 1 ? "call" : "calls"}`}
              className={`w-[6px] rounded-t-[3px] ${inWindow ? "bg-[#FF9C4B]" : "bg-[#0C513F]/75 dark:bg-white/25"}`}
              style={{ height: count > 0 ? `${Math.max((count / max) * 100, 8)}%` : "3px" }}
            />
          );
        })}
      </div>
    </div>
  );
}
