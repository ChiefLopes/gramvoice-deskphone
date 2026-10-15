// Shipment tracking for device orders.
//
// There is no shipment-tracking backend yet: the API's `orders` table has only
// coarse status fields (no carrier, waybill, GPS, driver or PIN), and the
// device purchase flow doesn't create backend orders at all. So this module is
// the single seam where real data will plug in later (`getShipment`).
//
// Today it can truthfully return exactly two things:
//   1. The order saved at checkout on this device, with the one milestone we
//      actually know happened ("Order confirmed") and the rest pending.
//   2. In development only, a fully populated SAMPLE shipment, so the whole
//      design can be reviewed. It is never available in production builds.

import { DEVICES, formatNaira, loadFinalOrder } from "@/lib/device-order";

export type MilestoneState = "completed" | "current" | "pending";

export interface Milestone {
  title: string;
  description: string;
  state: MilestoneState;
  /** Display string, e.g. "Oct 24, 02:35 PM", or "Est. Today, 04:30 PM" when pending. */
  time?: string;
  driver?: { phone: string; pin?: string };
}

export interface ShipmentDetail {
  label: string;
  value: string;
  tone?: "accent" | "success";
}

export interface Shipment {
  orderNumber: string;
  badge?: { label: string; tone: "success" | "neutral" };
  placedOn: string;
  carrier?: string;
  product: { name: string; image: string; description?: string };
  details: ShipmentDetail[];
  milestones: Milestone[];
  telemetry?: { gps: string; vehicle: string; distance: string; status: string };
  delivery?: {
    latest?: { place: string; note: string };
    destination?: { address: string; verified?: boolean };
    partner?: { name: string; service: string; waybill: string };
  };
  /** True for demo data; the UI labels it so it can't be mistaken for a real order. */
  isSample?: boolean;
}

/** The order number shown in the design, used as the sample shipment's key. */
export const SAMPLE_ORDER_NUMBER = "GV-99421";

const SAMPLE_ENABLED = process.env.NODE_ENV === "development";

/** The stages every order moves through; only the first is known for a local order. */
const STAGES = [
  { title: "Order Confirmed", description: "Your order was received and is being prepared for dispatch." },
  { title: "Processing & SIP Provisioning", description: "Your deskphone is provisioned with SIP credentials and packed for shipping." },
  { title: "Dispatched to Carrier Hub", description: "Your package is handed over to the delivery partner." },
  { title: "In Transit", description: "Your deskphone is moving towards your delivery city." },
  { title: "Out for Delivery", description: "Your package is on its way to your delivery address." },
  { title: "Delivered", description: "Your deskphone arrives at the destination." },
];

function normalise(orderNumber: string) {
  return orderNumber.trim().toUpperCase();
}

function fromLocalOrder(orderNumber: string): Shipment | null {
  const saved = loadFinalOrder();
  if (!saved || normalise(saved.orderNumber) !== normalise(orderNumber)) return null;

  const device = DEVICES[saved.order.deviceId];
  const placed = new Date(saved.createdAt);
  const when = placed.toLocaleString("en-NG", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return {
    orderNumber: saved.orderNumber,
    badge: { label: "CONFIRMED", tone: "neutral" },
    placedOn: `Order placed on ${placed.toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}`,
    product: { name: device.name, image: device.image },
    details: [
      { label: "Quantity", value: `${saved.order.quantity} ${saved.order.quantity === 1 ? "phone" : "phones"}` },
      { label: "Total paid", value: formatNaira(saved.summary.oneTimeTotal) },
      { label: "Deliver to", value: saved.customer.deliveryAddress || "—" },
      { label: "Status", value: "Confirmed", tone: "success" },
    ],
    milestones: STAGES.map((stage, i) => ({
      ...stage,
      state: (i === 0 ? "completed" : "pending") as MilestoneState,
      time: i === 0 ? when : undefined,
    })),
    delivery: saved.customer.deliveryAddress
      ? { destination: { address: saved.customer.deliveryAddress } }
      : undefined,
  };
}

function sampleShipment(): Shipment {
  return {
    orderNumber: SAMPLE_ORDER_NUMBER,
    badge: { label: "PAID & VERIFIED", tone: "success" },
    placedOn: "Order placed on Oct 24, 2024 • 14:32 WAT via Wallet Balance",
    carrier: "GIG Logistics",
    product: {
      name: "Gramvoice Enterprise IP DeskphonePro X200",
      image: "/device-standard.png",
      description:
        "The everyday business phone. A balanced display, full-duplex speakerphone, and dual-line support for most office roles.",
    },
    details: [
      { label: "Package Weight", value: "1.25 kg (Retail Box)" },
      { label: "Tracking Code", value: "GV-NG-8492041X", tone: "accent" },
      { label: "Delivery Speed", value: "Express Priority" },
      { label: "ETA Window", value: "Today, 4:30 PM", tone: "success" },
    ],
    milestones: [
      { title: "Order Confirmed", state: "completed", time: "Oct 24, 02:35 PM",
        description: "Your payment was received and your order is confirmed. Warehouse inventory allocated for immediate hardware flashing." },
      { title: "Processing & SIP Provisioning", state: "completed", time: "Oct 25, 09:15 AM",
        description: "Your deskphone has been provisioned with SIP credentials, tested on Gramvoice central PBX gateway, and packed into electrostatic protective kit." },
      { title: "Dispatched to Carrier Hub", state: "completed", time: "Oct 26, 11:40 AM",
        description: "Your package has been handed over to the delivery partner (GIG Logistics Hub, Ikeja Distribution Center). Waybill manifest #WB-8842 signed." },
      { title: "In Transit", state: "completed", time: "Oct 27, 04:20 PM",
        description: "Your deskphone moved through the Lagos intra-city transfer corridor towards Victoria Island Distribution Center. Scanned at Third Mainland interchange." },
      { title: "Out for Delivery", state: "current", time: "Today, 08:30 AM",
        description: "Your package is on its way to your delivery address with courier dispatch rider Tunde O. (Van #LG-884-VI). Please ensure authorized reception at front desk.",
        driver: { phone: "+234 812 000 8921", pin: "7492" } },
      { title: "Delivered", state: "pending", time: "Est. Today, 04:30 PM",
        description: "Your deskphone arrives at destination office. Signature verification and automated onboarding checklist triggers." },
    ],
    telemetry: { gps: "GPS: 6.4281° N, 3.4219° E", vehicle: "Van #LG-884-VI", distance: "1.8 km away • 12 mins out", status: "On Route" },
    delivery: {
      latest: { place: "Victoria Island Sorting Facility, Lagos", note: "Scanned at: Today at 08:30 AM • Dispatch Van #LG-884-VI" },
      destination: { address: "Gramvoice HQ, Suite 402\nPlot 14**, Ad*** Tokunbo St, Victoria Island, Lagos, NG", verified: true },
      partner: { name: "GIG Logistics Express", service: "Service: Priority Next-Day", waybill: "#GIG-8842-WAT" },
    },
    isSample: true,
  };
}

/** Looks an order up by number; null when there is nothing we can truthfully show. */
export function getShipment(orderNumber: string): Shipment | null {
  const q = normalise(orderNumber);
  if (!q) return null;
  if (SAMPLE_ENABLED && q === SAMPLE_ORDER_NUMBER) return sampleShipment();
  return fromLocalOrder(q);
}

/** The most recent order placed on this device, for pre-filling the page. */
export function latestOrderNumber(): string | null {
  return loadFinalOrder()?.orderNumber ?? null;
}

export function milestonesReached(milestones: Milestone[]): number {
  return milestones.filter((m) => m.state !== "pending").length;
}
