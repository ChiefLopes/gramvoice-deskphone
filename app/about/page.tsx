import { Globe, Headset, LayoutDashboard, PhoneCall, Sparkles } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import CTASection from "@/components/landing/cta-section";
import FAQSection from "@/components/faq-section";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { PageHero, Sticker, Underline } from "@/components/ui/toon";
import { supportFaqs } from "@/lib/faqs";

export const metadata = {
  title: "About — GramVoice Deskphone",
  description:
    "GramVoice Deskphone helps businesses get a Nigerian phone number, connect their calls, and manage everything from one dashboard.",
};

const highlights = [
  {
    icon: PhoneCall,
    title: "Instant Business Calling",
    tone: "bg-[#FF9C4B] text-[#161719] [&_.toon-icon]:bg-white",
    body: "Get your Nigerian business number and SIP credentials in minutes. Start making and receiving business calls without the hassle of traditional phone setups.",
  },
  {
    icon: LayoutDashboard,
    title: "Everything in One Dashboard",
    tone: "bg-[#0C513F] text-white",
    body: "Manage your phone number, monitor call logs, check your account balance, and fund your wallet from one simple, easy-to-use dashboard.",
  },
  {
    icon: Globe,
    title: "Built for African Businesses",
    tone: "bg-[#26172E] text-white",
    body: "Get connected with Nigerian phone numbers and business-friendly communication tools designed to help you serve customers and grow your business.",
  },
  {
    icon: Headset,
    title: "Deskphone, No Hardware",
    tone: "bg-[#FAF6F3] text-[#161719]",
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


export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
      <SiteHeader />

      <PageHero
        sticker={
          <Sticker>
            <Sparkles className="h-3.5 w-3.5 text-[#FF9C4B]" aria-hidden="true" />
            About Gramvoice Deskphones
          </Sticker>
        }
        title={
          <>
            Business Calling, Built for Africa and <Underline>Beyond</Underline>
          </>
        }
        lede="GramVoice Deskphone helps businesses get a Nigerian phone number, connect to their calls, and manage everything from one simple dashboard. Get your SIP credentials in minutes, use your preferred deskphone or softphone app, and keep your business connected without the hassle of traditional phone systems."
      />

      {/* Highlights */}
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {highlights.map((item, i) => (
            // Wide/narrow, then narrow/wide: a brick pattern rather than four equal boxes.
            <ScrollReveal
              key={item.title}
              delay={i * 80}
              className={i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <div className={`flex h-full flex-col gap-4 rounded-[22px] border-2 border-[#161719] p-6 shadow-[0_6px_0_#161719] sm:p-8 ${item.tone}`}>
                <span className="toon-icon">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-2xl font-extrabold tracking-tight">{item.title}</h2>
                <p className="max-w-[56ch] text-base font-medium leading-relaxed opacity-85">{item.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y-2 bg-surface-raised px-5 py-16 sm:px-8 lg:px-12 lg:py-24" style={{ borderColor: "var(--toon-edge)" }}>
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h2 className="toon-title max-w-[16ch]" style={{ fontSize: "clamp(30px, 4vw, 50px)", lineHeight: 1.06 }}>
              From setup to your first business <Underline>call</Underline>
            </h2>
            <p className="mt-6 max-w-[52ch] text-base font-medium leading-relaxed text-fg-muted">
              GramVoice Deskphone makes getting your business line simple. Get your Nigerian phone number, set up
              your calling credentials, and start connecting with customers without the stress of traditional
              phone systems. Whether you&apos;re a solo founder, a growing business, or a team handling customer
              calls, getting connected is easier than ever.
            </p>
          </div>

          <ol className="flex flex-col gap-5 lg:col-span-7">
            {howItWorks.map((step, i) => (
              <li key={step} className="toon-card flex items-start gap-4 p-5 sm:p-6">
                <span className="toon-icon font-display text-lg font-extrabold">{i + 1}</span>
                <p className="pt-1.5 text-base font-medium leading-relaxed text-fg">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Vision */}
      <section className="bg-[#0C513F] px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Sticker tone="orange" className="mb-5">Vision</Sticker>
              <h2 className="font-display max-w-[20ch] font-extrabold tracking-tight" style={{ fontSize: "clamp(30px, 4vw, 50px)", lineHeight: 1.06 }}>
                Make better business communication accessible to everyone
              </h2>
            </div>
            <p className="max-w-[52ch] text-base font-medium leading-relaxed text-white/80">
              GramVoice Deskphone exists to help businesses in Nigeria and beyond communicate with confidence.
              From small businesses finding their voice to growing teams serving more customers, we&apos;re making
              business calling simpler to set up, easier to manage, and ready to grow with you.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-[22px] border-2 border-[#161719] bg-[#FAF6F3] p-6 text-[#161719] shadow-[0_6px_0_#161719] sm:p-7"
              >
                <h3 className="font-display text-2xl font-extrabold tracking-tight">{value.title}</h3>
                <p className="mt-3 text-[15px] font-medium leading-relaxed text-[#161719]/75">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for search */}
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="toon-card mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
          <div className="lg:col-span-7">
            <h2 className="toon-title max-w-[24ch]" style={{ fontSize: "clamp(26px, 3vw, 38px)", lineHeight: 1.1 }}>
              Find GramVoice when you&apos;re looking for a smarter way to handle business calls
            </h2>
            <p className="mt-5 max-w-[62ch] text-base font-medium leading-relaxed text-fg-muted">
              Whether you&apos;re searching for a Nigerian virtual phone number, a business deskphone without
              hardware, SIP credentials, or an easier way to manage customer calls, GramVoice Deskphone helps you
              get connected in minutes. It&apos;s a simpler way for Nigerian businesses and growing teams to make and
              receive calls, manage call activity, and stay connected with customers.
            </p>
          </div>

          <ul className="flex flex-wrap gap-2.5 lg:col-span-5">
            {searchKeywords.map((keyword) => (
              <li
                key={keyword}
                className="rounded-full border-2 border-line-strong bg-surface-raised px-4 py-2 text-sm font-bold text-fg"
              >
                {keyword}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        items={supportFaqs}
        heading="Questions? We're here to assist!"
        defaultExpandedIndex={0}
      />

      <CTASection />
      <SiteFooter />
    </main>
  );
}
