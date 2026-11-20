// Thin API client for the deskphone backend.
// All requests go through the Next.js rewrite (/api/* -> backend), so no CORS
// issues in dev and no backend URL leaks to the client bundle.

export class ApiError<T = unknown> extends Error {
  status: number;
  code: string;
  /** Error envelopes may carry a data payload — e.g. the wallet shortfall on a 402. */
  data?: T;

  constructor(status: number, code: string, message: string, data?: T) {
    super(message);
    this.status = status;
    this.code = code;
    this.data = data;
  }
}

const TOKEN_KEY = "deskphone.token";
const REFRESH_KEY = "deskphone.refresh";

export const tokenStore = {
  get access() {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(TOKEN_KEY);
  },
  get refresh() {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(REFRESH_KEY);
  },
  set(access: string, refresh: string) {
    localStorage.setItem(TOKEN_KEY, access);
    localStorage.setItem(REFRESH_KEY, refresh);
  },
  clear() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
  },
};

interface Envelope<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: { code: string; message: string };
}

/** Error codes the UI branches on rather than just displaying. */
export const ERR_INSUFFICIENT_FUNDS = "INSUFFICIENT_FUNDS";

async function request<T>(
  path: string,
  options: RequestInit = {},
  retry = true
): Promise<T> {
  // A FormData body (file upload) must NOT get a manual Content-Type — the
  // browser sets its own with the multipart boundary, and overriding it here
  // would send a header with no boundary, which the server can't parse.
  const isFormData = options.body instanceof FormData;
  const headers: Record<string, string> = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(options.headers as Record<string, string>),
  };
  const token = tokenStore.access;
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(path, { ...options, headers });

  if (res.status === 401 && retry && tokenStore.refresh) {
    // Try one silent refresh, then replay the original request.
    const refreshed = await fetch("/api/auth/refresh", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: tokenStore.refresh }),
    });
    if (refreshed.ok) {
      const body = (await refreshed.json()) as Envelope<{
        token: string;
        refresh_token: string;
      }>;
      if (body.data) {
        tokenStore.set(body.data.token, body.data.refresh_token);
        return request<T>(path, options, false);
      }
    }
    tokenStore.clear();
  }

  const body = (await res.json().catch(() => null)) as Envelope<T> | null;

  if (!res.ok || !body?.success) {
    throw new ApiError(
      res.status,
      body?.error?.code ?? "UNKNOWN",
      body?.error?.message ?? `Request failed (${res.status})`,
      body?.data
    );
  }
  return body.data as T;
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, data?: unknown) =>
    request<T>(path, { method: "POST", body: JSON.stringify(data ?? {}) }),
  put: <T>(path: string, data?: unknown) =>
    request<T>(path, { method: "PUT", body: JSON.stringify(data ?? {}) }),
  patch: <T>(path: string, data?: unknown) =>
    request<T>(path, { method: "PATCH", body: JSON.stringify(data ?? {}) }),
  delete: <T>(path: string) =>
    request<T>(path, { method: "DELETE" }),
  upload: <T>(path: string, form: FormData) =>
    request<T>(path, { method: "POST", body: form }),
};
