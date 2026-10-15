import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import CTASection from "@/components/landing/cta-section";
import { blogPosts } from "@/lib/blog-posts";

export const metadata = {
  title: "Blog — GramVoice Deskphone",
  description:
    "Ideas, tips, and insights to help you connect with customers and make every business call count.",
};

export default function BlogsPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-black font-sans">
      <SiteHeader />

      {/* Hero */}
      <section className="relative w-full overflow-hidden border-b border-white/10">
        <div className="absolute inset-x-0 top-0 h-[420px] sm:h-[520px] lg:h-[637px]">
          <Image src="/devices-hero-bg.png" alt="" fill priority className="object-cover" />
        </div>

        <div className="relative mx-auto flex w-full max-w-[748px] flex-col items-center gap-4 px-5 pb-16 pt-32 text-center sm:px-8 sm:pt-40 lg:pb-24 lg:pt-[243px]">
          <span
            className="inline-flex items-center gap-[10px] rounded-[7px] border border-white/10 bg-[#0D0D10] px-4 py-2 text-white"
            style={{ fontFamily: "Arial", fontSize: "16px", letterSpacing: "-0.16px" }}
          >
            <span className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#FF9C4B]" />
            Recent blog updates
          </span>

          <h1
            className="text-white"
            style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(32px, 6vw, 62px)", lineHeight: 1.12, letterSpacing: "-0.03em" }}
          >
            Explore our most recent blog posts
          </h1>

          <p
            className="max-w-[676px] text-white/70"
            style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
          >
            Get fresh ideas, handy tips, and fun insights to help you connect with customers, make every call
            count, and take your business communication to the next level with GramVoice Deskphone!
          </p>
        </div>
      </section>

      {/* Post grid */}
      <section className="px-5 py-16 sm:px-8 lg:px-[99px] lg:py-24">
        <div className="mx-auto grid w-full max-w-[1530px] grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-[51px] lg:gap-y-[100px]">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blogs/${post.slug}`} className="group flex flex-col gap-4">
              <div className="overflow-hidden rounded-[12px] bg-[#0d0d10] p-3">
                <div className="relative aspect-[449/314] w-full overflow-hidden rounded-[12px]">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 449px"
                  />
                </div>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-[100px] bg-[#0c0c0f] px-4 py-1.5">
                <Calendar className="h-4 w-4 text-white/60" />
                <span
                  className="text-white/60"
                  style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "24px", letterSpacing: "-0.28px" }}
                >
                  {post.date}
                </span>
              </div>

              <h2
                className="text-white transition-colors group-hover:text-[#FF9C4B]"
                style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "20px", lineHeight: "30px", letterSpacing: "-0.4px" }}
              >
                {post.title}
              </h2>
            </Link>
          ))}
        </div>
      </section>

      <CTASection />
      <SiteFooter />
    </main>
  );
}
