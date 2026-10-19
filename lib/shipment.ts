// View model for the Track Package page, built from a server order
// (lib/device-orders.ts). Nothing here invents tracking facts: a field the
// admin hasn't filled in simply isn't shown.

import { DEVICES, formatNaira, isDeviceId } from "@/lib/device-order";
import type { ApiDeviceOrder } from "@/lib/device-orders";

export type MilestoneState = "completed" | "current" | "pending";

export interface Milestone {
  title: string;
  description: string;
  state: MilestoneState;
  /** Display string, e.g. "Oct 24, 02:35 PM", or "Est. Oct 26, 04:30 PM" when pending. */
  time?: string;
  driver?: { name?: string; phone: string; pin?: string };
}

export interface ShipmentDetail {
  label: string;
  value: string;
  tone?: "accent" | "success";
}

export interface Shipment {
  orderNumber: string;
  badge: { label: string; tone: "success" | "neutral" | "danger" };
  placedOn: string;
  carrier?: string;
  product: { name: string; image: string };
  details: ShipmentDetail[];
  milestones: Milestone[];
  delivery: {
    latest?: { place: string; note: string };
    destination: { address: string };
    partner?: { name: string; waybill?: string };
    vehicle?: string;
  };
  cancelledReason?: string;
}

function dateTime(iso: string) {
  const d = new Date(iso);
  const date = d.toLocaleDateString("en-NG", { month: "short", day: "numeric" });
  const time = d.toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit", hour12: true });
  return `${date}, ${time}`;
}

export function toShipment(o: ApiDeviceOrder): Shipment {
  const s = o.shipment;
  const placed = new Date(o.created_at);
  const cancelled = o.status === "cancelled";

  const details: ShipmentDetail[] = [
    { label: "Quantity", value: `${o.quantity} ${o.quantity === 1 ? "phone" : "phones"}` },
    { label: "Total paid", value: formatNaira(o.one_time_total) },
  ];
  if (s.package_weight) details.push({ label: "Package Weight", value: s.package_weight });
  if (s.tracking_code) details.push({ label: "Tracking Code", value: s.tracking_code, tone: "accent" });
  if (s.delivery_speed) details.push({ label: "Delivery Speed", value: s.delivery_speed });
  if (s.eta_at && !cancelled && o.status !== "delivered") {
    details.push({ label: "ETA Window", value: dateTime(s.eta_at), tone: "success" });
  }

  const milestones: Milestone[] = o.milestones.map((m) => {
    const out: Milestone = { title: m.title, description: m.description, state: m.state };
    if (m.at) out.time = dateTime(m.at);
    else if (m.key === "delivered" && s.eta_at && !cancelled) out.time = `Est. ${dateTime(s.eta_at)}`;
    if (m.key === "out_for_delivery" && m.state === "current" && s.driver_phone) {
      out.driver = { name: s.driver_name, phone: s.driver_phone, pin: s.delivery_pin };
    }
    return out;
  });

  return {
    orderNumber: o.order_number,
    badge: cancelled
      ? { label: "CANCELLED", tone: "danger" }
      : { label: "PAID & VERIFIED", tone: "success" },
    placedOn: `Order placed on ${placed.toLocaleDateString("en-NG", { month: "short", day: "numeric", year: "numeric" })} • ${placed.toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit", hour12: false })} via Wallet Balance`,
    carrier: s.carrier || undefined,
    product: {
      name: o.device_name,
      image: isDeviceId(o.device_id) ? DEVICES[o.device_id].image : "/device-standard.png",
    },
    details,
    milestones,
    delivery: {
      latest: s.location
        ? { place: s.location, note: s.location_at ? `Updated ${dateTime(s.location_at)}` : "" }
        : undefined,
      destination: { address: o.shipping_address },
      partner: s.carrier ? { name: s.carrier, waybill: s.waybill || undefined } : undefined,
      vehicle: s.vehicle || undefined,
    },
    cancelledReason: cancelled ? o.cancelled_reason || undefined : undefined,
  };
}

export function milestonesReached(milestones: Milestone[]): number {
  return milestones.filter((m) => m.state !== "pending").length;
}
