"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, CheckCircle2, Zap, Shield } from "lucide-react";
import type { DID } from "@/lib/types";
import { cn, formatNGN } from "@/lib/utils";

export default function StorePage() {
  const router = useRouter();
  const qc = useQueryClient();
  const [didId, setDidId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const dids = useQuery({
    queryKey: ["dids"],
    queryFn: () => api.get<{ dids: DID[] }>("/api/store/dids?limit=20"),
  });

  const order = useMutation({
    mutationFn: () =>
      api.post<{ checkout_url: string; id: string }>("/api/orders", {
        did_number_id: didId,
      }),
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: ["orders"] });
      qc.invalidateQueries({ queryKey: ["phones"] });
      // Redirect to Flutterwave checkout or order detail page
      if (data.checkout_url) {
        window.location.href = data.checkout_url;
      } else {
        router.push(`/orders/${data.id}`);
      }
    },
    onError: (e) =>
      setError(e instanceof Error ? e.message : "Could not place order"),
  });

  const selectedDID = dids.data?.dids.find((d) => d.id === didId);
  const amount = selectedDID?.monthly_cost ?? 0;

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-50">Buy a Number</h1>
        <p className="mt-1 text-sm text-neutral-400">
          Choose a Nigerian business number and get instant SIP credentials. Works with any deskphone or softphone app.
        </p>
      </div>

      {/* Features */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 border border-brand/20 text-brand">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-100">Instant Activation</p>
              <p className="text-xs text-neutral-400">SIP credentials in seconds</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-100">BYOD</p>
              <p className="text-xs text-neutral-400">Use any SIP device</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-500">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-100">Dashboard Access</p>
              <p className="text-xs text-neutral-400">Call logs & status</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Available Numbers */}
      <Card>
        <CardHeader>
          <CardTitle>Available Numbers</CardTitle>
          <p className="text-sm text-neutral-400">Select a Nigerian number for your business line</p>
        </CardHeader>
        <CardContent>
          {dids.isLoading ? (
            <div className="py-12 text-center text-neutral-400">
              Loading available numbers...
            </div>
          ) : (dids.data?.dids ?? []).length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-medium text-neutral-200">No numbers available</p>
              <p className="mt-1 text-sm text-neutral-500">Check back soon for new inventory</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {(dids.data?.dids ?? []).map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDidId(d.id)}
                  className={cn(
                    "group rounded-xl border p-4 text-left transition-all",
                    didId === d.id
                      ? "border-brand bg-brand/5 ring-2 ring-brand/30"
                      : "border-neutral-800 bg-neutral-900/50 hover:border-brand/50 hover:bg-neutral-800/50"
                  )}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-mono text-lg font-semibold text-neutral-100">
                        {d.number}
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">
                        {d.type === 'local' ? 'Local' : d.type === 'tollfree' ? 'Toll-free' : 'Mobile'} • {d.country}
                      </p>
                    </div>
                    <div className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all",
                      didId === d.id
                        ? "border-brand bg-brand"
                        : "border-neutral-700 group-hover:border-brand/50"
                    )}>
                      {didId === d.id && <CheckCircle2 className="h-3 w-3 text-neutral-950" />}
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-neutral-800 pt-3">
                    <p className="text-sm font-semibold text-brand">
                      {formatNGN(d.monthly_cost)}/mo
                    </p>
                    <p className="text-xs text-neutral-500">First month</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Checkout Summary */}
      {didId && (
        <Card className="mt-6 border-brand/30 bg-neutral-900/80">
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400">Selected number</p>
                <p className="text-2xl font-bold text-neutral-50">{selectedDID?.number}</p>
                <p className="mt-1 text-sm text-neutral-400">
                  <span className="font-semibold text-brand">{formatNGN(amount)}</span> for the first month
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Button
                  size="lg"
                  disabled={!didId || order.isPending}
                  onClick={() => order.mutate()}
                  className="min-w-[200px]"
                >
                  {order.isPending ? "Processing..." : "Proceed to Payment"}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setDidId(null)}
                  className="text-neutral-400"
                >
                  Choose different number
                </Button>
              </div>
            </div>
            {error && (
              <p className="mt-4 rounded-lg bg-red-950/50 border border-red-900/50 px-3 py-2 text-sm text-red-400">
                {error}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* What you get */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>What You Get</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {[
              "Nigerian business phone number",
              "Instant SIP credentials (username, password, server)",
              "Works with any SIP-compatible deskphone or softphone",
              "Web dashboard for call logs and status",
              "Real-time connection monitoring",
              "Unlimited incoming calls",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-brand mt-0.5" />
                <span className="text-sm text-neutral-300">{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
