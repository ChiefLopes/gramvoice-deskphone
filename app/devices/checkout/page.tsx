"use client";

import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRates } from "@/lib/use-rates";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import SiteHeader from "@/components/landing/site-header";
import OrderSummaryCard from "@/components/devices/order-summary";
import { FundWalletDialog } from "@/components/wallet/fund-wallet";
import { api, ApiError, ERR_INSUFFICIENT_FUNDS } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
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
import type { InsufficientFunds, Wallet } from "@/lib/types";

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
  const [submitted, setSubmitted] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shortfall, setShortfall] = useState<number | null>(null);
  const { user, loading: authLoading } = useAuth();
  // One reference per checkout attempt: if a request is retried or the button
  // double-clicked, the server resolves it to the same order instead of charging twice.
  const clientRef = useRef<string>("");
  if (!clientRef.current) clientRef.current = crypto.randomUUID();

  const wallet = useQuery({
    queryKey: ["wallet"],
    queryFn: () => api.get<Wallet>("/api/wallet"),
    enabled: !!user,
  });

  // Ordering needs an account (it's paid from the wallet and tracked under it).
  useEffect(() => {
    if (!authLoading && !user) router.replace("/login?next=/devices/checkout");
  }, [authLoading, user, router]);

  // Pre-fill contact details from the account, without overwriting anything typed.
  useEffect(() => {
    if (!user) return;
    setCustomer((c) => ({
      ...c,
      companyName: c.companyName || user.organization_name || "",
      contactName: c.contactName || user.full_name || "",
      email: c.email || user.email || "",
      phone: c.phone || user.phone_number || "",
    }));
  }, [user]);

  // Start from the address typed on the landing page, if any.
  useEffect(() => {
    const where = loadServiceLocation();
    if (where) setCustomer((c) => ({ ...c, deliveryAddress: c.deliveryAddress || where }));
  }, []);

  useEffect(() => {
    const saved = loadOrder();
    if (!saved) {
      router.replace("/devices");
      return;
    }
    setOrder(saved);
  }, [router]);

  if (!order || !user) return null;

  const summary = computeOrderSummary(order, rates?.monthly_plan_fee ?? 0);
  const canSubmit = customer.companyName.trim().length > 0 && customer.deliveryAddress.trim().length > 0 && agreed;

  const field = (key: keyof CustomerInfo) => ({
    value: customer[key],
    onChange: (e: ChangeEvent<HTMLInputElement>) => setCustomer({ ...customer, [key]: e.target.value }),
  });

  const balance = wallet.data?.balance ?? 0;

  const handleSubmit = async () => {
    setSubmitted(true);
    setError(null);
    if (!canSubmit || placing) return;
    setPlacing(true);
    try {
      const placed = await placeDeviceOrder({ order, summary, customer, clientRef: clientRef.current });
      clearOrder();
      router.push(`/devices/order-confirmed?order=${encodeURIComponent(placed.order_number)}`);
    } catch (err) {
      if (err instanceof ApiError && err.code === ERR_INSUFFICIENT_FUNDS) {
        setShortfall((err.data as InsufficientFunds)?.shortfall ?? summary.oneTimeTotal - balance);
      } else if (err instanceof ApiError && err.code === ERR_PRICE_CHANGED) {
        setError("Prices have changed since you configured this order. Please go back to review the updated total.");
      } else {
        setError(err instanceof Error ? err.message : "We couldn't place your order. Please try again.");
      }
      setPlacing(false);
    }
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

              <div
                className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border-[0.5px] border-white/10 bg-[#161719] p-5"
                style={{ fontFamily: "Arial" }}
              >
                <div>
                  <p className="text-[13px] text-white/60">Paying from</p>
                  <p className="text-[18px] text-white">Wallet balance</p>
                </div>
                <div className="text-right">
                  <p className="text-[13px] text-white/60">Available</p>
                  <p className={`text-[18px] ${balance < summary.oneTimeTotal ? "text-[#FF9C4B]" : "text-white"}`}>
                    {wallet.isLoading ? "…" : formatNaira(balance)}
                  </p>
                </div>
              </div>

              {!wallet.isLoading && balance < summary.oneTimeTotal && (
                <div className="flex flex-wrap items-center justify-between gap-3 text-[14px]" style={{ fontFamily: "Arial" }}>
                  <p className="text-white/70">
                    You need {formatNaira(summary.oneTimeTotal - balance)} more to place this order.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShortfall(summary.oneTimeTotal - balance)}
                    className="rounded-[7px] bg-white px-4 py-2 font-semibold text-[#0D0D10] hover:bg-white/90"
                  >
                    Add funds
                  </button>
                </div>
              )}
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
                authorize the one-time charge of {formatNaira(summary.oneTimeTotal)}{" "}
                from my wallet balance.
              </p>
            </div>
            {error && (
              <p className="text-sm text-red-400" style={{ fontFamily: "Arial" }}>
                {error}{" "}
                {error.startsWith("Prices") && (
                  <Link href="/devices" className="underline">
                    Back to devices
                  </Link>
                )}
              </p>
            )}
            {submitted && !canSubmit && (
              <p className="text-sm text-red-400" style={{ fontFamily: "Arial" }}>
                {customer.companyName.trim().length === 0
                  ? "Company / business name is required."
                  : "Please agree to the Service Agreement to continue."}
              </p>
            )}
          </div>

          {/* Right column */}
          <OrderSummaryCard
            summary={summary}
            ctaLabel={placing ? "Placing order…" : "Place order"}
            onCtaClick={handleSubmit}
            ctaDisabled={placing}
          />
        </div>
      </section>

      {shortfall !== null && wallet.data && (
        <FundWalletDialog
          wallet={wallet.data}
          suggested={shortfall || undefined}
          onClose={() => {
            setShortfall(null);
            wallet.refetch();
          }}
        />
      )}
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
