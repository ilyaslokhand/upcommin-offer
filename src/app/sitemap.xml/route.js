import { SITE_URL } from "@/lib/sitemap";

export async function GET() {
  const sitemaps = [
    "deals-sitemap.xml",
    "posts-sitemap.xml",
    "categories-sitemap.xml",
    "stores-sitemap.xml",
    "sales-sitemap.xml",
    "blog-categories-sitemap.xml",
    "pages-sitemap.xml",
  ];

  const entries = sitemaps
    .map(
      (sitemap) => `
  <sitemap>
    <loc>${SITE_URL}/${sitemap}</loc>
  </sitemap>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}