"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState, type ChangeEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import SiteHeader from "@/components/landing/site-header";
import OrderSummaryCard from "@/components/devices/order-summary";
import { api, ApiError } from "@/lib/api";
import { useRates } from "@/lib/use-rates";
import {
  clearOrder,
  computeOrderSummary,
  formatNaira,
  loadOrder,
  type CustomerInfo,
  type OrderState,
} from "@/lib/device-order";
import { ERR_PRICE_CHANGED, placeDeviceOrder } from "@/lib/device-orders";
import { loadServiceLocation } from "@/lib/service-location";

// Dialogs load the first time they are opened.
const ServiceAgreementDialog = dynamic(() => import("@/components/legal/service-agreement-dialog"));

const EMPTY_CUSTOMER: CustomerInfo = {
  companyName: "",
  contactName: "",
  phone: "",
  email: "",
  deliveryAddress: "",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { rates } = useRates();
  const [order, setOrder] = useState<OrderState | null>(null);
  const [customer, setCustomer] = useState<CustomerInfo>(EMPTY_CUSTOMER);
  const [agreed, setAgreed] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // One reference for the whole visit, so a retry cannot place the order twice.
  const [clientRef] = useState(() => crypto.randomUUID());

  // Pre-fill contact details from any saved session, without overwriting typed values.
  useEffect(() => {
    const saved = loadOrder();
    if (!saved) {
      router.replace("/devices");
      return;
    }
    setOrder(saved);
    if (saved.organizationId) {
      setCustomer((c) => ({ ...c, companyName: c.companyName || saved.organizationId || "" }));
    }
  }, [router]);

  // Start from the address typed on the landing page, if any.
  useEffect(() => {
    const where = loadServiceLocation();
    if (where) setCustomer((c) => ({ ...c, deliveryAddress: c.deliveryAddress || where }));
  }, []);

  if (!order) return null;

  const summary = computeOrderSummary(order, rates?.monthly_plan_fee ?? 0);
  const canSubmit =
    customer.companyName.trim().length > 0 &&
    customer.email.trim().length > 0 &&
    customer.deliveryAddress.trim().length > 0 &&
    agreed;

  const field = (key: keyof CustomerInfo) => ({
    value: customer[key],
    onChange: (e: ChangeEvent<HTMLInputElement>) =>
      setCustomer({ ...customer, [key]: e.target.value }),
  });

  const handleSubmit = async () => {
    setSubmitted(true);
    setError(null);
    if (!canSubmit || placing) return;
    setPlacing(true);
    try {
      const placed = await placeDeviceOrder({ order, summary, customer, clientRef });
      // placed.checkout_url is the payment gateway URL — send the customer there directly.
      if (placed.checkout_url) {
        window.location.href = placed.checkout_url;
        return;
      }
      clearOrder();
      router.push(`/devices/order-confirmed?order=${encodeURIComponent(placed.order_number)}`);
    } catch (err) {
      if (err instanceof ApiError && err.code === ERR_PRICE_CHANGED) {
        setError("Prices have changed since you configured this order. Please go back to review the updated total.");
      } else {
        setError(err instanceof Error ? err.message : "We couldn't place your order. Please try again.");
      }
      setPlacing(false);
    }
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
      <SiteHeader />

      <section className="border-b-2 bg-surface-raised px-5 pb-10 pt-32 sm:px-8 lg:px-12 lg:pb-12 lg:pt-40" style={{ borderColor: "var(--toon-edge)" }}>
        <h1
          className="toon-title mx-auto w-full max-w-[1400px]"
          style={{ fontSize: "clamp(34px, 4.4vw, 56px)", lineHeight: 1.06, letterSpacing: "-0.03em" }}
        >
          Finalize your order.
        </h1>
      </section>

      <section className="px-5 pb-16 pt-10 lg:pt-14 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-8 lg:flex-row lg:items-start">
          {/* Left column */}
          <div className="flex w-full flex-col gap-8 lg:min-w-0 lg:flex-1">
            {/* Contact information */}
            <div className="flex flex-col gap-6 toon-card p-6 sm:p-9">
              <h2 className="toon-title text-2xl">
                Contact Information
              </h2>

              <Field label="Company / business name *">
                <input {...field("companyName")} placeholder="Acme Ltd" className="toon-input" />
              </Field>

              <div className="flex flex-col gap-6 sm:flex-row">
                <Field label="Contact name" className="sm:w-1/2">
                  <input {...field("contactName")} placeholder="Joe Doe" className="toon-input" />
                </Field>
                <Field label="Phone" className="sm:w-1/2">
                  <input {...field("phone")} type="tel" autoComplete="tel" placeholder="+234 000 0000 000" className="toon-input" />
                </Field>
              </div>

              <Field label="Email *">
                <input {...field("email")} type="email" autoComplete="email" placeholder="joedoe@email.com" className="toon-input" />
              </Field>
            </div>

            {/* Delivery address */}
            <div className="flex flex-col gap-5 toon-card p-6 sm:p-9">
              <div className="flex flex-col gap-1.5">
                <h2 className="toon-title text-2xl">
                  Delivery address
                </h2>
                <p className="text-base font-medium text-fg-muted">
                  Confirmed from your service location. Edit it below if needed.
                </p>
              </div>
              <input {...field("deliveryAddress")} aria-label="Delivery address" autoComplete="street-address" placeholder="Street, area, city" className="toon-input" />
            </div>

            {/* Agreement */}
            <div className="flex items-start gap-4">
              <button
                type="button"
                role="checkbox"
                aria-checked={agreed}
                aria-label="I agree to the Service Agreement"
                onClick={() => setAgreed((a) => !a)}
                className={`mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${
                  agreed ? "border-[#161719] bg-[#FF9C4B]" : "border-line-strong bg-[rgb(var(--toon-card))]"
                }`}
              >
                {agreed && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7L5.5 10.5L12 3.5" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <p className="text-[15px] font-medium leading-relaxed text-fg">
                I agree to the GramVoice{" "}
                <button
                  type="button"
                  onClick={() => setShowTermsModal(true)}
                  className="text-left font-bold text-accent underline underline-offset-2"
                >
                  Service Agreement
                </button>{" "}
                and authorize the charge of {formatNaira(summary.oneTimeTotal)} for device and setup.
              </p>
            </div>

            {/* Service Agreement Dialog */}
            {showTermsModal && (
              <ServiceAgreementDialog
                isOpen
                onClose={() => setShowTermsModal(false)}
                onAccept={() => setAgreed(true)}
              />
            )}
            {error && (
              <p role="alert" className="text-sm font-semibold text-red-700 dark:text-red-400">
                {error}{" "}
                {error.startsWith("Prices") && (
                  <Link href="/devices" className="underline">
                    Back to devices
                  </Link>
                )}
              </p>
            )}
            {submitted && !canSubmit && (
              <p className="text-sm font-semibold text-red-700 dark:text-red-400">
                {customer.companyName.trim().length === 0
                  ? "Company / business name is required."
                  : customer.email.trim().length === 0
                    ? "Email address is required."
                    : customer.deliveryAddress.trim().length === 0
                    ? "Delivery address is required."
                    : "Please agree to the Service Agreement to continue."}
              </p>
            )}
          </div>

          {/* Right column */}
          <OrderSummaryCard
            summary={summary}
            selectedNumbers={order.numbers}
            organizationName={order.organizationId || customer.companyName}
            ctaLabel={placing ? "Placing order…" : "Place order"}
            onCtaClick={handleSubmit}
            ctaDisabled={placing}
          />
        </div>
      </section>
    </main>
  );
}


function Field({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <label className={`flex flex-col gap-2 ${className ?? ""}`}>
      <span className="text-sm font-bold text-fg">{label}</span>
      {children}
    </label>
  );
}
