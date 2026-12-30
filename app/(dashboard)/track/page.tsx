"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { PackageSearch, RefreshCw, Search } from "lucide-react";
import PageHeader from "@/components/dashboard/page-header";
import { JourneyCard, OrderCard, SideColumn } from "@/components/track/shipment-cards";
import { ApiError } from "@/lib/api";
import { getDeviceOrder, listDeviceOrders } from "@/lib/device-orders";
import { toShipment } from "@/lib/shipment";
import { Skeleton } from "@/components/ui/states";

function TrackContent() {
  const router = useRouter();
  const params = useSearchParams();
  const order = (params.get("order") ?? "").trim();
  const [input, setInput] = useState(order);

  const orders = useQuery({ queryKey: ["device-orders"], queryFn: listDeviceOrders });
  const detail = useQuery({
    queryKey: ["device-order", order.toUpperCase()],
    queryFn: () => getDeviceOrder(order),
    enabled: !!order,
    retry: (count, err) => !(err instanceof ApiError && err.status === 404) && count < 1,
    // A package moves while the page is open.
    refetchInterval: 60_000,
  });

  // With no ?order=, open the customer's most recent order.
  const latest = orders.data?.orders[0]?.order_number;
  useEffect(() => {
    if (!order && latest) router.replace(`/track?order=${encodeURIComponent(latest)}`);
  }, [order, latest, router]);

  useEffect(() => setInput(order), [order]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (q) router.push(`/track?order=${encodeURIComponent(q)}`);
  };

  const shipment = detail.data ? toShipment(detail.data) : null;
  const notFound = !!order && detail.isError && detail.error instanceof ApiError && detail.error.status === 404;
  const failed = !!order && detail.isError && !notFound;
  const loading = (!!order && detail.isLoading) || (!order && orders.isLoading);
  const noOrders = !order && !orders.isLoading && !latest;
  const recent = (orders.data?.orders ?? []).slice(0, 5);

  return (
    <div className="animate-fade-in-up">
      <PageHeader
        title="Track your Deskphone"
        subtitle="Keep an eye on your order from dispatch to delivery. Your deskphone is on its way!"
        action={
          <button
            type="button"
            onClick={() => {
              orders.refetch();
              if (order) detail.refetch();
            }}
            aria-label="Refresh tracking"
            className="toon-round"
          >
            <RefreshCw className={`h-4 w-4 ${detail.isFetching ? "animate-spin" : ""}`} />
          </button>
        }
      />

      <form
        onSubmit={submit}
        className="toon-card mb-6 flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:pl-5"
      >
        <Search className="hidden h-5 w-5 shrink-0 text-fg-muted sm:block" />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your order Number"
          aria-label="Order number"
          className="h-10 min-w-0 flex-1 bg-transparent px-2 text-base font-medium text-fg outline-none sm:px-0 placeholder:text-fg-muted"
        />
        <button
          type="submit"
          className="toon-btn toon-btn-primary w-full shrink-0 sm:w-auto"
        >
          Search
        </button>
      </form>

      {recent.length > 1 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {recent.map((o) => (
            <Link
              key={o.order_number}
              href={`/track?order=${encodeURIComponent(o.order_number)}`}
              aria-current={o.order_number.toUpperCase() === order.toUpperCase() ? "page" : undefined}
              className="toon-chip"
            >
              {o.order_number}
            </Link>
          ))}
        </div>
      )}

      {loading ? (
        <div className="flex flex-col gap-6">
          <Skeleton className="h-[326px] w-full rounded-[20px]" />
          <Skeleton className="h-[400px] w-full rounded-[20px]" />
        </div>
      ) : shipment ? (
        <div className="flex flex-col gap-6 xl:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <OrderCard s={shipment} />
            <JourneyCard s={shipment} />
          </div>
          <SideColumn s={shipment} />
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 toon-card px-6 py-16 text-center">
          <span className="toon-icon h-16 w-16 -rotate-3 rounded-2xl shadow-[0_4px_0_#161719]"><PackageSearch className="h-8 w-8" /></span>
          <h2 className="toon-title text-xl">
            {notFound
              ? "We couldn't find that order"
              : failed
                ? "We couldn't load your order"
                : noOrders
                  ? "No deskphone orders yet"
                  : "Enter an order number"}
          </h2>
          <p className="max-w-md text-[14px] text-fg-muted">
            {notFound
              ? "Check the number from your order confirmation (it looks like GV-XXXXXX). You can only track orders placed on your own account."
              : failed
                ? "Something went wrong reaching the server. Please try again in a moment."
                : noOrders
                  ? "When you order a deskphone, you can follow it here from dispatch to delivery."
                  : "Your order number is in your confirmation, e.g. GV-XXXXXX."}
          </p>
          {noOrders && (
            <Link
              href="/devices"
              className="mt-2 toon-btn toon-btn-primary"
            >
              Browse deskphones
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={null}>
      <TrackContent />
    </Suspense>
  );
}
