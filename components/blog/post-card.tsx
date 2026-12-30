import Link from "next/link";
import { Calendar } from "lucide-react";
import { formatPostDate, type BlogCard } from "@/lib/blog-api";

/** One article teaser, shared by the landing page and the blog index. */
export default function PostCard({
  post,
  as: Heading = "h2",
}: {
  post: BlogCard;
  as?: "h2" | "h3";
}) {
  return (
    <Link
      href={`/blogs/${post.slug}`}
      className="toon-card group flex h-full flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transform-none"
    >
      <div
        className="relative aspect-[449/314] w-full overflow-hidden border-b-2"
        style={{ borderColor: "var(--toon-edge)" }}
      >
        {post.cover_image ? (
          // CMS images are plain <img>: they're same-site uploads or editor-supplied URLs,
          // not known to next/image's allow-list.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.cover_image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
          />
        ) : (
          <div className="absolute inset-0 bg-[#FF9C4B]/25" />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FF9C4B]/15 px-3 py-1 text-xs font-bold text-accent">
          <Calendar className="h-3 w-3" aria-hidden="true" />
          {formatPostDate(post.published_at)}
        </span>
        <Heading className="toon-title text-lg leading-snug transition-colors group-hover:text-accent">
          {post.title}
        </Heading>
      </div>
    </Link>
  );
}
