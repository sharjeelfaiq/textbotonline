import { siteData } from "@/src/components/About/AboutData";
import { getTextTools } from "@/src/features/tools/registry";
import { supportedLocales } from "@/src/i18n/config";

export function GET() {
  const baseUrl = siteData.url.replace(/\/$/, "");
  const now = new Date().toISOString();

  // Taken from the list of tools, so a new tool is in the sitemap at once.
  const paths = ["/tools", ...getTextTools().map((tool) => tool.route)];

  const urls = supportedLocales
    .flatMap((locale) => paths.map((p) => `/${locale}${p}`))
    .map(
      (path) => `  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
