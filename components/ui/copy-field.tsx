"use client";

import { useState } from "react";
import { Check, Copy, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A labelled read-only value with a copy button. Secrets start masked and are
 * revealed deliberately, so a customer can screen-share their SIP settings
 * without exposing the password.
 */
export function CopyField({
  label,
  value,
  secret,
  hint,
  className,
  variant = "default",
}: {
  label: string;
  value: string;
  secret?: boolean;
  /** Small note under the label, e.g. "Same as SIP User ID" — for a field the phone asks for twice. */
  hint?: string;
  className?: string;
  /** "panel" is the roomier tile used inside the number-details dialog. */
  variant?: "default" | "panel";
}) {
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard is unavailable over plain http or without permission; the
      // value stays selectable by hand, so there is nothing to recover from.
    }
  };

  const hidden = secret && !revealed;
  const panel = variant === "panel";

  return (
    <div
      className={cn(
        panel
          ? "flex min-h-[78px] flex-col justify-between gap-2 rounded-[12px] bg-[#1e1f22] p-4"
          : "rounded-xl border border-neutral-800 bg-neutral-900/60 p-3",
        className
      )}
    >
      <p className={panel ? "text-[11px] leading-4 text-[#a3a3a3]" : "mb-1 text-xs text-neutral-500"}>
        {label}
        {hint && <span className="ml-1.5 text-neutral-600">· {hint}</span>}
      </p>
      <div className="flex items-center gap-2">
        <p
          className={cn(
            "min-w-0 flex-1 truncate",
            panel ? "text-[14px] leading-5 text-white" : "font-mono text-sm text-neutral-200"
          )}
        >
          {hidden ? "••••••••••••" : value || "—"}
        </p>
        {secret && (
          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            aria-label={revealed ? `Hide ${label}` : `Show ${label}`}
            className={cn(
              "flex shrink-0 items-center justify-center transition-colors",
              panel
                ? "h-6 w-6 text-neutral-400 hover:text-white"
                : "h-8 w-8 rounded-lg border border-neutral-800 text-neutral-500 hover:border-neutral-700 hover:text-neutral-300"
            )}
          >
            {revealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${label}`}
          className={cn(
            "flex shrink-0 items-center justify-center transition-colors",
            panel
              ? "h-6 w-6 text-neutral-400 hover:text-[#FF9C4B]"
              : "h-8 w-8 rounded-lg border border-neutral-800 text-neutral-500 hover:border-brand/50 hover:text-brand"
          )}
        >
          {copied ? (
            <Check className="h-4 w-4 text-emerald-400" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
