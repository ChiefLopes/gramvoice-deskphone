"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { api, tokenStore } from "@/lib/api";
import type { AuthResponse, Customer } from "@/lib/types";

interface AuthContextValue {
  user: Customer | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  /** Re-reads /api/me. Call after anything that changes the customer record
   *  (finishing onboarding), so the layout stops redirecting. */
  refresh: () => Promise<void>;
  logout: () => void;
}

export interface RegisterInput {
  email: string;
  password: string;
  full_name: string;
  phone_number?: string;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore session from a stored token on first mount.
    if (!tokenStore.access) {
      setLoading(false);
      return;
    }
    api
      .get<Customer>("/api/me")
      .then(setUser)
      .catch(() => tokenStore.clear())
      .finally(() => setLoading(false));
  }, []);

  const refresh = useCallback(async () => {
    try {
      setUser(await api.get<Customer>("/api/me"));
    } catch {
      // A failed refresh is not worth signing the user out over; the next
      // authenticated request will handle a genuinely dead session.
    }
  }, []);

  const persist = useCallback(
    async (res: AuthResponse) => {
      tokenStore.set(res.token, res.refresh_token);
      // Seed from the auth response so the UI can render immediately, then
      // fetch the full record (onboarding state included).
      setUser({
        id: res.id,
        email: res.email,
        full_name: res.full_name,
        role: res.role ?? "customer",
        onboarded: false,
      });
      await refresh();
    },
    [refresh]
  );

  const login = useCallback(
    async (email: string, password: string) => {
      await persist(await api.post<AuthResponse>("/api/auth/login", { email, password }));
    },
    [persist]
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      await persist(await api.post<AuthResponse>("/api/auth/register", input));
    },
    [persist]
  );

  const logout = useCallback(() => {
    tokenStore.clear();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, refresh, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
