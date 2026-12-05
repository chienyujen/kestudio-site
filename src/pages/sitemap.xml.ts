import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const GET: APIRoute = async ({ site }) => {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  const paths = ["/", "/blog/", "/works/", "/about/", ...posts.map(({ id }) => `/blog/${id}/`)];
  const entries = paths.map((path) => {
    const location = new URL(path, site).href.replaceAll("&", "&amp;");
    return `  <url><loc>${location}</loc></url>`;
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
