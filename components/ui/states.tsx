import { cn } from "@/lib/utils";

/** Shimmer placeholder used while a query is in flight. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn("animate-pulse rounded-lg bg-neutral-800/70", className)} />
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      {icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/20 bg-brand-soft text-brand">
          {icon}
        </div>
      )}
      <h3 className="text-base font-semibold text-neutral-100">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-sm text-neutral-400">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({ message }: { message?: string }) {
  return (
    <div className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
      {message ?? "Something went wrong. Please try again."}
    </div>
  );
}
