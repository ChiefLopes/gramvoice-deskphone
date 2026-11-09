"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { loadServiceLocation } from "@/lib/service-location";

/**
 * The "Service location" detail on /devices. It is read-only on purpose: the
 * address is entered once on the landing page and carried through checkout.
 * Changing it means going back to the landing page, not editing it here.
 */
export default function ServiceLocation() {
  const [saved, setSaved] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSaved(loadServiceLocation());
    setReady(true);
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-[1528px] items-center gap-4 rounded-[16px] border border-line bg-surface-raised px-5 py-4 sm:px-6">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-raised">
        <MapPin className="h-5 w-5 text-accent" />
      </div>
      <div className="flex min-w-0 flex-col gap-0.5" style={{ fontFamily: "Arial" }}>
        <span className="text-fg/60" style={{ fontSize: "13px", lineHeight: "18px", letterSpacing: "-0.16px" }}>
          Service location
        </span>
        <span className="break-words text-fg" style={{ fontSize: "16px", lineHeight: "22px", letterSpacing: "-0.16px" }}>
          {!ready ? " " : saved || (
            <>
              Not set yet.{" "}
              <Link href="/" className="text-accent underline underline-offset-2">
                Enter your location
              </Link>
            </>
          )}
        </span>
      </div>
    </div>
  );
}
