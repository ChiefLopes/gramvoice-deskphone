"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Building2, CreditCard, Loader2, X } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { CopyField } from "@/components/ui/copy-field";
import { ErrorState } from "@/components/ui/states";
import { Loader3D } from "@/components/ui/loader-3d";
import { formatNGN } from "@/lib/utils";
import type { DedicatedAccount, Wallet } from "@/lib/types";

const presets = [2000, 5000, 10000, 36000, 72000];

/**
 * Top-up dialog. Two routes, both settled by the provider webhook rather than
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
  // Only offer what the backend can actually service. Bank transfer needs a
  // dedicated virtual account, which is unavailable on some providers.
  const canTransfer = wallet.funding_methods?.bank_transfer ?? false;
  const [tab, setTab] = useState<"card" | "transfer">("card");

  const numeric = Number(amount) || 0;
  const tooSmall = numeric < minimum;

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

        {canTransfer && (
          <div className="flex gap-1 border-b border-neutral-800 px-5 pt-3">
            <TabButton active={tab === "card"} onClick={() => setTab("card")}>
              <CreditCard className="h-4 w-4" /> Card
            </TabButton>
            <TabButton active={tab === "transfer"} onClick={() => setTab("transfer")}>
              <Building2 className="h-4 w-4" /> Bank transfer
            </TabButton>
          </div>
        )}

        {tab === "card" || !canTransfer ? (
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
          </div>
        ) : (
          <TransferTab />
        )}
      </div>
    </div>
  );
}

/**
 * Bank-transfer funding. The account number is permanent — anything sent to it
 * is credited automatically, so there is no amount to enter here.
 */
function TransferTab() {
  const account = useQuery({
    queryKey: ["dedicated-account"],
    queryFn: () => api.get<Wallet>("/api/wallet"),
  });

  const existing: DedicatedAccount | undefined =
    account.data?.dedicated_accounts?.[0];

  const create = useMutation({
    mutationFn: () =>
      api.post<DedicatedAccount>("/api/wallet/dedicated-account", {}),
    onSuccess: () => account.refetch(),
  });

  if (account.isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader3D className="text-base" />
      </div>
    );
  }

  if (!existing) {
    return (
      <div className="space-y-4 p-5">
        <p className="text-sm text-neutral-400">
          Get a dedicated account number. Any transfer into it tops up your
          wallet automatically, usually within a minute.
        </p>
        {create.isError && (
          <ErrorState
            message={create.error instanceof Error ? create.error.message : undefined}
          />
        )}
        <Button
          className="w-full"
          size="lg"
          disabled={create.isPending}
          onClick={() => create.mutate()}
        >
          {create.isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Creating…
            </>
          ) : (
            "Get my account number"
          )}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3 p-5">
      <p className="text-sm text-neutral-400">
        Transfer any amount to this account. Your wallet is credited
        automatically.
      </p>
      <CopyField label="Bank" value={existing.bank_name} />
      <CopyField label="Account number" value={existing.account_number} />
      <CopyField label="Account name" value={existing.account_name} />
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "flex items-center gap-2 border-b-2 px-3 pb-2.5 text-sm font-medium transition-colors " +
        (active
          ? "border-brand text-brand"
          : "border-transparent text-neutral-400 hover:text-neutral-200")
      }
    >
      {children}
    </button>
  );
}
