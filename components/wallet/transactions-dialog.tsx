"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowDownLeft, ArrowUpRight, X } from "lucide-react";
import { api } from "@/lib/api";
import { Skeleton, ErrorState } from "@/components/ui/states";
import { cn } from "@/lib/utils";
import type { Pagination, WalletTransaction } from "@/lib/types";

const fmt = (n: number) =>
  `₦${Math.abs(n).toLocaleString("en-NG", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-NG", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true });

/** The customer's wallet ledger: top-ups, purchases, renewals, refunds. */
export function TransactionsDialog({ onClose }: { onClose: () => void }) {
  const [page, setPage] = useState(1);
  const query = useQuery({
    queryKey: ["wallet-transactions", page],
    queryFn: () =>
      api.get<{ transactions: WalletTransaction[]; pagination: Pagination }>(
        `/api/wallet/transactions?page=${page}&limit=10`
      ),
    placeholderData: (prev) => prev,
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const txs = query.data?.transactions ?? [];
  const pages = query.data?.pagination.pages ?? 1;

  return createPortal(
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Wallet history"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[85vh] w-full max-w-[520px] flex-col rounded-t-[20px] bg-[#161719] shadow-2xl sm:rounded-[20px]"
        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
      >
        <div className="flex items-center justify-between px-6 pb-3 pt-5">
          <h2 className="text-[18px] font-bold text-white">Wallet history</h2>
          <button onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-neutral-400 hover:bg-white/5 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="min-h-[200px] flex-1 overflow-y-auto px-6 pb-2">
          {query.isLoading ? (
            <div className="space-y-3 py-2">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-12 w-full rounded-xl" />)}</div>
          ) : query.isError ? (
            <ErrorState message={query.error instanceof Error ? query.error.message : undefined} />
          ) : txs.length === 0 ? (
            <p className="py-12 text-center text-[14px] text-neutral-400">No transactions yet. Top up your wallet to get started.</p>
          ) : (
            <ul className="divide-y divide-white/10">
              {txs.map((t) => {
                const credit = t.amount > 0;
                return (
                  <li key={t.id} className="flex items-center gap-3 py-3">
                    <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full", credit ? "bg-emerald-500/10 text-emerald-400" : "bg-white/5 text-neutral-300")}>
                      {credit ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] text-white">{t.description || t.purpose}</p>
                      <p className="text-[11px] text-neutral-500">
                        {t.purpose} · {when(t.created_at)}
                        {t.status !== "completed" && <span className="ml-1 capitalize text-[#FF9C4B]">· {t.status}</span>}
                      </p>
                    </div>
                    <span className={cn("shrink-0 text-[14px] font-semibold", credit ? "text-emerald-400" : "text-white")}>
                      {credit ? "+" : "−"}{fmt(t.amount)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {pages > 1 && (
          <div className="flex items-center justify-between border-t border-white/10 px-6 py-3 text-[12px] text-neutral-400">
            <span>Page {page} of {pages}</span>
            <div className="flex gap-2">
              <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg bg-[#2c2c2c] px-3 py-1.5 text-white disabled:opacity-40">Previous</button>
              <button disabled={page >= pages} onClick={() => setPage((p) => p + 1)} className="rounded-lg bg-[#2c2c2c] px-3 py-1.5 text-white disabled:opacity-40">Next</button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
