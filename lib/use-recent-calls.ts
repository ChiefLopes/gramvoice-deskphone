"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { CallLog, Pagination } from "@/lib/types";

const HOUR = 3_600_000;
const PAGE_SIZE = 100; // the API's maximum
const MAX_PAGES = 5;

/**
 * Calls from roughly the last 48 hours, newest first.
 *
 * The API has no date filter, so this pages through history until it passes
 * the cutoff (capped at MAX_PAGES so a very busy account cannot trigger an
 * unbounded fetch — beyond ~500 calls in 48h the "yesterday" total is a floor).
 */
export function useRecentCalls() {
  return useQuery({
    queryKey: ["calls", "recent-48h"],
    queryFn: async () => {
      // An extra hour of slack so the hour-aligned window never loses its edge.
      const cutoff = Date.now() - 49 * HOUR;
      const calls: CallLog[] = [];

      for (let page = 1; page <= MAX_PAGES; page++) {
        const res = await api.get<{ calls: CallLog[]; pagination: Pagination }>(
          `/api/calls?limit=${PAGE_SIZE}&page=${page}`
        );
        calls.push(...res.calls);

        const oldest = res.calls[res.calls.length - 1];
        const reachedCutoff = !oldest || new Date(oldest.start_time).getTime() < cutoff;
        if (reachedCutoff || page >= res.pagination.pages) break;
      }
      return calls;
    },
    refetchInterval: 60_000,
  });
}
