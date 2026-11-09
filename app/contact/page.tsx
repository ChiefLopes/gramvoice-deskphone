import { Mail, PhoneCall } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import FAQSection from "@/components/faq-section";
import { supportFaqs } from "@/lib/faqs";

export const metadata = {
  title: "Contact — GramVoice Deskphone",
  description: "Have a question about our platform? Want to start a project? Drop us a message.",
};

const channels = [
  {
    icon: <Mail className="h-6 w-6 text-white" />,
    title: "Email Support",
    badge: "Email",
    value: "gramvoicedeskphone@gmail.com",
    href: "mailto:gramvoicedeskphone@gmail.com",
    note: "Get help via email. We typically respond within 24 hours.",
  },
  {
    icon: <img src="/icon-twitter-x.svg" alt="" width={20} height={20} />,
    title: "Twitter/X",
    badge: "Social Media",
    value: "@gramvoicedeskphone",
    href: "https://x.com/gramvoicedeskphone",
    note: "Follow us for updates and quick support on Twitter/X.",
  },
  {
    icon: <PhoneCall className="h-6 w-6 text-white" />,
    title: "Customer Service",
    badge: "Phone Number",
    value: "+234 000 000 0000 / +234 111 1111 1111",
    href: "tel:+2340000000000",
    note: "Reach out to our customer support for any urgent issues.",
  },
];

export default function ContactPage() {
  return (
    <main
      // Not yet converted to the theme tokens. Pinned dark so a light device
      // theme cannot give it a white ground while its text is still hard-coded
      // white. Remove this attribute as part of converting the page.
      data-surface="dark"
      className="min-h-screen overflow-x-clip bg-black font-sans">
      <SiteHeader />

      {/* Intro */}
      <section className="px-5 pt-32 sm:px-8 sm:pt-40 lg:pt-[246px]">
        <div className="mx-auto flex w-full max-w-[680px] flex-col items-center gap-6 text-center">
          <h1
            className="font-bold text-white"
            style={{ fontFamily: "Arial", fontSize: "clamp(34px, 6vw, 62px)", lineHeight: "70px", letterSpacing: "-0.03em" }}
          >
            Get In Touch
          </h1>
          <p
            className="text-white/70"
            style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
          >
            Have a question about our platform? Want to start a project? Drop us a message.
          </p>
        </div>
      </section>

      {/* Contact channels */}
      <section className="px-5 pb-8 pt-16 sm:px-8 lg:px-[100px] lg:pb-0 lg:pt-20">
        <div className="mx-auto grid w-full max-w-[1527px] grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-[74px]">
          {channels.map((channel) => (
            <div
              key={channel.title}
              className="flex min-h-[280px] flex-col rounded-[16px] border border-white/[0.08] bg-[rgba(13,13,13,0.4)] p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#121212]">
                {channel.icon}
              </div>

              <div className="mt-4 flex flex-col items-start gap-2.5">
                <span className="text-white" style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "24px" }}>
                  {channel.title}
                </span>
                <span
                  className="rounded-full border-[0.5px] border-[#FF9C4B]/[0.14] bg-[#FF9C4B]/10 px-2.5 py-1 text-[#FF9C4B]"
                  style={{ fontFamily: "Arial", fontSize: "11px", lineHeight: "16px" }}
                >
                  {channel.badge}
                </span>
              </div>

              <a
                href={channel.href}
                className="mt-5 flex min-h-[39px] items-center rounded-[8px] border border-white/[0.08] bg-[rgba(18,18,18,0.5)] px-3 text-white/70 transition-colors hover:border-[#FF9C4B]/40 hover:text-white"
                style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "21px" }}
              >
                {channel.value}
              </a>

              <p
                className="mt-4 text-white/70"
                style={{ fontFamily: "Arial", fontSize: "12px", lineHeight: "19px" }}
              >
                {channel.note}
              </p>
            </div>
          ))}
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
