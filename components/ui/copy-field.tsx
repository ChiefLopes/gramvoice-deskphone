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
  className,
}: {
  label: string;
  value: string;
  secret?: boolean;
  className?: string;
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

  return (
    <div
      className={cn(
        "rounded-xl border border-neutral-800 bg-neutral-900/60 p-3",
        className
      )}
    >
      <p className="mb-1 text-xs text-neutral-500">{label}</p>
      <div className="flex items-center gap-2">
        <p className="min-w-0 flex-1 truncate font-mono text-sm text-neutral-200">
          {hidden ? "••••••••••••" : value || "—"}
        </p>
        {secret && (
          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            aria-label={revealed ? `Hide ${label}` : `Show ${label}`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-800 text-neutral-500 transition-colors hover:border-neutral-700 hover:text-neutral-300"
          >
            {revealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${label}`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-800 text-neutral-500 transition-colors hover:border-brand/50 hover:text-brand"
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
