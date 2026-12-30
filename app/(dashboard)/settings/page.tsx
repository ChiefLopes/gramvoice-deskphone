"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Hash, Info, Plus, RefreshCw, User, Clock } from "lucide-react";
import { api } from "@/lib/api";
import PageHeader from "@/components/dashboard/page-header";
import { StatusBadge } from "@/components/ui/badge";
import { Skeleton, ErrorState } from "@/components/ui/states";
import { SipCredentialsGrid } from "@/components/numbers/sip-credentials";
import { QueueMessageCard } from "@/components/settings/queue-message-card";
import { PSTNForwardingCard } from "@/components/settings/pstn-forwarding-card";
import AwayModeToggle from "@/components/numbers/away-mode-toggle";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import type { OwnedNumber } from "@/lib/types";

// Dialogs load the first time they are opened.
const EditProfileDialog = dynamic(() => import("@/components/settings/edit-profile-dialog").then((mod) => mod.EditProfileDialog));
const OfficeHoursDialog = dynamic(() => import("@/components/numbers/office-hours-dialog"));

const section = "toon-card";

export default function SettingsPage() {
  const { user } = useAuth();
  const [selected, setSelected] = useState(0);
  const [editing, setEditing] = useState(false);
  const [officeHoursOpen, setOfficeHoursOpen] = useState(false);

  const numbers = useQuery({
    queryKey: ["numbers"],
    queryFn: () => api.get<OwnedNumber[]>("/api/numbers"),
    refetchInterval: 30_000,
  });

  const lines = numbers.data ?? [];
  const line = lines[Math.min(selected, Math.max(lines.length - 1, 0))];

  return (
    <>
    <div className="animate-fade-in-up">
      <PageHeader
        title="Settings"
        subtitle="SIP credentials for your deskphone, and your account details"
        action={
          <button
            type="button"
            onClick={() => numbers.refetch()}
            aria-label="Refresh"
            className="toon-round"
          >
            <RefreshCw className={cn("h-4 w-4", numbers.isFetching && "animate-spin")} />
          </button>
        }
      />

      <section className={`${section} mb-8 flex flex-col gap-6 p-5 sm:p-7`}>
        <div className="flex flex-wrap items-center gap-4">
          <span className="toon-icon">
            <User className="h-5 w-5" />
          </span>
          <div>
            <h2 className="toon-title text-lg">Account Overview</h2>
            <p className="text-[12px] text-fg-muted">Primary workspace ownership &amp; profile information</p>
          </div>
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="ml-auto toon-btn toon-btn-plain toon-btn-sm"
          >
            Edit Details
          </button>
        </div>
        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          <Detail label="Name" value={user?.full_name} />
          <Detail label="Email" value={user?.email} />
          <Detail label="Phone" value={user?.phone_number} />
          <div className="min-w-0">
            <dt className="text-[12px] text-fg-muted">Account type</dt>
            <dd className="mt-1">
              <span className="inline-flex rounded-full bg-[#FF9C4B]/15 px-3 py-1 text-[12px] text-accent">
                {user?.account_type === "organization"
                  ? user.organization_name || "Organization"
                  : "Individual"}
              </span>
            </dd>
          </div>
        </dl>
      </section>

      <h2 className="mb-4 toon-title text-xl">Deskphone SIP credentials</h2>

      {numbers.isLoading ? (
        <Skeleton className="h-64 w-full rounded-[16px]" />
      ) : numbers.isError ? (
        <ErrorState message={numbers.error instanceof Error ? numbers.error.message : undefined} />
      ) : lines.length === 0 ? (
        <div className={`${section} flex flex-col items-center gap-3 px-6 py-14 text-center`}>
          <span className="toon-icon h-16 w-16 -rotate-3 rounded-2xl shadow-[0_4px_0_#161719]"><Hash className="h-7 w-7" /></span>
          <p className="toon-title text-xl">No lines to configure</p>
          <p className="max-w-md text-[13px] text-fg-muted">
            Buy a number and its SIP credentials will appear here, ready to enter into your deskphone.
          </p>
          <Link
            href="/store"
            className="mt-2 toon-btn toon-btn-primary"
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
                  className="toon-chip"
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
              <OfficeHoursCard 
                phoneId={line.phone.id} 
                extension={line.phone.sip_extension}
                didNumber={line.did_number}
                onConfigure={() => setOfficeHoursOpen(true)}
              />
              <PSTNForwardingCard 
                phone={line.phone} 
                didNumber={line.did_number}
              />
            </>
          )}
        </div>
      )}
    </div>
    {editing && <EditProfileDialog onClose={() => setEditing(false)} />}
    {officeHoursOpen && line && (
      <OfficeHoursDialog 
        phoneId={line.phone.id} 
        onClose={() => setOfficeHoursOpen(false)} 
      />
    )}
    </>
  );
}

function SipCard({ line, index }: { line: OwnedNumber; index: number }) {
  const p = line.phone;
  return (
    <section className={`${section} flex flex-col gap-6 p-5 sm:p-8`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="toon-title text-2xl">+{line.did_number.replace(/^\+/, "")}</p>
            <StatusBadge status={line.status} />
          </div>
          <p className="mt-1 text-[13px] text-fg-muted">
            Enter these credentials into any standard SIP deskphone, softphone, or PBX system.
          </p>
        </div>
        <span className="rounded-full bg-surface-elevated px-3 py-1 text-[11px] capitalize text-fg-muted">
          SIP Line {String(index + 1).padStart(2, "0")} • {line.status}
        </span>
      </div>

      <div className="border-t border-line pt-6">
        <SipCredentialsGrid phone={p} didNumber={line.did_number} variant="panel" />
      </div>

      <div className="flex gap-3 toon-note">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
        <div className="text-[12px] leading-5 text-fg-muted">
          <p className="mb-1 font-semibold text-fg">Setting up your device</p>
          <p>
            On your deskphone, add a new SIP account using the username, password and server above. Once it
            registers, this page shows <span className="text-accent-success">Connected</span> and your calls start
            appearing in{" "}
            <Link href="/calls" className="text-accent hover:underline">Call Logs</Link>.
          </p>
        </div>
      </div>

      {line.status === "conflict" && (
        <p className="rounded-xl border-2 border-red-500/40 bg-red-500/10 px-3 py-2.5 text-sm text-red-700 dark:text-red-400">
          This line is provisioned but its number is not routing calls yet. Our team has been notified.
        </p>
      )}
    </section>
  );
}

function Detail({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="min-w-0">
      <dt className="text-[12px] text-fg-muted">{label}</dt>
      <dd className="mt-1 break-words text-[14px] font-medium text-fg">{value || "—"}</dd>
    </div>
  );
}

function OfficeHoursCard({ 
  phoneId, 
  extension, 
  didNumber,
  onConfigure 
}: { 
  phoneId: string; 
  extension: string;
  didNumber: string;
  onConfigure: () => void;
}) {
  return (
    <section className={`${section} flex flex-col gap-6 p-5 sm:p-8`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="toon-icon">
            <Clock className="h-5 w-5" />
          </span>
          <div>
            <h2 className="toon-title text-lg">Office Hours & Availability</h2>
            <p className="text-[12px] text-fg-muted">Control when your line accepts calls and manage away status</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onConfigure}
          className="toon-btn toon-btn-plain toon-btn-sm"
        >
          Configure Schedule
        </button>
      </div>

      <div className="flex flex-col gap-4 border-t border-line pt-6">
        {/* Away Mode Toggle */}
        <div className="flex items-center justify-between rounded-2xl border-2 border-line bg-surface-raised p-4">
          <div className="flex-1">
            <h3 className="text-[14px] font-medium text-fg">Quick Away Mode</h3>
            <p className="mt-0.5 text-[12px] text-fg-muted">
              Temporarily send all calls to voicemail (lunch breaks, meetings, etc.)
            </p>
          </div>
          <div className="ml-4">
            <AwayModeToggle phoneId={phoneId} extension={extension} />
          </div>
        </div>

        {/* Info Box */}
        <div className="flex gap-3 toon-note">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <div className="text-[12px] leading-5 text-fg-muted">
            <p className="mb-1 font-semibold text-fg">How it works</p>
            <div className="space-y-1">
              <p><strong>Office Hours:</strong> Set your regular business hours (Mon-Fri 9-5) and holidays. Calls outside these times play your out-of-office message.</p>
              <p><strong>Away Mode:</strong> Override your schedule temporarily when you step out. One-click toggle for brief absences.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
