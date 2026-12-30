import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import CTASection from "@/components/landing/cta-section";
import CartoonDeskphone from "@/components/illustrations/cartoon-deskphone";
import PostCard from "@/components/blog/post-card";
import { PageHero, Sticker, Underline } from "@/components/ui/toon";
import { fetchPosts } from "@/lib/blog-api";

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

      <PageHero
        sticker={<Sticker>Recent blog updates</Sticker>}
        title={
          <>
            Explore our most recent <Underline>blog posts</Underline>
          </>
        }
        lede="Get fresh ideas, handy tips, and fun insights to help you connect with customers, make every call count, and take your business communication to the next level with GramVoice Deskphone!"
      />

      {/* Post grid */}
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        {blogPosts.length === 0 && (
          <div className="toon-card mx-auto flex max-w-[520px] flex-col items-center gap-3 p-8 text-center">
            <CartoonDeskphone className="w-40" />
            <p className="toon-title text-xl">No articles yet</p>
            <p className="text-base text-fg-muted">Check back soon.</p>
          </div>
        )}
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <CTASection />
      <SiteFooter />
    </main>
  );
}
