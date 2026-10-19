"use client";

import { useRates } from "@/lib/use-rates";

/** The current Monthly Unlimited fee as text, for use inside server-rendered pages. */
export default function MonthlyFee() {
  const { monthlyFeeLabel } = useRates();
  return <>{monthlyFeeLabel}</>;
}
