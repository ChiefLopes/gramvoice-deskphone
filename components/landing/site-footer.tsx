import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  { href: "#", icon: "/icon-twitter-x.svg", alt: "X (Twitter)" },
  { href: "#", icon: "/icon-tiktok.svg", alt: "TikTok" },
  { href: "#", icon: "/icon-facebook.svg", alt: "Facebook" },
  { href: "#", icon: "/icon-instagram.svg", alt: "Instagram" },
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
    <footer className="border-t border-white/10 bg-black py-16">
      <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-12 px-5 sm:px-8 lg:flex-row lg:justify-between lg:gap-8 lg:px-0">
        {/* Brand */}
        <div className="flex w-full max-w-[314px] flex-col gap-5">
          <Image src="/nav-logo.png" alt="Gramvoice" width={118} height={34} className="h-[34px] w-auto object-contain" />

          <p className="text-white/70" style={textStyle}>
            Your business deserves its own phone line.
          </p>

          <div className="flex items-center gap-3.5">
            {socialLinks.map((social) => (
              <a
                key={social.alt}
                href={social.href}
                aria-label={social.alt}
                className="flex h-[30px] w-[30px] items-center justify-center rounded-[10px] border-[0.5px] border-[#1b1b1b] bg-[#0d0d10] transition-colors hover:border-[#FF9C4B]/40"
              >
                <img src={social.icon} alt="" width={16} height={16} />
              </a>
            ))}
          </div>

          <p className="text-white/70" style={textStyle}>
            © 2026 GramVoice Deskphone. All rights reserved.
          </p>
        </div>

        {/* Link columns */}
        <div className="flex w-full flex-col flex-wrap gap-10 sm:flex-row sm:gap-[70px] lg:w-auto lg:gap-[139px]">
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-white" style={textStyle}>
              Quick Link
            </h3>
            {quickLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-white/70 transition-colors hover:text-[#FF9C4B]"
                style={textStyle}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-white" style={textStyle}>
              Legal
            </h3>
            <Link href="/terms" className="text-white/70 transition-colors hover:text-[#FF9C4B]" style={textStyle}>
              Terms &amp; Condition
            </Link>
            <Link href="/privacy" className="text-white/70 transition-colors hover:text-[#FF9C4B]" style={textStyle}>
              Privacy Policy
            </Link>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-white" style={textStyle}>
              Our Office
            </h3>
            <p className="max-w-[260px] text-white/70" style={textStyle}>
              15b Ikot Abasi street, Uyo, Akwa Ibom State
            </p>
            <div className="mt-2 flex flex-col gap-2">
              <h4 className="font-semibold text-white" style={textStyle}>
                Our Phone
              </h4>
              <a
                href="tel:+2347234569418"
                className="text-white/70 transition-colors hover:text-[#FF9C4B]"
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
