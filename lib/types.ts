// Types mirroring the backend API responses (docs/API.md).

export interface Customer {
  id: string;
  email: string;
  full_name: string;
  phone_number?: string | null;
  role?: string;
}

export interface AuthResponse {
  id: string;
  email: string;
  full_name: string;
  role?: string;
  token: string;
  refresh_token: string;
}

export interface PhoneModel {
  id: string;
  brand: string;
  model: string;
  display_name: string;
  image_url?: string | null;
  price: number;
}

export interface DID {
  id: string;
  number: string;
  country: string;
  type?: string;
  monthly_cost: number;
  status?: string;
}

export interface Phone {
  id: string;
  mac_address?: string | null;
  sip_extension: string;
  sip_server?: string;
  sip_port?: number;
  did_number: string;
  caller_id?: string | null;
  status?: string;
  dnd_enabled?: boolean;
  forward_to?: string | null;
  last_registered_at?: string | null;
  created_at?: string;
}

export interface CallLog {
  id: string;
  direction: "inbound" | "outbound";
  caller_number: string;
  callee_number: string;
  duration_seconds?: number;
  answered?: boolean;
  start_time: string;
  end_time?: string | null;
  hangup_cause?: string | null;
}

export interface CallSummary {
  total_calls: number;
  inbound_calls: number;
  outbound_calls: number;
  answered_calls: number;
  missed_calls: number;
  total_duration_seconds: number;
  average_duration_seconds: number;
  calls_by_day: { date: string; count: number }[];
}

export interface Order {
  id: string;
  amount_paid?: number;
  currency?: string;
  status: string;
  tracking_number?: string | null;
  shipped_at?: string | null;
  delivered_at?: string | null;
  created_at: string;
  timeline?: { status: string; at: string }[];
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}
