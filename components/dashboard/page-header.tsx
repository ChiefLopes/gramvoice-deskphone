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
        <h1 className="font-sans text-[24px] font-semibold leading-8 tracking-[-0.24px] text-white">{title}</h1>
        {subtitle && (
          <p className="font-sans text-[14px] font-medium leading-5 text-[rgba(210,210,210,0.8)]">{subtitle}</p>
        )}
      </div>
      {action}
    </header>
  );
}
