"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import CartoonDeskphone from "@/components/illustrations/cartoon-deskphone";
import SiteHeader from "@/components/landing/site-header";
import { formatNaira } from "@/lib/device-order";
import { getDeviceOrder, type ApiDeviceOrder } from "@/lib/device-orders";
import { useAuth } from "@/lib/auth-context";

/** The fields this page reads, in the shape it was designed around. */
function toConfirmed(o: ApiDeviceOrder) {
  return {
    orderNumber: o.order_number,
    createdAt: o.created_at,
    customer: {
      companyName: o.contact.company,
      contactName: o.contact.name,
      email: o.contact.email,
      phone: o.contact.phone,
      deliveryAddress: o.shipping_address,
    },
    summary: { lines: o.lines, oneTimeTotal: o.one_time_total, monthlyTotal: o.monthly_total },
  };
}

function OrderConfirmed() {
  const params = useSearchParams();
  const number = params.get("order") ?? "";
  const { user, loading: authLoading } = useAuth();
  const query = useQuery({
    queryKey: ["device-order", number],
    queryFn: () => getDeviceOrder(number),
    enabled: !!number && !!user,
  });
  const loading = authLoading || (!!number && !!user && query.isLoading);
  const confirmed = loading ? undefined : query.data ? toConfirmed(query.data) : null;

  const handleDownloadReceipt = () => {
    if (!confirmed) return;
    const lines = [
      `GramVoice Deskphone — Receipt`,
      `Order number: ${confirmed.orderNumber}`,
      `Date: ${new Date(confirmed.createdAt).toLocaleString()}`,
      ``,
      `Billed to: ${confirmed.customer.companyName}`,
      confirmed.customer.contactName,
      confirmed.customer.email,
      confirmed.customer.phone,
      `Delivery: ${confirmed.customer.deliveryAddress}`,
      ``,
      ...confirmed.summary.lines.map((l) => `${l.label} — ${formatNaira(l.amount)}`),
      ``,
      `Paid from wallet balance`,
      `Total paid today: ${formatNaira(confirmed.summary.oneTimeTotal)}`,
      confirmed.summary.monthlyTotal > 0 ? `Monthly Unlimited plan (optional, per number): ${formatNaira(confirmed.summary.monthlyTotal)}` : "",
    ].filter(Boolean);

    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${confirmed.orderNumber}-receipt.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
      <SiteHeader />

      <section className="px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
        {confirmed === undefined ? null : confirmed === null ? (
          <div className="mx-auto flex w-full max-w-[600px] flex-col items-center gap-6 text-center">
            <CartoonDeskphone className="max-w-[220px]" />
            <h1 className="toon-title" style={{ fontSize: "clamp(30px, 4vw, 44px)", lineHeight: 1.1 }}>
              No recent order found
            </h1>
            <p className="text-base font-medium leading-relaxed text-fg-muted">
              We couldn't find that order on your account. Sign in with the account you ordered with, or head back
              to the device lineup to start a new order.
            </p>
            <Link
              href="/devices"
              className="toon-btn toon-btn-primary h-12"
            >
              Browse devices
            </Link>
          </div>
        ) : (
          <div className="mx-auto flex w-full max-w-[812px] flex-col items-center gap-9">
            <div className="relative flex w-full max-w-[530px] items-center justify-center rounded-[28px] border-2 border-[#161719] bg-[#0C513F] px-8 py-6 shadow-[0_10px_0_#161719]">
              <CartoonDeskphone className="max-w-[260px]" />
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <h1 className="toon-title" style={{ fontSize: "clamp(32px, 5vw, 48px)", lineHeight: 1.08 }}>
                Your deskphones are on the way.
              </h1>
              <p className="max-w-[601px] text-base font-medium leading-relaxed text-fg-muted">
                Thanks{confirmed.customer.contactName ? `, ${confirmed.customer.contactName}` : ""}. Your order is
                paid and confirmed. It will be delivered to {confirmed.customer.deliveryAddress}.
              </p>
            </div>

            {/* Order card */}
            <div className="flex w-full flex-col gap-5 toon-card p-6 sm:p-9">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-fg-muted">
                    Order number
                  </span>
                  <span className="toon-title text-xl sm:text-2xl">
                    {confirmed.orderNumber}
                  </span>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="text-sm font-medium text-fg-muted">
                    Status
                  </span>
                  <span className="rounded-full bg-[#0C513F] px-3 py-1 text-sm font-bold text-white">
                    Confirmed
                  </span>
                </div>
              </div>

              <div className="h-px w-full bg-fg/10" />

              <div className="flex flex-col gap-2.5" style={{ fontSize: "15px" }}>
                {confirmed.summary.lines.map((line) => (
                  <div key={line.label} className="flex items-center justify-between gap-4">
                    <span className="text-fg-muted">{line.label}</span>
                    <span className="shrink-0 font-semibold text-fg">{formatNaira(line.amount)}</span>
                  </div>
                ))}
              </div>

              <div className="h-px w-full bg-fg/10" />

              <div className="flex items-center justify-between text-lg font-bold text-fg">
                <span>Total paid today</span>
                <span>{formatNaira(confirmed.summary.oneTimeTotal)}</span>
              </div>

              {confirmed.summary.monthlyTotal > 0 && (
                <div
                  className="flex items-center justify-between rounded-2xl bg-surface-raised px-5 py-4 text-base font-bold"
                >
                  <span className="text-fg">Monthly Unlimited plan (optional)</span>
                  <span className="font-bold text-accent">{formatNaira(confirmed.summary.monthlyTotal)}</span>
                </div>
              )}
            </div>

            {/* Info cards */}
            <div className="flex w-full flex-col gap-6 sm:flex-row">
              <div className="flex w-full flex-col gap-2 toon-card p-6">
                <h3 className="toon-title text-xl">
                  What happens next
                </h3>
                <p className="text-base font-medium leading-relaxed text-fg-muted">
                  We'll prepare and dispatch your devices. Follow every step of the journey in Track Package on your dashboard.
                </p>
              </div>
              <div className="flex w-full flex-col gap-2 toon-card p-6">
                <h3 className="toon-title text-xl">
                  Need help?
                </h3>
                <p className="text-base font-medium leading-relaxed text-fg-muted">
                  Questions about your order? Quote your order number and reach us through the contact page.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-4">
              <button
                type="button"
                onClick={handleDownloadReceipt}
                className="toon-btn toon-btn-plain h-12 w-full sm:w-auto"
              >
                Download Receipt
              </button>
              <Link
                href={`/track?order=${encodeURIComponent(confirmed.orderNumber)}`}
                className="group toon-btn toon-btn-primary h-12 w-full sm:w-auto"
              >
                Track your order
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default function OrderConfirmedPage() {
  return (
    <Suspense fallback={null}>
      <OrderConfirmed />
    </Suspense>
  );
}
