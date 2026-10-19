"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowDownLeft, ArrowUpRight, ChevronDown, PhoneCall, Play, RefreshCw, Search } from "lucide-react";
import { api } from "@/lib/api";
import { Skeleton, EmptyState, ErrorState } from "@/components/ui/states";
import { RecordingDialog } from "@/components/calls/recording-dialog";
import RowMenu, { type RowMenuItem } from "@/components/calls/row-menu";
import PageHeader from "@/components/dashboard/page-header";
import { pageList } from "@/lib/pagination";
import { cn } from "@/lib/utils";
import type { CallLog, Pagination } from "@/lib/types";

type Filter = "all" | "inbound" | "outbound" | "missed";

const PAGE_SIZE = 10;

const filters: { value: Filter; label: string }[] = [
  { value: "inbound", label: "Received" },
  { value: "outbound", label: "Made" },
  { value: "missed", label: "Missed" },
  { value: "all", label: "All call logs" },
];

/** A missed call is one that rang in and went unanswered. */
const isMissed = (c: CallLog) => c.direction === "inbound" && !c.answered;

/** "Missed" is inbound + unanswered, which the API expresses as a separate flag. */
interface Narrow {
  search: string;
  /** yyyy-mm-dd from a date input, in the customer's own timezone. */
  from: string;
  to: string;
}

/** Start of a local calendar day as an instant; `addDays` 1 gives the exclusive end bound. */
function dayBound(ymd: string, addDays = 0) {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(y, m - 1, d + addDays).toISOString();
}

function callsUrl(filter: Filter, page: number, { search, from, to }: Narrow) {
  const direction = filter === "missed" ? "inbound" : filter;
  const params = new URLSearchParams({ direction, page: String(page), limit: String(PAGE_SIZE) });
  if (filter === "missed") params.set("missed", "true");
  if (search) params.set("q", search);
  if (from) params.set("from", dayBound(from));
  if (to) params.set("to", dayBound(to, 1)); // inclusive of the whole "to" day
  return `/api/calls?${params}`;
}

/** 83 -> "1m 23s", 7 -> "7s". Seconds are padded once there is a minute part. */
function duration(seconds?: number | null) {
  if (!seconds || seconds <= 0) return "0s";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${String(s).padStart(2, "0")}s` : `${s}s`;
}

function dateTime(iso: string) {
  return new Date(iso).toLocaleString("en-NG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

/** Resolves false when the clipboard is unavailable (plain http, no permission). */
async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function CallLogsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  // Search the whole history on the server, once typing pauses.
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(query.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  const narrow: Narrow = { search, from: fromDate, to: toDate };
  const narrowed = Boolean(search || fromDate || toDate);

  const calls = useQuery({
    queryKey: ["calls", filter, page, search, fromDate, toDate],
    queryFn: () => api.get<{ calls: CallLog[]; pagination: Pagination }>(callsUrl(filter, page, narrow)),
    // Keep the old rows on screen while the next page loads, so paging
    // doesn't flash a skeleton every time.
    placeholderData: (previous) => previous,
    // Calls are written by the CDR listener as they end, so poll while the
    // page is open rather than making the user reload.
    refetchInterval: 20_000,
  });

  const fetched = calls.data?.calls ?? [];
  // Safety net: if the backend hasn't been updated to understand `missed=true`
  // it returns every inbound call, so never show an answered one under "Missed".
  const rows = filter === "missed" ? fetched.filter(isMissed) : fetched;
  const meta = calls.data?.pagination;

  // The player only ever needs to know about calls that actually have audio,
  // so prev/next inside the dialog steps cleanly through recordings only —
  // never landing on a silent row.
  const recorded = useMemo(() => rows.filter((c) => c.has_recording), [rows]);

  const visible = rows;

  const from = meta && meta.total > 0 ? (meta.page - 1) * meta.limit + 1 : 0;
  const to = meta ? Math.min(meta.page * meta.limit, meta.total) : 0;

  return (
    <>
      <div className="animate-fade-in-up">
        <PageHeader
          title="Call Logs"
          subtitle="Every call made and received across your lines"
          action={
            <button
              type="button"
              onClick={() => calls.refetch()}
              disabled={calls.isFetching}
              aria-label="Refresh call logs"
              title="Refresh"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1c1c1c] text-[#d2d2d2] transition-colors hover:bg-[#2a2a2a] hover:text-white disabled:pointer-events-none disabled:opacity-60"
            >
              <RefreshCw className={cn("h-4 w-4", calls.isFetching && "animate-spin")} />
            </button>
          }
        />

        {/* Search + direction filter */}
        <div className="mb-6 flex flex-wrap gap-3">
          <label className="relative min-w-[200px] flex-1">
            <span className="sr-only">Search calls</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a3a3a3]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by number or call ID…"
              className="h-10 w-full rounded-[8px] bg-[#161719] py-3 pl-10 pr-4 text-[13px] text-white placeholder-[#a3a3a3] outline-none transition-colors focus:ring-1 focus:ring-[#FF9C4B]/50"
            />
          </label>

          {(["From", "To"] as const).map((label) => {
            const value = label === "From" ? fromDate : toDate;
            return (
              <label key={label} className="flex h-10 items-center gap-2 rounded-[3px] bg-[#161719] px-3 text-[12px] text-[#a3a3a3]">
                {label}
                <input
                  type="date"
                  value={value}
                  max={label === "From" && toDate ? toDate : undefined}
                  min={label === "To" && fromDate ? fromDate : undefined}
                  onChange={(e) => {
                    (label === "From" ? setFromDate : setToDate)(e.target.value);
                    setPage(1);
                  }}
                  className="bg-transparent text-[#d2d2d2] outline-none [color-scheme:dark]"
                />
              </label>
            );
          })}

          <label className="relative w-full min-w-[145px] sm:w-[145px]">
            <span className="sr-only">Filter by call type</span>
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value as Filter);
                setPage(1);
              }}
              className="h-10 w-full cursor-pointer appearance-none rounded-[3px] bg-[#161719] pl-3 pr-9 text-[12px] text-[#d2d2d2] outline-none transition-colors focus:ring-1 focus:ring-[#FF9C4B]/50"
            >
              {filters.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a3a3a3]" />
          </label>
        </div>

        <div className="overflow-hidden rounded-[10px] bg-[#161719] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
          {calls.isLoading ? (
            <div className="space-y-3 p-5">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
          ) : calls.isError ? (
            <div className="p-5">
              <ErrorState message={calls.error instanceof Error ? calls.error.message : undefined} />
            </div>
          ) : rows.length === 0 ? (
            <EmptyState
              icon={<PhoneCall className="h-7 w-7" />}
              title={narrowed || filter !== "all" ? "No calls match" : "No calls yet"}
              description={
                narrowed || filter !== "all"
                  ? "Try a different number, date range or call type."
                  : "Once your deskphone is connected and starts making or receiving calls, they'll appear here."
              }
            />
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[960px] text-left">
                  <thead>
                    <tr className="bg-[#2c2c2c] text-[11px] uppercase leading-4 tracking-[0.55px] text-[#a3a3a3]">
                      <th className="px-5 py-[14px] font-normal">Type</th>
                      <th className="px-5 py-[14px] font-normal">Caller Number</th>
                      <th className="px-5 py-[14px] font-normal">Routed Via</th>
                      <th className="px-5 py-[14px] font-normal">Date &amp; Time</th>
                      <th className="px-5 py-[14px] font-normal">Duration</th>
                      <th className="px-5 py-[14px] font-normal">Recording</th>
                      <th className="px-5 py-[14px] text-right font-normal">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {visible.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-6 py-12 text-center text-[13px] text-[#a3a3a3]">
                          No calls match.
                        </td>
                      </tr>
                    ) : (
                      visible.map((c) => {
                        const missed = isMissed(c);
                        // Show the other party, not our own line.
                        const counterparty = c.direction === "inbound" ? c.caller_number : c.callee_number;

                        const items: RowMenuItem[] = [
                          { label: "Copy number", feedback: "Copied", onSelect: () => copy(counterparty) },
                          { label: "Copy call ID", feedback: "Copied", onSelect: () => copy(c.id) },
                        ];
                        if (c.has_recording) {
                          items.push({
                            label: "Play recording",
                            onSelect: () => setPlayingIndex(recorded.findIndex((r) => r.id === c.id)),
                          });
                        }

                        return (
                          <tr key={c.id} className="transition-colors hover:bg-white/[0.02]">
                            <td className="px-5 py-4">
                              <TypePill direction={c.direction} missed={missed} />
                            </td>
                            <td className="px-5 py-4 text-[14px] text-white">{counterparty || "Unknown"}</td>
                            <td className="px-5 py-4 text-[11px] text-[#a3a3a3]">{c.line_number}</td>
                            <td className="px-5 py-4 text-[13px] text-[#e5e5e5]">
                              {dateTime(c.start_time)}
                            </td>
                            <td className="px-5 py-4 text-[11px] text-[rgba(210,210,210,0.8)]">
                              {missed ? "—" : duration(c.duration_seconds)}
                            </td>
                            <td className="px-5 py-4">
                              {c.has_recording ? (
                                <button
                                  type="button"
                                  onClick={() => setPlayingIndex(recorded.findIndex((r) => r.id === c.id))}
                                  className="flex h-6 w-[122px] items-center justify-center gap-1.5 rounded-[8px] bg-[#2C2C2C] px-[10px] py-1 text-[11px] text-[#a3a3a3] transition-colors hover:bg-[#363636] hover:text-white"
                                >
                                  <Play className="h-2.5 w-2.5 fill-[#34d399] text-[#34d399]" /> Play Recording
                                </button>
                              ) : (
                                <span className="text-[#525252]" aria-label="No recording">
                                  –
                                </span>
                              )}
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex justify-end">
                                <RowMenu label={`Actions for call from ${counterparty || "unknown"}`} items={items} />
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {/* Footer: range + pager */}
              {meta && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 px-5 py-4">
                  <p className="text-[11px] text-[#a3a3a3]">
                    Showing <b className="font-semibold text-white">{from.toLocaleString("en-NG")}</b> to{" "}
                    <b className="font-semibold text-white">{to.toLocaleString("en-NG")}</b> of{" "}
                    <b className="font-semibold text-white">{meta.total.toLocaleString("en-NG")}</b> call entries
                  </p>

                  {meta.pages > 1 && (
                    <nav aria-label="Pagination" className="flex items-center gap-1.5 text-[11px]">
                      <button
                        type="button"
                        disabled={page <= 1}
                        onClick={() => setPage((p) => p - 1)}
                        className="px-2 py-1 text-[#a3a3a3] transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-40"
                      >
                        Previous
                      </button>
                      {pageList(meta.page, meta.pages).map((p, i) =>
                        p === "…" ? (
                          <span key={`gap-${i}`} className="px-1 text-[#525252]">
                            …
                          </span>
                        ) : (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setPage(p)}
                            aria-current={p === meta.page ? "page" : undefined}
                            className={cn(
                              "min-w-[24px] rounded-[4px] px-2 py-1 transition-colors",
                              p === meta.page
                                ? "bg-[#FF9C4B] text-white"
                                : "bg-[#232427] text-[#d2d2d2] hover:bg-[#2c2c2c] hover:text-white"
                            )}
                          >
                            {p}
                          </button>
                        )
                      )}
                      <button
                        type="button"
                        disabled={page >= meta.pages}
                        onClick={() => setPage((p) => p + 1)}
                        className="px-2 py-1 text-[#a3a3a3] transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-40"
                      >
                        Next
                      </button>
                    </nav>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Outside the animated wrapper so `fixed` is relative to the viewport. */}
      {playingIndex !== null && (
        <RecordingDialog
          calls={recorded}
          index={playingIndex}
          onIndexChange={setPlayingIndex}
          onClose={() => setPlayingIndex(null)}
        />
      )}
    </>
  );
}

function TypePill({ direction, missed }: { direction: CallLog["direction"]; missed: boolean }) {
  const tone = missed
    ? "border-red-500/30 bg-red-500/10 text-red-400"
    : direction === "inbound"
      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
      : "border-[#FF9C4B]/30 bg-[#FF9C4B]/10 text-[#FF9C4B]";
  const Icon = direction === "inbound" ? ArrowDownLeft : ArrowUpRight;

  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-[11px] py-1 text-[11px] leading-4", tone)}>
      <Icon className="h-3 w-3" />
      {missed ? "Missed" : direction === "inbound" ? "Received" : "Made"}
    </span>
  );
}
