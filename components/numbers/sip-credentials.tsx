import { CopyField } from "@/components/ui/copy-field";
import type { Phone } from "@/lib/types";

/**
 * The SIP fields a customer punches into a deskphone or softphone. Shared
 * between Settings (always visible) and My Numbers (revealed on tap), so the
 * two never drift apart.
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
      <CopyField variant={variant} label="Username / Extension" value={phone.sip_extension} />
      <CopyField variant={variant} label="Password" value={phone.sip_password} secret />
      <CopyField variant={variant} label="SIP server" value={phone.sip_server ?? ""} />
      <CopyField variant={variant} label="Port" value={String(phone.sip_port ?? 5060)} />
      <CopyField variant={variant} label="Transport" value="UDP" />
      <CopyField variant={variant} label="Caller ID" value={phone.caller_id ?? didNumber} />
    </div>
  );
}
