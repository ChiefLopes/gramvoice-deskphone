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
  AuthSwitch,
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
    <AuthLayout panelImage="/hero-chowdeck-bg.jpg">
      <form onSubmit={onSubmit} className="flex w-full flex-col gap-7">
        <div className="flex flex-col gap-5">
          <AuthHeading>Back again? Let&rsquo;s get to work</AuthHeading>

          <div className="flex flex-col gap-5">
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
                  className="text-xs font-bold text-accent hover:underline">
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

          <AuthSwitch>
            New here?{" "}
            <Link href="/register">
              Create an Account
            </Link>
          </AuthSwitch>
        </div>
      </form>
    </AuthLayout>
  );
}
