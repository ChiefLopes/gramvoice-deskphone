"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import AddressInput from "@/components/address-input";
import { saveServiceLocation } from "@/lib/service-location";

/** The hero's "Enter business delivery address" bar. Saves the address and opens the devices page. */
export default function AddressSearch({ className }: { className?: string }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [note, setNote] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = value.trim();
    if (!text) {
      setNote("Enter the address where the phone will be used.");
      return;
    }
    saveServiceLocation(text);
    router.push("/devices?scroll=fixed");
  };

  return (
    <form onSubmit={submit} className={className ?? "mx-auto w-full max-w-[690px]"}>
      <div
        className="animate-fade-in-up flex flex-col gap-2 rounded-2xl border-[0.5px] border-line bg-surface-raised p-2 sm:flex-row sm:items-center sm:gap-0 sm:rounded-[20px] sm:p-0"
        style={{ minHeight: "72px", animationDelay: "0.55s" }}
      >
        <div className="flex min-w-0 flex-1 px-3 py-1 sm:px-4 sm:py-0">
          <AddressInput value={value} onChange={setValue} onMessage={setNote} />
        </div>
        <button
          type="submit"
          className="flex h-12 w-full shrink-0 items-center justify-center rounded-[10px] bg-[#FF9C4B] text-[16px] font-normal text-white transition-colors hover:bg-fg hover:text-surface sm:mr-[10px] sm:w-[131px]"
          style={{ fontFamily: "Arial", letterSpacing: "-0.54px" }}
        >
          Get Availability
        </button>
      </div>
      {note && (
        <p role="status" className="mt-2 text-center text-[13px] text-[#ffb98a]" style={{ fontFamily: "Arial" }}>
          {note}
        </p>
      )}
    </form>
  );
}
