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
    <div className="toon-card flex w-full items-center gap-4 rounded-[18px] px-4 py-3.5">
      <div className="toon-icon">
        <MapPin className="h-5 w-5" />
      </div>
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="font-semibold text-fg-muted" style={{ fontSize: "13px", lineHeight: "18px" }}>
          Service location
        </span>
        <span className="break-words font-bold text-fg" style={{ fontSize: "16px", lineHeight: "22px" }}>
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
