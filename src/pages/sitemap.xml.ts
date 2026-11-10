import type { APIRoute } from 'astro';
import { brands } from '../data/brands';
import { products } from '../data/products';

export const prerender = true;

const escapeXml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://www.devakfoods.com');
  const routes = [
    '/',
    '/about/',
    '/brands/',
    ...brands.map((brand) => `/brands/${brand.slug}/`),
    '/products/',
    ...products.map((product) => `/products/${product.slug}/`),
    '/distributor/',
    '/exports/',
    '/quality/',
    '/contact/',
  ];

  const lastmod = new Date().toISOString();
  const urls = routes
    .map(
      (route) => `  <url>
    <loc>${escapeXml(new URL(route, base).href)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
