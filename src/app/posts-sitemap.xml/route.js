import { getSitemapPosts } from "@/lib/graphql/queries/sitemap";
import { sitemapResponse } from "@/lib/sitemap";

export async function GET() {
  const posts = await getSitemapPosts();

  const paths = posts
    .filter((post) => post.slug)
    .map(
      (post) => `/blog/${encodeURIComponent(post.slug)}`,
    );

  return sitemapResponse(paths);
}