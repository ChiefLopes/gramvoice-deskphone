import { cn } from "@/lib/utils";

const tones = {
  green: "bg-emerald-500/10 text-emerald-400 ring-emerald-500/20",
  orange: "bg-brand-soft text-brand ring-brand/25",
  gray: "bg-neutral-800 text-neutral-400 ring-neutral-700",
  red: "bg-red-500/10 text-red-400 ring-red-500/20",
  blue: "bg-sky-500/10 text-sky-400 ring-sky-500/20",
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
