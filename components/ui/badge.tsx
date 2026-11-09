import { cn } from "@/lib/utils";

// The 400-weight text colours were picked against a near-black ground; on a
// light surface they fail contrast, so each tone darkens by two steps in the
// light theme and keeps its original value under `dark:`.
const tones = {
  green: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-400",
  orange: "bg-brand-soft text-brand-700 ring-brand/25 dark:text-brand",
  gray: "bg-fg/5 text-fg-muted ring-line-strong",
  red: "bg-red-500/10 text-red-700 ring-red-500/20 dark:text-red-400",
  blue: "bg-sky-500/10 text-sky-700 ring-sky-500/20 dark:text-sky-400",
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
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset transition-colors duration-200",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/** Human wording for backend status strings, plus the tone to show it in. */
const statusMap: Record<string, { label: string; tone: keyof typeof tones }> = {
  registered: { label: "Connected", tone: "green" },
  active: { label: "Active", tone: "green" },
  completed: { label: "Completed", tone: "green" },
  provisioned: { label: "Ready to connect", tone: "orange" },
  pending: { label: "Pending", tone: "orange" },
  offline: { label: "Offline", tone: "gray" },
  inactive: { label: "Inactive", tone: "gray" },
  expired: { label: "Expired", tone: "red" },
  suspended: { label: "Suspended", tone: "red" },
  cancelled: { label: "Cancelled", tone: "red" },
  failed: { label: "Failed", tone: "red" },
  // A line whose DID is routed to another service on the PBX: paid for, but it
  // will not ring until an operator resolves the clash.
  conflict: { label: "Needs attention", tone: "red" },
};

export function StatusBadge({ status }: { status?: string | null }) {
  const key = (status ?? "").toLowerCase();
  const entry = statusMap[key];
  return (
    <Badge tone={entry?.tone ?? "gray"}>{entry?.label ?? status ?? "Unknown"}</Badge>
  );
}
