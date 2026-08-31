"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Phone } from "@/lib/types";
import { 
  Phone as PhoneIcon, 
  PhoneIncoming, 
  PhoneOutgoing, 
  PhoneMissed,
  Copy,
  CheckCircle2,
  XCircle,
  Plus
} from "lucide-react";
import { useState } from "react";

export default function DashboardPage() {
  const phones = useQuery({
    queryKey: ["phones"],
    queryFn: () => api.get<Phone[]>("/api/phones"),
  });

  const hasPhones = (phones.data?.length ?? 0) > 0;
  const activePhone = phones.data?.[0]; // Show first phone for simplicity

  if (phones.isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-neutral-400">Loading your phone...</p>
      </div>
    );
  }

  if (!hasPhones) {
    return <EmptyState />;
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-50">Dashboard</h1>
          <p className="text-sm text-neutral-400 mt-1">Manage your phone line and view call activity</p>
        </div>
        <Link href="/store">
          <Button>
            <Plus className="h-4 w-4" /> Buy another number
          </Button>
        </Link>
      </div>

      {/* Connection Status */}
      {activePhone && <ConnectionStatus phone={activePhone} />}

      {/* SIP Credentials */}
      {activePhone && <SIPCredentials phone={activePhone} />}

      {/* Call Stats */}
      {activePhone && <CallStats phoneId={activePhone.id} />}

      {/* Recent Calls */}
      {activePhone && <RecentCalls phoneId={activePhone.id} />}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 border border-brand/20 text-brand">
        <PhoneIcon className="h-8 w-8" />
      </div>
      <h2 className="text-xl font-semibold text-neutral-100">No phone line yet</h2>
      <p className="mt-2 max-w-sm text-neutral-400">
        Get started by purchasing a Nigerian number with instant SIP credentials.
      </p>
      <Link href="/store" className="mt-6">
        <Button size="lg">
          <Plus className="h-4 w-4" /> Buy your first number
        </Button>
      </Link>
    </div>
  );
}

function ConnectionStatus({ phone }: { phone: Phone }) {
  const isRegistered = phone.status === "registered";
  
  return (
    <Card className="mb-6">
      <CardContent className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            isRegistered 
              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500' 
              : 'bg-neutral-800 border border-neutral-700 text-neutral-400'
          }`}>
            {isRegistered ? (
              <CheckCircle2 className="h-6 w-6" />
            ) : (
              <XCircle className="h-6 w-6" />
            )}
          </div>
          <div>
            <p className="text-lg font-semibold text-neutral-100">
              {phone.did_number}
            </p>
            <p className="text-sm text-neutral-400">
              {isRegistered ? (
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Connected & receiving calls
                </span>
              ) : (
                "Not connected - Configure your device"
              )}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-neutral-500">SIP Extension</p>
          <p className="text-lg font-mono font-semibold text-neutral-200">{phone.sip_extension}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function SIPCredentials({ phone }: { phone: Phone }) {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>SIP Credentials</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <CredentialField
            label="Username"
            value={phone.sip_extension}
            onCopy={() => copy(phone.sip_extension, "username")}
            copied={copied === "username"}
          />
          <CredentialField
            label="Password"
            value={phone.sip_password}
            onCopy={() => copy(phone.sip_password, "password")}
            copied={copied === "password"}
            masked
          />
          <CredentialField
            label="Server"
            value="sip.gramvoice.com"
            onCopy={() => copy("sip.gramvoice.com", "server")}
            copied={copied === "server"}
          />
          <CredentialField
            label="Port"
            value="5060"
            onCopy={() => copy("5060", "port")}
            copied={copied === "port"}
          />
        </div>
        <p className="text-xs text-neutral-500 pt-2">
          Use these credentials to configure any SIP deskphone or softphone app
        </p>
      </CardContent>
    </Card>
  );
}

function CredentialField({ 
  label, 
  value, 
  onCopy, 
  copied, 
  masked 
}: { 
  label: string;
  value: string;
  onCopy: () => void;
  copied: boolean;
  masked?: boolean;
}) {
  return (
    <div className="rounded-lg bg-neutral-800/50 border border-neutral-700 p-3">
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-neutral-500 mb-1">{label}</p>
          <p className="font-mono text-sm text-neutral-200 truncate">
            {masked ? '••••••••' : value}
          </p>
        </div>
        <button
          onClick={onCopy}
          className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-700 bg-neutral-800 text-neutral-400 hover:text-brand hover:border-brand/50 transition-colors"
        >
          {copied ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}

function CallStats({ phoneId }: { phoneId: string }) {
  // TODO: Fetch real call stats from API
  const stats = {
    received: 24,
    outgoing: 18,
    missed: 3,
  };

  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-3">
      <Card>
        <CardContent className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
            <PhoneIncoming className="h-5 w-5" />
          </div>
          <div>
            <p className="text-2xl font-bold text-neutral-100">{stats.received}</p>
            <p className="text-sm text-neutral-400">Received</p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 border border-brand/20 text-brand">
            <PhoneOutgoing className="h-5 w-5" />
          </div>
          <div>
            <p className="text-2xl font-bold text-neutral-100">{stats.outgoing}</p>
            <p className="text-sm text-neutral-400">Outgoing</p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-500/10 border border-red-500/20 text-red-500">
            <PhoneMissed className="h-5 w-5" />
          </div>
          <div>
            <p className="text-2xl font-bold text-neutral-100">{stats.missed}</p>
            <p className="text-sm text-neutral-400">Missed</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function RecentCalls({ phoneId }: { phoneId: string }) {
  // TODO: Fetch real call logs from API
  const calls = [
    { id: 1, type: 'incoming', number: '+234 801 234 5678', duration: '5:32', time: '2 hours ago' },
    { id: 2, type: 'outgoing', number: '+234 802 345 6789', duration: '12:15', time: '5 hours ago' },
    { id: 3, type: 'missed', number: '+234 803 456 7890', duration: '0:00', time: '1 day ago' },
    { id: 4, type: 'incoming', number: '+234 804 567 8901', duration: '8:04', time: '1 day ago' },
  ];

  return (
    <Card>
      <CardHeader className="flex items-center justify-between pb-3">
        <CardTitle>Recent Calls</CardTitle>
        <Link
          href="/phones"
          className="text-sm font-medium text-brand hover:underline"
        >
          View all
        </Link>
      </CardHeader>
      <CardContent className="pt-0">
        <ul className="divide-y divide-neutral-800">
          {calls.map((call) => (
            <li key={call.id} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  call.type === 'incoming' 
                    ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500'
                    : call.type === 'outgoing'
                    ? 'bg-brand/10 border border-brand/20 text-brand'
                    : 'bg-red-500/10 border border-red-500/20 text-red-500'
                }`}>
                  {call.type === 'incoming' && <PhoneIncoming className="h-4 w-4" />}
                  {call.type === 'outgoing' && <PhoneOutgoing className="h-4 w-4" />}
                  {call.type === 'missed' && <PhoneMissed className="h-4 w-4" />}
                </div>
                <div>
                  <p className="font-medium text-neutral-200">{call.number}</p>
                  <p className="text-xs text-neutral-500">{call.time}</p>
                </div>
              </div>
              <p className="text-sm font-mono text-neutral-400">{call.duration}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
