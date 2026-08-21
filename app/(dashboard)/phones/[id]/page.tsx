"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import type { Phone } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export default function PhoneDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const qc = useQueryClient();
  const [callerId, setCallerId] = useState("");
  const [forwardTo, setForwardTo] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const phone = useQuery({
    queryKey: ["phone", id],
    queryFn: () => api.get<Phone>(`/api/phones/${id}`),
  });

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["phone", id] });
    qc.invalidateQueries({ queryKey: ["phones"] });
  };

  const setCallerIdMut = useMutation({
    mutationFn: () => api.post(`/api/phones/${id}/caller-id`, { caller_id: callerId }),
    onSuccess: () => {
      setMessage("Caller ID updated");
      setCallerId("");
      invalidate();
    },
    onError: (e) => setMessage(e instanceof Error ? e.message : "Failed"),
  });

  const dndMut = useMutation({
    mutationFn: (enabled: boolean) =>
      api.post(`/api/phones/${id}/dnd`, { enabled }),
    onSuccess: invalidate,
  });

  const forwardMut = useMutation({
    mutationFn: (input: { enabled: boolean; forward_to?: string }) =>
      api.post(`/api/phones/${id}/forward`, input),
    onSuccess: () => {
      setMessage("Forwarding updated");
      setForwardTo("");
      invalidate();
    },
    onError: (e) => setMessage(e instanceof Error ? e.message : "Failed"),
  });

  if (phone.isLoading) return <p className="text-neutral-500">Loading…</p>;
  if (phone.isError || !phone.data)
    return <p className="text-red-600">Phone not found.</p>;

  const p = phone.data;

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/phones" className="text-sm text-neutral-500 hover:text-brand">
        ← My Phones
      </Link>

      <div className="mt-3 mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{p.did_number}</h1>
          <p className="text-sm text-neutral-500">
            Extension {p.sip_extension}
            {p.mac_address ? ` · MAC ${p.mac_address}` : ""}
          </p>
        </div>
        <StatusBadge status={p.status} />
      </div>

      {message && (
        <p className="mb-4 rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-700">
          {message}
        </p>
      )}

      {/* Caller ID */}
      <Card>
        <CardHeader>
          <CardTitle>Outbound Caller ID</CardTitle>
          <p className="mt-0.5 text-sm text-neutral-500">
            The number people see when this phone calls out. Must be one of your
            DIDs.
          </p>
        </CardHeader>
        <CardContent className="flex items-end gap-3">
          <div className="flex-1">
            <Label htmlFor="caller-id">New caller ID</Label>
            <Input
              id="caller-id"
              value={callerId}
              onChange={(e) => setCallerId(e.target.value)}
              placeholder="+2348012345678"
            />
          </div>
          <Button
            onClick={() => setCallerIdMut.mutate()}
            disabled={!callerId || setCallerIdMut.isPending}
          >
            Update
          </Button>
        </CardContent>
      </Card>

      {/* Call forwarding */}
      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Call Forwarding</CardTitle>
          <p className="mt-0.5 text-sm text-neutral-500">
            {p.forward_to
              ? `Currently forwarding to ${p.forward_to}`
              : "Forwarding is off"}
          </p>
        </CardHeader>
        <CardContent className="flex items-end gap-3">
          <div className="flex-1">
            <Label htmlFor="forward-to">Forward to</Label>
            <Input
              id="forward-to"
              value={forwardTo}
              onChange={(e) => setForwardTo(e.target.value)}
              placeholder="+234809991234"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => forwardMut.mutate({ enabled: true, forward_to: forwardTo })}
            disabled={!forwardTo || forwardMut.isPending}
          >
            Enable
          </Button>
          <Button
            variant="ghost"
            onClick={() => forwardMut.mutate({ enabled: false })}
            disabled={!p.forward_to || forwardMut.isPending}
          >
            Disable
          </Button>
        </CardContent>
      </Card>

      {/* DND */}
      <Card className="mt-4">
        <CardContent className="flex items-center justify-between">
          <div>
            <p className="font-semibold">Do Not Disturb</p>
            <p className="text-sm text-neutral-500">
              Silence incoming calls on this device.
            </p>
          </div>
          <Button
            variant={p.dnd_enabled ? "danger" : "outline"}
            onClick={() => dndMut.mutate(!p.dnd_enabled)}
            disabled={dndMut.isPending}
          >
            {p.dnd_enabled ? "Turn off" : "Turn on"}
          </Button>
        </CardContent>
      </Card>

      <p className="mt-4 text-xs text-neutral-400">
        Last registered: {formatDate(p.last_registered_at)}
      </p>
    </div>
  );
}
