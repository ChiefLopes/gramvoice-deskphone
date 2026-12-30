import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CreditCard, Hash, Phone, Truck } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import ServiceLocation from "@/components/devices/service-location";
import ScrollToOfferings from "@/components/devices/scroll-to-offerings";
import MonthlyFee from "@/components/monthly-fee";
import CartoonDeskphone from "@/components/illustrations/cartoon-deskphone";
import { Sticker, Underline } from "@/components/ui/toon";
import { DELIVERY_FEE, DEVICES, ESTIMATED_TAX, formatNaira } from "@/lib/device-order";

export const metadata = {
  title: "Office Phones — GramVoice Deskphone",
};

const phones = [
  {
    // Section ids are the targets of /devices?scroll=… links.
    id: "fixed",
    device: DEVICES.standard,
    kind: "For the desk",
    description:
      "A dedicated deskphone that stays on the same extension all day. Built for reception, support desks, and private offices.",
    ground: "bg-[#0C513F]",
    imageClass: "h-[88%] w-[88%]",
    specs: [
      { label: "Display", value: '4.3" color touch' },
      { label: "Lines", value: "8 SIP lines" },
      { label: "Power", value: "PoE / USB-C" },
      { label: "Audio", value: "Wideband HD" },
      { label: "Footprint", value: "260 × 210 mm" },
    ],
  },
  {
    id: "mobile",
    device: DEVICES.compact,
    kind: "For the move",
    description:
      "A portable office phone that goes wherever the work is: vehicles, site visits, and client meetings.",
    ground: "bg-[#26172E]",
    imageClass: "h-[86%] w-[70%]",
    specs: [
      { label: "Display", value: '2.4" monochrome' },
      { label: "Lines", value: "2 SIP lines" },
      { label: "Power", value: "PoE / USB-C" },
      { label: "Audio", value: "HD narrowband" },
      { label: "Footprint", value: "160 × 140 mm" },
    ],
  },
];

const steps = [
  { icon: Phone, title: "Pick a phone", body: "Choose the model and how many you need." },
  { icon: Hash, title: "Choose your number", body: "Select from the Nigerian numbers available now." },
  { icon: CreditCard, title: "Check out", body: "Confirm your delivery address and pay online." },
  { icon: Truck, title: "Track delivery", body: "Follow the order until it reaches your office." },
];

export default function DevicesPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
      <Suspense fallback={null}>
        <ScrollToOfferings />
      </Suspense>

      <SiteHeader />

      <section
        className="border-b-2 bg-surface-raised px-5 pb-12 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pb-14 lg:pt-40"
        style={{ borderColor: "var(--toon-edge)" }}
      >
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Sticker className="mb-5">Gramvoice devices</Sticker>
            <h1
              className="toon-title max-w-[16ch] text-balance"
              style={{ fontSize: "clamp(36px, 4.8vw, 62px)", lineHeight: 1.05, letterSpacing: "-0.035em" }}
            >
              Find the right office phone for your <Underline>business</Underline>
            </h1>
            <p className="mt-6 max-w-[50ch] text-base font-medium leading-relaxed text-fg-muted sm:text-lg">
              Two phones, one for the desk and one for the move. Both arrive ready to use with your GramVoice number.
            </p>
            <div className="mt-8 max-w-[520px]">
              {/* Read-only here; the address is entered on the landing page. */}
              <ServiceLocation />
            </div>
          </div>
          <CartoonDeskphone className="mx-auto hidden max-w-[380px] lg:col-span-5 lg:block" />
        </div>
      </section>

      <section aria-label="Phones" className="px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {phones.map(({ id, device, kind, description, ground, imageClass, specs }) => (
            <article
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="toon-card flex scroll-mt-28 flex-col overflow-hidden rounded-[32px] shadow-[0_10px_0_var(--toon-shade)]"
            >
              <div
                className={`relative flex h-[280px] items-center justify-center overflow-hidden border-b-2 sm:h-[360px] ${ground}`}
                style={{ borderColor: "var(--toon-edge)" }}
              >
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 aspect-square h-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FAF6F3]/10"
                />
                <Sticker tone="orange" className="absolute left-5 top-5 z-10">
                  {kind}
                </Sticker>
                <div className={`relative ${imageClass}`}>
                  <Image
                    src={device.image}
                    alt={device.name}
                    fill
                    priority={id === "fixed"}
                    sizes="(max-width: 1023px) 90vw, 560px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h2
                  id={`${id}-heading`}
                  className="toon-title"
                  style={{ fontSize: "clamp(26px, 2.6vw, 34px)", lineHeight: 1.1 }}
                >
                  {device.name}
                </h2>
                <p className="mt-3 max-w-[48ch] text-base font-medium leading-relaxed text-fg-muted">
                  {description}
                </p>

                <dl className="mt-6 flex-1 divide-y divide-line border-y border-line">
                  {specs.map((spec) => (
                    <div key={spec.label} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                      <dt className="font-medium text-fg-muted">{spec.label}</dt>
                      <dd className="text-right font-bold text-fg">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
                  <div>
                    <p className="text-sm font-bold text-fg-muted">Phone, paid once</p>
                    <p className="toon-title mt-0.5 text-[34px] leading-none">{formatNaira(device.deviceCost)}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-sm font-bold text-fg-muted">Monthly Unlimited</p>
                    <p className="toon-title mt-0.5 text-xl leading-tight">
                      <MonthlyFee />
                      <span className="font-sans text-sm font-bold tracking-normal text-fg-muted"> per line</span>
                    </p>
                  </div>
                </div>

                <Link href={`/devices/configure?model=${device.id}`} className="toon-btn toon-btn-primary mt-6 h-[52px] w-full text-base">
                  Choose {device.name}
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-[1240px] text-center text-sm font-medium leading-relaxed text-fg-muted">
          Delivery ({formatNaira(DELIVERY_FEE)}) and estimated tax ({formatNaira(ESTIMATED_TAX)}) are added once per
          order at checkout.
        </p>
      </section>

      <section
        aria-labelledby="ordering-heading"
        className="border-y-2 bg-surface-raised px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
        style={{ borderColor: "var(--toon-edge)" }}
      >
        <div className="mx-auto w-full max-w-[1240px]">
          <h2
            id="ordering-heading"
            className="toon-title"
            style={{ fontSize: "clamp(28px, 3.4vw, 42px)", lineHeight: 1.1 }}
          >
            How ordering works
          </h2>
          <ol className="mt-9 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex items-start gap-4 lg:flex-col">
                <span className="toon-icon">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="toon-title text-lg">{title}</h3>
                  <p className="mt-1 max-w-[30ch] text-[15px] font-medium leading-relaxed text-fg-muted">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start justify-between gap-6 rounded-[32px] border-2 border-[#161719] bg-[#FF9C4B] p-7 text-[#161719] shadow-[0_10px_0_#161719] sm:p-10 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-[26px] font-extrabold leading-tight tracking-tight sm:text-[32px]">
              Already have an office phone?
            </h2>
            <p className="mt-2 max-w-[52ch] text-base font-medium leading-relaxed">
              Get a GramVoice number on its own and connect it to any SIP phone, or ask us which setup fits your team.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/register" className="toon-btn toon-btn-forest h-12">
              Get a number
            </Link>
            <Link href="/contact" className="toon-btn h-12 bg-white text-[#161719] hover:bg-[#FAF6F3]">
              Contact us
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
