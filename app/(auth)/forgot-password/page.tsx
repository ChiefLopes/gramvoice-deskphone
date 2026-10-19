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
  AuthSubmit,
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
    <AuthLayout panelImage="/auth-forgot.png">
      <form onSubmit={onSubmit} className="flex w-full flex-col gap-5">
        <div className="flex max-w-[406px] flex-col gap-2.5">
          <AuthHeading>Forgot Password</AuthHeading>
          <p
            className="text-white/70"
            style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "22px", letterSpacing: "-0.16px" }}
          >
            Enter your email address and we&rsquo;ll email you a link to reset your password.
          </p>
        </div>

        <div className="flex flex-col gap-[30px]">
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
            <p
              className="rounded-lg border border-emerald-900/50 bg-emerald-950/40 px-3 py-2 text-emerald-300"
              style={{ fontFamily: "Arial", fontSize: "14px" }}
              role="status"
            >
              If an account exists for that email, we&rsquo;ve sent a link to reset your password. Check your inbox
              (and spam folder) — the link is valid for one hour.
            </p>
          )}

          <div className="flex flex-col items-center gap-5">
            <AuthSubmit busy={busy}>{busy ? "Sending…" : sent ? "Send again" : "Send reset link"}</AuthSubmit>

            <p className="text-center" style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "20px" }}>
              <span className="text-white/70">Remember your password? </span>
              <Link href="/login" className="text-white hover:underline">
                Login
              </Link>
            </p>

            <p className="text-center" style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "20px" }}>
              <span className="text-white/70">Don&rsquo;t have an account? </span>
              <Link href="/register" className="text-white hover:underline">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </form>
    </AuthLayout>
  );
}
