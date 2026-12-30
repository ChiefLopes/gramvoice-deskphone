"use client";

import { useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";

export function AuthField({
  label,
  htmlFor,
  trailing,
  children,
}: {
  label: string;
  htmlFor: string;
  trailing?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={htmlFor} className="text-sm font-bold text-fg">
          {label}
        </label>
        {trailing}
      </div>
      {children}
    </div>
  );
}

export function AuthInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className="toon-input" />;
}

export function AuthPasswordInput(props: InputHTMLAttributes<HTMLInputElement>) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative w-full">
      <input {...props} type={visible ? "text" : "password"} className="toon-input pr-11" />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-fg-muted transition-colors hover:text-fg"
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

export function AuthHeading({ children }: { children: ReactNode }) {
  return (
    <h1 className="toon-title text-balance" style={{ fontSize: "clamp(32px, 3.4vw, 44px)", lineHeight: 1.08 }}>
      {children}
    </h1>
  );
}

export function AuthSubmit({ children, busy, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { busy?: boolean }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="toon-btn toon-btn-primary h-12 w-full"
      {...props}
    >
      {children}
    </button>
  );
}

export function AuthError({ children }: { children: ReactNode }) {
  return (
    <p
      className="rounded-xl border-2 border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-sm font-semibold text-red-700 dark:text-red-300"
      role="alert"
    >
      {children}
    </p>
  );
}

/** Secondary line under the submit button: "New here? Create an account". */
export function AuthSwitch({ children }: { children: ReactNode }) {
  return (
    <p className="text-center text-sm font-medium text-fg-muted [&_a]:font-bold [&_a]:text-fg [&_a]:underline [&_a]:decoration-[#FF9C4B] [&_a]:decoration-2 [&_a]:underline-offset-4">
      {children}
    </p>
  );
}

export function AuthNotice({ children }: { children: ReactNode }) {
  return (
    <p
      className="rounded-xl border-2 border-emerald-600/40 bg-emerald-500/10 px-3.5 py-2.5 text-sm font-semibold text-accent-success"
      role="status"
    >
      {children}
    </p>
  );
}
