import { Mail, MessageCircle, PhoneCall } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import { PageHero, Sticker, Underline } from "@/components/ui/toon";
import FAQSection from "@/components/faq-section";
import { supportFaqs } from "@/lib/faqs";

export const metadata = {
  title: "Contact — GramVoice Deskphone",
  description: "Get in touch for queries, assistance and more. We offer unmatched 24x7 customer support.",
};

const channels = [
  {
    icon: <PhoneCall className="h-5 w-5" />,
    title: "Phone",
    badge: "Instant support",
    value: "+234 208 591 5215",
    href: "tel:+2342085915215",
    note: "Available 9am – 8pm",
    external: false,
  },
  {
    icon: <MessageCircle className="h-5 w-5" />,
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
    // follows the text colour like the lucide icons beside it.
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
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
    icon: <Mail className="h-5 w-5" />,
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

      <PageHero
        sticker={<Sticker>24x7 customer support</Sticker>}
        title={
          <>
            Get In <Underline>Touch</Underline>
          </>
        }
        lede="Get in touch for queries, assistance and more. We offer unmatched 24x7 customer support."
      />

      {/* Contact channels */}
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-5 md:grid-cols-2">
          {channels.map((channel) => (
            <a
              key={channel.title}
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              className="toon-card group flex items-start gap-4 p-5 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transform-none sm:gap-5 sm:p-7"
            >
              <span className="toon-icon">{channel.icon}</span>
              <span className="flex min-w-0 flex-1 flex-col items-start">
                <span className="flex flex-wrap items-center gap-2.5">
                  <span className="text-sm font-bold text-fg-muted">{channel.title}</span>
                  <span className="rounded-full bg-[#FF9C4B]/15 px-2.5 py-0.5 text-xs font-bold text-accent">
                    {channel.badge}
                  </span>
                </span>
                <span className="toon-title mt-2 max-w-full break-words text-xl group-hover:text-accent sm:text-2xl">
                  {channel.value}
                </span>
                <span className="mt-2 text-sm font-medium leading-relaxed text-fg-muted">{channel.note}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="mx-auto mt-10 flex w-full max-w-[1400px] flex-col items-start justify-between gap-6 rounded-[28px] border-2 border-[#161719] bg-[#0C513F] p-7 text-white shadow-[0_10px_0_#161719] sm:flex-row sm:items-center sm:p-10">
          <h2
            className="font-display max-w-[20ch] font-extrabold tracking-tight"
            style={{ fontSize: "clamp(26px, 3vw, 38px)", lineHeight: 1.1 }}
          >
            Global phone numbers at your fingertips.
          </h2>
          <a
            href="https://dashboard.gramvoice.com/auth/register"
            target="_blank"
            rel="noopener noreferrer"
            className="toon-btn toon-btn-primary h-12 shrink-0"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        items={supportFaqs}
        heading="Questions? We're here to assist!"
        defaultExpandedIndex={0}
      />

      <SiteFooter />
    </main>
  );
}
