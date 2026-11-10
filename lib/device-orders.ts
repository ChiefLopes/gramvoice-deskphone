// Server-backed hardware orders. The checkout draft (what's in the cart) still
// lives in localStorage via lib/device-order.ts; once placed, the order exists
// only on the server and everything here reads it from the API.

import { api } from "@/lib/api";
import type { OrderState, OrderSummary } from "@/lib/device-order";

export type OrderStatus =
  | "confirmed"
  | "processing"
  | "dispatched"
  | "in_transit"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export interface ApiMilestone {
  key: string;
  title: string;
  description: string;
  state: "completed" | "current" | "pending";
  at?: string;
}

export interface ApiShipment {
  carrier: string;
  waybill: string;
  tracking_code: string;
  delivery_speed: string;
  package_weight: string;
  eta_at: string | null;
  vehicle: string;
  location: string;
  location_at: string | null;
  /** Only present while the order is out for delivery. */
  driver_name?: string;
  driver_phone?: string;
  delivery_pin?: string;
}

export interface ApiLine {
  label: string;
  amount: number;
}

export interface ApiDeviceOrder {
  id: string;
  order_number: string;
  status: OrderStatus;
  device_id: string;
  device_name: string;
  quantity: number;
  internet: boolean;
  one_time_total: number;
  monthly_total: number;
  lines: ApiLine[];
  monthly_lines: ApiLine[];
  currency: string;
  payment_method: string;
  /** Payment gateway URL the customer is redirected to to complete payment. */
  checkout_url?: string;
  contact: { company: string; name: string; phone: string; email: string };
  shipping_address: string;
  milestones: ApiMilestone[];
  shipment: ApiShipment;
  cancelled_reason: string;
  created_at: string;
}

export interface DeviceOrderSummaryRow {
  order_number: string;
  status: OrderStatus;
  device_name: string;
  quantity: number;
  one_time_total: number;
  created_at: string;
}

export interface PlaceOrderInput {
  order: OrderState;
  summary: OrderSummary;
  customer: {
    companyName: string;
    contactName: string;
    phone: string;
    email: string;
    deliveryAddress: string;
  };
  /** Stable for one checkout attempt, so a retry can't charge twice. */
  clientRef: string;
}

export function placeDeviceOrder({ order, summary, customer, clientRef }: PlaceOrderInput) {
  return api.post<ApiDeviceOrder>("/api/device-orders", {
    device_id: order.deviceId,
    quantity: order.quantity,
    internet: order.internet,
    numbers: order.numbers,
    organization: order.organizationId ?? "",
    company_name: customer.companyName.trim(),
    contact_name: customer.contactName.trim(),
    phone: customer.phone.trim(),
    email: customer.email.trim(),
    delivery_address: customer.deliveryAddress.trim(),
    expected_total: summary.oneTimeTotal,
    client_ref: clientRef,
  });
}

export const ERR_PRICE_CHANGED = "PRICE_CHANGED";

export const getDeviceOrder = (orderNumber: string) =>
  api.get<ApiDeviceOrder>(`/api/device-orders/${encodeURIComponent(orderNumber.trim())}`);

export const listDeviceOrders = () =>
  api.get<{ orders: DeviceOrderSummaryRow[] }>("/api/device-orders?limit=20");
