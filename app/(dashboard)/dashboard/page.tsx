"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Order, Phone } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { Plus, Phone as PhoneIcon, ShoppingBag, Sparkles } from "lucide-react";

export default function DashboardPage() {
  const phones = useQuery({
    queryKey: ["phones"],
    queryFn: () => api.get<Phone[]>("/api/phones"),
  });
  const orders = useQuery({
    queryKey: ["orders"],
    queryFn: () => api.get<{ orders: Order[] }>("/api/orders?limit=5"),
  });

  const registered = (phones.data ?? []).filter(
    (p) => p.status === "registered"
  ).length;

  const isNewAccount =
    !phones.isLoading &&
    !orders.isLoading &&
    (phones.data?.length ?? 0) === 0 &&
    (orders.data?.orders.length ?? 0) === 0;

  return (
    <div className="mx-auto max-w-5xl">
      {isNewAccount && (
        <div className="mb-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-200 bg-gradient-to-r from-brand-50 to-white p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">Welcome aboard! 🎉</p>
              <p className="text-sm text-neutral-600">
                Pick your business number and phone — takes about a minute.
              </p>
            </div>
          </div>
          <Link href="/onboarding">
            <Button>Get started</Button>
          </Link>
        </div>
      )}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Overview</h1>
        <Link href="/store">
          <Button>
            <Plus className="h-4 w-4" /> New order
          </Button>
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand">
              <PhoneIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold">{phones.data?.length ?? 0}</p>
              <p className="text-sm text-neutral-500">Phones</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <PhoneIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold">{registered}</p>
              <p className="text-sm text-neutral-500">Online now</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold">{orders.data?.orders.length ?? 0}</p>
              <p className="text-sm text-neutral-500">Recent orders</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Phones */}
      <Card className="mt-6">
        <CardHeader className="flex items-center justify-between pb-3">
          <CardTitle>Your phones</CardTitle>
          <Link
            href="/phones"
            className="text-sm font-medium text-brand hover:underline"
          >
            View all
          </Link>
        </CardHeader>
        <CardContent className="pt-0">
          {(phones.data ?? []).length === 0 ? (
            <EmptyState
              title="No phones yet"
              body="Order your first deskphone to get a Nigerian business number."
            />
          ) : (
            <ul className="divide-y divide-neutral-100">
              {(phones.data ?? []).slice(0, 4).map((p) => (
                <li key={p.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium">{p.did_number}</p>
                    <p className="text-xs text-neutral-500">
                      Ext {p.sip_extension}
                    </p>
                  </div>
                  <StatusBadge status={p.status} />
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Recent orders */}
      <Card className="mt-6">
        <CardHeader className="pb-3">
          <CardTitle>Recent orders</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {(orders.data?.orders ?? []).length === 0 ? (
            <EmptyState
              title="No orders yet"
              body="Browse the store to pick a phone and number."
            />
          ) : (
            <ul className="divide-y divide-neutral-100">
              {(orders.data?.orders ?? []).map((o) => (
                <li key={o.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium">Order #{o.id.slice(0, 8)}</p>
                    <p className="text-xs text-neutral-500">
                      {formatDate(o.created_at)}
                    </p>
                  </div>
                  <StatusBadge status={o.status} />
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="py-10 text-center">
      <p className="font-medium text-neutral-700">{title}</p>
      <p className="mt-1 text-sm text-neutral-500">{body}</p>
      <Link href="/store" className="mt-4 inline-block">
        <Button variant="outline" size="sm">
          Browse the store
        </Button>
      </Link>
    </div>
  );
}
