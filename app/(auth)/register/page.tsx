"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-context";
import { Logo } from "@/components/branding/logo";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function set(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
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
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 px-4 py-10">
      <div className="w-full max-w-md animate-fade-in-up">
        <div className="mb-8 text-center">
          <Link href="/" className="mb-6 inline-flex">
            <Logo className="h-8" priority />
          </Link>
          <h1 className="text-2xl font-bold text-neutral-50">Create your account</h1>
          <p className="mt-1 text-sm text-neutral-400">
            Get instant access to Nigerian phone numbers
          </p>
        </div>

        <form
          className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 shadow-card backdrop-blur-sm"
          onSubmit={onSubmit}
        >
          <div className="mb-4">
            <Label htmlFor="full_name">Full name</Label>
            <Input
              id="full_name"
              required
              value={form.full_name}
              onChange={set("full_name")}
              placeholder="Ada Obi"
            />
          </div>
          <div className="mb-4">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={set("email")}
              placeholder="you@company.com"
            />
          </div>
          <div className="mb-4">
            <Label htmlFor="phone_number">Phone number</Label>
            <Input
              id="phone_number"
              value={form.phone_number}
              onChange={set("phone_number")}
              placeholder="+2348012345678"
            />
          </div>
          <div className="mb-6">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              required
              minLength={8}
              value={form.password}
              onChange={set("password")}
              placeholder="At least 8 characters"
            />
          </div>

          {error && (
            <p className="mb-4 rounded-lg bg-red-950/50 border border-red-900/50 px-3 py-2 text-sm text-red-400">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={busy}>
            {busy ? "Creating account…" : "Create account"}
          </Button>

          <p className="mt-4 text-center text-sm text-neutral-400">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-brand hover:underline">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}
