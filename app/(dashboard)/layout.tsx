"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FileText, Hash, Home, LogOut, Menu, PhoneCall, Settings, Truck, X, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import { useDashboard } from "@/lib/use-dashboard";
import type { Customer, DashboardSummary } from "@/lib/types";
import { Loader3D } from "@/components/ui/loader-3d";
import { Skeleton } from "@/components/ui/states";
import { FundWalletDialog } from "@/components/wallet/fund-wallet";
import { TransactionsDialog } from "@/components/wallet/transactions-dialog";
import NotificationBell from "@/components/notifications/notification-bell";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { NavLogo } from "@/components/branding/logo";

const nav = [
  { href: "/dashboard", label: "Overview", icon: Home },
  { href: "/numbers", label: "My Numbers", icon: Hash },
  { href: "/calls", label: "Call Logs", icon: PhoneCall },
  { href: "/ivr", label: "IVR & Routing", icon: GitBranch, requiresIVR: true },
  { href: "/track", label: "Track Package", icon: Truck },
  { href: "/manual", label: "Setup Manual", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
];

function initialsOf(name: string) {
  return (
    name
      .split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "G"
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [navOpen, setNavOpen] = useState(false);
  const [funding, setFunding] = useState(false);
  const [history, setHistory] = useState(false);

  // Hooks must run on every render, so the query is gated rather than the call.
  const summary = useDashboard(!!user && !!user.onboarded);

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
      <div className="flex min-h-screen items-center justify-center bg-surface">
        <Loader3D className="text-2xl" />
      </div>
    );
  }
  if (!user) return null;

  // The onboarding route renders without the shell — there is nothing to
  // navigate to until it is finished.
  if (!user.onboarded) {
    return <div className="min-h-screen bg-surface">{children}</div>;
  }

  const sidebarProps = {
    pathname,
    summary: summary.data,
    summaryLoading: summary.isLoading,
    onTopUp: () => setFunding(true),
    onHistory: () => setHistory(true),
  };

  return (
    <div className="min-h-screen bg-surface font-[Arial,Helvetica,sans-serif]">
      {/* Desktop sidebar — always visible from lg up. */}
      <aside className="fixed inset-y-0 left-0 hidden w-[278px] flex-col px-[30px] pb-[22px] pt-10 lg:flex">
        <Link href="/dashboard" className="mb-[50px] flex w-fit items-center">
          <NavLogo className="h-[45px] w-auto" priority />
        </Link>
        <SidebarContent {...sidebarProps} />
      </aside>

      {/* Mobile top bar: hamburger + logo + account, nothing else competing for room. */}
      <div className="fixed inset-x-0 top-0 z-20 flex items-center gap-3 border-b border-line bg-surface/90 px-4 py-3 backdrop-blur lg:hidden">
        <button
          onClick={() => setNavOpen(true)}
          aria-label="Open menu"
          aria-expanded={navOpen}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-fg/80 transition-colors hover:bg-fg/10"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link href="/dashboard" className="flex flex-1 items-center">
          <NavLogo className="h-8 w-auto" priority />
        </Link>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <NotificationBell />
          <AccountMenu user={user} onLogout={logout} />
        </div>
      </div>

      {/* Mobile nav drawer. */}
      {navOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          <div
            className="animate-fade-in absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setNavOpen(false)}
          />
          <aside className="animate-slide-in-left absolute inset-y-0 left-0 flex w-[82%] max-w-80 flex-col overflow-y-auto border-r border-line bg-surface px-6 pb-6 pt-5">
            <div className="mb-6 flex items-center justify-between">
              <NavLogo className="h-9 w-auto" />
              <button
                onClick={() => setNavOpen(false)}
                aria-label="Close menu"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-fg/10 hover:text-fg/90"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <SidebarContent {...sidebarProps} />
          </aside>
        </div>
      )}

      {/* Desktop top bar + content panel. */}
      <div className="lg:ml-[300px] lg:mr-6 xl:mr-[54px]">
        <header className="hidden h-[103px] items-center justify-between lg:flex">
          <OrgBadge user={user} />
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <NotificationBell />
            <AccountMenu user={user} onLogout={logout} />
          </div>
        </header>

        <main className="mx-4 mb-6 mt-20 rounded-[20px] bg-surface-raised px-4 py-6 sm:mx-6 sm:px-6 lg:mx-0 lg:mt-0 lg:px-[34px] lg:pb-[58px] lg:pt-[30px]">
          {children}
        </main>
      </div>

      {history && <TransactionsDialog onClose={() => setHistory(false)} />}

      {funding && summary.data && (
        <FundWalletDialog
          wallet={summary.data.wallet}
          onClose={() => {
            setFunding(false);
            summary.refetch();
          }}
        />
      )}
    </div>
  );
}

/** Company name and email, top-left of the content area. */
function OrgBadge({ user }: { user: Customer }) {
  const name = user.organization_name || user.full_name;
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[15px] bg-[#34b778] text-[18px] text-white">
        {name.charAt(0).toUpperCase()}
      </div>
      <div className="min-w-0">
        <p className="truncate text-[18px] leading-5 tracking-[-0.54px] text-fg">{name}</p>
        <p className="truncate text-[10px] leading-[14px] tracking-[0.5px] text-[rgba(210,210,210,0.8)]">
          {user.email}
        </p>
      </div>
    </div>
  );
}

/** Initials avatar that opens a small menu with the account and sign-out. */
function AccountMenu({ user, onLogout }: { user: Customer; onLogout: () => void }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Account menu"
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-elevated text-[14px] font-bold text-fg/80 transition-colors hover:bg-line"
      >
        {initialsOf(user.full_name)}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-12 z-40 w-64 rounded-xl border border-line bg-surface-raised p-2 shadow-2xl"
        >
          <div className="px-3 py-2">
            <p className="truncate text-sm font-medium text-fg">{user.full_name}</p>
            <p className="truncate text-xs text-fg-muted/70">{user.email}</p>
          </div>
          <div className="my-1 h-px bg-fg/10" />
          <Link
            href="/settings"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-fg/80 transition-colors hover:bg-fg/5 hover:text-fg"
          >
            <Settings className="h-4 w-4" />
            Settings
          </Link>
          <button
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onLogout();
              router.replace("/login");
            }}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-fg/80 transition-colors hover:bg-fg/5 hover:text-red-400"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * "Buy Number" CTA, nav list and credit balance — identical markup for the
 * desktop sidebar and the mobile drawer, so the two can never drift.
 */
function SidebarContent({
  pathname,
  summary,
  summaryLoading,
  onTopUp,
  onHistory,
}: {
  pathname: string;
  summary?: DashboardSummary;
  summaryLoading: boolean;
  onTopUp: () => void;
  onHistory: () => void;
}) {
  const { user } = useAuth();
  const totalNumbers = summary?.stats.total_numbers ?? 0;

  // Filter nav items based on user feature access
  const visibleNav = nav.filter((item) => {
    if (item.requiresIVR && !user?.ivr_feature_enabled) {
      return false;
    }
    return true;
  });

  return (
    <>
      <Link
        href="/store"
        className="flex items-center justify-center rounded-[10px] bg-[#FF9C4B] px-4 py-3 text-[18px] leading-6 tracking-[-0.5px] text-white shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors hover:bg-fg hover:text-surface"
      >
        Buy Number
      </Link>

      <nav className="mt-[30px] flex flex-col gap-3">
        {visibleNav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center justify-between rounded-[8px] px-4 py-2 text-[14px] tracking-[-0.16px] transition-colors",
                active
                  ? "h-11 bg-surface-elevated text-fg/90"
                  : "text-[rgba(210,210,210,0.8)] hover:bg-surface-elevated/60 hover:text-fg"
              )}
            >
              <span className="flex items-center gap-[10px]">
                <item.icon className="h-5 w-5" />
                {item.label}
              </span>
              {item.href === "/numbers" && totalNumbers > 0 && (
                <span className="flex h-[25px] min-w-[25px] items-center justify-center rounded-[8px] bg-surface-elevated px-1.5 text-[10px] text-fg/80">
                  {totalNumbers}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 flex flex-1 items-end lg:mt-auto">
        <div className="flex w-full flex-col gap-1 rounded-[16px] bg-surface-raised px-5 pb-5 pt-[19px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
          <p className="text-[12px] uppercase leading-[13.5px] text-fg/50">Credit balance</p>
          {summaryLoading || !summary ? (
            <Skeleton className="mb-4 mt-2 h-8 w-36" />
          ) : (
            <p className="mb-4 pt-2 text-[24px] font-bold leading-8 text-fg">
              {summary.wallet.currency || "NGN"}{" "}
              {summary.wallet.balance.toLocaleString("en-NG", {
                minimumFractionDigits: Number.isInteger(summary.wallet.balance) ? 0 : 2,
                maximumFractionDigits: 2,
              })}
            </p>
          )}
          <button
            onClick={onTopUp}
            disabled={!summary}
            className="rounded-[10px] bg-fg py-[10px] text-center text-[12px] font-bold leading-4 text-surface transition-colors hover:bg-[#FF9C4B] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            Top Up Account
          </button>
          <button
            onClick={onHistory}
            className="mt-2 text-center text-[12px] text-fg/50 underline-offset-2 transition-colors hover:text-fg hover:underline"
          >
            View history
          </button>
        </div>
      </div>
    </>
  );
}
