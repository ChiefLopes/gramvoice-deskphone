"use client";

import Link from "next/link";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Hash, Plus, Info } from "lucide-react";
import { api } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { CopyField } from "@/components/ui/copy-field";
import { Skeleton, EmptyState, ErrorState } from "@/components/ui/states";
import { QueueMessageCard } from "@/components/settings/queue-message-card";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import type { OwnedNumber } from "@/lib/types";

export default function SettingsPage() {
  const { user } = useAuth();
  const [selected, setSelected] = useState(0);

  const numbers = useQuery({
    queryKey: ["numbers"],
    queryFn: () => api.get<OwnedNumber[]>("/api/numbers"),
    refetchInterval: 30_000,
  });

  const lines = numbers.data ?? [];
  const line = lines[selected];

  return (
    <div className="mx-auto max-w-4xl animate-fade-in-up">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-50">Settings</h1>
        <p className="mt-1 text-sm text-neutral-400">
          SIP credentials for your deskphone, and your account details
        </p>
      </header>

      <Card className="mb-5">
        <CardContent className="p-5">
          <h2 className="mb-4 text-base font-semibold text-neutral-100">
            Account
          </h2>
          <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            <Detail label="Name" value={user?.full_name} />
            <Detail label="Email" value={user?.email} />
            <Detail label="Phone" value={user?.phone_number ?? "—"} />
            <Detail
              label="Account type"
              value={
                user?.account_type === "organization"
                  ? user.organization_name || "Organization"
                  : "Individual"
              }
            />
          </dl>
        </CardContent>
      </Card>

      <h2 className="mb-3 text-base font-semibold text-neutral-100">
        Deskphone SIP credentials
      </h2>

      {numbers.isLoading ? (
        <Skeleton className="h-64 w-full rounded-2xl" />
      ) : numbers.isError ? (
        <ErrorState
          message={
            numbers.error instanceof Error ? numbers.error.message : undefined
          }
        />
      ) : lines.length === 0 ? (
        <Card>
          <EmptyState
            icon={<Hash className="h-7 w-7" />}
            title="No lines to configure"
            description="Buy a number and its SIP credentials will appear here, ready to enter into your deskphone."
            action={
              <Link href="/store">
                <Button size="lg">
                  <Plus className="h-4 w-4" /> Buy a number
                </Button>
              </Link>
            }
          />
        </Card>
      ) : (
        <>
          {lines.length > 1 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {lines.map((l, i) => (
                <button
                  key={l.phone.id}
                  onClick={() => setSelected(i)}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
                    i === selected
                      ? "border-brand bg-brand-soft text-brand"
                      : "border-neutral-800 text-neutral-400 hover:border-neutral-700"
                  )}
                >
                  +{l.did_number.replace(/^\+/, "")}
                </button>
              ))}
            </div>
          )}

          {line && (
            <>
              <SipCard line={line} />
              <QueueMessageCard phoneId={line.phone.id} />
            </>
          )}
        </>
      )}
    </div>
  );
}

function SipCard({ line }: { line: OwnedNumber }) {
  const p = line.phone;
  return (
    <Card>
      <CardContent className="p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-lg font-semibold text-neutral-50">
              +{line.did_number.replace(/^\+/, "")}
            </p>
            <p className="text-sm text-neutral-400">
              Enter these into any SIP deskphone or softphone
            </p>
          </div>
          <StatusBadge status={line.status} />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <CopyField label="Username / Extension" value={p.sip_extension} />
          <CopyField label="Password" value={p.sip_password} secret />
          <CopyField label="SIP server" value={p.sip_server ?? ""} />
          <CopyField label="Port" value={String(p.sip_port ?? 5060)} />
          <CopyField label="Transport" value="UDP" />
          <CopyField label="Caller ID" value={p.caller_id ?? line.did_number} />
        </div>

        <div className="mt-4 flex gap-3 rounded-xl border border-neutral-800 bg-neutral-900/40 p-4">
          <Info className="h-4 w-4 shrink-0 text-brand" />
          <div className="text-sm text-neutral-400">
            <p className="mb-1 font-medium text-neutral-300">
              Setting up your device
            </p>
            <p>
              On your deskphone, add a new SIP account using the username,
              password and server above. Once it registers, this page shows{" "}
              <span className="text-emerald-400">Connected</span> and your calls
              start appearing in Call Logs.
            </p>
          </div>
        </div>

        {line.status === "conflict" && (
          <p className="mt-3 rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-2.5 text-sm text-red-400">
            This line is provisioned but its number is not routing calls yet.
            Our team has been notified.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function Detail({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <dt className="text-xs text-neutral-500">{label}</dt>
      <dd className="mt-0.5 text-sm text-neutral-200">{value || "—"}</dd>
    </div>
  );
}
