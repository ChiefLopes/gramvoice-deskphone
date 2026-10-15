import Image from "next/image";
import Link from "next/link";
import { MapPin, Pencil } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";

export const metadata = {
  title: "Devices — GramVoice Deskphone",
};

const devices = [
  {
    id: "compact",
    name: "GramVoice Compact",
    image: "/device-compact.png",
    description: "A minimal deskphone built for reception desks, hot-desks, and tight workspaces where footprint matters.",
    specs: [
      { label: "Display", value: '2.4" monochrome' },
      { label: "Lines", value: "2 SIP lines" },
      { label: "Power", value: "PoE / USB-C" },
      { label: "Audio", value: "HD narrowband" },
      { label: "Footprint", value: "160 × 140 mm" },
    ],
    oneTime: "₦100,000",
    monthly: "₦25,000/mo",
  },
  {
    id: "medium",
    name: "GramVoice Medium",
    image: "/device-medium.png",
    description: "The everyday business phone. A balanced display, full-duplex speakerphone, and dual-line support for most office roles.",
    specs: [
      { label: "Display", value: '3.7" color LCD' },
      { label: "Lines", value: "4 SIP lines" },
      { label: "Power", value: "PoE / USB-C" },
      { label: "Audio", value: "Full-duplex HD" },
      { label: "Footprint", value: "210 × 180 mm" },
    ],
    oneTime: "₦200,000",
    monthly: "₦25,000/mo",
  },
  {
    id: "standard",
    name: "GramVoice Standard",
    image: "/device-standard.png",
    description: "The flagship. A large color display, programmable keys, and wideband audio for executives and high-volume roles.",
    specs: [
      { label: "Display", value: '4.3" color touch' },
      { label: "Lines", value: "8 SIP lines" },
      { label: "Power", value: "PoE / USB-C" },
      { label: "Audio", value: "Wideband HD" },
      { label: "Footprint", value: "260 × 210 mm" },
    ],
    oneTime: "₦300,000",
    monthly: "₦25,000/mo",
  },
];

const socialLinks = [
  { href: "#", icon: "/icon-twitter-x.svg", alt: "X (Twitter)" },
  { href: "#", icon: "/icon-tiktok.svg", alt: "TikTok" },
  { href: "#", icon: "/icon-facebook.svg", alt: "Facebook" },
  { href: "#", icon: "/icon-instagram.svg", alt: "Instagram" },
];

export default function DevicesPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-black font-sans">
      <SiteHeader />

      {/* Hero */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[420px] sm:h-[520px] lg:h-[608px]">
          <Image src="/devices-hero-bg.png" alt="" fill priority className="object-cover" />
        </div>

        <div className="relative mx-auto flex w-full max-w-[748px] flex-col items-center gap-4 px-5 pb-10 pt-32 text-center sm:px-8 sm:pt-40 lg:pt-[220px]">
          <span
            className="inline-flex items-center gap-[10px] rounded-[7px] border border-white/10 bg-[#0D0D10] px-4 py-2 font-semibold text-white"
            style={{ fontFamily: "Arial", fontSize: "16px" }}
          >
            <span className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#FF9C4B]" />
            Gramvoice Devices
          </span>

          <h1
            className="text-white"
            style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(32px, 6vw, 62px)", lineHeight: 1.12, letterSpacing: "-0.03em" }}
          >
            Find the Right Deskphone for Your Business
          </h1>

          <p
            className="text-white/70"
            style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
          >
            Explore our range of reliable deskphones, designed to keep your team connected and your business
            conversations flowing. Choose the device that fits your needs and get ready to make every call count.
          </p>
        </div>
      </section>

      {/* Service location */}
      <section className="px-5 pb-16 sm:px-8 lg:px-[100px] lg:pb-24">
        <div className="relative mx-auto flex w-full max-w-[1528px] flex-col items-start gap-6 overflow-hidden rounded-[20px] bg-[#0D0D10] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:p-11">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{ backgroundImage: "url('/devices-service-glow.svg')", backgroundSize: "cover" }}
          />

          <div className="relative flex items-center gap-4">
            <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#161719] sm:h-[75px] sm:w-[75px]">
              <MapPin className="h-6 w-6 text-white sm:h-8 sm:w-8" />
            </div>
            <div className="flex flex-col gap-1" style={{ fontFamily: "Arial" }}>
              <span className="text-white/70" style={{ fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}>
                Service location
              </span>
              <span className="text-white" style={{ fontSize: "clamp(18px, 2.5vw, 24px)", lineHeight: "1.3" }}>
                No 24 Osonagama Estate Uyo, Akwa Ibom
              </span>
            </div>
          </div>

          <button
            type="button"
            className="relative flex h-[50px] w-full shrink-0 items-center justify-center gap-1.5 rounded-full bg-white font-semibold text-black transition-colors hover:bg-[#FF9C4B] hover:text-white sm:h-[58px] sm:w-[138px]"
            style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.32px" }}
          >
            <Pencil className="h-5 w-5" />
            Change
          </button>
        </div>
      </section>

      {/* Lineup heading */}
      <section className="px-5 sm:px-8 lg:px-[100px]">
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-4">
          <h2
            className="max-w-[650px] text-white"
            style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(28px, 4.5vw, 52px)", lineHeight: "1.15", letterSpacing: "-0.03em" }}
          >
            Three deskphones. Pick the hardware that fits each role.
          </h2>
          <p
            className="max-w-[650px] text-white/70"
            style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
          >
            All models include HD audio, Power-over-Ethernet, and a 2-year warranty. Monthly service is billed per
            device after delivery.
          </p>
        </div>
      </section>

      {/* Device cards */}
      <section className="px-5 py-10 sm:px-8 lg:px-[100px] lg:py-16">
        <div className="mx-auto grid w-full max-w-[1528px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[51px]">
          {devices.map((device) => (
            <div key={device.id} className="flex flex-col overflow-hidden rounded-xl bg-[#0D0D10] p-3">
              <div className="relative aspect-[449/270] w-full overflow-hidden rounded-xl">
                <Image src={device.image} alt={device.name} fill className="object-cover" />
              </div>

              <div className="flex flex-col gap-2 pt-5">
                <h3 className="font-bold text-white" style={{ fontFamily: "Arial", fontSize: "20px", letterSpacing: "-0.4px" }}>
                  {device.name}
                </h3>
                <p className="text-white/70" style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}>
                  {device.description}
                </p>
              </div>

              <img src="/devices-card-divider.svg" alt="" className="my-4 h-px w-full" />

              <div className="flex flex-col gap-1.5" style={{ fontFamily: "Arial", fontSize: "14px", letterSpacing: "-0.28px" }}>
                {device.specs.map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between">
                    <span className="text-white/60">{spec.label}</span>
                    <span className="text-white/90">{spec.value}</span>
                  </div>
                ))}
              </div>

              <img src="/devices-card-divider.svg" alt="" className="my-4 h-px w-full" />

              <div className="mb-4 flex flex-col gap-1.5">
                <div
                  className="flex items-center justify-between text-white/60"
                  style={{ fontFamily: "Arial", fontSize: "14px", letterSpacing: "-0.28px" }}
                >
                  <span>One-Time</span>
                  <span>Service</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white" style={{ fontFamily: "Arial", fontSize: "20px" }}>
                    {device.oneTime}
                  </span>
                  <span
                    className="text-right text-white/90"
                    style={{ fontFamily: "Arial", fontSize: "14px", letterSpacing: "-0.28px" }}
                  >
                    <span className="text-white">{device.monthly}</span>/device
                  </span>
                </div>
              </div>

              <Link
                href={`/devices/configure?model=${device.id}`}
                className="flex h-[45px] w-full items-center justify-center rounded-[7px] bg-[#FF9C4B] font-semibold text-white transition-colors hover:bg-white hover:text-black"
                style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.54px" }}
              >
                Select {device.name.replace("GramVoice ", "")}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-16">
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-12 px-5 sm:px-8 lg:flex-row lg:justify-between lg:gap-8 lg:px-0">
          {/* Left — brand */}
          <div className="flex w-full max-w-[314px] flex-col gap-5">
            <Image src="/nav-logo.png" alt="Gramvoice" width={118} height={34} className="h-[34px] w-auto object-contain" />

            <p
              className="text-white/70"
              style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
            >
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

            <p
              className="text-white/70"
              style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
            >
              © 2026 GramVoice Deskphone. All rights reserved.
            </p>
          </div>

          {/* Right — link columns */}
          <div className="flex w-full flex-col flex-wrap gap-10 sm:flex-row sm:gap-[70px] lg:w-auto lg:gap-[139px]">
            <div className="flex flex-col gap-4">
              <h3
                className="text-white font-semibold"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
              >
                Quick Link
              </h3>
              {[
                { href: "/", label: "Home" },
                { href: "/#features", label: "Features" },
                { href: "/#about", label: "About" },
                { href: "/#blogs", label: "Blog" },
                { href: "/#contact", label: "Contact Us" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-white/70 transition-colors hover:text-[#FF9C4B]"
                  style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h3
                className="text-white font-semibold"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
              >
                Legal
              </h3>
              <a
                href="#"
                className="text-white/70 transition-colors hover:text-[#FF9C4B]"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
              >
                Terms & Condition
              </a>
              <a
                href="#"
                className="text-white/70 transition-colors hover:text-[#FF9C4B]"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
              >
                Privacy Policy
              </a>
            </div>

            <div className="flex flex-col gap-4">
              <h3
                className="text-white font-semibold"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
              >
                Our Office
              </h3>
              <p
                className="max-w-[260px] text-white/70"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
              >
                15b Ikot Abasi street, Uyo, Akwa Ibom State
              </p>
              <div className="mt-2 flex flex-col gap-2">
                <h4
                  className="text-white font-semibold"
                  style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
                >
                  Our Phone
                </h4>
                <a
                  href="tel:+2347234569418"
                  className="text-white/70 transition-colors hover:text-[#FF9C4B]"
                  style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
                >
                  +117 2345 6948
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
