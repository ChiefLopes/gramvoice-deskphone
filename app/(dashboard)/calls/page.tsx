"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  PhoneCall,
  ChevronLeft,
  ChevronRight,
  Play,
  RefreshCw,
} from "lucide-react";
import { api } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton, EmptyState, ErrorState } from "@/components/ui/states";
import { RecordingDialog } from "@/components/calls/recording-dialog";
import { formatDuration, formatDate, cn } from "@/lib/utils";
import type { CallLog, Pagination } from "@/lib/types";

type Filter = "all" | "inbound" | "outbound";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "inbound", label: "Received" },
  { value: "outbound", label: "Made" },
];

export default function CallLogsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  const calls = useQuery({
    queryKey: ["calls", filter, page],
    queryFn: () =>
      api.get<{ calls: CallLog[]; pagination: Pagination }>(
        `/api/calls?direction=${filter}&page=${page}&limit=20`
      ),
    // Calls are written by the CDR listener as they end, so poll while the
    // page is open rather than making the user reload.
    refetchInterval: 20_000,
  });

  const rows = calls.data?.calls ?? [];
  const meta = calls.data?.pagination;

  // The player only ever needs to know about calls that actually have audio,
  // so prev/next inside the dialog steps cleanly through recordings only —
  // never landing on a silent row.
  const recorded = useMemo(() => rows.filter((c) => c.has_recording), [rows]);

  return (
    <div className="mx-auto max-w-5xl animate-fade-in-up">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-50">Call Logs</h1>
          <p className="mt-1 text-sm text-neutral-400">
            Every call made and received across your lines
          </p>
        </div>
        <button
          type="button"
          onClick={() => calls.refetch()}
          disabled={calls.isFetching}
          aria-label="Refresh call logs"
          title="Refresh"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-neutral-800 text-neutral-400 transition-colors hover:border-brand/50 hover:bg-brand-soft hover:text-brand disabled:pointer-events-none disabled:opacity-60"
        >
          <RefreshCw className={cn("h-4 w-4", calls.isFetching && "animate-spin")} />
        </button>
      </header>

      <div className="mb-4 flex gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => {
              setFilter(f.value);
              setPage(1);
            }}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors",
              filter === f.value
                ? "bg-brand-soft text-brand"
                : "text-neutral-400 hover:bg-neutral-800/50 hover:text-neutral-200"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <Card>
        {calls.isLoading ? (
          <CardContent className="space-y-3 p-5">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </CardContent>
        ) : calls.isError ? (
          <CardContent className="p-5">
            <ErrorState
              message={
                calls.error instanceof Error ? calls.error.message : undefined
              }
            />
          </CardContent>
        ) : rows.length === 0 ? (
          <EmptyState
            icon={<PhoneCall className="h-7 w-7" />}
            title="No calls yet"
            description="Once your deskphone is connected and starts making or receiving calls, they'll appear here."
          />
        ) : (
          <ul className="divide-y divide-neutral-800/70">
            {rows.map((c, i) => {
              const missed = c.direction === "inbound" && !c.answered;
              // Show the other party, not our own line.
              const counterparty =
                c.direction === "inbound" ? c.caller_number : c.callee_number;

              return (
                <li
                  key={c.id}
                  style={{ "--stagger-index": i } as React.CSSProperties}
                  className="stagger-in animate-fade-in-up flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-neutral-800/20"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
                        missed
                          ? "border-red-500/20 bg-red-500/10 text-red-400"
                          : c.direction === "inbound"
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : "border-brand/20 bg-brand-soft text-brand"
                      )}
                    >
                      {missed ? (
                        <PhoneMissed className="h-4 w-4" />
                      ) : c.direction === "inbound" ? (
                        <PhoneIncoming className="h-4 w-4" />
                      ) : (
                        <PhoneOutgoing className="h-4 w-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-neutral-100">
                        {counterparty || "Unknown"}
                      </p>
                      <p className="truncate text-xs text-neutral-500">
                        {missed ? "Missed" : c.direction === "inbound" ? "Received" : "Made"}
                        {" · "}
                        via {c.line_number}
                        {" · "}
                        {formatDate(c.start_time)}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <p className="font-mono text-sm text-neutral-400">
                      {missed ? "—" : formatDuration(c.duration_seconds)}
                    </p>
                    {c.has_recording && (
                      <button
                        type="button"
                        onClick={() =>
                          setPlayingIndex(recorded.findIndex((r) => r.id === c.id))
                        }
                        aria-label="Play recording"
                        title="Play recording"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-800 text-neutral-400 transition-colors hover:border-brand/50 hover:bg-brand-soft hover:text-brand"
                      >
                        <Play className="ml-0.5 h-4 w-4" />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      {meta && meta.pages > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-neutral-500">
            Page {meta.page} of {meta.pages} · {meta.total} calls
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= meta.pages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {playingIndex !== null && (
        <RecordingDialog
          calls={recorded}
          index={playingIndex}
          onIndexChange={setPlayingIndex}
          onClose={() => setPlayingIndex(null)}
        />
      )}
    </div>
  );
}
