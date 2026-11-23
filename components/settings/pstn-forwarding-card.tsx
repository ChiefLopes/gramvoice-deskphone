"use client";

import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Phone, Radio, Eye, Info, Loader2, Check } from "lucide-react";
import { api } from "@/lib/api";
import type { Phone as PhoneType } from "@/lib/types";

interface PSTNForwardingCardProps {
  phone: PhoneType;
  didNumber: string;
}

const section = "rounded-[16px] bg-surface-raised";

/**
 * PSTN Forwarding Configuration Card (for Settings page)
 * 
 * Allows users to:
 * 1. Register their personal mobile number for forwarding
 * 2. Enable simultaneous ring (both deskphone and personal mobile ring together)
 * 3. Enable wiretap (listen in when personal mobile answers first)
 */
export function PSTNForwardingCard({ phone, didNumber }: PSTNForwardingCardProps) {
  const qc = useQueryClient();
  const [externalNumber, setExternalNumber] = useState(phone.external_pstn_number || "");
  const [simultaneousRing, setSimultaneousRing] = useState(phone.simultaneous_ring_enabled || false);
  const [wiretap, setWiretap] = useState(phone.wiretap_enabled || false);
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    setExternalNumber(phone.external_pstn_number || "");
    setSimultaneousRing(phone.simultaneous_ring_enabled || false);
    setWiretap(phone.wiretap_enabled || false);
  }, [phone.external_pstn_number, phone.simultaneous_ring_enabled, phone.wiretap_enabled]);

  const save = useMutation({
    mutationFn: () =>
      api.post(`/api/phones/${phone.id}/pstn-forward`, {
        external_pstn_number: externalNumber.trim() || null,
        simultaneous_ring_enabled: simultaneousRing,
        wiretap_enabled: wiretap,
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["numbers"] });
    },
  });

  const hasChanges =
    externalNumber.trim() !== (phone.external_pstn_number || "") ||
    simultaneousRing !== (phone.simultaneous_ring_enabled || false) ||
    wiretap !== (phone.wiretap_enabled || false);

  const isConfigured = phone.external_pstn_number && phone.external_pstn_number.trim() !== "";

  return (
    <section className={`${section} flex flex-col gap-6 border-[0.3px] border-line p-5 sm:p-8`}>
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-elevated text-fg/80">
            <Phone className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-[16px] font-semibold text-fg">Call Forwarding</h2>
            <p className="text-[12px] text-fg-muted">Forward calls or ring your personal mobile alongside this deskphone</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowInstructions(!showInstructions)}
          className="rounded-[10px] border border-line px-4 py-2 text-[12px] text-fg transition-colors hover:bg-fg/5"
        >
          {showInstructions ? "Hide Guide" : "Setup Guide"}
        </button>
      </div>

      {/* Setup Instructions (Collapsible) */}
      {showInstructions && (
        <div className="rounded-[12px] border border-[#FF9C4B]/20 bg-[#FF9C4B]/5 p-4">
          <h4 className="mb-3 text-[13px] font-semibold text-fg">How to Set Up Call Forwarding:</h4>
          <ol className="space-y-2.5 text-[12px] leading-5 text-fg-muted">
            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF9C4B]/20 text-[10px] font-semibold text-accent">
                1
              </span>
              <span>Enter your personal mobile number below in E.164 format (e.g., +2348012345678)</span>
            </li>
            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF9C4B]/20 text-[10px] font-semibold text-accent">
                2
              </span>
              <span>
                On your personal mobile, dial{" "}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] text-fg">
                  *21*{didNumber}#
                </code>{" "}
                to forward all calls
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF9C4B]/20 text-[10px] font-semibold text-accent">
                3
              </span>
              <span>
                To cancel forwarding later, dial{" "}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] text-fg">##21#</code>
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF9C4B]/20 text-[10px] font-semibold text-accent">
                4
              </span>
              <span className="text-[11px] italic">
                Note: Your mobile carrier may charge for call forwarding. Contact your carrier for details.
              </span>
            </li>
          </ol>
        </div>
      )}

      <div className="border-t border-line pt-6">
        {/* External PSTN Number Input */}
        <div className="mb-5">
          <label htmlFor="external-pstn" className="mb-2 block text-[12px] font-medium text-fg-muted">
            Your Personal Mobile Number
          </label>
          <input
            id="external-pstn"
            type="tel"
            value={externalNumber}
            onChange={(e) => setExternalNumber(e.target.value)}
            placeholder="+2348012345678"
            className="h-11 w-full rounded-[10px] border border-line bg-surface px-4 text-[14px] text-fg placeholder:text-fg-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
          <p className="mt-1.5 text-[11px] leading-4 text-fg-muted">
            Must be in E.164 format (country code + number, e.g., +234...)
          </p>
        </div>

        {/* Simultaneous Ring Toggle */}
        <div className="mb-4">
          <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-line bg-surface p-4 transition-colors hover:border-accent/20">
            <div className="relative mt-0.5">
              <input
                type="checkbox"
                checked={simultaneousRing}
                onChange={(e) => {
                  setSimultaneousRing(e.target.checked);
                  // If disabling simultaneous ring, also disable wiretap
                  if (!e.target.checked) setWiretap(false);
                }}
                disabled={!externalNumber.trim()}
                className="peer h-5 w-5 cursor-pointer appearance-none rounded-[6px] border border-line bg-surface transition-all checked:border-[#FF9C4B] checked:bg-[#FF9C4B] disabled:cursor-not-allowed disabled:opacity-50"
              />
              <Check className="pointer-events-none absolute left-0.5 top-0.5 h-4 w-4 text-white opacity-0 transition-opacity peer-checked:opacity-100" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-fg" />
                <span className="text-[14px] font-medium leading-5 text-fg">Simultaneous Ring</span>
              </div>
              <p className="mt-1 text-[12px] leading-5 text-fg-muted">
                Ring both your personal mobile and deskphone at the same time. First to answer wins.
              </p>
            </div>
          </label>
        </div>

        {/* Wiretap Toggle */}
        <div className="mb-5">
          <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-line bg-surface p-4 transition-colors hover:border-accent/20">
            <div className="relative mt-0.5">
              <input
                type="checkbox"
                checked={wiretap}
                onChange={(e) => setWiretap(e.target.checked)}
                disabled={!externalNumber.trim() || !simultaneousRing}
                className="peer h-5 w-5 cursor-pointer appearance-none rounded-[6px] border border-line bg-surface transition-all checked:border-[#FF9C4B] checked:bg-[#FF9C4B] disabled:cursor-not-allowed disabled:opacity-50"
              />
              <Check className="pointer-events-none absolute left-0.5 top-0.5 h-4 w-4 text-white opacity-0 transition-opacity peer-checked:opacity-100" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-fg" />
                <span className="text-[14px] font-medium leading-5 text-fg">Wiretap Mode</span>
              </div>
              <p className="mt-1 text-[12px] leading-5 text-fg-muted">
                When your deskphone is answered, your mobile keeps ringing so you can pick up and listen in on the live call in silent mode (listen-only). You can also dial your DID from your mobile anytime to listen in.
              </p>
              {!simultaneousRing && externalNumber.trim() && (
                <p className="mt-1.5 text-[11px] italic text-red-400">Requires simultaneous ring to be enabled</p>
              )}
            </div>
          </label>
        </div>

        {/* Status Messages */}
        {save.isSuccess && !hasChanges && (
          <div className="mb-4 flex items-center gap-2 rounded-[10px] border border-green-500/20 bg-green-500/5 px-4 py-3 text-[12px] text-green-400">
            <Check className="h-4 w-4 shrink-0" />
            Call forwarding settings saved successfully
          </div>
        )}

        {save.isError && (
          <div className="mb-4 rounded-[10px] border border-red-500/20 bg-red-500/5 px-4 py-3 text-[12px] text-red-400">
            {save.error instanceof Error ? save.error.message : "Failed to save settings. Please try again."}
          </div>
        )}

        {/* Save Button */}
        <button
          onClick={() => save.mutate()}
          disabled={!hasChanges || save.isPending}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-[12px] bg-[#FF9C4B] px-5 text-[14px] font-medium text-white transition-colors hover:bg-fg hover:text-surface disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#FF9C4B] disabled:hover:text-white"
        >
          {save.isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>Save Forwarding Settings</>
          )}
        </button>

        {/* Current Configuration Summary */}
        {isConfigured && !hasChanges && (
          <div className="mt-5 flex gap-3 rounded-[12px] border border-line bg-surface-elevated p-4">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div className="flex-1">
              <p className="mb-2 text-[12px] font-semibold text-fg">Current Configuration:</p>
              <div className="space-y-1.5 text-[12px] text-fg-muted">
                <div className="flex justify-between">
                  <span>Personal Number:</span>
                  <span className="font-medium text-fg">{phone.external_pstn_number}</span>
                </div>
                <div className="flex justify-between">
                  <span>Simultaneous Ring:</span>
                  <span className={phone.simultaneous_ring_enabled ? "font-medium text-green-400" : ""}>
                    {phone.simultaneous_ring_enabled ? "Enabled" : "Disabled"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Wiretap Mode:</span>
                  <span className={phone.wiretap_enabled ? "font-medium text-green-400" : ""}>
                    {phone.wiretap_enabled ? "Enabled" : "Disabled"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
