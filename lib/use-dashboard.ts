"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { DashboardSummary } from "@/lib/types";

/**
 * The dashboard summary, shared by the shell (credit balance, number count)
 * and the overview page. One query key means one request, however many
 * components read it.
 */
export function useDashboard(enabled = true) {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: () => api.get<DashboardSummary>("/api/dashboard"),
    enabled,
    // Connection status and balance both change out of band (a phone
    // registering, a transfer landing), so keep this reasonably fresh.
    refetchInterval: 30_000,
  });
}
