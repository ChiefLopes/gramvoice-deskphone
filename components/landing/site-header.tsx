"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NavLogo } from "@/components/branding/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";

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
 * the landing page needs it: there the header floats over heroimg.png, which is
 * dark in both themes. Every other page that uses the overlay variant sits on
 * the ordinary page ground, so the header must follow the theme or it would
 * render white-on-white in light mode.
 */
export default function SiteHeader({
  sticky = false,
  onDark = false,
}: {
  sticky?: boolean;
  onDark?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-surface={onDark ? "dark" : undefined}
      className={
        sticky
          ? `fixed top-0 z-50 w-full transition-all duration-300 ${
              scrolled
                ? "bg-surface/90 backdrop-blur-md shadow-sm border-b border-line"
                : "bg-transparent"
            }`
          : "absolute top-0 z-50 w-full"
      }
    >
      <div
        className={`mx-auto flex max-w-[1732px] items-center justify-between px-5 sm:px-8 lg:px-[101px] transition-all duration-300 ${
          sticky
            ? scrolled
              ? "py-2 lg:py-2.5"
              : "py-6 lg:py-[50px]"
            : "py-6 lg:py-[50px]"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <NavLogo className="h-9 w-auto lg:h-[45px] lg:w-[220px]" priority />
        </Link>

        {/* Center Nav Links */}
        <nav
          className="hidden items-center gap-[25px] text-fg lg:flex"
          style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
        >
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-accent">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right buttons (desktop) */}
        <div className="hidden items-center gap-[22px] lg:flex">
          <ThemeToggle className="-mr-1" />
          <Link href="/login">
            <button
              className="text-fg transition-colors hover:text-accent"
              style={{ fontFamily: "Arial", fontSize: "16px" }}
            >
              Log in
            </button>
          </Link>
          <Link href="/register">
            <button
              className="h-[46px] w-[130px] rounded-[100px] bg-fg text-surface font-semibold transition-all hover:bg-[#FF9C4B] hover:text-white"
              style={{ fontFamily: "Arial", fontSize: "16px" }}
            >
              Get Started
            </button>
          </Link>
        </div>

        {/* Mobile: theme + menu */}
        <div className="flex items-center gap-1 lg:hidden">
        <ThemeToggle />
        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-fg"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div className="mx-5 mt-2 flex flex-col gap-1 rounded-2xl border border-line bg-surface/95 p-5 backdrop-blur-xl sm:mx-8 lg:hidden">
          <nav className="flex flex-col gap-4 py-2" style={{ fontFamily: "Arial", fontSize: "16px" }}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-fg/90 transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-2 flex flex-col gap-3 border-t border-line pt-4">
            <Link href="/login" onClick={() => setMenuOpen(false)}>
              <button className="w-full rounded-full border border-line-strong py-3 text-fg" style={{ fontFamily: "Arial", fontSize: "16px" }}>
                Log in
              </button>
            </Link>
            <Link href="/register" onClick={() => setMenuOpen(false)}>
              <button
                className="w-full rounded-full bg-[#FF9C4B] py-3 font-semibold text-white"
                style={{ fontFamily: "Arial", fontSize: "16px" }}
              >
                Get Started
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
