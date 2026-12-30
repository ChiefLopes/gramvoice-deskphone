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
        className="animate-fade-in-up flex flex-col gap-2 toon-card p-2 sm:flex-row sm:items-center sm:gap-0 sm:p-0"
        style={{ minHeight: "72px", animationDelay: "0.55s" }}
      >
        <div className="flex min-w-0 flex-1 px-3 py-1 sm:px-4 sm:py-0">
          <AddressInput value={value} onChange={setValue} onMessage={setNote} />
        </div>
        <button
          type="submit"
          className="toon-btn toon-btn-forest w-full shrink-0 px-5 sm:mr-3 sm:w-auto"
        >
          Get Availability
        </button>
      </div>
      {note && (
        <p role="status" className="mt-2 text-sm font-semibold text-accent">
          {note}
        </p>
      )}
    </form>
  );
}
