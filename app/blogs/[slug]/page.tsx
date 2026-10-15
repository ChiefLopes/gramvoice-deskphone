import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import { blogPosts, getPostBySlug } from "@/lib/blog-posts";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Article not found — GramVoice Deskphone" };
  return {
    title: `${post.title} — GramVoice Deskphone`,
    description: post.content[0]?.paragraphs[0],
  };
}

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen overflow-x-clip bg-black font-sans">
      <SiteHeader />

      {/* Hero */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[420px] sm:h-[520px] lg:h-[637px]">
          <Image src="/devices-hero-bg.png" alt="" fill priority className="object-cover" />
        </div>

        <div className="relative mx-auto flex w-full max-w-[1000px] flex-col items-center gap-6 px-5 pt-32 text-center sm:px-8 sm:pt-40 lg:pt-[244px]">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/blogs"
              className="flex items-center gap-2 text-white/50 transition-colors hover:text-white"
              style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "20px" }}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>

            <div
              className="flex h-[39px] items-center gap-2 rounded-[7px] border border-white/10 bg-[#0D0D10] px-4 text-white/70"
              style={{ fontFamily: "Arial", fontSize: "16px", letterSpacing: "-0.16px" }}
            >
              <span>{post.date}</span>
              <span className="inline-block h-[7px] w-[7px] rounded-full bg-white/70" />
              <span>{post.readTime}</span>
            </div>
          </div>

          <h1
            className="font-bold text-white"
            style={{ fontFamily: "Arial", fontSize: "clamp(30px, 5.5vw, 62px)", lineHeight: 1.13, letterSpacing: "-0.03em" }}
          >
            {post.title}
          </h1>
        </div>
      </section>

      {/* Hero image */}
      <section className="px-5 pt-10 sm:px-8 lg:px-[100px] lg:pt-16">
        <div className="relative mx-auto aspect-[1528/692] w-full max-w-[1528px] overflow-hidden rounded-[30px] border-[0.5px] border-[#7f7c7c]">
          <Image
            src={post.heroImage ?? post.image}
            alt=""
            fill
            priority
            className="object-cover object-[center_18%]"
            sizes="(max-width: 1024px) 100vw, 1528px"
          />
        </div>
      </section>

      {/* Article body */}
      <article className="px-5 py-16 sm:px-8 lg:px-[100px] lg:py-24">
        <div className="mx-auto flex w-full max-w-[1496px] flex-col gap-[50px]">
          {post.content.map((section, i) => (
            <section key={section.heading ?? `intro-${i}`} className="flex flex-col gap-[19px]">
              {section.heading && (
                <h2
                  className="font-bold text-white"
                  style={{ fontFamily: "Arial", fontSize: "clamp(24px, 3vw, 30px)", lineHeight: "35px", letterSpacing: "-1px" }}
                >
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-white/70"
                  style={{ fontFamily: "Arial", fontSize: "18px", lineHeight: "32px", letterSpacing: "-0.16px" }}
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}
