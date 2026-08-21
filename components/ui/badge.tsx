import { cn } from "@/lib/utils";

const tones = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  orange: "bg-brand-50 text-brand-600 ring-brand-300/40",
  gray: "bg-neutral-100 text-neutral-600 ring-neutral-500/20",
  red: "bg-red-50 text-red-700 ring-red-600/20",
};

export function Badge({
  tone = "gray",
  className,
  children,
}: {
  tone?: keyof typeof tones;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

// Maps backend statuses to badge tones.
export function StatusBadge({ status }: { status?: string | null }) {
  const s = (status ?? "").toLowerCase();
  const tone =
    s === "registered" || s === "active" || s === "delivered"
      ? "green"
      : s === "paid" || s === "provisioned" || s === "shipped" || s === "provisioning"
        ? "orange"
        : s === "cancelled" || s === "refunded" || s === "suspended" || s === "offline"
          ? "red"
          : "gray";
  return <Badge tone={tone}>{status || "unknown"}</Badge>;
}
