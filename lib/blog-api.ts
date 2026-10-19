// Blog content comes from the API (written in the admin app). Server components
// call it directly with a short revalidate so a published post appears within a
// minute without a redeploy; the landing page (a client component) calls the
// same endpoint through the /api rewrite.

export interface BlogCard {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover_image: string;
  hero_image: string;
  read_minutes: number;
  published_at: string | null;
}

export interface BlogPost extends BlogCard {
  /** Sanitized on the server when the post is saved. */
  content_html: string;
}

const API = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

async function get<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API}${path}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const body = await res.json();
    return (body?.data ?? null) as T | null;
  } catch {
    // The marketing site must still render if the API is briefly unreachable.
    return null;
  }
}

export async function fetchPosts(limit = 50): Promise<BlogCard[]> {
  const data = await get<{ posts: BlogCard[] }>(`/api/blog?limit=${limit}`);
  return data?.posts ?? [];
}

export function fetchPost(slug: string): Promise<BlogPost | null> {
  return get<BlogPost>(`/api/blog/${encodeURIComponent(slug)}`);
}

export function formatPostDate(iso?: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-NG", { month: "short", day: "numeric", year: "numeric" });
}
