import { CopyField } from "@/components/ui/copy-field";
import type { Phone } from "@/lib/types";

/**
 * The SIP fields a customer punches into a deskphone or softphone. Shared
 * between Settings (always visible), My Numbers (revealed on tap) and the
 * Setup Manual, so the three never drift apart.
 *
 * Labelled to match the Grandstream GRP2601's own Account Settings page
 * field for field (SIP Server / SIP User ID / Authenticate ID / Authenticate
 * Password / Name), not our own shorthand — a customer reading the phone's
 * screen should find the exact same words here, not have to guess which of
 * our fields a phone field maps to.
 */
export function SipCredentialsGrid({
  phone,
  didNumber,
  variant,
}: {
  phone: Phone;
  didNumber: string;
  variant?: "default" | "panel";
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <CopyField variant={variant} label="SIP Server" value={phone.sip_server ?? ""} />
      <CopyField variant={variant} label="Port" value={String(phone.sip_port ?? 5060)} />
      <CopyField variant={variant} label="SIP User ID" value={phone.sip_extension} />
      <CopyField variant={variant} label="Authenticate ID" value={phone.sip_extension} hint="Same as SIP User ID" />
      <CopyField variant={variant} label="Authenticate Password" value={phone.sip_password} secret />
      <CopyField variant={variant} label="Name" value={phone.caller_id ?? didNumber} hint="Shown on the phone's screen" />
    </div>
  );
}
