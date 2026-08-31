"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  LayoutDashboard,
  Phone,
  ShoppingBag,
  Store,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/store", label: "Buy Number", icon: Store },
  { href: "/phones", label: "My Phones", icon: Phone },
  { href: "/orders", label: "Orders", icon: ShoppingBag },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-400">
        Loading…
      </div>
    );
  }
  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-neutral-950">
      {/* Sidebar */}
      <aside className="flex w-60 flex-col border-r border-neutral-800/50 bg-neutral-900/30">
        <Link href="/dashboard" className="flex items-center gap-2 px-5 py-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-sm font-bold text-neutral-950">
            G
          </div>
          <span className="font-semibold text-neutral-100">
            GramVoice
          </span>
        </Link>

        <nav className="mt-2 flex-1 space-y-1 px-3">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-brand/10 text-brand border border-brand/20"
                    : "text-neutral-400 hover:bg-neutral-800/50 hover:text-neutral-200"
                )}
              >
                <item.icon
                  className={cn("h-4.5 w-4.5 h-[18px] w-[18px]", active && "text-brand")}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-neutral-800/50 p-4">
          <p className="truncate text-sm font-medium text-neutral-200">{user.full_name}</p>
          <p className="truncate text-xs text-neutral-500">{user.email}</p>
          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="mt-3 flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-neutral-400 hover:bg-red-950/20 hover:text-red-400 border border-transparent hover:border-red-900/30"
          >
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 bg-neutral-950 px-8 py-8">{children}</main>
    </div>
  );
}
