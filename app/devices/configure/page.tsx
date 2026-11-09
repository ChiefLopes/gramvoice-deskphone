"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import { useRates } from "@/lib/use-rates";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { Minus, Pencil, Plus, Wifi } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import OrderSummaryCard from "@/components/devices/order-summary";
import {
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

  const device = order ? DEVICES[order.deviceId] : null;
  const summary = order ? computeOrderSummary(order, rates?.monthly_plan_fee ?? 0) : null;

  const maxNumbers = device ? (device.id === "standard" ? 2 : 1) : 1;
  const [numbers, setNumbers] = useState<string[]>(order?.numbers ?? []);
  const [availableNumbers, setAvailableNumbers] = useState<Array<{ id: string; number: string }>>([]);
  const [org, setOrgState] = useState(order?.organizationId ?? "");
  const [numbersError, setNumbersError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    api
      .get<{ dids: Array<{ id: string; number: string }> }>("/api/store/dids")
      .then(({ dids }) => {
        if (!cancelled) setAvailableNumbers(dids);
      })
      .catch((err) => {
        if (!cancelled) setNumbersError(err instanceof Error ? err.message : "Could not load numbers");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!order || !device || !summary) return null;

  const setQuantity = (quantity: number) => setOrder({ ...order, quantity: Math.max(1, quantity) });

  const toggleNumber = (number: string) => {
    const next = numbers.includes(number)
      ? numbers.filter((n) => n !== number)
      : [...numbers, number];
    setNumbers(next);
    setOrder({ ...order, numbers: next });
  };

  const setOrganization = (value: string) => {
    setOrgState(value);
    setOrder({ ...order, organizationId: value || undefined });
  };

  return (
    <main
      // Not yet converted to the theme tokens. Pinned dark so a light device
      // theme cannot give it a white ground while its text is still hard-coded
      // white. Remove this attribute as part of converting the page.
      data-surface="dark"
      className="min-h-screen overflow-x-clip bg-black font-sans">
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
            Optional managed internet, and set the number of phones your business needs. Your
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

            {/* Phone numbers */}
            <div className="flex flex-col gap-6 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-[#0D0D10] p-6 sm:p-9">
              <div className="flex flex-col gap-[6px]" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
                <span className="text-white" style={{ fontSize: "24px", lineHeight: "1.3" }}>
                  Phone numbers
                </span>
                <span className="text-white/70" style={{ fontSize: "16px", lineHeight: "24px" }}>
                  Choose {maxNumbers} number{maxNumbers > 1 ? "s" : ""} for this line.{" "}
                  {device.id === "standard" ? "GramVoice Connect supports up to two numbers." : "GramVoice Go supports one number."}
                </span>
              </div>

              {/* Organization */}
              <div className="mt-4 flex flex-col gap-2">
                <label className="text-white" style={{ fontFamily: "Arial", fontSize: "16px" }}>
                  Organization *
                </label>
                <input
                  value={org}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Your organization / business name"
                  className={inputClass}
                />
                <p className="text-white/60" style={{ fontFamily: "Arial", fontSize: "13px", lineHeight: "1.5" }}>
                  One IP phone per organization. An account can belong to multiple organizations.
                </p>
              </div>

              {/* Number grid */}
              {numbersError ? (
                <p className="text-[#FF9C4B]/80" style={{ fontFamily: "Arial", fontSize: "14px" }}>
                  Couldn't load numbers: {numbersError}. Enter a number manually on checkout instead.
                </p>
              ) : availableNumbers.length === 0 ? (
                <p className="text-white/60" style={{ fontFamily: "Arial", fontSize: "14px" }}>
                  No numbers available right now.
                </p>
              ) : (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {availableNumbers.map((did) => {
                    const selected = numbers.includes(did.id);
                    const disabled = !selected && numbers.length >= maxNumbers;
                    return (
                      <button
                        key={did.id}
                        type="button"
                        onClick={() => !disabled && toggleNumber(did.id)}
                        aria-pressed={selected}
                        disabled={disabled}
                        className={`flex h-[48px] flex-col items-center justify-center gap-2 rounded-[12px] border p-3 transition-colors ${
                          selected
                            ? "border-[#FF9C4B] bg-[#FF9C4B]/10 text-[#FF9C4B]"
                            : disabled
                              ? "border-white/5 bg-[#0D0D10]/50 text-white/30 cursor-not-allowed"
                              : "border-white/10 bg-[#0D0D10] text-white hover:border-[#FF9C4B]/50"
                        }`}
                        style={{ fontFamily: "Arial", fontSize: "15px", letterSpacing: "-0.16px" }}
                      >
                        <span style={{ fontSize: "16px", fontWeight: 600 }}>{did.number}</span>
                        {selected && <span className="text-[10px]">✓</span>}
                      </button>
                    );
                  })}
                </div>
              )}
              {numbers.length > 0 && (
                <p className="mt-2 text-white/70" style={{ fontFamily: "Arial", fontSize: "14px" }}>
                  Selected:{numbers.map((n) => " " + n).join(",")}
                </p>
              )}
              {numbers.length > 0 && numbers.length < maxNumbers && (
                <p className="mt-1 text-[#FF9C4B]/70 text-[13px]" style={{ fontFamily: "Arial" }}>
                  You can select {maxNumbers - numbers.length} more number{numbers.length === maxNumbers - 1 ? "" : "s"}.
                </p>
              )}
              {numbers.length === maxNumbers && maxNumbers > 1 && (
                <p className="mt-1 text-[#FF9C4B]/70 text-[13px]" style={{ fontFamily: "Arial" }}>
                  Maximum number of lines reached for this device.
                </p>
              )}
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

const inputClass =
  "h-[61px] w-full rounded-[10px] border-[0.5px] border-white/10 bg-[#0D0D10] px-4 text-white placeholder-[#a9a9a9] outline-none transition-colors focus:border-[#FF9C4B]/50";

export default function ConfigurePage() {
  return (
    <Suspense fallback={null}>
      <ConfigureContent />
    </Suspense>
  );
}
