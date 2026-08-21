"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import type { Order } from "@/lib/types";
import { formatDate, formatNGN } from "@/lib/utils";

export default function OrdersPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: () => api.get<{ orders: Order[] }>("/api/orders"),
  });

  if (isLoading) return <p className="text-neutral-500">Loading…</p>;

  const orders = data?.orders ?? [];
  if (orders.length === 0) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="font-medium text-neutral-700">No orders yet</p>
        <Link href="/store" className="mt-2 text-sm font-medium text-brand hover:underline">
          Browse the store →
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-2xl font-bold">Orders</h1>
      <div className="space-y-3">
        {orders.map((o) => (
          <Link key={o.id} href={`/orders/${o.id}`}>
            <Card className="transition-shadow hover:shadow-md">
              <CardContent className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">
                    Order #{o.id.slice(0, 8)}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    {formatDate(o.created_at)}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-semibold">
                    {formatNGN(o.amount_paid ?? 0)}
                  </span>
                  <StatusBadge status={o.status} />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
