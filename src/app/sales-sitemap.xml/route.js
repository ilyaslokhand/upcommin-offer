import { getSitemapSales } from "@/lib/graphql/queries/sitemap";
import { sitemapResponse } from "@/lib/sitemap";

export async function GET() {
  const sales = await getSitemapSales();

  const paths = sales
    .filter((sale) => sale.slug)
    .map(
      (sale) => `/sale/${encodeURIComponent(sale.slug)}`,
    );

  return sitemapResponse(paths);
}