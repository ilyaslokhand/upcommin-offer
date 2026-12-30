import { getSitemapDeals } from "@/lib/graphql/queries/sitemap";
import { sitemapResponse } from "@/lib/sitemap";

export async function GET() {
  const deals = await getSitemapDeals();

  const paths = deals
    .filter((deal) => deal.slug)
    .map(
      (deal) => `/deals/${encodeURIComponent(deal.slug)}`,
    );

  return sitemapResponse(paths);
}

// What does this code do?
// - Reuses our existing getSitemapDeals() function.
// - Fetches all deal slugs using our existing pagination system.
// - Generates an XML sitemap containing only deal URLs.
// - Automatically includes newly published deals when the sitemap is requested.