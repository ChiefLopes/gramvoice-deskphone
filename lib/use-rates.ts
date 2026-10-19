"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { formatNaira } from "@/lib/device-order";

export interface PlanRates {
  /** Monthly Unlimited, per line per month — set by admin. */
  monthly_plan_fee: number;
  /** Pay As You Go outbound calls, per minute (billed by the second) — set by admin. */
  payg_rate_per_minute: number;
}

/**
 * The current plan prices, from the API. Every price the site shows for the
 * monthly plan comes through here, so changing it in the admin app changes it
 * everywhere without a deploy.
 */
export function useRates() {
  const q = useQuery({
    queryKey: ["plan-rates"],
    queryFn: () => api.get<PlanRates>("/api/plans/rates"),
    staleTime: 30_000,
  });
  return {
    rates: q.data,
    loading: q.isLoading,
    /** "₦25,000", or "…" while loading / if the price can't be fetched (never a stale guess). */
    monthlyFeeLabel: q.data ? formatNaira(q.data.monthly_plan_fee) : "…",
    paygRateLabel: q.data ? `${formatNaira(q.data.payg_rate_per_minute)}/min` : "…",
  };
}
