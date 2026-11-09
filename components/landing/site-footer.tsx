import Link from "next/link";
import { NavLogo } from "@/components/branding/logo";

// Inlined rather than the /icon-*.svg files: those are fill="white" and would
// disappear on a light footer. As currentColor they follow the text colour.
// Same glyph paths as the landing page's own footer.
const socialLinks = [
  { href: "#", alt: "X (Twitter)", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { href: "#", alt: "TikTok", path: "M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" },
  { href: "#", alt: "Facebook", path: "M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" },
  { href: "#", alt: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/#features", label: "Features" },
  { href: "/about", label: "About" },
  { href: "/blogs", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
];

const textStyle = {
  fontFamily: "Arial",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "24px",
  letterSpacing: "-0.16px",
} as const;

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface py-16">
      <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-12 px-5 sm:px-8 lg:flex-row lg:justify-between lg:gap-8 lg:px-0">
        {/* Brand */}
        <div className="flex w-full max-w-[314px] flex-col gap-5">
          <NavLogo width={118} height={34} className="h-[34px] w-auto object-contain" />

          <p className="text-fg/70" style={textStyle}>
            Your business deserves its own phone line.
          </p>

          <div className="flex items-center gap-3.5">
            {socialLinks.map((social) => (
              <a
                key={social.alt}
                href={social.href}
                aria-label={social.alt}
                className="flex h-[30px] w-[30px] items-center justify-center rounded-[10px] border-[0.5px] border-line bg-surface-raised transition-colors hover:border-[#FF9C4B]/40"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-fg/70" aria-hidden="true">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>

          <p className="text-fg/70" style={textStyle}>
            © 2026 GramVoice Deskphone. All rights reserved.
          </p>
        </div>

        {/* Link columns */}
        <div className="flex w-full flex-col flex-wrap gap-10 sm:flex-row sm:gap-[70px] lg:w-auto lg:gap-[139px]">
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-fg" style={textStyle}>
              Quick Link
            </h3>
            {quickLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-fg/70 transition-colors hover:text-accent"
                style={textStyle}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-fg" style={textStyle}>
              Legal
            </h3>
            <Link href="/terms" className="text-fg/70 transition-colors hover:text-accent" style={textStyle}>
              Terms &amp; Condition
            </Link>
            <Link href="/privacy" className="text-fg/70 transition-colors hover:text-accent" style={textStyle}>
              Privacy Policy
            </Link>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-fg" style={textStyle}>
              Our Office
            </h3>
            <p className="max-w-[260px] text-fg/70" style={textStyle}>
              15b Ikot Abasi street, Uyo, Akwa Ibom State
            </p>
            <div className="mt-2 flex flex-col gap-2">
              <h4 className="font-semibold text-fg" style={textStyle}>
                Our Phone
              </h4>
              <a
                href="tel:+2347234569418"
                className="text-fg/70 transition-colors hover:text-accent"
                style={textStyle}
              >
                +117 2345 6948
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
