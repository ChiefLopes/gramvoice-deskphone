"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { Loader2, X } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import type { Customer } from "@/lib/types";

const inputClass =
  "h-11 w-full rounded-[10px] border-[0.5px] border-white/10 bg-[#0d0d10] px-4 text-[14px] text-white outline-none placeholder:text-neutral-500 focus:border-[#FF9C4B]/60";

/** Edits the signed-in customer's name and contact phone (PATCH /api/me). */
export function EditProfileDialog({ onClose }: { onClose: () => void }) {
  const { user, refresh } = useAuth();
  const [name, setName] = useState(user?.full_name ?? "");
  const [phone, setPhone] = useState(user?.phone_number ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !busy && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, busy]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Name can't be empty.");
    setBusy(true);
    setError(null);
    try {
      await api.patch<Customer>("/api/me", { full_name: name.trim(), phone_number: phone.trim() });
      await refresh();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save your details. Please try again.");
      setBusy(false);
    }
  };

  return createPortal(
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={() => !busy && onClose()}
    >
      <form
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        aria-label="Edit details"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] rounded-t-[20px] bg-[#161719] p-6 shadow-2xl sm:rounded-[20px]"
        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-white">Edit details</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-neutral-400 hover:bg-white/5 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <label htmlFor="ep-name" className="mb-1.5 block text-[12px] text-neutral-400">Name</label>
        <input id="ep-name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} autoFocus />

        <label htmlFor="ep-phone" className="mb-1.5 mt-4 block text-[12px] text-neutral-400">Phone</label>
        <input id="ep-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+2348012345678" className={inputClass} inputMode="tel" />
        <p className="mt-1.5 text-[11px] text-neutral-500">International format. This is how support reaches you, not your GramVoice number.</p>

        {error && <p className="mt-3 text-[13px] text-red-400">{error}</p>}

        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onClose} disabled={busy} className="h-10 rounded-[10px] px-4 text-[13px] text-neutral-300 hover:text-white">Cancel</button>
          <button type="submit" disabled={busy} className="flex h-10 items-center gap-2 rounded-[10px] bg-[#FF9C4B] px-5 text-[13px] font-semibold text-white hover:opacity-90 disabled:opacity-60">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />} Save changes
          </button>
        </div>
      </form>
    </div>,
    document.body
  );
}
