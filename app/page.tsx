"use client";

import Link from "next/link";
import FAQSection from "@/components/faq-section";
import HeroSection from "@/components/landing/hero-section";
import OverviewSection from "@/components/landing/overview-section";
import StepsSection from "@/components/landing/steps-section";
import TestimonialsSection from "@/components/landing/testimonials-section";
import PricingCtaSection from "@/components/landing/pricing-cta-section";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import CTASection from "@/components/landing/cta-section";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { useQuery } from "@tanstack/react-query";
import PostCard from "@/components/blog/post-card";
import { Underline } from "@/components/ui/toon";
import { api } from "@/lib/api";
import { useTheme } from "@/lib/theme";
import { useRates } from "@/lib/use-rates";
import type { BlogCard } from "@/lib/blog-api";

export default function LandingPage() {
  const { resolved: heroSurface } = useTheme();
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
      <SiteHeader />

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
      <FAQSection />

      {/* Blog Section */}
      {recentPosts.length > 0 && (
        <section className="border-t-2 border-line bg-surface py-16 lg:py-24" id="blogs">
          <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-10 px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[630px]">
                <h2
                  className="toon-title"
                  style={{ fontSize: "clamp(30px, 4vw, 50px)", lineHeight: "1.06" }}>
                  Recent blog <Underline>updates</Underline>
                </h2>
                <p className="mt-5 text-base font-medium leading-relaxed text-fg-muted">
                  Discover how GramVoice Deskphone helps businesses simplify
                  communication, manage customer calls, and create a more
                  professional calling experience.
                </p>
              </div>

              <Link href="/blogs" className="toon-btn toon-btn-plain">
                See All Blogs
              </Link>
            </div>

            <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {recentPosts.map((post, idx) => (
                <ScrollReveal key={post.slug} variant="rise" delay={idx * 90}>
                  <PostCard post={post} as="h3" />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />

      {/* Footer */}
      <SiteFooter />
    </main>
  );
}
