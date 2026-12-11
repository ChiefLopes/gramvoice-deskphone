"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { NavLogo } from "@/components/branding/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useTheme } from "@/lib/theme";

// Hash targets are anchored to "/" so the nav works from every page, not just
// the landing page.
const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how", label: "How it works" },
  { href: "/devices", label: "Devices" },
  { href: "/about", label: "About" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact Us" },
];

/**
 * `onDark` pins the header to dark tokens regardless of the device theme. Only
 * the landing page needs it: there the header floats over a dark hero band in
 * both themes. Every other page that uses the overlay variant sits on the
 * ordinary page ground, so the header must follow the theme.
 */
export default function SiteHeader({
  sticky = false,
  onDark = false,
  surface,
  onSurfaceChange,
}: {
  sticky?: boolean;
  onDark?: boolean;
  surface?: "light" | "dark";
  onSurfaceChange?: (next: "light" | "dark") => void;
}) {
  const pathname = usePathname();
  const { setPreference } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleSurfaceSwitch = (next: "light" | "dark") => {
    setPreference(next);
    onSurfaceChange?.(next);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isFloating = sticky && scrolled;

  return (
    <header
      data-surface={onDark ? "dark" : "light"}
      className={
        sticky
          ? `fixed top-0 z-50 w-full px-3 sm:px-6 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              isFloating ? "pt-3" : "pt-0"
            }`
          : "absolute top-0 z-50 w-full px-3 sm:px-6"
      }
    >
      <div
        className={`mx-auto flex items-center justify-between gap-3 transition-[max-width,padding,background-color,border-color,border-radius,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isFloating
            ? `max-w-[1260px] rounded-full border px-4 py-2 backdrop-blur-2xl sm:px-5 ${
                onDark
                  ? "border-white/15 bg-[#111216]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_20px_50px_-12px_rgba(0,0,0,0.7)]"
                  : "border-[#161719]/15 bg-white/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_16px_40px_-12px_rgba(22,23,25,0.18)]"
              }`
            : "max-w-[1400px] rounded-none border border-transparent bg-transparent px-2 py-5 sm:px-2 lg:px-6 lg:py-6"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          className={`flex shrink-0 items-center rounded-lg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9C4B] ${
            isFloating ? "scale-95" : "scale-100"
          }`}
        >
          <NavLogo
            className="h-8 w-auto lg:h-9 lg:w-auto"
            forceSurface={onDark ? "dark" : "light"}
            priority
          />
        </Link>

        {/* Center Nav Links (Desktop) */}
        <nav
          aria-label="Primary"
          className={`hidden items-center gap-0.5 rounded-full border p-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:flex ${
            isFloating
              ? "border-transparent bg-transparent p-0 shadow-none"
              : onDark
              ? "border-white/10 bg-white/[0.04] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              : "border-[#161719]/15 bg-white/90 backdrop-blur-md shadow-sm"
          }`}
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold transition-all duration-200 active:scale-[0.97] xl:px-3.5 xl:text-[13.5px] ${
                  active
                    ? onDark
                      ? "bg-white/15 text-white"
                      : "bg-[#161719] text-white shadow-sm"
                    : onDark
                    ? "text-white/80 hover:bg-white/[0.08] hover:text-white"
                    : "text-[#161719]/85 hover:bg-[#FAF6F3] hover:text-[#161719]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions (Desktop) */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          {surface && onSurfaceChange ? (
            <div
              role="group"
              aria-label="Color theme"
              className={`inline-flex shrink-0 items-center rounded-full border p-0.5 text-xs font-bold transition-colors ${
                onDark
                  ? "border-white/15 bg-white/[0.06] text-white"
                  : "border-[#161719]/15 bg-white/90 text-[#161719] shadow-sm"
              }`}
            >
              <button
                type="button"
                onClick={() => handleSurfaceSwitch("light")}
                aria-pressed={surface === "light"}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 transition-all ${
                  surface === "light"
                    ? "bg-[#FF9C4B] text-[#161719]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                Light
              </button>
              <button
                type="button"
                onClick={() => handleSurfaceSwitch("dark")}
                aria-pressed={surface === "dark"}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 transition-all ${
                  surface === "dark"
                    ? "bg-[#FF9C4B] text-[#161719]"
                    : "text-[#67676A] hover:text-[#161719]"
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                Dark
              </button>
            </div>
          ) : (
            <ThemeToggle />
          )}
          <Link
            href="/login"
            className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.97] ${
              onDark
                ? "text-white/85 hover:bg-white/[0.08] hover:text-white"
                : "text-[#161719] hover:bg-black/5"
            }`}
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="group inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FF9C4B] px-4 text-sm font-semibold text-[#111215] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-200 hover:bg-[#ffad68] active:scale-[0.97] xl:px-5"
          >
            Get Started
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile: Theme + Menu Toggle */}
        <div className="flex items-center gap-1.5 lg:hidden">
          {surface && onSurfaceChange ? (
            <button
              type="button"
              onClick={() =>
                handleSurfaceSwitch(surface === "dark" ? "light" : "dark")
              }
              aria-label={`Switch to ${surface === "dark" ? "light" : "dark"} mode`}
              className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition-colors active:scale-95 ${
                onDark
                  ? "border-white/15 bg-white/[0.06] text-white"
                  : "border-[#161719]/15 bg-white/90 text-[#161719]"
              }`}
            >
              {surface === "dark" ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#FF9C4B]" />
                  Light
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  Dark
                </>
              )}
            </button>
          ) : (
            <ThemeToggle />
          )}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 active:scale-95 ${
              onDark
                ? "border-white/15 bg-white/[0.06] text-white hover:bg-white/10"
                : "border-line bg-surface-raised text-fg hover:bg-surface-sunken"
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {menuOpen && (
        <div className="mx-auto mt-2 flex max-w-[1120px] flex-col gap-1 rounded-2xl border border-line bg-surface/95 p-4 shadow-2xl backdrop-blur-xl animate-slide-down lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-3.5 text-[15px] font-medium transition-colors ${
                    active
                      ? "bg-[#FF9C4B]/15 text-[#FF9C4B]"
                      : "text-fg/85 hover:bg-surface-raised hover:text-fg"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-2 grid grid-cols-2 gap-2.5 border-t border-line pt-4">
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="flex h-11 items-center justify-center rounded-full border border-line-strong text-sm font-medium text-fg transition-colors hover:bg-surface-raised active:scale-[0.98]"
            >
              Log in
            </Link>
            <Link
              href="/register"
              onClick={() => setMenuOpen(false)}
              className="flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#FF9C4B] text-sm font-semibold text-[#111215] transition-colors hover:bg-[#ffad68] active:scale-[0.98]"
            >
              Get Started
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
