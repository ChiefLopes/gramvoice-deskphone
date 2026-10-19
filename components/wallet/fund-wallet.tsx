"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Loader2, X } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { ErrorState } from "@/components/ui/states";
import { formatNGN } from "@/lib/utils";
import type { Wallet } from "@/lib/types";

// A few small flexible amounts, plus one and two months of whatever a DID
// currently costs — fetched live so these never drift from what admin sets
// in the pricing panel (see /api/pricing/active). No price is hardcoded here.
const smallPresets = [2000, 5000, 10000];

/**
 * Top-up dialog. One flow: enter an amount, get redirected to the payment
 * gateway's hosted checkout (Paystack card checkout, or Etegram's one-time
 * bank-transfer account — whichever the server reports in funding_methods).
 * Settled by provider verification on return / the reconciler rather than
 * here — the balance updates when the money actually lands, never optimistically.
 */
export function FundWalletDialog({
  wallet,
  suggested,
  onClose,
}: {
  wallet: Wallet;
  /** Pre-fills the amount, e.g. the shortfall from a failed purchase. */
  suggested?: number;
  onClose: () => void;
}) {
  const minimum = wallet.minimum_funding || 500;
  const [amount, setAmount] = useState<string>(
    suggested ? String(Math.max(Math.ceil(suggested), minimum)) : ""
  );

  const numeric = Number(amount) || 0;
  const tooSmall = numeric < minimum;

  const pricing = useQuery({
    queryKey: ["pricing", "active"],
    queryFn: () => api.get<{ did_monthly_price: number }>("/api/pricing/active"),
    staleTime: 5 * 60 * 1000, // admin changes this rarely; no need to refetch every render
  });
  const monthlyPrice = pricing.data?.did_monthly_price;

  const presets = useMemo(() => {
    const values = [...smallPresets];
    if (monthlyPrice) values.push(monthlyPrice, monthlyPrice * 2);
    return Array.from(new Set(values)).sort((a, b) => a - b);
  }, [monthlyPrice]);

  const checkout = useMutation({
    mutationFn: () =>
      api.post<{ authorization_url: string }>("/api/wallet/fund", {
        amount: numeric,
      }),
    onSuccess: (data) => {
      if (data.authorization_url) window.location.href = data.authorization_url;
    },
  });

  return (
    <div className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="animate-scale-in flex max-h-[90vh] w-full max-w-md flex-col overflow-y-auto rounded-t-2xl border border-neutral-800 bg-neutral-900 shadow-glow sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-neutral-800 px-5 py-4">
          <h2 className="text-base font-semibold text-neutral-100">Add funds</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-800 hover:text-neutral-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          {suggested ? (
            <p className="rounded-xl border border-brand/20 bg-brand-soft px-3 py-2.5 text-sm text-brand">
              You need {formatNGN(suggested)} more to complete that purchase.
            </p>
          ) : null}

          <div>
            <Label htmlFor="amount">Amount ({wallet.currency})</Label>
            <Input
              id="amount"
              inputMode="numeric"
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
              placeholder={String(minimum)}
              autoFocus
            />
            {amount !== "" && tooSmall && (
              <p className="mt-1.5 text-xs text-red-400">
                Minimum top-up is {formatNGN(minimum)}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setAmount(String(p))}
                className="rounded-lg border border-neutral-800 px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:border-brand/50 hover:text-brand"
              >
                {formatNGN(p)}
              </button>
            ))}
          </div>

          {checkout.isError && (
            <ErrorState
              message={
                checkout.error instanceof Error
                  ? checkout.error.message
                  : undefined
              }
            />
          )}

          <Button
            className="w-full"
            size="lg"
            disabled={tooSmall || checkout.isPending}
            onClick={() => checkout.mutate()}
          >
            {checkout.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Redirecting…
              </>
            ) : (
              `Pay ${numeric ? formatNGN(numeric) : ""}`.trim()
            )}
          </Button>

          <p className="text-center text-xs text-neutral-500">
            {wallet.funding_methods?.provider === "etegram"
              ? "You\u2019ll get a bank account number to transfer into \u2014 funds land in seconds."
              : "You\u2019ll be taken to Paystack\u2019s secure page to pay by card. Your balance updates as soon as the payment is confirmed."}
          </p>
        </div>
      </div>
    </div>
  );
}
