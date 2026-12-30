import { getSitemapDealCategories } from "@/lib/graphql/queries/sitemap";
import { sitemapResponse } from "@/lib/sitemap";

export async function GET() {
  const categories = await getSitemapDealCategories();

  const paths = categories.flatMap((category) => {
    if (!category.slug) return [];

    const parent = encodeURIComponent(category.slug);

    const subcategories = (category.children?.nodes ?? [])
      .filter((child) => child.slug)
      .map(
        (child) =>
          `/category/${parent}/${encodeURIComponent(child.slug)}`,
      );

    return [
      `/category/${parent}`,
      ...subcategories,
    ];
  });

  return sitemapResponse(paths);
}