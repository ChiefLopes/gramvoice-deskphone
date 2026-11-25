"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Check, ExternalLink, ShieldCheck, X } from "lucide-react";
import { termsOfService } from "@/lib/legal";

interface ServiceAgreementDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept?: () => void;
}

export default function ServiceAgreementDialog({
  isOpen,
  onClose,
  onAccept,
}: ServiceAgreementDialogProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="agreement-dialog-title"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6 animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex w-full max-w-[720px] flex-col rounded-[20px] sm:rounded-[24px] border border-line bg-surface-raised shadow-2xl overflow-hidden max-h-[88vh]">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-line px-6 py-5">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-accent" />
              <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
                {termsOfService.badge}
              </span>
            </div>
            <h2
              id="agreement-dialog-title"
              className="text-xl sm:text-2xl font-bold text-fg tracking-tight"
            >
              {termsOfService.title}
            </h2>
            <p className="text-xs text-fg/60">
              Last updated: {termsOfService.updated}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface-elevated text-fg/70 transition-colors hover:bg-fg hover:text-surface"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Terms Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 sm:px-8 sm:py-6 space-y-6 text-sm text-fg/80 leading-relaxed font-sans">
          {termsOfService.sections.map((section) => (
            <div key={section.title} className="flex flex-col gap-2">
              <h3 className="text-base font-bold text-fg">
                {section.title}
              </h3>
              {section.blocks.map((block, idx) => {
                if (block.type === "list") {
                  return (
                    <ul key={idx} className="list-disc space-y-1.5 pl-5 text-fg/70 text-xs sm:text-sm">
                      {block.items.map((item, itemIdx) => (
                        <li key={itemIdx}>{item}</li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={idx} className="text-xs sm:text-sm text-fg/70">
                    {block.text}
                  </p>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 border-t border-line bg-surface-raised px-6 py-4">
          <Link
            href="/terms"
            target="_blank"
            className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline font-medium"
          >
            Open standalone page
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          <div className="flex w-full sm:w-auto items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial rounded-[8px] border border-line bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-fg transition-colors hover:bg-fg hover:text-surface"
            >
              Close
            </button>
            {onAccept && (
              <button
                type="button"
                onClick={() => {
                  onAccept();
                  onClose();
                }}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-[#FF9C4B] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-fg hover:text-surface"
              >
                <Check className="h-3.5 w-3.5 stroke-[3]" />
                I Agree &amp; Continue
              </button>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
