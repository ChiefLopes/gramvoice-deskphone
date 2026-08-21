"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PhoneCall } from "lucide-react";
import type { DID, PhoneModel } from "@/lib/types";
import { cn, formatNGN } from "@/lib/utils";

export default function StorePage() {
  const router = useRouter();
  const qc = useQueryClient();
  const [modelId, setModelId] = useState<string | null>(null);
  const [didId, setDidId] = useState<string | null>(null);
  const [address, setAddress] = useState("");
  const [error, setError] = useState<string | null>(null);

  const models = useQuery({
    queryKey: ["models"],
    queryFn: () => api.get<PhoneModel[]>("/api/store/models"),
  });
  const dids = useQuery({
    queryKey: ["dids"],
    queryFn: () => api.get<{ dids: DID[] }>("/api/store/dids?limit=12"),
  });

  const order = useMutation({
    mutationFn: () =>
      api.post<{ checkout_url: string; id: string }>("/api/orders", {
        phone_model_id: modelId,
        did_number_id: didId,
        shipping_address: address,
      }),
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: ["orders"] });
      // Flutterwave checkout if available; otherwise the order detail page.
      if (data.checkout_url) {
        window.location.href = data.checkout_url;
      } else {
        router.push(`/orders/${data.id}`);
      }
    },
    onError: (e) =>
      setError(e instanceof Error ? e.message : "Could not place order"),
  });

  const selected =
    models.data?.find((m) => m.id === modelId)?.price ?? 0;

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-bold">Store</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Pick a phone and a number — it ships pre-configured and ready to plug
        in. Every number includes the ₦36,000/month unlimited calling plan.
      </p>

      {/* Phones */}
      <h2 className="mb-3 mt-8 font-semibold">1. Choose your phone</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(models.data ?? []).map((m) => (
          <button
            key={m.id}
            onClick={() => setModelId(m.id)}
            className={cn(
              "overflow-hidden rounded-xl border bg-white text-left shadow-card transition-all",
              modelId === m.id
                ? "border-brand ring-2 ring-brand/30"
                : "border-neutral-100 hover:border-brand-200"
            )}
          >
            {m.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={m.image_url}
                alt={m.display_name}
                className="h-40 w-full object-cover"
              />
            ) : (
              <div className="flex h-40 w-full items-center justify-center bg-neutral-50 text-neutral-300">
                <PhoneCall className="h-10 w-10" />
              </div>
            )}
            <div className="p-5">
              <p className="font-semibold">{m.display_name}</p>
              <p className="mt-1 text-sm text-neutral-500">
                <span className="text-lg font-bold text-brand">
                  {formatNGN(m.price)}
                </span>{" "}
                one-time
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* DIDs */}
      <h2 className="mb-3 mt-8 font-semibold">2. Choose your number</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(dids.data?.dids ?? []).map((d) => (
          <button
            key={d.id}
            onClick={() => setDidId(d.id)}
            className={cn(
              "rounded-xl border bg-white p-4 text-center shadow-card transition-all",
              didId === d.id
                ? "border-brand ring-2 ring-brand/30"
                : "border-neutral-100 hover:border-brand-200"
            )}
          >
            <p className="font-semibold">{d.number}</p>
            <p className="mt-1 text-xs text-emerald-600">Included in plan</p>
          </button>
        ))}
      </div>

      {/* Checkout */}
      <Card className="mt-8">
        <CardContent className="space-y-4">
          <h2 className="font-semibold">3. Shipping & payment</h2>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Delivery address"
            rows={2}
            className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          <div className="flex items-center justify-between border-t border-neutral-100 pt-4">
            <div>
              <p className="text-sm text-neutral-500">
                Device (one-time){" "}
                <span className="font-medium text-neutral-900">
                  {formatNGN(selected)}
                </span>{" "}
                · then {formatNGN(36000)}/mo unlimited plan
              </p>
              <p className="text-xl font-bold">
                Total today: {formatNGN(selected)}
              </p>
            </div>
            <Button
              size="lg"
              disabled={!modelId || !didId || !address || order.isPending}
              onClick={() => order.mutate()}
            >
              {order.isPending ? "Placing order…" : "Pay with Flutterwave"}
            </Button>
          </div>
          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
