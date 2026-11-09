import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import { fetchPost, formatPostDate } from "@/lib/blog-api";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await fetchPost(params.slug);
  if (!post) return { title: "Article not found — GramVoice Deskphone" };
  return {
    title: `${post.title} — GramVoice Deskphone`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = await fetchPost(params.slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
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
              className="flex items-center gap-2 text-fg/50 transition-colors hover:text-fg"
              style={{ fontFamily: "Arial", fontSize: "14px", lineHeight: "20px" }}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>

            <div
              className="flex h-[39px] items-center gap-2 rounded-[7px] border border-line bg-surface-raised px-4 text-fg/70"
              style={{ fontFamily: "Arial", fontSize: "16px", letterSpacing: "-0.16px" }}
            >
              <span>{formatPostDate(post.published_at)}</span>
              <span className="inline-block h-[7px] w-[7px] rounded-full bg-fg/70" />
              <span>{post.read_minutes} min read</span>
            </div>
          </div>

          <h1
            className="font-bold text-fg"
            style={{ fontFamily: "Arial", fontSize: "clamp(30px, 5.5vw, 62px)", lineHeight: 1.13, letterSpacing: "-0.03em" }}
          >
            {post.title}
          </h1>
        </div>
      </section>

      {/* Hero image */}
      {(post.hero_image || post.cover_image) && (
        <section className="px-5 pt-10 sm:px-8 lg:px-[100px] lg:pt-16">
          <div className="relative mx-auto aspect-[1528/692] w-full max-w-[1528px] overflow-hidden rounded-[30px] border-[0.5px] border-line-strong">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.hero_image || post.cover_image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
            />
          </div>
        </section>
      )}

      {/* Article body — HTML written in the admin editor, sanitized by the API on save. */}
      <article className="px-5 py-16 sm:px-8 lg:px-[100px] lg:py-24">
        <div
          className="blog-prose mx-auto w-full max-w-[1100px]"
          dangerouslySetInnerHTML={{ __html: post.content_html }}
        />
      </article>

      <SiteFooter />
    </main>
  );
}
