"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import { useRates } from "@/lib/use-rates";
import { useRouter, useSearchParams } from "next/navigation";
import { Minus, Pencil, Plus, Wifi } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import OrderSummaryCard from "@/components/devices/order-summary";
import {
  ACCESSORIES,
  DEVICES,
  INTERNET_ADDON,
  computeOrderSummary,
  defaultOrder,
  formatNaira,
  isDeviceId,
  loadOrder,
  saveOrder,
  type OrderState,
} from "@/lib/device-order";

function ConfigureContent() {
  const router = useRouter();
  const { rates, monthlyFeeLabel } = useRates();
  const searchParams = useSearchParams();
  const [order, setOrder] = useState<OrderState | null>(null);

  useEffect(() => {
    const modelParam = searchParams.get("model");
    const saved = loadOrder();

    if (isDeviceId(modelParam)) {
      if (saved && saved.deviceId === modelParam) {
        setOrder(saved);
      } else {
        setOrder(defaultOrder(modelParam));
      }
    } else if (saved) {
      setOrder(saved);
    } else {
      router.replace("/devices");
    }
    // Only run on mount / when the model query param changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    if (order) saveOrder(order);
  }, [order]);

  if (!order) return null;

  const device = DEVICES[order.deviceId];
  const summary = computeOrderSummary(order, rates?.monthly_plan_fee ?? 0);

  const setQuantity = (quantity: number) => setOrder({ ...order, quantity: Math.max(1, quantity) });

  const setAccessoryQty = (id: string, qty: number) =>
    setOrder({ ...order, accessories: { ...order.accessories, [id]: Math.max(0, qty) } });

  return (
    <main className="min-h-screen overflow-x-clip bg-black font-sans">
      <SiteHeader />

      <section className="px-5 pb-10 pt-32 sm:px-8 lg:px-[100px] lg:pt-[220px]">
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-3">
          <h1
            className="max-w-[650px] text-white"
            style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(28px, 4.5vw, 52px)", lineHeight: "1.15", letterSpacing: "-0.03em" }}
          >
            Configure your {device.name}.
          </h1>
          <p
            className="max-w-[650px] text-white/70"
            style={{ fontFamily: "Arial", fontSize: "18px", lineHeight: "24px", letterSpacing: "-0.16px" }}
          >
            Add accessories, optional managed internet, and set the number of phones your business needs. Your
            total updates instantly.
          </p>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 lg:px-[100px] lg:pb-24">
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-8 lg:flex-row lg:items-start">
          {/* Left column */}
          <div className="flex w-full flex-col gap-8 lg:max-w-[986px]">
            {/* Selected device + quantity */}
            <div className="flex flex-col gap-7 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-[#0D0D10] p-6 sm:p-9">
              <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-[21px]">
                  <div className="relative h-[120px] w-[132px] shrink-0 overflow-hidden rounded-[12px] sm:h-[140px] sm:w-[154px]">
                    <Image src={device.image} alt={device.name} fill className="object-cover" sizes="154px" />
                  </div>
                  <div className="flex flex-col gap-[10px]" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
                    <span className="text-white/70" style={{ fontSize: "18px", lineHeight: "1.2" }}>
                      Selected device
                    </span>
                    <span className="text-white" style={{ fontSize: "24px", lineHeight: "1.1" }}>
                      {device.name}
                    </span>
                    <span className="text-[#d2d2d2]" style={{ fontSize: "18px", lineHeight: "1.2" }}>
                      {formatNaira(device.oneTime)} one-time · {monthlyFeeLabel}/mo Monthly Unlimited plan
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => router.push("/devices")}
                  className="flex h-[58px] w-full shrink-0 items-center justify-center gap-[4px] rounded-[100px] bg-white text-black transition-colors hover:bg-[#FF9C4B] hover:text-white sm:w-[138px]"
                  style={{ fontFamily: "Arial", fontSize: "20px", letterSpacing: "-0.32px" }}
                >
                  <Pencil className="h-6 w-6" />
                  Change
                </button>
              </div>

              <div className="h-px w-full bg-white/10" />

              <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                <div className="flex flex-col gap-[10px]" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
                  <span className="text-white" style={{ fontSize: "24px", lineHeight: "1.1" }}>
                    Quantity
                  </span>
                  <span className="text-white/70" style={{ fontSize: "18px", lineHeight: "1.2" }}>
                    Number of phones for your business
                  </span>
                </div>
                <Stepper value={order.quantity} onChange={setQuantity} min={1} />
              </div>
            </div>

            {/* Internet addon */}
            <div className="flex flex-col gap-5 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-[#0D0D10] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <div className="flex items-start gap-[21px]">
                <div className="flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-[31.5px] bg-[#161719]">
                  <Wifi className="h-10 w-10 text-white" />
                </div>
                <div className="flex max-w-[533px] flex-col gap-[6px]" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
                  <span className="text-white" style={{ fontSize: "24px", lineHeight: "1.1" }}>
                    {INTERNET_ADDON.name}
                  </span>
                  <span className="text-[#d2d2d2]" style={{ fontSize: "16px", lineHeight: "24px" }}>
                    {INTERNET_ADDON.description}
                  </span>
                  <span className="text-white/70" style={{ fontSize: "18px", lineHeight: "1.4" }}>
                    {formatNaira(INTERNET_ADDON.monthly)}/mo · {formatNaira(INTERNET_ADDON.installFee)} installation
                  </span>
                </div>
              </div>
              <Toggle checked={order.internet} onChange={(internet) => setOrder({ ...order, internet })} />
            </div>

            {/* Accessories */}
            <div className="flex flex-col gap-6 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-[#0D0D10] p-6 sm:p-9">
              <div className="flex flex-col gap-[6px]" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
                <span className="text-white" style={{ fontSize: "26px", lineHeight: "1.3" }}>
                  Accessories Compatible with {device.name.replace("GramVoice ", "")}
                </span>
                <span className="text-white/70" style={{ fontSize: "16px", lineHeight: "24px" }}>
                  Add cables, headsets, and mounting hardware.
                </span>
              </div>

              <div className="flex flex-col gap-6 divide-y divide-white/10">
                {ACCESSORIES.map((accessory) => {
                  const qty = order.accessories[accessory.id] || 0;
                  return (
                    <div key={accessory.id} className="flex flex-col items-start justify-between gap-4 pt-[31px] first:pt-0 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-[21px]">
                        <div className="relative h-[80px] w-[80px] shrink-0 overflow-hidden rounded-[31.5px]">
                          <Image src={accessory.image} alt={accessory.name} fill className="object-cover" sizes="80px" />
                        </div>
                        <div className="flex max-w-[533px] flex-col gap-[6px]" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
                          <span className="text-white" style={{ fontSize: "24px", lineHeight: "1.1" }}>
                            {accessory.name}
                          </span>
                          <span className="text-[#d2d2d2]" style={{ fontSize: "16px", lineHeight: "24px" }}>
                            {accessory.description}
                          </span>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-[12px]">
                        <span className="text-white" style={{ fontFamily: "Arial", fontSize: "24px", letterSpacing: "-0.16px" }}>
                          {formatNaira(accessory.price)}
                        </span>
                        {qty > 0 ? (
                          <Stepper value={qty} onChange={(v) => setAccessoryQty(accessory.id, v)} min={0} />
                        ) : (
                          <button
                            type="button"
                            onClick={() => setAccessoryQty(accessory.id, 1)}
                            className="flex h-[58px] w-[87px] shrink-0 items-center justify-center rounded-[100px] border-[0.2px] border-[rgba(79,79,79,0.8)] bg-[#161719] text-white transition-colors hover:border-[#FF9C4B]/50 hover:text-[#FF9C4B]"
                            style={{ fontFamily: "Arial", fontSize: "22px", letterSpacing: "-0.32px" }}
                          >
                            Add
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right column — order summary */}
          <OrderSummaryCard
            summary={summary}
            ctaLabel="Continue to Checkout"
            onCtaClick={() => router.push("/devices/checkout")}
          />
        </div>
      </section>
    </main>
  );
}

function Stepper({ value, onChange, min }: { value: number; onChange: (v: number) => void; min: number }) {
  return (
    <div
      className="flex h-[58px] w-[146px] shrink-0 items-center justify-center gap-[14px] rounded-[100px] border-[0.2px] border-[rgba(79,79,79,0.8)] bg-[#161719]"
      style={{ fontFamily: "Arial" }}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        className="shrink-0 text-white transition-colors hover:text-[#FF9C4B] disabled:cursor-not-allowed disabled:text-white/30 disabled:hover:text-white/30"
      >
        <Minus className="h-6 w-6" />
      </button>
      <span className="w-[36px] shrink-0 text-center text-white" style={{ fontSize: "24px", letterSpacing: "-0.32px" }}>
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        className="shrink-0 text-white transition-colors hover:text-[#FF9C4B]"
      >
        <Plus className="h-6 w-6" />
      </button>
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-[46px] w-[101px] shrink-0 rounded-full transition-colors ${
        checked ? "bg-[#FF9C4B]" : "bg-[#2a2a2d]"
      }`}
    >
      <span
        className={`absolute left-0 top-[5px] h-[36px] w-[36px] rounded-full bg-white transition-transform ${
          checked ? "translate-x-[60px]" : "translate-x-[5px]"
        }`}
      />
    </button>
  );
}

export default function ConfigurePage() {
  return (
    <Suspense fallback={null}>
      <ConfigureContent />
    </Suspense>
  );
}
