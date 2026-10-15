"use client";

import { useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";

const labelStyle = { fontFamily: "Arial", fontSize: "14px", lineHeight: "20px" } as const;
const inputStyle = { fontFamily: "Arial", fontSize: "14px" } as const;

const inputClass =
  "h-[43px] w-full rounded-[10px] border-[0.5px] border-white/10 bg-[#0d0d10] px-3 text-white placeholder-[#a9a9a9] outline-none transition-colors focus:border-[#FF9C4B]/50";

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
    <div className="flex w-full flex-col gap-2.5">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={htmlFor} className="font-medium text-white" style={labelStyle}>
          {label}
        </label>
        {trailing}
      </div>
      {children}
    </div>
  );
}

export function AuthInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={inputClass} style={inputStyle} />;
}

export function AuthPasswordInput(props: InputHTMLAttributes<HTMLInputElement>) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative w-full">
      <input {...props} type={visible ? "text" : "password"} className={`${inputClass} pr-11`} style={inputStyle} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 transition-colors hover:text-white"
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

export function AuthHeading({ children }: { children: ReactNode }) {
  return (
    <h1
      className="font-bold text-white"
      style={{ fontFamily: "Arial", fontSize: "30px", lineHeight: "1.3", letterSpacing: "-1px" }}
    >
      {children}
    </h1>
  );
}

export function AuthSubmit({ children, busy, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { busy?: boolean }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="h-[40px] w-full rounded-[8px] bg-[#FF9C4B] text-white transition-colors hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#FF9C4B] disabled:hover:text-white"
      style={{ fontFamily: "Arial", fontSize: "14px", letterSpacing: "-0.54px" }}
      {...props}
    >
      {children}
    </button>
  );
}

export function AuthError({ children }: { children: ReactNode }) {
  return (
    <p
      className="rounded-lg border border-red-900/50 bg-red-950/50 px-3 py-2 text-red-400"
      style={{ fontFamily: "Arial", fontSize: "14px" }}
      role="alert"
    >
      {children}
    </p>
  );
}
