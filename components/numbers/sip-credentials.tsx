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
}: {
  phone: Phone;
  didNumber: string;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <CopyField label="Username / Extension" value={phone.sip_extension} />
      <CopyField label="Password" value={phone.sip_password} secret />
      <CopyField label="SIP server" value={phone.sip_server ?? ""} />
      <CopyField label="Port" value={String(phone.sip_port ?? 5060)} />
      <CopyField label="Transport" value="UDP" />
      <CopyField label="Caller ID" value={phone.caller_id ?? didNumber} />
    </div>
  );
}
