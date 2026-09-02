"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Loader2, Search, Wallet as WalletIcon, Plus } from "lucide-react";
import { api, ApiError, ERR_INSUFFICIENT_FUNDS } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton, EmptyState, ErrorState } from "@/components/ui/states";
import { FundWalletDialog } from "@/components/wallet/fund-wallet";
import { formatNGN, cn } from "@/lib/utils";
import type {
  DID,
  InsufficientFunds,
  Pagination,
  Wallet as WalletType,
} from "@/lib/types";

export default function StorePage() {
  const router = useRouter();
  const qc = useQueryClient();

  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<DID | null>(null);
  const [months, setMonths] = useState(1);
  const [shortfall, setShortfall] = useState<number | null>(null);

  const dids = useQuery({
    queryKey: ["available-dids"],
    queryFn: () =>
      api.get<{ dids: DID[]; pagination: Pagination }>(
        "/api/store/dids?limit=50"
      ),
  });
  const wallet = useQuery({
    queryKey: ["wallet"],
    queryFn: () => api.get<WalletType>("/api/wallet"),
  });

  const buy = useMutation({
    mutationFn: () =>
      api.post("/api/numbers/buy", {
        did_number_id: selected!.id,
        duration_months: months,
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["numbers"] });
      qc.invalidateQueries({ queryKey: ["wallet"] });
      qc.invalidateQueries({ queryKey: ["dashboard"] });
      qc.invalidateQueries({ queryKey: ["available-dids"] });
      // The credentials live on Settings, which is where a buyer needs to go
      // next to actually get their phone working.
      router.push("/settings");
    },
    onError: (err) => {
      if (err instanceof ApiError && err.code === ERR_INSUFFICIENT_FUNDS) {
        setShortfall((err.data as InsufficientFunds)?.shortfall ?? 0);
      }
    },
  });

  const list = (dids.data?.dids ?? []).filter((d) =>
    d.number.replace(/\D/g, "").includes(query.replace(/\D/g, ""))
  );
  const total = selected ? selected.monthly_cost * months : 0;
  const balance = wallet.data?.balance ?? 0;

  return (
    <div className="mx-auto max-w-5xl animate-fade-in-up">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-50">Buy a Number</h1>
        <p className="mt-1 text-sm text-neutral-400">
          Pick a Nigerian number. SIP credentials are issued instantly, paid
          straight from your wallet.
        </p>
      </header>

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            <Input
              className="pl-9"
              placeholder="Search numbers…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {dids.isLoading ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-2xl" />
              ))}
            </div>
          ) : dids.isError ? (
            <ErrorState
              message={
                dids.error instanceof Error ? dids.error.message : undefined
              }
            />
          ) : list.length === 0 ? (
            <Card>
              <EmptyState
                title="No numbers available"
                description={
                  query
                    ? "No number matches that search."
                    : "There are no numbers in stock right now. Please check back shortly."
                }
              />
            </Card>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {list.map((d, i) => {
                const active = selected?.id === d.id;
                return (
                  <button
                    key={d.id}
                    onClick={() => setSelected(d)}
                    style={{ "--stagger-index": i } as React.CSSProperties}
                    className={cn(
                      "stagger-in animate-fade-in-up flex items-center justify-between rounded-2xl border p-4 text-left",
                      "transition-[background-color,border-color,transform] duration-150 active:scale-[0.98]",
                      active
                        ? "border-brand bg-brand-soft"
                        : "border-neutral-800 bg-neutral-900/50 hover:border-neutral-700"
                    )}
                  >
                    <div>
                      <p className="font-semibold text-neutral-50">
                        +{d.number.replace(/^\+/, "")}
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-500">
                        Nigeria · Voice · {formatNGN(d.monthly_cost)}/mo
                      </p>
                    </div>
                    {active && (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-neutral-950">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="lg:sticky lg:top-8 lg:self-start">
          <Card>
            <CardContent className="p-5">
              <h2 className="mb-4 text-base font-semibold text-neutral-100">
                Summary
              </h2>

              {!selected ? (
                <p className="text-sm text-neutral-500">
                  Select a number to continue.
                </p>
              ) : (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-neutral-500">Number</p>
                    <p className="font-semibold text-neutral-100">
                      +{selected.number.replace(/^\+/, "")}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1.5 text-xs text-neutral-500">Duration</p>
                    <div className="flex gap-2">
                      {[1, 3, 6, 12].map((m) => (
                        <button
                          key={m}
                          onClick={() => setMonths(m)}
                          className={cn(
                            "flex-1 rounded-lg border py-1.5 text-xs font-medium transition-colors",
                            months === m
                              ? "border-brand bg-brand-soft text-brand"
                              : "border-neutral-800 text-neutral-400 hover:border-neutral-700"
                          )}
                        >
                          {m}mo
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5 border-t border-neutral-800 pt-4 text-sm">
                    <Row label={`${formatNGN(selected.monthly_cost)} × ${months}`} value={formatNGN(total)} />
                    <Row label="Wallet balance" value={formatNGN(balance)} muted />
                    <div className="flex justify-between border-t border-neutral-800 pt-2 font-semibold">
                      <span className="text-neutral-300">Total</span>
                      <span className="text-neutral-50">{formatNGN(total)}</span>
                    </div>
                  </div>

                  {balance < total && (
                    <p className="rounded-xl border border-brand/20 bg-brand-soft px-3 py-2.5 text-sm text-brand">
                      You need {formatNGN(total - balance)} more.
                    </p>
                  )}

                  {buy.isError &&
                    !(buy.error instanceof ApiError &&
                      buy.error.code === ERR_INSUFFICIENT_FUNDS) && (
                      <ErrorState
                        message={
                          buy.error instanceof Error
                            ? buy.error.message
                            : undefined
                        }
                      />
                    )}

                  {balance < total ? (
                    <Button
                      className="w-full"
                      size="lg"
                      onClick={() => setShortfall(total - balance)}
                    >
                      <Plus className="h-4 w-4" /> Add funds
                    </Button>
                  ) : (
                    <Button
                      className="w-full"
                      size="lg"
                      disabled={buy.isPending}
                      onClick={() => buy.mutate()}
                    >
                      {buy.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Buying…
                        </>
                      ) : (
                        <>
                          <WalletIcon className="h-4 w-4" /> Buy for{" "}
                          {formatNGN(total)}
                        </>
                      )}
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {shortfall !== null && wallet.data && (
        <FundWalletDialog
          wallet={wallet.data}
          suggested={shortfall || undefined}
          onClose={() => {
            setShortfall(null);
            wallet.refetch();
          }}
        />
      )}
    </div>
  );
}

function Row({
  label,
  value,
  muted,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div className="flex justify-between">
      <span className={muted ? "text-neutral-500" : "text-neutral-400"}>
        {label}
      </span>
      <span className={muted ? "text-neutral-500" : "text-neutral-300"}>
        {value}
      </span>
    </div>
  );
}
