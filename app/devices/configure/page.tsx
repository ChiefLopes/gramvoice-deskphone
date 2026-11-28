"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRates } from "@/lib/use-rates";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { Minus, Pencil, Plus, Building2 } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import OrderSummaryCard from "@/components/devices/order-summary";
import NumberSelection, { type AvailableNumber } from "@/components/devices/number-selection";
import {
  DEVICES,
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
  const [availableNumbers, setAvailableNumbers] = useState<AvailableNumber[]>([]);
  const [loadingNumbers, setLoadingNumbers] = useState(true);
  const [numbersError, setNumbersError] = useState<string | null>(null);

  const [org, setOrgState] = useState(order?.organizationId ?? "");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [showLine1Highlight, setShowLine1Highlight] = useState(false);
  const [showOrgHighlight, setShowOrgHighlight] = useState(false);

  const orgInputRef = useRef<HTMLInputElement>(null);
  const numberSectionRef = useRef<HTMLDivElement>(null);

  const fetchNumbers = () => {
    let cancelled = false;
    setLoadingNumbers(true);
    setNumbersError(null);

    api
      .get<{ dids: AvailableNumber[] }>("/api/store/dids?limit=100")
      .then(({ dids }) => {
        if (!cancelled) {
          setAvailableNumbers(dids || []);
          setLoadingNumbers(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setNumbersError(err instanceof Error ? err.message : "Could not load numbers");
          setLoadingNumbers(false);
        }
      });

    return () => {
      cancelled = true;
    };
  };

  useEffect(() => {
    return fetchNumbers();
  }, []);

  if (!order || !device || !summary) return null;

  const setQuantity = (quantity: number) =>
    setOrder({ ...order, quantity: Math.max(1, quantity) });

  const setSelectedNumbers = (selectedList: string[]) => {
    setNumbers(selectedList);
    setOrder({ ...order, numbers: selectedList });
    if (selectedList.length > 0) {
      setShowLine1Highlight(false);
      setValidationError(null);
    }
  };

  const setOrganization = (value: string) => {
    setOrgState(value);
    setOrder({ ...order, organizationId: value || undefined });
    if (value.trim()) {
      setShowOrgHighlight(false);
      setValidationError(null);
    }
  };

  const handleProceedToCheckout = () => {
    setValidationError(null);
    setShowLine1Highlight(false);
    setShowOrgHighlight(false);

    if (!org.trim()) {
      setValidationError("Please enter your organization or business name.");
      setShowOrgHighlight(true);
      orgInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      orgInputRef.current?.focus();
      return;
    }

    if (numbers.length === 0) {
      setValidationError("Please select at least 1 phone number for Line 1.");
      setShowLine1Highlight(true);
      numberSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    router.push("/devices/checkout");
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
      <SiteHeader />

      <section className="px-5 pb-10 pt-32 sm:px-8 lg:px-[100px] lg:pt-[220px]">
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-3">
          <h1
            className="max-w-[650px] text-fg"
            style={{
              fontFamily: "Arial",
              fontWeight: 400,
              fontSize: "clamp(28px, 4.5vw, 52px)",
              lineHeight: "1.15",
              letterSpacing: "-0.03em",
            }}
          >
            Configure your {device.name}.
          </h1>
          <p
            className="max-w-[650px] text-fg/70"
            style={{ fontFamily: "Arial", fontSize: "18px", lineHeight: "24px", letterSpacing: "-0.16px" }}
          >
            Select your direct phone numbers, optional managed internet, and phone quantity.
            Your total updates instantly.
          </p>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 lg:px-[100px] lg:pb-24">
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-8 lg:flex-row lg:items-start">
          {/* Left column */}
          <div className="flex w-full flex-col gap-8 lg:max-w-[986px]">
            {/* Selected device + quantity */}
            <div className="flex flex-col gap-5 sm:gap-7 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-surface-raised p-6 sm:p-9">
              <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4 sm:gap-[21px]">
                  <div className="relative h-[140px] w-[140px] shrink-0 overflow-hidden rounded-[12px] sm:h-[140px] sm:w-[154px]">
                    <Image src={device.image} alt={device.name} fill className="object-cover" sizes="154px" />
                  </div>
                  <div className="flex flex-col gap-[10px]" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
                    <span className="text-fg/70" style={{ fontSize: "14px", lineHeight: "1.2" }}>
                      Selected device
                    </span>
                    <span className="text-fg" style={{ fontSize: "20px", lineHeight: "1.1", fontWeight: 500 }}>
                      {device.name}
                    </span>
                    <div className="flex flex-col gap-1 text-fg/80" style={{ fontSize: "13px", lineHeight: "1.3" }}>
                      <span>Device: {formatNaira(device.deviceCost)} (optional)</span>
                      <span>Service: {formatNaira(device.monthlyService)}/mo</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => router.push("/devices")}
                  className="flex h-[48px] w-full shrink-0 items-center justify-center gap-[4px] rounded-[100px] bg-fg text-surface transition-colors hover:bg-[#FF9C4B] hover:text-white sm:h-[52px] sm:w-[130px]"
                  style={{ fontFamily: "Arial", fontSize: "16px", letterSpacing: "-0.24px" }}
                >
                  <Pencil className="h-5 w-5" />
                  Change
                </button>
              </div>

              <div className="h-px w-full bg-fg/10" />

              <div className="flex flex-col items-start justify-between gap-3 sm:gap-5 sm:flex-row sm:items-center">
                <div className="flex flex-col gap-1 sm:gap-[10px]" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
                  <span className="text-fg" style={{ fontSize: "18px", lineHeight: "1.1", fontWeight: 500 }}>
                    Quantity
                  </span>
                  <span className="text-fg/70" style={{ fontSize: "13px", lineHeight: "1.2" }}>
                    Number of phones for your business
                  </span>
                </div>
                <Stepper value={order.quantity} onChange={setQuantity} min={1} />
              </div>
            </div>

            {/* Organization */}
            <div
              className={`flex flex-col gap-4 rounded-[20px] border-[0.3px] ${
                showOrgHighlight
                  ? "border-accent ring-2 ring-accent/30 bg-accent/5"
                  : "border-[rgba(79,79,79,0.8)] bg-surface-raised"
              } p-6 sm:p-9 transition-all`}
            >
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-accent" />
                <h2 className="text-fg font-bold" style={{ fontSize: "18px", letterSpacing: "-0.5px" }}>
                  Organization Details
                </h2>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs sm:text-sm font-semibold text-fg">
                  Organization / Business Name <span className="text-accent">*</span>
                </label>
                <input
                  ref={orgInputRef}
                  value={org}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="e.g. Acme Logistics Ltd"
                  className={inputClass}
                />
                <p className="text-fg/60" style={{ fontSize: "11px", lineHeight: "1.4" }}>
                  One IP phone is provisioned per organization. You can create or manage multiple organizations under one account.
                </p>
              </div>
            </div>

            {/* Phone numbers selection */}
            <div ref={numberSectionRef}>
              <NumberSelection
                selectedNumbers={numbers}
                onChange={setSelectedNumbers}
                availableNumbers={availableNumbers}
                maxNumbers={maxNumbers}
                deviceName={device.name}
                loading={loadingNumbers}
                error={numbersError}
                onRetry={fetchNumbers}
                hasErrorHighlight={showLine1Highlight}
              />
            </div>
          </div>

          {/* Right column — order summary */}
          <OrderSummaryCard
            summary={summary}
            selectedNumbers={numbers}
            organizationName={org}
            errorMessage={validationError}
            ctaLabel="Continue to Checkout"
            onCtaClick={handleProceedToCheckout}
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

const inputClass =
  "h-[61px] w-full rounded-[10px] border-[0.5px] border-line bg-surface-raised px-4 text-fg placeholder-fg-muted outline-none transition-colors focus:border-[#FF9C4B]/50";

export default function ConfigurePage() {
  return (
    <Suspense fallback={null}>
      <ConfigureContent />
    </Suspense>
  );
}
