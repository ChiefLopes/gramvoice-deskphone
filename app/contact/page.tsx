import { Mail, MessageCircle, PhoneCall } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import FAQSection from "@/components/faq-section";
import { supportFaqs } from "@/lib/faqs";

export const metadata = {
  title: "Contact — GramVoice Deskphone",
  description: "Get in touch for queries, assistance and more. We offer unmatched 24x7 customer support.",
};

const channels = [
  {
    icon: <PhoneCall className="h-6 w-6 text-fg" />,
    title: "Phone",
    badge: "Instant support",
    value: "+234 208 591 5215",
    href: "tel:+2342085915215",
    note: "Available 9am – 8pm",
    external: false,
  },
  {
    icon: <MessageCircle className="h-6 w-6 text-fg" />,
    title: "WhatsApp",
    badge: "Quick messaging",
    value: "+1 (825) 360-0386",
    href: "https://wa.me/18253600386",
    note: "Message us on WhatsApp for quick assistance.",
    external: true,
  },
  {
    // Inlined rather than <img src="/icon-twitter-x.svg">: that file is
    // fill="white" and would vanish on a light ground. As currentColor it
    // follows `text-fg` like the lucide icons beside it.
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-fg" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    title: "X (Twitter)",
    badge: "Latest Updates",
    value: "@Gramvoicehq",
    href: "https://x.com/Gramvoicehq",
    note: "Follow us for the latest updates and quick support.",
    external: true,
  },
  {
    icon: <Mail className="h-6 w-6 text-fg" />,
    title: "Email",
    badge: "Efficient communication",
    value: "info@gramvoice.com",
    href: "mailto:info@gramvoice.com",
    note: "Reach out via email for efficient communication.",
    external: false,
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
      <SiteHeader />

      {/* Intro */}
      <section className="px-5 pt-32 sm:px-8 sm:pt-40 lg:pt-[246px]">
        <div className="mx-auto flex w-full max-w-[680px] flex-col items-center gap-6 text-center">
          <h1
            className="font-bold text-fg"
            style={{ fontFamily: "Arial", fontSize: "clamp(34px, 6vw, 62px)", lineHeight: "70px", letterSpacing: "-0.03em" }}
          >
            Get In Touch
          </h1>
          <p
            className="text-fg/70"
            style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
          >
            Get in touch for queries, assistance and more. We offer unmatched 24x7 customer support.
          </p>
        </div>
      </section>

      {/* Contact channels */}
      <section className="px-5 pb-8 pt-16 sm:px-8 lg:px-[100px] lg:pb-0 lg:pt-20">
        <div className="mx-auto grid w-full max-w-[1527px] grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {channels.map((channel) => (
            <div
              key={channel.title}
              className="flex min-h-[280px] flex-col rounded-[16px] border border-line bg-surface-raised/40 p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-surface-raised">
                {channel.icon}
              </div>

              <div className="mt-4 flex flex-col items-start gap-2.5">
                <span className="text-fg" style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "24px" }}>
                  {channel.title}
                </span>
                <span
                  className="rounded-full border-[0.5px] border-[#FF9C4B]/[0.14] bg-[#FF9C4B]/10 px-2.5 py-1 text-accent"
                  style={{ fontFamily: "Arial", fontSize: "11px", lineHeight: "16px" }}
                >
                  {channel.badge}
                </span>
              </div>

              <a
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="mt-5 flex min-h-[39px] items-center rounded-[8px] border border-line bg-surface-elevated/50 px-3 text-fg/70 transition-colors hover:border-[#FF9C4B]/40 hover:text-fg"
                style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "21px" }}
              >
                {channel.value}
              </a>

              <p
                className="mt-4 text-fg/70"
                style={{ fontFamily: "Arial", fontSize: "12px", lineHeight: "19px" }}
              >
                {channel.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pt-16 sm:px-8 lg:px-[100px] lg:pt-20">
        <div className="mx-auto flex w-full max-w-[1527px] flex-col items-center justify-between gap-6 rounded-[16px] border border-line bg-surface-raised/40 px-6 py-10 text-center sm:flex-row sm:px-10 sm:text-left">
          <h2
            className="font-bold text-fg"
            style={{ fontFamily: "Arial", fontSize: "clamp(24px, 3vw, 36px)", lineHeight: "1.2", letterSpacing: "-0.02em" }}
          >
            Global phone numbers at your fingertips.
          </h2>
          <a
            href="https://dashboard.gramvoice.com/auth/register"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-[10px] bg-[#FF9C4B] px-6 py-3 font-semibold text-black transition-opacity hover:opacity-90"
            style={{ fontFamily: "Arial", fontSize: "15px", lineHeight: "22px" }}
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        items={supportFaqs}
        heading="Questions? We're here to assist!"
        headingClassName="text-left"
        containerClassName="mx-auto w-full max-w-[1526px]"
        defaultExpandedIndex={0}
      />

      <SiteFooter />
    </main>
  );
}
