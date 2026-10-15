"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import AuthLayout from "@/components/auth/auth-layout";
import {
  AuthError,
  AuthField,
  AuthHeading,
  AuthInput,
  AuthSubmit,
} from "@/components/auth/auth-fields";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    // The backend exposes no password-reset route yet (only /api/auth/
    // register, login and refresh), so there is nothing to call here. Wire the
    // request up once that endpoint exists.
    setNotice(
      "Password reset isn't available yet. Email gramvoicedeskphone@gmail.com and our team will reset it for you."
    );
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
            Enter your email address and we&rsquo;ll send you an OTP to reset your password.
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

          {notice && <AuthError>{notice}</AuthError>}

          <div className="flex flex-col items-center gap-5">
            <AuthSubmit>Send Reset OTP</AuthSubmit>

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
