import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import CTASection from "@/components/landing/cta-section";
import { fetchPosts, formatPostDate } from "@/lib/blog-api";

export const metadata = {
  title: "Blog — GramVoice Deskphone",
  description:
    "Ideas, tips, and insights to help you connect with customers and make every business call count.",
};

// Always fresh enough: the data fetches revalidate every minute.
export const revalidate = 60;

export default async function BlogsPage() {
  const blogPosts = await fetchPosts();
  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
      <SiteHeader />

      {/* Hero */}
      <section className="relative w-full overflow-hidden border-b border-line">
        <div className="absolute inset-x-0 top-0 h-[420px] sm:h-[520px] lg:h-[637px]">
          <Image src="/devices-hero-bg.png" alt="" fill priority className="object-cover" />
        </div>

        <div className="relative mx-auto flex w-full max-w-[748px] flex-col items-center gap-4 px-5 pb-16 pt-32 text-center sm:px-8 sm:pt-40 lg:pb-24 lg:pt-[243px]">
          <span
            className="inline-flex items-center gap-[10px] rounded-[7px] border border-line bg-surface-raised px-4 py-2 text-fg"
            style={{ fontFamily: "Arial", fontSize: "16px", letterSpacing: "-0.16px" }}
          >
            <span className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#FF9C4B]" />
            Recent blog updates
          </span>

          <h1
            className="text-fg"
            style={{ fontFamily: "Arial", fontWeight: 400, fontSize: "clamp(32px, 6vw, 62px)", lineHeight: 1.12, letterSpacing: "-0.03em" }}
          >
            Explore our most recent blog posts
          </h1>

          <p
            className="max-w-[676px] text-fg/70"
            style={{ fontFamily: "Arial", fontSize: "16px", lineHeight: "24px", letterSpacing: "-0.16px" }}
          >
            Get fresh ideas, handy tips, and fun insights to help you connect with customers, make every call
            count, and take your business communication to the next level with GramVoice Deskphone!
          </p>
        </div>
      </section>

      {/* Post grid */}
      <section className="px-5 py-16 sm:px-8 lg:px-[99px] lg:py-24">
        {blogPosts.length === 0 && (
          <p className="mx-auto max-w-[600px] text-center text-fg/60" style={{ fontFamily: "Arial", fontSize: "16px" }}>
            No articles yet — check back soon.
          </p>
        )}
        <div className="mx-auto grid w-full max-w-[1530px] grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-[51px] lg:gap-y-[100px]">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blogs/${post.slug}`} className="group flex flex-col gap-4">
              <div className="overflow-hidden rounded-[12px] bg-surface-raised p-3">
                <div className="relative aspect-[449/314] w-full overflow-hidden rounded-[12px]">
                  {post.cover_image ? (
                    // CMS images are plain <img>: they're same-site uploads or editor-supplied URLs,
                    // not known to next/image's allow-list.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.cover_image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-surface-raised" />
                  )}
                </div>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-[100px] bg-surface-sunken px-4 py-1.5">
                <Calendar className="h-4 w-4 text-fg/60" />
                <span
                  className="text-fg/60"
                  style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "24px", letterSpacing: "-0.28px" }}
                >
                  {formatPostDate(post.published_at)}
                </span>
              </div>

              <h2
                className="text-fg transition-colors group-hover:text-accent"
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
