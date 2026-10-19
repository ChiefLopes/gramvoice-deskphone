"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AuthLayout from "@/components/auth/auth-layout";
import { api } from "@/lib/api";
import {
  AuthError,
  AuthField,
  AuthHeading,
  AuthPasswordInput,
  AuthSubmit,
} from "@/components/auth/auth-fields";

function ResetPasswordForm() {
  const router = useRouter();
  const token = useSearchParams().get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (password !== confirm) return setError("The two passwords don't match.");
    setBusy(true);
    try {
      await api.post("/api/auth/reset-password", { token, password });
      setDone(true);
      setTimeout(() => router.push("/login"), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setBusy(false);
    }
  }

  const body = { fontFamily: "Arial", fontSize: "14px", lineHeight: "22px", letterSpacing: "-0.16px" } as const;

  return (
    <AuthLayout panelImage="/auth-forgot.png">
      <form onSubmit={onSubmit} className="flex w-full flex-col gap-5">
        <div className="flex max-w-[406px] flex-col gap-2.5">
          <AuthHeading>Reset Password</AuthHeading>
          <p className="text-white/70" style={body}>
            Choose a new password for your account.
          </p>
        </div>

        {!token ? (
          <div className="flex flex-col gap-4">
            <AuthError>This reset link is incomplete. Request a new one.</AuthError>
            <Link href="/forgot-password" className="text-white hover:underline" style={body}>
              Request a new link
            </Link>
          </div>
        ) : done ? (
          <p
            className="rounded-lg border border-emerald-900/50 bg-emerald-950/40 px-3 py-2 text-emerald-300"
            style={body}
            role="status"
          >
            Your password has been reset. Taking you to sign in…
          </p>
        ) : (
          <div className="flex flex-col gap-[30px]">
            <AuthField label="New password *" htmlFor="password">
              <AuthPasswordInput
                id="password"
                required
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
              />
            </AuthField>
            <AuthField label="Confirm new password *" htmlFor="confirm">
              <AuthPasswordInput
                id="confirm"
                required
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Repeat your password"
              />
            </AuthField>

            {error && (
              <div className="flex flex-col gap-2">
                <AuthError>{error}</AuthError>
                {error.toLowerCase().includes("link") && (
                  <Link href="/forgot-password" className="text-white hover:underline" style={body}>
                    Request a new link
                  </Link>
                )}
              </div>
            )}

            <AuthSubmit busy={busy}>{busy ? "Saving…" : "Reset password"}</AuthSubmit>
          </div>
        )}
      </form>
    </AuthLayout>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}
