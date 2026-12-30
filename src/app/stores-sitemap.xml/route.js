import { getSitemapStores } from "@/lib/graphql/queries/sitemap";
import { sitemapResponse } from "@/lib/sitemap";

export async function GET() {
  const stores = await getSitemapStores();

  const paths = stores
    .filter((store) => store.slug)
    .map(
      (store) => `/store/${encodeURIComponent(store.slug)}`,
    );

  return sitemapResponse(paths);
}