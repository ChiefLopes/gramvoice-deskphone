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
  const { rates } = useRates();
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
  const numbers = order?.numbers ?? [];
  const org = order?.organizationId ?? "";
  const [availableNumbers, setAvailableNumbers] = useState<AvailableNumber[]>([]);
  const [loadingNumbers, setLoadingNumbers] = useState(true);
  const [numbersError, setNumbersError] = useState<string | null>(null);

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
    setOrder({ ...order, numbers: selectedList });
    if (selectedList.length > 0) {
      setShowLine1Highlight(false);
      setValidationError(null);
    }
  };

  const setOrganization = (value: string) => {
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

      <section className="border-b-2 bg-surface-raised px-5 pb-10 pt-32 sm:px-8 lg:px-12 lg:pb-12 lg:pt-40" style={{ borderColor: "var(--toon-edge)" }}>
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-3">
          <h1
            className="toon-title max-w-[18ch]"
            style={{ fontSize: "clamp(34px, 4.4vw, 56px)", lineHeight: 1.06, letterSpacing: "-0.03em" }}
          >
            Configure your {device.name}.
          </h1>
          <p
            className="max-w-[60ch] text-base font-medium leading-relaxed text-fg-muted sm:text-lg"
          >
            Choose how many phones you need and the numbers they will use.
            Your total updates instantly.
          </p>
        </div>
      </section>

      <section className="px-5 pb-16 pt-10 lg:pt-14 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-8 lg:flex-row lg:items-start">
          {/* Left column */}
          <div className="flex w-full flex-col gap-8 lg:min-w-0 lg:flex-1">
            {/* Selected device + quantity */}
            <div className="toon-card overflow-hidden">
              <div
                className={`relative h-[220px] border-b-2 sm:h-[280px] ${device.id === "compact" ? "bg-[#26172E]" : "bg-[#0C513F]"}`}
                style={{ borderColor: "var(--toon-edge)" }}
              >
                <Image
                  src={device.image}
                  alt={device.name}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 800px"
                  className="object-contain p-5"
                />
              </div>
              <div className="flex flex-col gap-5 p-6 sm:gap-7 sm:p-9">
                <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                  <div className="flex flex-col gap-2">
                    <h2 className="toon-title text-2xl">{device.name}</h2>
                    <p className="text-sm font-medium text-fg-muted">
                      Phone {formatNaira(device.deviceCost)}, service{" "}
                      {formatNaira(rates?.monthly_plan_fee || device.monthlyService)}/month
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => router.push("/devices")}
                    className="toon-btn toon-btn-plain w-full shrink-0 sm:w-auto"
                  >
                    <Pencil className="h-4 w-4" />
                    Change phone
                  </button>
                </div>

                <div className="h-px w-full bg-fg/10" />

                <div className="flex flex-col items-start justify-between gap-3 sm:gap-5 sm:flex-row sm:items-center">
                  <div className="flex flex-col gap-1 sm:gap-[10px]">
                    <span className="toon-title text-xl">
                      Quantity
                    </span>
                    <span className="text-sm font-medium text-fg-muted">
                      Number of phones for your business
                    </span>
                  </div>
                  <Stepper value={order.quantity} onChange={setQuantity} min={1} />
                </div>
              </div>
            </div>

            {/* Organization */}
            <div
              className={`flex flex-col gap-4 toon-card ${
                showOrgHighlight
                  ? "border-accent ring-4 ring-[#FF9C4B]/30"
                  : ""
              } p-6 sm:p-9 transition-all`}
            >
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-accent" />
                <h2 className="toon-title text-xl">
                  Organization Details
                </h2>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="organization" className="text-sm font-bold text-fg">
                  Organization / Business Name <span className="text-accent">*</span>
                </label>
                <input
                  id="organization"
                  ref={orgInputRef}
                  value={org}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="e.g. Acme Logistics Ltd"
                  className="toon-input"
                />
                <p className="text-xs leading-relaxed text-fg-muted">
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
      className="toon-btn-plain flex h-12 w-[140px] shrink-0 items-center justify-between rounded-full border-2 px-3"
     
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        className="shrink-0 text-fg transition-colors hover:text-accent disabled:cursor-not-allowed disabled:text-fg/30 disabled:hover:text-fg/30"
      >
        <Minus className="h-5 w-5" />
      </button>
      <span className="w-[36px] shrink-0 text-center font-display text-xl font-extrabold text-fg">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        className="shrink-0 text-fg transition-colors hover:text-accent"
      >
        <Plus className="h-5 w-5" />
      </button>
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
