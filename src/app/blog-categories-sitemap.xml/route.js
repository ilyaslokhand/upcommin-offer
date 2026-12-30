import { getSitemapBlogCategories } from "@/lib/graphql/queries/sitemap";
import { sitemapResponse } from "@/lib/sitemap";

export async function GET() {
  const categories = await getSitemapBlogCategories();

  const paths = categories
    .filter((category) => category.slug)
    .map(
      (category) =>
        `/blog/category/${encodeURIComponent(category.slug)}`,
    );

  return sitemapResponse(paths);
}