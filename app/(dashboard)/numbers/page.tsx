"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Hash, Plus } from "lucide-react";
import { api, ApiError, ERR_INSUFFICIENT_FUNDS } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { Skeleton, EmptyState, ErrorState } from "@/components/ui/states";
import NumberDetailsDialog from "@/components/numbers/number-details-dialog";
import PageHeader from "@/components/dashboard/page-header";
import { FundWalletDialog } from "@/components/wallet/fund-wallet";
import type { InsufficientFunds, OwnedNumber, Wallet as WalletType } from "@/lib/types";

export default function MyNumbersPage() {
  const qc = useQueryClient();
  const [shortfall, setShortfall] = useState<number | null>(null);
  const [renewing, setRenewing] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const numbers = useQuery({
    queryKey: ["numbers"],
    queryFn: () => api.get<OwnedNumber[]>("/api/numbers"),
  });
  // Only needed to pre-fill the top-up dialog when a renewal falls short.
  const wallet = useQuery({
    queryKey: ["wallet"],
    queryFn: () => api.get<WalletType>("/api/wallet"),
  });

  const renew = useMutation({
    mutationFn: (phoneId: string) =>
      api.post(`/api/numbers/${phoneId}/renew`, { duration_months: 1 }),
    onMutate: (phoneId) => setRenewing(phoneId),
    onSettled: () => setRenewing(null),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["numbers"] });
      qc.invalidateQueries({ queryKey: ["wallet"] });
      qc.invalidateQueries({ queryKey: ["dashboard"] });
    },
    onError: (err) => {
      // A 402 carries the exact shortfall, so we can open the top-up dialog
      // pre-filled instead of just reporting failure.
      if (err instanceof ApiError && err.code === ERR_INSUFFICIENT_FUNDS) {
        setShortfall((err.data as InsufficientFunds)?.shortfall ?? null);
      }
    },
  });

  const closeDetails = useCallback(() => setSelectedId(null), []);

  const rows = numbers.data ?? [];
  // Derived from the live query, so a renewal refreshes the open dialog too.
  const selected = rows.find((n) => n.phone.id === selectedId);

  return (
    <>
    <div className="animate-fade-in-up">
      <PageHeader
        title="My Numbers"
        subtitle="Your lines, their subscriptions and renewal dates"
        action={
          <Link
            href="/store"
            className="flex h-12 w-[154px] items-center justify-center gap-1.5 rounded-[10px] bg-[#FF9C4B] px-4 py-3 text-[16px] leading-6 text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-fg hover:text-surface"
          >
            Buy Number
          </Link>
        }
      />

      {renew.isError &&
        !(renew.error instanceof ApiError && renew.error.code === ERR_INSUFFICIENT_FUNDS) && (
          <div className="mb-4">
            <ErrorState message={renew.error instanceof Error ? renew.error.message : undefined} />
          </div>
        )}

      {numbers.isLoading ? (
        <div className="space-y-3 rounded-[10px] bg-surface-raised p-5">
          {[0, 1].map((i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      ) : numbers.isError ? (
        <ErrorState message={numbers.error instanceof Error ? numbers.error.message : undefined} />
      ) : rows.length === 0 ? (
        <div className="rounded-[10px] bg-surface-raised">
          <EmptyState
            icon={<Hash className="h-7 w-7" />}
            title="No numbers yet"
            description="Buy a number and we'll issue SIP credentials you can use on any deskphone or softphone."
            action={
              <Link href="/store">
                <Button size="lg">
                  <Plus className="h-4 w-4" /> Buy your first number
                </Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div className="overflow-hidden rounded-[10px] bg-surface-raised shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="bg-surface-elevated text-[11px] uppercase leading-4 tracking-[0.55px] text-fg-muted">
                  <th className="px-6 py-[14px] font-normal">Number</th>
                  <th className="px-6 py-[14px] font-normal">Extension</th>
                  <th className="px-6 py-[14px] font-normal">Status</th>
                  <th className="px-6 py-[14px] font-normal">Duration</th>
                  <th className="px-6 py-[14px] font-normal">Next Due</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((n, i) => {
                  const sub = n.subscription;
                  return (
                    <tr
                      key={n.phone.id}
                      style={{ "--stagger-index": i } as React.CSSProperties}
                      className="stagger-in animate-fade-in-up transition-colors hover:bg-fg/[0.03]"
                    >
                      <td className="px-6 py-4">
                        <button
                          type="button"
                          onClick={() => setSelectedId(n.phone.id)}
                          aria-haspopup="dialog"
                          className="block text-left text-[14px] leading-5 text-fg hover:text-accent"
                        >
                          +{n.did_number.replace(/^\+/, "")}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedId(n.phone.id)}
                          aria-haspopup="dialog"
                          aria-label={`View details for ${n.did_number}`}
                          className="mt-1 rounded-[4px] border border-line bg-surface-elevated px-[9px] py-[3px] text-[10px] leading-4 text-fg-muted transition-colors hover:border-[#FF9C4B]/40 hover:text-fg"
                        >
                          View
                        </button>
                      </td>
                      <td className="px-6 py-4 text-[14px] text-[rgba(210,210,210,0.8)]">{n.phone.sip_extension}</td>
                      <td className="px-6 py-4">
                        <StatusBadge status={n.status} />
                      </td>
                      <td className="px-6 py-4 text-[14px] text-[rgba(210,210,210,0.8)]">
                        {sub ? `${sub.days_remaining ?? 0} days left` : "—"}
                      </td>
                      <td className="px-6 py-4 text-[14px] text-[rgba(210,210,210,0.8)]">
                        {sub?.end_date
                          ? new Date(sub.end_date).toLocaleDateString("en-NG", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                          : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>

      {selected && (
        <NumberDetailsDialog
          number={selected}
          renewing={renewing === selected.phone.id}
          onRenew={() => renew.mutate(selected.phone.id)}
          onInsufficientFunds={setShortfall}
          onClose={closeDetails}
          closeOnEscape={shortfall === null}
        />
      )}

      {/* Rendered after the details dialog so it stacks on top of it. */}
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
