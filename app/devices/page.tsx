import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import ServiceLocation from "@/components/devices/service-location";
import OfferingsTabs from "@/components/devices/offerings-tabs";
import OrderSidebar from "@/components/devices/order-sidebar";
import ScrollToOfferings from "@/components/devices/scroll-to-offerings";

export const metadata = {
  title: "Office Phones — GramVoice Deskphone",
};

const phones = [
  {
    id: "fixed",
    service: "GramVoice Connect",
    model: "standard",
    image: "/device-standard.png",
    description:
      "A dedicated deskphone that stays on the same extension all day — built for reception, support desks, and private offices.",
    specs: [
      { label: "Display", value: '4.3" color touch' },
      { label: "Lines", value: "8 SIP lines" },
      { label: "Power", value: "PoE / USB-C" },
      { label: "Audio", value: "Wideband HD" },
      { label: "Footprint", value: "260 × 210 mm" },
    ],
    monthlyService: "₦15,000",
    deviceCost: "₦75,000",
  },
  {
    id: "mobile",
    service: "Gramvoice Go",
    model: "compact",
    image: "/gramvoicego.jpeg",
    description:
      "A portable office phone that goes wherever the work is — vehicles, site visits, and client meetings.",
    specs: [
      { label: "Display", value: '2.4" monochrome' },
      { label: "Lines", value: "2 SIP lines" },
      { label: "Power", value: "PoE / USB-C" },
      { label: "Audio", value: "HD narrowband" },
      { label: "Footprint", value: "160 × 140 mm" },
    ],
    monthlyService: "₦15,000",
    deviceCost: "₦75,000",
  },
];

export default function DevicesPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
      <Suspense fallback={null}>
        <ScrollToOfferings />
      </Suspense>

      <SiteHeader sticky />

      <div className="mx-auto max-w-[1528px] px-5 sm:px-8 lg:px-0">
        <div className="flex flex-col lg:flex-row gap-x-10">
          <div className="flex-1 flex flex-col gap-8 lg:w-[3/5]">
            {/* Windowed tabs — width of the content column, not the full page */}
            <OfferingsTabs />

            {/* Hero */}
            <section className="relative w-full overflow-hidden pt-8 lg:pt-0">
              <div className="absolute inset-x-0 top-0 h-[420px] sm:h-[520px] lg:h-[608px]">
                <Image src="/devices-hero-bg.png" alt="" fill priority className="object-cover" />
              </div>

              <div className="relative mx-auto flex w-full max-w-[748px] flex-col items-center gap-4 px-5 pb-10 pt-12 text-center sm:px-8 sm:pt-16 lg:pt-20 lg:items-start lg:text-left">
                <span
                  className="inline-flex items-center gap-[10px] rounded-[7px] border border-line bg-surface-raised px-4 py-2 font-semibold text-fg"
                  style={{ fontFamily: "Arial", fontSize: "16px" }}
                >
                  <span className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#FF9C4B]" />
                  Gramvoice Devices
                </span>

                <h1
                  className="text-fg"
                  style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(32px, 6vw, 62px)", lineHeight: 1.12, letterSpacing: "-0.03em" }}
                >
                  Find the Right Office Phone for Your Business
                </h1>

                <p
                  className="text-fg/70 max-w-[650px]"
                  style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
                >
                  Explore our range of reliable office phones, designed to keep your team connected and your business
                  conversations flowing. Choose the phone that fits your team and get ready to make every call count.
                </p>
              </div>
            </section>

            {/* Service location — read-only detail; change it from the landing page */}
            <section className="px-5 pb-8 sm:px-8 lg:px-0 lg:pb-10">
              <ServiceLocation />
            </section>

            {phones.map((phone, index) => (
              <section
                key={phone.id}
                id={phone.id}
                aria-labelledby={`${phone.id}-heading`}
                className={`scroll-mt-[120px] px-5 pb-16 sm:px-8 lg:scroll-mt-[140px] lg:px-0 lg:pb-24 ${
                  index === 0 ? "pt-8 lg:pt-12" : "border-t border-line pt-12 lg:pt-16"
                }`}
              >
                <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-4 lg:mx-0 lg:max-w-none">
                  <h2
                    id={`${phone.id}-heading`}
                    className="max-w-[650px] text-fg"
                    style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(28px, 4.5vw, 52px)", lineHeight: "1.15", letterSpacing: "-0.03em" }}
                  >
                    {phone.service}
                  </h2>
                  <p
                    className="max-w-[650px] text-fg/70"
                    style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
                  >
                    {phone.description}
                  </p>
                </div>

                <div className="mx-auto mt-8 flex w-full max-w-[1528px] flex-col overflow-hidden rounded-xl bg-surface-raised p-3 lg:flex-row lg:mx-0 lg:max-w-none">
                  <div className="relative aspect-[449/270] w-full overflow-hidden rounded-xl bg-surface-raised lg:aspect-auto lg:min-h-[380px] lg:w-[46%]">
                    <Image
                      src={phone.image}
                      alt={phone.service}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 46vw"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-5 p-3 pt-5 sm:p-6 lg:p-8" style={{ fontFamily: "Arial" }}>
                    <div className="flex flex-col gap-3">
                      <span className="text-fg/60" style={{ fontSize: "13px", letterSpacing: "-0.16px" }}>
                        What you get
                      </span>
                      <div
                        className="grid grid-cols-1 gap-x-8 sm:grid-cols-2"
                        style={{ fontSize: "14px", letterSpacing: "-0.28px" }}
                      >
                        {phone.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="flex items-center justify-between gap-4 border-b border-line py-1.5"
                          >
                            <span className="text-fg/60">{spec.label}</span>
                            <span className="text-fg/90">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto flex flex-col gap-4 border-t border-line pt-5">
                      <div className="flex flex-col gap-3">
                        {/* Service Cost - Primary */}
                        <div className="flex items-end justify-between gap-4 pb-3 border-b border-line/50">
                          <div className="flex flex-col gap-1">
                            <span className="text-fg/60" style={{ fontSize: "12px", letterSpacing: "-0.16px", textTransform: "uppercase", fontWeight: "600" }}>
                              Monthly Service
                            </span>
                            <span className="font-bold text-[#FF9C4B]" style={{ fontSize: "20px", letterSpacing: "-0.4px" }}>
                              {phone.monthlyService}
                            </span>
                            <span className="text-fg/50" style={{ fontSize: "11px", letterSpacing: "-0.16px" }}>
                              per line, recurring
                            </span>
                          </div>
                        </div>
                        
                        {/* Device Cost - Optional */}
                        <div className="flex items-end justify-between gap-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-fg/60" style={{ fontSize: "12px", letterSpacing: "-0.16px", textTransform: "uppercase", fontWeight: "600" }}>
                              Device (Optional)
                            </span>
                            <span className="font-bold text-fg" style={{ fontSize: "20px", letterSpacing: "-0.4px" }}>
                              {phone.deviceCost}
                            </span>
                            <span className="text-fg/50" style={{ fontSize: "11px", letterSpacing: "-0.16px" }}>
                              one-time purchase • skip to use your own device
                            </span>
                          </div>
                        </div>
                      </div>

                      <Link
                        href={`/devices/configure?model=${phone.model}`}
                        className="flex h-[45px] w-full items-center justify-center rounded-[7px] bg-[#FF9C4B] font-semibold text-white transition-colors hover:bg-fg hover:text-surface"
                        style={{ fontSize: "18px", letterSpacing: "-0.54px" }}
                      >
                        Select {phone.service}
                      </Link>
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>

          <aside className="hidden lg:flex flex-col gap-6 lg:w-[2/5]">
            <OrderSidebar deposit={phones[0].deviceCost} />
          </aside>
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
