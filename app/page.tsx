"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import FAQSection from "@/components/faq-section";
import SiteHeader from "@/components/landing/site-header";
import CTASection from "@/components/landing/cta-section";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useRates } from "@/lib/use-rates";
import type { BlogCard } from "@/lib/blog-api";

const formatPostDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-NG", { month: "short", day: "numeric", year: "numeric" }) : "";
import {
  Phone,
  CreditCard,
  Settings,
  Calendar,
  MapPin,
} from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "Choose your number",
    body: "Browse available Nigerian DID numbers and pick one that fits your business.",
  },
  {
    icon: CreditCard,
    title: "Complete payment",
    body: "Simple checkout — your SIP account is created instantly after payment.",
  },
  {
    icon: Settings,
    title: "Configure & connect",
    body: "Get your SIP credentials and instructions. Works with any deskphone or softphone app.",
  },
];

const walkthrough = [
  {
    step: "Step 1",
    title: "Choose your number",
    body: "Browse available Nigerian DID numbers and pick one that fits your business.",
  },
  {
    step: "Step 2",
    title: "Complete payment",
    body: "Simple checkout — your SIP account is created instantly after payment.",
  },
  {
    step: "Step 3",
    title: "Configure & connect",
    body: "Get your SIP credentials and setup instructions. Works with any deskphone or softphone app.",
  },
  {
    step: "Step 4",
    title: "Start making calls",
    body: "Connect your device and start making and receiving business calls with your new number.",
  },
];

const perks = [
  "Nigerian business numbers",
  "Instant SIP credentials",
  "Works with any SIP device",
  "Dashboard & call logs",
];

/**
 * A small floating label with a cursor arrow beside it (the "Incoming / Outgoing / Missed"
 * decoration around the pricing heading). Purely decorative. Offsets are in `em` of the
 * heading's font size, so the arrangement scales with the heading at any width.
 */
function FloatTag({
  label, left, top, tone, arrow, duration, delay,
}: {
  label: string;
  left: string;
  top: string;
  tone: "orange" | "cream" | "peach";
  /** Which way the cursor tip points. */
  arrow: "up-left" | "up-right";
  duration: number;
  delay: number;
}) {
  const bg = { orange: "bg-[#FF9C4B] text-white", cream: "bg-[#FFE2C6] text-[#161719]", peach: "bg-[#FFC48F] text-[#161719]" }[tone];
  return (
    <span
      aria-hidden="true"
      className="gv-float pointer-events-none absolute hidden lg:block"
      style={{ left, top, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      <svg
        viewBox="0 0 16 16"
        className={`absolute h-[0.45em] w-[0.45em] ${arrow === "up-right" ? "-top-[0.42em] right-[0.1em] -scale-x-100" : "-left-[0.3em] -top-[0.42em]"}`}
      >
        <path d="M1.5 1.5 L14 6.5 L8.6 8.8 L6.4 14 Z" fill="#FF9C4B" stroke="#FF9C4B" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <span
        className={`block whitespace-nowrap rounded-full px-[0.9em] py-[0.38em] font-semibold ${bg}`}
        style={{ fontFamily: "Arial", fontSize: "max(11px, 0.27em)", lineHeight: 1 }}
      >
        {label}
      </span>
    </span>
  );
}

export default function LandingPage() {
  const router = useRouter();
  const { monthlyFeeLabel } = useRates();
  const posts = useQuery({
    queryKey: ["home-blog"],
    queryFn: () => api.get<{ posts: BlogCard[] }>("/api/blog?limit=3"),
    staleTime: 60_000,
  });
  const recentPosts = posts.data?.posts ?? [];
  const [address, setAddress] = useState("");

  const handleAvailabilitySubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = address.trim() ? `?address=${encodeURIComponent(address.trim())}` : "";
    router.push(`/register${params}`);
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-black font-sans">
      {/* Nav */}
      <SiteHeader />

      {/* Hero */}
      <section className="relative flex h-[100svh] min-h-[640px] w-full items-center pt-28 lg:pt-0">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image src="/heroimg.png" alt="Hero Background" fill priority className="object-cover" />
        </div>

        {/* Content */}
        <div className="relative mx-auto w-full px-5 sm:px-8 lg:px-6">
          <div className="mx-auto max-w-[800px] text-center lg:mt-[260px]">
            {/* Badge */}
            <div className="mb-6 flex justify-center">
              <span
                className="inline-flex items-center text-white font-semibold"
                style={{
                  gap: "10px",
                  borderRadius: "20px",
                  padding: "10px 16px",
                  backgroundColor: "#FFFFFF1A",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  fontFamily: "Arial",
                  fontSize: "clamp(12px, 2.5vw, 14px)",
                }}
              >
                <span
                  className="bg-[#FF9C4B]"
                  style={{ width: "7px", height: "7px", borderRadius: "20px", flexShrink: 0 }}
                />
                <span className="text-center">Instant Activations in Within Minutes.</span>
              </span>
            </div>

            {/* Main Heading */}
            <h1
              className="mx-auto mb-6 text-white"
              style={{
                fontFamily: "Arial",
                fontWeight: 700,
                fontSize: "clamp(32px, 7vw, 72px)",
                lineHeight: "1.1",
                letterSpacing: "-0.03em",
                textAlign: "center",
                maxWidth: "750px",
              }}
            >
              Your Business phone line, ready in minutes
            </h1>

            {/* Paragraph */}
            <p
              className="mx-auto mb-8 text-white/80"
              style={{
                fontFamily: "Arial",
                fontWeight: 400,
                fontSize: "clamp(15px, 2.2vw, 18px)",
                lineHeight: "1.5",
                letterSpacing: "-0.16px",
                textAlign: "center",
                maxWidth: "720px",
              }}
            >
              Buy a Nigerian number, get instant SIP credentials, and start taking calls. Use any deskphone or
              softphone app. Simple dashboard for call logs and status.
            </p>

            {/* Availability search */}
            <form
              onSubmit={handleAvailabilitySubmit}
              className="mx-auto flex w-full max-w-[690px] flex-col items-stretch gap-3 rounded-2xl border-[0.5px] border-white/10 bg-[#0D0D10] p-2 sm:flex-row sm:items-center sm:gap-0 sm:rounded-[20px] sm:p-0"
              style={{ minHeight: "72px" }}
            >
              <div className="flex flex-1 items-center gap-2 px-4 py-2 sm:py-0">
                <MapPin className="h-5 w-5 shrink-0 text-white/50" />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter Business delivery address"
                  className="w-full bg-transparent text-white placeholder-white/50 outline-none"
                  style={{ fontFamily: "Arial", fontSize: "16px", letterSpacing: "-0.16px" }}
                />
              </div>
              <button
                type="submit"
                className="flex shrink-0 items-center justify-center rounded-[10px] bg-[#FF9C4B] font-normal text-white transition-colors hover:bg-white hover:text-black sm:mr-[10px]"
                style={{
                  width: "131px",
                  height: "48px",
                  fontFamily: "Arial",
                  fontSize: "16px",
                  lineHeight: "28px",
                  letterSpacing: "-0.54px",
                }}
              >
                Get Availability
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Business Tagline Section */}
      <section className="bg-black px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto flex w-full max-w-[960px] flex-col items-center gap-5">
          {/* Main Text */}
          <h2
            className="w-full text-center text-white"
            style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "18px", lineHeight: "24px", letterSpacing: "-0.16px" }}
          >
            Business calling, made simple
          </h2>

          {/* Check Items */}
          <div className="flex w-full flex-wrap items-center justify-center gap-x-[17px] gap-y-3">
            {perks.map((perk) => (
              <div key={perk} className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                  <circle cx="10" cy="10" r="9" stroke="#A8A8A8" strokeWidth="1.5" strokeDasharray="4 4" strokeDashoffset="14" />
                  <circle cx="10" cy="10" r="9" stroke="#A8A8A8" strokeWidth="1.5" strokeDasharray="14 14" />
                  <path d="M6 10L9 13L14 8" stroke="#A8A8A8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span
                  style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "15px", lineHeight: "24px", letterSpacing: "-0.16px", color: "#A8A8A8" }}
                >
                  {perk}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-black py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1728px] px-5 sm:px-8 lg:px-[100px]">
          {/* Header Section */}
          <div className="mx-auto mb-10 flex w-full max-w-[706px] flex-col items-center gap-4 lg:mb-14">
            <h2
              className="text-center text-white"
              style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(28px, 4.5vw, 52px)", lineHeight: "1.15", letterSpacing: "-0.03em" }}
            >
              Everything you need for seamless business calls
            </h2>
            <p
              className="text-center text-white"
              style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
            >
              GramVoice Deskphone makes business communication simple with reliable internet calling,
              crystal-clear conversations, and the tools you need to stay connected with your customers and team.
            </p>
          </div>

          {/* Main Card with Image */}
          <div
            className="relative mx-auto flex w-full max-w-[1528px] flex-col overflow-hidden rounded-[24px] bg-[#0D0D10] lg:flex-row lg:items-end"
            style={{ minHeight: "559px" }}
          >
            {/* Text Content */}
            <div className="order-2 flex w-full flex-col gap-6 px-6 py-10 sm:px-10 lg:order-1 lg:w-[416px] lg:gap-[30px] lg:py-0 lg:pb-[70px] lg:pl-[70px] lg:pt-[120px]">
              <div>
                <span
                  className="inline-flex items-center justify-center rounded-[100px] bg-[#FF9C4B] px-[14px] py-1 font-semibold text-white"
                  style={{ fontFamily: "Arial", fontSize: "12px" }}
                >
                  Overview of Interface
                </span>
              </div>
              <h3
                className="text-white"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(26px, 3.5vw, 48px)", lineHeight: "1.1", letterSpacing: "-1px" }}
              >
                Your entire communication overview.
              </h3>
              <p
                className="text-white/80"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
              >
                Get a clear view of your calls, contacts, and communication activity—all in one place. Track your
                progress and manage your business communications effortlessly from your dashboard.
              </p>
            </div>

            {/* Image. Small screens: the whole dashboard, uncropped. Large screens (the design):
                the full dashboard sits at the card's right and deliberately runs off its right and
                bottom edges, clipped by the card — fixed size, left edge at 54.3% of the card, so the crop looks the same at any width. */}
            <div
              className="relative order-1 mx-auto mt-10 aspect-[1728/1112] w-[calc(100%-48px)] overflow-hidden rounded-[18.77px] border-[6px] border-white/5 sm:w-[calc(100%-80px)] lg:absolute lg:left-[54.3%] lg:top-[47px] lg:m-0 lg:w-[867px] lg:border-[10px]"
            >
              <Image
                src="/overview.png"
                alt="Dashboard Overview"
                fill
                sizes="(max-width: 1024px) 100vw, 870px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Smaller Cards Row */}
          <div className="mx-auto mt-6 grid w-full max-w-[1528px] grid-cols-1 gap-3 sm:grid-cols-3 lg:mt-[56px] lg:gap-[10px]">
            {steps.map((s) => (
              <div key={s.title} className="rounded-2xl bg-[#0D0D10] p-7 lg:p-[30px]">
                <div className="flex flex-col gap-4 lg:gap-[18px]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF9C4B] to-[#FF9C4B]/80 text-neutral-950 shadow-glow-sm">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col gap-3 lg:gap-4">
                    <h3
                      className="text-white"
                      style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "22px", lineHeight: "1.4", letterSpacing: "-0.16px" }}
                    >
                      {s.title}
                    </h3>
                    <p
                      className="text-white/70"
                      style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "1.4", letterSpacing: "-0.16px" }}
                    >
                      {s.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="bg-black py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1728px] px-5 sm:px-8 lg:px-[164px]">
          {/* Header */}
          <div className="mx-auto mb-10 flex w-full max-w-[520px] flex-col items-center gap-3 lg:mb-[50px]">
            <h2
              className="mx-auto text-center text-white"
              style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(28px, 4.5vw, 52px)", lineHeight: "1.15", letterSpacing: "-0.03em" }}
            >
              Your Business Number Is Just 4 Steps Away
            </h2>
            <p
              className="mx-auto max-w-[458px] text-center text-white/80"
              style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
            >
              From choosing your Nigerian business number to making your first call, get your SIP account up and
              running in minutes.
            </p>
          </div>

          {/* Steps */}
          <div className="mx-auto flex w-full max-w-[1400px] flex-col divide-y divide-white/10 lg:flex-row lg:items-end lg:divide-y-0">
            {walkthrough.map((item, i) => (
              <div key={item.step} className="flex w-full lg:contents">
                <div
                  className={`flex w-full flex-col gap-3 py-6 lg:w-[332px] lg:gap-0 lg:py-0 ${
                    i === 0 ? "lg:mb-0" : i === 1 ? "lg:mb-[46px]" : i === 2 ? "lg:mb-[112px]" : "lg:mb-[168px]"
                  }`}
                >
                  <div className="flex justify-start lg:mb-4 lg:justify-end">
                    <span
                      className="inline-block rounded-lg bg-[#0D0D10] px-4 py-2 font-semibold text-white"
                      style={{ fontFamily: "Arial", fontSize: "13px" }}
                    >
                      {item.step}
                    </span>
                  </div>
                  <h3
                    className="mb-1 text-white lg:mb-2"
                    style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "24px", lineHeight: "1.2", letterSpacing: "0px" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-white/70"
                    style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "15px", lineHeight: "1.5", letterSpacing: "0px" }}
                  >
                    {item.body}
                  </p>
                </div>
                {i < walkthrough.length - 1 && (
                  <div
                    className="mx-6 hidden shrink-0 lg:block"
                    style={{
                      width: "2px",
                      background: "linear-gradient(180deg, #67676A 0%, rgba(255, 145, 15, 0.5) 100%)",
                      height: i === 0 ? "190px" : i === 1 ? "190px" : "190px",
                      marginBottom: i === 0 ? "0" : i === 1 ? "46px" : "112px",
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-black py-16 lg:py-24">
        <div className="mx-auto flex w-full max-w-[1728px] flex-col gap-10 px-5 sm:px-8 lg:gap-[74px] lg:px-[100px]">
          {/* Main Heading */}
          <h2
            className="mx-auto max-w-[1528px] text-center text-white"
            style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(28px, 4.5vw, 52px)", lineHeight: "1.15", letterSpacing: "-0.03em" }}
          >
            Supported by many
            <br />
            businesses in Nigeria
          </h2>

          {/* Content Layout */}
          <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-6 lg:flex-row lg:gap-[30px]">
            {/* Left Side - Review and Stats */}
            <div className="flex w-full flex-col gap-6 lg:w-[803px] lg:gap-[30px]">
              {/* Review Card */}
              <div
                className="relative flex flex-col gap-10 rounded-[24px] bg-[#0D0D10] px-6 py-10 sm:px-10 lg:min-h-[442px] lg:justify-center"
                style={{ boxShadow: "0px 24px 24px 0px #0000004D", backdropFilter: "blur(14px)" }}
              >
                <p
                  className="text-white"
                  style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(18px, 2.2vw, 24px)", lineHeight: "1.5", letterSpacing: "-0.16px" }}
                >
                  “Since we started using the deskphone, staying connected with our customers has become much
                  easier. The setup was straightforward, call quality has been reliable, and it has helped us
                  handle our business communications more professionally.”
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h4
                      className="text-white"
                      style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "22px", lineHeight: "1.4", letterSpacing: "-0.16px" }}
                    >
                      Emekar Okafor
                    </h4>
                    <p
                      className="text-white/70"
                      style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "14px", lineHeight: "18px", letterSpacing: "-0.28px" }}
                    >
                      CEO, Crestline Ventures · Uyo, Akwa Ibom
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-white/50">CRESTLIN</span>
                </div>
              </div>

              {/* Stats Cards Row */}
              <div className="flex w-full flex-col gap-4 sm:flex-row lg:gap-[30px]">
                {[
                  { badge: "Businesses served", stat: "500+", caption: "Active business accounts" },
                  { badge: "Uptime guarantee", stat: "99.9%", caption: "Reliable service availability" },
                ].map((card) => (
                  <div
                    key={card.badge}
                    className="relative flex w-full flex-col items-center gap-4 rounded-[24px] bg-[#0D0D10] px-6 py-8 lg:min-h-[216px]"
                  >
                    <span
                      className="inline-flex items-center justify-center rounded-[100px] bg-[#FAF6F3] px-[14px] py-[6px] font-semibold text-black"
                      style={{ fontFamily: "Arial", fontSize: "12px" }}
                    >
                      {card.badge}
                    </span>
                    <div className="text-center">
                      <h3
                        className="text-white"
                        style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "44px", lineHeight: "1.15", letterSpacing: "-0.03em" }}
                      >
                        {card.stat}
                      </h3>
                      <p
                        className="text-white/70"
                        style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "14px", lineHeight: "24px", letterSpacing: "-0.28px" }}
                      >
                        {card.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="relative aspect-[695/688] w-full overflow-hidden rounded-[24px] border-[0.5px] border-white/10 lg:w-[695px]">
              <Image src="/fly.png" alt="Communication" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing CTA Section */}
      <section className="bg-black py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1728px] px-5 sm:px-8 lg:px-[100px]">
          {/* No bottom padding on purpose: the dashboard image runs off the card's bottom edge. */}
          <div className="mx-auto flex w-full max-w-[1528px] flex-col items-center gap-10 overflow-hidden rounded-[24px] bg-[#0D0D10] px-6 pt-12 sm:px-10 lg:gap-0 lg:pt-[100px]">
            {/* Text Content — sized in em (54px at full width) so the floating labels scale with it */}
            <div className="relative mx-auto w-full max-w-[12.8em]" style={{ fontSize: "clamp(28px, 3.54vw, 54px)" }}>
              <h2
                className="text-center text-white"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "1em", lineHeight: "1", letterSpacing: "-0.03em" }}
              >
                Get a Business deskphone for as low as <span className="text-[#FF9C4B]">{monthlyFeeLabel}</span>/month
              </h2>
              <FloatTag label="Incoming" left="-1.95em" top="0.28em" tone="orange" arrow="up-right" duration={5} delay={0} />
              <FloatTag label="Outgoing" left="13em" top="1.95em" tone="cream" arrow="up-left" duration={6} delay={-2} />
              <FloatTag label="Missed" left="5.7em" top="2.7em" tone="peach" arrow="up-left" duration={5.5} delay={-1} />
            </div>

            {/* Overview Image: shown from the top; the card's bottom edge cuts it off (no bottom border/radius) */}
            <div className="relative mt-10 aspect-[1269/546] w-full max-w-[1269px] overflow-hidden rounded-t-[18.77px] border-[6px] border-b-0 border-[#16171966] lg:mt-[108px] lg:border-[10px] lg:border-b-0">
              <Image
                src="/overview.png"
                alt="Dashboard Overview"
                fill
                sizes="(max-width: 1280px) 100vw, 1269px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Blog Section */}
      {recentPosts.length > 0 && (
      <section className="bg-black py-16 lg:py-24" id="blogs">
        <div className="mx-auto flex w-full max-w-[1728px] flex-col gap-8 px-5 sm:px-8 lg:gap-[50px] lg:px-[99px]">
          {/* Header with Title and Button */}
          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-[630px]">
              <h2
                className="text-white"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(28px, 4.5vw, 52px)", lineHeight: "1.15", letterSpacing: "-0.03em" }}
              >
                Recent blog updates
              </h2>
              <p
                className="mt-3 text-white/70"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
              >
                Discover how GramVoice Deskphone helps businesses simplify communication, manage customer calls,
                and create a more professional calling experience.
              </p>
            </div>

            <Link href="/blogs" className="w-full sm:w-auto">
              <button
                className="h-[58px] w-full rounded-[100px] bg-white font-semibold text-black transition-all hover:bg-[#FF9C4B] hover:text-white sm:w-[226px]"
                style={{ fontFamily: "Arial", fontSize: "16px" }}
              >
                See All Blogs
              </button>
            </Link>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[51px]">
            {recentPosts.map((post) => (
              <Link key={post.slug} href={`/blogs/${post.slug}`} className="group flex flex-col gap-4">
                <div className="relative aspect-[449/314] w-full overflow-hidden rounded-xl">
                  {post.cover_image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.cover_image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[#161719]" />
                  )}
                </div>
                <div
                  className="inline-flex w-fit items-center gap-1 rounded-[100px] bg-[#0C0C0F] px-4 py-2"
                >
                  <Calendar className="h-3 w-3 text-white/70" />
                  <span className="text-sm text-white/70" style={{ fontFamily: "Arial", fontSize: "12px" }}>
                    {formatPostDate(post.published_at)}
                  </span>
                </div>
                <h3
                  className="text-white transition-colors group-hover:text-[#FF9C4B]"
                  style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "20px", lineHeight: "1.5", letterSpacing: "-0.4px" }}
                >
                  {post.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      )}

      <CTASection />

      {/* Footer */}
      <footer className="border-t border-neutral-800/50 bg-black py-16">
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-12 px-5 sm:px-8 lg:flex-row lg:justify-between lg:gap-8 lg:px-0">
          {/* Left Side - Contact Info */}
          <div className="flex w-full max-w-[314px] flex-col gap-5">
            <Image src="/nav-logo.png" alt="Gramvoice" width={118} height={34} className="h-[34px] w-auto object-contain" />

            <p
              className="text-white/70"
              style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
            >
              Your business deserves its own phone line.
            </p>

            <div className="flex items-center gap-4">
              <a href="#" className="text-white/70 transition-colors hover:text-[#FF9C4B]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="text-white/70 transition-colors hover:text-[#FF9C4B]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                </svg>
              </a>
              <a href="#" className="text-white/70 transition-colors hover:text-[#FF9C4B]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
              <a href="#" className="text-white/70 transition-colors hover:text-[#FF9C4B]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>

            <p
              className="text-white/50"
              style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
            >
              © 2026 GramVoice Deskphone. All rights reserved.
            </p>
          </div>

          {/* Right Side - Quick Links */}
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
                { href: "#features", label: "Features" },
                { href: "/about", label: "About" },
                { href: "#blogs", label: "Blog" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white/70 transition-colors hover:text-[#FF9C4B]"
                  style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h3
                className="text-white font-semibold"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
              >
                Legal
              </h3>
              <Link
                href="/terms"
                className="text-white/70 transition-colors hover:text-[#FF9C4B]"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
              >
                Terms & Condition
              </Link>
              <Link
                href="/privacy"
                className="text-white/70 transition-colors hover:text-[#FF9C4B]"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
              >
                Privacy Policy
              </Link>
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
                10b Ikot Abasi street, Uyo, Akwa Ibom State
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
                  +117 2345 69418
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
