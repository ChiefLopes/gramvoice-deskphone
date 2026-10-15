"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PackageSearch, RefreshCw, Search } from "lucide-react";
import PageHeader from "@/components/dashboard/page-header";
import { JourneyCard, OrderCard, SideColumn } from "@/components/track/shipment-cards";
import { getShipment, latestOrderNumber, SAMPLE_ORDER_NUMBER, type Shipment } from "@/lib/shipment";

function TrackContent() {
  const router = useRouter();
  const params = useSearchParams();
  const order = params.get("order") ?? "";
  const [input, setInput] = useState(order);
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [looked, setLooked] = useState(false);
  const [tick, setTick] = useState(0);

  // With no ?order=, fall back to the order placed on this device, if any.
  useEffect(() => {
    if (order) return;
    const last = latestOrderNumber();
    if (last) router.replace(`/track?order=${encodeURIComponent(last)}`);
  }, [order, router]);

  useEffect(() => {
    setInput(order);
    setShipment(order ? getShipment(order) : null);
    setLooked(Boolean(order));
  }, [order, tick]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (q) router.push(`/track?order=${encodeURIComponent(q)}`);
  };

  return (
    <div className="animate-fade-in-up">
      <PageHeader
        title="Track your Deskphone"
        subtitle="Keep an eye on your order from dispatch to delivery. Your deskphone is on its way!"
        action={
          <button
            type="button"
            onClick={() => setTick((t) => t + 1)}
            aria-label="Refresh tracking"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2c2c2c] text-neutral-300 transition-colors hover:text-white"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        }
      />

      <form
        onSubmit={submit}
        className="mb-6 flex min-h-[62px] flex-col gap-3 rounded-[12px] bg-[#16171B] p-3 sm:flex-row sm:items-center sm:p-4"
      >
        <Search className="hidden h-5 w-5 shrink-0 text-neutral-500 sm:block" />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your order Number"
          aria-label="Order number"
          className="h-10 min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-neutral-500"
        />
        <button
          type="submit"
          className="h-[50px] w-full shrink-0 rounded-[20px] bg-white text-[15px] font-semibold text-black transition-opacity hover:opacity-90 sm:w-[117px]"
        >
          Search
        </button>
      </form>

      {shipment ? (
        <>
          {shipment.isSample && (
            <p className="mb-4 rounded-lg border border-[#FF9C4B]/40 bg-[#FF9C4B]/10 px-4 py-2 text-[12px] text-[#FF9C4B]">
              Sample data for design review (development only). Not a real order.
            </p>
          )}
          <div className="flex flex-col gap-6 xl:flex-row">
            <div className="flex min-w-0 flex-1 flex-col gap-6">
              <OrderCard s={shipment} />
              <JourneyCard s={shipment} />
            </div>
            <SideColumn s={shipment} />
          </div>
          {!shipment.carrier && (
            <p className="mt-4 text-[12px] text-neutral-500">
              Carrier and live delivery updates will appear here once your order is dispatched.
            </p>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-[20px] bg-[#16171B] px-6 py-16 text-center">
          <PackageSearch className="h-10 w-10 text-neutral-500" />
          <h2 className="text-[18px] font-bold text-white">
            {looked ? "We couldn't find that order" : "Enter an order number"}
          </h2>
          <p className="max-w-md text-[14px] text-neutral-400">
            {looked
              ? "Check the number from your order confirmation (it looks like GV-XXXXXX) and try again. Orders can currently only be looked up on the device where they were placed."
              : "Your order number is in your confirmation, e.g. GV-XXXXXX."}
          </p>
          {process.env.NODE_ENV === "development" && (
            <button
              type="button"
              onClick={() => router.push(`/track?order=${SAMPLE_ORDER_NUMBER}`)}
              className="mt-2 text-[13px] text-[#FF9C4B] underline"
            >
              View sample shipment
            </button>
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
