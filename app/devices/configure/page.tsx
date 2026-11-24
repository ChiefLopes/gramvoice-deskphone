"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import { useRates } from "@/lib/use-rates";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { Minus, Pencil, Plus, Wifi, ChevronDown, Check } from "lucide-react";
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

  const setSelectedNumbers = (ids: string[]) => {
    setNumbers(ids);
    setOrder({ ...order, numbers: ids });
  };

  const setOrganization = (value: string) => {
    setOrgState(value);
    setOrder({ ...order, organizationId: value || undefined });
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
      <SiteHeader />

      <section className="px-5 pb-10 pt-32 sm:px-8 lg:px-[100px] lg:pt-[220px]">
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-3">
          <h1
            className="max-w-[650px] text-fg"
            style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(28px, 4.5vw, 52px)", lineHeight: "1.15", letterSpacing: "-0.03em" }}
          >
            Configure your {device.name}.
          </h1>
          <p
            className="max-w-[650px] text-fg/70"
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
            <div className="flex flex-col gap-7 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-surface-raised p-6 sm:p-9">
              <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-[21px]">
                  <div className="relative h-[120px] w-[132px] shrink-0 overflow-hidden rounded-[12px] sm:h-[140px] sm:w-[154px]">
                    <Image src={device.image} alt={device.name} fill className="object-cover" sizes="154px" />
                  </div>
                  <div className="flex flex-col gap-[10px]" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
                    <span className="text-fg/70" style={{ fontSize: "18px", lineHeight: "1.2" }}>
                      Selected device
                    </span>
                    <span className="text-fg" style={{ fontSize: "24px", lineHeight: "1.1" }}>
                      {device.name}
                    </span>
                    <span className="text-fg/80" style={{ fontSize: "18px", lineHeight: "1.2" }}>
                      {formatNaira(device.oneTime)} one-time · {monthlyFeeLabel}/mo Monthly Unlimited plan
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => router.push("/devices")}
                  className="flex h-[58px] w-full shrink-0 items-center justify-center gap-[4px] rounded-[100px] bg-fg text-surface transition-colors hover:bg-[#FF9C4B] hover:text-white sm:w-[138px]"
                  style={{ fontFamily: "Arial", fontSize: "20px", letterSpacing: "-0.32px" }}
                >
                  <Pencil className="h-6 w-6" />
                  Change
                </button>
              </div>

              <div className="h-px w-full bg-fg/10" />

              <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                <div className="flex flex-col gap-[10px]" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
                  <span className="text-fg" style={{ fontSize: "24px", lineHeight: "1.1" }}>
                    Quantity
                  </span>
                  <span className="text-fg/70" style={{ fontSize: "18px", lineHeight: "1.2" }}>
                    Number of phones for your business
                  </span>
                </div>
                <Stepper value={order.quantity} onChange={setQuantity} min={1} />
              </div>
            </div>

            {/* Phone numbers */}
            <div className="flex flex-col gap-6 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-surface-raised p-6 sm:p-9">
              <div className="flex flex-col gap-[6px]" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
                <span className="text-fg" style={{ fontSize: "24px", lineHeight: "1.3" }}>
                  Phone numbers
                </span>
                <span className="text-fg/70" style={{ fontSize: "16px", lineHeight: "24px" }}>
                  Choose {maxNumbers} number{maxNumbers > 1 ? "s" : ""} for this line.{" "}
                  {device.id === "standard" ? "GramVoice Connect supports up to two numbers." : "Gramvoice Go supports one number."}
                </span>
              </div>

              {/* Organization */}
              <div className="mt-4 flex flex-col gap-2">
                <label className="text-fg" style={{ fontFamily: "Arial", fontSize: "16px" }}>
                  Organization *
                </label>
                <input
                  value={org}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Your organization / business name"
                  className={inputClass}
                />
                <p className="text-fg/60" style={{ fontFamily: "Arial", fontSize: "13px", lineHeight: "1.5" }}>
                  One IP phone per organization. An account can belong to multiple organizations.
                </p>
              </div>

              {/* Number dropdown */}
              {numbersError ? (
                <p className="text-accent/80" style={{ fontFamily: "Arial", fontSize: "14px" }}>
                  Couldn't load numbers: {numbersError}. Enter a number manually on checkout instead.
                </p>
              ) : availableNumbers.length === 0 ? (
                <p className="text-fg/60" style={{ fontFamily: "Arial", fontSize: "14px" }}>
                  No numbers available right now.
                </p>
              ) : (
                <div className="mt-4">
                  <NumberSelect
                    value={numbers}
                    onChange={setSelectedNumbers}
                    options={availableNumbers}
                    max={maxNumbers}
                    placeholder={
                      maxNumbers === 1
                        ? "Choose a number"
                        : `Choose up to ${maxNumbers} numbers`
                    }
                  />
                </div>
              )}
              {numbers.length > 0 && (
                <p className="mt-2 text-fg/70" style={{ fontFamily: "Arial", fontSize: "14px" }}>
                  Selected:{numbers.map((n) => " " + n).join(",")}
                </p>
              )}
              {numbers.length > 0 && numbers.length < maxNumbers && (
                <p className="mt-1 text-accent/70 text-[13px]" style={{ fontFamily: "Arial" }}>
                  You can select {maxNumbers - numbers.length} more number{numbers.length === maxNumbers - 1 ? "" : "s"}.
                </p>
              )}
              {numbers.length === maxNumbers && maxNumbers > 1 && (
                <p className="mt-1 text-accent/70 text-[13px]" style={{ fontFamily: "Arial" }}>
                  Maximum number of lines reached for this device.
                </p>
              )}
            </div>

            {/* Internet addon */}
            <div className="flex flex-col gap-5 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-surface-raised p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <div className="flex items-start gap-[21px]">
                <div className="flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-[31.5px] bg-surface-raised">
                  <Wifi className="h-10 w-10 text-fg" />
                </div>
                <div className="flex max-w-[533px] flex-col gap-[6px]" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
                  <span className="text-fg" style={{ fontSize: "24px", lineHeight: "1.1" }}>
                    {INTERNET_ADDON.name}
                  </span>
                  <span className="text-fg/80" style={{ fontSize: "16px", lineHeight: "24px" }}>
                    {INTERNET_ADDON.description}
                  </span>
                  <span className="text-fg/70" style={{ fontSize: "18px", lineHeight: "1.4" }}>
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
      className="flex h-[58px] w-[146px] shrink-0 items-center justify-center gap-[14px] rounded-[100px] border-[0.2px] border-[rgba(79,79,79,0.8)] bg-surface-raised"
      style={{ fontFamily: "Arial" }}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        className="shrink-0 text-fg transition-colors hover:text-accent disabled:cursor-not-allowed disabled:text-fg/30 disabled:hover:text-fg/30"
      >
        <Minus className="h-6 w-6" />
      </button>
      <span className="w-[36px] shrink-0 text-center text-fg" style={{ fontSize: "24px", letterSpacing: "-0.32px" }}>
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        className="shrink-0 text-fg transition-colors hover:text-accent"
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
        checked ? "bg-[#FF9C4B]" : "bg-surface-elevated"
      }`}
    >
      <span
        className={`absolute left-0 top-[5px] h-[36px] w-[36px] rounded-full bg-fg transition-transform ${
          checked ? "translate-x-[60px]" : "translate-x-[5px]"
        }`}
      />
    </button>
  );
}

const inputClass =
  "h-[61px] w-full rounded-[10px] border-[0.5px] border-line bg-surface-raised px-4 text-fg placeholder-fg-muted outline-none transition-colors focus:border-[#FF9C4B]/50";

function NumberSelect({
  value,
  onChange,
  options,
  max,
  placeholder,
  disabled = false,
}: {
  value: string[];
  onChange: (ids: string[]) => void;
  options: Array<{ id: string; number: string }>;
  max: number;
  placeholder: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const selectedIds = new Set(value);

  const toggle = (id: string) => {
    if (disabled) return;
    if (selectedIds.has(id)) {
      onChange(value.filter((n) => n !== id));
    } else if (max === 1) {
      onChange([id]);
    } else if (value.length < max) {
      onChange([...value, id]);
    }
  };

  return (
    <div className="relative w-full" style={{ fontFamily: "Arial" }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="relative w-full h-[61px] items-center gap-3 rounded-[10px] border-[0.5px] border-line bg-surface-raised px-4 text-fg outline-none transition-colors focus-visible:border-[#FF9C4B]/50 focus-visible:ring-1 focus-visible:ring-[#FF9C4B]/50 disabled:bg-surface-raised/50 disabled:text-fg/30 disabled:cursor-not-allowed"
        disabled={disabled}
        style={{
          fontSize: "16px",
          letterSpacing: "-0.16px",
          textAlign: "left",
        }}
      >
        <span className="max-w-[calc(100%-40px)] truncate">
          {value.length === 0 ? placeholder : value.join(", ")}
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`absolute z-50 w-full overflow-hidden rounded-[10px] border border-line bg-surface-raised shadow-lg text-fg transition-all duration-300 ease-out ${
          open
            ? "mt-1 opacity-100 max-h-[500px] pointer-events-auto"
            : "mt-0 opacity-0 max-h-0 -translate-y-1 pointer-events-none"
        }`}
        role="listbox"
        aria-label="Available phone numbers"
      >
          {options.length === 0 ? (
            <div className="px-4 py-3 text-fg/60 text-sm">No numbers available.</div>
          ) : (
            options.map((opt) => {
              const selected = selectedIds.has(opt.id);
              const atMax = value.length >= max && !selected;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => toggle(opt.id)}
                  disabled={disabled || atMax}
                  className={`w-full flex items-center justify-between px-4 py-3 text-sm transition-colors ${
                    selected
                      ? "bg-[#FF9C4B]/10 text-accent"
                      : atMax || disabled
                        ? "text-fg/30 cursor-not-allowed"
                        : "text-fg hover:bg-[#FFE2C6] hover:text-[#161719]"
                  }`}
                  style={{ fontFamily: "Arial", fontSize: "15px", letterSpacing: "-0.16px" }}
                >
                  <span>{opt.number}</span>
                  {selected && <Check className="h-4 w-4 text-accent" />}
                </button>
              );
            })
          )}
        </div>
    </div>
  );
}

export default function ConfigurePage() {
  return (
    <Suspense fallback={null}>
      <ConfigureContent />
    </Suspense>
  );
}
