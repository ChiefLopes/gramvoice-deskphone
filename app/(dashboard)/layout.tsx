"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Hash,
  PhoneCall,
  Settings,
  LogOut,
  Plus,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import type { Customer } from "@/lib/types";
import { Logo } from "@/components/branding/logo";
import { Loader3D } from "@/components/ui/loader-3d";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/numbers", label: "My Numbers", icon: Hash },
  { href: "/calls", label: "Call Logs", icon: PhoneCall },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    // Everyone answers the questionnaire once before reaching the product.
    if (!user.onboarded && pathname !== "/onboarding") {
      router.replace("/onboarding");
    }
  }, [loading, user, pathname, router]);

  // A route change is the signal the drawer's job is done.
  useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  // Lock background scroll while the drawer is open, on top of the drawer's
  // own internal scroll — otherwise the page behind it scrolls along with it.
  useEffect(() => {
    if (!navOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [navOpen]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-950">
        <Loader3D className="text-2xl" />
      </div>
    );
  }
  if (!user) return null;

  // The onboarding route renders without the shell — there is nothing to
  // navigate to until it is finished.
  if (!user.onboarded) {
    return <div className="min-h-screen bg-neutral-950">{children}</div>;
  }

  return (
    <div className="flex min-h-screen bg-neutral-950">
      {/* Desktop sidebar — always visible from lg up. */}
      <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-neutral-800/70 bg-neutral-900/40 lg:flex">
        <SidebarContent user={user} pathname={pathname} onLogout={logout} />
      </aside>

      {/* Mobile top bar: hamburger + logo, nothing else competing for room. */}
      <div className="fixed inset-x-0 top-0 z-20 flex items-center gap-3 border-b border-neutral-800/70 bg-neutral-950/90 px-4 py-3 backdrop-blur lg:hidden">
        <button
          onClick={() => setNavOpen(true)}
          aria-label="Open menu"
          aria-expanded={navOpen}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-300 transition-colors hover:bg-neutral-800/70"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link href="/dashboard" className="flex items-center">
          <Logo variant="icon" className="h-7 w-7" />
        </Link>
      </div>

      {/* Mobile nav drawer. */}
      {navOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          <div
            className="animate-fade-in absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setNavOpen(false)}
          />
          <aside className="animate-slide-in-left absolute inset-y-0 left-0 flex w-[82%] max-w-72 flex-col border-r border-neutral-800/70 bg-neutral-950">
            <div className="flex items-center justify-between px-5 py-5">
              <Logo priority />
              <button
                onClick={() => setNavOpen(false)}
                aria-label="Close menu"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-800/70 hover:text-neutral-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <SidebarContent user={user} pathname={pathname} onLogout={logout} skipHeader />
          </aside>
        </div>
      )}

      <main className="flex-1 px-4 pb-12 pt-20 sm:px-6 lg:ml-60 lg:pt-8">
        {children}
      </main>
    </div>
  );
}

/**
 * The nav list, "Buy Number" CTA and account footer — identical markup for
 * the desktop sidebar and the mobile drawer, so the two can never drift.
 */
function SidebarContent({
  user,
  pathname,
  onLogout,
  skipHeader,
}: {
  user: Customer;
  pathname: string;
  onLogout: () => void;
  skipHeader?: boolean;
}) {
  const router = useRouter();
  const initials = user.full_name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <>
      {!skipHeader && (
        <Link href="/dashboard" className="flex items-center px-5 py-6">
          <Logo priority />
        </Link>
      )}

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {nav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-brand-soft text-brand"
                  : "text-neutral-400 hover:bg-neutral-800/50 hover:text-neutral-200"
              )}
            >
              <item.icon className="h-[18px] w-[18px]" />
              {item.label}
            </Link>
          );
        })}

        <Link
          href="/store"
          className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-brand px-3 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-brand/90"
        >
          <Plus className="h-4 w-4" />
          Buy Number
        </Link>
      </nav>

      <div className="border-t border-neutral-800/70 p-3">
        <div className="flex items-center gap-3 rounded-xl px-3 py-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-xs font-semibold text-neutral-300">
            {initials || "G"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-neutral-200">
              {user.full_name}
            </p>
            <p className="truncate text-xs text-neutral-500">{user.email}</p>
          </div>
        </div>
        <button
          onClick={() => {
            onLogout();
            router.replace("/login");
          }}
          className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-400 transition-colors hover:bg-neutral-800/50 hover:text-red-400"
        >
          <LogOut className="h-[18px] w-[18px]" />
          Sign out
        </button>
      </div>
    </>
  );
}
