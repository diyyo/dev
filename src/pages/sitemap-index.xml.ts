import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site ?? new URL('https://dev.diyyo.my.id');
  const posts = await getCollection('devlog');

  const urls = [
    {
      loc: new URL('/', baseUrl).href,
      lastmod: new Date().toISOString(),
    },
    ...posts.map((post) => ({
      loc: new URL(`/${post.slug}/`, baseUrl).href,
      lastmod: post.data.pubDate.toISOString(),
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
