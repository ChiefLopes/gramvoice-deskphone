"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import AuthLayout from "@/components/auth/auth-layout";
import {
  AuthError,
  AuthField,
  AuthHeading,
  AuthInput,
  AuthPasswordInput,
  AuthSubmit,
} from "@/components/auth/auth-fields";

/** The page to return to after signing in — same-site paths only, never an off-site URL. */
function safeNext(): string | null {
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") ? next : null;
}

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await login(email, password);
      router.push(safeNext() ?? "/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout panelImage="/auth-login.png">
      <form onSubmit={onSubmit} className="flex w-full flex-col gap-[30px]">
        <div className="flex flex-col gap-5">
          <AuthHeading>Back again? Let&rsquo;s get to work</AuthHeading>

          <div className="flex flex-col gap-[25px]">
            <AuthField label="Email *" htmlFor="email">
              <AuthInput
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="johndoe@gmail.com"
              />
            </AuthField>

            <AuthField
              label="Password *"
              htmlFor="password"
              trailing={
                <Link
                  href="/forgot-password"
                  className="text-[#FF9C4B] transition-opacity hover:opacity-80"
                  style={{ fontFamily: "Arial", fontSize: "12px", lineHeight: "16px" }}
                >
                  Forgot Password?
                </Link>
              }
            >
              <AuthPasswordInput
                id="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 8 characters"
              />
            </AuthField>
          </div>
        </div>

        {error && <AuthError>{error}</AuthError>}

        <div className="flex flex-col items-center gap-5">
          <AuthSubmit busy={busy}>{busy ? "Logging in…" : "Login"}</AuthSubmit>

          <p className="text-center" style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "20px" }}>
            <span className="text-white/70">New here? </span>
            <Link href="/register" className="text-white hover:underline">
              Create an Account
            </Link>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
}
