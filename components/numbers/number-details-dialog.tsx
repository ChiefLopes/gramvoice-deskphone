"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Loader2, RefreshCw, X, Clock } from "lucide-react";
import { StatusBadge } from "@/components/ui/badge";
import { SipCredentialsGrid } from "@/components/numbers/sip-credentials";
import PlanSection from "@/components/numbers/plan-section";
import OfficeHoursDialog from "@/components/numbers/office-hours-dialog";
import { formatNGN } from "@/lib/utils";
import type { OwnedNumber } from "@/lib/types";

function formatRenewal(iso?: string) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-NG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

/** One line's details: SIP credentials, subscription dates, and renewal. */
export default function NumberDetailsDialog({
  number: n,
  renewing,
  onRenew,
  onClose,
  onInsufficientFunds,
  closeOnEscape = true,
}: {
  number: OwnedNumber;
  renewing: boolean;
  onRenew: () => void;
  onClose: () => void;
  /** Called with the shortfall when a plan purchase is refused for lack of funds. */
  onInsufficientFunds: (shortfall: number) => void;
  /** Turn off while another dialog is stacked on top, so Escape closes only that one. */
  closeOnEscape?: boolean;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [showOfficeHours, setShowOfficeHours] = useState(false);
  const sub = n.subscription;
  const days = sub?.days_remaining ?? 0;
  const expiringSoon = days <= 7;

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && closeOnEscape && !showOfficeHours) onClose();
    };
    document.addEventListener("keydown", onKey);
    // Lock the page behind the dialog so it can't scroll under it.
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, closeOnEscape, showOfficeHours]);

  // Portalled to <body>: an animated (transformed) page wrapper would otherwise
  // become the containing block for `fixed` and shrink the overlay to itself.
  // z-40 (not 50) so the top-up dialog it can launch always stacks above it.
  return createPortal(
    <>
      <div
        className="animate-fade-in fixed inset-0 z-40 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
        onClick={onClose}
      >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="number-details-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-scale-in flex max-h-[92vh] w-full max-w-[672px] flex-col overflow-y-auto rounded-t-[16px] bg-surface-raised font-[Arial,Helvetica,sans-serif] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] sm:rounded-[16px]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 pb-6 pt-6 sm:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="number-details-title"
                className="font-sans text-[24px] font-semibold leading-8 tracking-[-0.24px] text-fg"
              >
                +{n.did_number.replace(/^\+/, "")}
              </h2>
              <StatusBadge status={n.status} />
            </div>
            <p className="mt-1 text-[12px] leading-4 text-fg-muted">
              Extension {n.phone.sip_extension}
              {sub ? ` · ${sub.plan_name}` : ""}
            </p>
          </div>

          <div className="flex shrink-0 items-start gap-4">
            {sub && (
              <div className="text-right">
                <p className="text-[11px] leading-4 text-fg-muted">Monthly</p>
                <p className="text-[18px] font-semibold leading-6 text-fg">{formatNGN(sub.monthly_amount)}</p>
              </div>
            )}
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close"
              className="mt-1 text-fg-muted transition-colors hover:text-fg"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Credentials */}
        <div className="px-5 pb-6 sm:px-8">
          <p className="mb-3 text-[12px] leading-4 text-fg-muted">
            SIP credentials — enter these into any deskphone or softphone
          </p>
          <SipCredentialsGrid phone={n.phone} didNumber={n.did_number} variant="panel" />

          {n.status === "conflict" && (
            <p className="mt-4 rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-2.5 text-sm text-red-400">
              This number is not routing calls yet. Our team has been notified — you will not be charged again
              until it is live.
            </p>
          )}
        </div>

        {/* Office Hours Button */}
        <div className="border-t border-line px-5 py-4 sm:px-8">
          <button
            onClick={() => setShowOfficeHours(true)}
            className="flex w-full items-center justify-center gap-2 rounded-[12px] border border-line bg-surface px-5 py-3 text-[13px] text-fg transition-colors hover:bg-surface-raised"
          >
            <Clock className="h-4 w-4" />
            Configure Office Hours
          </button>
        </div>

        <PlanSection number={n} onInsufficientFunds={onInsufficientFunds} />

        {/* Footer */}
        {sub && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-4 sm:px-8">
            <div className="flex gap-8">
              <div>
                <p className="text-[11px] leading-4 text-fg-muted">Renews</p>
                <p className="text-[12px] leading-5 text-fg">{formatRenewal(sub.end_date)}</p>
              </div>
              <div>
                <p className="text-[11px] leading-4 text-fg-muted">Remaining</p>
                <p className={`text-[12px] font-medium leading-5 ${expiringSoon ? "text-red-400" : "text-fg"}`}>
                  {days} {days === 1 ? "day" : "days"}
                </p>
              </div>
            </div>

            <button
              onClick={onRenew}
              disabled={renewing}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-[12px] bg-[#FF9C4B] px-5 py-[10px] text-[13px] text-white transition-colors hover:bg-fg hover:text-surface disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#FF9C4B] disabled:hover:text-white sm:w-[163px]"
            >
              {renewing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Renewing…
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4" /> Renew 1 month
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>

      {/* Office Hours Dialog */}
      {showOfficeHours && (
        <OfficeHoursDialog
          phoneId={n.phone.id}
          onClose={() => setShowOfficeHours(false)}
        />
      )}
    </>,
    document.body
  );
}
