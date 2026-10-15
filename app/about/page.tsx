import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, Headset, LayoutDashboard, PhoneCall } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import FAQSection, { type FaqItem } from "@/components/faq-section";

export const metadata = {
  title: "About — GramVoice Deskphone",
  description:
    "GramVoice Deskphone helps businesses get a Nigerian phone number, connect their calls, and manage everything from one dashboard.",
};

const highlights = [
  {
    icon: PhoneCall,
    title: "Instant Business Calling",
    body: "Get your Nigerian business number and SIP credentials in minutes. Start making and receiving business calls without the hassle of traditional phone setups.",
  },
  {
    icon: LayoutDashboard,
    title: "Everything in One Dashboard",
    body: "Manage your phone number, monitor call logs, check your account balance, and fund your wallet from one simple, easy-to-use dashboard.",
  },
  {
    icon: Globe,
    title: "Built for African Businesses",
    body: "Get connected with Nigerian phone numbers and business-friendly communication tools designed to help you serve customers and grow your business.",
  },
  {
    icon: Headset,
    title: "Deskphone, No Hardware",
    body: "Make and receive calls through compatible SIP devices or softphone apps. Enjoy the convenience of a business phone system without needing a traditional deskphone.",
  },
];

const howItWorks = [
  "Get your Nigerian business phone number and create your account.",
  "Access your SIP credentials and connect your preferred compatible device or softphone app.",
  "Start making and receiving calls while managing your call logs and account balance from your dashboard.",
  "Fund your wallet, keep your business connected, and enjoy a simpler way to handle everyday business communication.",
];

const values = [
  {
    title: "Access",
    body: "Every business deserves a reliable, professional phone line, no matter its size or where it operates.",
  },
  {
    title: "Simplicity",
    body: "Business calling shouldn't be complicated. We make it easier to get connected, manage calls, and stay in control from one dashboard.",
  },
  {
    title: "Growth",
    body: "GramVoice Deskphone helps businesses build stronger customer relationships, handle everyday conversations, and grow without the hassle of traditional phone systems.",
  },
];

const searchKeywords = [
  "Nigerian business phone number",
  "Virtual phone number Nigeria",
  "internet calling for businesses",
  "SIP phone service",
  "business deskphone without hardware",
  "cloud-based phone system",
];

const aboutFaqs: FaqItem[] = [
  {
    question: "What is GramVoice Deskphone?",
    answer:
      "GramVoice Deskphone is a business communication solution that helps you manage calls efficiently, stay connected with customers, and handle your business conversations from one place.",
  },
  {
    question: "How do I get started with GramVoice Deskphone?",
    answer:
      "Choose a Nigerian business number, complete checkout, and your SIP credentials are issued straight away. Connect them to a compatible deskphone or softphone app and you can start taking calls the same day.",
  },
  {
    question: "Can I make and receive calls directly from my browser?",
    answer:
      "Your SIP credentials work with any compatible softphone, including browser-based clients. You can also use a physical deskphone or a mobile softphone app — whichever suits how your team works.",
  },
  {
    question: "Can I track my call history?",
    answer:
      "Yes. Your dashboard keeps a full log of incoming, outgoing, and missed calls, so you can review call activity and keep track of customer conversations.",
  },
  {
    question: "Is GramVoice Deskphone suitable for my business?",
    answer:
      "It works for solo founders, growing teams, and businesses handling high volumes of customer calls. You can start with a single line and add more devices and numbers as your business grows.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-black font-sans">
      <SiteHeader />

      {/* Hero */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[420px] sm:h-[520px] lg:h-[608px]">
          <Image src="/devices-hero-bg.png" alt="" fill priority className="object-cover" />
        </div>

        <div className="relative mx-auto flex w-full max-w-[748px] flex-col items-center gap-4 px-5 pb-10 pt-32 text-center sm:px-8 sm:pt-40 lg:pt-[200px]">
          <span
            className="inline-flex items-center gap-[10px] rounded-[7px] border border-white/10 bg-[#0D0D10] px-4 py-2 text-white"
            style={{ fontFamily: "Arial", fontSize: "16px", letterSpacing: "-0.16px" }}
          >
            <span className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#FF9C4B]" />
            About Gramvoice Deskphones
          </span>

          <h1
            className="text-white"
            style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(32px, 6vw, 62px)", lineHeight: 1.12, letterSpacing: "-0.03em" }}
          >
            Business Calling, Built for Africa and Beyond
          </h1>

          <p
            className="text-white/70"
            style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
          >
            GramVoice Deskphone helps businesses get a Nigerian phone number, connect to their calls, and manage
            everything from one simple dashboard. Get your SIP credentials in minutes, use your preferred
            deskphone or softphone app, and keep your business connected without the hassle of traditional phone
            systems.
          </p>
        </div>
      </section>

      {/* Highlights strip */}
      <section className="px-5 pb-16 sm:px-8 lg:px-[97px] lg:pb-24">
        <div className="mx-auto grid w-full max-w-[1533px] grid-cols-1 overflow-hidden rounded-[4px] sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, i) => (
            <div
              key={item.title}
              className={[
                "flex min-h-[227px] flex-col gap-4 bg-[#0d0d10] p-8",
                // Orange accent under the first card, per the design.
                i === 0 ? "border-b-2 border-b-[#FF9C4B]" : "",
                // Row dividers when cards stack (1-up and 2-up).
                i > 0 ? "border-t-[0.5px] border-t-[rgba(71,71,71,0.8)]" : "",
                i === 1 ? "sm:border-t-0" : "",
                "lg:border-t-0",
                // Column dividers.
                i % 2 === 1 ? "sm:border-l-[0.5px] sm:border-l-[rgba(71,71,71,0.8)]" : "",
                i > 0 ? "lg:border-l-[0.5px] lg:border-l-[rgba(71,71,71,0.8)]" : "",
              ].join(" ")}
            >
              <item.icon className="h-5 w-5 text-[#FF9C4B]" />
              <h2
                className="font-bold text-white"
                style={{ fontFamily: "Arial", fontSize: "23px", lineHeight: "36px", letterSpacing: "-1px" }}
              >
                {item.title}
              </h2>
              <p
                className="text-white/70"
                style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "23px", letterSpacing: "-0.16px" }}
              >
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="px-5 pb-16 sm:px-8 lg:px-[97px] lg:pb-24">
        <div className="mx-auto flex w-full max-w-[1533px] flex-col gap-10 lg:flex-row lg:gap-12">
          <div className="flex w-full flex-col gap-4 lg:max-w-[554px]">
            <p
              className="font-bold uppercase text-white/70"
              style={{ fontFamily: "Arial", fontSize: "12px", lineHeight: "16px", letterSpacing: "-0.2px" }}
            >
              How it works
            </p>
            <h2
              className="max-w-[466px] text-white"
              style={{ fontFamily: "Arial", fontSize: "clamp(26px, 3.5vw, 36px)", lineHeight: "1.15" }}
            >
              From setup to your first business call
            </h2>
            <p
              className="text-white/70"
              style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "28px", letterSpacing: "-0.5px" }}
            >
              GramVoice Deskphone makes getting your business line simple. Get your Nigerian phone number, set up
              your calling credentials, and start connecting with customers without the stress of traditional
              phone systems. Whether you're a solo founder, a growing business, or a team handling customer
              calls, getting connected is easier than ever.
            </p>
          </div>

          <div className="flex w-full flex-col rounded-[4px] bg-[#0d0d10] lg:max-w-[931px]">
            {howItWorks.map((step, i) => (
              <div
                key={step}
                className={`flex items-start gap-4 px-6 py-5 ${
                  i < howItWorks.length - 1 ? "border-b-[0.5px] border-[rgba(71,71,71,0.8)]" : ""
                }`}
              >
                <span
                  className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[4px] bg-[#161719] font-bold text-[#FF9C4B]"
                  style={{ fontFamily: "Arial", fontSize: "12px" }}
                >
                  {i + 1}
                </span>
                <p
                  className="text-white/70"
                  style={{ fontFamily: "Arial", fontSize: "15px", lineHeight: "25px", letterSpacing: "-0.3px" }}
                >
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="bg-[#0c0c0f] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10">
          <div className="mx-auto flex max-w-[768px] flex-col items-center gap-4 text-center">
            <p
              className="uppercase text-[#FF9C4B]"
              style={{ fontFamily: "Arial", fontSize: "12px", lineHeight: "16px", letterSpacing: "0.5px" }}
            >
              Vision
            </p>
            <h2
              className="max-w-[608px] text-white"
              style={{ fontFamily: "Arial", fontSize: "clamp(26px, 3.5vw, 36px)", lineHeight: "1.15" }}
            >
              Make better business communication accessible to everyone
            </h2>
            <p
              className="max-w-[673px] text-white/70"
              style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.3px" }}
            >
              GramVoice Deskphone exists to help businesses in Nigeria and beyond communicate with confidence.
              From small businesses finding their voice to growing teams serving more customers, we're making
              business calling simpler to set up, easier to manage, and ready to grow with you.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden md:grid-cols-3">
            {values.map((value, i) => (
              <div
                key={value.title}
                className={`flex min-h-[160px] flex-col gap-3 bg-[#0d0d0d] p-8 ${
                  i < values.length - 1 ? "border-b border-white/[0.16] md:border-b-0 md:border-r" : ""
                }`}
              >
                <h3
                  className="font-bold text-white"
                  style={{ fontFamily: "Arial", fontSize: "24px", lineHeight: "36px", letterSpacing: "-0.3px" }}
                >
                  {value.title}
                </h3>
                <p
                  className="text-white/70"
                  style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "23px", letterSpacing: "-0.5px" }}
                >
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for search */}
      <section className="px-5 py-16 sm:px-8 lg:px-[100px] lg:py-24">
        <div className="mx-auto flex w-full max-w-[1529px] flex-col gap-10 rounded-[4px] bg-[#0d0d10] p-8 lg:flex-row lg:items-center lg:justify-between lg:p-[60px]">
          <div className="flex w-full flex-col gap-4 lg:max-w-[829px]">
            <p
              className="uppercase text-[#FF9C4B]"
              style={{ fontFamily: "Arial", fontSize: "12px", lineHeight: "16px", letterSpacing: "1px" }}
            >
              Built for search, built for builders
            </p>
            <h2
              className="max-w-[672px] text-white"
              style={{ fontFamily: "Arial", fontSize: "clamp(24px, 3vw, 30px)", lineHeight: "36px" }}
            >
              Find GramVoice when you're looking for a smarter way to handle business calls
            </h2>
            <p
              className="text-white/70"
              style={{ fontFamily: "Arial", fontSize: "15px", lineHeight: "26px" }}
            >
              Whether you're searching for a Nigerian virtual phone number, a business deskphone without
              hardware, SIP credentials, or an easier way to manage customer calls, GramVoice Deskphone helps you
              get connected in minutes. It's a simpler way for Nigerian businesses and growing teams to make and
              receive calls, manage call activity, and stay connected with customers.
            </p>
          </div>

          <div className="flex w-full flex-wrap gap-2 lg:max-w-[518px]">
            {searchKeywords.map((keyword) => (
              <span
                key={keyword}
                className="flex h-[36px] items-center justify-center rounded-[4px] border-[0.5px] border-white/[0.08] bg-[#0d0d10] px-4 text-center text-white/70"
                style={{ fontFamily: "Arial", fontSize: "12px", lineHeight: "18px" }}
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        items={aboutFaqs}
        heading="Questions? We're here to assist!"
        headingClassName="text-left"
        containerClassName="mx-auto w-full max-w-[1526px]"
        defaultExpandedIndex={0}
      />

      {/* CTA */}
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto flex w-full max-w-[791px] flex-col items-center gap-10 text-center">
          <div className="flex flex-col items-center gap-4">
            <h2
              className="text-white"
              style={{ fontFamily: "Arial", fontSize: "clamp(30px, 5vw, 56px)", lineHeight: "1.15", letterSpacing: "-0.03em" }}
            >
              Ready for your business phone line?
            </h2>
            <p
              className="max-w-[648px] text-white/70"
              style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
            >
              Get your Nigerian number and SIP credentials in minutes, with no hardware required. Set up your
              business phone system effortlessly and start making and receiving calls from anywhere.
            </p>
          </div>

          <Link
            href="/devices"
            className="group flex h-[58px] w-full items-center justify-center gap-2 rounded-[7px] bg-[#FF9C4B] text-white transition-colors hover:bg-white hover:text-black sm:w-[233px]"
            style={{ fontFamily: "Arial", fontSize: "18px", letterSpacing: "-0.54px" }}
          >
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            Get Started Now
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
