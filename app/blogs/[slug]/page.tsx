import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import CTASection from "@/components/landing/cta-section";
import { fetchPost, formatPostDate } from "@/lib/blog-api";

export const revalidate = 60;

/** Nothing at build time; each article is rendered on first visit, then cached. */
export function generateStaticParams() {
  return [];
}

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
  const heroImage = post.hero_image || post.cover_image;

  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
      <SiteHeader />

      <header className="border-b-2 bg-surface-raised px-5 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pt-44" style={{ borderColor: "var(--toon-edge)" }}>
        <div className={`mx-auto w-full max-w-[1100px] ${heroImage ? "pb-[18vw] lg:pb-56" : "pb-16"}`}>
          <Link href="/blogs" className="toon-btn toon-btn-plain toon-btn-sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Blog
          </Link>
          <h1
            className="toon-title mt-7 max-w-[22ch] text-balance"
            style={{ fontSize: "clamp(34px, 5vw, 62px)", lineHeight: 1.06, letterSpacing: "-0.035em" }}
          >
            {post.title}
          </h1>
          <p className="mt-6 text-sm font-bold text-fg-muted">
            {formatPostDate(post.published_at)} · {post.read_minutes} min read
          </p>
        </div>
      </header>

      {/* Straddles the band above, so the picture reads as a sticker on the page. */}
      {heroImage && (
        <div className="px-5 sm:px-8 lg:px-12">
          <div className="toon-card relative mx-auto -mt-[14vw] aspect-[1528/692] w-full max-w-[1100px] overflow-hidden rounded-[28px] shadow-[0_10px_0_var(--toon-shade)] lg:-mt-44">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
            />
          </div>
        </div>
      )}

      {/* Article body — HTML written in the admin editor, sanitized by the API on save. */}
      <article className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div
          className="blog-prose mx-auto w-full max-w-[760px]"
          dangerouslySetInnerHTML={{ __html: post.content_html }}
        />
      </article>

      <CTASection />
      <SiteFooter />
    </main>
  );
}
