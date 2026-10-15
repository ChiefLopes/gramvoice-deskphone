// Derives the dashboard's traffic widgets from raw call logs. Pure functions
// only, so they can be reasoned about (and tested) without a browser.

import type { CallLog } from "./types";

const HOUR = 3_600_000;

export interface HourBucket {
  /** Start of the hour, epoch ms. */
  start: number;
  /** "HH:00" in the viewer's local time. */
  label: string;
  minutes: number;
  calls: number;
}

export interface TrafficSummary {
  /** 24 hour-aligned buckets, oldest first, ending with the current hour. */
  buckets: HourBucket[];
  /** Minutes talked in the last 24 hours. */
  todayMinutes: number;
  /** Minutes talked in the 24 hours before that. */
  yesterdayMinutes: number;
  /** Change vs the previous 24h; null when there is nothing to compare to. */
  changePct: number | null;
  /** Index of the busiest bucket by minutes; null when there was no talk time. */
  peakIndex: number | null;
  totalCalls24h: number;
  answeredCalls24h: number;
}

function hh(ms: number): string {
  return `${String(new Date(ms).getHours()).padStart(2, "0")}:00`;
}

export function summarizeTraffic(calls: CallLog[], now: Date = new Date()): TrafficSummary {
  // The window ends at the top of the next hour so the current hour is the
  // last bar rather than being dropped.
  const windowEnd = Math.ceil(now.getTime() / HOUR) * HOUR;

  const buckets: HourBucket[] = Array.from({ length: 24 }, (_, i) => {
    const start = windowEnd - (24 - i) * HOUR;
    return { start, label: hh(start), minutes: 0, calls: 0 };
  });

  let yesterdaySeconds = 0;
  let totalCalls24h = 0;
  let answeredCalls24h = 0;

  for (const call of calls) {
    const t = new Date(call.start_time).getTime();
    if (Number.isNaN(t)) continue;
    const seconds = call.duration_seconds ?? 0;

    if (t >= windowEnd - 24 * HOUR && t < windowEnd) {
      const bucket = buckets[Math.floor((t - (windowEnd - 24 * HOUR)) / HOUR)];
      bucket.minutes += seconds / 60;
      bucket.calls += 1;
      totalCalls24h += 1;
      if (call.answered) answeredCalls24h += 1;
    } else if (t >= windowEnd - 48 * HOUR && t < windowEnd - 24 * HOUR) {
      yesterdaySeconds += seconds;
    }
  }

  const todayMinutes = buckets.reduce((sum, b) => sum + b.minutes, 0);
  const yesterdayMinutes = yesterdaySeconds / 60;

  let peakIndex: number | null = null;
  let peakMinutes = 0;
  buckets.forEach((b, i) => {
    if (b.minutes > peakMinutes) {
      peakMinutes = b.minutes;
      peakIndex = i;
    }
  });

  return {
    buckets,
    todayMinutes,
    yesterdayMinutes,
    changePct: yesterdayMinutes > 0 ? ((todayMinutes - yesterdayMinutes) / yesterdayMinutes) * 100 : null,
    peakIndex,
    totalCalls24h,
    answeredCalls24h,
  };
}

export interface PeakWindow {
  /** Local hour-of-day the two-hour window starts at (0–22). */
  startHour: number;
  /** Share of inbound calls that fall inside the window, 0–1. */
  share: number;
  /** Inbound calls per local hour-of-day, indexed 0–23. */
  hourly: number[];
}

/** The busiest two-hour window for inbound calls, or null if there are none. */
export function peakInboundWindow(calls: CallLog[]): PeakWindow | null {
  const hourly = new Array<number>(24).fill(0);
  let total = 0;

  for (const call of calls) {
    if (call.direction !== "inbound") continue;
    const t = new Date(call.start_time);
    if (Number.isNaN(t.getTime())) continue;
    hourly[t.getHours()] += 1;
    total += 1;
  }
  if (total === 0) return null;

  let startHour = 0;
  let best = -1;
  for (let h = 0; h <= 22; h++) {
    const sum = hourly[h] + hourly[h + 1];
    if (sum > best) {
      best = sum;
      startHour = h;
    }
  }

  return { startHour, share: best / total, hourly };
}

/** 13 -> "1 PM", 0 -> "12 AM", 24 -> "12 AM". */
export function formatHour(hour: number): string {
  const h = ((hour % 24) + 24) % 24;
  const suffix = h < 12 ? "AM" : "PM";
  const display = h % 12 === 0 ? 12 : h % 12;
  return `${display} ${suffix}`;
}

/** Compact duration for a stat tile: 5400 -> "1h 30m", 90 -> "2m", 0 -> "0m". */
export function formatTalkTime(totalSeconds: number): string {
  const minutes = Math.round(totalSeconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}
