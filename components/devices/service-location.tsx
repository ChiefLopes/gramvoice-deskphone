"use client";

import { useEffect, useState } from "react";
import { Check, MapPin, Pencil, X } from "lucide-react";
import AddressInput from "@/components/address-input";
import { loadServiceLocation, saveServiceLocation } from "@/lib/service-location";

/**
 * The "Service location" card on /devices. Shows the address chosen on the
 * landing page; Change swaps it for the same address search, so it can be
 * edited here. The saved address pre-fills checkout.
 */
export default function ServiceLocation() {
  const [saved, setSaved] = useState("");
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    const s = loadServiceLocation();
    setSaved(s);
    setReady(true);
  }, []);

  const startEdit = () => {
    setDraft(saved);
    setNote("");
    setEditing(true);
  };

  const save = () => {
    const v = draft.trim();
    if (!v) {
      setNote("Enter an address, or cancel to keep the current one.");
      return;
    }
    saveServiceLocation(v);
    setSaved(v);
    setEditing(false);
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[1528px] flex-col items-start gap-6 rounded-[20px] bg-[#0D0D10] p-6 sm:p-8 lg:p-11">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px] opacity-60"
        style={{ backgroundImage: "url('/devices-service-glow.svg')", backgroundSize: "cover" }}
      />

      <div className="relative flex w-full flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#161719] sm:h-[75px] sm:w-[75px]">
            <MapPin className="h-6 w-6 text-white sm:h-8 sm:w-8" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1" style={{ fontFamily: "Arial" }}>
            <span className="text-white/70" style={{ fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}>
              Service location
            </span>
            {editing ? (
              <div className="rounded-xl bg-[#161719] px-3 sm:px-4">
                <AddressInput value={draft} onChange={setDraft} onMessage={setNote} onEnterChosen={() => undefined} autoFocus placeholder="Search for your address" />
              </div>
            ) : (
              <span className="break-words text-white" style={{ fontSize: "clamp(18px, 2.5vw, 24px)", lineHeight: "1.3" }}>
                {!ready ? " " : saved || "Not set yet. Add where your phone will be used."}
              </span>
            )}
          </div>
        </div>

        {editing ? (
          <div className="flex w-full shrink-0 gap-2 sm:w-auto">
            <button
              type="button"
              onClick={save}
              className="flex h-[50px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#FF9C4B] px-6 font-semibold text-white transition-opacity hover:opacity-90 sm:h-[58px] sm:flex-none"
              style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.32px" }}
            >
              <Check className="h-5 w-5" />
              Save
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              aria-label="Cancel"
              className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:h-[58px] sm:w-[58px]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={startEdit}
            className="flex h-[50px] w-full shrink-0 items-center justify-center gap-1.5 rounded-full bg-white font-semibold text-black transition-colors hover:bg-[#FF9C4B] hover:text-white sm:h-[58px] sm:w-[138px]"
            style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.32px" }}
          >
            <Pencil className="h-5 w-5" />
            {saved ? "Change" : "Add"}
          </button>
        )}
      </div>
      {note && (
        <p role="status" className="relative text-[13px] text-[#ffb98a]" style={{ fontFamily: "Arial" }}>
          {note}
        </p>
      )}
    </div>
  );
}
