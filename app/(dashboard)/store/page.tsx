"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, Check, Loader2, Plus, RefreshCw, Search, Wallet as WalletIcon } from "lucide-react";
import PageHeader from "@/components/dashboard/page-header";
import { api, ApiError, ERR_INSUFFICIENT_FUNDS } from "@/lib/api";
import { Skeleton, ErrorState } from "@/components/ui/states";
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
  const short = total - balance;
  const refreshing = dids.isFetching || wallet.isFetching;
  const fmtNumber = (n: string) => `+${n.replace(/^\+/, "")}`;

  return (
    <>
      <div className="animate-fade-in-up" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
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
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2c2c2c] text-neutral-300 transition-colors hover:text-white"
            >
              <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
            </button>
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-start">
          <div className="min-w-0">
            <div className="mb-8 flex h-[46px] items-center gap-2 rounded-[10px] bg-[#161719] px-4">
              <Search className="h-4 w-4 shrink-0 text-neutral-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Numbers"
                aria-label="Search numbers"
                className="min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-neutral-500"
              />
            </div>

            {dids.isLoading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-[57px] w-full rounded-[10px]" />
                ))}
              </div>
            ) : dids.isError ? (
              <ErrorState message={dids.error instanceof Error ? dids.error.message : undefined} />
            ) : list.length === 0 ? (
              <div className="rounded-[10px] bg-[#161719] px-6 py-12 text-center">
                <p className="text-[16px] font-semibold text-white">No numbers available</p>
                <p className="mt-1 text-[13px] text-neutral-400">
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
                        "flex min-h-[57px] items-center justify-between rounded-[10px] border px-4 py-3 text-left transition-colors",
                        active
                          ? "border-[#FF9C4B] bg-[#1c1c1c]"
                          : "border-transparent bg-[#161719] hover:border-white/15"
                      )}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[18px] leading-6 text-white">{fmtNumber(d.number)}</p>
                        <p className="text-[12px] text-neutral-400">
                          Nigeria - Voice - {formatNGN(d.monthly_cost)}/month
                        </p>
                      </div>
                      {active && (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF9C4B] text-black">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <aside className="rounded-[20px] bg-[#161719] p-6 lg:sticky lg:top-8">
            <h2 className="text-[16px] font-semibold text-white">Summary</h2>
            <p className="border-b border-white/10 pb-3 text-[11px] text-neutral-400">
              Review selection &amp; billing duration
            </p>

            {!selected ? (
              <p className="py-8 text-[13px] text-neutral-500">Select a number to continue.</p>
            ) : (
              <div className="mt-4 space-y-5">
                <div>
                  <p className="text-[11px] text-neutral-500">Allocated Number</p>
                  <p className="text-[18px] font-semibold text-white">{fmtNumber(selected.number)}</p>
                </div>

                <div>
                  <p className="mb-2 text-[11px] uppercase text-neutral-500">Duration</p>
                  <div className="flex gap-1 rounded-[10px] bg-[#0d0d10] p-1">
                    {[1, 3, 6, 12].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMonths(m)}
                        aria-pressed={months === m}
                        className={cn(
                          "h-8 flex-1 rounded-lg text-[12px] transition-colors",
                          months === m ? "bg-white font-bold text-black" : "text-neutral-400 hover:text-white"
                        )}
                      >
                        {m}mo
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 text-[12px]">
                  <div className="flex justify-between text-neutral-400">
                    <span>{formatNGN(selected.monthly_cost)} × {months}</span>
                    <span className="text-white">{formatNGN(total)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Wallet balance</span>
                    <span className="text-white">{formatNGN(balance)}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-[14px] text-white">Total</span>
                    <span className="text-[22px] font-bold text-white">{formatNGN(total)}</span>
                  </div>
                </div>

                {balance < total && (
                  <p className="flex items-center gap-2 rounded-[10px] bg-[#FF9C4B]/10 px-3 py-3 text-[11px] text-[#facc15]">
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
                  className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[12px] bg-[#FF9C4B] px-4 py-[14px] text-[14px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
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

