"use client";

import { useEffect, useState, type ChangeEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import SiteHeader from "@/components/landing/site-header";
import OrderSummaryCard from "@/components/devices/order-summary";
import {
  clearOrder,
  computeOrderSummary,
  formatNaira,
  generateOrderNumber,
  loadOrder,
  saveFinalOrder,
  type CustomerInfo,
  type OrderState,
} from "@/lib/device-order";

const EMPTY_CUSTOMER: CustomerInfo = {
  companyName: "",
  contactName: "",
  phone: "",
  email: "",
  deliveryAddress: "No 24 Osonagama Estate Uyo, Akwa Ibom",
};

export default function CheckoutPage() {
  const router = useRouter();
  const [order, setOrder] = useState<OrderState | null>(null);
  const [customer, setCustomer] = useState<CustomerInfo>(EMPTY_CUSTOMER);
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = loadOrder();
    if (!saved) {
      router.replace("/devices");
      return;
    }
    setOrder(saved);
  }, [router]);

  if (!order) return null;

  const summary = computeOrderSummary(order);
  const canSubmit = customer.companyName.trim().length > 0 && agreed;

  const field = (key: keyof CustomerInfo) => ({
    value: customer[key],
    onChange: (e: ChangeEvent<HTMLInputElement>) => setCustomer({ ...customer, [key]: e.target.value }),
  });

  const handleSubmit = () => {
    setSubmitted(true);
    if (!canSubmit) return;

    saveFinalOrder({
      orderNumber: generateOrderNumber(),
      order,
      summary,
      customer,
      createdAt: new Date().toISOString(),
    });
    clearOrder();
    router.push("/devices/order-confirmed");
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-black font-sans">
      <SiteHeader />

      <section className="px-5 pb-10 pt-32 sm:px-8 lg:px-[100px] lg:pt-[220px]">
        <h1
          className="mx-auto w-full max-w-[1528px] text-white"
          style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(28px, 4.5vw, 52px)", lineHeight: "1.15", letterSpacing: "-0.03em" }}
        >
          Finalize your order.
        </h1>
      </section>

      <section className="px-5 pb-16 sm:px-8 lg:px-[100px] lg:pb-24">
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-8 lg:flex-row lg:items-start">
          {/* Left column */}
          <div className="flex w-full flex-col gap-8 lg:max-w-[986px]">
            {/* Contact information */}
            <div className="flex flex-col gap-6 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-[#0D0D10] p-6 sm:p-9">
              <h2 className="font-bold text-white" style={{ fontFamily: "Arial", fontSize: "26px", letterSpacing: "-1px" }}>
                Contact Information
              </h2>

              <Field label="Company / business name *">
                <input {...field("companyName")} placeholder="Acme Ltd" className={inputClass} />
              </Field>

              <div className="flex flex-col gap-6 sm:flex-row">
                <Field label="Contact name" className="sm:w-1/2">
                  <input {...field("contactName")} placeholder="Joe Doe" className={inputClass} />
                </Field>
                <Field label="Phone" className="sm:w-1/2">
                  <input {...field("phone")} placeholder="+234 000 0000 000" className={inputClass} />
                </Field>
              </div>

              <Field label="Email">
                <input {...field("email")} type="email" placeholder="joedoe@email.com" className={inputClass} />
              </Field>
            </div>

            {/* Delivery address */}
            <div className="flex flex-col gap-5 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-[#0D0D10] p-6 sm:p-9">
              <div className="flex flex-col gap-1.5" style={{ fontFamily: "Arial" }}>
                <h2 className="font-bold text-white" style={{ fontSize: "26px", letterSpacing: "-1px" }}>
                  Delivery address
                </h2>
                <p className="text-white/70" style={{ fontSize: "16px", lineHeight: "1.5", letterSpacing: "-0.16px" }}>
                  Confirmed from your service location. Edit it below if needed.
                </p>
              </div>
              <input {...field("deliveryAddress")} className={inputClass} />
            </div>

            {/* Payment */}
            <div className="flex flex-col gap-6 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-[#0D0D10] p-6 sm:p-9">
              <h2 className="font-bold text-white" style={{ fontFamily: "Arial", fontSize: "26px", letterSpacing: "-1px" }}>
                Payment
              </h2>

              <Field label="Card name">
                <input placeholder="Name (as it appears on the card)" className={inputClass} />
              </Field>
              <Field label="Card number">
                <input placeholder="Card number" className={inputClass} inputMode="numeric" />
              </Field>
              <div className="flex flex-col gap-6 sm:flex-row">
                <Field label="Expiry" className="sm:w-1/2">
                  <input placeholder="MM / YY" className={inputClass} />
                </Field>
                <Field label="CVC" className="sm:w-1/2">
                  <input placeholder="CVC" className={inputClass} inputMode="numeric" />
                </Field>
              </div>
              <p className="text-white/40" style={{ fontFamily: "Arial", fontSize: "13px" }}>
                This is a prototype checkout — no card data is submitted or charged.
              </p>
            </div>

            {/* Agreement */}
            <div className="flex items-start gap-4">
              <button
                type="button"
                role="checkbox"
                aria-checked={agreed}
                onClick={() => setAgreed((a) => !a)}
                className={`mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[8px] border transition-colors ${
                  agreed ? "border-[#FF9C4B] bg-[#FF9C4B]" : "border-white/30"
                }`}
              >
                {agreed && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7L5.5 10.5L12 3.5" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <p className="text-white" style={{ fontFamily: "Arial", fontSize: "15px", lineHeight: "1.5" }}>
                I agree to the GramVoice{" "}
                <span className="cursor-pointer underline underline-offset-2">Service Agreement</span> and
                authorize the one-time charge of {formatNaira(summary.oneTimeTotal)}
                {summary.monthlyTotal > 0 && (
                  <> plus a recurring monthly charge of {formatNaira(summary.monthlyTotal)} until cancelled</>
                )}
                .
              </p>
            </div>
            {submitted && !canSubmit && (
              <p className="text-sm text-red-400" style={{ fontFamily: "Arial" }}>
                {customer.companyName.trim().length === 0
                  ? "Company / business name is required."
                  : "Please agree to the Service Agreement to continue."}
              </p>
            )}
          </div>

          {/* Right column */}
          <OrderSummaryCard summary={summary} ctaLabel="Continue to Checkout" onCtaClick={handleSubmit} />
        </div>
      </section>
    </main>
  );
}

const inputClass =
  "h-[61px] w-full rounded-[10px] border-[0.5px] border-white/10 bg-[#0D0D10] px-4 text-white placeholder-[#a9a9a9] outline-none transition-colors focus:border-[#FF9C4B]/50";

function Field({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-2.5 ${className ?? ""}`}>
      <label className="text-white" style={{ fontFamily: "Arial", fontSize: "16px" }}>
        {label}
      </label>
      {children}
    </div>
  );
}
