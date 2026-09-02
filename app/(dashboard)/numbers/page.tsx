"use client";

import Link from "next/link";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Hash,
  Plus,
  RefreshCw,
  Loader2,
  Wallet as WalletIcon,
  ChevronDown,
} from "lucide-react";
import { api, ApiError, ERR_INSUFFICIENT_FUNDS } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { Skeleton, EmptyState, ErrorState } from "@/components/ui/states";
import { SipCredentialsGrid } from "@/components/numbers/sip-credentials";
import { FundWalletDialog } from "@/components/wallet/fund-wallet";
import { cn, formatNGN, formatDate } from "@/lib/utils";
import type {
  InsufficientFunds,
  OwnedNumber,
  Wallet as WalletType,
} from "@/lib/types";

export default function MyNumbersPage() {
  const qc = useQueryClient();
  const [shortfall, setShortfall] = useState<number | null>(null);
  const [renewing, setRenewing] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const numbers = useQuery({
    queryKey: ["numbers"],
    queryFn: () => api.get<OwnedNumber[]>("/api/numbers"),
  });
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

  return (
    <div className="mx-auto max-w-5xl animate-fade-in-up">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-neutral-50">My Numbers</h1>
          <p className="mt-1 text-sm text-neutral-400">
            Your lines, their subscriptions and renewal dates
          </p>
        </div>
        <Link href="/store">
          <Button>
            <Plus className="h-4 w-4" /> Buy Number
          </Button>
        </Link>
      </header>

      {wallet.data && (
        <Card className="mb-5">
          <CardContent className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand/20 bg-brand-soft text-brand">
                <WalletIcon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-neutral-500">Wallet balance</p>
                <p className="font-semibold text-neutral-100">
                  {formatNGN(wallet.data.balance)}
                </p>
              </div>
            </div>
            <Button variant="outline" onClick={() => setShortfall(0)}>
              <Plus className="h-4 w-4" /> Add funds
            </Button>
          </CardContent>
        </Card>
      )}

      {renew.isError &&
        !(renew.error instanceof ApiError &&
          renew.error.code === ERR_INSUFFICIENT_FUNDS) && (
          <div className="mb-4">
            <ErrorState
              message={
                renew.error instanceof Error ? renew.error.message : undefined
              }
            />
          </div>
        )}

      {numbers.isLoading ? (
        <div className="space-y-3">
          {[0, 1].map((i) => (
            <Skeleton key={i} className="h-32 w-full rounded-2xl" />
          ))}
        </div>
      ) : numbers.isError ? (
        <ErrorState
          message={
            numbers.error instanceof Error ? numbers.error.message : undefined
          }
        />
      ) : (numbers.data?.length ?? 0) === 0 ? (
        <Card>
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
        </Card>
      ) : (
        <div className="space-y-3">
          {numbers.data!.map((n, i) => {
            const sub = n.subscription;
            const days = sub?.days_remaining ?? 0;
            const expiringSoon = days <= 7;

            return (
              <Card
                key={n.phone.id}
                style={{ "--stagger-index": i } as React.CSSProperties}
                className="stagger-in animate-fade-in-up"
              >
                <CardContent className="p-5">
                  <button
                    type="button"
                    onClick={() =>
                      setExpanded((cur) => (cur === n.phone.id ? null : n.phone.id))
                    }
                    aria-expanded={expanded === n.phone.id}
                    className="flex w-full flex-wrap items-start justify-between gap-4 text-left"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <p className="text-lg font-semibold text-neutral-50">
                          +{n.did_number.replace(/^\+/, "")}
                        </p>
                        <StatusBadge status={n.status} />
                      </div>
                      <p className="mt-1 text-sm text-neutral-400">
                        Extension{" "}
                        <span className="font-mono text-neutral-300">
                          {n.phone.sip_extension}
                        </span>
                        {sub ? ` · ${sub.plan_name}` : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-xs text-neutral-500">Monthly</p>
                        <p className="font-semibold text-neutral-100">
                          {formatNGN(sub?.monthly_amount)}
                        </p>
                      </div>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200",
                          expanded === n.phone.id && "rotate-180"
                        )}
                      />
                    </div>
                  </button>

                  {expanded === n.phone.id && (
                    <div className="animate-fade-in-up mt-4 border-t border-neutral-800 pt-4">
                      <p className="mb-3 text-xs text-neutral-500">
                        SIP credentials — enter these into any deskphone or
                        softphone
                      </p>
                      <SipCredentialsGrid phone={n.phone} didNumber={n.did_number} />
                    </div>
                  )}

                  {n.status === "conflict" && (
                    <p className="mt-4 rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-2.5 text-sm text-red-400">
                      This number is not routing calls yet. Our team has been
                      notified — you will not be charged again until it is live.
                    </p>
                  )}

                  {sub && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800 pt-4">
                      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        <div>
                          <p className="text-xs text-neutral-500">Renews</p>
                          <p className="text-neutral-300">
                            {formatDate(sub.end_date)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-neutral-500">Remaining</p>
                          <p
                            className={
                              expiringSoon ? "text-red-400" : "text-neutral-300"
                            }
                          >
                            {days} days
                          </p>
                        </div>
                      </div>

                      <Button
                        variant={expiringSoon ? "primary" : "outline"}
                        disabled={renewing === n.phone.id}
                        onClick={() => renew.mutate(n.phone.id)}
                      >
                        {renewing === n.phone.id ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" /> Renewing…
                          </>
                        ) : (
                          <>
                            <RefreshCw className="h-4 w-4" /> Renew 1 month
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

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
