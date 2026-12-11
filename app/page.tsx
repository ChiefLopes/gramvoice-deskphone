"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import FAQSection from "@/components/faq-section";
import HeroSection, {
  type HeroSurface,
} from "@/components/landing/hero-section";
import OverviewSection from "@/components/landing/overview-section";
import StepsSection from "@/components/landing/steps-section";
import TestimonialsSection from "@/components/landing/testimonials-section";
import { NavLogo } from "@/components/branding/logo";
import SiteHeader from "@/components/landing/site-header";
import CTASection from "@/components/landing/cta-section";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useRates } from "@/lib/use-rates";
import type { BlogCard } from "@/lib/blog-api";

const formatPostDate = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("en-NG", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";
import { Calendar } from "lucide-react";

/**
 * A small floating label with a cursor arrow beside it (the "Incoming / Outgoing / Missed"
 * decoration around the pricing heading). Purely decorative. Offsets are in `em` of the
 * heading's font size, so the arrangement scales with the heading at any width.
 */
function FloatTag({
  label,
  left,
  top,
  tone,
  arrow,
  duration,
  delay,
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
  const bg = {
    orange: "bg-[#FF9C4B] text-white",
    cream: "bg-[#FFE2C6] text-[#161719]",
    peach: "bg-[#FFC48F] text-[#161719]",
  }[tone];
  return (
    <span
      aria-hidden="true"
      className="gv-float pointer-events-none absolute hidden lg:block"
      style={{
        left,
        top,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      }}>
      <svg
        viewBox="0 0 16 16"
        className={`absolute h-[0.45em] w-[0.45em] ${arrow === "up-right" ? "-top-[0.42em] right-[0.1em] -scale-x-100" : "-left-[0.3em] -top-[0.42em]"}`}>
        <path
          d="M1.5 1.5 L14 6.5 L8.6 8.8 L6.4 14 Z"
          fill="#FF9C4B"
          stroke="#FF9C4B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`block whitespace-nowrap rounded-full px-[0.9em] py-[0.38em] font-semibold ${bg}`}
        style={{
          fontFamily: "Arial",
          fontSize: "max(11px, 0.27em)",
          lineHeight: 1,
        }}>
        {label}
      </span>
    </span>
  );
}

export default function LandingPage() {
  const [heroSurface, setHeroSurface] = useState<HeroSurface>("light");
  const { monthlyFeeLabel } = useRates();
  const posts = useQuery({
    queryKey: ["home-blog"],
    queryFn: () => api.get<{ posts: BlogCard[] }>("/api/blog?limit=3"),
    staleTime: 60_000,
  });
  const recentPosts = posts.data?.posts ?? [];

  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
      {/* Nav */}
      <SiteHeader
        onDark={heroSurface === "dark"}
        surface={heroSurface}
        onSurfaceChange={setHeroSurface}
        sticky
      />

      {/* Hero */}
      <HeroSection surface={heroSurface} />

      {/* Business calling, made simple + How it works */}
      <OverviewSection surface={heroSurface} />

      {/* 4-Step Interactive Onboarding */}
      <StepsSection surface={heroSurface} monthlyFeeLabel={monthlyFeeLabel} />

      {/* Testimonials + Animated Counters */}
      <TestimonialsSection surface={heroSurface} />

      {/* Pricing CTA Section */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1728px] px-5 sm:px-8 lg:px-[100px]">
          {/* No bottom padding on purpose: the dashboard image runs off the card's bottom edge. */}
          {/* Dark in both themes: same bleeding dashboard image, plus the
              cream/peach FloatTags need a dark ground to read against. */}
          <ScrollReveal
            variant="scale"
            className="mx-auto w-full max-w-[1528px]">
            <div
              data-surface="dark"
              className="mx-auto flex w-full max-w-[1528px] flex-col items-center gap-10 overflow-hidden rounded-[24px] bg-surface-raised px-6 pt-12 sm:px-10 lg:gap-0 lg:pt-[100px]">
              {/* Text Content — sized in em (54px at full width) so the floating labels scale with it */}
              <div
                className="relative mx-auto w-full max-w-[12.8em]"
                style={{ fontSize: "clamp(28px, 3.54vw, 54px)" }}>
                <h2
                  className="text-center text-fg"
                  style={{
                    fontFamily: "Arial",
                    fontWeight: 400,
                    fontSize: "1em",
                    lineHeight: "1",
                    letterSpacing: "-0.03em",
                  }}>
                  Get a Business deskphone for as low as{" "}
                  <span className="text-accent">{monthlyFeeLabel}</span>/month
                </h2>
                <FloatTag
                  label="Incoming"
                  left="-1.95em"
                  top="0.28em"
                  tone="orange"
                  arrow="up-right"
                  duration={5}
                  delay={0}
                />
                <FloatTag
                  label="Outgoing"
                  left="13em"
                  top="1.95em"
                  tone="cream"
                  arrow="up-left"
                  duration={6}
                  delay={-2}
                />
                <FloatTag
                  label="Missed"
                  left="5.7em"
                  top="2.7em"
                  tone="peach"
                  arrow="up-left"
                  duration={5.5}
                  delay={-1}
                />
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
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Blog Section */}
      {recentPosts.length > 0 && (
        <section className="bg-surface py-16 lg:py-24" id="blogs">
          <div className="mx-auto flex w-full max-w-[1728px] flex-col gap-8 px-5 sm:px-8 lg:gap-[50px] lg:px-[99px]">
            {/* Header with Title and Button */}
            <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-[630px]">
                <h2
                  className="text-fg"
                  style={{
                    fontFamily: "Arial",
                    fontWeight: 400,
                    fontSize: "clamp(28px, 4.5vw, 52px)",
                    lineHeight: "1.15",
                    letterSpacing: "-0.03em",
                  }}>
                  Recent blog updates
                </h2>
                <p
                  className="mt-3 text-fg/70"
                  style={{
                    fontFamily: "Arial",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "24px",
                    letterSpacing: "-0.16px",
                  }}>
                  Discover how GramVoice Deskphone helps businesses simplify
                  communication, manage customer calls, and create a more
                  professional calling experience.
                </p>
              </div>

              <Link href="/blogs" className="w-full sm:w-auto">
                <button
                  className="h-[58px] w-full rounded-[100px] bg-fg font-semibold text-surface transition-all hover:bg-[#FF9C4B] hover:text-white sm:w-[226px]"
                  style={{ fontFamily: "Arial", fontSize: "16px" }}>
                  See All Blogs
                </button>
              </Link>
            </div>

            {/* Blog Posts Grid */}
            <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[51px]">
              {recentPosts.map((post, idx) => (
                <ScrollReveal key={post.slug} variant="rise" delay={idx * 90}>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="group flex flex-col gap-4">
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
                        <div className="absolute inset-0 bg-surface-sunken" />
                      )}
                    </div>
                    <div className="inline-flex w-fit items-center gap-1 rounded-[100px] bg-surface-sunken px-4 py-2">
                      <Calendar className="h-3 w-3 text-fg/70" />
                      <span
                        className="text-sm text-fg/70"
                        style={{ fontFamily: "Arial", fontSize: "12px" }}>
                        {formatPostDate(post.published_at)}
                      </span>
                    </div>
                    <h3
                      className="text-fg transition-colors group-hover:text-accent"
                      style={{
                        fontFamily: "Arial",
                        fontWeight: 400,
                        fontSize: "20px",
                        lineHeight: "1.5",
                        letterSpacing: "-0.4px",
                      }}>
                      {post.title}
                    </h3>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />

      {/* Footer */}
      <footer className="border-t border-line bg-surface py-16">
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-12 px-5 sm:px-8 lg:flex-row lg:justify-between lg:gap-8 lg:px-0">
          {/* Left Side - Contact Info */}
          <div className="flex w-full max-w-[314px] flex-col gap-5">
            <NavLogo
              width={118}
              height={34}
              className="h-[34px] w-auto object-contain"
            />

            <p
              className="text-fg/70"
              style={{
                fontFamily: "Arial",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "24px",
                letterSpacing: "-0.16px",
              }}>
              Your business deserves its own phone line.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-fg/70 transition-colors hover:text-accent">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-fg/70 transition-colors hover:text-accent">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-fg/70 transition-colors hover:text-accent">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-fg/70 transition-colors hover:text-accent">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>

            <p
              className="text-fg/50"
              style={{
                fontFamily: "Arial",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "24px",
                letterSpacing: "-0.16px",
              }}>
              © 2026 GramVoice Deskphone. All rights reserved.
            </p>
          </div>

          {/* Right Side - Quick Links */}
          <div className="flex w-full flex-col flex-wrap gap-10 sm:flex-row sm:gap-[70px] lg:w-auto lg:gap-[139px]">
            <div className="flex flex-col gap-4">
              <h3
                className="text-fg font-semibold"
                style={{
                  fontFamily: "Arial",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "24px",
                  letterSpacing: "-0.16px",
                }}>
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
                  className="text-fg/70 transition-colors hover:text-accent"
                  style={{
                    fontFamily: "Arial",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "24px",
                    letterSpacing: "-0.16px",
                  }}>
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h3
                className="text-fg font-semibold"
                style={{
                  fontFamily: "Arial",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "24px",
                  letterSpacing: "-0.16px",
                }}>
                Legal
              </h3>
              <Link
                href="/terms"
                className="text-fg/70 transition-colors hover:text-accent"
                style={{
                  fontFamily: "Arial",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "24px",
                  letterSpacing: "-0.16px",
                }}>
                Terms & Condition
              </Link>
              <Link
                href="/privacy"
                className="text-fg/70 transition-colors hover:text-accent"
                style={{
                  fontFamily: "Arial",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "24px",
                  letterSpacing: "-0.16px",
                }}>
                Privacy Policy
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              <h3
                className="text-fg font-semibold"
                style={{
                  fontFamily: "Arial",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "24px",
                  letterSpacing: "-0.16px",
                }}>
                Our Office
              </h3>
              <p
                className="max-w-[260px] text-fg/70"
                style={{
                  fontFamily: "Arial",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "24px",
                  letterSpacing: "-0.16px",
                }}>
                10b Ikot Abasi street, Uyo, Akwa Ibom State
              </p>
              <div className="mt-2 flex flex-col gap-2">
                <h4
                  className="text-fg font-semibold"
                  style={{
                    fontFamily: "Arial",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "24px",
                    letterSpacing: "-0.16px",
                  }}>
                  Our Phone
                </h4>
                <a
                  href="tel:+2347234569418"
                  className="text-fg/70 transition-colors hover:text-accent"
                  style={{
                    fontFamily: "Arial",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "24px",
                    letterSpacing: "-0.16px",
                  }}>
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
