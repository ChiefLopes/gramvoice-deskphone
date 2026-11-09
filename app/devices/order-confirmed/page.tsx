"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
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

      <section className="px-5 pb-24 pt-32 sm:px-8 lg:pt-[220px]">
        {confirmed === undefined ? null : confirmed === null ? (
          <div className="mx-auto flex w-full max-w-[600px] flex-col items-center gap-6 text-center">
            <h1 className="text-fg" style={{ fontFamily: "Arial", fontSize: "clamp(28px, 4vw, 40px)", letterSpacing: "-1px" }}>
              No recent order found
            </h1>
            <p className="text-fg/70" style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "1.5" }}>
              We couldn't find that order on your account. Sign in with the account you ordered with, or head back
              to the device lineup to start a new order.
            </p>
            <Link
              href="/devices"
              className="flex h-[52px] items-center justify-center rounded-[7px] bg-[#FF9C4B] px-8 font-semibold text-white transition-colors hover:bg-fg hover:text-surface"
              style={{ fontFamily: "Arial", fontSize: "16px" }}
            >
              Browse devices
            </Link>
          </div>
        ) : (
          <div className="mx-auto flex w-full max-w-[812px] flex-col items-center gap-9">
            {/* The astronaut is a cutout of a WHITE spacesuit with a white matte
                fringe: on a light ground it loses its silhouette and the fringe
                shows. It keeps a dark panel in both themes so the figure reads
                the way it was composed. */}
            <div
              data-surface="dark"
              className="relative flex h-[180px] w-[320px] items-center justify-center overflow-hidden rounded-[20px] bg-surface-raised sm:h-[220px] sm:w-[390px] lg:h-[298px] lg:w-[530px]"
            >
              <Image src="/order-confirmed-astronaut.png" alt="" fill className="object-contain" priority />
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <h1
                className="font-bold text-fg"
                style={{ fontFamily: "Arial", fontSize: "clamp(28px, 5vw, 40px)", letterSpacing: "-1px" }}
              >
                Your deskphones are on the way.
              </h1>
              <p className="max-w-[601px] text-fg/70" style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "1.5" }}>
                Thanks{confirmed.customer.contactName ? `, ${confirmed.customer.contactName}` : ""}. Your order is
                paid and confirmed. It will be delivered to {confirmed.customer.deliveryAddress}.
              </p>
            </div>

            {/* Order card */}
            <div className="flex w-full flex-col gap-5 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-surface-raised p-6 sm:p-9">
              <div className="flex items-center justify-between" style={{ fontFamily: "Arial" }}>
                <div className="flex flex-col gap-1.5">
                  <span className="text-fg/70" style={{ fontSize: "16px" }}>
                    Order number
                  </span>
                  <span className="text-fg" style={{ fontSize: "clamp(18px, 2.5vw, 24px)" }}>
                    {confirmed.orderNumber}
                  </span>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="text-fg/70" style={{ fontSize: "16px" }}>
                    Status
                  </span>
                  <span className="text-accent" style={{ fontSize: "18px" }}>
                    Confirmed
                  </span>
                </div>
              </div>

              <div className="h-px w-full bg-fg/10" />

              <div className="flex flex-col gap-2.5" style={{ fontFamily: "Arial", fontSize: "15px", letterSpacing: "-0.28px" }}>
                {confirmed.summary.lines.map((line) => (
                  <div key={line.label} className="flex items-center justify-between gap-4">
                    <span className="text-fg/60">{line.label}</span>
                    <span className="shrink-0 text-fg/90">{formatNaira(line.amount)}</span>
                  </div>
                ))}
              </div>

              <div className="h-px w-full bg-fg/10" />

              <div className="flex items-center justify-between text-fg" style={{ fontFamily: "Arial", fontSize: "18px" }}>
                <span>Total paid today</span>
                <span>{formatNaira(confirmed.summary.oneTimeTotal)}</span>
              </div>

              {confirmed.summary.monthlyTotal > 0 && (
                <div
                  className="flex items-center justify-between rounded-[6px] bg-surface-raised px-5 py-4"
                  style={{ fontFamily: "Arial", fontSize: "18px" }}
                >
                  <span className="text-fg">Monthly Unlimited plan (optional)</span>
                  <span className="font-bold text-accent">{formatNaira(confirmed.summary.monthlyTotal)}</span>
                </div>
              )}
            </div>

            {/* Info cards */}
            <div className="flex w-full flex-col gap-6 sm:flex-row">
              <div className="flex w-full flex-col gap-2 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-surface-raised p-6">
                <h3 className="text-fg" style={{ fontFamily: "Arial", fontSize: "22px", letterSpacing: "-1px" }}>
                  What happens next
                </h3>
                <p className="text-fg/70" style={{ fontFamily: "Arial", fontSize: "15px", lineHeight: "1.6" }}>
                  We'll prepare and dispatch your devices. Follow every step of the journey in Track Package on your dashboard.
                </p>
              </div>
              <div className="flex w-full flex-col gap-2 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-surface-raised p-6">
                <h3 className="text-fg" style={{ fontFamily: "Arial", fontSize: "22px", letterSpacing: "-1px" }}>
                  Need help?
                </h3>
                <p className="text-fg/70" style={{ fontFamily: "Arial", fontSize: "15px", lineHeight: "1.6" }}>
                  Questions about your order? Quote your order number and reach us through the contact page.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-10">
              <button
                type="button"
                onClick={handleDownloadReceipt}
                className="flex h-[58px] w-full items-center justify-center rounded-[7px] bg-fg font-semibold text-surface transition-colors hover:bg-fg/90 sm:w-[233px]"
                style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.54px" }}
              >
                Download Receipt
              </button>
              <Link
                href={`/track?order=${encodeURIComponent(confirmed.orderNumber)}`}
                className="group flex h-[58px] w-full items-center justify-center gap-2 rounded-[7px] bg-[#FF9C4B] font-semibold text-white transition-colors hover:bg-fg hover:text-surface sm:w-[233px]"
                style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.54px" }}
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
