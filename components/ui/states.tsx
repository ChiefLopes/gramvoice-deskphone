import { cn } from "@/lib/utils";

/** Shimmer placeholder used while a query is in flight. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn("animate-pulse rounded-lg bg-fg/10", className)} />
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
        <div className="toon-icon mb-5 h-16 w-16 -rotate-3 rounded-2xl shadow-[0_4px_0_#161719]">
          {icon}
        </div>
      )}
      <h3 className="toon-title text-xl">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-sm text-fg-muted">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({ message }: { message?: string }) {
  return (
    <div className="rounded-2xl border-2 border-red-500/40 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-700 dark:text-red-400">
      {message ?? "Something went wrong. Please try again."}
    </div>
  );
}
