"use client";

import Link from "next/link";
import { Suspense, useMemo } from "react";
import {
  ArrowRight,
  Hash,
  Link2,
  PhoneCall,
  PhoneMissed,
  Plus,
  RefreshCw,
  Timer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { Skeleton, EmptyState, ErrorState } from "@/components/ui/states";
import { PaymentReturn } from "@/components/wallet/payment-return";
import CallTrafficChart from "@/components/dashboard/call-traffic-chart";
import AnswerRateCard from "@/components/dashboard/answer-rate-card";
import PeakHoursCard from "@/components/dashboard/peak-hours-card";
import { useAuth } from "@/lib/auth-context";
import { useDashboard } from "@/lib/use-dashboard";
import { useRecentCalls } from "@/lib/use-recent-calls";
import { formatTalkTime, peakInboundWindow, summarizeTraffic } from "@/lib/call-analytics";
import type { DashboardSummary } from "@/lib/types";

// Token-backed so the small text stays readable in both themes.
const GREEN = "rgb(var(--accent-success))";
const RED = "rgb(var(--accent-danger))";
const GRAY = "rgb(var(--fg-muted))";

function todayLabel() {
  const d = new Date();
  const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
  const month = d.toLocaleDateString("en-US", { month: "short" });
  return `${weekday}, ${month} ${d.getDate()} ${d.getFullYear()}`;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const summary = useDashboard();
  const calls = useRecentCalls();

  const traffic = useMemo(() => (calls.data ? summarizeTraffic(calls.data) : undefined), [calls.data]);
  const peak = useMemo(() => (calls.data ? peakInboundWindow(calls.data) : null), [calls.data]);

  if (summary.isError) {
    return (
      <ErrorState
        message={summary.error instanceof Error ? summary.error.message : undefined}
      />
    );
  }

  const data = summary.data;
  const firstName = user?.full_name?.split(" ")[0] ?? "there";

  return (
    <div className="animate-fade-in-up">
      <Suspense fallback={null}>
        <PaymentReturn />
      </Suspense>

      {/* Greeting */}
      <header className="mb-6 flex items-center gap-4 lg:mb-8">
        <div className="toon-icon h-14 w-14 -rotate-6 rounded-2xl text-[26px] shadow-[0_4px_0_#161719]">
          <span aria-hidden>👋</span>
        </div>
        <div>
          <h1 className="toon-title text-3xl leading-tight sm:text-4xl">Hola, {firstName}!</h1>
          <p className="mt-0.5 text-[15px] font-medium text-fg-muted">{todayLabel()}</p>
        </div>
      </header>

      {/* Key metrics */}
      <section className="mb-8">
        <StatTiles
          loading={summary.isLoading}
          stats={data?.stats}
          refreshing={summary.isFetching}
          onRefresh={() => summary.refetch()}
        />

        <div className="mt-6 flex items-center gap-[10px] text-[15px] font-medium leading-6 text-fg">
          <Link2 className="h-[18px] w-[18px] shrink-0" />
          {data && data.stats.total_numbers > 0 ? (
            <p>
              Need another line?{" "}
              <Link href="/store" className="font-bold underline decoration-[#FF9C4B] decoration-2 underline-offset-4 hover:text-accent">
                Buy a new number.
              </Link>
            </p>
          ) : (
            <p>
              <Link href="/store" className="font-bold underline decoration-[#FF9C4B] decoration-2 underline-offset-4 hover:text-accent">
                Buy New Number
              </Link>{" "}
              to start making calls, managing call logs, tracking your balance, and more.
            </p>
          )}
        </div>
      </section>

      {/* Traffic chart + secondary cards */}
      <section className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <CallTrafficChart traffic={traffic} loading={calls.isLoading} />
        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-4">
          <AnswerRateCard
            answered={traffic?.answeredCalls24h ?? 0}
            total={traffic?.totalCalls24h ?? 0}
            loading={calls.isLoading}
          />
          <PeakHoursCard peak={peak} loading={calls.isLoading} />
        </div>
      </section>

      <NumbersTable loading={summary.isLoading} numbers={data?.numbers ?? []} />
    </div>
  );
}

type Stats = DashboardSummary["stats"];

function StatTiles({
  loading,
  stats,
  refreshing,
  onRefresh,
}: {
  loading: boolean;
  stats?: Stats;
  refreshing: boolean;
  onRefresh: () => void;
}) {
  const n = (v: number) => v.toLocaleString("en-NG");
  const missedRate = stats && stats.total_calls > 0 ? (stats.missed_calls / stats.total_calls) * 100 : 0;

  const tiles = [
    {
      icon: <Hash className="h-[14px] w-[14px]" />,
      label: "Active Numbers",
      value: n(stats?.active_numbers ?? 0),
      accent: `${stats?.connected_devices ?? 0} connected`,
      accentColor: (stats?.connected_devices ?? 0) > 0 ? GREEN : GRAY,
      muted: `of ${stats?.total_numbers ?? 0} total`,
    },
    {
      icon: <PhoneCall className="h-[14px] w-[14px]" />,
      label: "Calls",
      value: n(stats?.total_calls ?? 0),
      accent: `${n(stats?.inbound_calls ?? 0)} in`,
      accentColor: GREEN,
      muted: `· ${n(stats?.outbound_calls ?? 0)} out`,
    },
    {
      icon: <PhoneMissed className="h-[14px] w-[14px]" />,
      label: "Missed Calls",
      value: n(stats?.missed_calls ?? 0),
      accent: `${missedRate.toFixed(1)}%`,
      accentColor: (stats?.missed_calls ?? 0) > 0 ? RED : GREEN,
      muted: (stats?.missed_calls ?? 0) > 0 ? "needs follow-up" : "all caught up",
    },
    {
      icon: <Timer className="h-[14px] w-[14px]" />,
      label: "Talk Time",
      value: formatTalkTime(stats?.total_duration_seconds ?? 0),
      accent: `${n(stats?.answered_calls ?? 0)} answered`,
      accentColor: GREEN,
      muted: "all time",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {tiles.map((t) => (
        <div key={t.label} className="toon-card flex flex-col justify-between gap-3 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-fg">
              <span className="toon-icon h-8 w-8 rounded-lg">{t.icon}</span>
              <span className="text-[13px] font-bold leading-4">{t.label}</span>
            </div>
            <button
              onClick={onRefresh}
              aria-label={`Refresh ${t.label}`}
              className="text-fg-muted transition-colors hover:text-fg"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            </button>
          </div>

          {loading ? (
            <Skeleton className="h-8 w-20" />
          ) : (
            <p className="toon-title text-3xl leading-9">{t.value}</p>
          )}

          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: t.accentColor }} />
            <span style={{ color: t.accentColor }}>{t.accent}</span>
            <span className="text-fg-muted">{t.muted}</span>
          </div>
        </div>
      ))}
    </div>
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
      <div className="space-y-3 toon-card p-5">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-14 w-full" />
        ))}
      </div>
    );
  }

  if (numbers.length === 0) {
    return (
      <div className="toon-card">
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
      </div>
    );
  }

  return (
    <section>
      <div className="flex items-center justify-between pb-4 pt-2">
        <h2 className="toon-title text-xl">My Numbers</h2>
        <Link
          href="/numbers"
          className="toon-btn toon-btn-plain toon-btn-sm"
        >
          View all <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="overflow-hidden toon-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="toon-thead">
                <th className="px-6 py-[14px] font-bold">Number</th>
                <th className="px-6 py-[14px] font-bold">Extension</th>
                <th className="px-6 py-[14px] font-bold">Status</th>
                <th className="px-6 py-[14px] font-bold">Duration</th>
                <th className="px-6 py-[14px] font-bold">Next Due</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {numbers.slice(0, 5).map((n, i) => (
                <tr
                  key={n.phone_id}
                  style={{ "--stagger-index": i } as React.CSSProperties}
                  className="stagger-in animate-fade-in-up transition-colors hover:bg-fg/[0.03]"
                >
                  <td className="px-6 py-4">
                    <p className="text-[15px] font-bold leading-5 text-fg">+{n.did_number.replace(/^\+/, "")}</p>
                    <div className="mt-1 flex gap-1">
                      {n.voice && <LineChip>Voice</LineChip>}
                      {n.sms && <LineChip>SMS</LineChip>}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-[14px] text-fg-muted">{n.sip_extension}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={n.status} />
                  </td>
                  <td className="px-6 py-4 text-[14px] text-fg-muted">
                    {n.subscription?.days_remaining != null
                      ? `${n.subscription.days_remaining} days left`
                      : "—"}
                  </td>
                  <td className="px-6 py-4 text-[14px] text-fg-muted">
                    {n.subscription?.end_date
                      ? new Date(n.subscription.end_date).toLocaleDateString("en-NG", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function LineChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line-strong bg-surface-elevated px-2.5 py-0.5 text-[11px] font-bold leading-4 text-fg-muted">
      {children}
    </span>
  );
}
