"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { api } from "@/lib/api";
import { formatNGN } from "@/lib/utils";

type State =
  | { kind: "idle" }
  | { kind: "checking" }
  | { kind: "credited"; balance: number }
  | { kind: "pending" }
  | { kind: "failed"; message: string };

/**
 * Confirms a top-up when the customer lands back from Etegram checkout.
 *
 * Etegram's webhook docs show no signature header, so the backend never
 * trusts it alone — it re-verifies with Etegram directly before crediting
 * anything. This component just triggers that check as soon as the customer
 * is back, so the balance updates immediately instead of waiting on the
 * webhook or the background reconciler (both of which still run as a
 * fallback if the customer closes the tab instead of landing here).
 */
export function PaymentReturn() {
  const params = useSearchParams();
  const router = useRouter();
  const qc = useQueryClient();
  const [state, setState] = useState<State>({ kind: "idle" });
  const handled = useRef(false);

  // Flutterwave returns ?status=&tx_ref=, Paystack ?reference= or ?trxref=.
  const reference =
    params.get("tx_ref") ??
    params.get("reference") ??
    params.get("trxref");
  const providerStatus = params.get("status");

  useEffect(() => {
    if (!reference || handled.current) return;
    handled.current = true;

    // Strip the payment params so a refresh does not re-run this.
    router.replace(window.location.pathname);

    if (providerStatus && !["successful", "success", "completed"].includes(providerStatus)) {
      setState({ kind: "failed", message: "Payment was not completed." });
      return;
    }

    setState({ kind: "checking" });
    api
      .post<{ settled: boolean; wallet_balance: number }>("/api/wallet/verify", {
        reference,
      })
      .then((res) => {
        if (res.settled) {
          setState({ kind: "credited", balance: res.wallet_balance });
          qc.invalidateQueries({ queryKey: ["wallet"] });
          qc.invalidateQueries({ queryKey: ["dashboard"] });
        } else {
          setState({ kind: "pending" });
        }
      })
      .catch((e) =>
        setState({
          kind: "failed",
          message:
            e instanceof Error
              ? e.message
              : "We could not confirm the payment.",
        })
      );
  }, [reference, providerStatus, router, qc]);

  if (state.kind === "idle") return null;

  const tone =
    state.kind === "credited"
      ? "border-emerald-500/20 bg-emerald-500/10 text-accent-success"
      : state.kind === "failed"
        ? "border-red-500/20 bg-red-500/10 text-red-700 dark:text-red-400"
        : "border-brand/50 bg-brand-soft text-accent";

  return (
    <div className={`animate-slide-down mb-5 flex items-center gap-3 rounded-2xl border-2 font-semibold px-4 py-3 text-sm ${tone}`}>
      {state.kind === "checking" && <Loader2 className="h-4 w-4 animate-spin" />}
      {state.kind === "credited" && <CheckCircle2 className="h-4 w-4" />}
      {state.kind === "failed" && <XCircle className="h-4 w-4" />}
      {state.kind === "pending" && <Loader2 className="h-4 w-4 animate-spin" />}

      <span>
        {state.kind === "checking" && "Confirming your payment…"}
        {state.kind === "credited" &&
          `Payment confirmed. Your balance is now ${formatNGN(state.balance)}.`}
        {state.kind === "pending" &&
          "Payment not confirmed yet. If you were charged it will be credited shortly."}
        {state.kind === "failed" && state.message}
      </span>
    </div>
  );
}
