"use client";

import { use } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import type { Order } from "@/lib/types";
import { formatDate, formatNGN } from "@/lib/utils";

const STEP_LABELS: Record<string, string> = {
  pending: "Order placed",
  paid: "Payment confirmed",
  provisioning: "Provisioning",
  shipped: "Shipped",
  delivered: "Delivered",
};

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: order, isLoading } = useQuery({
    queryKey: ["order", id],
    queryFn: () => api.get<Order>(`/api/orders/${id}`),
  });

  if (isLoading) return <p className="text-neutral-500">Loading…</p>;
  if (!order) return <p className="text-red-600">Order not found.</p>;

  const timeline = order.timeline ?? [];

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/orders" className="text-sm text-neutral-500 hover:text-brand">
        ← Orders
      </Link>

      <div className="mt-3 mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Order #{order.id.slice(0, 8)}</h1>
        <StatusBadge status={order.status} />
      </div>

      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Progress</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {timeline.length === 0 ? (
            <p className="text-sm text-neutral-500">No events yet.</p>
          ) : (
            <ol className="space-y-3">
              {timeline.map((step, i) => {
                const latest = i === timeline.length - 1;
                return (
                  <li
                    key={`${step.status}-${i}`}
                    className="flex items-center gap-3"
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        latest
                          ? "bg-brand text-white"
                          : "bg-brand-100 text-brand-700"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="font-medium">
                      {STEP_LABELS[step.status] ?? step.status}
                    </span>
                    <span className="ml-auto text-xs text-neutral-400">
                      {formatDate(step.at)}
                    </span>
                  </li>
                );
              })}
            </ol>
          )}
        </CardContent>
      </Card>

      {/* Amount */}
      <Card className="mt-4">
        <CardContent className="flex items-center justify-between">
          <span className="font-semibold">Total paid</span>
          <span className="text-xl font-bold text-brand">
            {formatNGN(order.amount_paid ?? 0)}
          </span>
        </CardContent>
      </Card>

      {/* Meta */}
      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-2 text-sm">
          <Row label="Currency" value={order.currency ?? "NGN"} />
          {order.tracking_number && (
            <Row label="Tracking" value={order.tracking_number} />
          )}
          {order.shipped_at && (
            <Row label="Shipped" value={formatDate(order.shipped_at)} />
          )}
          {order.delivered_at && (
            <Row label="Delivered" value={formatDate(order.delivered_at)} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-8">
      <span className="text-neutral-500">{label}</span>
      <span className="text-right">{value}</span>
    </div>
  );
}
