// Client-side state for the device purchase flow's cart (configure → checkout).
// The draft lives in localStorage until checkout places it; the placed order
// itself is created and read through the API (see lib/device-orders.ts).

export type DeviceId = "compact" | "medium" | "standard";

export interface DeviceCatalogItem {
  id: DeviceId;
  name: string;
  image: string;
  oneTime: number;
}

export const DEVICES: Record<DeviceId, DeviceCatalogItem> = {
  compact: { id: "compact", name: "GramVoice Go", image: "/device-compact.png", oneTime: 100000 },
  medium: { id: "medium", name: "GramVoice Medium", image: "/device-medium.png", oneTime: 200000 },
  standard: { id: "standard", name: "GramVoice Connect", image: "/device-standard.png", oneTime: 300000 },
};

export function isDeviceId(value: string | null): value is DeviceId {
  return value === "compact" || value === "medium" || value === "standard";
}

export const INTERNET_ADDON = {
  name: "GramVoice Internet",
  description: "Managed business internet supplied and installed by GramVoice, where available at your location.",
  installFee: 15000,
  monthly: 10000,
};

export const DELIVERY_FEE = 50000;
export const ESTIMATED_TAX = 5000;

export interface OrderState {
  deviceId: DeviceId;
  quantity: number;
  internet: boolean;
  /** DID numbers selected at configure time (local pool form, e.g. "2085915201"). */
  numbers: string[];
  /** Organization this phone is provisioned under (one IP phone per org). */
  organizationId?: string;
}

export function defaultOrder(deviceId: DeviceId): OrderState {
  return { deviceId, quantity: 1, internet: false, numbers: [], organizationId: undefined };
}

const ORDER_KEY = "gv_device_order";

export function loadOrder(): OrderState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(ORDER_KEY);
    return raw ? (JSON.parse(raw) as OrderState) : null;
  } catch {
    return null;
  }
}

export function saveOrder(order: OrderState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ORDER_KEY, JSON.stringify(order));
}

export function clearOrder() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ORDER_KEY);
}

export interface OrderSummaryLine {
  label: string;
  amount: number;
}

export interface OrderSummary {
  lines: OrderSummaryLine[];
  monthlyLines: OrderSummaryLine[];
  oneTimeTotal: number;
  monthlyTotal: number;
}

/** `monthlyFee` is the Monthly Unlimited fee per line, from the API (see lib/use-rates.ts). */
export function computeOrderSummary(order: OrderState, monthlyFee: number): OrderSummary {
  const device = DEVICES[order.deviceId];
  const lines: OrderSummaryLine[] = [
    { label: `${device.name} × ${order.quantity}`, amount: device.oneTime * order.quantity },
  ];

  if (order.internet) {
    lines.push({ label: "GramVoice Internet installation", amount: INTERNET_ADDON.installFee });
  }

  lines.push({ label: "Delivery", amount: DELIVERY_FEE });
  lines.push({ label: "Estimated tax", amount: ESTIMATED_TAX });

  const monthlyLines: OrderSummaryLine[] = [
    { label: `Monthly Unlimited plan × ${order.quantity}`, amount: monthlyFee * order.quantity },
  ];
  if (order.internet) {
    monthlyLines.push({ label: INTERNET_ADDON.name, amount: INTERNET_ADDON.monthly });
  }

  const oneTimeTotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const monthlyTotal = monthlyLines.reduce((sum, line) => sum + line.amount, 0);

  return { lines, monthlyLines, oneTimeTotal, monthlyTotal };
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export interface CustomerInfo {
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  deliveryAddress: string;
}
