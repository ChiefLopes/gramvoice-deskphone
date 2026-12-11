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
import PricingCtaSection from "@/components/landing/pricing-cta-section";
import { NavLogo } from "@/components/branding/logo";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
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
      <PricingCtaSection surface={heroSurface} monthlyFeeLabel={monthlyFeeLabel} />

      {/* FAQ Section */}
      <FAQSection surface={heroSurface} />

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

      <CTASection surface={heroSurface} />

      {/* Footer */}
      <SiteFooter surface={heroSurface} />
    </main>
  );
}
