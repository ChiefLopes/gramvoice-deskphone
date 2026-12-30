import type { ReactNode } from "react";

/** Title, subtitle and an optional right-aligned action, shared by dashboard pages. */
export default function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-wrap items-start justify-between gap-4 lg:mb-8">
      <div>
        <h1 className="toon-title text-3xl leading-tight sm:text-4xl">{title}</h1>
        {subtitle && (
          <p className="mt-1.5 text-[15px] font-medium leading-6 text-fg-muted">{subtitle}</p>
        )}
      </div>
      {action}
    </header>
  );
}
