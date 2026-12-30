"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, Check, Loader2, Plus, RefreshCw, Search, Wallet as WalletIcon } from "lucide-react";
import PageHeader from "@/components/dashboard/page-header";
import { api, ApiError, ERR_INSUFFICIENT_FUNDS } from "@/lib/api";
import { Skeleton, ErrorState } from "@/components/ui/states";
import { formatNGN, cn } from "@/lib/utils";
import type {
  DID,
  InsufficientFunds,
  Pagination,
  Wallet as WalletType,
} from "@/lib/types";

// Dialogs load the first time they are opened.
const FundWalletDialog = dynamic(() => import("@/components/wallet/fund-wallet").then((mod) => mod.FundWalletDialog));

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
  const short = total - balance;
  const refreshing = dids.isFetching || wallet.isFetching;
  const fmtNumber = (n: string) => `+${n.replace(/^\+/, "")}`;

  return (
    <>
      <div className="animate-fade-in-up">
        <PageHeader
          title="Buy a Number"
          subtitle="Pick a Nigerian number. SIP credentials are issued instantly, paid straight from your wallet."
          action={
            <button
              type="button"
              onClick={() => {
                dids.refetch();
                wallet.refetch();
              }}
              aria-label="Refresh numbers"
              className="toon-round"
            >
              <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
            </button>
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="min-w-0">
            <div className="toon-input mb-6 flex items-center gap-2 focus-within:border-[#FF9C4B]">
              <Search className="h-4 w-4 shrink-0 text-fg-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Numbers"
                aria-label="Search numbers"
                className="min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-fg-muted"
              />
            </div>

            {dids.isLoading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-[72px] w-full rounded-[22px]" />
                ))}
              </div>
            ) : dids.isError ? (
              <ErrorState message={dids.error instanceof Error ? dids.error.message : undefined} />
            ) : list.length === 0 ? (
              <div className="toon-card px-6 py-12 text-center">
                <p className="toon-title text-xl">No numbers available</p>
                <p className="mt-1 text-[13px] text-fg-muted">
                  {query
                    ? "No number matches that search."
                    : "There are no numbers in stock right now. Please check back shortly."}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {list.map((d) => {
                  const active = selected?.id === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelected(d)}
                      className={cn(
                        "flex min-h-[72px] items-center justify-between px-4 py-3 text-left transition-[transform,border-color] active:translate-y-px",
                        active
                          ? "toon-card"
                          : "toon-panel hover:border-line-strong"
                      )}
                    >
                      <div className="min-w-0">
                        <p className="truncate font-display text-lg font-extrabold leading-6 tracking-tight text-fg">{fmtNumber(d.number)}</p>
                        <p className="text-[12px] text-fg-muted">
                          Nigeria - Voice - {formatNGN(d.monthly_cost)}/month
                        </p>
                      </div>
                      {active && (
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#161719] bg-[#FF9C4B] text-[#161719]">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <aside className="toon-card p-6 lg:sticky lg:top-8">
            <h2 className="toon-title text-lg">Summary</h2>
            <p className="mt-1 border-b border-line pb-4 text-[13px] text-fg-muted">
              Review selection &amp; billing duration
            </p>

            {!selected ? (
              <p className="py-8 text-[13px] text-fg-muted">Select a number to continue.</p>
            ) : (
              <div className="mt-4 space-y-5">
                <div>
                  <p className="text-[13px] font-semibold text-fg-muted">Allocated Number</p>
                  <p className="toon-title text-xl">{fmtNumber(selected.number)}</p>
                </div>

                <div>
                  <p className="mb-2 text-[13px] font-semibold text-fg-muted">Duration</p>
                  <div className="flex gap-2">
                    {[1, 3, 6, 12].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMonths(m)}
                        aria-pressed={months === m}
                        className="toon-chip flex-1 px-0"
                      >
                        {m}mo
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-fg-muted">
                    <span>{formatNGN(selected.monthly_cost)} × {months}</span>
                    <span className="text-fg">{formatNGN(total)}</span>
                  </div>
                  <div className="flex justify-between text-fg-muted">
                    <span>Wallet balance</span>
                    <span className="text-fg">{formatNGN(balance)}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-line pt-3">
                    <span className="text-base font-bold text-fg">Total</span>
                    <span className="toon-title text-2xl">{formatNGN(total)}</span>
                  </div>
                </div>

                {balance < total && (
                  <p className="toon-note flex items-center gap-2 p-3 text-xs font-semibold text-accent">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    You need {formatNGN(short)} more to complete this activation.
                  </p>
                )}

                {buy.isError &&
                  !(buy.error instanceof ApiError && buy.error.code === ERR_INSUFFICIENT_FUNDS) && (
                    <ErrorState message={buy.error instanceof Error ? buy.error.message : undefined} />
                  )}

                <button
                  type="button"
                  disabled={buy.isPending}
                  onClick={() => (balance < total ? setShortfall(short) : buy.mutate())}
                  className="toon-btn toon-btn-primary h-12 w-full"
                >
                  {balance < total ? (
                    <><Plus className="h-4 w-4" /> Add funds</>
                  ) : buy.isPending ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Buying…</>
                  ) : (
                    <><WalletIcon className="h-4 w-4" /> Buy for {formatNGN(total)}</>
                  )}
                </button>
              </div>
            )}
          </aside>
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
    </>
  );
}

