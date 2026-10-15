"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "/devices", label: "Devices" },
  { href: "#about", label: "About" },
  { href: "#blogs", label: "Blogs" },
  { href: "#contact", label: "Contact Us" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 z-50 w-full">
      <div className="mx-auto flex max-w-[1732px] items-center justify-between px-5 py-6 sm:px-8 lg:px-[101px] lg:py-[50px]">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/nav-logo.png"
            alt="Gramvoice"
            width={220}
            height={45}
            className="h-9 w-auto lg:h-[45px] lg:w-[220px]"
            priority
          />
        </Link>

        {/* Center Nav Links */}
        <nav
          className="hidden items-center gap-[25px] text-white lg:flex"
          style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
        >
          {navLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-[#FF9C4B]">
                {link.label}
              </Link>
            ) : (
              <a key={link.href} href={link.href} className="transition-colors hover:text-[#FF9C4B]">
                {link.label}
              </a>
            )
          )}
        </nav>

        {/* Right buttons (desktop) */}
        <div className="hidden items-center gap-[30px] lg:flex">
          <Link href="/login">
            <button
              className="text-white transition-colors hover:text-[#FF9C4B]"
              style={{ fontFamily: "Arial", fontSize: "16px" }}
            >
              Log in
            </button>
          </Link>
          <Link href="/register">
            <button
              className="h-[46px] w-[130px] rounded-[100px] bg-white text-black font-semibold transition-all hover:bg-[#FF9C4B] hover:text-white"
              style={{ fontFamily: "Arial", fontSize: "16px" }}
            >
              Get Started
            </button>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div className="mx-5 mt-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-neutral-950/95 p-5 backdrop-blur-xl sm:mx-8 lg:hidden">
          <nav className="flex flex-col gap-4 py-2" style={{ fontFamily: "Arial", fontSize: "16px" }}>
            {navLinks.map((link) =>
              link.href.startsWith("/") ? (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white/90 transition-colors hover:text-[#FF9C4B]"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white/90 transition-colors hover:text-[#FF9C4B]"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>
          <div className="mt-2 flex flex-col gap-3 border-t border-white/10 pt-4">
            <Link href="/login" onClick={() => setMenuOpen(false)}>
              <button className="w-full rounded-full border border-white/20 py-3 text-white" style={{ fontFamily: "Arial", fontSize: "16px" }}>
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
