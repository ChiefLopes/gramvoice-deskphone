import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { NavLogo } from "@/components/branding/logo";

const socialLinks = [
  {
    href: "#",
    alt: "X (Twitter)",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    href: "#",
    alt: "TikTok",
    path: "M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z",
  },
  {
    href: "#",
    alt: "Facebook",
    path: "M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z",
  },
  {
    href: "#",
    alt: "Instagram",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/#how", label: "How it works" },
  { href: "/devices", label: "Devices" },
  { href: "/about", label: "About" },
  { href: "/blogs", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
];

export default function SiteFooter({
  surface,
}: {
  surface?: "light" | "dark";
} = {}) {
  const isDark = surface === "dark";
  const hasExplicitSurface = surface !== undefined;

  return (
    <footer
      data-surface={hasExplicitSurface ? surface : undefined}
      className={`border-t-2 transition-colors duration-300 ${
        hasExplicitSurface
          ? isDark
            ? "border-white/10 bg-[#090A0D] text-white"
            : "border-[#161719]/10 bg-[#FAF6F3] text-[#161719]"
          : "border-line bg-surface text-fg"
      }`}
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Brand, Tagline & Socials */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <Link href="/" className="inline-flex w-fit items-center">
              <NavLogo
                width={160}
                height={36}
                className="h-8 w-auto object-contain"
                forceSurface={surface}
              />
            </Link>

            <p
              className={`max-w-[32ch] text-sm font-medium leading-relaxed sm:text-base ${
                hasExplicitSurface
                  ? isDark
                    ? "text-white/70"
                    : "text-[#67676A]"
                  : "text-fg-muted"
              }`}
            >
              Your business deserves its own phone line. Nigerian DID numbers,
              instant SIP credentials, and pre-configured IP deskphones.
            </p>

            <div className="flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.alt}
                  href={social.href}
                  aria-label={social.alt}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 transition-all active:scale-95 ${
                    hasExplicitSurface
                      ? isDark
                        ? "border-white/15 bg-[#14151B] text-white/75 hover:border-[#FF9C4B] hover:bg-[#FF9C4B] hover:text-[#161719]"
                        : "border-[#161719]/15 bg-white text-[#161719] hover:border-[#161719] hover:bg-[#FF9C4B]"
                      : "border-line bg-surface-raised text-fg-muted hover:border-[#FF9C4B] hover:text-fg"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right Columns: Links & Contact */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#FF9C4B]">
                Product
              </h3>
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors ${
                    hasExplicitSurface
                      ? isDark
                        ? "text-white/75 hover:text-white"
                        : "text-[#67676A] hover:text-[#161719]"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#FF9C4B]">
                Legal
              </h3>
              <Link
                href="/terms"
                className={`text-sm font-semibold transition-colors ${
                  hasExplicitSurface
                    ? isDark
                      ? "text-white/75 hover:text-white"
                      : "text-[#67676A] hover:text-[#161719]"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                Terms &amp; Conditions
              </Link>
              <Link
                href="/privacy"
                className={`text-sm font-semibold transition-colors ${
                  hasExplicitSurface
                    ? isDark
                      ? "text-white/75 hover:text-white"
                      : "text-[#67676A] hover:text-[#161719]"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                Privacy Policy
              </Link>
            </div>

            <div className="col-span-2 flex flex-col gap-3 sm:col-span-1">
              <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#FF9C4B]">
                Office &amp; Line
              </h3>
              <p
                className={`flex items-start gap-2 text-sm font-medium leading-relaxed ${
                  hasExplicitSurface
                    ? isDark
                      ? "text-white/75"
                      : "text-[#67676A]"
                    : "text-fg-muted"
                }`}
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0C513F]" />
                <span>15b Ikot Abasi street, Uyo, Akwa Ibom State</span>
              </p>
              <a
                href="tel:+2347234569418"
                className={`inline-flex items-center gap-2 font-mono text-sm font-bold transition-colors ${
                  hasExplicitSurface
                    ? isDark
                      ? "text-white hover:text-[#FF9C4B]"
                      : "text-[#161719] hover:text-[#A85F28]"
                    : "text-fg hover:text-accent"
                }`}
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#FF9C4B]" />
                +117 2345 6948
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & CTA Bar */}
        <div
          className={`mt-12 flex flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center ${
            hasExplicitSurface
              ? isDark
                ? "border-white/10"
                : "border-[#161719]/10"
              : "border-line"
          }`}
        >
          <p
            className={`text-xs font-semibold ${
              hasExplicitSurface
                ? isDark
                  ? "text-white/50"
                  : "text-[#67676A]"
                : "text-fg-muted"
            }`}
          >
            © 2026 GramVoice Deskphone. All rights reserved.
          </p>

          <Link
            href="/devices"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#161719] bg-[#FF9C4B] px-4 py-1.5 text-xs font-extrabold text-[#161719] shadow-[0_2px_0_#161719] transition-transform hover:bg-[#ffad68] active:translate-y-[1px]"
          >
            Get Your Deskphone
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
