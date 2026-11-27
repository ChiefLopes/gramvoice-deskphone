// Types mirroring the deskphone backend API.

export interface Customer {
  id: string;
  email: string;
  full_name: string;
  phone_number?: string | null;
  role?: string;
  account_type?: string | null;
  organization_name?: string | null;
  team_size?: string | null;
  use_case?: string | null;
  /** False until the questionnaire is completed; gates the onboarding route. */
  onboarded?: boolean;
  onboarded_at?: string | null;
  /** Admin-controlled: whether this user can access IVR features */
  ivr_feature_enabled?: boolean;
}

export interface AuthResponse {
  id: string;
  email: string;
  full_name: string;
  role?: string;
  token: string;
  refresh_token: string;
}

export interface DedicatedAccount {
  bank_name: string;
  account_number: string;
  account_name: string;
  currency: string;
  status: string;
}

/** Which top-up routes the backend actually has configured. */
export interface FundingMethods {
  card: boolean;
  /** Dedicated virtual accounts are Paystack-only. */
  bank_transfer: boolean;
  provider: string;
}

export interface Wallet {
  id: string;
  balance: number;
  currency: string;
  is_frozen: boolean;
  minimum_funding: number;
  dedicated_accounts?: DedicatedAccount[];
  dedicated_account?: DedicatedAccount | null;
  funding_methods?: FundingMethods;
}

export interface WalletTransaction {
  id: string;
  /** Signed: positive credits, negative debits. */
  amount: number;
  currency: string;
  type: "credit" | "debit" | "initial_balance" | "snapshot";
  status: "pending" | "completed" | "voided" | "failed";
  purpose: string;
  description?: string | null;
  created_at: string;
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
  sip_password: string;
  sip_server?: string;
  sip_port?: number;
  did_number: string;
  caller_id?: string | null;
  status?: string;
  dnd_enabled?: boolean;
  forward_to?: string | null;
  // PSTN Forwarding fields
  external_pstn_number?: string | null;
  simultaneous_ring_enabled?: boolean;
  wiretap_enabled?: boolean;
  last_registered_at?: string | null;
  created_at?: string;
}

export interface OfficeHours {
  id: string;
  phone_id: string;
  timezone: string;
  enabled: boolean;
  away_mode?: boolean;
  away_since?: string | null;
  away_audio?: string | null;
  monday_start?: string | null;
  monday_end?: string | null;
  tuesday_start?: string | null;
  tuesday_end?: string | null;
  wednesday_start?: string | null;
  wednesday_end?: string | null;
  thursday_start?: string | null;
  thursday_end?: string | null;
  friday_start?: string | null;
  friday_end?: string | null;
  saturday_start?: string | null;
  saturday_end?: string | null;
  sunday_start?: string | null;
  sunday_end?: string | null;
  out_of_office_audio?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Holiday {
  id: string;
  phone_id: string;
  holiday_date: string; // YYYY-MM-DD
  description?: string | null;
  created_at: string;
}

export interface Subscription {
  id: string;
  plan_name: string;
  monthly_amount: number;
  status: string;
  duration_months: number;
  auto_renew: boolean;
  start_date?: string;
  end_date?: string;
  next_billing_date?: string;
  days_remaining?: number;
}

/** One row of the My Numbers page. */
/** A line's calling plan. `type` is null until the customer chooses one. */
export interface LinePlan {
  type: "monthly" | "payg" | null;
  auto_renew: boolean;
  /** Monthly Unlimited only. */
  expires_at?: string;
  started_at?: string;
  active?: boolean;
}

export interface OwnedNumber {
  phone: Phone;
  did_number: string;
  status: string;
  subscription?: Subscription;
  plan?: LinePlan;
}

export interface DashboardNumber {
  phone_id: string;
  did_number: string;
  sip_extension: string;
  status: string;
  country: string;
  voice: boolean;
  sms: boolean;
  subscription?: Subscription;
}

export interface DashboardStats {
  active_numbers: number;
  total_numbers: number;
  connected_devices: number;
  total_calls: number;
  inbound_calls: number;
  outbound_calls: number;
  answered_calls: number;
  missed_calls: number;
  total_duration_seconds: number;
}

export interface DashboardSummary {
  wallet: Wallet;
  stats: DashboardStats;
  numbers: DashboardNumber[];
}

export interface CallLog {
  id: string;
  phone_id: string;
  line_number: string;
  direction: "inbound" | "outbound";
  caller_number: string;
  callee_number: string;
  duration_seconds?: number;
  answered?: boolean;
  start_time: string;
  end_time?: string | null;
  hangup_cause?: string | null;
  /** Whether audio exists for this call; the audio itself is fetched separately. */
  has_recording?: boolean;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

/** Returned in the body of a 402 when the wallet cannot cover a purchase. */
export interface InsufficientFunds {
  balance: number;
  required: number;
  shortfall: number;
}

export interface QueueMessage {
  phone_id: string;
  text: string;
  voice: string;
  source: "default" | "tts" | "upload";
  upload_filename?: string | null;
  is_customized: boolean;
}

/** One entry in the dashboard bell. */
export interface AppNotification {
  id: string;
  kind: "order" | "wallet" | "plan" | "number" | "security" | string;
  title: string;
  body: string;
  /** In-app path to open when clicked, or "". */
  link: string;
  read: boolean;
  created_at: string;
}

export interface NotificationsResponse {
  notifications: AppNotification[];
  unread: number;
}
