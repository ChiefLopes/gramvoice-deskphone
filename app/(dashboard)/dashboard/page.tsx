"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Wallet as WalletIcon,
  Plus,
  Globe,
  PhoneCall,
  PhoneMissed,
  Hash,
  ArrowRight,
} from "lucide-react";
import { api } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { Skeleton, EmptyState, ErrorState } from "@/components/ui/states";
import { FundWalletDialog } from "@/components/wallet/fund-wallet";
import { PaymentReturn } from "@/components/wallet/payment-return";
import { useAuth } from "@/lib/auth-context";
import type { DashboardSummary } from "@/lib/types";

export default function DashboardPage() {
  const { user } = useAuth();
  const [funding, setFunding] = useState(false);

  const summary = useQuery({
    queryKey: ["dashboard"],
    queryFn: () => api.get<DashboardSummary>("/api/dashboard"),
    // Connection status and balance both change out of band (a phone
    // registering, a transfer landing), so keep this reasonably fresh.
    refetchInterval: 30_000,
  });

  if (summary.isError) {
    return (
      <ErrorState
        message={
          summary.error instanceof Error ? summary.error.message : undefined
        }
      />
    );
  }

  const data = summary.data;
  const firstName = user?.full_name?.split(" ")[0] ?? "there";

  return (
    <div className="mx-auto max-w-6xl animate-fade-in-up">
      <Suspense fallback={null}>
        <PaymentReturn />
      </Suspense>

      <header className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-50">
          Welcome back, {firstName}!
        </h1>
        <p className="mt-1 text-sm text-neutral-400">
          Manage your numbers, calls and devices
        </p>
      </header>

      <div className="mb-6 grid gap-4 lg:grid-cols-[minmax(0,340px)_1fr]">
        <WalletCard
          loading={summary.isLoading}
          balance={data?.wallet.balance}
          currency={data?.wallet.currency}
          onFund={() => setFunding(true)}
        />
        <QuickStats loading={summary.isLoading} stats={data?.stats} />
      </div>

      <NumbersTable loading={summary.isLoading} numbers={data?.numbers ?? []} />

      {funding && data && (
        <FundWalletDialog
          wallet={data.wallet}
          onClose={() => {
            setFunding(false);
            summary.refetch();
          }}
        />
      )}
    </div>
  );
}

function WalletCard({
  loading,
  balance,
  currency,
  onFund,
}: {
  loading: boolean;
  balance?: number;
  currency?: string;
  onFund: () => void;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand-soft text-brand">
            <WalletIcon className="h-5 w-5" />
          </div>
          <span className="text-xs font-medium tracking-wide text-neutral-500">
            WALLET
          </span>
        </div>

        <p className="text-sm text-neutral-400">Available balance</p>
        {loading ? (
          <Skeleton className="mt-1 h-9 w-40" />
        ) : (
          <p className="mt-0.5 text-3xl font-bold text-neutral-50">
            {currency ?? "NGN"}{" "}
            {(balance ?? 0).toLocaleString("en-NG", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        )}

        <div className="mt-5 flex gap-2">
          <Button className="flex-1" onClick={onFund}>
            <Plus className="h-4 w-4" /> Add Funds
          </Button>
          <Link href="/store" className="flex-1">
            <Button variant="outline" className="w-full">
              Buy Number
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

function QuickStats({
  loading,
  stats,
}: {
  loading: boolean;
  stats?: DashboardSummary["stats"];
}) {
  const tiles = [
    {
      icon: <Globe className="h-5 w-5" />,
      value: stats?.active_numbers ?? 0,
      label: "Active Numbers",
      hint: `${stats?.total_numbers ?? 0} total`,
    },
    {
      icon: <PhoneCall className="h-5 w-5" />,
      value: stats?.total_calls ?? 0,
      label: "Calls",
      hint: "All time",
    },
    {
      icon: <PhoneMissed className="h-5 w-5" />,
      value: stats?.missed_calls ?? 0,
      label: "Missed Calls",
      hint: stats?.missed_calls ? "Needs follow-up" : "All caught up",
    },
  ];

  return (
    <Card>
      <CardContent className="p-5">
        <h2 className="mb-4 text-base font-semibold text-neutral-100">
          Quick Stats
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {tiles.map((t) => (
            <div
              key={t.label}
              className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-4"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border border-brand/20 bg-brand-soft text-brand">
                {t.icon}
              </div>
              {loading ? (
                <Skeleton className="h-7 w-12" />
              ) : (
                <p className="text-2xl font-bold text-neutral-50">{t.value}</p>
              )}
              <p className="text-sm text-neutral-300">{t.label}</p>
              <p className="text-xs text-neutral-500">{t.hint}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function NumbersTable({
  loading,
  numbers,
}: {
  loading: boolean;
  numbers: DashboardSummary["numbers"];
}) {
  if (loading) {
    return (
      <Card>
        <CardContent className="space-y-3 p-5">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </CardContent>
      </Card>
    );
  }

  if (numbers.length === 0) {
    return (
      <Card>
        <EmptyState
          icon={<Hash className="h-7 w-7" />}
          title="No numbers yet"
          description="Buy a Nigerian number to get instant SIP credentials for your deskphone or softphone."
          action={
            <Link href="/store">
              <Button size="lg">
                <Plus className="h-4 w-4" /> Buy your first number
              </Button>
            </Link>
          }
        />
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center justify-between px-5 py-4">
        <h2 className="text-base font-semibold text-neutral-100">My Numbers</h2>
        <Link
          href="/numbers"
          className="flex items-center gap-1 text-sm font-medium text-brand hover:underline"
        >
          View all <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-y border-neutral-800 text-left text-xs uppercase tracking-wide text-neutral-500">
              <th className="px-5 py-2.5 font-medium">Number</th>
              <th className="px-5 py-2.5 font-medium">Extension</th>
              <th className="px-5 py-2.5 font-medium">Status</th>
              <th className="px-5 py-2.5 font-medium">Duration</th>
              <th className="px-5 py-2.5 font-medium">Next Due</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800/70">
            {numbers.slice(0, 5).map((n, i) => (
              <tr
                key={n.phone_id}
                style={{ "--stagger-index": i } as React.CSSProperties}
                className="stagger-in animate-fade-in-up transition-colors hover:bg-neutral-800/20"
              >
                <td className="px-5 py-3.5">
                  <p className="font-medium text-neutral-100">
                    +{n.did_number.replace(/^\+/, "")}
                  </p>
                  <span className="mt-0.5 inline-flex rounded bg-neutral-800 px-1.5 py-0.5 text-[10px] font-medium text-neutral-400">
                    Voice
                  </span>
                </td>
                <td className="px-5 py-3.5 font-mono text-neutral-300">
                  {n.sip_extension}
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={n.status} />
                </td>
                <td className="px-5 py-3.5 text-neutral-300">
                  {n.subscription?.days_remaining != null
                    ? `${n.subscription.days_remaining} days left`
                    : "—"}
                </td>
                <td className="px-5 py-3.5 text-neutral-400">
                  {n.subscription?.end_date
                    ? new Date(n.subscription.end_date).toLocaleDateString(
                        "en-NG",
                        { day: "2-digit", month: "short", year: "numeric" }
                      )
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
