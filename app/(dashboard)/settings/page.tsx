"use client";

import Link from "next/link";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Hash, Info, Plus, RefreshCw, User } from "lucide-react";
import { api } from "@/lib/api";
import PageHeader from "@/components/dashboard/page-header";
import { StatusBadge } from "@/components/ui/badge";
import { Skeleton, ErrorState } from "@/components/ui/states";
import { SipCredentialsGrid } from "@/components/numbers/sip-credentials";
import { EditProfileDialog } from "@/components/settings/edit-profile-dialog";
import { QueueMessageCard } from "@/components/settings/queue-message-card";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import type { OwnedNumber } from "@/lib/types";

const section = "rounded-[16px] bg-[#161719]";

export default function SettingsPage() {
  const { user } = useAuth();
  const [selected, setSelected] = useState(0);
  const [editing, setEditing] = useState(false);

  const numbers = useQuery({
    queryKey: ["numbers"],
    queryFn: () => api.get<OwnedNumber[]>("/api/numbers"),
    refetchInterval: 30_000,
  });

  const lines = numbers.data ?? [];
  const line = lines[Math.min(selected, Math.max(lines.length - 1, 0))];

  return (
    <>
    <div className="animate-fade-in-up" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
      <PageHeader
        title="Settings"
        subtitle="SIP credentials for your deskphone, and your account details"
        action={
          <button
            type="button"
            onClick={() => numbers.refetch()}
            aria-label="Refresh"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2c2c2c] text-neutral-300 transition-colors hover:text-white"
          >
            <RefreshCw className={cn("h-4 w-4", numbers.isFetching && "animate-spin")} />
          </button>
        }
      />

      <section className={`${section} mb-8 flex flex-col gap-6 border-[0.3px] border-white/[0.08] p-5 sm:p-7`}>
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#242427] text-neutral-300">
            <User className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-[16px] font-semibold text-white">Account Overview</h2>
            <p className="text-[12px] text-neutral-400">Primary workspace ownership &amp; profile information</p>
          </div>
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="ml-auto rounded-[10px] border border-white/15 px-4 py-2 text-[12px] text-white transition-colors hover:bg-white/5"
          >
            Edit Details
          </button>
        </div>
        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          <Detail label="Name" value={user?.full_name} />
          <Detail label="Email" value={user?.email} />
          <Detail label="Phone" value={user?.phone_number} />
          <div className="min-w-0">
            <dt className="text-[12px] text-neutral-500">Account type</dt>
            <dd className="mt-1">
              <span className="inline-flex rounded-full bg-[#FF9C4B]/15 px-3 py-1 text-[12px] text-[#FF9C4B]">
                {user?.account_type === "organization"
                  ? user.organization_name || "Organization"
                  : "Individual"}
              </span>
            </dd>
          </div>
        </dl>
      </section>

      <h2 className="mb-4 text-[18px] font-semibold text-white">Deskphone SIP credentials</h2>

      {numbers.isLoading ? (
        <Skeleton className="h-64 w-full rounded-[16px]" />
      ) : numbers.isError ? (
        <ErrorState message={numbers.error instanceof Error ? numbers.error.message : undefined} />
      ) : lines.length === 0 ? (
        <div className={`${section} flex flex-col items-center gap-3 px-6 py-14 text-center`}>
          <Hash className="h-7 w-7 text-neutral-500" />
          <p className="text-[16px] font-semibold text-white">No lines to configure</p>
          <p className="max-w-md text-[13px] text-neutral-400">
            Buy a number and its SIP credentials will appear here, ready to enter into your deskphone.
          </p>
          <Link
            href="/store"
            className="mt-2 inline-flex h-11 items-center gap-2 rounded-[12px] bg-[#FF9C4B] px-5 text-[14px] font-medium text-white hover:opacity-90"
          >
            <Plus className="h-4 w-4" /> Buy a number
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {lines.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {lines.map((l, i) => (
                <button
                  key={l.phone.id}
                  type="button"
                  onClick={() => setSelected(i)}
                  aria-pressed={i === selected}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-[13px] transition-colors",
                    i === selected ? "bg-white font-semibold text-black" : "bg-[#161719] text-neutral-400 hover:text-white"
                  )}
                >
                  +{l.did_number.replace(/^\+/, "")}
                </button>
              ))}
            </div>
          )}
          {line && (
            <>
              <SipCard line={line} index={lines.indexOf(line)} />
              <QueueMessageCard phoneId={line.phone.id} />
            </>
          )}
        </div>
      )}
    </div>
    {editing && <EditProfileDialog onClose={() => setEditing(false)} />}
    </>
  );
}

function SipCard({ line, index }: { line: OwnedNumber; index: number }) {
  const p = line.phone;
  return (
    <section className={`${section} flex flex-col gap-6 border-[0.3px] border-white/[0.08] p-5 sm:p-8`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[20px] font-bold text-white">+{line.did_number.replace(/^\+/, "")}</p>
            <StatusBadge status={line.status} />
          </div>
          <p className="mt-1 text-[13px] text-neutral-400">
            Enter these credentials into any standard SIP deskphone, softphone, or PBX system.
          </p>
        </div>
        <span className="rounded-full bg-[#242427] px-3 py-1 text-[11px] capitalize text-neutral-400">
          SIP Line {String(index + 1).padStart(2, "0")} • {line.status}
        </span>
      </div>

      <div className="border-t border-white/10 pt-6">
        <SipCredentialsGrid phone={p} didNumber={line.did_number} variant="panel" />
      </div>

      <div className="flex gap-3 rounded-[12px] border border-[#FF9C4B]/20 bg-[#FF9C4B]/5 p-4">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9C4B]" />
        <div className="text-[12px] leading-5 text-neutral-400">
          <p className="mb-1 font-semibold text-white">Setting up your device</p>
          <p>
            On your deskphone, add a new SIP account using the username, password and server above. Once it
            registers, this page shows <span className="text-emerald-400">Connected</span> and your calls start
            appearing in{" "}
            <Link href="/calls" className="text-[#FF9C4B] hover:underline">Call Logs</Link>.
          </p>
        </div>
      </div>

      {line.status === "conflict" && (
        <p className="rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-2.5 text-sm text-red-400">
          This line is provisioned but its number is not routing calls yet. Our team has been notified.
        </p>
      )}
    </section>
  );
}

function Detail({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="min-w-0">
      <dt className="text-[12px] text-neutral-500">{label}</dt>
      <dd className="mt-1 break-words text-[14px] font-medium text-white">{value || "—"}</dd>
    </div>
  );
}
