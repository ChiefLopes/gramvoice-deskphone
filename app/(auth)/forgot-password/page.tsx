"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import AuthLayout from "@/components/auth/auth-layout";
import { api } from "@/lib/api";
import {
  AuthError,
  AuthField,
  AuthHeading,
  AuthInput,
  AuthNotice,
  AuthSubmit,
  AuthSwitch,
} from "@/components/auth/auth-fields";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      // The server answers the same way whether or not the email has an account.
      await api.post("/api/auth/forgot-password", { email: email.trim() });
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout panelImage="/step-3-connect.jpg">
      <form onSubmit={onSubmit} className="flex w-full flex-col gap-5">
        <div className="flex max-w-[406px] flex-col gap-2.5">
          <AuthHeading>Forgot Password</AuthHeading>
          <p
            className="text-fg/70">
            Enter your email address and we&rsquo;ll email you a link to reset your password.
          </p>
        </div>

        <div className="flex flex-col gap-7">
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

          {error && <AuthError>{error}</AuthError>}
          {sent && (
            <AuthNotice>
              If an account exists for that email, we&rsquo;ve sent a link to reset your password. Check your inbox
              (and spam folder) — the link is valid for one hour.
            </AuthNotice>
          )}

          <div className="flex flex-col items-center gap-5">
            <AuthSubmit busy={busy}>{busy ? "Sending…" : sent ? "Send again" : "Send reset link"}</AuthSubmit>

            <AuthSwitch>
              Remember your password?{" "}
              <Link href="/login">
                Login
              </Link>
            </AuthSwitch>

            <AuthSwitch>
              Don&rsquo;t have an account?{" "}
              <Link href="/register">
                Create account
              </Link>
            </AuthSwitch>
          </div>
        </div>
      </form>
    </AuthLayout>
  );
}
