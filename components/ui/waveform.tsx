"use client";

import { useMemo, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A seeded bar-height sequence, stable across re-renders for the same seed.
 * The backend has no amplitude data for a recording, so this is a visual
 * stand-in — deterministic per call so the same call always looks the same,
 * not random noise on every render.
 */
function seededBars(seed: string, count: number): number[] {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const bars: number[] = [];
  for (let i = 0; i < count; i++) {
    h = (h * 1103515245 + 12345) >>> 0;
    // Bias toward mid-range heights so the shape reads as "voice", not noise.
    const t = (h % 1000) / 1000;
    bars.push(0.25 + 0.7 * Math.sin(t * Math.PI) + 0.15 * t);
  }
  return bars;
}

export function Waveform({
  seed,
  progress,
  playing,
  onSeek,
  className,
  barCount = 64,
}: {
  /** Anything stable per-recording — the call id works well. */
  seed: string;
  /** 0–1 playback position. */
  progress: number;
  playing: boolean;
  /** Called with the 0–1 fraction the listener clicked/dragged to. */
  onSeek?: (fraction: number) => void;
  className?: string;
  barCount?: number;
}) {
  const bars = useMemo(() => seededBars(seed, barCount), [seed, barCount]);
  const trackRef = useRef<HTMLDivElement>(null);

  const seekFromEvent = (clientX: number) => {
    const el = trackRef.current;
    if (!el || !onSeek) return;
    const rect = el.getBoundingClientRect();
    const fraction = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    onSeek(fraction);
  };

  const playedBars = Math.round(progress * barCount);

  return (
    <div
      ref={trackRef}
      role={onSeek ? "slider" : undefined}
      aria-label={onSeek ? "Seek recording" : undefined}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      onClick={onSeek ? (e) => seekFromEvent(e.clientX) : undefined}
      onMouseDown={(e) => {
        if (!onSeek || e.buttons !== 1) return;
        const move = (ev: MouseEvent) => seekFromEvent(ev.clientX);
        const up = () => {
          window.removeEventListener("mousemove", move);
          window.removeEventListener("mouseup", up);
        };
        window.addEventListener("mousemove", move);
        window.addEventListener("mouseup", up);
      }}
      className={cn(
        "flex h-16 items-center gap-[3px]",
        onSeek && "cursor-pointer",
        className
      )}
    >
      {bars.map((h, i) => {
        const played = i < playedBars;
        // A couple of bars right at the playhead pulse gently while playing —
        // just enough motion to read as "live audio" without being distracting.
        const atPlayhead = playing && Math.abs(i - playedBars) <= 1;
        return (
          <span
            key={i}
            className={cn(
              // flex-1 (not a fixed px width) so the whole row always fills
              // its container — 64 non-shrinking bars need ~380px minimum,
              // which overflows the dialog on a narrow phone.
              "min-w-0 flex-1 rounded-full transition-colors duration-150",
              played ? "bg-brand" : "bg-line-strong",
              atPlayhead && "animate-pulse"
            )}
            style={{ height: `${Math.max(12, h * 100)}%` }}
          />
        );
      })}
    </div>
  );
}
