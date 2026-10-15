"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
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

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    password: "",
  });
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function set(field: keyof typeof form) {
    return (e: ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (form.password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setBusy(true);
    try {
      await register(form);
      router.push("/onboarding");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout panelImage="/auth-register.png">
      <form onSubmit={onSubmit} className="flex w-full flex-col gap-5">
        <AuthHeading>Alright, Let&rsquo;s Roll!</AuthHeading>

        <div className="flex flex-col gap-[30px]">
          <div className="flex flex-col gap-[27px]">
            <AuthField label="Full name *" htmlFor="full_name">
              <AuthInput
                id="full_name"
                required
                autoComplete="name"
                value={form.full_name}
                onChange={set("full_name")}
                placeholder="John Doe"
              />
            </AuthField>

            <AuthField label="Email *" htmlFor="email">
              <AuthInput
                id="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={set("email")}
                placeholder="johndoe@gmail.com"
              />
            </AuthField>

            <AuthField label="Phone number *" htmlFor="phone_number">
              <AuthInput
                id="phone_number"
                type="tel"
                required
                autoComplete="tel"
                value={form.phone_number}
                onChange={set("phone_number")}
                placeholder="+234 000 000 0000"
              />
            </AuthField>

            <AuthField label="Password *" htmlFor="password">
              <AuthPasswordInput
                id="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={form.password}
                onChange={set("password")}
                placeholder="Min. 8 characters"
              />
            </AuthField>

            <AuthField label="Re-Password *" htmlFor="confirm_password">
              <AuthPasswordInput
                id="confirm_password"
                required
                minLength={8}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
              />
            </AuthField>
          </div>

          {error && <AuthError>{error}</AuthError>}

          <div className="flex flex-col items-center gap-5">
            <AuthSubmit busy={busy}>{busy ? "Creating account…" : "Create Account"}</AuthSubmit>

            <p className="text-center" style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "20px" }}>
              <span className="text-white/70">Already have an account? </span>
              <Link href="/login" className="text-white hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </form>
    </AuthLayout>
  );
}
