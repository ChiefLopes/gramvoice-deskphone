"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, Loader2 } from "lucide-react";
import { api, ApiError, ERR_INSUFFICIENT_FUNDS } from "@/lib/api";
import { useRates } from "@/lib/use-rates";
import { formatNaira } from "@/lib/device-order";
import { cn } from "@/lib/utils";
import type { InsufficientFunds, LinePlan, OwnedNumber } from "@/lib/types";

const when = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("en-NG", { day: "2-digit", month: "short", year: "numeric" }) : "—";

/**
 * How this line makes calls: Monthly Unlimited (a flat monthly fee) or Pay As You
 * Go (per-minute, billed by the second). Inbound calls are always free.
 */
export default function PlanSection({
  number: n,
  onInsufficientFunds,
}: {
  number: OwnedNumber;
  onInsufficientFunds: (shortfall: number) => void;
}) {
  const qc = useQueryClient();
  const { rates } = useRates();
  const plan: LinePlan = n.plan ?? { type: null, auto_renew: true };
  const [confirmSwitch, setConfirmSwitch] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = () => {
    qc.invalidateQueries({ queryKey: ["numbers"] });
    qc.invalidateQueries({ queryKey: ["wallet"] });
    qc.invalidateQueries({ queryKey: ["dashboard"] });
    qc.invalidateQueries({ queryKey: ["wallet-transactions"] });
  };
  const onError = (err: unknown) => {
    if (err instanceof ApiError && err.code === ERR_INSUFFICIENT_FUNDS) {
      onInsufficientFunds((err.data as InsufficientFunds)?.shortfall ?? 0);
      return;
    }
    setError(err instanceof Error ? err.message : "Couldn't change the plan. Please try again.");
  };

  const choose = useMutation({
    mutationFn: (body: { plan: "monthly" | "payg"; confirm_forfeit?: boolean }) =>
      api.post(`/api/numbers/${n.phone.id}/plan`, body),
    onSuccess: () => { setConfirmSwitch(false); setError(null); refresh(); },
    onError,
  });
  const autoRenew = useMutation({
    mutationFn: (enabled: boolean) => api.post(`/api/numbers/${n.phone.id}/plan/auto-renew`, { enabled }),
    onSuccess: refresh,
    onError,
  });

  const fee = rates ? formatNaira(rates.monthly_plan_fee) : "…";
  const perMin = rates ? `${formatNaira(rates.payg_rate_per_minute)}/min` : "…";
  const busy = choose.isPending || autoRenew.isPending;
  const activeMonthly = plan.type === "monthly" && Boolean(plan.active);
  const expiredMonthly = plan.type === "monthly" && !plan.active;

  const card = (selected: boolean) =>
    cn("flex flex-col gap-2 rounded-[12px] p-4", selected ? "border border-[#FF9C4B] bg-[#1c1c1c]" : "bg-[#1e1f22]");
  const btn = "h-9 rounded-[8px] px-4 text-[12px] font-semibold transition-colors disabled:opacity-50";

  return (
    <div className="border-t border-white/10 px-5 py-5 sm:px-8">
      <p className="mb-3 text-[12px] leading-4 text-[#a3a3a3]">Calling plan — inbound calls are always free</p>

      <div className="grid gap-3 sm:grid-cols-2">
        {/* Monthly Unlimited */}
        <div className={card(activeMonthly)}>
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-semibold text-white">Monthly Unlimited</p>
            {activeMonthly && <Check className="h-4 w-4 text-[#FF9C4B]" />}
          </div>
          <p className="text-[18px] font-bold text-white">{fee}<span className="text-[12px] font-normal text-[#a3a3a3]"> / month</span></p>
          <p className="text-[12px] text-[#a3a3a3]">Unlimited outbound calls to Nigerian numbers.</p>
          {activeMonthly ? (
            <>
              <p className="text-[12px] text-white">Active until {when(plan.expires_at)}</p>
              <label className="flex cursor-pointer items-center gap-2 text-[12px] text-[#d2d2d2]">
                <input type="checkbox" checked={plan.auto_renew} disabled={busy}
                  onChange={(e) => autoRenew.mutate(e.target.checked)} className="accent-[#FF9C4B]" />
                Renew automatically from my wallet
              </label>
              {!plan.auto_renew && (
                <p className="text-[11px] text-[#FF9C4B]">Outbound calls stop when this plan ends.</p>
              )}
            </>
          ) : (
            <>
              {expiredMonthly && (
                <p className="text-[12px] text-red-400">Expired {when(plan.expires_at)} — outbound calls are off.</p>
              )}
              <button type="button" disabled={busy || !rates} onClick={() => choose.mutate({ plan: "monthly" })}
                className={cn(btn, "bg-[#FF9C4B] text-white hover:opacity-90")}>
                {choose.isPending && choose.variables?.plan === "monthly"
                  ? <Loader2 className="mx-auto h-4 w-4 animate-spin" />
                  : expiredMonthly ? `Renew for ${fee}` : `Subscribe for ${fee}`}
              </button>
            </>
          )}
        </div>

        {/* Pay As You Go */}
        <div className={card(plan.type === "payg")}>
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-semibold text-white">Pay As You Go</p>
            {plan.type === "payg" && <Check className="h-4 w-4 text-[#FF9C4B]" />}
          </div>
          <p className="text-[18px] font-bold text-white">{perMin}</p>
          <p className="text-[12px] text-[#a3a3a3]">No monthly fee. Outbound calls are charged from your wallet by the second, and need a balance to dial.</p>
          {plan.type === "payg" ? (
            <p className="text-[12px] text-white">Current plan</p>
          ) : confirmSwitch ? (
            <div className="space-y-2">
              <p className="text-[11px] text-[#FF9C4B]">
                You&apos;ll give up the rest of your Monthly Unlimited plan, with no refund.
              </p>
              <div className="flex gap-2">
                <button type="button" disabled={busy} onClick={() => choose.mutate({ plan: "payg", confirm_forfeit: true })}
                  className={cn(btn, "bg-white text-black hover:bg-white/90")}>Switch anyway</button>
                <button type="button" onClick={() => setConfirmSwitch(false)} className={cn(btn, "text-[#d2d2d2] hover:text-white")}>Cancel</button>
              </div>
            </div>
          ) : (
            <button type="button" disabled={busy || !rates}
              onClick={() => (activeMonthly ? setConfirmSwitch(true) : choose.mutate({ plan: "payg" }))}
              className={cn(btn, "bg-white text-black hover:bg-white/90")}>
              {choose.isPending && choose.variables?.plan === "payg"
                ? <Loader2 className="mx-auto h-4 w-4 animate-spin" />
                : "Use Pay As You Go"}
            </button>
          )}
        </div>
      </div>

      {plan.type === null && (
        <p className="mt-3 text-[11px] text-[#a3a3a3]">
          No plan chosen yet — calls from this line aren&apos;t being charged. Pick a plan above.
        </p>
      )}
      {error && <p className="mt-3 text-[12px] text-red-400">{error}</p>}
    </div>
  );
}
