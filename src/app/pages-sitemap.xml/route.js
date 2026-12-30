import { sitemapResponse } from "@/lib/sitemap";

export async function GET() {
  const paths = [
    "/",
    "/about",
    "/contact",
    "/affiliate-disclosure",
    "/privacy-policy",
    "/deals",
    "/store",
    "/category",
    "/blog",
  ];

  return sitemapResponse(paths);
}