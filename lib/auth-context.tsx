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

  const persist = useCallback((res: AuthResponse) => {
    tokenStore.set(res.token, res.refresh_token);
    setUser({
      id: res.id,
      email: res.email,
      full_name: res.full_name,
      role: res.role ?? "customer",
    });
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      persist(await api.post<AuthResponse>("/api/auth/login", { email, password }));
    },
    [persist]
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      persist(await api.post<AuthResponse>("/api/auth/register", input));
    },
    [persist]
  );

  const logout = useCallback(() => {
    tokenStore.clear();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
