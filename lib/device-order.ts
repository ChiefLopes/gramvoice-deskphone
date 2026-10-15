// Client-side state for the device purchase flow (configure → checkout →
// order-confirmed). There is no backend support for device orders yet, so
// this is held in localStorage only — nothing here is sent to the API.

export type DeviceId = "compact" | "medium" | "standard";

export interface DeviceCatalogItem {
  id: DeviceId;
  name: string;
  image: string;
  oneTime: number;
  monthly: number;
}

export const DEVICES: Record<DeviceId, DeviceCatalogItem> = {
  compact: { id: "compact", name: "GramVoice Compact", image: "/device-compact.png", oneTime: 100000, monthly: 25000 },
  medium: { id: "medium", name: "GramVoice Medium", image: "/device-medium.png", oneTime: 200000, monthly: 25000 },
  standard: { id: "standard", name: "GramVoice Standard", image: "/device-standard.png", oneTime: 300000, monthly: 25000 },
};

export function isDeviceId(value: string | null): value is DeviceId {
  return value === "compact" || value === "medium" || value === "standard";
}

export interface AccessoryCatalogItem {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
}

export const ACCESSORIES: AccessoryCatalogItem[] = [
  {
    id: "usb-cable",
    name: "Extra USB-C Cable (3m)",
    description: "Long-reach power and data cable for flexible desk routing.",
    image: "/accessory-usb-cable.jpg",
    price: 5000,
  },
  {
    id: "headset",
    name: "Wired Headset",
    description: "Noise-isolating over-ear headset with quick-disconnect plug.",
    image: "/accessory-headset.jpg",
    price: 25000,
  },
  {
    id: "wall-mount",
    name: "Wall Mount Bracket",
    description: "Aluminum bracket for secure wall or cubicle mounting.",
    image: "/accessory-wall-mount.jpg",
    price: 45000,
  },
  {
    id: "spare-handset",
    name: "Spare Handset",
    description: "Replacement handset for your GramVoice deskphone.",
    image: "/accessory-spare-handset.jpg",
    price: 80000,
  },
];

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
  accessories: Record<string, number>;
}

export function defaultOrder(deviceId: DeviceId): OrderState {
  return { deviceId, quantity: 1, internet: false, accessories: {} };
}

const ORDER_KEY = "gv_device_order";
const FINAL_ORDER_KEY = "gv_last_order";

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

export function computeOrderSummary(order: OrderState): OrderSummary {
  const device = DEVICES[order.deviceId];
  const lines: OrderSummaryLine[] = [
    { label: `${device.name} × ${order.quantity}`, amount: device.oneTime * order.quantity },
  ];

  for (const accessory of ACCESSORIES) {
    const qty = order.accessories[accessory.id] || 0;
    if (qty > 0) lines.push({ label: `${accessory.name} × ${qty}`, amount: accessory.price * qty });
  }

  if (order.internet) {
    lines.push({ label: "GramVoice Internet installation", amount: INTERNET_ADDON.installFee });
  }

  lines.push({ label: "Delivery", amount: DELIVERY_FEE });
  lines.push({ label: "Estimated tax", amount: ESTIMATED_TAX });

  const monthlyLines: OrderSummaryLine[] = [
    { label: `Service × ${order.quantity}`, amount: device.monthly * order.quantity },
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

export interface ConfirmedOrder {
  orderNumber: string;
  order: OrderState;
  summary: OrderSummary;
  customer: CustomerInfo;
  createdAt: string;
}

export function saveFinalOrder(confirmed: ConfirmedOrder) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(FINAL_ORDER_KEY, JSON.stringify(confirmed));
}

export function loadFinalOrder(): ConfirmedOrder | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(FINAL_ORDER_KEY);
    return raw ? (JSON.parse(raw) as ConfirmedOrder) : null;
  } catch {
    return null;
  }
}

export function generateOrderNumber(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
  return `GV-${suffix}`;
}
